"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";

type TurnstileApi = {
  render(element: HTMLElement, options: Record<string, unknown>): string;
  reset(widgetId?: string): void;
  remove(widgetId?: string): void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

/**
 * Cloudflare Turnstile widget. Rendered explicitly so it also appears after
 * client side navigation. It adds a hidden `cf-turnstile-response` input to the
 * surrounding form, which the server action verifies.
 *
 * Tokens are single use, so the widget resets whenever `resetSignal` changes:
 * pass the form's action state, which is a new object after every submission.
 * Renders nothing when no site key is configured.
 */
export function Turnstile({
  siteKey,
  resetSignal,
}: {
  siteKey: string | null;
  resetSignal: unknown;
}) {
  const container = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | null>(null);
  const [wanted, setWanted] = useState(false);
  const [ready, setReady] = useState(false);

  // Cloudflare's script sets third-party cookies, so it loads only once the
  // visitor starts using the form, not with the page. The check then runs while
  // they fill in the fields.
  useEffect(() => {
    const form = container.current?.closest("form");
    if (!siteKey || !form) return;
    const start = () => setWanted(true);
    const events = ["focusin", "pointerdown"] as const;
    for (const e of events) form.addEventListener(e, start, { once: true });
    return () => {
      for (const e of events) form.removeEventListener(e, start);
    };
  }, [siteKey]);

  useEffect(() => {
    const api = window.turnstile;
    if (!siteKey || !ready || !api || !container.current) return;
    widgetId.current = api.render(container.current, {
      sitekey: siteKey,
      theme: "light",
      size: "flexible",
    });
    return () => {
      if (widgetId.current) api.remove(widgetId.current);
      widgetId.current = null;
    };
  }, [siteKey, ready]);

  useEffect(() => {
    if (widgetId.current) window.turnstile?.reset(widgetId.current);
  }, [resetSignal]);

  if (!siteKey) return null;
  return (
    <>
      {wanted && (
        <Script
          src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
          strategy="afterInteractive"
          onReady={() => setReady(true)}
        />
      )}
      {/* Reserves the widget's height so the form doesn't jump when it loads. */}
      <div ref={container} className="min-h-16.25" />
    </>
  );
}
