import { getContent } from "@/content";
import { IMG, IMG_ALT } from "@/content/images";
import SiteShell from "@/components/site/SiteShell";
import PageHero from "@/components/site/PageHero";
import SectionHeading from "@/components/site/SectionHeading";
import Reveal from "@/components/site/Reveal";
import CtaBand from "@/components/site/CtaBand";
import { RevealGroup, RevealItem } from "@/components/site/Reveal";

export default function MethodologiePage({ lang }) {
  const c = getContent(lang);
  const page = c.methodologie;
  const alt = IMG_ALT[lang] || IMG_ALT.fr;

  return (
    <SiteShell lang={lang}>
      <PageHero
        eyebrow={page.hero.eyebrow}
        title={page.hero.title}
        lead={page.hero.lead}
        image={IMG.detail}
        imageAlt={alt.detail}
      />

      <section className="border-b border-border bg-background py-16 md:py-24">
        <div className="container-lux grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:gap-20">
          <SectionHeading eyebrow={page.intro.eyebrow} title={page.intro.title} />
          <Reveal delay={0.1}>
            <p className="border-t border-border pt-8 text-[15px] leading-[1.95] text-muted-foreground lg:border-t-0 lg:pt-0">
              {page.intro.text}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-background py-16 md:py-24">
        <div className="container-lux">
          {page.steps.map((step, index) => (
            <Reveal key={step.n} delay={0.03}>
              <div className="grid gap-6 border-t border-border py-10 md:grid-cols-[110px_minmax(0,1fr)_minmax(0,1fr)] md:gap-12 md:py-12">
                <span className="numeral text-[2.6rem] text-primary/30 md:text-[3.2rem]">{step.n}</span>
                <div>
                  <h2 className="display-3 text-foreground">{step.title}</h2>
                  <p className="mt-3 max-w-md text-[13.5px] leading-[1.9] text-muted-foreground">
                    {step.text}
                  </p>
                </div>
                <ul className="space-y-2 md:pt-1">
                  {step.items.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-[12.5px] leading-relaxed text-foreground/70">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-brand-light py-20 md:py-24">
        <div className="container-lux">
          <SectionHeading eyebrow={page.principles.eyebrow} title={page.principles.title} />
          <RevealGroup className="mt-14 grid gap-5 md:grid-cols-3">
            {page.principles.items.map((item, index) => (
              <RevealItem key={item.title}>
                <div className="h-full rounded-[20px] border border-border bg-card p-7 transition-all duration-500 hover:-translate-y-1 hover:border-primary/40 md:p-9">
                  <span className="font-mono text-[10px] tracking-[0.24em] text-primary">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-7 display-3 text-foreground">{item.title}</h3>
                  <p className="mt-3 text-[13px] leading-[1.85] text-muted-foreground">{item.text}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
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