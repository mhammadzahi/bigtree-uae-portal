import { REFERENCE_PATTERN } from "@/lib/enquiry/reference-pattern";

/**
 * Lead events for Google Tag Manager's data layer. Events carry only the form
 * or link type, where the link was and the page language: never names, emails,
 * phone numbers, messages, link URLs or enquiry references.
 */

export type PageLanguage = "en" | "ar";
export type FormName = "contact" | "estimator" | "cad";
export type LinkLocation = "header" | "footer" | "content";

export type LinkClickEvent = {
  event: "whatsapp_click" | "phone_click" | "email_click";
  link_location: LinkLocation;
  page_language: PageLanguage;
};

export type LeadEvent =
  { event: "generate_lead"; form_name: FormName; page_language: PageLanguage } | LinkClickEvent;

type DataLayerWindow = { dataLayer?: unknown[] };

/** Adds an event to the data layer GTM reads. Never throws, never blocks. */
export function pushLeadEvent(
  event: LeadEvent,
  target: DataLayerWindow = window as unknown as DataLayerWindow,
) {
  try {
    target.dataLayer = target.dataLayer ?? [];
    target.dataLayer.push(event);
  } catch {
    // Analytics must never break the page.
  }
}

/** The page's language from <html lang>, as "en" or "ar". */
export function pageLanguage(lang: string | null | undefined): PageLanguage {
  return lang?.toLowerCase().startsWith("ar") ? "ar" : "en";
}

/** Which contact event a link's href stands for, or null for any other link. */
export function contactLinkEvent(href: string): LinkClickEvent["event"] | null {
  const value = href.trim().toLowerCase();
  if (value.startsWith("tel:")) return "phone_click";
  if (value.startsWith("mailto:")) return "email_click";
  if (value.startsWith("whatsapp:")) return "whatsapp_click";
  try {
    const host = new URL(value).hostname;
    if (host === "wa.me" || host === "api.whatsapp.com" || host === "web.whatsapp.com") {
      return "whatsapp_click";
    }
  } catch {
    // Relative or malformed URL: not a contact link.
  }
  return null;
}

/** Where on the page a link sits: the site header, the footer or the page content. */
export function linkLocation(link: { closest(selector: string): unknown }): LinkLocation {
  // Articles have their own <header> inside <main>: those links are page content.
  if (link.closest("main")) return "content";
  if (link.closest("header")) return "header";
  if (link.closest("footer")) return "footer";
  return "content";
}

/** The contact-link event for a click, or null when the click wasn't on a contact link. */
export function clickLeadEvent(
  target: EventTarget | null,
  lang: string | null | undefined,
): LinkClickEvent | null {
  const element = target as { closest?: (selector: string) => Element | null } | null;
  const link = element?.closest?.("a[href]") as HTMLAnchorElement | null | undefined;
  if (!link) return null;
  const event = contactLinkEvent(link.getAttribute("href") ?? "");
  if (!event) return null;
  return { event, link_location: linkLocation(link), page_language: pageLanguage(lang) };
}

type Storage = Pick<globalThis.Storage, "getItem" | "setItem">;

const COUNTED_KEY = "bt_leads_counted";

/**
 * True the first time a contact reference is seen in this browser, false after
 * that (a refresh, the back button, a shared link opened again). Only a
 * reference in the expected format counts. If storage is blocked, the lead is
 * counted and the page keeps working.
 */
export function shouldCountContactLead(reference: unknown, storage: Storage | null): boolean {
  if (typeof reference !== "string" || !REFERENCE_PATTERN.test(reference)) return false;
  try {
    if (!storage) return true;
    const counted: unknown = JSON.parse(storage.getItem(COUNTED_KEY) ?? "[]");
    const list = Array.isArray(counted) ? counted.filter((x) => typeof x === "string") : [];
    if (list.includes(reference)) return false;
    storage.setItem(COUNTED_KEY, JSON.stringify([...list, reference].slice(-20)));
    return true;
  } catch {
    return true;
  }
}
