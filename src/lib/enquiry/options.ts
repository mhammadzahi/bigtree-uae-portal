import type { Locale } from "@/i18n/config";

/**
 * Choices shown in the enquiry form. Safe to import in client components.
 * `label` is English (also used in the sales emails); `ar.label` is shown on
 * Arabic pages. Submitted values are the same in both languages.
 */

export const roles = [
  { value: "architect", label: "Architect", ar: { label: "مهندس معماري" } },
  { value: "interior_designer", label: "Interior designer", ar: { label: "مصمم داخلي" } },
  { value: "procurement", label: "Procurement", ar: { label: "مشتريات" } },
  { value: "contractor", label: "Contractor", ar: { label: "مقاول" } },
  { value: "developer_owner", label: "Developer or owner", ar: { label: "مطوّر أو مالك" } },
  {
    value: "operator",
    label: "Hotel or F&B operator",
    ar: { label: "مشغّل فندق أو منشأة أغذية ومشروبات" },
  },
  { value: "other", label: "Other", ar: { label: "أخرى" } },
] as const;

export const projectTypes = [
  { value: "hotel", label: "Hotel", ar: { label: "فندق" } },
  { value: "serviced_apartments", label: "Serviced apartments", ar: { label: "شقق فندقية" } },
  { value: "restaurant_cafe", label: "Restaurant or café", ar: { label: "مطعم أو مقهى" } },
  { value: "office", label: "Office", ar: { label: "مكتب" } },
  { value: "retail", label: "Retail", ar: { label: "متجر تجزئة" } },
  { value: "residential", label: "Residential", ar: { label: "سكني" } },
  { value: "other", label: "Other", ar: { label: "أخرى" } },
] as const;

export function labelFor(list: readonly { value: string; label: string }[], value: string): string {
  return list.find((item) => item.value === value)?.label ?? value;
}

/** An option's label in the page's language. */
export function optionLabel(
  option: { label: string; ar: { label: string } },
  locale: Locale,
): string {
  return locale === "ar" ? option.ar.label : option.label;
}
