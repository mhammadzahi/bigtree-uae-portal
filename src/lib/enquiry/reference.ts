import { randomInt } from "node:crypto";

// No 0/O, 1/I/L: references are read out over the phone.
const ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";

export const REFERENCE_PATTERN = /^BT-\d{6}-[A-HJ-KM-NP-Z2-9]{6}$/;

/** Enquiry reference like BT-261205-K7Q2XM: date in Dubai time plus a random suffix. */
export function generateReference(now = new Date()): string {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Dubai",
    year: "2-digit",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  const suffix = Array.from({ length: 6 }, () => ALPHABET[randomInt(ALPHABET.length)]).join("");
  return `BT-${get("year")}${get("month")}${get("day")}-${suffix}`;
}
