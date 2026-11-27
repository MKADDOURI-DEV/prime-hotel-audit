export const LANGS = [
  { code: "fr", short: "FR", label: "Français" },
  { code: "en", short: "EN", label: "English" },
  { code: "ar", short: "AR", label: "العربية" },
];

/**
 * Every page has its own URL in each language.
 * Keys are language-independent so links can be built from any screen.
 */
export const PAGE_PATHS = {
  home: { fr: "/", en: "/en", ar: "/ar" },
  about: { fr: "/a-propos", en: "/en/about", ar: "/ar/man-nahnu" },
  services: { fr: "/services", en: "/en/services", ar: "/ar/khidamat" },
  loi: { fr: "/loi-80-14", en: "/en/law-80-14", ar: "/ar/qanun-80-14" },
  methodologie: { fr: "/methodologie", en: "/en/methodology", ar: "/ar/manhajiyya" },
  contact: { fr: "/contact", en: "/en/contact", ar: "/ar/ittisal" },
  booking: { fr: "/rendez-vous", en: "/en/booking", ar: "/ar/mawid" },
};

/** Service slugs are translated too: content keys stay stable. */
export const SERVICE_SLUGS = {
  fr: {
    "visite-mystere": "visite-mystere",
    "rapport-conformite": "rapport-conformite",
    "plan-action": "plan-action",
    "montee-en-competence": "montee-en-competence",
    accompagnement: "accompagnement",
    formation: "formation",
  },
  en: {
    "visite-mystere": "mystery-visit",
    "rapport-conformite": "compliance-report",
    "plan-action": "action-plan",
    "montee-en-competence": "skills-development",
    accompagnement: "advisory",
    formation: "training",
  },
  ar: {
    "visite-mystere": "ziyara-sirriya",
    "rapport-conformite": "taqrir-mutabaqa",
    "plan-action": "khitat-amal",
    "montee-en-competence": "tatwir-kafaat",
    accompagnement: "muwakkaba",
    formation: "tadrib",
  },
};

const LANG_CODES = ["fr", "en", "ar"];

/** URL of a top-level page in one language. */
export function pageUrl(lang, key) {
  const entry = PAGE_PATHS[key] || PAGE_PATHS.home;
  return entry[lang] || entry.fr;
}

/** URL of a service detail page in one language. */
export function serviceUrl(lang, slug) {
  const localized = (SERVICE_SLUGS[lang] || SERVICE_SLUGS.fr)[slug] || slug;
  const base = pageUrl(lang, "services");
  return `${base}/${localized}`;
}

/** Reverse lookup: a localized service slug back to its language-independent key. */
export function serviceKeyFromSlug(lang, slug) {
  const map = SERVICE_SLUGS[lang] || SERVICE_SLUGS.fr;
  return Object.keys(map).find((key) => map[key] === slug) || null;
}

/** Reads the current pathname back into { lang, key, slug }. */
export function parsePath(pathname) {
  const raw = pathname || "/";
  const path = raw.length > 1 ? raw.replace(/\/+$/, "") : "/";

  for (const key of Object.keys(PAGE_PATHS)) {
    for (const lang of LANG_CODES) {
      if (path === PAGE_PATHS[key][lang]) return { lang, key };
    }
  }

  for (const lang of LANG_CODES) {
    const base = PAGE_PATHS.services[lang];
    if (path.startsWith(`${base}/`)) {
      const localized = path.slice(base.length + 1);
      const match = Object.keys(SERVICE_SLUGS[lang]).find(
        (slug) => SERVICE_SLUGS[lang][slug] === localized
      );
      return { lang, key: "service", slug: match || null };
    }
  }

  if (path === "/en" || path.startsWith("/en/")) return { lang: "en", key: "unknown" };
  if (path === "/ar" || path.startsWith("/ar/")) return { lang: "ar", key: "unknown" };
  return { lang: "fr", key: "unknown" };
}

/** The same page, in another language — used by the language switcher. */
export function switchLangUrl(pathname, targetLang) {
  const { key, slug } = parsePath(pathname);
  if (key === "service" && slug) return serviceUrl(targetLang, slug);
  if (key === "unknown") return pageUrl(targetLang, "home");
  return pageUrl(targetLang, key);
}

/** Kept for older call sites: maps a French path to the given language. */
export function pathFor(lang, frPath) {
  const entry = Object.entries(PAGE_PATHS).find(([, paths]) => paths.fr === frPath);
  if (entry) return pageUrl(lang, entry[0]);
  return lang === "fr" ? frPath : `/${lang}${frPath}`;
}