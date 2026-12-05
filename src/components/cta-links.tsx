import Link from "next/link";
import { contactHref, quoteHref } from "@/config/site";
import { buttonClasses, textLinkClasses } from "@/components/button";
import { ArrowRight } from "@/components/icons";

type ButtonArgs = Parameters<typeof buttonClasses>;

/** Primary quotation CTA: opens a WhatsApp chat with a prefilled quotation message. */
export function QuoteLink({
  variant = "primary",
  size,
  className = "",
  children = "Request a quote on WhatsApp",
}: {
  variant?: ButtonArgs[0];
  size?: ButtonArgs[1];
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <a
      href={quoteHref}
      target="_blank"
      rel="noopener noreferrer"
      className={`${buttonClasses(variant, size)} ${className}`}
    >
      {children}
    </a>
  );
}

/** Secondary CTA to the contact page and its enquiry form. */
export function ContactLink({ children = "Send project details" }: { children?: string }) {
  return (
    <Link href={contactHref} className={textLinkClasses}>
      {children}
      <ArrowRight />
    </Link>
  );
}
