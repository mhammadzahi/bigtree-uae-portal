import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { site } from "@/config/site";
import { buttonClasses, textLinkClasses } from "@/components/button";
import { REFERENCE_PATTERN } from "@/lib/enquiry/reference";

export const metadata: Metadata = {
  title: "Enquiry received",
  robots: { index: false, follow: false },
};

async function Reference({ searchParams }: Pick<PageProps<"/contact/thank-you">, "searchParams">) {
  const { ref } = await searchParams;
  // Only show values in the expected format, so a crafted URL can't display arbitrary text.
  if (typeof ref !== "string" || !REFERENCE_PATTERN.test(ref)) return null;
  return (
    <div className="mt-8 inline-block rounded-2xl bg-brand-background px-6 py-4">
      <p className="caption-1 text-muted">Your reference</p>
      <p className="mt-1 heading-5 text-brand-primary tabular-nums">{ref}</p>
    </div>
  );
}

export default function ThankYouPage(props: PageProps<"/contact/thank-you">) {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-16 pb-24 sm:px-6 lg:px-8">
      <p className="caption-1 text-brand-primary">Enquiry received</p>
      <h1 className="mt-4 max-w-170 heading-3 text-brand-primary sm:heading-2">
        Thank you. We have your project details.
      </h1>
      <p className="mt-6 max-w-xl body-7 text-muted">
        BigTree&apos;s team will review your project and follow up by email or phone. Quote your
        reference if you contact us about this enquiry.
      </p>

      <Suspense fallback={<div className="mt-8 h-20 w-64 rounded-2xl bg-brand-background" />}>
        <Reference searchParams={props.searchParams} />
      </Suspense>

      <p className="mt-8 body-3 text-muted">
        Need to add something? Message us on WhatsApp at {site.contact.whatsapp} or email{" "}
        <a href={`mailto:${site.contact.email}`} className="text-brand-primary underline">
          {site.contact.email}
        </a>
        .
      </p>

      <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
        <Link href="/" className={buttonClasses("primary")}>
          Back to the homepage
        </Link>
        <Link href="/contact/" className={textLinkClasses}>
          Send another enquiry
        </Link>
      </div>
    </section>
  );
}
