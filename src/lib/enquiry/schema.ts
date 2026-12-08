import { parsePhoneNumberFromString, type CountryCode } from "libphonenumber-js";
import { z } from "zod";
import { countries } from "@/lib/enquiry/countries";
import { projectTypes, roles } from "@/lib/enquiry/options";

/** Trimmed single line text: collapses whitespace so newlines can't reach email headers. */
export const line = (field: string, max: number) =>
  z
    .string()
    .transform((value) => value.replace(/\s+/g, " ").trim())
    .pipe(
      z
        .string()
        .min(1, { error: `Enter your ${field}` })
        .max(max, { error: `Use ${max} characters or fewer` }),
    );

const countryCodes = countries.map((c) => c.code) as [string, ...string[]];
const valuesOf = (list: readonly { value: string }[]) =>
  list.map((item) => item.value) as [string, ...string[]];

export const enquirySchema = z
  .object({
    fullName: line("full name", 160),
    email: z
      .string()
      .trim()
      .pipe(z.email({ error: "Enter a valid email address, like name@company.com" }).max(254)),
    phoneCountry: z.enum(countryCodes, { error: "Choose a country code" }),
    phone: z.string().trim().min(1, { error: "Enter your phone number" }),
    company: line("company name", 160),
    role: z.enum(valuesOf(roles), { error: "Choose your role" }),
    projectType: z.enum(valuesOf(projectTypes), { error: "Choose the project type" }),
    projectCountry: z.enum(countryCodes, { error: "Choose the project location" }),
    details: z
      .string()
      .trim()
      .max(3000, { error: "Use 3,000 characters or fewer" })
      .transform((value) => value || null),
  })
  .transform(({ phoneCountry, ...data }, ctx) => {
    const phone = toE164(phoneCountry, data.phone);
    if (!phone) {
      ctx.addIssue({ code: "custom", path: ["phone"], message: "Enter a valid phone number" });
      return z.NEVER;
    }
    return { ...data, phone };
  });

export type EnquiryInput = z.input<typeof enquirySchema>;
export type Enquiry = z.output<typeof enquirySchema>;
export type EnquiryField = keyof EnquiryInput;

/**
 * Normalizes to E.164 using the selected country's numbering plan, so a local
 * number like "052 727 4926" with AE becomes "+971527274926". A number typed
 * with its own international prefix (+44 or 0044) keeps that country.
 */
export function toE164(phoneCountry: string, phone: string): string | null {
  const international = phone.trim().replace(/^00/, "+");
  const parsed = parsePhoneNumberFromString(international, phoneCountry as CountryCode);
  return parsed?.isValid() ? parsed.number : null;
}
