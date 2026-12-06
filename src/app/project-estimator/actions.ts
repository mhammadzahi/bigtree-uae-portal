"use server";

import "server-only";
import { pricePerUnitAED } from "@/config/estimator-prices";
import { site, whatsappHref } from "@/config/site";
import { clientIp } from "@/lib/client-ip";
import { createRateLimiter } from "@/lib/rate-limit";
import { TURNSTILE_FAILED_MESSAGE, verifyTurnstile } from "@/lib/turnstile";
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

/** Prefilled WhatsApp message carrying the whole brief, so the lead reaches BigTree either way. */
function whatsappMessage(request: EstimateRequest, reference: string | null): string {
  return [
    "Hello BigTree, I would like a project estimate.",
    reference && `Reference: ${reference}`,
    `Project: ${estimateSummary(request)}`,
    `Company: ${request.company}`,
    `Email: ${request.email}`,
  ]
    .filter(Boolean)
    .join("\n");
}

export async function submitEstimate(
  _prev: EstimateFormState,
  formData: FormData,
): Promise<EstimateFormState> {
  const ip = await clientIp();
  if (!allow(ip)) {
    console.warn("Estimate blocked: rate limit");
    return {
      message: `Too many requests from your connection. Wait a few minutes, or message us on WhatsApp at ${site.contact.whatsapp}.`,
    };
  }

  if (!(await verifyTurnstile(formData.get("cf-turnstile-response"), ip))) {
    console.warn("Estimate blocked: Turnstile check failed");
    return { message: TURNSTILE_FAILED_MESSAGE };
  }

  const parsed = estimateSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    const fieldErrors: EstimateFormState["fieldErrors"] = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0] as EstimateField;
      fieldErrors[field] ??= issue.message;
    }
    return { message: "Check the highlighted fields and try again.", fieldErrors };
  }

  const request = parsed.data;
  const range = estimateRange(pricePerUnitAED, request.industry, request.style, request.units);

  // Honeypot: bots get a normal looking result, but no email is sent.
  let reference: string | null = generateReference();
  if (isHoneypotFilled(formData)) {
    console.warn("Estimate dropped: hidden anti-spam field was filled");
  } else {
    try {
      await sendLeadEmail(estimateEmail(request, range, reference));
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
      summary: estimateSummary(request),
      whatsappHref: whatsappHref(whatsappMessage(request, reference)) ?? "/contact/",
    },
  };
}
