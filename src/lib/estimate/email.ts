import { industries, styles } from "@/config/estimator";
import { estimateSummary, formatAED, type EstimateRange } from "@/lib/estimate/estimate";
import type { EstimateRequest } from "@/lib/estimate/schema";
import type { Locale } from "@/i18n/config";
import { languageLines } from "@/lib/lead-language";
import { dubaiTimestamp } from "@/lib/lead-time";
import type { LeadEmail } from "@/lib/mail";

/** The sales email for a project estimator lead. Replying answers the client directly. */
export function estimateEmail(
  request: EstimateRequest,
  range: EstimateRange | null,
  reference: string,
  now = new Date(),
  locale: Locale = "en",
): LeadEmail {
  const industry = industries.find((i) => i.value === request.industry)!;
  const style = styles.find((s) => s.value === request.style)!;
  return {
    subject: `Project estimate ${reference}: ${request.company} (${estimateSummary(request)})`,
    replyTo: request.email,
    text: [
      "New project estimate request from the estimator on bigtree.ae",
      "",
      `Reference: ${reference}`,
      `Submitted: ${dubaiTimestamp(now)}`,
      ...languageLines(locale),
      "",
      `Company: ${request.company}`,
      `Work email: ${request.email}`,
      `WhatsApp: ${request.whatsapp}`,
      "",
      `Industry: ${industry.label}`,
      `Quantity: ${request.units.toLocaleString("en-US")} ${industry.unit}`,
      `Style: ${style.label}`,
      "",
      range
        ? `Indicative range shown to the client: ${formatAED(range.min)} to ${formatAED(range.max)}`
        : "No price range was shown: the client was told our team will send the estimate and the product spec package.",
    ].join("\n"),
  };
}
