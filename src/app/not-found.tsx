import type { Metadata } from "next";
import Link from "next/link";
import { buttonClasses, textLinkClasses } from "@/components/button";
import { contactHref } from "@/config/site";

export const metadata: Metadata = {
  title: "Page not found",
  // Overrides the layout's production `index, follow` so it can't contradict
  // the `noindex` Next.js adds to 404 responses.
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-20 pb-24 sm:px-6 lg:px-8">
      <p className="caption-1 text-brand-primary">Error 404</p>
      <h1 className="mt-4 max-w-170 heading-3 text-brand-primary sm:heading-2">Page not found</h1>
      <p className="mt-6 max-w-xl body-7 text-muted">
        This page does not exist or has moved. Return to the homepage, or send us your project
        requirements directly.
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
        <Link href="/" className={buttonClasses("primary")}>
          Go to the homepage
        </Link>
        <Link href={contactHref} className={textLinkClasses}>
          Contact us
        </Link>
      </div>
    </section>
  );
}
