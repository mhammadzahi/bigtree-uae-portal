import { labelFor, roles } from "@/lib/enquiry/options";
import { fileFormats } from "@/lib/cad/options";
import type { CadRequest } from "@/lib/cad/schema";
import type { Locale } from "@/i18n/config";
import { languageLines } from "@/lib/lead-language";
import { dubaiTimestamp } from "@/lib/lead-time";
import type { LeadEmail } from "@/lib/mail";

/** The sales email for a CAD and 3D file request. Replying answers the client directly. */
export function cadRequestEmail(
  request: CadRequest,
  reference: string,
  now = new Date(),
  locale: Locale = "en",
): LeadEmail {
  const formats = request.formats.map((f) => labelFor(fileFormats, f)).join(", ");
  return {
    subject: `CAD and 3D request ${reference} from ${request.company} (${formats})`,
    replyTo: request.email,
    text: [
      "New CAD and 3D file request from bigtree.ae. Please send the requested files to the client.",
      "",
      `Reference: ${reference}`,
      `Submitted: ${dubaiTimestamp(now)}`,
      ...languageLines(locale),
      "",
      `Name: ${request.fullName}`,
      `Company: ${request.company}`,
      `Email: ${request.email}`,
      `Phone or WhatsApp: ${request.phone}`,
      `Role: ${labelFor(roles, request.role)}`,
      `Project: ${request.project ?? "(not provided)"}`,
      "",
      `File formats: ${formats}`,
      "",
      "Products:",
      request.products,
    ].join("\n"),
  };
}
