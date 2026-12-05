import "server-only";
import nodemailer from "nodemailer";
import { countries } from "@/lib/enquiry/countries";
import { labelFor, projectTypes, roles } from "@/lib/enquiry/options";
import type { Enquiry } from "@/lib/enquiry/schema";

/**
 * Emails the sales inbox about a new enquiry. Does nothing unless SMTP_HOST and
 * ENQUIRY_NOTIFY_TO are configured. The enquiry is already stored, so a mail
 * failure is logged and never shown to the customer.
 */
export async function notifyNewEnquiry(enquiry: Enquiry, reference: string): Promise<void> {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD, SMTP_FROM, ENQUIRY_NOTIFY_TO } =
    process.env;
  if (!SMTP_HOST || !ENQUIRY_NOTIFY_TO) return;

  const port = Number(SMTP_PORT ?? 587);
  const transport = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: SMTP_USER ? { user: SMTP_USER, pass: SMTP_PASSWORD } : undefined,
  });

  const country = countries.find((c) => c.code === enquiry.projectCountry)?.name;
  const text = [
    `Reference: ${reference}`,
    `Name: ${enquiry.fullName}`,
    `Email: ${enquiry.email}`,
    `Phone: ${enquiry.phone}`,
    `Company: ${enquiry.company}`,
    `Role: ${labelFor(roles, enquiry.role)}`,
    `Project type: ${labelFor(projectTypes, enquiry.projectType)}`,
    `Project location: ${country ?? enquiry.projectCountry}`,
    "",
    "Details:",
    enquiry.details ?? "(none provided)",
  ].join("\n");

  try {
    await transport.sendMail({
      from: SMTP_FROM ?? SMTP_USER,
      to: ENQUIRY_NOTIFY_TO,
      replyTo: enquiry.email,
      subject: `New quotation request ${reference} from ${enquiry.company}`,
      text,
    });
  } catch (error) {
    console.error(`Enquiry ${reference}: notification email failed`, error);
  }
}
