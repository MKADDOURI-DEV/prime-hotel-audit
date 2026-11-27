import { Link } from "@tanstack/react-router";
import { ArrowUpRight, FileText, MessageCircle } from "lucide-react";
import { pageUrl } from "@/lib/i18n";
import { whatsappHref } from "@/content/config";
import Reveal from "@/components/site/Reveal";

export default function ConversionBand({ c, lang }) {
  const s = c.home.conversion;

  return (
    <section className="border-y border-border bg-brand-light py-16 md:py-20">
      <div className="container-lux grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16">
        <Reveal>
          <span className="eyebrow">{s.eyebrow}</span>
          <h2 className="display-2 mt-4 text-balance text-foreground">{s.title}</h2>
          <p className="mt-4 max-w-md text-[14px] leading-[1.9] text-muted-foreground">{s.text}</p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Link to={pageUrl(lang, "contact")} className="btn-gold sheen">
              {s.audit}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <Link to={pageUrl(lang, "contact")} className="btn-ghost">
              <FileText className="h-3.5 w-3.5" />
              {s.quote}
            </Link>
            <a
              href={whatsappHref(lang)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              {s.contact}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}