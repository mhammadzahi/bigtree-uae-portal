"use server";

import "server-only";
import { clientIp } from "@/lib/client-ip";
import { fieldErrors, formLocale, formMessages } from "@/lib/form-messages";
import { createRateLimiter } from "@/lib/rate-limit";
import { verifyTurnstile } from "@/lib/turnstile";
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
  // Messages use the language of the page the form was sent from.
  const locale = formLocale(formData);
  const messages = formMessages(locale);

  const ip = await clientIp();
  if (!allow(ip)) {
    console.warn("CAD request blocked: rate limit");
    return { message: messages.tooManyRequests };
  }

  if (!(await verifyTurnstile(formData.get("cf-turnstile-response"), ip))) {
    console.warn("CAD request blocked: Turnstile check failed");
    return { message: messages.turnstileFailed };
  }

  const parsed = cadRequestSchema.safeParse({
    ...Object.fromEntries(formData),
    formats: formData.getAll("formats"),
  });
  if (!parsed.success) {
    return {
      message: messages.checkFields,
      fieldErrors: fieldErrors<CadRequestField>(parsed.error.issues, locale),
    };
  }

  const reference = generateReference();
  // Bots get a normal looking confirmation, but nothing is sent.
  if (isHoneypotFilled(formData)) {
    console.warn("CAD request dropped: hidden anti-spam field was filled");
    return { reference };
  }

  // The email is the only record of the request, so it must be sent before confirming.
  try {
    await sendLeadEmail(cadRequestEmail(parsed.data, reference, new Date(), locale));
    console.info(`CAD request ${reference} emailed`);
  } catch (error) {
    console.error(`CAD request ${reference} could not be emailed`, error);
    return { message: messages.couldNotSend };
  }
  return { reference };
}
