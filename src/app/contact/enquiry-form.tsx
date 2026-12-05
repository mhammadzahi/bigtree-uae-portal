"use client";

import { startTransition, useActionState, useId } from "react";
import { site } from "@/config/site";
import { buttonClasses } from "@/components/button";
import { Turnstile } from "@/components/turnstile";
import {
  Chevron,
  CountryOptions,
  Field,
  Honeypot,
  PhoneField,
  control,
  errorProps,
  selectControl,
} from "@/components/form-fields";
import type { Country } from "@/lib/enquiry/countries";
import { projectTypes, roles } from "@/lib/enquiry/options";
import type { EnquiryField } from "@/lib/enquiry/schema";
import { submitEnquiry, type EnquiryFormState } from "./actions";

export function EnquiryForm({
  gccCountries,
  otherCountries,
  turnstileSiteKey,
}: {
  gccCountries: Country[];
  otherCountries: Country[];
  turnstileSiteKey: string | null;
}) {
  const [state, formAction, pending] = useActionState<EnquiryFormState, FormData>(
    submitEnquiry,
    {},
  );
  const uid = useId();
  const id = (name: string) => `${uid}-${name}`;
  const err = (name: EnquiryField) => state.fieldErrors?.[name];
  const a11y = (name: EnquiryField) => errorProps(id(name), err(name));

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

        <PhoneField
          id={id("phone")}
          label="Phone or WhatsApp"
          error={err("phone")}
          gcc={gccCountries}
          other={otherCountries}
        />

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

      <Honeypot id={id("website")} />
      {/* 24px from the last field to the security check, 12px from the check to the button. */}
      <div className="mt-6 space-y-3">
        <Turnstile siteKey={turnstileSiteKey} resetSignal={state} />
        <div>
          <button type="submit" disabled={pending} className={`${buttonClasses("primary")} w-full`}>
            {pending ? "Sending…" : "Send enquiry"}
          </button>
          <p className="mt-3 caption-5 text-muted">
            We use your details only to respond to this enquiry. See our{" "}
            <a href={site.privacyPolicyUrl} className="underline underline-offset-2">
              privacy policy
            </a>
            .
          </p>
        </div>
      </div>
    </form>
  );
}
