import type { Locale } from "@/i18n/config";
import { estimateSummary } from "@/lib/estimate/estimate";
import type { EstimateRequest } from "@/lib/estimate/schema";

/**
 * Prefilled WhatsApp message for an estimate: the project details and, when the
 * lead email was sent, its reference, so the team can match the two. It never
 * carries the visitor's name, company, email or phone: the link URL is visible
 * to analytics and session-recording tools, and the visitor's own WhatsApp
 * account already identifies them. In the language of the page the form was
 * sent from.
 */
export function estimateWhatsappMessage(
  request: Pick<EstimateRequest, "industry" | "units" | "style">,
  reference: string | null,
  locale: Locale,
): string {
  const lines =
    locale === "ar"
      ? [
          "مرحباً BigTree، أود الحصول على تقدير لمشروع.",
          reference && `الرقم المرجعي: ${reference}`,
          `المشروع: ${estimateSummary(request, "ar")}`,
        ]
      : [
          "Hello BigTree, I would like a project estimate.",
          reference && `Reference: ${reference}`,
          `Project: ${estimateSummary(request)}`,
        ];
  return lines.filter(Boolean).join("\n");
}
