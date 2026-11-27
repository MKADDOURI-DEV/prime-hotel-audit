import Reveal from "@/components/site/Reveal";
import CountUp from "@/components/site/CountUp";

export default function Facts({ items }) {
  return (
    <section className="border-b border-border bg-background">
      <div className="container-lux">
        <div className="grid grid-cols-2 gap-px bg-border sm:grid-cols-4">
          {items.map((item, index) => (
            <Reveal key={item.label} delay={index * 0.08} className="bg-background">
              <div className="flex h-full flex-col gap-2 px-4 py-8 sm:px-6 md:py-11">
                {item.value ? (
                  <CountUp
                    value={item.value}
                    className="numeral text-[clamp(2rem,3.4vw,3rem)] text-foreground"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="numeral text-[clamp(2rem,3.4vw,3rem)] text-primary/30"
                  >
                    —
                  </span>
                )}
                <span className="max-w-[18ch] text-[11px] uppercase leading-relaxed tracking-[0.12em] text-muted-foreground">
                  {item.label}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}