/**
 * Public address of the site, used for canonical links, the sitemap, robots, share previews and
 * structured data. SITE_URL in the hosting panel overrides it (e.g. for a staging address).
 */
export const SITE_URL = (process.env.SITE_URL?.trim() || "https://thaiprakhop.com").replace(/\/+$/, "");

export const SITE_NAME = "THAI PRAKHOP";

/** Public inbox. CONTACT_EMAIL in the hosting panel overrides this. */
export const CONTACT_EMAIL = "thaiprakhop@gmail.com";

export function salonEmail(): string {
  return process.env.CONTACT_EMAIL?.trim() || CONTACT_EMAIL;
}

/** Share preview for WhatsApp, Facebook, Instagram…: 1200×630. */
export const OG_IMAGE = { url: "/images/og.jpg", width: 1200, height: 630 } as const;

/** Exact salon pin. Directions and the contact map both open this spot. */
export const MAP_QUERY = "33.937172,-6.939844";
export const MAP_URL = `https://maps.google.com/?q=${MAP_QUERY}`;

export function mapEmbedSrc(locale: string): string {
  return `https://maps.google.com/maps?q=${MAP_QUERY}&z=17&hl=${encodeURIComponent(locale)}&output=embed`;
}

export const BUSINESS_ADDRESS = {
  streetAddress: "MAGASIN N°07 C SAAD 1, Avenue Moulay Abdella",
  addressLocality: "Harhoura, Temara",
  postalCode: "12014",
  addressCountry: "MA",
} as const;

export const OPENING_HOURS = { opens: "10:00", closes: "22:00" } as const;

export const SOCIAL_LINKS = {
  instagram: "https://www.instagram.com/thai_prakhop/",
  facebook: "https://www.facebook.com/share/1A4BEnsect/",
} as const;

/** Opens Google's "write a review" box for the THAI PRAKHOP listing. */
export const GOOGLE_REVIEW_URL = "https://search.google.com/local/writereview?placeid=ChIJATv99-sNpw0RoxaZPW_yFYI";
