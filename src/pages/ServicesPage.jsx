import { getContent } from "@/content";
import { IMG, IMG_ALT } from "@/content/images";
import SiteShell from "@/components/site/SiteShell";
import PageHero from "@/components/site/PageHero";
import SectionHeading from "@/components/site/SectionHeading";
import Reveal from "@/components/site/Reveal";
import ServiceCard from "@/components/site/ServiceCard";
import CtaBand from "@/components/site/CtaBand";
import BookingBanner from "@/components/booking/BookingBanner";

export default function ServicesPage({ lang }) {
  const c = getContent(lang);
  const page = c.servicesPage;
  const alt = IMG_ALT[lang] || IMG_ALT.fr;

  return (
    <SiteShell lang={lang}>
      <PageHero
        eyebrow={page.hero.eyebrow}
        title={page.hero.title}
        lead={page.hero.lead}
        image={IMG.restaurant}
        imageAlt={alt.restaurant}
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
          <SectionHeading eyebrow={page.hero.eyebrow} title={page.pillarsTitle} />
          <div className="mt-12 space-y-16 md:space-y-20">
            {page.pillars.map((pillar) => (
              <div key={pillar.no} id={`pilier-${pillar.no}`} className="scroll-mt-28">
                <Reveal>
                  <div className="grid gap-3 border-t border-border pt-6 md:grid-cols-[64px_minmax(0,1fr)_minmax(0,1.1fr)] md:items-baseline md:gap-8">
                    <span className="font-mono text-[10px] tracking-[0.24em] text-primary">
                      {pillar.no}
                    </span>
                    <h3 className="display-2 text-foreground">{pillar.title}</h3>
                    <p className="text-[13.5px] leading-[1.85] text-muted-foreground">{pillar.text}</p>
                  </div>
                </Reveal>
                <div className="mt-8 grid gap-5 sm:grid-cols-2">
                  {pillar.services.map((slug, index) => (
                    <Reveal key={slug} delay={index * 0.05}>
                      <ServiceCard
                        service={c.services[slug]}
                        lang={lang}
                        detailLabel={c.ui.serviceDetail}
                      />
                    </Reveal>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <BookingBanner lang={lang} />

      <CtaBand
        lang={lang}
        title={page.cta.title}
        text={page.cta.text}
        primary={page.cta.primary}
        secondary={page.cta.secondary}
        primaryKey="contact"
        secondaryKey="methodologie"
      />
    </SiteShell>
  );
}