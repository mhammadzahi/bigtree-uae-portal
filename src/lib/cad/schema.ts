import { z } from "zod";
import { countries } from "@/lib/enquiry/countries";
import { roles } from "@/lib/enquiry/options";
import { line, toE164 } from "@/lib/enquiry/schema";
import { fileFormats } from "@/lib/cad/options";

const countryCodes = countries.map((c) => c.code) as [string, ...string[]];
const formatValues = fileFormats.map((f) => f.value) as [string, ...string[]];
const roleValues = roles.map((r) => r.value) as [string, ...string[]];

/** A CAD and 3D file request. `formats` comes from FormData.getAll, the rest from the form fields. */
export const cadRequestSchema = z
  .object({
    fullName: line("full name", 160),
    company: line("company name", 160),
    email: z
      .string()
      .trim()
      .pipe(z.email({ error: "Enter a valid email address, like name@company.com" }).max(254)),
    phoneCountry: z.enum(countryCodes, { error: "Choose a country code" }),
    phone: z.string().trim().min(1, { error: "Enter your phone number" }),
    role: z.enum(roleValues, { error: "Choose your role" }),
    formats: z
      .array(z.enum(formatValues))
      .min(1, { error: "Choose at least one file format" })
      .transform((list) => [...new Set(list)]),
    products: z
      .string()
      .trim()
      .min(1, { error: "List the products you need files for" })
      .max(3000, { error: "Use 3,000 characters or fewer" }),
    project: z
      .string()
      .transform((value) => value.replace(/\s+/g, " ").trim())
      .pipe(z.string().max(160, { error: "Use 160 characters or fewer" }))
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

export type CadRequestInput = z.input<typeof cadRequestSchema>;
export type CadRequest = z.output<typeof cadRequestSchema>;
export type CadRequestField = keyof CadRequestInput;
