import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import { IMG, IMG_ALT } from "@/content/images";
import { pageUrl } from "@/lib/i18n";
import BrandMark from "../site/BrandMark";
import Marquee from "../site/Marquee";

const EASE = [0.22, 1, 0.36, 1];

const line = {
  hidden: { y: "115%" },
  show: (index) => ({
    y: "0%",
    transition: { duration: 1.1, ease: EASE, delay: 0.2 + index * 0.13 },
  }),
};

export default function Hero({ c, lang }) {
  const hero = c.home.hero;
  const alt = IMG_ALT[lang] || IMG_ALT.fr;
  const terms = hero.caption
    .split("·")
    .map((term) => term.trim())
    .filter(Boolean);

  return (
    <section className="relative overflow-hidden bg-brand-ink text-brand-cream grain">
      <div className="container-lux relative grid gap-12 pb-14 pt-[116px] md:pt-[144px] lg:grid-cols-[1.06fr_0.94fr] lg:items-center lg:gap-16 lg:pb-20">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="flex items-center gap-3"
          >
            <BrandMark className="h-5 w-5 text-primary" />
            <span className="eyebrow-ink">{hero.eyebrow}</span>
          </motion.div>

          <h1 className="display-hero mt-7 text-balance text-brand-cream text-[clamp(2.05rem,5.4vw,4.3rem)]">
            <span className="block overflow-hidden pb-1">
              <motion.span custom={0} variants={line} initial="hidden" animate="show" className="block">
                {hero.title1}
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-1">
              <motion.span
                custom={1}
                variants={line}
                initial="hidden"
                animate="show"
                className="block text-primary"
              >
                {hero.title2}
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.55 }}
            className="mt-7 max-w-xl text-[14.5px] leading-[1.9] text-brand-cream/65 md:text-[16px]"
          >
            {hero.lead}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.68 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <Link to={pageUrl(lang, "booking")} className="btn-bone sheen">
              {hero.primary}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <Link to={pageUrl(lang, "contact")} className="btn-outline-bone">
              {hero.secondary}
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, ease: EASE, delay: 0.9 }}
            className="mt-12 flex items-center gap-3 border-t border-brand-cream/12 pt-5"
          >
            <span className="font-mono text-[10px] tracking-[0.2em] text-primary">01</span>
            <span className="font-ui text-[9.5px] uppercase tracking-[0.26em] text-brand-cream/40">
              {hero.caption}
            </span>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.3, ease: EASE, delay: 0.2 }}
          className="relative"
        >
          <div className="relative overflow-hidden rounded-[26px]">
            <div className="aspect-[4/5] w-full sm:aspect-[5/4] lg:aspect-[4/5]">
              <Image src={IMG.hero} alt={alt.hero} className="h-full w-full object-cover" />
            </div>
            <span className="pointer-events-none absolute inset-0 rounded-[26px] ring-1 ring-inset ring-brand-cream/15" />
          </div>

          <div className="absolute -bottom-5 start-4 hidden items-center gap-3 rounded-full border border-brand-cream/15 bg-brand-ink/90 px-4 py-2.5 backdrop-blur md:flex">
            <BrandMark className="h-4 w-4 text-primary" />
            <span className="font-ui text-[9px] uppercase tracking-[0.22em] text-brand-cream/70">
              {[c.home.facts[0]?.value, c.home.facts[0]?.label].filter(Boolean).join(" · ")}
            </span>
          </div>
        </motion.div>
      </div>

      <div className="relative border-t border-brand-cream/12 py-4">
        <Marquee
          items={terms}
          itemClassName="font-ui text-[9.5px] uppercase tracking-[0.34em] text-brand-cream/45"
        />
      </div>
    </section>
  );
}