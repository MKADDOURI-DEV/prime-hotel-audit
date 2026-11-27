import { getContent } from "@/content";
import { IMG, IMG_ALT } from "@/content/images";
import SiteShell from "@/components/site/SiteShell";
import PageHero from "@/components/site/PageHero";
import SectionHeading from "@/components/site/SectionHeading";
import Reveal from "@/components/site/Reveal";
import CtaBand from "@/components/site/CtaBand";
import { Check, ExternalLink, ShieldAlert, Star } from "lucide-react";

export default function LoiPage({ lang }) {
  const c = getContent(lang);
  const page = c.loi;
  const alt = IMG_ALT[lang] || IMG_ALT.fr;

  return (
    <SiteShell lang={lang}>
      <PageHero
        eyebrow={page.hero.eyebrow}
        title={page.hero.title}
        lead={page.hero.lead}
        image={IMG.dossier}
        imageAlt={alt.dossier}
      />

      <section className="border-b border-border bg-brand-light">
        <div className="container-lux py-6">
          <Reveal>
            <p className="flex items-start gap-3 text-[12px] leading-relaxed text-foreground/70">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              {page.hero.disclaimer}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-background py-16 md:py-24">
        <div className="container-lux grid gap-12 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-20">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="font-ui text-[9.5px] font-semibold uppercase tracking-[0.26em] text-primary">
              {c.ui.onThisPage}
            </h2>
            <ol className="mt-5 space-y-2.5 border-s border-border ps-4">
              {page.sections.map((section, index) => (
                <li key={section.title}>
                  <a
                    href={`#section-${index + 1}`}
                    className="text-[12px] leading-snug text-muted-foreground transition-colors hover:text-primary"
                  >
                    {section.title}
                  </a>
                </li>
              ))}
            </ol>
          </aside>

          <div>
            {page.sections.map((section, index) => (
              <Reveal key={section.title} delay={0.02}>
                <article
                  id={`section-${index + 1}`}
                  className="scroll-mt-28 border-t border-border py-8 first:border-t-0 first:pt-0"
                >
                  <span className="font-mono text-[10px] tracking-[0.24em] text-primary">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h2 className="display-3 mt-2 text-foreground">{section.title}</h2>
                  <p className="mt-3 max-w-2xl text-[13.5px] leading-[1.95] text-muted-foreground">
                    {section.text}
                  </p>
                  {section.items ? (
                    <ul className="mt-5 space-y-2.5">
                      {section.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-[12.5px] leading-relaxed text-foreground/70"
                        >
                          <Star className="mt-0.5 h-3 w-3 shrink-0 fill-primary/70 text-primary/70" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-brand-light py-20 md:py-24">
        <div className="container-lux">
          <SectionHeading title={page.compare.title} lead={page.compare.lead} />

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-[20px] border border-border bg-card p-7 md:p-9">
                <div className="flex items-center gap-3">
                  <Check className="h-4 w-4 text-primary" />
                  <span className="font-ui text-[9.5px] font-semibold uppercase tracking-[0.24em] text-primary">
                    {page.compare.internalTitle}
                  </span>
                </div>
                <ul className="mt-6 divide-y divide-border border-t border-border">
                  {page.compare.internal.map((item) => (
                    <li key={item} className="py-3 text-[13px] leading-relaxed text-muted-foreground">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="relative h-full overflow-hidden rounded-[20px] bg-brand-ink p-7 text-brand-cream grain md:p-9">
                <div className="relative flex items-center gap-3">
                  <ShieldAlert className="h-4 w-4 text-primary" />
                  <span className="font-ui text-[9.5px] font-semibold uppercase tracking-[0.24em] text-brand-cream">
                    {page.compare.officialTitle}
                  </span>
                </div>
                <ul className="relative mt-6 divide-y divide-brand-cream/12 border-t border-brand-cream/12">
                  {page.compare.official.map((item) => (
                    <li key={item} className="py-3 text-[13px] leading-relaxed text-brand-cream/60">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-background py-20 md:py-24">
        <div className="container-lux">
          <SectionHeading title={page.refs.title} lead={page.refs.lead} />

          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {page.refs.items.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.05}>
                <div className="card-lux flex h-full items-start gap-5 p-7">
                  <span className="numeral text-[1.6rem] text-primary/40">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-heading text-[19px] leading-snug text-foreground">{item.title}</h3>
                    <p className="mt-2 text-[12.5px] leading-relaxed text-muted-foreground">{item.note}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[12px] text-muted-foreground">{page.refs.ministry}</p>
            <a
              href="https://www.tourisme.gov.ma/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-ui text-[9.5px] font-semibold uppercase tracking-[0.22em] text-foreground transition-colors hover:text-primary"
            >
              {page.refs.linkLabel}
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </section>

      <CtaBand
        lang={lang}
        title={page.cta.title}
        text={page.cta.text}
        primary={page.cta.primary}
        secondary={page.cta.secondary}
        primaryKey="contact"
        secondaryKey="services"
      />
    </SiteShell>
  );
}