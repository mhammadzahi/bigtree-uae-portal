/**
 * Project estimator choices. Safe to import in client components.
 * The price table lives in estimator-prices.ts, which is server only.
 */

// `ar.unit` is the definite plural used as "عدد <unit>" ("number of seats"),
// which avoids Arabic number agreement with the noun.
export const industries = [
  { value: "cafe", label: "Café", unit: "seats", ar: { label: "مقهى", unit: "المقاعد" } },
  {
    value: "restaurant",
    label: "Restaurant",
    unit: "seats",
    ar: { label: "مطعم", unit: "المقاعد" },
  },
  {
    value: "hotel_lobby",
    label: "Hotel lobby or lounge",
    unit: "seats",
    ar: { label: "ردهة أو صالة فندق", unit: "المقاعد" },
  },
  {
    value: "hotel_rooms",
    label: "Hotel guest rooms",
    unit: "rooms",
    ar: { label: "غرف نزلاء الفندق", unit: "الغرف" },
  },
  {
    value: "office",
    label: "Office",
    unit: "workstations",
    ar: { label: "مكتب", unit: "محطات العمل" },
  },
] as const;

// Client preferences, not a statement of the styles BigTree stocks.
export const styles = [
  { value: "modern", label: "Modern", ar: { label: "عصري" } },
  { value: "modern_industrial", label: "Modern industrial", ar: { label: "عصري صناعي" } },
  { value: "contemporary", label: "Contemporary", ar: { label: "معاصر" } },
  { value: "classic", label: "Classic", ar: { label: "كلاسيكي" } },
  { value: "scandinavian", label: "Scandinavian", ar: { label: "إسكندنافي" } },
  { value: "luxury", label: "Luxury", ar: { label: "فاخر" } },
] as const;

export type IndustryValue = (typeof industries)[number]["value"];
export type StyleValue = (typeof styles)[number]["value"];

export const UNITS_MIN = 1;
export const UNITS_MAX = 5000;

/** Indicative price per seat, room or workstation in AED, as [low, high]. */
export type PriceTable = Partial<
  Record<IndustryValue, Partial<Record<StyleValue, readonly [number, number]>>>
>;
