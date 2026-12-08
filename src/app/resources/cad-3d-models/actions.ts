"use server";

import "server-only";
import { site } from "@/config/site";
import { clientIp } from "@/lib/client-ip";
import { createRateLimiter } from "@/lib/rate-limit";
import { TURNSTILE_FAILED_MESSAGE, verifyTurnstile } from "@/lib/turnstile";
import { cadRequestEmail } from "@/lib/cad/email";
import { cadRequestSchema, type CadRequestField } from "@/lib/cad/schema";
import { generateReference } from "@/lib/enquiry/reference";
import { isHoneypotFilled } from "@/lib/honeypot";
import { sendLeadEmail } from "@/lib/mail";

export type CadFormState = {
  message?: string;
  fieldErrors?: Partial<Record<CadRequestField, string>>;
  /** Set once the request has been emailed to the sales team. */
  reference?: string;
};

const allow = createRateLimiter({ limit: 5, windowMs: 10 * 60 * 1000 });

export async function submitCadRequest(
  _prev: CadFormState,
  formData: FormData,
): Promise<CadFormState> {
  const ip = await clientIp();
  if (!allow(ip)) {
    console.warn("CAD request blocked: rate limit");
    return {
      message: `Too many requests from your connection. Wait a few minutes, or message us on WhatsApp at ${site.contact.whatsapp}.`,
    };
  }

  if (!(await verifyTurnstile(formData.get("cf-turnstile-response"), ip))) {
    console.warn("CAD request blocked: Turnstile check failed");
    return { message: TURNSTILE_FAILED_MESSAGE };
  }

  const parsed = cadRequestSchema.safeParse({
    ...Object.fromEntries(formData),
    formats: formData.getAll("formats"),
  });
  if (!parsed.success) {
    const fieldErrors: CadFormState["fieldErrors"] = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0] as CadRequestField;
      fieldErrors[field] ??= issue.message;
    }
    return { message: "Check the highlighted fields and try again.", fieldErrors };
  }

  const reference = generateReference();
  // Bots get a normal looking confirmation, but nothing is sent.
  if (isHoneypotFilled(formData)) {
    console.warn("CAD request dropped: hidden anti-spam field was filled");
    return { reference };
  }

  // The email is the only record of the request, so it must be sent before confirming.
  try {
    await sendLeadEmail(cadRequestEmail(parsed.data, reference));
    console.info(`CAD request ${reference} emailed`);
  } catch (error) {
    console.error(`CAD request ${reference} could not be emailed`, error);
    return {
      message: `We couldn't send your request. Please try again, or message us on WhatsApp at ${site.contact.whatsapp}.`,
    };
  }
  return { reference };
}
