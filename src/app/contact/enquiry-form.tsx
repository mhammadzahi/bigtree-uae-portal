"use client";

import { startTransition, useActionState, useId, useState, type ReactNode } from "react";
import { site } from "@/config/site";
import { buttonClasses } from "@/components/button";
import type { Country } from "@/lib/enquiry/countries";
import { projectTypes, roles } from "@/lib/enquiry/options";
import type { EnquiryField } from "@/lib/enquiry/schema";
import { submitEnquiry, type EnquiryFormState } from "./actions";

// The box carries the focus and error states, so the controls inside draw no outline of their own.
const box =
  "relative rounded-lg border border-border-strong bg-surface transition-[border-color,box-shadow] duration-300 ease-brand hover:border-muted focus-within:border-brand-primary focus-within:ring-1 focus-within:ring-brand-primary has-aria-invalid:border-danger has-aria-invalid:ring-1 has-aria-invalid:ring-danger";
const control =
  "block w-full rounded-b-lg bg-transparent px-3 pt-0.5 pb-2 body-3 text-foreground outline-none focus-visible:outline-none";
const selectControl = `${control} cursor-pointer appearance-none pr-10`;

function Chevron({ className = "absolute right-3 bottom-3" }: { className?: string }) {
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
function Field({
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

function CountryOptions({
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

export function EnquiryForm({
  gccCountries,
  otherCountries,
}: {
  gccCountries: Country[];
  otherCountries: Country[];
}) {
  const [state, formAction, pending] = useActionState<EnquiryFormState, FormData>(
    submitEnquiry,
    {},
  );
  const [phoneCountry, setPhoneCountry] = useState("AE");
  const dial = [...gccCountries, ...otherCountries].find((c) => c.code === phoneCountry);

  const uid = useId();
  const id = (name: string) => `${uid}-${name}`;
  const err = (name: EnquiryField) => state.fieldErrors?.[name];
  const a11y = (name: EnquiryField) =>
    err(name) ? { "aria-invalid": true as const, "aria-describedby": `${id(name)}-error` } : {};

  return (
    <form
      action={formAction}
      // Submit through a transition so React doesn't reset the fields after a
      // validation error. Without JavaScript the form still posts natively.
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        startTransition(() => formAction(data));
      }}
      className="rounded-3xl border border-border bg-surface p-6 shadow-soft sm:p-8"
    >
      <h2 className="heading-5 text-brand-primary">Send your project details</h2>
      <p className="mt-1 body-6 text-muted">
        We reply by email or phone. Fields marked * are required.
      </p>

      {state.message && (
        <p role="alert" className="mt-6 rounded-lg bg-danger-tint px-3 py-2 body-5 text-danger">
          {state.message}
        </p>
      )}

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <Field id={id("fullName")} label="Full name" error={err("fullName")}>
          <input
            id={id("fullName")}
            name="fullName"
            autoComplete="name"
            required
            maxLength={160}
            className={control}
            {...a11y("fullName")}
          />
        </Field>
        <Field id={id("company")} label="Company" error={err("company")}>
          <input
            id={id("company")}
            name="company"
            autoComplete="organization"
            required
            maxLength={160}
            className={control}
            {...a11y("company")}
          />
        </Field>

        <Field id={id("email")} label="Business email" error={err("email")}>
          <input
            id={id("email")}
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
            className={control}
            {...a11y("email")}
          />
        </Field>

        <Field id={id("phone")} label="Phone or WhatsApp" error={err("phone")}>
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
                  gcc={gccCountries}
                  other={otherCountries}
                  label={(c) => `${c.flag} ${c.name} +${c.dialCode}`}
                />
              </select>
            </div>
            <input
              id={id("phone")}
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel-national"
              required
              maxLength={24}
              className={control}
              {...a11y("phone")}
            />
          </div>
        </Field>

        <Field id={id("role")} label="Role" error={err("role")}>
          <select
            id={id("role")}
            name="role"
            required
            defaultValue=""
            className={selectControl}
            {...a11y("role")}
          >
            <option value="" disabled>
              Choose your role
            </option>
            {roles.map((r) => (
              <option key={r.value} value={r.value}>
                {r.label}
              </option>
            ))}
          </select>
          <Chevron />
        </Field>
        <Field id={id("projectType")} label="Project type" error={err("projectType")}>
          <select
            id={id("projectType")}
            name="projectType"
            required
            defaultValue=""
            className={selectControl}
            {...a11y("projectType")}
          >
            <option value="" disabled>
              Choose a project type
            </option>
            {projectTypes.map((p) => (
              <option key={p.value} value={p.value}>
                {p.label}
              </option>
            ))}
          </select>
          <Chevron />
        </Field>

        <Field
          id={id("projectCountry")}
          label="Project location"
          error={err("projectCountry")}
          className="sm:col-span-2"
        >
          <select
            id={id("projectCountry")}
            name="projectCountry"
            required
            defaultValue="AE"
            className={selectControl}
            {...a11y("projectCountry")}
          >
            <CountryOptions
              gcc={gccCountries}
              other={otherCountries}
              label={(c) => `${c.flag} ${c.name}`}
            />
          </select>
          <Chevron />
        </Field>

        <Field
          id={id("details")}
          label="Project details"
          required={false}
          error={err("details")}
          className="sm:col-span-2"
        >
          <textarea
            id={id("details")}
            name="details"
            rows={3}
            maxLength={3000}
            placeholder="Products, quantities, city and timeline"
            className={`${control} resize-y placeholder:text-muted/70`}
            {...a11y("details")}
          />
        </Field>
      </div>

      {/* Honeypot for bots: hidden from people and assistive technology. */}
      <div aria-hidden="true" className="sr-only">
        <label htmlFor={id("website")}>Website</label>
        <input id={id("website")} name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <button
        type="submit"
        disabled={pending}
        className={`${buttonClasses("primary")} mt-6 w-full`}
      >
        {pending ? "Sending…" : "Send enquiry"}
      </button>
      <p className="mt-3 caption-5 text-muted">
        We use your details only to respond to this enquiry. See our{" "}
        <a href={site.privacyPolicyUrl} className="underline underline-offset-2">
          privacy policy
        </a>
        .
      </p>
    </form>
  );
}
