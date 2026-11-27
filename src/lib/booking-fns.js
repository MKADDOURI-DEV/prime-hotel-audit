import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { slotsForDate } from "@/lib/booking";
import { busyRanges, calendarToken, freeSlotsOn } from "@/lib/gcal";

const BOOKING_STATUSES = ["pending", "confirmed"];

/** Return occupied times only, with no record limit or visitor details. */
async function requestedSlots(base44, date) {
  const result = await base44.entities.BookingRequest.aggregate({
    query: { date, status: { $in: BOOKING_STATUSES } },
    groupBy: "time",
  });
  return new Set(result.rows.map((row) => `${date} ${row.time}`));
}

/** Missing sync is disclosed; a failed connected-calendar read must never imply free time. */
async function busyOn(token, date) {
  return token ? busyRanges(token, date, date) : [];
}

/** One day's free slots, re-read on every date change. */
export const getDayAvailability = createServerFn({ method: "GET" })
  .validator(z.object({ date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/) }))
  .handler(async ({ data, context }) => {
    const base44 = context.getBase44().asServiceRole;
    const token = await calendarToken(context);
    const [busy, requested] = await Promise.all([
      busyOn(token, data.date),
      requestedSlots(base44, data.date),
    ]);
    return {
      configured: true,
      calendarSynced: Boolean(token),
      slots: freeSlotsOn(data.date, busy, requested),
    };
  });

const BookingInput = z.object({
  full_name: z.string().trim().min(1).max(120),
  establishment: z.string().trim().min(1).max(160),
  position: z.string().trim().max(120).default(""),
  phone: z.string().trim().max(40).refine((value) => value.replace(/\D/g, "").length >= 8),
  email: z
    .string()
    .trim()
    .max(160)
    .regex(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/),
  city: z.string().trim().max(120).default(""),
  subject: z.string().trim().min(1).max(160),
  subject_key: z.enum(["visite-mystere", "audit-conformite", "rapport-conformite", "plan-action", "montee-competence", "accompagnement", "formation", "consultation"]),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  time: z.string().regex(/^\d{2}:\d{2}$/),
  message: z.string().trim().max(2000).default(""),
});

/**
 * Re-checks the slot, then records the request as pending. The appointment is
 * never marked confirmed here: the team validates it after receiving the request.
 */
export const createBookingRequest = createServerFn({ method: "POST" })
  .validator(BookingInput)
  .handler(async ({ data, context }) => {
    if (!slotsForDate(data.date).includes(data.time)) return { ok: false, reason: "invalid_slot" };

    const base44 = context.getBase44().asServiceRole;
    const token = await calendarToken(context);
    const [busy, requested] = await Promise.all([
      busyOn(token, data.date),
      requestedSlots(base44, data.date),
    ]);

    if (!freeSlotsOn(data.date, busy, requested).includes(data.time)) {
      return { ok: false, reason: "slot_taken" };
    }

    const record = await base44.entities.BookingRequest.create({
      ...data,
      status: "pending",
      channel: "web",
    });

    // A pending request is not a confirmed appointment or calendar event.
    if (!record?.id) throw new Error("booking_request_not_saved");
    return { ok: true, id: record.id };
  });