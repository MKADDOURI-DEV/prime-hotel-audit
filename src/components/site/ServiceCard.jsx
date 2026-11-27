import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import { IMG, IMG_ALT } from "@/content/images";
import { serviceUrl } from "@/lib/i18n";

/** Editorial service row: number, title, tagline, hover arrow and image. */
export default function ServiceCard({ service, lang, detailLabel }) {
  const alt = IMG_ALT[lang] || IMG_ALT.fr;

  return (
    <Link
      to={serviceUrl(lang, service.slug)}
      className="group relative flex flex-col justify-between overflow-hidden rounded-[20px] border border-border bg-card p-6 transition-all duration-500 hover:-translate-y-1 hover:border-foreground/25 hover:shadow-[0_36px_70px_-52px_rgba(20,16,14,0.55)] md:p-8"
    >
      <div className="flex items-start justify-between gap-4">
        <span className="font-mono text-[10px] tracking-[0.24em] text-primary">{service.no}</span>
        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-foreground/60 transition-all duration-500 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
          <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>

      <div className="mt-10">
        <h3 className="display-3 text-foreground">{service.title}</h3>
        <p className="mt-2 font-ui text-[11px] font-semibold uppercase tracking-[0.16em] text-primary">
          {service.tagline}
        </p>
        <p className="mt-4 text-[13px] leading-[1.8] text-muted-foreground">{service.summary}</p>
      </div>

      <div className="mt-7 overflow-hidden rounded-[14px]">
        <div className="relative aspect-[16/9] w-full img-zoom overflow-hidden rounded-[14px]">
          <Image
            src={IMG[service.image]}
            alt={alt[service.image]}
            className="h-full w-full object-cover"
          />
        </div>
      </div>

      <span className="mt-5 inline-flex items-center gap-2 font-ui text-[9.5px] font-semibold uppercase tracking-[0.2em] text-foreground/50 transition-colors group-hover:text-primary">
        {detailLabel}
      </span>
    </Link>
  );
}