import "server-only";

const VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

/**
 * Public site key for the widget, passed to forms as a prop. Read at build
 * time for prerendered pages, so a new key needs a rebuild (deploy --update).
 * Null when Turnstile isn't configured.
 */
export function turnstileSiteKey(): string | null {
  return process.env.TURNSTILE_SITE_KEY || null;
}

/**
 * Verifies a Turnstile token with Cloudflare. Fails closed: a missing, invalid,
 * expired or reused token, or Cloudflare being unreachable, all return false.
 *
 * When TURNSTILE_SECRET_KEY is not set the check is off and this returns true,
 * so development works without keys. Rate limiting and the honeypot still apply.
 */
export async function verifyTurnstile(
  token: FormDataEntryValue | null,
  ip: string,
): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  // Cloudflare tokens are at most 2048 characters.
  if (typeof token !== "string" || !token || token.length > 2048) return false;

  const body = new URLSearchParams({ secret, response: token });
  if (ip !== "unknown") body.set("remoteip", ip);
  try {
    const response = await fetch(VERIFY_URL, {
      method: "POST",
      body,
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) return false;
    const result = (await response.json()) as { success?: boolean };
    return result.success === true;
  } catch (error) {
    console.error("Turnstile verification request failed", error);
    return false;
  }
}

export const TURNSTILE_FAILED_MESSAGE = "Please complete the security check below and try again.";
