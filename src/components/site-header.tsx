import Image from "next/image";
import Link from "next/link";
import { QuoteLink } from "@/components/cta-links";
import { DesktopNav, MobileMenu } from "@/components/main-nav";
import logo from "@/assets/brand/bigtree-logo-burgundy.png";

export function SiteHeader() {
  return (
    <header className="px-4 pt-4 sm:px-6 lg:px-8">
      {/* Floating bar. No backdrop-filter here: it would trap the fixed mobile menu panel inside the bar. */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 rounded-2xl border border-border bg-surface/80 py-2 pr-2 pl-4 shadow-soft sm:pl-6">
        {/* Official vertical logo, shown at its original aspect ratio. */}
        <Link href="/" className="shrink-0 rounded-lg">
          <Image
            src={logo}
            alt="BigTree home"
            sizes="64px"
            loading="eager"
            className="h-16 w-auto lg:h-20"
          />
        </Link>

        <DesktopNav />

        <QuoteLink size="sm" className="max-lg:hidden">
          Quote on WhatsApp
        </QuoteLink>

        <MobileMenu />
      </div>
    </header>
  );
}
