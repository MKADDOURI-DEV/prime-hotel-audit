import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { formatDateLong } from "@/lib/booking";
import { cn } from "@/lib/utils";

function Field({ label, required, error, className, children }) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <span className="font-ui text-[9.5px] uppercase tracking-[0.18em] text-muted-foreground">
        {label}
        {required ? <span className="text-primary"> *</span> : null}
      </span>
      {children}
      {error ? <span className="text-[11px] text-destructive">{error}</span> : null}
    </div>
  );
}

const inputClass = "h-11 rounded-lg border-input bg-background text-[13px]";

export default function BookingForm({
  c,
  lang,
  values,
  errors,
  notice,
  onChange,
  onSubmit,
  selectedDate,
  selectedTime,
}) {
  const page = c.booking;
  const optional = `(${page.form.optional})`;

  return (
    <form
      id="booking-form-panel"
      onSubmit={onSubmit}
      className="scroll-mt-24 rounded-xl border border-border bg-card p-5 md:p-8"
    >
      <h2 className="font-heading text-xl leading-snug text-foreground md:text-2xl">{page.form.title}</h2>
      <p className="mt-1.5 max-w-xl text-[12.5px] leading-relaxed text-muted-foreground">{page.form.lead}</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <Field label={page.form.nameLabel} required error={errors.full_name}>
          <Input
            value={values.full_name}
            onChange={(event) => onChange("full_name", event.target.value)}
            className={inputClass}
            autoComplete="name"
          />
        </Field>

        <Field label={page.form.establishmentLabel} required error={errors.establishment}>
          <Input
            value={values.establishment}
            onChange={(event) => onChange("establishment", event.target.value)}
            className={inputClass}
            autoComplete="organization"
          />
        </Field>

        <Field label={`${page.form.positionLabel} ${optional}`} error={errors.position}>
          <Input
            value={values.position}
            onChange={(event) => onChange("position", event.target.value)}
            className={inputClass}
            autoComplete="organization-title"
          />
        </Field>

        <Field label={page.form.phoneLabel} required error={errors.phone}>
          <Input
            value={values.phone}
            onChange={(event) => onChange("phone", event.target.value)}
            className={inputClass}
            type="tel"
            dir="ltr"
            autoComplete="tel"
            placeholder="+212 …"
          />
        </Field>

        <Field label={page.form.emailLabel} required error={errors.email}>
          <Input
            value={values.email}
            onChange={(event) => onChange("email", event.target.value)}
            className={inputClass}
            type="email"
            dir="ltr"
            autoComplete="email"
            placeholder="nom@exemple.com"
          />
        </Field>

        <Field label={`${page.form.cityLabel} ${optional}`} error={errors.city}>
          <Input
            value={values.city}
            onChange={(event) => onChange("city", event.target.value)}
            className={inputClass}
            autoComplete="address-level2"
          />
        </Field>

        <Field label={page.form.subjectLabel} required error={errors.subject_key} className="sm:col-span-2">
          <Select value={values.subject_key} onValueChange={(value) => onChange("subject_key", value)}>
            <SelectTrigger className="h-11 rounded-lg border-input bg-background text-[13px]">
              <SelectValue placeholder={page.subjects.placeholder} />
            </SelectTrigger>
            <SelectContent>
              {page.subjects.items.map((item) => (
                <SelectItem key={item.key} value={item.key} className="text-[13px]">
                  {item.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>

        <Field label={page.form.dateLabel} error={errors.slot}>
          <span className="flex h-11 items-center rounded-lg border border-dashed border-input px-3 text-[12.5px] text-foreground">
            {selectedDate ? formatDateLong(selectedDate, lang) : "—"}
          </span>
        </Field>

        <Field label={page.form.timeLabel}>
          <span className="flex h-11 items-center gap-2 rounded-lg border border-dashed border-input px-3 text-[12.5px] text-foreground">
            {selectedTime ? (
              <>
                <span dir="ltr">{selectedTime}</span>
                <span className="text-[11px] text-muted-foreground">· {page.calendar.timezone}</span>
              </>
            ) : (
              "—"
            )}
          </span>
        </Field>

        <Field label={`${page.form.messageLabel} ${optional}`} className="sm:col-span-2">
          <Textarea
            value={values.message}
            onChange={(event) => onChange("message", event.target.value)}
            rows={4}
            className="rounded-lg border-input bg-background text-[13px]"
          />
        </Field>
      </div>

      <p className="mt-4 text-[11px] text-muted-foreground">{page.form.note}</p>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
        <button type="submit" className="btn-gold px-6 py-3 text-[10px]">
          {page.form.submit}
        </button>
        {notice ? <p className="text-[12px] leading-relaxed text-destructive">{notice}</p> : null}
      </div>
    </form>
  );
}