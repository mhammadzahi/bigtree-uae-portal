import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

const { fieldErrors, fieldMessage, formLocale, formMessages } = await import("@/lib/form-messages");
const { enquirySchema } = await import("@/lib/enquiry/schema");
const { cadRequestSchema } = await import("@/lib/cad/schema");
const { estimateSchema } = await import("@/lib/estimate/schema");
const { enquiryEmail } = await import("@/lib/enquiry/email");
const { cadRequestEmail } = await import("@/lib/cad/email");
const { estimateEmail } = await import("@/lib/estimate/email");
const { estimateSummary } = await import("@/lib/estimate/estimate");
const { countryLists } = await import("@/lib/enquiry/countries");

/** Every message a schema can produce for these bad inputs. */
function messages(
  schema: { safeParse: (v: unknown) => { error?: { issues: { message: string }[] } } },
  inputs: unknown[],
) {
  return inputs.flatMap(
    (input) => schema.safeParse(input).error?.issues.map((i) => i.message) ?? [],
  );
}

const long = "x".repeat(3001);
const schemaMessages = [
  ...messages(enquirySchema, [
    {
      fullName: " ",
      email: "x@",
      phoneCountry: "XX",
      phone: "",
      company: " ",
      role: "x",
      projectType: "x",
      projectCountry: "XX",
      details: long,
    },
    {
      fullName: long,
      email: "a@b.co",
      phoneCountry: "AE",
      phone: "12",
      company: long,
      role: "other",
      projectType: "other",
      projectCountry: "AE",
      details: "",
    },
  ]),
  ...messages(cadRequestSchema, [
    {
      fullName: " ",
      company: " ",
      email: "x",
      phoneCountry: "XX",
      phone: "",
      role: "x",
      formats: [],
      products: " ",
      project: long,
    },
    {
      fullName: "A",
      company: "B",
      email: "a@b.co",
      phoneCountry: "AE",
      phone: "12",
      role: "other",
      formats: ["dwg"],
      products: long,
      project: "",
    },
  ]),
  ...messages(estimateSchema, [
    {
      industry: "x",
      units: "abc",
      style: "x",
      company: " ",
      email: "x",
      phoneCountry: "XX",
      phone: "",
    },
    {
      industry: "cafe",
      units: "1.5",
      style: "modern",
      company: long,
      email: "a@b.co",
      phoneCountry: "AE",
      phone: "12",
    },
    {
      industry: "cafe",
      units: "0",
      style: "modern",
      company: "A",
      email: "a@b.co",
      phoneCountry: "AE",
      phone: "0527274926",
    },
    {
      industry: "cafe",
      units: "5001",
      style: "modern",
      company: "A",
      email: "a@b.co",
      phoneCountry: "AE",
      phone: "0527274926",
    },
  ]),
];

describe("form messages in Arabic", () => {
  it("translates every validation message the schemas produce", () => {
    expect(schemaMessages.length).toBeGreaterThan(20);
    for (const message of new Set(schemaMessages)) {
      expect(fieldMessage(message, "ar"), message).not.toBe("تحقق من هذا الحقل");
      expect(fieldMessage(message, "ar"), message).toMatch(/[؀-ۿ]/);
    }
  });

  it("leaves English messages unchanged", () => {
    for (const message of schemaMessages) expect(fieldMessage(message, "en")).toBe(message);
    expect(formMessages("en").checkFields).toBe("Check the highlighted fields and try again.");
    expect(formMessages("en").tooManyRequests).toBe(
      "Too many requests from your connection. Wait a few minutes, or message us on WhatsApp at +971 52 727 4926.",
    );
  });

  it("keeps the first message per field, translated", () => {
    const issues = [
      { path: ["email"], message: "Enter a valid email address, like name@company.com" },
      { path: ["email"], message: "Something else" },
      { path: ["phone"], message: "Enter a valid phone number" },
    ];
    expect(fieldErrors(issues, "ar")).toEqual({
      email: "أدخل بريداً إلكترونياً صحيحاً، مثل name@company.com",
      phone: "أدخل رقم هاتف صحيحاً",
    });
  });

  it("keeps the WhatsApp number left to right in Arabic messages", () => {
    expect(formMessages("ar").couldNotSend).toContain("⁦+971 52 727 4926⁩");
  });

  it("reads the page language from the form, defaulting to English", () => {
    const form = (value?: string) => {
      const data = new FormData();
      if (value !== undefined) data.set("locale", value);
      return data;
    };
    expect(formLocale(form("ar"))).toBe("ar");
    expect(formLocale(form("en"))).toBe("en");
    expect(formLocale(form("fr"))).toBe("en");
    expect(formLocale(form())).toBe("en");
  });
});

describe("leads from Arabic pages", () => {
  const now = new Date("2026-12-10T08:00:00Z");
  const language = "Language: Arabic (sent from the Arabic site, reply in Arabic)";
  const enquiry = enquirySchema.parse({
    fullName: "Layla Haddad",
    email: "layla@studio.ae",
    phoneCountry: "AE",
    phone: "052 727 4926",
    company: "Haddad Interiors",
    role: "interior_designer",
    projectType: "hotel",
    projectCountry: "SA",
    details: "",
  });
  const cad = cadRequestSchema.parse({
    fullName: "Layla Haddad",
    company: "Haddad Interiors",
    email: "layla@studio.ae",
    phoneCountry: "AE",
    phone: "052 727 4926",
    role: "architect",
    formats: ["dwg"],
    products: "Chair",
    project: "",
  });
  const estimate = estimateSchema.parse({
    industry: "cafe",
    units: "40",
    style: "modern_industrial",
    company: "Haddad Interiors",
    email: "layla@studio.ae",
    phoneCountry: "AE",
    phone: "052 727 4926",
  });

  it("marks the sales email so the team can reply in Arabic, in English otherwise unchanged", () => {
    for (const [ar, en] of [
      [enquiryEmail(enquiry, "BT-1", now, "ar"), enquiryEmail(enquiry, "BT-1", now)],
      [cadRequestEmail(cad, "BT-1", now, "ar"), cadRequestEmail(cad, "BT-1", now)],
      [
        estimateEmail(estimate, null, "BT-1", now, "ar"),
        estimateEmail(estimate, null, "BT-1", now),
      ],
    ]) {
      expect(ar.text).toContain(language);
      expect(en.text).not.toContain("Language:");
      expect(ar.text.replace(`${language}\n`, "")).toBe(en.text);
      expect(ar.subject).toBe(en.subject);
    }
  });

  it("summarises an estimate in Arabic for the visitor, in English for the team", () => {
    expect(estimateSummary(estimate)).toBe("Café, 40 seats, modern industrial style");
    expect(estimateSummary(estimate, "ar")).toBe("مقهى، عدد المقاعد: 40، الطراز: عصري صناعي");
  });

  it("names countries in Arabic with the same codes and the GCC first", () => {
    const { en, ar } = countryLists;
    expect(ar.gcc.map((c) => c.code)).toEqual(en.gcc.map((c) => c.code));
    expect(ar.gcc[0].name).toBe("الإمارات العربية المتحدة");
    expect(new Set(ar.other.map((c) => c.code))).toEqual(new Set(en.other.map((c) => c.code)));
  });
});
