/**
 * Site languages. English lives at the root (/materials/) and Arabic under
 * /ar/ (/ar/materials/), so existing English URLs never change. Every English
 * page has an Arabic counterpart at the same path under /ar/.
 */
export const locales = ["en", "ar"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const localeInfo = {
  en: {
    lang: "en",
    dir: "ltr",
    /** hreflang and schema.org inLanguage: English for the UAE. */
    hreflang: "en-AE",
    ogLocale: "en_AE",
    /** The language's own name, for the language switcher. */
    name: "English",
  },
  ar: {
    lang: "ar",
    dir: "rtl",
    hreflang: "ar-AE",
    ogLocale: "ar_AE",
    name: "العربية",
  },
} as const satisfies Record<Locale, unknown>;

const arPrefix = "/ar";

/** An internal path in the given language: "/materials/" → "/ar/materials/". */
export function localizePath(path: string, locale: Locale): string {
  return locale === "ar" ? `${arPrefix}${path}` : path;
}

/** Splits a pathname into its language and the English path: "/ar/materials/" → ar, "/materials/". */
export function splitLocale(pathname: string): { locale: Locale; path: string } {
  if (pathname === arPrefix || pathname.startsWith(`${arPrefix}/`)) {
    return { locale: "ar", path: pathname.slice(arPrefix.length) || "/" };
  }
  return { locale: "en", path: pathname };
}

/**
 * Picks a config entry's text in the given language. Entries keep their English
 * fields at the top level and carry the Arabic versions of those fields in `ar`.
 */
export function localize<T extends { ar: object }>(entry: T, locale: Locale): Localized<T> {
  const { ar, ...en } = entry;
  // `ar` overrides fields that also exist in English, so both shapes match.
  return (locale === "ar" ? { ...en, ...ar } : en) as Localized<T>;
}

/** An entry with its translated fields typed as either language's value. */
type Localized<T extends { ar: object }> = Omit<T, "ar" | keyof T["ar"]> & {
  [K in keyof T["ar"]]: T["ar"][K] | (K extends keyof T ? T[K] : never);
};

/**
 * Keeps a left to right value, such as "+971 52 727 4926", in its own order
 * inside Arabic text. Without it the number groups display reversed. Uses the
 * Unicode isolate characters, so it also works in metadata and JSON-LD.
 */
export function ltr(value: string): string {
  return `⁦${value}⁩`;
}

/** "A, B and C" in English, "A وB وC" style in Arabic. */
export function listText(items: readonly string[], locale: Locale): string {
  if (items.length < 2) return items[0] ?? "";
  if (locale === "ar") return items.join(" و");
  return `${items.slice(0, -1).join(", ")} and ${items.at(-1)}`;
}
