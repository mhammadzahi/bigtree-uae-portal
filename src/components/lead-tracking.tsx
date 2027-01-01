"use client";

import { useEffect } from "react";
import { clickLeadEvent, pushLeadEvent } from "@/lib/lead-events";

/**
 * Sends whatsapp_click, phone_click or email_click when a visitor opens a
 * contact link anywhere on the site. One listener on the document: it only
 * reads the click, so the link opens exactly as before (same tab, new tab,
 * keyboard), with no delay. A middle click fires `auxclick` instead of
 * `click`, so each action sends one event.
 */
export function LeadTracking() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.type === "auxclick" && event.button !== 1) return;
      const lead = clickLeadEvent(event.target, document.documentElement.lang);
      if (lead) pushLeadEvent(lead);
    };
    const options = { capture: true, passive: true } as const;
    document.addEventListener("click", onClick, options);
    document.addEventListener("auxclick", onClick, options);
    return () => {
      document.removeEventListener("click", onClick, options);
      document.removeEventListener("auxclick", onClick, options);
    };
  }, []);
  return null;
}
