"use server";

import "server-only";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { after } from "next/server";
import { site } from "@/config/site";
import { createRateLimiter } from "@/lib/rate-limit";
import { enquirySchema, type EnquiryField } from "@/lib/enquiry/schema";
import { notifyNewEnquiry } from "@/lib/enquiry/notify";
import { saveEnquiry } from "@/lib/enquiry/store";

export type EnquiryFormState = {
  message?: string;
  fieldErrors?: Partial<Record<EnquiryField, string>>;
};

const allow = createRateLimiter({ limit: 5, windowMs: 10 * 60 * 1000 });

const confirmationPath = "/contact/thank-you/";

/**
 * Client IP for rate limiting. In production Nginx sets X-Real-IP from the
 * Cloudflare-restored address, and the app only listens on 127.0.0.1, so the
 * header can't be supplied by clients directly.
 */
async function clientIp(): Promise<string> {
  const h = await headers();
  return h.get("x-real-ip") ?? h.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
}

export async function submitEnquiry(
  _prev: EnquiryFormState,
  formData: FormData,
): Promise<EnquiryFormState> {
  // Honeypot: real visitors never see or fill this field. Bots get a normal looking response.
  if (formData.get("website")) redirect(confirmationPath);

  if (!allow(await clientIp())) {
    return {
      message: `Too many requests from your connection. Wait a few minutes, or message us on WhatsApp at ${site.contact.whatsapp}.`,
    };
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

  let reference: string;
  try {
    reference = await saveEnquiry(parsed.data);
  } catch (error) {
    console.error("Enquiry could not be saved", error);
    return {
      message: `We couldn't save your request. Please try again, or message us on WhatsApp at ${site.contact.whatsapp}.`,
    };
  }

  after(() => notifyNewEnquiry(parsed.data, reference));
  redirect(`${confirmationPath}?ref=${reference}`);
}
