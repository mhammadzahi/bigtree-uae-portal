import {
  industries,
  styles,
  type IndustryValue,
  type PriceTable,
  type StyleValue,
} from "@/config/estimator";

export type EstimateRange = { min: number; max: number };

/**
 * Indicative total for a selection, or null when the price table has no
 * approved range for it. Totals are rounded outward to the nearest AED 1,000 so
 * the range never looks more precise than it is.
 */
export function estimateRange(
  table: PriceTable,
  industry: IndustryValue,
  style: StyleValue,
  units: number,
): EstimateRange | null {
  const range = table[industry]?.[style];
  if (!range) return null;
  const [low, high] = range;
  return {
    min: Math.floor((low * units) / 1000) * 1000,
    max: Math.ceil((high * units) / 1000) * 1000,
  };
}

export function formatAED(value: number): string {
  return `AED ${value.toLocaleString("en-US")}`;
}

/** "Café, 40 seats, modern industrial style": the selection in one line. */
export function estimateSummary(request: {
  industry: IndustryValue;
  units: number;
  style: StyleValue;
}): string {
  const industry = industries.find((i) => i.value === request.industry)!;
  const style = styles.find((s) => s.value === request.style)!;
  return `${industry.label}, ${request.units.toLocaleString("en-US")} ${industry.unit}, ${style.label.toLowerCase()} style`;
}
