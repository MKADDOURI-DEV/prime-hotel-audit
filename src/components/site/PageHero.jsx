import { Image } from "@/components/ui/image";
import { cn } from "@/lib/utils";
import Reveal from "./Reveal";
import Parallax from "./Parallax";

/**
 * Opening block shared by every inner page: ink ground, oversized serif title,
 * optional image drifting on scroll.
 */
export default function PageHero({ eyebrow, title, lead, image, imageAlt, meta, children }) {
  return (
    <section className="relative overflow-hidden bg-brand-ink pb-14 pt-[122px] text-brand-cream grain md:pb-24 md:pt-[164px]">
      <div className="container-lux relative">
        <div className={cn("grid gap-10", image && "lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-16")}>
          <div>
            {eyebrow ? (
              <Reveal>
                <div className="flex items-center gap-3">
                  <span className="h-px w-9 bg-primary" />
                  <span className="eyebrow-ink">{eyebrow}</span>
                </div>
              </Reveal>
            ) : null}

            <Reveal delay={0.08} variant="blur">
              <h1 className="display-hero mt-6 max-w-[19ch] text-balance text-brand-cream">{title}</h1>
            </Reveal>

            {lead ? (
              <Reveal delay={0.16}>
                <p className="mt-7 max-w-xl text-[14.5px] leading-[1.9] text-brand-cream/65 md:text-[16px]">
                  {lead}
                </p>
              </Reveal>
            ) : null}

            {children ? <div className="mt-9">{children}</div> : null}

            {meta ? (
              <Reveal delay={0.24}>
                <p className="mt-10 font-ui text-[9.5px] uppercase tracking-[0.26em] text-brand-cream/35">
                  {meta}
                </p>
              </Reveal>
            ) : null}
          </div>

          {image ? (
            <Reveal delay={0.18} variant="zoom">
              <Parallax strength={22} className="overflow-hidden rounded-[24px]">
                <div className="relative aspect-[5/4] overflow-hidden rounded-[24px]">
                  <Image src={image} alt={imageAlt || ""} className="h-full w-full object-cover" />
                  <span className="pointer-events-none absolute inset-0 rounded-[24px] ring-1 ring-inset ring-brand-cream/15" />
                </div>
              </Parallax>
            </Reveal>
          ) : null}
        </div>
      </div>
    </section>
  );
}