import { Image } from "@/components/ui/image";
import { IMG, IMG_ALT } from "@/content/images";
import SectionHeading from "@/components/site/SectionHeading";
import Reveal from "@/components/site/Reveal";
import Parallax from "@/components/site/Parallax";

export default function Expertise({ c, lang }) {
  const section = c.home.expertise;
  const alt = IMG_ALT[lang] || IMG_ALT.fr;

  return (
    <section className="relative overflow-hidden bg-brand-ink py-20 text-brand-cream grain md:py-28">
      <div className="container-lux relative grid gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
        <div>
          <SectionHeading eyebrow={section.eyebrow} title={section.title} dark />
          <Reveal delay={0.14}>
            <p className="mt-6 max-w-md text-[14px] leading-[1.9] text-brand-cream/60">{section.text}</p>
          </Reveal>

          <Reveal delay={0.2}>
            <Parallax strength={26} className="mt-10 hidden overflow-hidden rounded-[22px] lg:block">
              <div className="relative aspect-[16/11] overflow-hidden rounded-[22px]">
                <Image src={IMG.detail} alt={alt.detail} className="h-full w-full object-cover" />
                <span className="pointer-events-none absolute inset-0 rounded-[22px] ring-1 ring-inset ring-brand-cream/15" />
              </div>
            </Parallax>
          </Reveal>
        </div>

        <div className="space-y-0">
          {section.items.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.08}>
              <div className="group border-t border-brand-cream/12 py-8 transition-colors duration-500 first:border-t-0 first:pt-0 hover:border-primary/50">
                <div className="flex items-baseline gap-5">
                  <span className="font-mono text-[10px] tracking-[0.24em] text-primary">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="display-3 text-brand-cream">{item.title}</h3>
                    <p className="mt-3 max-w-lg text-[13.5px] leading-[1.85] text-brand-cream/55">
                      {item.text}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}