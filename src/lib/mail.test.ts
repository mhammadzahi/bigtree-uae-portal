import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { enquiryEmail } from "@/lib/enquiry/email";
import { estimateEmail } from "@/lib/estimate/email";
import { dubaiTimestamp } from "@/lib/lead-time";

vi.mock("server-only", () => ({}));

const sendMail = vi.fn();
const createTransport = vi.fn((options: unknown) => (void options, { sendMail }));
vi.mock("nodemailer", () => ({ default: { createTransport } }));

const { readMailSettings, sendLeadEmail } = await import("@/lib/mail");

// Test values only: no real hosts, accounts or passwords.
const base = {
  WP_SMTP_HOST: "smtp.example.com",
  WP_SMTP_USER: "sender@example.com",
  WP_SMTP_PASS: "test-password",
  To_ADDRESS: "sales@example.com",
};

describe("readMailSettings", () => {
  it("is null without a host, a recipient or a sender", () => {
    expect(readMailSettings({})).toBeNull();
    expect(readMailSettings({ ...base, WP_SMTP_HOST: " " })).toBeNull();
    expect(readMailSettings({ ...base, To_ADDRESS: "" })).toBeNull();
    expect(readMailSettings({ ...base, WP_SMTP_USER: "" })).toBeNull();
  });

  it("defaults to STARTTLS on port 587", () => {
    expect(readMailSettings(base)).toMatchObject({
      host: "smtp.example.com",
      port: 587,
      secure: false,
      requireTLS: true,
      user: "sender@example.com",
      from: "sender@example.com",
      to: "sales@example.com",
      cc: undefined,
    });
  });

  it("uses implicit TLS on port 465 for ssl, and plain SMTP for none", () => {
    expect(readMailSettings({ ...base, WP_SMTP_SECURE: "SSL" })).toMatchObject({
      port: 465,
      secure: true,
      requireTLS: false,
    });
    expect(
      readMailSettings({ ...base, WP_SMTP_SECURE: "none", WP_SMTP_PORT: "1025" }),
    ).toMatchObject({ port: 1025, secure: false, requireTLS: false });
  });

  it("sends from WP_SMTP_FROM with its display name", () => {
    expect(
      readMailSettings({ ...base, WP_SMTP_FROM: "web@example.com", WP_SMTP_FROM_NAME: "BigTree" })
        ?.from,
    ).toEqual({ name: "BigTree", address: "web@example.com" });
  });

  it("copies CC_ADDRESS only when CC_ENABLED is on", () => {
    const cc = { ...base, CC_ADDRESS: "manager@example.com" };
    expect(readMailSettings({ ...cc, CC_ENABLED: "OFF" })?.cc).toBeUndefined();
    expect(readMailSettings(cc)?.cc).toBeUndefined();
    expect(readMailSettings({ ...cc, CC_ENABLED: "ON" })?.cc).toBe("manager@example.com");
  });
});

describe("sendLeadEmail", () => {
  const saved = { ...process.env };
  beforeEach(() => {
    sendMail.mockReset();
    createTransport.mockClear();
  });
  afterEach(() => {
    process.env = { ...saved };
  });

  it("throws when mail isn't configured, so the form can offer WhatsApp", async () => {
    delete process.env.WP_SMTP_HOST;
    await expect(
      sendLeadEmail({ subject: "s", text: "t", replyTo: "c@example.com" }),
    ).rejects.toThrow(/not configured/);
    expect(createTransport).not.toHaveBeenCalled();
  });

  it("sends to the sales inbox with CC and Reply-To set to the client", async () => {
    Object.assign(process.env, base, { CC_ADDRESS: "manager@example.com", CC_ENABLED: "on" });
    await sendLeadEmail({ subject: "Subject", text: "Body", replyTo: "client@example.com" });
    expect(createTransport).toHaveBeenCalledWith(
      expect.objectContaining({
        host: "smtp.example.com",
        auth: { user: "sender@example.com", pass: "test-password" },
      }),
    );
    expect(sendMail).toHaveBeenCalledWith({
      from: "sender@example.com",
      to: "sales@example.com",
      cc: "manager@example.com",
      replyTo: "client@example.com",
      subject: "Subject",
      text: "Body",
    });
  });

  it("passes SMTP errors to the caller", async () => {
    Object.assign(process.env, base);
    sendMail.mockRejectedValueOnce(new Error("connection refused"));
    await expect(
      sendLeadEmail({ subject: "s", text: "t", replyTo: "c@example.com" }),
    ).rejects.toThrow("connection refused");
  });
});

const now = new Date("2026-12-06T10:05:00Z");

describe("lead emails", () => {
  it("stamps the submission time in Dubai", () => {
    expect(dubaiTimestamp(now)).toBe("6 Dec 2026, 14:05 (Dubai)");
  });

  it("builds the contact enquiry email", () => {
    const email = enquiryEmail(
      {
        fullName: "Layla Haddad",
        email: "layla@studio.ae",
        phone: "+971527274926",
        company: "Haddad Interiors",
        role: "interior_designer",
        projectType: "hotel",
        projectCountry: "SA",
        details: null,
      },
      "BT-TEST1",
      now,
    );
    expect(email.subject).toBe("New enquiry BT-TEST1 from Haddad Interiors");
    expect(email.replyTo).toBe("layla@studio.ae");
    expect(email.text).toContain("Role: Interior designer");
    expect(email.text).toContain("Project location: Saudi Arabia");
    expect(email.text).toContain("Phone or WhatsApp: +971527274926");
    expect(email.text).toContain("(none provided)");
  });

  it("builds the estimator email, with or without a price range", () => {
    const request = {
      industry: "cafe",
      units: 40,
      style: "modern_industrial",
      company: "Haddad Hospitality",
      email: "layla@haddad.ae",
      whatsapp: "+971527274926",
    } as const;
    const withoutRange = estimateEmail(request, null, "BT-TEST2", now);
    expect(withoutRange.subject).toBe(
      "Project estimate BT-TEST2: Haddad Hospitality (Café, 40 seats, modern industrial style)",
    );
    expect(withoutRange.replyTo).toBe("layla@haddad.ae");
    expect(withoutRange.text).toContain("Quantity: 40 seats");
    expect(withoutRange.text).toContain("No price range was shown");

    const withRange = estimateEmail(request, { min: 49_000, max: 94_000 }, "BT-TEST2", now);
    expect(withRange.text).toContain("AED 49,000 to AED 94,000");
  });
});
