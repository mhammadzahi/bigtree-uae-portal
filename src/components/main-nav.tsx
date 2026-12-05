"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { isLive } from "@/config/pages";
import { mainNavigation } from "@/config/site";
import { QuoteLink } from "@/components/cta-links";

/** A section is active on its own page and on every page beneath it. */
function isActive(pathname: string, href: string) {
  return pathname.startsWith(href);
}

/** Desktop navigation with the current section indicated. */
export function DesktopNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Main" className="hidden lg:block">
      <ul className="flex items-center gap-6">
        {mainNavigation.map((item) => {
          const active = isActive(pathname, item.href);
          return (
            <li key={item.href}>
              {/* Sections without a published page stay visible but disabled. */}
              {!isLive(item.href) ? (
                <span aria-disabled="true" className="cursor-not-allowed title-4 text-muted/50">
                  {item.label}
                </span>
              ) : (
                <Link
                  href={item.href}
                  aria-current={pathname === item.href ? "page" : undefined}
                  className={`title-4 underline-offset-8 transition-colors duration-300 ease-brand hover:text-brand-primary ${
                    active ? "text-brand-primary underline decoration-2" : "text-muted"
                  }`}
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/**
 * Full height mobile menu built on native <details>, so it opens even before
 * JavaScript loads. The script only closes it after navigation and on Escape.
 */
export function MobileMenu() {
  const ref = useRef<HTMLDetailsElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    ref.current?.removeAttribute("open");
  }, [pathname]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      const menu = ref.current;
      if (event.key === "Escape" && menu?.open) {
        menu.open = false;
        menu.querySelector("summary")?.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <details ref={ref} data-mobile-menu className="group lg:hidden">
      <summary className="relative z-50 flex size-12 cursor-pointer list-none items-center justify-center rounded-lg text-brand-primary transition-colors duration-300 ease-brand hover:bg-brand-background [&::-webkit-details-marker]:hidden">
        <span className="sr-only group-open:hidden">Open menu</span>
        <span className="sr-only hidden group-open:inline">Close menu</span>
        <span aria-hidden="true" className="relative block h-3 w-6">
          <span className="absolute inset-x-0 top-0 h-0.5 rounded-full bg-current transition-transform duration-500 ease-brand group-open:translate-y-1.25 group-open:rotate-45" />
          <span className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-current transition-transform duration-500 ease-brand group-open:-translate-y-1.25 group-open:-rotate-45" />
        </span>
      </summary>

      <div className="fixed inset-0 z-40 overflow-y-auto bg-surface/95 px-6 pt-32 pb-12 backdrop-blur-xl">
        <nav aria-label="Main">
          <ul className="space-y-2">
            {mainNavigation.map((item) => (
              <li key={item.href} data-menu-item>
                {!isLive(item.href) ? (
                  <span
                    aria-disabled="true"
                    className="block cursor-not-allowed py-2 heading-5 text-muted/50"
                  >
                    {item.label}
                  </span>
                ) : (
                  <Link
                    href={item.href}
                    aria-current={pathname === item.href ? "page" : undefined}
                    className={`block py-2 heading-5 ${
                      isActive(pathname, item.href) ? "text-brand-primary" : "text-foreground"
                    }`}
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
            <li data-menu-item className="pt-6">
              <QuoteLink className="w-full" />
            </li>
          </ul>
        </nav>
      </div>
    </details>
  );
}
