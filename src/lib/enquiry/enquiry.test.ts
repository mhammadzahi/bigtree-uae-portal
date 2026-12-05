import { describe, expect, it } from "vitest";
import { enquirySchema, toE164 } from "@/lib/enquiry/schema";
import { countries, gccCountries } from "@/lib/enquiry/countries";
import { REFERENCE_PATTERN, generateReference } from "@/lib/enquiry/reference";
import { createRateLimiter } from "@/lib/rate-limit";

const valid = {
  fullName: "  Layla   Haddad ",
  email: "layla@studio.ae",
  phoneCountry: "AE",
  phone: "052 727 4926",
  company: "Haddad\nInteriors",
  role: "interior_designer",
  projectType: "hotel",
  projectCountry: "SA",
  details: "  ",
};

describe("enquirySchema", () => {
  it("normalizes a valid enquiry", () => {
    const result = enquirySchema.parse(valid);
    expect(result).toEqual({
      fullName: "Layla Haddad",
      email: "layla@studio.ae",
      phone: "+971527274926",
      company: "Haddad Interiors", // newline collapsed: can't reach email headers
      role: "interior_designer",
      projectType: "hotel",
      projectCountry: "SA",
      details: null,
    });
  });

  it("reports each invalid field with a specific message", () => {
    const result = enquirySchema.safeParse({
      ...valid,
      fullName: " ",
      email: "layla@",
      role: "astronaut",
      projectCountry: "XX",
    });
    expect(result.success).toBe(false);
    const fields = result.error!.issues.map((issue) => issue.path[0]);
    expect(fields).toEqual(expect.arrayContaining(["fullName", "email", "role", "projectCountry"]));
  });

  it("rejects an invalid phone number on the phone field", () => {
    const result = enquirySchema.safeParse({ ...valid, phone: "12" });
    expect(result.error?.issues[0]?.path).toEqual(["phone"]);
  });
});

describe("toE164", () => {
  it("handles local, prefixed and international formats", () => {
    expect(toE164("AE", "0527274926")).toBe("+971527274926");
    expect(toE164("AE", "+971 52 727 4926")).toBe("+971527274926");
    expect(toE164("SA", "05 1234 5678")).toBe("+966512345678");
    expect(toE164("GB", "020 7946 0000")).toBe("+442079460000");
    expect(toE164("IN", "098765 43210")).toBe("+919876543210");
    // A number typed with its own international prefix keeps that country.
    expect(toE164("AE", "+44 20 7946 0000")).toBe("+442079460000");
    expect(toE164("AE", "0044 20 7946 0000")).toBe("+442079460000");
  });

  it("rejects malformed numbers", () => {
    expect(toE164("AE", "52-abc")).toBeNull();
    expect(toE164("AE", "1234567890123")).toBeNull();
    expect(toE164("XX", "0527274926")).toBeNull();
  });
});

describe("countries", () => {
  it("lists every country once, with the GCC first", () => {
    expect(countries.length).toBeGreaterThan(240);
    expect(new Set(countries.map((c) => c.code)).size).toBe(countries.length);
    expect(gccCountries.map((c) => c.code)).toEqual(["AE", "SA", "QA", "KW", "BH", "OM"]);
    expect(countries.slice(0, 6)).toEqual(gccCountries);
    expect(countries.find((c) => c.code === "IL")).toBeUndefined();
    expect(countries.find((c) => c.code === "GB")).toMatchObject({
      name: "United Kingdom",
      dialCode: "44",
    });
  });
});

describe("generateReference", () => {
  it("uses the Dubai date and an unambiguous random suffix", () => {
    // 22:30 UTC on 4 Dec is already 5 Dec in Dubai (UTC+4).
    const ref = generateReference(new Date("2026-12-04T22:30:00Z"));
    expect(ref).toMatch(REFERENCE_PATTERN);
    expect(ref.startsWith("BT-261205-")).toBe(true);
  });

  it("produces different references", () => {
    const refs = new Set(Array.from({ length: 200 }, () => generateReference()));
    expect(refs.size).toBe(200);
  });
});

describe("createRateLimiter", () => {
  it("allows up to the limit per key within the window, then resets", () => {
    const allow = createRateLimiter({ limit: 2, windowMs: 1000 });
    expect(allow("a", 0)).toBe(true);
    expect(allow("a", 10)).toBe(true);
    expect(allow("a", 20)).toBe(false);
    expect(allow("b", 20)).toBe(true);
    expect(allow("a", 1001)).toBe(true);
  });
});
