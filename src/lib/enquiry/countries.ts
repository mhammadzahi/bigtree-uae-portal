import { getCountries, getCountryCallingCode } from "libphonenumber-js";
import { serviceArea } from "@/config/site";
import type { Locale } from "@/i18n/config";

/**
 * Countries for the phone prefix and project location. Built on the server and
 * passed to the form as props, so the phone metadata stays out of the browser bundle.
 */
export type Country = { code: string; name: string; dialCode: string; flag: string };

/** Regional indicator letters, so "AE" renders as the UAE flag emoji. */
function flag(code: string): string {
  return String.fromCodePoint(...[...code].map((c) => 0x1f1a5 + c.charCodeAt(0)));
}

const names = new Intl.DisplayNames(["en"], { type: "region" });
const gccCodes: string[] = serviceArea.map((area) => area.code);

/** Countries BigTree has chosen not to list (business decision). */
const excludedCodes: string[] = ["IL"];

const all: Country[] = getCountries()
  .filter((code) => !excludedCodes.includes(code))
  .map((code) => ({
    code,
    name: names.of(code) ?? code,
    dialCode: getCountryCallingCode(code),
    flag: flag(code),
  }));

/** GCC countries in service area order. */
export const gccCountries: Country[] = gccCodes.map((code) => all.find((c) => c.code === code)!);

/** Every other country with a phone numbering plan, alphabetical. */
export const otherCountries: Country[] = all
  .filter((c) => !gccCodes.includes(c.code))
  .sort((a, b) => a.name.localeCompare(b.name, "en"));

export const countries: Country[] = [...gccCountries, ...otherCountries];

const arabicNames = new Intl.DisplayNames(["ar"], { type: "region" });
const inArabic = (c: Country): Country => ({ ...c, name: arabicNames.of(c.code) ?? c.name });

/**
 * The same lists with country names in the page's language. Codes, and so the
 * submitted values, are identical in both languages.
 */
export const countryLists: Record<Locale, { gcc: Country[]; other: Country[] }> = {
  en: { gcc: gccCountries, other: otherCountries },
  ar: {
    gcc: gccCountries.map(inArabic),
    other: otherCountries.map(inArabic).sort((a, b) => a.name.localeCompare(b.name, "ar")),
  },
};
