import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { getContent } from "@/content";
import { pageUrl } from "@/lib/i18n";

/** Slim call-to-action strip inviting visitors to book an appointment. */
export default function BookingBanner({ lang }) {
  const c = getContent(lang);
  const banner = c.booking.banner;

  return (
    <section className="border-y border-border bg-brand-light">
      <div className="container-lux flex flex-col gap-6 py-12 md:flex-row md:items-center md:justify-between md:py-14">
        <div className="flex items-start gap-4">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
          <div>
            <h2 className="display-3 text-foreground">{banner.title}</h2>
            <p className="mt-2 max-w-xl text-[13px] leading-relaxed text-muted-foreground">
              {banner.text}
            </p>
          </div>
        </div>
        <Link to={pageUrl(lang, "booking")} className="btn-ink shrink-0">
          {c.ui.book}
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </section>
  );
}