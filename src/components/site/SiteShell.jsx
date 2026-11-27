import { useEffect } from "react";
import { getContent } from "@/content";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import PageTransition from "./PageTransition";

export default function SiteShell({ lang, children }) {
  const c = getContent(lang);

  // Keeps the document language/direction right for RTL and search engines.
  useEffect(() => {
    document.documentElement.lang = c.htmlLang;
    document.documentElement.dir = c.dir;
  }, [c.htmlLang, c.dir]);

  return (
    <div dir={c.dir} lang={c.htmlLang} className="flex min-h-screen flex-col bg-background">
      <SiteHeader lang={lang} c={c} />
      <main className="flex-1">
        <PageTransition>{children}</PageTransition>
      </main>
      <SiteFooter lang={lang} c={c} />
    </div>
  );
}