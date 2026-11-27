import { Link, useLocation } from "@tanstack/react-router";
import { getContent } from "@/content";
import { pageUrl, parsePath } from "@/lib/i18n";
import BrandMark from "@/components/site/BrandMark";

export function NotFound({ children }) {
  const { pathname } = useLocation();
  const lang = parsePath(pathname).lang;
  const c = getContent(lang);
  const copy = c.ui.notFound;

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-brand-ink px-6 py-24 text-center">
      <BrandMark className="h-10 w-10 text-primary" />
      <p className="mt-8 font-mono text-[11px] tracking-[0.3em] text-brand-cream/60">404</p>
      <h1 className="display-1 mt-4 max-w-lg text-balance text-brand-cream">{copy.title}</h1>
      <p className="mt-4 max-w-sm text-[13.5px] leading-relaxed text-brand-cream/70">
        {children ?? copy.text}
      </p>
      <Link to={pageUrl(lang, "home")} className="btn-bone mt-9">
        {copy.back}
      </Link>
    </div>
  );
}

export default NotFound;