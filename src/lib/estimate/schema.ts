import { z } from "zod";
import { UNITS_MAX, UNITS_MIN, industries, styles } from "@/config/estimator";
import { countries } from "@/lib/enquiry/countries";
import { toE164 } from "@/lib/enquiry/schema";

const valuesOf = <T extends string>(list: readonly { value: T }[]) =>
  list.map((item) => item.value) as [T, ...T[]];
const countryCodes = countries.map((c) => c.code) as [string, ...string[]];

export const estimateSchema = z
  .object({
    industry: z.enum(valuesOf(industries), { error: "Choose your industry" }),
    units: z.coerce
      .number({ error: "Enter a number" })
      .int({ error: "Enter a whole number" })
      .min(UNITS_MIN, { error: `Enter at least ${UNITS_MIN}` })
      .max(UNITS_MAX, { error: `For more than ${UNITS_MAX.toLocaleString("en-US")}, contact us` }),
    style: z.enum(valuesOf(styles), { error: "Choose a style" }),
    company: z
      .string()
      .transform((value) => value.replace(/\s+/g, " ").trim())
      .pipe(
        z
          .string()
          .min(1, { error: "Enter your company name" })
          .max(160, { error: "Use 160 characters or fewer" }),
      ),
    email: z
      .string()
      .trim()
      .pipe(z.email({ error: "Enter a valid work email, like name@company.com" }).max(254)),
    phoneCountry: z.enum(countryCodes, { error: "Choose a country code" }),
    phone: z.string().trim().min(1, { error: "Enter your WhatsApp number" }),
  })
  .transform(({ phoneCountry, phone, ...data }, ctx) => {
    const whatsapp = toE164(phoneCountry, phone);
    if (!whatsapp) {
      ctx.addIssue({ code: "custom", path: ["phone"], message: "Enter a valid WhatsApp number" });
      return z.NEVER;
    }
    return { ...data, whatsapp };
  });

export type EstimateInput = z.input<typeof estimateSchema>;
export type EstimateRequest = z.output<typeof estimateSchema>;
export type EstimateField = keyof EstimateInput;
