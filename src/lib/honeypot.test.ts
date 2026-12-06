import { describe, expect, it } from "vitest";
import { HONEYPOT_FIELD, isHoneypotFilled } from "@/lib/honeypot";

const form = (entries: Record<string, string>) => {
  const data = new FormData();
  for (const [key, value] of Object.entries(entries)) data.set(key, value);
  return data;
};

describe("honeypot", () => {
  it("uses a field name that browser autofill doesn't recognise", () => {
    expect(HONEYPOT_FIELD).not.toMatch(/website|url|name|email|phone|company|address/i);
  });

  it("passes real visitors, including an autofilled 'website' field", () => {
    expect(isHoneypotFilled(form({}))).toBe(false);
    expect(isHoneypotFilled(form({ [HONEYPOT_FIELD]: "  " }))).toBe(false);
    expect(isHoneypotFilled(form({ website: "https://bigtree-group.com" }))).toBe(false);
  });

  it("flags a filled hidden field", () => {
    expect(isHoneypotFilled(form({ [HONEYPOT_FIELD]: "spam" }))).toBe(true);
  });
});
