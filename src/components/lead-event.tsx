"use client";

import { useEffect } from "react";
import type { Locale } from "@/i18n/config";
import { pushLeadEvent, shouldCountContactLead, type FormName } from "@/lib/lead-events";

/** References already counted on this page, so a re-render never sends a second event. */
const sent = new Set<string>();

function browserStorage(): Storage | null {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

/**
 * Sends generate_lead once, when a form has been confirmed as sent. Rendered
 * only on success (the thank-you page with a valid reference, or the
 * estimator and CAD confirmations). The reference is used to count each lead
 * once and is never sent.
 */
export function LeadEvent({
  formName,
  locale,
  reference,
}: {
  formName: FormName;
  locale: Locale;
  reference: string;
}) {
  useEffect(() => {
    if (sent.has(reference)) return;
    if (formName === "contact" && !shouldCountContactLead(reference, browserStorage())) return;
    sent.add(reference);
    pushLeadEvent({ event: "generate_lead", form_name: formName, page_language: locale });
  }, [formName, locale, reference]);
  return null;
}
