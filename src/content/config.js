/**
 * CENTRAL CONFIGURATION — everything a hotelier or the agency owner edits lives here.
 * Replace every value marked (placeholder) with the company's real details.
 */
export const config = {
  brand: {
    name: "MONCLASSEMENT",
    suffix: { fr: "Conseil hôtelier", en: "Hotel consulting", ar: "استشارات فندقية" },
    monogram: "MC",
    // No image logo: the brand is set as a typographic wordmark with a star mark.
    // Upload a logo and paste its URL here to replace the wordmark everywhere.
    logo: "",
    // Used for SEO canonical / Open Graph / sitemap / robots.txt — the only place the
    // public address appears. Replace it with the final domain (free URL or custom
    // domain) as soon as it is live; nothing else has to change.
    siteUrl: "https://prime-hotel-audit.base44.app",
    shareImage:
      "https://media.base44.com/images/public/6af5e8405883b031ab993d7c/247412b70_generated_5c20c343.jpg",
  },
  contact: {
    // Adresse e-mail officielle du cabinet.
    email: "contact@monclassement.ma",
    // Téléphone et WhatsApp officiels. Un champ vide n'est jamais affiché sur le site.
    phone: "+212 689 800 017",
    phoneHref: "+212689800017",
    whatsapp: "212689800017",
    whatsappMessage: {
      fr: "Bonjour, je souhaite un accompagnement qualité pour mon hôtel.",
      en: "Hello, I would like quality consulting support for my hotel.",
      ar: "مرحباً، أرغب في الحصول على استشارة جودة لفندقي.",
    },
    address: {
      fr: "Casablanca, Maroc",
      en: "Casablanca, Morocco",
      ar: "الدار البيضاء، المغرب",
    },
    hours: {
      fr: "Lundi à vendredi · 9h00 à 18h00 · Heure de Casablanca",
      en: "Monday to Friday · 09:00 to 18:00 · Casablanca time",
      ar: "الاثنين إلى الجمعة · 09:00 إلى 18:00 · توقيت الدار البيضاء",
    },
    mapQuery: "Casablanca Maroc",
    // Contact submissions are handled by submitContactRequest and ContactMessage.
  },
  /**
   * RENDEZ-VOUS — availability rules and WhatsApp destination.
   * Every slot shown on the booking page is generated from these values, and the
   * server re-checks them on each request, so changing them updates the calendar.
   */
  booking: {
    /** Appointment follow-ups use the same official contact.whatsapp number. */
    /** Africa/Casablanca — the only time zone the calendar works in. */
    timezone: "Africa/Casablanca",
    /** 0 = Sunday … 6 = Saturday. The firm's working week is Monday to Friday. */
    workingDays: [1, 2, 3, 4, 5],
    /** Opening and closing time of the bookable day. */
    workingHours: { start: "09:00", end: "17:00" },
    /** Length of one appointment, in minutes. */
    slotDurationMinutes: 30,
    /** No gap between two appointments: 09:00–17:00 gives a slot every 30 minutes. */
    breakMinutes: 0,
    /**
     * Google Calendar read for availability and written on confirmation.
     * Only ever reached server-side, through the connected Google account.
     */
    googleCalendarId:
      "a7ab84198e35533dc748c55c9ec4e24640fef3685b8cc7ba1b7161a8bf641bda@group.calendar.google.com",
  },
  social: {
    linkedin: "https://www.linkedin.com/",
    instagram: "https://www.instagram.com/",
  },
};

export function whatsappHref(lang = "fr") {
  const text = config.contact.whatsappMessage[lang] || config.contact.whatsappMessage.fr;
  return `https://wa.me/${config.contact.whatsapp}?text=${encodeURIComponent(text)}`;
}

export function mapEmbedSrc() {
  return `https://www.google.com/maps?q=${encodeURIComponent(config.contact.mapQuery)}&output=embed`;
}