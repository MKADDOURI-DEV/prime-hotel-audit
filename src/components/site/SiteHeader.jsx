import { useEffect, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { config } from "@/content/config";
import { pageUrl, parsePath } from "@/lib/i18n";
import BrandMark from "./BrandMark";
import LangSwitch from "./LangSwitch";
import ScrollProgress from "./ScrollProgress";

const EASE = [0.22, 1, 0.36, 1];

export default function SiteHeader({ lang, c }) {
  const { pathname } = useLocation();
  const activeKey = parsePath(pathname).key;
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <>
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        solid
          ? "border-b border-border bg-background/90 backdrop-blur-xl"
          : "border-b border-transparent"
      )}
    >
      <div className="container-lux flex h-[80px] items-center justify-between gap-6">
        <Link to={pageUrl(lang, "home")} className="group flex shrink-0 items-center gap-3">
          <BrandMark
            className={cn(
              "h-8 w-8 transition-all duration-500 group-hover:rotate-[18deg]",
              solid ? "text-primary" : "text-brand-cream"
            )}
          />
          <span className="leading-none">
            <span
              className={cn(
                "block whitespace-nowrap font-heading text-[15.5px] tracking-[0.01em] transition-colors duration-500 sm:text-[18px]",
                solid ? "text-foreground" : "text-brand-cream"
              )}
            >
              {config.brand.name}
            </span>
            <span
              className={cn(
                "mt-1 block font-ui text-[8px] uppercase tracking-[0.34em] transition-colors duration-500",
                solid ? "text-muted-foreground" : "text-brand-cream/60"
              )}
            >
              {config.brand.suffix[lang] || config.brand.suffix.fr}
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {c.nav.map((item) => {
            const isActive = activeKey === item.key;
            return (
              <Link
                key={item.key}
                to={pageUrl(lang, item.key)}
                className={cn(
                  "group relative py-2 font-ui text-[10.5px] font-semibold uppercase tracking-[0.18em] transition-colors duration-300",
                  solid
                    ? isActive
                      ? "text-primary"
                      : "text-foreground/65 hover:text-foreground"
                    : isActive
                      ? "text-brand-cream"
                      : "text-brand-cream/60 hover:text-brand-cream"
                )}
              >
                {item.label}
                <span
                  className={cn(
                    "absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-current transition-transform duration-500 group-hover:scale-x-100",
                    isActive && "scale-x-100"
                  )}
                />
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <LangSwitch lang={lang} tone={solid ? "light" : "dark"} />
          <Link
            to={pageUrl(lang, "booking")}
            className={cn(
              "group inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-ui text-[9.5px] font-semibold uppercase tracking-[0.18em] transition-all duration-500",
              solid
                ? "bg-foreground text-background hover:bg-primary hover:text-primary-foreground"
                : "bg-brand-cream text-brand-ink hover:bg-primary hover:text-primary-foreground"
            )}
          >
            {c.ui.book}
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? c.ui.close : c.ui.menu}
          aria-expanded={open}
          className={cn(
            "flex h-10 w-10 items-center justify-center rounded-full border transition-colors lg:hidden",
            solid
              ? "border-border text-foreground"
              : "border-brand-cream/30 text-brand-cream"
          )}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <ScrollProgress />
    </header>

    <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="fixed inset-x-0 bottom-0 top-[80px] z-40 overflow-y-auto bg-brand-ink lg:hidden"
          >
            <motion.nav
              initial="hidden"
              animate="show"
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } } }}
              className="container-lux flex min-h-full flex-col justify-between py-8"
            >
              <div>
                {c.nav.map((item, index) => (
                  <motion.div
                    key={item.key}
                    variants={{ hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0 } }}
                    transition={{ duration: 0.6, ease: EASE }}
                    className="border-b border-brand-cream/12"
                  >
                    <Link
                      to={pageUrl(lang, item.key)}
                      className="flex items-baseline gap-4 py-4 text-brand-cream"
                    >
                      <span className="font-mono text-[10px] tracking-[0.2em] text-primary">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="display-2">{item.label}</span>
                    </Link>
                  </motion.div>
                ))}
              </div>

              <motion.div
                variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0 } }}
                className="mt-8 flex flex-col gap-5"
              >
                <Link to={pageUrl(lang, "booking")} className="btn-bone w-full">
                  {c.ui.book}
                </Link>
                <div className="flex items-center justify-between">
                  <LangSwitch lang={lang} tone="dark" />
                  <a
                    href={`mailto:${config.contact.email}`}
                    className="font-ui text-[10.5px] uppercase tracking-[0.16em] text-brand-cream/60"
                  >
                    {config.contact.email}
                  </a>
                </div>
              </motion.div>
            </motion.nav>
          </motion.div>
        ) : null}
    </AnimatePresence>
    </>
  );
}