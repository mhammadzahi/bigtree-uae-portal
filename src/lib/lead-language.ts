import type { Locale } from "@/i18n/config";

/**
 * Lines for a sales email when the lead came from an Arabic page, so the team
 * can reply in Arabic. Emails themselves stay in English. Empty for English.
 */
export function languageLines(locale: Locale): string[] {
  return locale === "ar" ? ["Language: Arabic (sent from the Arabic site, reply in Arabic)"] : [];
}
