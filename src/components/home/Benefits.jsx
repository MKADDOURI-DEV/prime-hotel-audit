import SectionHeading from "@/components/site/SectionHeading";
import { RevealGroup, RevealItem } from "@/components/site/Reveal";
import Reveal from "@/components/site/Reveal";

export default function Benefits({ c }) {
  const section = c.home.benefits;

  return (
    <section className="border-t border-border bg-background py-20 md:py-28">
      <div className="container-lux">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <SectionHeading eyebrow={section.eyebrow} title={section.title} />
            <Reveal delay={0.14}>
              <p className="mt-6 max-w-sm text-[14px] leading-[1.9] text-muted-foreground">
                {section.lead}
              </p>
            </Reveal>
          </div>

          <RevealGroup className="grid gap-px overflow-hidden rounded-[20px] bg-border sm:grid-cols-2">
            {section.items.map((item, index) => (
              <RevealItem key={item.title}>
                <div className="group h-full bg-card p-7 transition-colors duration-500 hover:bg-secondary md:p-9">
                  <span className="font-mono text-[10px] tracking-[0.24em] text-primary">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-6 font-heading text-[21px] leading-snug text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[13px] leading-[1.8] text-muted-foreground">{item.text}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}