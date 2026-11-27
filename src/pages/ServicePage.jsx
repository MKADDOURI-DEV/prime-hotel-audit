import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Check, Star } from "lucide-react";
import { getContent } from "@/content";
import { IMG, IMG_ALT } from "@/content/images";
import SiteShell from "@/components/site/SiteShell";
import PageHero from "@/components/site/PageHero";
import Reveal from "@/components/site/Reveal";
import CtaBand from "@/components/site/CtaBand";
import BookingBanner from "@/components/booking/BookingBanner";
import { NotFound } from "@/components/NotFound";
import { pageUrl, serviceKeyFromSlug, serviceUrl } from "@/lib/i18n";

export default function ServicePage({ lang, slug }) {
  const c = getContent(lang);
  const key = serviceKeyFromSlug(lang, slug) || slug;
  const service = c.services[key];

  if (!service) return <NotFound />;

  const alt = IMG_ALT[lang] || IMG_ALT.fr;
  const others = Object.values(c.services).filter((item) => item.slug !== key);
  // The pillar this service belongs to, so a visitor landing here directly sees its place.
  const pillar = c.servicesPage.pillars.find((item) => item.services.includes(key));

  return (
    <SiteShell lang={lang}>
      <PageHero
        eyebrow={`${service.no} — ${pillar ? pillar.title : c.home.services.eyebrow}`}
        title={service.title}
        lead={service.tagline}
        image={IMG[service.image]}
        imageAlt={alt[service.image]}
      />

      <section className="bg-background py-20 md:py-24">
        <div className="container-lux grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <Reveal>
            {pillar ? (
              <Link
                to={pageUrl(lang, "services")}
                hash={`pilier-${pillar.no}`}
                className="mb-7 inline-flex items-center gap-2 border border-border px-4 py-2 font-ui text-[9.5px] font-semibold uppercase tracking-[0.2em] text-foreground/75 transition-colors duration-500 hover:border-primary hover:text-primary"
              >
                <span className="font-mono tracking-[0.18em] text-primary">{pillar.no}</span>
                {pillar.title}
              </Link>
            ) : null}
            <p className="border-s-2 border-primary ps-6 font-heading text-[20px] leading-[1.55] text-foreground/85 md:text-[23px]">
              {service.intro}
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-[20px] border border-border bg-card p-7">
              <h2 className="font-ui text-[9.5px] font-semibold uppercase tracking-[0.26em] text-primary">
                {c.ui.deliverables}
              </h2>
              <ul className="mt-5 space-y-3">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[13px] leading-relaxed text-foreground/75">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-border bg-brand-light py-20 md:py-24">
        <div className="container-lux">
          <h2 className="font-ui text-[9.5px] font-semibold uppercase tracking-[0.26em] text-primary">
            {c.ui.evaluation}
          </h2>
          <div className="mt-10 grid gap-10 md:grid-cols-2 lg:gap-x-20">
            {service.sections.map((section, index) => (
              <Reveal key={section.title} delay={index * 0.06}>
                <div className="border-t border-border pt-6">
                  <h3 className="display-3 text-foreground">{section.title}</h3>
                  <p className="mt-3 text-[13.5px] leading-[1.9] text-muted-foreground">{section.text}</p>
                  {section.items ? (
                    <ul className="mt-5 space-y-2.5">
                      {section.items.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-[12.5px] leading-relaxed text-foreground/70">
                          <Star className="mt-0.5 h-3 w-3 shrink-0 fill-primary/70 text-primary/70" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background py-20 md:py-24">
        <div className="container-lux">
          <h2 className="font-ui text-[9.5px] font-semibold uppercase tracking-[0.26em] text-primary">
            {c.ui.process}
          </h2>
          <div className="mt-8 grid gap-x-12 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {service.process.map((step, index) => (
              <Reveal key={step.title} delay={index * 0.04}>
                <div className="group border-t border-border pt-5 transition-colors duration-500 hover:border-primary">
                  <span className="font-mono text-[10px] tracking-[0.24em] text-primary">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 font-heading text-[19px] leading-snug text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[12.5px] leading-[1.8] text-muted-foreground">{step.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-16 border-t border-border pt-8">
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
              <span className="font-ui text-[9.5px] uppercase tracking-[0.24em] text-muted-foreground">
                {c.ui.allServices}
              </span>
              {others.map((item) => (
                <Link
                  key={item.slug}
                  to={serviceUrl(lang, item.slug)}
                  className="group inline-flex items-center gap-1.5 text-[13px] text-foreground/75 transition-colors hover:text-primary"
                >
                  {item.title}
                  <ArrowUpRight className="h-3 w-3 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <BookingBanner lang={lang} />

      <CtaBand
        lang={lang}
        title={c.home.cta.title}
        text={c.home.cta.text}
        primary={c.ui.ctaSecondary}
        secondary={c.ui.ctaPrimary}
        primaryKey="contact"
        secondaryKey="services"
      />
    </SiteShell>
  );
}