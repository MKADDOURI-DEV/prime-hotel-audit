import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { config } from "@/content/config";
import {
  addDays,
  dateKey,
  mondayOf,
  monthFromKey,
  monthLabel,
  monthMatrix,
  slotsForDate,
  weekDays,
  weekLabel,
  weekdayNarrow,
  workingDaysLabel,
} from "@/lib/booking";
import { cn } from "@/lib/utils";

export default function BookingCalendar({
  c,
  lang,
  view,
  onView,
  month,
  onMonth,
  selectedDate,
  onSelectDate,
  today,
}) {
  const page = c.booking;
  const rtl = c.dir === "rtl";
  const PrevIcon = rtl ? ChevronRight : ChevronLeft;
  const NextIcon = rtl ? ChevronLeft : ChevronRight;
  const [weekStart, setWeekStart] = useState(null);

  const monthly = view === "monthly";
  const anchor = mondayOf(weekStart || selectedDate || dateKey(month.year, month.month, 1));
  const { offset, total } = monthMatrix(month.year, month.month);

  const navigate = (direction) => {
    if (monthly) {
      const next = new Date(Date.UTC(month.year, month.month + direction, 1));
      onMonth({ year: next.getUTCFullYear(), month: next.getUTCMonth() });
      return;
    }
    const next = addDays(anchor, direction * 7);
    setWeekStart(next);
    const target = monthFromKey(next);
    if (target.year !== month.year || target.month !== month.month) onMonth(target);
  };

  const renderDay = (key) => {
    const day = Number(key.slice(8, 10));
    const selected = selectedDate === key;
    // Selectable on rules alone: a future working day, whatever the calendar holds.
    const open = key >= today && slotsForDate(key).length > 0;
    const base =
      "flex h-9 w-full items-center justify-center rounded-[8px] text-[12.5px] transition-all duration-300";

    if (selected) {
      return (
        <button
          key={key}
          type="button"
          onClick={() => onSelectDate(key)}
          className={cn(base, "bg-foreground font-medium text-background")}
        >
          {day}
        </button>
      );
    }
    if (open) {
      return (
        <button
          key={key}
          type="button"
          onClick={() => onSelectDate(key)}
          className={cn(base, "bg-secondary text-foreground hover:bg-primary hover:text-primary-foreground")}
        >
          {day}
        </button>
      );
    }
    return (
      <span
        key={key}
        className={cn(base, key < today ? "text-muted-foreground/40" : "text-foreground/40")}
      >
        {day}
      </span>
    );
  };

  return (
    <div className="h-full rounded-[20px] border border-border bg-background p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="font-ui text-[9.5px] font-semibold uppercase tracking-[0.24em] text-primary">
            {page.calendar.title}
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-[10.5px] text-muted-foreground">
            <span>{workingDaysLabel(lang)}</span>
            <span className="text-border">·</span>
            <span dir="ltr">
              {config.booking.workingHours.start} – {config.booking.workingHours.end}
            </span>
            <span className="text-border">·</span>
            <span>
              {config.booking.slotDurationMinutes} {page.slots.duration}
            </span>
            <span className="text-border">·</span>
            <span>{page.calendar.timezone}</span>
          </div>
        </div>

        <div className="flex shrink-0 rounded-full border border-border p-0.5">
          {[
            ["monthly", page.calendar.monthly],
            ["weekly", page.calendar.weekly],
          ].map(([mode, label]) => (
            <button
              key={mode}
              type="button"
              onClick={() => onView(mode)}
              className={cn(
                "rounded-full px-2.5 py-1.5 font-ui text-[9px] font-semibold uppercase tracking-[0.12em] transition-colors",
                view === mode
                  ? "bg-foreground text-background"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5">
        <div className="mb-3 flex items-center justify-between gap-2">
          <span className="font-ui text-[10.5px] font-semibold uppercase tracking-[0.16em] text-foreground">
            {monthly ? monthLabel(month.year, month.month, lang) : weekLabel(anchor, lang)}
          </span>
          <div className="flex gap-1">
            <button
              type="button"
              onClick={() => navigate(-1)}
              aria-label={page.calendar.previous}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              <PrevIcon className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => navigate(1)}
              aria-label={page.calendar.next}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              <NextIcon className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-1">
          {[0, 1, 2, 3, 4, 5, 6].map((index) => (
            <div
              key={index}
              className="pb-1 text-center font-ui text-[9px] uppercase tracking-[0.08em] text-muted-foreground"
            >
              {weekdayNarrow(index, lang)}
            </div>
          ))}
          {monthly &&
            Array.from({ length: offset }).map((_, index) => (
              <span key={`empty-${index}`} className="h-9" />
            ))}
          {(monthly
            ? Array.from({ length: total }).map((_, index) => dateKey(month.year, month.month, index + 1))
            : weekDays(anchor)
          ).map(renderDay)}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[10px] text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-[3px] bg-secondary" />
          {page.calendar.legendAvailable}
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-[3px] border border-border" />
          {page.calendar.legendUnavailable}
        </span>
      </div>
    </div>
  );
}