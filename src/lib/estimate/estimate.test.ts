import { describe, expect, it, vi } from "vitest";
import type { PriceTable } from "@/config/estimator";
import { estimateRange, formatAED } from "@/lib/estimate/estimate";
import { estimateSchema } from "@/lib/estimate/schema";

vi.mock("server-only", () => ({}));

describe("price table", () => {
  it("ships empty: no price range is shown until BigTree approves real figures", async () => {
    const { pricePerUnitAED } = await import("@/config/estimator-prices");
    expect(pricePerUnitAED).toEqual({});
  });
});

describe("estimateRange", () => {
  // Test figures only, not real prices.
  const table: PriceTable = { cafe: { modern_industrial: [1234, 2345] } };

  it("multiplies by quantity and rounds outward to AED 1,000", () => {
    expect(estimateRange(table, "cafe", "modern_industrial", 40)).toEqual({
      min: 49_000, // 49,360 rounded down
      max: 94_000, // 93,800 rounded up
    });
  });

  it("returns null when there is no approved range for the selection", () => {
    expect(estimateRange(table, "cafe", "classic", 40)).toBeNull();
    expect(estimateRange(table, "office", "modern_industrial", 40)).toBeNull();
    expect(estimateRange({}, "cafe", "modern_industrial", 40)).toBeNull();
  });

  it("formats amounts in AED", () => {
    expect(formatAED(94_000)).toBe("AED 94,000");
  });
});

describe("estimateSchema", () => {
  const valid = {
    industry: "cafe",
    units: "40",
    style: "modern_industrial",
    company: "  Haddad\nHospitality ",
    email: "layla@haddad.ae",
    phoneCountry: "AE",
    phone: "052 727 4926",
  };

  it("normalizes a valid request", () => {
    expect(estimateSchema.parse(valid)).toEqual({
      industry: "cafe",
      units: 40,
      style: "modern_industrial",
      company: "Haddad Hospitality",
      email: "layla@haddad.ae",
      whatsapp: "+971527274926",
    });
  });

  it("reports each invalid field", () => {
    const result = estimateSchema.safeParse({
      ...valid,
      industry: "spaceport",
      units: "0",
      style: "",
      email: "layla@",
      phone: "12",
    });
    expect(result.success).toBe(false);
    const fields = result.error!.issues.map((issue) => issue.path[0]);
    expect(fields).toEqual(expect.arrayContaining(["industry", "units", "style", "email"]));
  });

  it("rejects an excluded country code", () => {
    expect(estimateSchema.safeParse({ ...valid, phoneCountry: "IL" }).success).toBe(false);
  });

  it("rejects fractional and oversized quantities", () => {
    expect(estimateSchema.safeParse({ ...valid, units: "2.5" }).success).toBe(false);
    expect(estimateSchema.safeParse({ ...valid, units: "5001" }).success).toBe(false);
  });

  it("rejects an invalid WhatsApp number on the phone field", () => {
    const result = estimateSchema.safeParse({ ...valid, phone: "12" });
    expect(result.error?.issues[0]?.path).toEqual(["phone"]);
  });
});
