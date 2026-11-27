import { cn } from "@/lib/utils";
import Reveal from "./Reveal";

/** Section title block: index rule, eyebrow, display heading, optional lead. */
export default function SectionHeading({ eyebrow, title, lead, align = "start", className, dark = false }) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow ? (
        <Reveal>
          <div className={cn("flex items-center gap-3", align === "center" && "justify-center")}>
            <span className="h-px w-8 bg-primary" />
            <span className={dark ? "eyebrow-ink" : "eyebrow"}>{eyebrow}</span>
          </div>
        </Reveal>
      ) : null}
      <Reveal delay={0.06}>
        <h2
          className={cn(
            "display-1 mt-5 text-balance",
            dark ? "text-brand-cream" : "text-foreground"
          )}
        >
          {title}
        </h2>
      </Reveal>
      {lead ? (
        <Reveal delay={0.12}>
          <p className={cn("lede mt-5", dark && "text-brand-cream/60")}>{lead}</p>
        </Reveal>
      ) : null}
    </div>
  );
}