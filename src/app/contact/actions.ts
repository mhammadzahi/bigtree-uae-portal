"use server";

import "server-only";
import { redirect } from "next/navigation";
import { site } from "@/config/site";
import { clientIp } from "@/lib/client-ip";
import { createRateLimiter } from "@/lib/rate-limit";
import { TURNSTILE_FAILED_MESSAGE, verifyTurnstile } from "@/lib/turnstile";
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
  // Honeypot: real visitors never see or fill this field. Bots get a normal looking response.
  if (isHoneypotFilled(formData)) {
    console.warn("Enquiry dropped: hidden anti-spam field was filled");
    redirect(confirmationPath);
  }

  const ip = await clientIp();
  if (!allow(ip)) {
    console.warn("Enquiry blocked: rate limit");
    return {
      message: `Too many requests from your connection. Wait a few minutes, or message us on WhatsApp at ${site.contact.whatsapp}.`,
    };
  }

  if (!(await verifyTurnstile(formData.get("cf-turnstile-response"), ip))) {
    console.warn("Enquiry blocked: Turnstile check failed");
    return { message: TURNSTILE_FAILED_MESSAGE };
  }

  const parsed = enquirySchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    const fieldErrors: EnquiryFormState["fieldErrors"] = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0] as EnquiryField;
      fieldErrors[field] ??= issue.message;
    }
    return { message: "Check the highlighted fields and try again.", fieldErrors };
  }

  // The email is the only record of the lead, so it must be sent before confirming.
  const reference = generateReference();
  try {
    await sendLeadEmail(enquiryEmail(parsed.data, reference));
    console.info(`Enquiry ${reference} emailed`);
  } catch (error) {
    console.error(`Enquiry ${reference} could not be emailed`, error);
    return {
      message: `We couldn't send your request. Please try again, or message us on WhatsApp at ${site.contact.whatsapp}.`,
    };
  }

  redirect(`${confirmationPath}?ref=${reference}`);
}
