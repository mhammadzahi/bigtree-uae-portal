/** Choices shown in the enquiry form. Safe to import in client components. */

export const roles = [
  { value: "architect", label: "Architect" },
  { value: "interior_designer", label: "Interior designer" },
  { value: "procurement", label: "Procurement" },
  { value: "contractor", label: "Contractor" },
  { value: "developer_owner", label: "Developer or owner" },
  { value: "operator", label: "Hotel or F&B operator" },
  { value: "other", label: "Other" },
] as const;

export const projectTypes = [
  { value: "hotel", label: "Hotel" },
  { value: "serviced_apartments", label: "Serviced apartments" },
  { value: "restaurant_cafe", label: "Restaurant or café" },
  { value: "office", label: "Office" },
  { value: "retail", label: "Retail" },
  { value: "residential", label: "Residential" },
  { value: "other", label: "Other" },
] as const;

export function labelFor(list: readonly { value: string; label: string }[], value: string): string {
  return list.find((item) => item.value === value)?.label ?? value;
}
