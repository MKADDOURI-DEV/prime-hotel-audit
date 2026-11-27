import { useState } from "react";
import { Send } from "lucide-react";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { submitContactRequest } from "@/lib/contact-fns";

const inputClass =
  "w-full rounded-lg border border-border bg-background px-4 py-3 text-[14px] text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/15";

export default function ContactForm({ c, status, setStatus }) {
  const f = c.ui.form;
  const pillars = c.servicesPage.pillars;
  const submitRequest = useServerFn(submitContactRequest);
  const submission = useMutation({ mutationFn: submitRequest });
  const [values, setValues] = useState({
    name: "",
    hotel: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const update = (key) => (event) => {
    setValues((prev) => ({ ...prev, [key]: event.target.value }));
    if (status !== "sending") setStatus("idle");
  };

  const onSubmit = async (event) => {
    event.preventDefault();

    if (submission.isPending) return;
    if (!values.name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim()) || !values.message.trim()) {
      setStatus("invalid");
      return;
    }

    setStatus("sending");
    try {
      await submission.mutateAsync({ data: {
        name: values.name.trim(),
        hotel: values.hotel.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
        service: values.service,
        message: values.message.trim(),
        language: c.code,
      } });
      setStatus("sent");
      setValues({ name: "", hotel: "", email: "", phone: "", service: "", message: "" });
    } catch (error) {
      setStatus("error");
    }
  };

  return (
    <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2" aria-busy={status === "sending"}>
      <div>
        <label className="font-ui text-[10px] uppercase tracking-[0.2em] text-muted-foreground" htmlFor="cf-name">
          {f.name} *
        </label>
        <input
          id="cf-name"
          maxLength={120}
          className={`mt-2 ${inputClass}`}
          value={values.name}
          onChange={update("name")}
          autoComplete="name"
          required
        />
      </div>
      <div>
        <label className="font-ui text-[10px] uppercase tracking-[0.2em] text-muted-foreground" htmlFor="cf-hotel">
          {f.hotel}
        </label>
        <input
          id="cf-hotel"
          maxLength={160}
          className={`mt-2 ${inputClass}`}
          value={values.hotel}
          onChange={update("hotel")}
          autoComplete="organization"
        />
      </div>
      <div>
        <label className="font-ui text-[10px] uppercase tracking-[0.2em] text-muted-foreground" htmlFor="cf-email">
          {f.email} *
        </label>
        <input
          id="cf-email"
          maxLength={160}
          type="email"
          className={`mt-2 ${inputClass}`}
          value={values.email}
          onChange={update("email")}
          autoComplete="email"
          required
        />
      </div>
      <div>
        <label className="font-ui text-[10px] uppercase tracking-[0.2em] text-muted-foreground" htmlFor="cf-phone">
          {f.phone}
        </label>
        <input
          id="cf-phone"
          maxLength={40}
          type="tel"
          dir="ltr"
          className={`mt-2 ${inputClass}`}
          value={values.phone}
          onChange={update("phone")}
          autoComplete="tel"
        />
      </div>
      <div className="sm:col-span-2">
        <label className="font-ui text-[10px] uppercase tracking-[0.2em] text-muted-foreground" htmlFor="cf-service">
          {f.service}
        </label>
        <select
          id="cf-service"
          className={`mt-2 ${inputClass}`}
          value={values.service}
          onChange={update("service")}
        >
          <option value="">{f.select}</option>
          {pillars.map((pillar) => (
            <option key={pillar.no} value={pillar.title}>
              {pillar.title}
            </option>
          ))}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label className="font-ui text-[10px] uppercase tracking-[0.2em] text-muted-foreground" htmlFor="cf-message">
          {f.message} *
        </label>
        <textarea
          id="cf-message"
          maxLength={4000}
          rows={5}
          className={`mt-2 ${inputClass} resize-none`}
          value={values.message}
          onChange={update("message")}
          required
        />
      </div>

      {status === "error" || status === "invalid" ? (
        <p role="alert" className="sm:col-span-2 text-[13px] text-destructive">{status === "invalid" ? f.validationError : f.error}</p>
      ) : null}
      {status === "sent" ? (
        <p className="sm:col-span-2 border-s-2 border-accent ps-4 text-[13px] leading-relaxed text-foreground/80">
          {f.sent}
        </p>
      ) : null}

      <div className="sm:col-span-2">
        <button type="submit" className="btn-gold w-full sm:w-auto" disabled={status === "sending"}>
          {status === "sending" ? f.sending : f.submit}
          <Send className="h-3.5 w-3.5 rtl:rotate-180" />
        </button>
        <p className="mt-4 text-[11.5px] leading-relaxed text-muted-foreground">{f.note}</p>
      </div>
    </form>
  );
}