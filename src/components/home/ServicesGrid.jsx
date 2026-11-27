import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/site/SectionHeading";
import Reveal from "@/components/site/Reveal";
import { pageUrl, serviceUrl } from "@/lib/i18n";

export default function ServicesGrid({ c, lang }) {
  const section = c.home.services;

  return (
    <section className="bg-background py-20 md:py-28">
      <div className="container-lux">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading eyebrow={section.eyebrow} title={section.title} className="max-w-2xl" />
          <Reveal delay={0.12}>
            <p className="max-w-sm text-[14px] leading-[1.9] text-muted-foreground lg:pb-2">
              {section.lead}
            </p>
          </Reveal>
        </div>

        <div className="mt-14 border-t border-border">
          {section.items.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.04}>
              <Link
                to={serviceUrl(lang, item.service)}
                className="group grid items-center gap-3 border-b border-border py-6 transition-colors duration-500 hover:bg-card md:grid-cols-[64px_minmax(0,1fr)_minmax(0,1.15fr)_auto] md:gap-8 md:px-3 md:py-7"
              >
                <span className="font-mono text-[10px] tracking-[0.24em] text-primary">{item.no}</span>
                <h3 className="display-2 text-foreground">{item.title}</h3>
                <p className="text-[13px] leading-[1.8] text-muted-foreground">{item.text}</p>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border text-foreground/50 transition-all duration-500 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-10 flex justify-end">
            <Link
              to={pageUrl(lang, "services")}
              className="link-underline font-ui text-[10px] font-semibold uppercase tracking-[0.22em] text-foreground"
            >
              {c.ui.allServices}
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}