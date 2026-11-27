import { useState } from "react";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { getContent } from "@/content";
import { config, whatsappHref, mapEmbedSrc } from "@/content/config";
import SiteShell from "@/components/site/SiteShell";
import PageHero from "@/components/site/PageHero";
import Reveal from "@/components/site/Reveal";
import ContactForm from "@/components/contact/ContactForm";
import BookingBanner from "@/components/booking/BookingBanner";

export default function ContactPage({ lang }) {
  const c = getContent(lang);
  const page = c.contact;
  const [status, setStatus] = useState("idle");

  // A field left empty in the configuration is never displayed.
  const details = [
    { icon: Mail, label: page.info.emailLabel, value: config.contact.email, href: `mailto:${config.contact.email}` },
    { icon: Phone, label: page.info.phoneLabel, value: config.contact.phone, href: `tel:${config.contact.phoneHref}`, ltr: true },
    { icon: MapPin, label: page.info.addressLabel, value: config.contact.address[lang] || config.contact.address.fr },
    { icon: Clock, label: page.info.hoursLabel, value: config.contact.hours[lang] || config.contact.hours.fr },
  ].filter((item) => Boolean(item.value));

  return (
    <SiteShell lang={lang}>
      <PageHero eyebrow={page.hero.eyebrow} title={page.hero.title} lead={page.hero.lead} />

      <BookingBanner lang={lang} />

      <section className="bg-background py-16 md:py-24">
        <div className="container-lux grid gap-12 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:gap-16">
          <Reveal>
            <h2 className="display-2 text-foreground">{page.form.title}</h2>
            <p className="mt-3 max-w-xl text-[13.5px] leading-relaxed text-muted-foreground">
              {page.form.lead}
            </p>
            <div className="mt-9">
              <ContactForm c={c} status={status} setStatus={setStatus} />
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-[20px] border border-border bg-brand-light p-7 md:p-8">
              <h2 className="font-ui text-[9.5px] font-semibold uppercase tracking-[0.26em] text-primary">
                {page.info.title}
              </h2>
              <ul className="mt-6 space-y-5">
                {details.map((item) => (
                  <li key={item.label} className="flex items-start gap-3.5">
                    <item.icon className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <div>
                      <div className="font-ui text-[9px] uppercase tracking-[0.22em] text-muted-foreground">
                        {item.label}
                      </div>
                      {item.href ? (
                        <a
                          href={item.href}
                          dir={item.ltr ? "ltr" : undefined}
                          className="mt-1 block text-[13.5px] text-foreground transition-colors hover:text-primary"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <div className="mt-1 text-[13.5px] text-foreground">{item.value}</div>
                      )}
                    </div>
                  </li>
                ))}
              </ul>

              {config.contact.whatsapp ? (
                <a
                  href={whatsappHref(lang)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 flex items-center justify-center gap-2 rounded-full bg-foreground px-5 py-3 font-ui text-[9.5px] font-semibold uppercase tracking-[0.18em] text-background transition-colors duration-500 hover:bg-primary hover:text-primary-foreground"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  {page.info.whatsappCta}
                </a>
              ) : null}

              <div className="mt-8 border-t border-border pt-6">
                <h3 className="font-heading text-[19px] text-foreground">{page.direct.title}</h3>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted-foreground">
                  {page.direct.text}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-border bg-brand-light">
        <div className="container-lux py-14 md:py-20">
          <Reveal>
            <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
              <h2 className="display-2 text-foreground">{page.map.title}</h2>
              <p className="max-w-sm text-[11.5px] leading-relaxed text-muted-foreground">
                {page.map.note}
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-8 overflow-hidden rounded-[20px] border border-border">
              <iframe
                title={page.map.title}
                src={mapEmbedSrc()}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[320px] w-full md:h-[420px]"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </SiteShell>
  );
}