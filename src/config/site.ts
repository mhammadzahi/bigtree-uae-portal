/**
 * Site-wide constants. Values set to `null` are awaiting confirmation from
 * BigTree and are rendered as clearly marked placeholders in the UI.
 * Do not fill them with guessed values.
 */

type SiteContact = {
  /** WhatsApp number in international format, as displayed, e.g. "+971 5X XXX XXXX". */
  whatsapp: string | null;
  phone: string | null;
  email: string | null;
  /** Structured so the same data feeds the footer, schema.org PostalAddress and llms.txt. */
  address: {
    street: string;
    locality: string;
    country: string;
    countryCode: string;
  } | null;
};

// Phone and email confirmed by BigTree on 2026-12-01; WhatsApp and address on 2026-12-05.
const contact: SiteContact = {
  whatsapp: "+971 52 727 4926",
  phone: "+971 4 341 3334",
  email: "info@bigtree-group.com",
  address: {
    street: "Floor 27, Single Business Tower, Office 2703A, Sheikh Zayed Rd, Business Bay",
    locality: "Dubai",
    country: "United Arab Emirates",
    countryCode: "AE",
  },
};

export function formattedAddress(): string | null {
  const a = contact.address;
  return a && `${a.street}, ${a.locality}, ${a.country}`;
}

export const site = {
  name: "BigTree UAE",
  organizationName: "BigTree Group",
  /** Production origin. Canonical URLs always use this, on every environment. */
  url: "https://bigtree.ae",
  groupWebsite: "https://bigtree-group.com",
  privacyPolicyUrl: "https://bigtree-group.com/privacy-policy/",
  termsUrl: "https://bigtree-group.com/terms-of-use/",
  description:
    "Commercial furniture, upholstery fabrics, leathers, lighting and interior products for hotel, restaurant and workplace projects in the UAE and across the GCC.",
  locale: "en_AE",
  contact,
  /** BigTree Group's official profiles (bigtree-group.com's footer, plus Medium). */
  social: [
    {
      network: "linkedin",
      label: "LinkedIn",
      href: "https://www.linkedin.com/company/bigtreegroup/",
    },
    { network: "instagram", label: "Instagram", href: "https://www.instagram.com/ilovebigtree" },
    { network: "pinterest", label: "Pinterest", href: "https://www.pinterest.com/BigTreenews/" },
    { network: "facebook", label: "Facebook", href: "https://www.facebook.com/BigTreeGroup" },
    { network: "medium", label: "Medium", href: "https://medium.com/@bigtree-group" },
  ] as const,
};

export type SocialNetwork = (typeof site.social)[number]["network"];

/**
 * GCC service area (confirmed by BigTree on 2026-12-05). Cities are each
 * country's capital and main commercial centres. Drives the Organization
 * schema, the regional FAQ, the footer and llms.txt (kept in sync by tests).
 */
export const serviceArea = [
  { country: "United Arab Emirates", code: "AE", cities: ["Dubai", "Abu Dhabi", "Sharjah"] },
  { country: "Saudi Arabia", code: "SA", cities: ["Riyadh", "Jeddah", "Dammam"] },
  { country: "Qatar", code: "QA", cities: ["Doha"] },
  { country: "Kuwait", code: "KW", cities: ["Kuwait City"] },
  { country: "Bahrain", code: "BH", cities: ["Manama"] },
  { country: "Oman", code: "OM", cities: ["Muscat"] },
] as const;

/** "Saudi Arabia, Qatar, Kuwait, Bahrain and Oman" style list of country names. */
export function serviceCountriesText(): string {
  const names = serviceArea.map((area) => area.country);
  return `${names.slice(0, -1).join(", ")} and ${names.at(-1)}`;
}

/** "the United Arab Emirates (Dubai, Abu Dhabi and Sharjah), ..." with cities in brackets. */
export function serviceAreaText(): string {
  const parts = serviceArea.map((area) => {
    const cities = area.cities;
    const list =
      cities.length > 1 ? `${cities.slice(0, -1).join(", ")} and ${cities.at(-1)}` : cities[0];
    return `${area.country} (${list})`;
  });
  return `${parts.slice(0, -1).join(", ")} and ${parts.at(-1)}`;
}

export const mainNavigation = [
  { label: "Commercial furniture", href: "/commercial-furniture/" },
  { label: "Materials", href: "/materials/" },
  { label: "CAD & 3D", href: "/resources/cad-3d-models/" },
  { label: "Insights", href: "/insights/" },
  { label: "Estimator", href: "/project-estimator/" },
  { label: "Contact", href: "/contact/" },
] as const;

export const sectorLinks = [
  {
    label: "Hotel furniture",
    href: "/commercial-furniture/hotel-furniture-uae/",
    summary:
      "Guest rooms, lobbies, all day dining and public areas for hotel and serviced apartment projects.",
  },
  {
    label: "Restaurant seating",
    href: "/commercial-furniture/restaurant-seating-uae/",
    summary:
      "Dining chairs, bar stools, benches and tables for restaurants, cafés and F&B outlets.",
  },
  {
    label: "Office furniture",
    href: "/commercial-furniture/office-furniture-uae/",
    summary: "Desks, reception and breakout seating, tables and storage for offices and fit outs.",
  },
] as const;

/** Returns a wa.me link, or null while the WhatsApp number is unconfirmed. */
export function whatsappHref(message?: string): string | null {
  const number = site.contact.whatsapp?.replace(/\D/g, "");
  if (!number) return null;
  // encodeURIComponent writes spaces as %20; WhatsApp can show a "+" (form encoding) literally.
  return message
    ? `https://wa.me/${number}?text=${encodeURIComponent(message)}`
    : `https://wa.me/${number}`;
}

export const contactHref = "/contact/";

/** Quotation requests go straight to WhatsApp with a prefilled message; the contact form is the fallback. */
export const quoteHref =
  whatsappHref("Hello BigTree, I would like to request a quotation for a project.") ?? contactHref;

/** Google Maps listing for the UAE office (Bigtree Furniture LLC), used for "Get directions". */
export const officeMapUrl =
  "https://www.google.com/maps/place/Bigtree+Furniture+LLC/@25.1881629,55.2534995,17z/data=!3m1!4b1!4m6!3m5!1s0x3e5f69d9e66fe3e1:0xae04458d0924b30b!8m2!3d25.1881581!4d55.2583704!16s%2Fg%2F11ddwthw_s?entry=ttu&g_ep=EgoyMDI2MTIwMi4wIKXMDSoASAFQAw%3D%3D";
