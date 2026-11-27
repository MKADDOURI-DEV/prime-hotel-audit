import { createFileRoute } from "@tanstack/react-router";
import { config } from "@/content/config";
import { LANGS, pageUrl, serviceUrl } from "@/lib/i18n";

const PAGE_KEYS = ["home", "about", "services", "loi", "methodologie", "contact", "booking"];
const SERVICE_KEYS = [
  "visite-mystere",
  "rapport-conformite",
  "plan-action",
  "montee-en-competence",
  "accompagnement",
  "formation",
];

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: () => {
        const base = config.brand.siteUrl.replace(/\/$/, "");
        const paths = LANGS.flatMap(({ code }) => [
          ...PAGE_KEYS.map((key) => pageUrl(code, key)),
          ...SERVICE_KEYS.map((slug) => serviceUrl(code, slug)),
        ]);

        const urls = [...new Set(paths)].map(
          (path) => `  <url><loc>${base}${path === "/" ? "/" : path}</loc></url>`
        );

        const xml = [
          '<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
          ...urls,
          "</urlset>",
        ].join("\n");

        return new Response(xml, {
          headers: { "Content-Type": "application/xml; charset=utf-8" },
        });
      },
    },
  },
});