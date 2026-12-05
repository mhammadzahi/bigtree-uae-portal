"use server";

import "server-only";
import { industries, styles } from "@/config/estimator";
import { pricePerUnitAED } from "@/config/estimator-prices";
import { site, whatsappHref } from "@/config/site";
import { clientIp } from "@/lib/client-ip";
import { createRateLimiter } from "@/lib/rate-limit";
import { TURNSTILE_FAILED_MESSAGE, verifyTurnstile } from "@/lib/turnstile";
import { estimateRange, type EstimateRange } from "@/lib/estimate/estimate";
import { estimateSchema, type EstimateField, type EstimateRequest } from "@/lib/estimate/schema";
import { saveEstimateRequest } from "@/lib/estimate/store";

export type EstimateResult = {
  /** Null when the request could not be stored; the client then sends it on WhatsApp. */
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

function summaryOf(request: Pick<EstimateRequest, "industry" | "units" | "style">): string {
  const industry = industries.find((i) => i.value === request.industry)!;
  const style = styles.find((s) => s.value === request.style)!;
  return `${industry.label}, ${request.units.toLocaleString("en-US")} ${industry.unit}, ${style.label.toLowerCase()} style`;
}

/** Prefilled WhatsApp message carrying the whole brief, so the lead reaches BigTree either way. */
function whatsappMessage(request: EstimateRequest, reference: string | null): string {
  return [
    "Hello BigTree, I would like a project estimate.",
    reference && `Reference: ${reference}`,
    `Project: ${summaryOf(request)}`,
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
    return {
      message: `Too many requests from your connection. Wait a few minutes, or message us on WhatsApp at ${site.contact.whatsapp}.`,
    };
  }

  if (!(await verifyTurnstile(formData.get("cf-turnstile-response"), ip))) {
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

  // Honeypot: bots get a normal looking result, but nothing is stored.
  let reference: string | null = null;
  if (!formData.get("website")) {
    try {
      reference = await saveEstimateRequest(request, range);
    } catch (error) {
      // Storage unavailable: the result page asks the client to send the brief on WhatsApp.
      console.error("Estimate request could not be saved", error);
    }
  }

  return {
    result: {
      reference,
      range,
      summary: summaryOf(request),
      whatsappHref: whatsappHref(whatsappMessage(request, reference)) ?? "/contact/",
    },
  };
}
