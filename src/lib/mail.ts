import "server-only";
import nodemailer from "nodemailer";

/**
 * Lead capture by email. Every form submission is emailed to the sales inbox;
 * nothing is stored on the server.
 *
 * Environment (names match the existing WordPress SMTP settings):
 *   WP_SMTP_HOST, WP_SMTP_PORT, WP_SMTP_USER, WP_SMTP_PASS
 *   WP_SMTP_SECURE   tls (STARTTLS, usually port 587) | ssl (port 465) | none
 *   WP_SMTP_FROM, WP_SMTP_FROM_NAME   sender; defaults to WP_SMTP_USER
 *   To_ADDRESS       recipient(s), comma separated
 *   CC_ADDRESS, CC_ENABLED (ON/OFF)
 */

export type MailSettings = {
  host: string;
  port: number;
  secure: boolean;
  requireTLS: boolean;
  user?: string;
  pass?: string;
  from: string | { name: string; address: string };
  to: string;
  cc?: string;
};

const ENABLED = /^(on|true|yes|1)$/i;

/** Reads the mail settings, or null when the host, recipient or sender is missing. */
export function readMailSettings(
  env: Record<string, string | undefined> = process.env,
): MailSettings | null {
  const host = env.WP_SMTP_HOST?.trim();
  const to = env.To_ADDRESS?.trim();
  const user = env.WP_SMTP_USER?.trim() || undefined;
  const fromAddress = env.WP_SMTP_FROM?.trim() || user;
  if (!host || !to || !fromAddress) return null;

  const mode = (env.WP_SMTP_SECURE?.trim() || "tls").toLowerCase();
  const fromName = env.WP_SMTP_FROM_NAME?.trim();
  return {
    host,
    port: Number(env.WP_SMTP_PORT) || (mode === "ssl" ? 465 : 587),
    secure: mode === "ssl",
    requireTLS: mode === "tls",
    user,
    pass: env.WP_SMTP_PASS,
    from: fromName ? { name: fromName, address: fromAddress } : fromAddress,
    to,
    cc: ENABLED.test(env.CC_ENABLED?.trim() ?? "")
      ? env.CC_ADDRESS?.trim() || undefined
      : undefined,
  };
}

export type LeadEmail = { subject: string; text: string; replyTo: string };

/**
 * Sends a lead to the sales inbox, with Reply-To set to the client. Throws when
 * mail isn't configured or the SMTP server refuses, so the caller can offer
 * WhatsApp instead of losing the lead silently.
 */
export async function sendLeadEmail({ subject, text, replyTo }: LeadEmail): Promise<void> {
  const settings = readMailSettings();
  if (!settings) throw new Error("Lead email is not configured (WP_SMTP_HOST, To_ADDRESS)");

  const transport = nodemailer.createTransport({
    host: settings.host,
    port: settings.port,
    secure: settings.secure,
    requireTLS: settings.requireTLS,
    auth: settings.user ? { user: settings.user, pass: settings.pass } : undefined,
    // Keep the form responsive if the mail server is slow or unreachable.
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 20_000,
  });

  await transport.sendMail({
    from: settings.from,
    to: settings.to,
    cc: settings.cc,
    replyTo,
    subject,
    text,
  });
}
