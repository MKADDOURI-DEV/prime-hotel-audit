import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { pageUrl } from "@/lib/i18n";
import Reveal from "./Reveal";
import BrandMark from "./BrandMark";

/** Full-width closing invitation, used at the end of every page. */
export default function CtaBand({
  lang,
  title,
  text,
  primary,
  secondary,
  primaryKey = "contact",
  secondaryKey = "methodologie",
}) {
  return (
    <section className="relative overflow-hidden bg-brand-ink py-20 text-brand-cream grain md:py-28">
      <BrandMark className="pointer-events-none absolute -end-10 -top-10 h-56 w-56 text-brand-cream/[0.06] md:h-80 md:w-80" />
      <div className="container-lux relative">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <Reveal>
            <h2 className="display-1 max-w-[20ch] text-balance text-brand-cream">{title}</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-md text-[14.5px] leading-[1.9] text-brand-cream/60">{text}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link to={pageUrl(lang, primaryKey)} className="btn-bone sheen">
                {primary}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              {secondary ? (
                <Link to={pageUrl(lang, secondaryKey)} className="btn-outline-bone">
                  {secondary}
                </Link>
              ) : null}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}