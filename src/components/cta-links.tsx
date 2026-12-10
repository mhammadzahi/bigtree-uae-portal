import Link from "next/link";
import { contactHref, quoteHrefFor } from "@/config/site";
import { localizePath, type Locale } from "@/i18n/config";
import { ui } from "@/i18n/ui";
import { buttonClasses, textLinkClasses } from "@/components/button";
import { ArrowRight } from "@/components/icons";

type ButtonArgs = Parameters<typeof buttonClasses>;

/** Primary quotation CTA: opens a WhatsApp chat with a prefilled quotation message. */
export function QuoteLink({
  variant = "primary",
  size,
  className = "",
  locale = "en",
  children = ui[locale].quote,
}: {
  variant?: ButtonArgs[0];
  size?: ButtonArgs[1];
  className?: string;
  locale?: Locale;
  children?: React.ReactNode;
}) {
  return (
    <a
      href={quoteHrefFor(locale)}
      target="_blank"
      rel="noopener noreferrer"
      className={`${buttonClasses(variant, size)} ${className}`}
    >
      {children}
    </a>
  );
}

/** Secondary CTA to the contact page and its enquiry form. */
export function ContactLink({
  locale = "en",
  children = ui[locale].sendDetails,
}: {
  locale?: Locale;
  children?: string;
}) {
  return (
    <Link href={localizePath(contactHref, locale)} className={textLinkClasses}>
      {children}
      <ArrowRight />
    </Link>
  );
}
