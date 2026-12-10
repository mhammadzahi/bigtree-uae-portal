"use server";

import "server-only";
import { redirect } from "next/navigation";
import { localizePath } from "@/i18n/config";
import { clientIp } from "@/lib/client-ip";
import { fieldErrors, formLocale, formMessages } from "@/lib/form-messages";
import { createRateLimiter } from "@/lib/rate-limit";
import { verifyTurnstile } from "@/lib/turnstile";
import { enquirySchema, type EnquiryField } from "@/lib/enquiry/schema";
import { enquiryEmail } from "@/lib/enquiry/email";
import { generateReference } from "@/lib/enquiry/reference";
import { isHoneypotFilled } from "@/lib/honeypot";
import { sendLeadEmail } from "@/lib/mail";

export type EnquiryFormState = {
  message?: string;
  fieldErrors?: Partial<Record<EnquiryField, string>>;
};

const allow = createRateLimiter({ limit: 5, windowMs: 10 * 60 * 1000 });

const confirmationPath = "/contact/thank-you/";

export async function submitEnquiry(
  _prev: EnquiryFormState,
  formData: FormData,
): Promise<EnquiryFormState> {
  // Replies and the confirmation page use the language of the page the form was sent from.
  const locale = formLocale(formData);
  const messages = formMessages(locale);
  const confirmation = localizePath(confirmationPath, locale);

  // Honeypot: real visitors never see or fill this field. Bots get a normal looking response.
  if (isHoneypotFilled(formData)) {
    console.warn("Enquiry dropped: hidden anti-spam field was filled");
    redirect(confirmation);
  }

  const ip = await clientIp();
  if (!allow(ip)) {
    console.warn("Enquiry blocked: rate limit");
    return { message: messages.tooManyRequests };
  }

  if (!(await verifyTurnstile(formData.get("cf-turnstile-response"), ip))) {
    console.warn("Enquiry blocked: Turnstile check failed");
    return { message: messages.turnstileFailed };
  }

  const parsed = enquirySchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return {
      message: messages.checkFields,
      fieldErrors: fieldErrors<EnquiryField>(parsed.error.issues, locale),
    };
  }

  // The email is the only record of the lead, so it must be sent before confirming.
  const reference = generateReference();
  try {
    await sendLeadEmail(enquiryEmail(parsed.data, reference, new Date(), locale));
    console.info(`Enquiry ${reference} emailed`);
  } catch (error) {
    console.error(`Enquiry ${reference} could not be emailed`, error);
    return { message: messages.couldNotSend };
  }

  redirect(`${confirmation}?ref=${reference}`);
}
