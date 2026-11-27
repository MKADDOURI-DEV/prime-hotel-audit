/**
 * Shared appointment-booking logic: slot generation, Casablanca time rules and
 * the WhatsApp message. Imported by the calendar UI and by the server function
 * that validates a request, so both always agree on what a valid slot is.
 */
import { config } from "@/content/config";

export const BOOKING_TZ = "Africa/Casablanca";

const LOCALES = { fr: "fr-FR", en: "en-GB", ar: "ar-MA" };
export const bookingLocale = (lang) => LOCALES[lang] || LOCALES.fr;

const pad = (n) => String(n).padStart(2, "0");
const toMinutes = (hhmm) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};
const toHHMM = (min) => `${pad(Math.floor(min / 60))}:${pad(min % 60)}`;

export const dateKey = (year, month, day) => `${year}-${pad(month + 1)}-${pad(day)}`;

/** Current date + minutes-since-midnight in Casablanca, independent of the visitor's zone. */
export function nowInCasablanca(now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: BOOKING_TZ,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  })
    .formatToParts(now)
    .reduce((acc, part) => {
      acc[part.type] = part.value;
      return acc;
    }, {});
  return {
    key: `${parts.year}-${parts.month}-${parts.day}`,
    minutes: Number(parts.hour) * 60 + Number(parts.minute),
  };
}

export function monthMatrix(year, month) {
  const first = new Date(Date.UTC(year, month, 1)).getUTCDay();
  return {
    offset: (first + 6) % 7,
    total: new Date(Date.UTC(year, month + 1, 0)).getUTCDate(),
  };
}

export function monthRange(year, month) {
  const { total } = monthMatrix(year, month);
  return { from: dateKey(year, month, 1), to: dateKey(year, month, total) };
}

export const monthFromKey = (key) => ({ year: Number(key.slice(0, 4)), month: Number(key.slice(5, 7)) - 1 });

export const weekdayOf = (key) => new Date(`${key}T12:00:00Z`).getUTCDay();

export function addDays(key, days) {
  const date = new Date(`${key}T12:00:00Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

export function mondayOf(key) {
  return addDays(key, -((weekdayOf(key) + 6) % 7));
}

export const weekDays = (mondayKey) => [0, 1, 2, 3, 4, 5, 6].map((i) => addDays(mondayKey, i));

/**
 * Every starting time bookable on a date — working days only, built from
 * config.booking (start, end, duration, break).
 */
export function slotsForDate(key) {
  const { workingDays, workingHours, slotDurationMinutes, breakMinutes } = config.booking;
  if (!workingDays.includes(weekdayOf(key))) return [];
  const start = toMinutes(workingHours.start);
  const end = toMinutes(workingHours.end);
  const step = slotDurationMinutes + breakMinutes;
  const slots = [];
  for (let t = start; t + slotDurationMinutes <= end; t += step) slots.push(toHHMM(t));
  return slots;
}

export function isPastSlot(key, time, now) {
  if (key < now.key) return true;
  if (key > now.key) return false;
  return toMinutes(time) <= now.minutes;
}

/** A slot is open only if it is a real working slot, still ahead, and not already requested. */
export function isSlotOpen(key, time, booked, now = nowInCasablanca()) {
  if (!slotsForDate(key).includes(time)) return false;
  if (isPastSlot(key, time, now)) return false;
  return !booked.includes(`${key} ${time}`);
}

export function isValidSlot(key, time, now = nowInCasablanca()) {
  return slotsForDate(key).includes(time) && !isPastSlot(key, time, now);
}

export function formatDateLong(key, lang) {
  return new Intl.DateTimeFormat(bookingLocale(lang), {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${key}T12:00:00Z`));
}

export function formatDayStart(key, lang) {
  return new Intl.DateTimeFormat(bookingLocale(lang), {
    weekday: "short",
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  }).format(new Date(`${key}T12:00:00Z`));
}

export const monthNameOf = (key, lang) =>
  new Intl.DateTimeFormat(bookingLocale(lang), { month: "long", timeZone: "UTC" }).format(
    new Date(`${key}T12:00:00Z`)
  );

export const monthLabel = (year, month, lang) =>
  new Intl.DateTimeFormat(bookingLocale(lang), { month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(Date.UTC(year, month, 15))
  );

export const weekLabel = (mondayKey, lang) =>
  `${formatDayStart(mondayKey, lang)} – ${formatDayStart(addDays(mondayKey, 6), lang)}`;

/** Column header initial for index 0 = Monday. */
export const weekdayNarrow = (index, lang) =>
  new Intl.DateTimeFormat(bookingLocale(lang), { weekday: "narrow", timeZone: "UTC" }).format(
    new Date(Date.UTC(2024, 0, 1 + index))
  );

export function workingDaysLabel(lang) {
  const days = config.booking.workingDays;
  if (!days.length) return "";
  const short = (jsDay) =>
    new Intl.DateTimeFormat(bookingLocale(lang), { weekday: "short", timeZone: "UTC" }).format(
      new Date(Date.UTC(2024, 0, 7 + jsDay))
    );
  return `${short(days[0])} – ${short(days[days.length - 1])}`;
}

const filled = (value) => (value && String(value).trim() ? String(value).trim() : "—");

/** Complete WhatsApp request, built from the visitor's answers and the active language. */
export function bookingMessage(lang, t, values) {
  return [
    t.greeting,
    "",
    t.intro,
    "",
    t.clientTitle,
    `- ${t.name}: ${filled(values.full_name)}`,
    `- ${t.establishment}: ${filled(values.establishment)}`,
    `- ${t.position}: ${filled(values.position)}`,
    `- ${t.phone}: ${filled(values.phone)}`,
    `- ${t.email}: ${filled(values.email)}`,
    `- ${t.city}: ${filled(values.city)}`,
    "",
    t.detailsTitle,
    `- ${t.subject}: ${filled(values.subject)}`,
    `- ${t.date}: ${formatDateLong(values.date, lang)}`,
    `- ${t.time}: ${filled(values.time)}`,
    "",
    t.messageTitle,
    filled(values.message),
    "",
    t.footer,
  ].join("\n");
}

export function whatsappBookingHref(text) {
  const number = String(config.contact.whatsapp || "").replace(/\D/g, "");
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}