/**
 * Name of the hidden anti-spam field. Deliberately meaningless: a name like
 * "website" gets filled by browser autofill and password managers, which made
 * real enquiries look like bots and silently dropped them.
 */
export const HONEYPOT_FIELD = "bt_hp_7c2e";

/** True when the hidden field was filled in, which only bots do. */
export function isHoneypotFilled(formData: FormData): boolean {
  const value = formData.get(HONEYPOT_FIELD);
  return typeof value === "string" && value.trim() !== "";
}
