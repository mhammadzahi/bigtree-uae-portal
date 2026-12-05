/**
 * Project estimator choices. Safe to import in client components.
 * The price table lives in estimator-prices.ts, which is server only.
 */

export const industries = [
  { value: "cafe", label: "Café", unit: "seats" },
  { value: "restaurant", label: "Restaurant", unit: "seats" },
  { value: "hotel_lobby", label: "Hotel lobby or lounge", unit: "seats" },
  { value: "hotel_rooms", label: "Hotel guest rooms", unit: "rooms" },
  { value: "office", label: "Office", unit: "workstations" },
] as const;

// Client preferences, not a statement of the styles BigTree stocks.
export const styles = [
  { value: "modern", label: "Modern" },
  { value: "modern_industrial", label: "Modern industrial" },
  { value: "contemporary", label: "Contemporary" },
  { value: "classic", label: "Classic" },
  { value: "scandinavian", label: "Scandinavian" },
  { value: "luxury", label: "Luxury" },
] as const;

export type IndustryValue = (typeof industries)[number]["value"];
export type StyleValue = (typeof styles)[number]["value"];

export const UNITS_MIN = 1;
export const UNITS_MAX = 5000;

/** Indicative price per seat, room or workstation in AED, as [low, high]. */
export type PriceTable = Partial<
  Record<IndustryValue, Partial<Record<StyleValue, readonly [number, number]>>>
>;
