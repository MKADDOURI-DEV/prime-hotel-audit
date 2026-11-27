import { Link, useLocation } from "@tanstack/react-router";
import { cn } from "@/lib/utils";
import { LANGS, switchLangUrl } from "@/lib/i18n";

export default function LangSwitch({ lang, tone = "light" }) {
  const { pathname } = useLocation();
  const dark = tone === "dark";

  return (
    <div
      className={cn(
        "flex items-center rounded-full border p-0.5 font-ui text-[9.5px] font-semibold uppercase tracking-[0.14em]",
        dark ? "border-brand-cream/25" : "border-border"
      )}
      aria-label="Language"
    >
      {LANGS.map((item) => {
        const active = item.code === lang;
        return (
          <Link
            key={item.code}
            to={switchLangUrl(pathname, item.code)}
            className={cn(
              "rounded-full px-2.5 py-1.5 transition-all duration-400",
              active
                ? "bg-primary text-primary-foreground"
                : dark
                  ? "text-brand-cream/60 hover:text-brand-cream"
                  : "text-muted-foreground hover:text-foreground"
            )}
            aria-current={active ? "true" : undefined}
          >
            {item.short}
          </Link>
        );
      })}
    </div>
  );
}