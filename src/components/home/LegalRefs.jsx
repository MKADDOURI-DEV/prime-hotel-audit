import { ExternalLink, Landmark } from "lucide-react";
import SectionHeading from "@/components/site/SectionHeading";
import Reveal from "@/components/site/Reveal";

export default function LegalRefs({ c }) {
  const refs = c.loi.refs;

  return (
    <section className="bg-background py-20 md:py-24">
      <div className="container-lux">
        <SectionHeading eyebrow={c.home.loi.eyebrow} title={refs.title} lead={refs.lead} />

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {refs.items.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.05}>
              <div className="card-lux flex h-full items-start gap-4 p-6 md:p-7">
                <span className="numeral text-[1.4rem] text-primary/40">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-heading text-[16px] leading-snug text-foreground md:text-[17px]">
                    {item.href ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-start gap-1.5 transition-colors hover:text-primary"
                      >
                        {item.title}
                        <ExternalLink className="mt-1 h-3 w-3 shrink-0" />
                      </a>
                    ) : (
                      item.title
                    )}
                  </h3>
                  <p className="mt-2 text-[12.5px] leading-relaxed text-muted-foreground">
                    {item.note}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {refs.sources.map((source) => (
            <a
              key={source.href}
              href={source.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 rounded-[14px] border border-border bg-card px-5 py-4 transition-colors duration-500 hover:border-primary/40"
            >
              <span className="flex items-center gap-3 text-[12.5px] leading-snug text-foreground/85">
                <Landmark className="h-4 w-4 shrink-0 text-primary" />
                {source.label}
              </span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" />
            </a>
          ))}
        </div>

        <p className="mt-6 max-w-2xl text-[11.5px] leading-relaxed text-muted-foreground">
          {refs.note}
        </p>
      </div>
    </section>
  );
}