"use server";

import "server-only";
import { pricePerUnitAED } from "@/config/estimator-prices";
import { whatsappHref } from "@/config/site";
import { localizePath, type Locale } from "@/i18n/config";
import { clientIp } from "@/lib/client-ip";
import { fieldErrors, formLocale, formMessages } from "@/lib/form-messages";
import { createRateLimiter } from "@/lib/rate-limit";
import { verifyTurnstile } from "@/lib/turnstile";
import { estimateEmail } from "@/lib/estimate/email";
import { estimateRange, estimateSummary, type EstimateRange } from "@/lib/estimate/estimate";
import { estimateSchema, type EstimateField, type EstimateRequest } from "@/lib/estimate/schema";
import { generateReference } from "@/lib/enquiry/reference";
import { isHoneypotFilled } from "@/lib/honeypot";
import { sendLeadEmail } from "@/lib/mail";

export type EstimateResult = {
  /** Null when the lead email could not be sent; the client then sends it on WhatsApp. */
  reference: string | null;
  range: EstimateRange | null;
  summary: string;
  whatsappHref: string;
};

export type EstimateFormState = {
  message?: string;
  fieldErrors?: Partial<Record<EstimateField, string>>;
  result?: EstimateResult;
};

const allow = createRateLimiter({ limit: 5, windowMs: 10 * 60 * 1000 });

/**
 * Prefilled WhatsApp message carrying the whole brief, so the lead reaches
 * BigTree either way. In the language of the page the form was sent from.
 */
function whatsappMessage(
  request: EstimateRequest,
  reference: string | null,
  locale: Locale,
): string {
  const lines =
    locale === "ar"
      ? [
          "مرحباً BigTree، أود الحصول على تقدير لمشروع.",
          reference && `الرقم المرجعي: ${reference}`,
          `المشروع: ${estimateSummary(request, "ar")}`,
          `الشركة: ${request.company}`,
          `البريد الإلكتروني: ${request.email}`,
        ]
      : [
          "Hello BigTree, I would like a project estimate.",
          reference && `Reference: ${reference}`,
          `Project: ${estimateSummary(request)}`,
          `Company: ${request.company}`,
          `Email: ${request.email}`,
        ];
  return lines.filter(Boolean).join("\n");
}

export async function submitEstimate(
  _prev: EstimateFormState,
  formData: FormData,
): Promise<EstimateFormState> {
  // The result and messages use the language of the page the form was sent from.
  const locale = formLocale(formData);
  const messages = formMessages(locale);

  const ip = await clientIp();
  if (!allow(ip)) {
    console.warn("Estimate blocked: rate limit");
    return { message: messages.tooManyRequests };
  }

  if (!(await verifyTurnstile(formData.get("cf-turnstile-response"), ip))) {
    console.warn("Estimate blocked: Turnstile check failed");
    return { message: messages.turnstileFailed };
  }

  const parsed = estimateSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return {
      message: messages.checkFields,
      fieldErrors: fieldErrors<EstimateField>(parsed.error.issues, locale),
    };
  }

  const request = parsed.data;
  const range = estimateRange(pricePerUnitAED, request.industry, request.style, request.units);

  // Honeypot: bots get a normal looking result, but no email is sent.
  let reference: string | null = generateReference();
  if (isHoneypotFilled(formData)) {
    console.warn("Estimate dropped: hidden anti-spam field was filled");
  } else {
    try {
      await sendLeadEmail(estimateEmail(request, range, reference, new Date(), locale));
      console.info(`Estimate ${reference} emailed`);
    } catch (error) {
      // Not delivered: the result asks the client to send the brief on WhatsApp instead.
      console.error(`Estimate ${reference} could not be emailed`, error);
      reference = null;
    }
  }

  return {
    result: {
      reference,
      range,
      summary: estimateSummary(request, locale),
      whatsappHref:
        whatsappHref(whatsappMessage(request, reference, locale)) ??
        localizePath("/contact/", locale),
    },
  };
}
