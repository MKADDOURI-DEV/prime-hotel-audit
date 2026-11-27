import { cn } from "@/lib/utils";

/** Infinite horizontal band. `items` is repeated twice for a seamless loop. */
export default function Marquee({ items, className, itemClassName, reverse = false, separator = "✦" }) {
  return (
    <div className={cn("marquee-mask w-full overflow-hidden", className)}>
      <div className="marquee-track" data-reverse={reverse ? "true" : undefined}>
        {[0, 1].map((copy) => (
          <div
            key={copy}
            className="flex shrink-0 items-center gap-8 pe-8"
            aria-hidden={copy === 1 ? "true" : undefined}
          >
            {items.map((item, index) => (
              <span key={`${item}-${index}`} className={cn("flex items-center gap-8", itemClassName)}>
                {item}
                <span className="text-primary" aria-hidden="true">
                  {separator}
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}