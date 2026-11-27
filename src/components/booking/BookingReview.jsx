import { Info } from "lucide-react";
import { formatDateLong } from "@/lib/booking";
import BookingDotsButton from "./BookingDotsButton";

export default function BookingReview({
  c,
  lang,
  values,
  subjectLabel,
  notice,
  sending,
  onEdit,
  onConfirm,
}) {
  const page = c.booking;
  const rows = [
    [page.form.nameLabel, values.full_name],
    [page.form.establishmentLabel, values.establishment],
    [page.form.positionLabel, values.position],
    [page.form.phoneLabel, values.phone],
    [page.form.emailLabel, values.email],
    [page.form.cityLabel, values.city],
    [page.form.subjectLabel, subjectLabel],
    [page.form.dateLabel, formatDateLong(values.date, lang)],
    [page.form.timeLabel, `${values.time} · ${page.calendar.timezone}`],
    [page.form.messageLabel, values.message],
  ].filter(([, value]) => value && String(value).trim());

  return (
    <div className="rounded-[22px] border border-border bg-card p-5 md:p-8">
      <h2 className="display-3 text-foreground">{page.review.title}</h2>
      <p className="mt-2 text-[12.5px] leading-relaxed text-muted-foreground">{page.review.lead}</p>

      <dl className="mt-6 divide-y divide-border border-y border-border">
        {rows.map(([label, value]) => (
          <div key={label} className="flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:gap-6">
            <dt className="font-ui text-[9px] uppercase tracking-[0.18em] text-muted-foreground sm:w-44 sm:shrink-0">
              {label}
            </dt>
            <dd className="text-[13px] leading-relaxed text-foreground">{value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-5 flex items-start gap-2.5 rounded-[14px] border border-primary/25 bg-primary/5 p-4">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
        <p className="text-[11.5px] leading-relaxed text-foreground">{page.review.notice}</p>
      </div>

      {notice ? <p className="mt-4 text-[12px] leading-relaxed text-destructive">{notice}</p> : null}

      <div className="mt-5">
        <BookingDotsButton onClick={onConfirm} disabled={sending}>
          {sending ? page.review.sending : page.review.confirm}
        </BookingDotsButton>
      </div>

      <button
        type="button"
        onClick={onEdit}
        disabled={sending}
        className="mt-4 font-ui text-[9.5px] font-semibold uppercase tracking-[0.18em] text-primary underline-offset-4 hover:underline disabled:opacity-50"
      >
        {page.review.edit}
      </button>
    </div>
  );
}