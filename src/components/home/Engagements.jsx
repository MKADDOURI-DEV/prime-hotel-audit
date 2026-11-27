import SectionHeading from "@/components/site/SectionHeading";
import { RevealGroup, RevealItem } from "@/components/site/Reveal";

export default function Engagements({ c }) {
  const section = c.home.engagements;

  return (
    <section className="border-y border-border bg-brand-light py-20 md:py-28">
      <div className="container-lux">
        <SectionHeading eyebrow={section.eyebrow} title={section.title} lead={section.lead} />

        <RevealGroup className="mt-14 grid gap-5 sm:grid-cols-2">
          {section.items.map((item, index) => (
            <RevealItem key={item.title}>
              <div className="flex h-full gap-5 rounded-[20px] border border-border bg-card p-7 transition-all duration-500 hover:-translate-y-1 hover:border-primary/40 md:p-8">
                <span className="font-mono text-[10px] tracking-[0.24em] text-primary">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="display-3 text-foreground">{item.title}</h3>
                  <p className="mt-3 text-[13px] leading-[1.85] text-muted-foreground">{item.text}</p>
                </div>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}