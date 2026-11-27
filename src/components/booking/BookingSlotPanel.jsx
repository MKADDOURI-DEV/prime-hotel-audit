import { CalendarDays } from "lucide-react";
import { monthNameOf } from "@/lib/booking";
import BookingDotsButton from "./BookingDotsButton";
import { cn } from "@/lib/utils";

export default function BookingSlotPanel({
  c,
  lang,
  selectedDate,
  selectedTime,
  slots,
  loading,
  configured,
  calendarSynced,
  onRetry,
  onSelectTime,
  onContinue,
}) {
  const page = c.booking;
  const day = selectedDate ? Number(selectedDate.slice(8, 10)) : null;
  const year = selectedDate ? selectedDate.slice(0, 4) : null;

  return (
    <div className="flex min-w-0 flex-1 flex-col gap-2">
      <div className="relative overflow-hidden rounded-[20px] bg-brand-ink p-5 text-brand-cream">
        {selectedDate ? (
          <div className="flex items-end justify-between gap-3">
            <span className="numeral text-[54px] leading-[0.85] md:text-[62px]">{day}</span>
            <div className="flex items-baseline gap-1.5 pb-1">
              <span className="font-ui text-[10.5px] uppercase tracking-[0.16em]">
                {monthNameOf(selectedDate, lang)}
              </span>
              <span className="font-ui text-[10.5px] tracking-[0.08em] opacity-70" dir="ltr">
                {year}
              </span>
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-2 py-2 text-[12px] leading-relaxed text-brand-cream/85">
            <CalendarDays className="h-4 w-4 shrink-0 text-primary" />
            {page.slots.pick}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-4 rounded-[20px] border border-border bg-background p-4">
        <div className="flex items-baseline justify-between gap-2">
          <span className="text-[12.5px] font-medium text-foreground">{page.slots.title}</span>
          {selectedDate && configured && !loading ? (
            <span className="font-ui text-[9px] uppercase tracking-[0.16em] text-muted-foreground">
              {slots.length} {page.slots.available}
            </span>
          ) : null}
        </div>

        {!configured && !loading ? (
          <div className="rounded-[10px] bg-secondary px-3 py-3 text-[11.5px] leading-relaxed text-foreground">
            <p role="alert">{page.slots.notConnected}</p>
            <button type="button" onClick={onRetry} className="mt-2 font-semibold text-primary underline">{page.slots.retry}</button>
          </div>
        ) : null}
        {calendarSynced === false && !loading ? (
          <p role="status" className="text-[11.5px] leading-relaxed text-muted-foreground">{page.slots.localOnly}</p>
        ) : null}

        {selectedDate && loading ? (
          <p className="text-[11.5px] leading-relaxed text-muted-foreground">{page.slots.loading}</p>
        ) : null}

        {configured && selectedDate && !loading && slots.length > 0 ? (
          <div className="grid grid-cols-2 gap-x-2 gap-y-2 sm:grid-cols-3 md:grid-cols-2">
            {slots.map((time) => (
              <button
                key={time}
                type="button"
                onClick={() => onSelectTime(time)}
                className={cn(
                  "rounded-[10px] border border-border px-2 py-2.5 text-[12.5px] text-foreground transition-all duration-300 hover:border-primary hover:text-primary",
                  selectedTime === time &&
                    "border-primary bg-primary text-primary-foreground hover:text-primary-foreground"
                )}
              >
                <span dir="ltr">{time}</span>
              </button>
            ))}
          </div>
        ) : null}

        {configured && selectedDate && !loading && slots.length === 0 ? (
          <p className="text-[11.5px] leading-relaxed text-muted-foreground">{page.slots.empty}</p>
        ) : null}

        <div className="mt-auto pt-2">
          <BookingDotsButton onClick={onContinue} disabled={!selectedTime || loading || !configured}>
            {page.slots.continue}
          </BookingDotsButton>
        </div>
      </div>
    </div>
  );
}