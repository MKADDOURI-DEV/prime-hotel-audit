import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import SectionHeading from "@/components/site/SectionHeading";
import { RevealGroup, RevealItem } from "@/components/site/Reveal";

export default function MethodStrip({ c }) {
  const section = c.home.method;
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 55%"] });
  const scaleX = useSpring(scrollYProgress, { stiffness: 90, damping: 26, restDelta: 0.001 });

  return (
    <section className="bg-background py-20 md:py-28" ref={ref}>
      <div className="container-lux">
        <SectionHeading eyebrow={section.eyebrow} title={section.title} lead={section.lead} />

        <div className="relative mt-14">
          <div className="absolute inset-x-0 top-0 h-px bg-border" />
          <motion.div
            aria-hidden="true"
            style={{ scaleX }}
            className="absolute inset-x-0 top-0 h-px origin-left bg-primary"
          />

          <RevealGroup className="grid gap-x-8 gap-y-10 pt-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            {section.steps.map((step) => (
              <RevealItem key={step.n}>
                <div className="group">
                  <span className="numeral text-[2.1rem] text-primary/35 transition-colors duration-500 group-hover:text-primary">
                    {step.n}
                  </span>
                  <h3 className="mt-4 font-heading text-[19px] leading-snug text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[12.5px] leading-[1.75] text-muted-foreground">{step.text}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}