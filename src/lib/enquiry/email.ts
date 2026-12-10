import { countries } from "@/lib/enquiry/countries";
import { labelFor, projectTypes, roles } from "@/lib/enquiry/options";
import type { Enquiry } from "@/lib/enquiry/schema";
import type { Locale } from "@/i18n/config";
import { languageLines } from "@/lib/lead-language";
import { dubaiTimestamp } from "@/lib/lead-time";
import type { LeadEmail } from "@/lib/mail";

/** The sales email for a contact form enquiry. Replying answers the client directly. */
export function enquiryEmail(
  enquiry: Enquiry,
  reference: string,
  now = new Date(),
  locale: Locale = "en",
): LeadEmail {
  const country = countries.find((c) => c.code === enquiry.projectCountry)?.name;
  return {
    subject: `New enquiry ${reference} from ${enquiry.company}`,
    replyTo: enquiry.email,
    text: [
      "New project enquiry from the contact form on bigtree.ae",
      "",
      `Reference: ${reference}`,
      `Submitted: ${dubaiTimestamp(now)}`,
      ...languageLines(locale),
      "",
      `Name: ${enquiry.fullName}`,
      `Company: ${enquiry.company}`,
      `Email: ${enquiry.email}`,
      `Phone or WhatsApp: ${enquiry.phone}`,
      `Role: ${labelFor(roles, enquiry.role)}`,
      `Project type: ${labelFor(projectTypes, enquiry.projectType)}`,
      `Project location: ${country ?? enquiry.projectCountry}`,
      "",
      "Project details:",
      enquiry.details ?? "(none provided)",
    ].join("\n"),
  };
}
