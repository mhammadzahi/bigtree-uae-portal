import Link from "next/link";
import type { ReactNode } from "react";
import { isLive } from "@/config/pages";

/**
 * A Link when the target page is published, otherwise the same content as plain
 * text. The `group` class is added only to real links, so hover styles and
 * arrows that use `group-hover` never suggest a link that isn't there.
 */
export function MaybeLink({
  href,
  className = "",
  children,
}: {
  href: string;
  className?: string;
  children: ReactNode;
}) {
  if (isLive(href)) {
    return (
      <Link href={href} className={`group ${className}`}>
        {children}
      </Link>
    );
  }
  return <div className={className}>{children}</div>;
}
