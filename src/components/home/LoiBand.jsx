import { Link } from "@tanstack/react-router";
import { ArrowRight, Star } from "lucide-react";
import { pageUrl } from "@/lib/i18n";
import Reveal from "@/components/site/Reveal";

export default function LoiBand({ c, lang }) {
  const section = c.home.loi;

  return (
    <section className="border-y border-border bg-brand-light py-20 md:py-24">
      <div className="container-lux grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
        <Reveal>
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-primary" />
            <span className="eyebrow">{section.eyebrow}</span>
          </div>
          <h2 className="display-1 mt-5 text-balance text-foreground">{section.title}</h2>
          <p className="mt-6 max-w-md text-[14px] leading-[1.9] text-muted-foreground">{section.text}</p>
        </Reveal>

        <Reveal delay={0.12}>
          <ul className="divide-y divide-border border-y border-border">
            {section.bullets.map((bullet) => (
              <li key={bullet} className="flex items-start gap-4 py-4">
                <Star className="mt-0.5 h-3.5 w-3.5 shrink-0 fill-primary text-primary" />
                <span className="text-[13.5px] leading-relaxed text-foreground/80">{bullet}</span>
              </li>
            ))}
          </ul>
          <Link
            to={pageUrl(lang, "loi")}
            className="group mt-8 inline-flex items-center gap-2 font-ui text-[10px] font-semibold uppercase tracking-[0.22em] text-foreground"
          >
            <span className="link-underline">{section.cta}</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}