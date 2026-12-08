"use client";

import { startTransition, useActionState, useId, useState } from "react";
import { site } from "@/config/site";
import { buttonClasses } from "@/components/button";
import { Turnstile } from "@/components/turnstile";
import {
  Chevron,
  Field,
  Honeypot,
  PhoneField,
  control,
  errorProps,
  selectControl,
} from "@/components/form-fields";
import { fileFormats } from "@/lib/cad/options";
import type { CadRequestField } from "@/lib/cad/schema";
import type { Country } from "@/lib/enquiry/countries";
import { roles } from "@/lib/enquiry/options";
import { submitCadRequest, type CadFormState } from "./actions";

const chip =
  "flex cursor-pointer items-start gap-3 rounded-xl border border-border-strong bg-surface p-3 transition-colors duration-300 ease-brand hover:border-brand-primary has-checked:border-brand-primary has-checked:bg-brand-background has-checked:ring-1 has-checked:ring-brand-primary has-focus-visible:ring-2 has-focus-visible:ring-focus";

function Confirmation({ reference, onReset }: { reference: string; onReset: () => void }) {
  return (
    <div
      role="status"
      className="rounded-3xl border border-border bg-surface p-6 shadow-soft sm:p-8"
    >
      <p className="caption-1 text-brand-primary">Request received</p>
      <h2 className="mt-2 heading-5 text-foreground">
        Thank you. Our sales team has your request.
      </h2>
      <p className="mt-3 body-3 text-muted">
        They will email you the files available for the products you listed. Quote your reference if
        you contact us about this request.
      </p>
      <div className="mt-6 inline-block rounded-2xl bg-brand-background px-5 py-3">
        <p className="caption-4 text-muted">Your reference</p>
        <p className="title-1 text-brand-primary tabular-nums">{reference}</p>
      </div>
      <div className="mt-6">
        <button
          type="button"
          onClick={onReset}
          className="button-md text-brand-primary underline-offset-4 hover:underline"
        >
          Request more files
        </button>
      </div>
    </div>
  );
}

export function CadForm({
  gccCountries,
  otherCountries,
  turnstileSiteKey,
}: {
  gccCountries: Country[];
  otherCountries: Country[];
  turnstileSiteKey: string | null;
}) {
  const [state, formAction, pending] = useActionState<CadFormState, FormData>(submitCadRequest, {});
  // A confirmation stays on screen until the visitor starts a new request.
  const [dismissed, setDismissed] = useState<string | null>(null);
  const uid = useId();
  const id = (name: string) => `${uid}-${name}`;
  const err = (name: CadRequestField) => state.fieldErrors?.[name];
  const a11y = (name: CadRequestField) => errorProps(id(name), err(name));

  if (state.reference && state.reference !== dismissed) {
    const reference = state.reference;
    return <Confirmation reference={reference} onReset={() => setDismissed(reference)} />;
  }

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
      <h2 className="heading-5 text-brand-primary">Request CAD and 3D files</h2>
      <p className="mt-1 body-6 text-muted">
        Our sales team emails you the files. Fields marked * are required.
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
        <Field
          id={id("project")}
          label="Project name or location"
          required={false}
          error={err("project")}
        >
          <input
            id={id("project")}
            name="project"
            maxLength={160}
            placeholder="e.g. Hotel lobby, Dubai"
            className={`${control} placeholder:text-muted/70`}
            {...a11y("project")}
          />
        </Field>

        <fieldset className="sm:col-span-2">
          <legend className="caption-4 text-muted">
            File formats
            <span aria-hidden="true" className="text-danger">
              {" "}
              *
            </span>
          </legend>
          <div className="mt-2 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {fileFormats.map((format) => (
              <label key={format.value} className={chip}>
                <input
                  type="checkbox"
                  name="formats"
                  value={format.value}
                  className="mt-0.5 size-4 shrink-0 accent-brand-primary"
                  {...a11y("formats")}
                />
                <span>
                  <span className="block title-3 text-foreground">{format.label}</span>
                  <span className="block caption-4 text-muted">{format.detail}</span>
                </span>
              </label>
            ))}
          </div>
          {err("formats") && (
            <p id={`${id("formats")}-error`} className="mt-1 caption-2 text-danger">
              {err("formats")}
            </p>
          )}
        </fieldset>

        <Field
          id={id("products")}
          label="Products"
          error={err("products")}
          className="sm:col-span-2"
        >
          <textarea
            id={id("products")}
            name="products"
            rows={4}
            required
            maxLength={3000}
            placeholder="Product names or links from the BigTree catalogue, one per line"
            className={`${control} resize-y placeholder:text-muted/70`}
            {...a11y("products")}
          />
        </Field>
      </div>

      <Honeypot id={id("hp")} />
      <div className="mt-6 space-y-3">
        <Turnstile siteKey={turnstileSiteKey} resetSignal={state} />
        <div>
          <button type="submit" disabled={pending} className={`${buttonClasses("primary")} w-full`}>
            {pending ? "Sending…" : "Request files"}
          </button>
          <p className="mt-3 caption-5 text-muted">
            We use your details only to send the files and follow up on this request. See our{" "}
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
