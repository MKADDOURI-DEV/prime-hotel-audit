import { useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Clock, Mail, Phone } from "lucide-react";
import { getContent } from "@/content";
import { config } from "@/content/config";
import SiteShell from "@/components/site/SiteShell";
import PageHero from "@/components/site/PageHero";
import Reveal from "@/components/site/Reveal";
import BookingCalendar from "@/components/booking/BookingCalendar";
import BookingSlotPanel from "@/components/booking/BookingSlotPanel";
import BookingForm from "@/components/booking/BookingForm";
import BookingReview from "@/components/booking/BookingReview";
import BookingSent from "@/components/booking/BookingSent";
import { createBookingRequest, getDayAvailability } from "@/lib/booking-fns";
import { nowInCasablanca } from "@/lib/booking";

const EMPTY_FORM = {
  full_name: "",
  establishment: "",
  position: "",
  phone: "",
  email: "",
  city: "",
  subject_key: "",
  message: "",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function BookingPage({ lang }) {
  const c = getContent(lang);
  const page = c.booking;
  const [now, setNow] = useState(null);
  const [month, setMonth] = useState(null);
  useEffect(() => {
    const current = nowInCasablanca();
    setNow(current);
    setMonth({ year: Number(current.key.slice(0, 4)), month: Number(current.key.slice(5, 7)) - 1 });
  }, []);
  const [view, setView] = useState("monthly");
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [slots, setSlots] = useState([]);
  const [configured, setConfigured] = useState(true);
  const [calendarSynced, setCalendarSynced] = useState(null);
  const [slotsLoading, setSlotsLoading] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);
  const [values, setValues] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [notice, setNotice] = useState("");
  const [step, setStep] = useState("form");
  const [sending, setSending] = useState(false);
  const [sentValues, setSentValues] = useState(null);

  const loadDay = useServerFn(getDayAvailability);
  const createBooking = useServerFn(createBookingRequest);

  // Every future working day stays selectable: the calendar only decides which
  // of the day's slots are shown, never whether the day itself can be picked.
  useEffect(() => {
    if (!selectedDate) {
      setSlots([]);
      return undefined;
    }
    let active = true;
    setSlotsLoading(true);
    setSlots([]);
    setCalendarSynced(null);
    loadDay({ data: { date: selectedDate } })
      .then((result) => {
        if (!active) return;
        setConfigured(result.configured);
        setCalendarSynced(result.calendarSynced);
        setSlots(result.slots || []);
      })
      .catch(() => {
        if (!active) return;
        setSlots([]);
        setSelectedTime(null);
        setConfigured(false);
        setCalendarSynced(null);
      })
      .finally(() => {
        if (active) setSlotsLoading(false);
      });
    return () => {
      active = false;
    };
  }, [selectedDate, refreshKey, loadDay]);

  const subjectItem = page.subjects.items.find((item) => item.key === values.subject_key);
  const filled = { ...values, date: selectedDate, time: selectedTime, subject: subjectItem?.label || "" };

  const handleChange = (field, value) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setNotice("");
  };

  const selectDate = (key) => {
    setSelectedDate(key);
    setSelectedTime(null);
    setStep("form");
    setNotice("");
  };

  const scrollToForm = () => {
    if (typeof document === "undefined") return;
    document.getElementById("booking-form-panel")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const validate = () => {
    const next = {};
    if (!values.full_name.trim()) next.full_name = page.form.errors.required;
    if (!values.establishment.trim()) next.establishment = page.form.errors.required;
    if (!values.phone.trim()) next.phone = page.form.errors.required;
    else if (values.phone.replace(/\D/g, "").length < 8) next.phone = page.form.errors.phone;
    if (!values.email.trim()) next.email = page.form.errors.required;
    else if (!EMAIL_RE.test(values.email.trim())) next.email = page.form.errors.email;
    if (!values.subject_key) next.subject_key = page.form.errors.required;
    if (!selectedDate || !selectedTime || !slots.includes(selectedTime)) next.slot = page.form.errors.slot;
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setNotice("");
    if (!validate()) return;
    setStep("review");
    scrollToForm();
  };

  const handleConfirm = async () => {
    if (sending) return;
    const payload = {
      full_name: values.full_name.trim(),
      establishment: values.establishment.trim(),
      position: values.position.trim(),
      phone: values.phone.trim(),
      email: values.email.trim(),
      city: values.city.trim(),
      subject: subjectItem?.label || values.subject_key,
      subject_key: values.subject_key,
      date: selectedDate,
      time: selectedTime,
      message: values.message.trim(),
    };
    setSending(true);
    try {
      const result = await createBooking({ data: payload });
      if (result.ok) {
        setSentValues(payload);
        setStep("sent");
      } else {
        if (result.reason === "slot_taken") {
          setNotice(page.review.taken);
          setSelectedTime(null);
        } else if (result.reason === "not_configured") {
          setNotice(page.slots.notConnected);
        } else {
          setNotice(page.form.errors.slot);
        }
        setStep("form");
      }
      setRefreshKey((key) => key + 1);
    } catch {
      setNotice(page.review.error);
      setRefreshKey((key) => key + 1);
      setStep("form");
    } finally {
      setSending(false);
    }
  };

  const resetFlow = () => {
    setStep("form");
    setValues(EMPTY_FORM);
    setSentValues(null);
    setErrors({});
    setNotice("");
    setSelectedDate(null);
    setSelectedTime(null);
  };

  const help = [
    { icon: Mail, label: c.contact.info.emailLabel, value: config.contact.email, href: `mailto:${config.contact.email}` },
    {
      icon: Phone,
      label: c.contact.info.phoneLabel,
      value: config.contact.phone,
      href: `tel:${config.contact.phoneHref}`,
      ltr: true,
    },
    { icon: Clock, label: page.side.hours, value: config.contact.hours[lang] || config.contact.hours.fr },
  ].filter((item) => Boolean(item.value));

  return (
    <SiteShell lang={lang}>
      <PageHero eyebrow={page.hero.eyebrow} title={page.hero.title} lead={page.hero.lead} />

      <section className="bg-background py-12 md:py-16">
        <div className="container-lux">
          <Reveal>
            <div className="rounded-[26px] border border-border bg-card p-3 md:p-5">
              <div className="flex flex-col gap-2 md:flex-row md:items-stretch">
                <div className="w-full md:w-[400px] md:shrink-0 lg:w-[440px]">
                  {now && month ? <BookingCalendar
                    c={c}
                    lang={lang}
                    view={view}
                    onView={setView}
                    month={month}
                    onMonth={setMonth}
                    selectedDate={selectedDate}
                    onSelectDate={selectDate}
                    today={now.key}
                  /> : <p role="status" className="p-5 text-[12px] text-muted-foreground">{page.slots.loading}</p>}
                </div>
                <BookingSlotPanel
                  c={c}
                  lang={lang}
                  selectedDate={selectedDate}
                  selectedTime={selectedTime}
                  slots={slots}
                  loading={slotsLoading}
                  configured={configured}
                  calendarSynced={calendarSynced}
                  onRetry={() => setRefreshKey((key) => key + 1)}
                  onSelectTime={setSelectedTime}
                  onContinue={scrollToForm}
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-border bg-brand-light py-14 md:py-20">
        <div className="container-lux grid gap-10 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,0.6fr)] lg:items-start lg:gap-16">
          <Reveal>
            {step === "review" ? (
              <BookingReview
                c={c}
                lang={lang}
                values={filled}
                subjectLabel={subjectItem?.label || ""}
                notice={notice}
                sending={sending}
                onEdit={() => setStep("form")}
                onConfirm={handleConfirm}
              />
            ) : step === "sent" ? (
              <BookingSent c={c} lang={lang} values={sentValues} onAgain={resetFlow} />
            ) : (
              <BookingForm
                c={c}
                lang={lang}
                values={values}
                errors={errors}
                notice={notice}
                onChange={handleChange}
                onSubmit={handleSubmit}
                selectedDate={selectedDate}
                selectedTime={selectedTime}
              />
            )}
          </Reveal>

          <Reveal delay={0.08}>
            <ol className="space-y-5">
              {page.steps.items.map((item, index) => (
                <li key={item.title} className="border-t border-border pt-4 first:border-t-0 first:pt-0">
                  <span className="font-mono text-[10px] tracking-[0.24em] text-primary">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-2 font-heading text-[17px] leading-snug text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-[12.5px] leading-relaxed text-muted-foreground">{item.text}</p>
                </li>
              ))}
            </ol>

            <div className="mt-8 rounded-[20px] border border-border bg-card p-6">
              <h3 className="font-heading text-[19px] text-foreground">{page.side.title}</h3>
              <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted-foreground">{page.side.text}</p>
              <ul className="mt-5 space-y-3.5">
                {help.map((item) => (
                  <li key={item.label} className="flex items-start gap-2.5">
                    <item.icon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                    <div>
                      <div className="font-ui text-[9px] uppercase tracking-[0.22em] text-muted-foreground">
                        {item.label}
                      </div>
                      {item.href ? (
                        <a
                          href={item.href}
                          dir={item.ltr ? "ltr" : undefined}
                          className="mt-0.5 block text-[13px] text-foreground transition-colors hover:text-primary"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <div className="mt-0.5 text-[13px] text-foreground">{item.value}</div>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>
    </SiteShell>
  );
}