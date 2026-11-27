/**
 * Google Calendar access for the appointment calendar.
 * Availability is always read from the calendar itself; the connected account's
 * token is only ever fetched inside a server function — never sent to a browser.
 *
 * Slot times are compared as Casablanca wall-clock times (never converted by hand)
 * and Google is given the same wall clock with the time zone attached, so the
 * comparison stays exact whatever the offset does (summer time, Ramadan).
 */
import { config } from "@/content/config";
import { isPastSlot, nowInCasablanca, slotsForDate } from "@/lib/booking";

const API = "https://www.googleapis.com/calendar/v3";
const TZ = config.booking.timezone;

/** Casablanca wall-clock parts of an instant. */
function wallParts(iso) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: TZ,
    hour12: false,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  })
    .formatToParts(new Date(iso))
    .reduce((acc, part) => {
      acc[part.type] = part.value;
      return acc;
    }, {});
  return parts;
}

/** An instant, read as a wall-clock timestamp (ms) so slots and busy ranges compare directly. */
function wallMs(iso) {
  const p = wallParts(iso);
  return Date.UTC(
    Number(p.year),
    Number(p.month) - 1,
    Number(p.day),
    Number(p.hour) % 24,
    Number(p.minute),
    Number(p.second)
  );
}

const slotWallMs = (dateKey, time) => Date.parse(`${dateKey}T${time}:00Z`);

const naiveFromWall = (ms) => new Date(ms).toISOString().slice(0, 19);

export const calendarId = () => config.booking.googleCalendarId;

/** The connected calendar account's token, or null when the integration is not set up. */
export async function calendarToken(context) {
  try {
    const connection = await context
      .getBase44()
      .asServiceRole.connectors.getConnection("googlecalendar");
    return connection?.accessToken || null;
  } catch {
    return null;
  }
}

/** Busy intervals from the calendar over a range of dates, as Casablanca wall-clock pairs. */
export async function busyRanges(token, from, to) {
  // Padded by a day and a half on each side so the whole range is covered whatever the offset.
  const timeMin = new Date(Date.parse(`${from}T00:00:00Z`) - 36 * 3600 * 1000).toISOString();
  const timeMax = new Date(Date.parse(`${to}T00:00:00Z`) + 60 * 3600 * 1000).toISOString();

  const response = await fetch(`${API}/freeBusy`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      timeMin,
      timeMax,
      timeZone: TZ,
      items: [{ id: calendarId() }],
    }),
  });
  if (!response.ok) throw new Error(`Google Calendar ${response.status}`);
  const data = await response.json();
  const calendar = data.calendars?.[calendarId()];
  if (calendar?.errors?.length) throw new Error(calendar.errors[0].reason || "calendar_unavailable");
  return (calendar?.busy ?? []).map((interval) => [wallMs(interval.start), wallMs(interval.end)]);
}

/**
 * Free starting times on one date: real working slots, still ahead, not already
 * requested locally, and not overlapping anything busy in Google Calendar.
 */
export function freeSlotsOn(dateKey, busy, requested) {
  const now = nowInCasablanca();
  const length = config.booking.slotDurationMinutes * 60000;
  return slotsForDate(dateKey).filter((time) => {
    if (isPastSlot(dateKey, time, now)) return false;
    if (requested.has(`${dateKey} ${time}`)) return false;
    const start = slotWallMs(dateKey, time);
    const end = start + length;
    return !busy.some(([busyStart, busyEnd]) => start < busyEnd && end > busyStart);
  });
}

/** Writes the confirmed appointment into the calendar, with the same wall clock the visitor chose. */
export async function createEvent(token, { date, time, subject, establishment, full_name, phone, email, message }) {
  const start = slotWallMs(date, time);
  const end = start + config.booking.slotDurationMinutes * 60000;
  const description = [
    full_name,
    `Téléphone : ${phone}`,
    `Email : ${email}`,
    `Établissement : ${establishment}`,
    message ? `Message : ${message}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const response = await fetch(`${API}/calendars/${encodeURIComponent(calendarId())}/events`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      summary: `${subject} — ${establishment}`,
      description,
      start: { dateTime: naiveFromWall(start), timeZone: TZ },
      end: { dateTime: naiveFromWall(end), timeZone: TZ },
    }),
  });
  if (!response.ok) throw new Error(`Google Calendar ${response.status}`);
  const event = await response.json();
  return { id: event.id };
}