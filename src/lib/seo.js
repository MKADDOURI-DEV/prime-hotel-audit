import { getContent } from "@/content";
import { config } from "@/content/config";
import { LANGS, pageUrl, serviceKeyFromSlug, serviceUrl } from "@/lib/i18n";

const LOCALES = { fr: "fr_MA", en: "en_US", ar: "ar_MA" };

const absolute = (path) => `${config.brand.siteUrl.replace(/\/$/, "")}${path === "/" ? "/" : path}`;

/** Builds the standard Open Graph + Twitter meta tags for a page. */
export function seoMeta({ title, description, path = "/", image, lang = "fr" }) {
  const url = absolute(path);
  const tags = [
    { title },
    { name: "description", content: description },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: config.brand.name },
    { property: "og:locale", content: LOCALES[lang] || LOCALES.fr },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
  ];

  const shareImage = image || config.brand.shareImage;
  if (shareImage) {
    tags.push({ property: "og:image", content: shareImage });
    tags.push({ name: "twitter:image", content: shareImage });
  }

  return tags;
}

/**
 * Full head block for a page: localized title/description, canonical URL
 * and one alternate link per language (plus x-default).
 */
export function pageHead(lang, key, slug) {
  const c = getContent(lang);
  const isService = key === "service";
  const serviceKey = isService ? serviceKeyFromSlug(lang, slug) || slug : null;
  const seo = (isService ? c.seo.service[serviceKey] : c.seo[key]) || c.seo.home;
  const path = isService ? serviceUrl(lang, serviceKey) : pageUrl(lang, key);

  const links = [
    { rel: "canonical", href: absolute(path) },
    ...LANGS.map((item) => ({
      rel: "alternate",
      hrefLang: item.code,
      href: absolute(isService ? serviceUrl(item.code, serviceKey) : pageUrl(item.code, key)),
    })),
    {
      rel: "alternate",
      hrefLang: "x-default",
      href: absolute(isService ? serviceUrl("fr", serviceKey) : pageUrl("fr", key)),
    },
  ];

  return {
    meta: seoMeta({
      title: `${seo.title} · ${config.brand.name}`,
      description: seo.description,
      path,
      lang,
    }),
    links,
  };
}