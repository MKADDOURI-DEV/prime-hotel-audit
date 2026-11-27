import { getContent } from "@/content";
import { IMG, IMG_ALT } from "@/content/images";
import SiteShell from "@/components/site/SiteShell";
import PageHero from "@/components/site/PageHero";
import SectionHeading from "@/components/site/SectionHeading";
import Reveal from "@/components/site/Reveal";
import CountUp from "@/components/site/CountUp";
import CtaBand from "@/components/site/CtaBand";
import { RevealGroup, RevealItem } from "@/components/site/Reveal";

export default function AboutPage({ lang }) {
  const c = getContent(lang);
  const about = c.about;
  const alt = IMG_ALT[lang] || IMG_ALT.fr;

  return (
    <SiteShell lang={lang}>
      <PageHero
        eyebrow={about.hero.eyebrow}
        title={about.hero.title}
        lead={about.hero.lead}
        image={IMG.dossier}
        imageAlt={alt.dossier}
      />

      <section className="bg-background py-20 md:py-28">
        <div className="container-lux grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading eyebrow={about.story.eyebrow} title={about.story.title} />
          </div>
          <div>
            {about.story.paragraphs.map((paragraph, index) => (
              <Reveal key={paragraph.slice(0, 24)} delay={index * 0.08}>
                <p
                  className={
                    index === 0
                      ? "border-t border-border pt-8 font-heading text-[19px] leading-[1.6] text-foreground/85 md:text-[21px]"
                      : "mt-6 text-[14px] leading-[1.95] text-muted-foreground"
                  }
                >
                  {paragraph}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-brand-light py-20 md:py-28">
        <div className="container-lux">
          <SectionHeading eyebrow={about.values.eyebrow} title={about.values.title} />
          <RevealGroup className="mt-14 grid gap-5 md:grid-cols-3">
            {about.values.items.map((item, index) => (
              <RevealItem key={item.title}>
                <div className="group h-full rounded-[20px] border border-border bg-card p-7 transition-all duration-500 hover:-translate-y-1 hover:border-primary/40 md:p-9">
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

      <section className="bg-background">
        <div className="container-lux grid grid-cols-2 divide-x divide-border border-b border-border rtl:divide-x-reverse md:grid-cols-4">
          {about.numbers.map((item, index) => (
            <Reveal key={item.label} delay={index * 0.06}>
              <div className="px-4 py-10 text-center md:py-14">
                {item.value ? (
                  <CountUp
                    value={item.value}
                    className="numeral block text-[clamp(2rem,3.6vw,3rem)] text-foreground"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="numeral block text-[clamp(2rem,3.6vw,3rem)] text-primary/30"
                  >
                    —
                  </span>
                )}
                <div className="mt-3 text-[11px] uppercase leading-relaxed tracking-[0.1em] text-muted-foreground">
                  {item.label}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-background py-20 md:py-28">
        <div className="container-lux grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading eyebrow={about.approach.eyebrow} title={about.approach.title} />
            <Reveal delay={0.14}>
              <p className="mt-6 max-w-md text-[14px] leading-[1.9] text-muted-foreground">
                {about.approach.text}
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <ul className="divide-y divide-border border-y border-border">
              {about.approach.points.map((point, index) => (
                <li key={point} className="flex items-start gap-5 py-5">
                  <span className="font-mono text-[10px] tracking-[0.2em] text-primary">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[13.5px] leading-relaxed text-foreground/80">{point}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <CtaBand
        lang={lang}
        title={about.cta.title}
        text={about.cta.text}
        primary={about.cta.primary}
        secondary={about.cta.secondary}
        primaryKey="contact"
        secondaryKey="services"
      />
    </SiteShell>
  );
}