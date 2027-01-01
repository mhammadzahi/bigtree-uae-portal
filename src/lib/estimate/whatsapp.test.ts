import { describe, expect, it } from "vitest";
import { quoteHrefFor, site, whatsappHref } from "@/config/site";
import { estimateWhatsappMessage } from "@/lib/estimate/whatsapp";
import type { EstimateRequest } from "@/lib/estimate/schema";

// A visitor's submission, with values that are easy to spot in a URL.
const visitor = {
  industry: "restaurant",
  units: 80,
  style: "modern",
  company: "Zqx Visitor Company",
  email: "zqx.visitor@example.com",
  phoneCountry: "+971",
  phone: "501239876",
} as unknown as EstimateRequest;

const visitorData = [
  "Zqx Visitor Company",
  "zqx.visitor@example.com",
  "501239876",
  "Zqx",
  "zqx",
  "example.com",
];

/** Every form of the value a link could carry: plain, URL-encoded, form-encoded. */
function leaks(href: string): string[] {
  const decoded = decodeURIComponent(href);
  return visitorData.filter(
    (value) =>
      href.includes(value) ||
      decoded.includes(value) ||
      href.includes(encodeURIComponent(value)) ||
      href.toLowerCase().includes(value.toLowerCase()),
  );
}

describe("estimator WhatsApp link", () => {
  for (const locale of ["en", "ar"] as const) {
    for (const reference of ["BT-270101-K7Q2XM", null]) {
      it(`carries no visitor data (${locale}, reference ${reference ? "sent" : "missing"})`, () => {
        const href = whatsappHref(estimateWhatsappMessage(visitor, reference, locale))!;
        expect(href.startsWith("https://wa.me/")).toBe(true);
        expect(leaks(href)).toEqual([]);
      });
    }
  }

  it("keeps the project details and the reference, so the team can match the lead", () => {
    const en = estimateWhatsappMessage(visitor, "BT-270101-K7Q2XM", "en");
    expect(en).toContain("Reference: BT-270101-K7Q2XM");
    expect(en).toContain("Project: Restaurant, 80");
    const ar = estimateWhatsappMessage(visitor, "BT-270101-K7Q2XM", "ar");
    expect(ar).toContain("الرقم المرجعي: BT-270101-K7Q2XM");
    expect(ar).toContain("المشروع:");
    expect(estimateWhatsappMessage(visitor, null, "en")).not.toContain("Reference");
  });
});

describe("the site's other contact links", () => {
  it("are fixed: the site's own number, email and messages, never visitor input", () => {
    const links = [
      whatsappHref(),
      quoteHrefFor("en"),
      quoteHrefFor("ar"),
      `mailto:${site.contact.email}`,
      `tel:${site.contact.phone?.replace(/\s/g, "")}`,
    ];
    for (const href of links) expect(leaks(href ?? "")).toEqual([]);
  });
});
