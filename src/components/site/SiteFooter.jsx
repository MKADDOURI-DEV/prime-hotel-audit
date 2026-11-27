import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { config, whatsappHref } from "@/content/config";
import { pageUrl, serviceUrl } from "@/lib/i18n";
import BrandMark from "./BrandMark";
import Reveal from "./Reveal";

export default function SiteFooter({ lang, c }) {
  const pillars = c.servicesPage.pillars;

  return (
    <footer className="relative overflow-hidden bg-brand-ink text-brand-cream grain">
      <div className="container-lux relative py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.25fr_0.75fr_0.6fr_0.8fr]">
          <Reveal>
            <Link to={pageUrl(lang, "home")} className="group flex items-center gap-3">
              <BrandMark className="h-9 w-9 text-primary transition-transform duration-700 group-hover:rotate-[18deg]" />
              <span className="font-heading text-[22px] leading-none">{config.brand.name}</span>
            </Link>
            <p className="mt-6 max-w-sm text-[13.5px] leading-[1.85] text-brand-cream/60">
              {c.footer.blurb}
            </p>
            <div className="mt-7 flex items-center gap-2">
              <a
                href={config.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-brand-cream/20 text-brand-cream/70 transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
              >
                <Linkedin className="h-3.5 w-3.5" />
              </a>
              <a
                href={config.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-brand-cream/20 text-brand-cream/70 transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
              >
                <Instagram className="h-3.5 w-3.5" />
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <h2 className="font-ui text-[9.5px] font-semibold uppercase tracking-[0.3em] text-primary">
              {c.footer.servicesTitle}
            </h2>
            <ul className="mt-5 space-y-2.5">
              {pillars.map((pillar) => (
                <li key={pillar.no}>
                  <Link
                    to={serviceUrl(lang, pillar.services[0])}
                    className="group inline-flex items-center gap-1.5 text-[13px] text-brand-cream/65 transition-colors hover:text-brand-cream"
                  >
                    {pillar.title}
                    <ArrowUpRight className="h-3 w-3 opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.12}>
            <h2 className="font-ui text-[9.5px] font-semibold uppercase tracking-[0.3em] text-primary">
              {c.footer.companyTitle}
            </h2>
            <ul className="mt-5 space-y-2.5">
              {c.nav.map((item) => (
                <li key={item.key}>
                  <Link
                    to={pageUrl(lang, item.key)}
                    className="text-[13px] text-brand-cream/65 transition-colors hover:text-brand-cream"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to={pageUrl(lang, "booking")}
                  className="text-[13px] text-brand-cream/65 transition-colors hover:text-brand-cream"
                >
                  {c.ui.book}
                </Link>
              </li>
            </ul>
          </Reveal>

          <Reveal delay={0.18}>
            <h2 className="font-ui text-[9.5px] font-semibold uppercase tracking-[0.3em] text-primary">
              {c.footer.contactTitle}
            </h2>
            <ul className="mt-5 space-y-3.5 text-[13px] text-brand-cream/65">
              <li>
                <a
                  href={`mailto:${config.contact.email}`}
                  className="flex items-start gap-2.5 transition-colors hover:text-brand-cream"
                >
                  <Mail className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                  {config.contact.email}
                </a>
              </li>
              {config.contact.phone ? (
                <li>
                  <a
                    href={`tel:${config.contact.phoneHref}`}
                    dir="ltr"
                    className="flex items-start gap-2.5 transition-colors hover:text-brand-cream"
                  >
                    <Phone className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                    {config.contact.phone}
                  </a>
                </li>
              ) : null}
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                {config.contact.address[lang] || config.contact.address.fr}
              </li>
            </ul>
            {config.contact.whatsapp ? (
              <a
                href={whatsappHref(lang)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-full border border-brand-cream/25 px-4 py-2 font-ui text-[9.5px] font-semibold uppercase tracking-[0.16em] text-brand-cream transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
              >
                {c.contact.info.whatsappLabel}
                <ArrowUpRight className="h-3 w-3" />
              </a>
            ) : null}
          </Reveal>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-brand-cream/12 pt-6 md:flex-row md:items-center md:justify-between">
          <p className="max-w-2xl text-[11px] leading-relaxed text-brand-cream/40">{c.footer.notice}</p>
          <p className="font-ui text-[9.5px] uppercase tracking-[0.2em] text-brand-cream/40">
            © {config.brand.name} · {c.footer.legal}
          </p>
        </div>
      </div>
    </footer>
  );
}