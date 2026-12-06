"use client";

import { useState, type ReactNode } from "react";
import { HONEYPOT_FIELD } from "@/lib/honeypot";
import type { Country } from "@/lib/enquiry/countries";

/** Shared building blocks for the site's forms (contact enquiry, project estimator). */

// The box carries the focus and error states, so the controls inside draw no outline of their own.
export const box =
  "relative rounded-lg border border-border-strong bg-surface transition-[border-color,box-shadow] duration-300 ease-brand hover:border-muted focus-within:border-brand-primary focus-within:ring-1 focus-within:ring-brand-primary has-aria-invalid:border-danger has-aria-invalid:ring-1 has-aria-invalid:ring-danger";
export const control =
  "block w-full rounded-b-lg bg-transparent px-3 pt-0.5 pb-2 body-3 text-foreground outline-none focus-visible:outline-none";
export const selectControl = `${control} cursor-pointer appearance-none pr-10`;

export type A11yProps = { "aria-invalid"?: true; "aria-describedby"?: string };

/** aria-invalid and aria-describedby for a control, only while it has an error. */
export function errorProps(id: string, error?: string): A11yProps {
  return error ? { "aria-invalid": true, "aria-describedby": `${id}-error` } : {};
}

export function Chevron({ className = "absolute right-3 bottom-3" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
      className={`pointer-events-none size-4 shrink-0 text-muted ${className}`}
    >
      <path d="m5 7.5 5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** A bordered box with the label inside, above the control, and an inline error below. */
export function Field({
  id,
  label,
  required = true,
  error,
  className = "",
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <div className={box}>
        <label htmlFor={id} className="block cursor-text px-3 pt-2 caption-4 text-muted">
          {label}
          {required && (
            <span aria-hidden="true" className="text-danger">
              {" "}
              *
            </span>
          )}
        </label>
        {children}
      </div>
      {error && (
        <p id={`${id}-error`} className="mt-1 caption-2 text-danger">
          {error}
        </p>
      )}
    </div>
  );
}

/** Country options with the GCC first, then every other country. */
export function CountryOptions({
  gcc,
  other,
  label,
}: {
  gcc: Country[];
  other: Country[];
  label: (c: Country) => string;
}) {
  return (
    <>
      <optgroup label="GCC">
        {gcc.map((c) => (
          <option key={c.code} value={c.code}>
            {label(c)}
          </option>
        ))}
      </optgroup>
      <optgroup label="All countries">
        {other.map((c) => (
          <option key={c.code} value={c.code}>
            {label(c)}
          </option>
        ))}
      </optgroup>
    </>
  );
}

/**
 * Phone number with a country code picker. Submits `phoneCountry` (ISO code)
 * and `phone`; the server converts them to E.164.
 */
export function PhoneField({
  id,
  label,
  error,
  gcc,
  other,
}: {
  id: string;
  label: string;
  error?: string;
  gcc: Country[];
  other: Country[];
}) {
  const [phoneCountry, setPhoneCountry] = useState("AE");
  const dial = [...gcc, ...other].find((c) => c.code === phoneCountry);
  return (
    <Field id={id} label={label} error={error}>
      <div className="flex items-stretch">
        {/* The native select sits invisibly over a compact flag and dial code display. */}
        <div className="relative flex shrink-0 items-center gap-1 border-r border-border pr-2 pb-2 pl-3 body-3 text-foreground">
          <span aria-hidden="true">{dial?.flag}</span>
          <span aria-hidden="true" className="tabular-nums">
            +{dial?.dialCode}
          </span>
          <Chevron className="" />
          <select
            name="phoneCountry"
            aria-label="Country code"
            value={phoneCountry}
            onChange={(event) => setPhoneCountry(event.target.value)}
            className="absolute inset-0 cursor-pointer opacity-0"
          >
            <CountryOptions
              gcc={gcc}
              other={other}
              label={(c) => `${c.flag} ${c.name} +${c.dialCode}`}
            />
          </select>
        </div>
        <input
          id={id}
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel-national"
          required
          maxLength={24}
          className={control}
          {...errorProps(id, error)}
        />
      </div>
    </Field>
  );
}

/** Hidden field that only bots fill in. Hidden from people and assistive technology. */
export function Honeypot({ id }: { id: string }) {
  return (
    <div aria-hidden="true" className="sr-only">
      <label htmlFor={id}>Leave this field empty</label>
      {/* The data attributes tell password managers (1Password, LastPass, Bitwarden, Dashlane) to skip it. */}
      <input
        id={id}
        name={HONEYPOT_FIELD}
        type="text"
        tabIndex={-1}
        autoComplete="off"
        data-1p-ignore=""
        data-lpignore="true"
        data-bwignore=""
        data-form-type="other"
      />
    </div>
  );
}
