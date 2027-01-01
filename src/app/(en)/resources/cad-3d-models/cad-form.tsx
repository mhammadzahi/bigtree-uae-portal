"use client";

import { startTransition, useActionState, useId, useState } from "react";
import { site } from "@/config/site";
import { buttonClasses } from "@/components/button";
import { Turnstile } from "@/components/turnstile";
import {
  Chevron,
  Field,
  Honeypot,
  LocaleInput,
  PhoneField,
  control,
  errorProps,
  selectControl,
} from "@/components/form-fields";
import type { Locale } from "@/i18n/config";
import { fileFormats } from "@/lib/cad/options";
import type { CadRequestField } from "@/lib/cad/schema";
import type { Country } from "@/lib/enquiry/countries";
import { optionLabel, roles } from "@/lib/enquiry/options";
import { LeadEvent } from "@/components/lead-event";
import { submitCadRequest, type CadFormState } from "./actions";

/** Form text in English and Arabic. */
const en = {
  received: "Request received",
  thanks: "Thank you. Our sales team has your request.",
  nextSteps:
    "They will email you the files available for the products you listed. Quote your reference if you contact us about this request.",
  yourReference: "Your reference",
  requestMore: "Request more files",
  heading: "Request CAD and 3D files",
  intro: "Our sales team emails you the files. Fields marked * are required.",
  fullName: "Full name",
  company: "Company",
  email: "Business email",
  phone: "Phone or WhatsApp",
  role: "Role",
  chooseRole: "Choose your role",
  project: "Project name or location",
  projectPlaceholder: "e.g. Hotel lobby, Dubai",
  formats: "File formats",
  products: "Products",
  productsPlaceholder: "Product names or links from the BigTree catalogue, one per line",
  sending: "Sending…",
  submit: "Request files",
  privacyBefore:
    "We use your details only to send the files and follow up on this request. See our",
  privacyLink: "privacy policy",
};

const ar: typeof en = {
  received: "تم استلام الطلب",
  thanks: "شكراً لك. وصل طلبك إلى فريق المبيعات.",
  nextSteps:
    "سيرسل إليك الفريق عبر البريد الإلكتروني الملفات المتوفرة للمنتجات التي ذكرتها. اذكر رقمك المرجعي إذا تواصلت معنا بخصوص هذا الطلب.",
  yourReference: "رقمك المرجعي",
  requestMore: "اطلب ملفات أخرى",
  heading: "اطلب ملفات CAD و3D",
  intro: "يرسل إليك فريق المبيعات الملفات عبر البريد الإلكتروني. الحقول المميزة بعلامة * مطلوبة.",
  fullName: "الاسم الكامل",
  company: "الشركة",
  email: "البريد الإلكتروني للعمل",
  phone: "الهاتف أو واتساب",
  role: "الدور الوظيفي",
  chooseRole: "اختر دورك",
  project: "اسم المشروع أو موقعه",
  projectPlaceholder: "مثال: ردهة فندق، دبي",
  formats: "صيغ الملفات",
  products: "المنتجات",
  productsPlaceholder: "أسماء المنتجات أو روابطها من كتالوج BigTree، منتج في كل سطر",
  sending: "جارٍ الإرسال…",
  submit: "اطلب الملفات",
  privacyBefore: "نستخدم بياناتك فقط لإرسال الملفات ومتابعة هذا الطلب. راجع",
  privacyLink: "سياسة الخصوصية",
};

const text: Record<Locale, typeof en> = { en, ar };

const chip =
  "flex cursor-pointer items-start gap-3 rounded-xl border border-border-strong bg-surface p-3 transition-colors duration-300 ease-brand hover:border-brand-primary has-checked:border-brand-primary has-checked:bg-brand-background has-checked:ring-1 has-checked:ring-brand-primary has-focus-visible:ring-2 has-focus-visible:ring-focus";

function Confirmation({
  reference,
  onReset,
  t,
}: {
  reference: string;
  onReset: () => void;
  t: typeof en;
}) {
  return (
    <div
      role="status"
      className="rounded-3xl border border-border bg-surface p-6 shadow-soft sm:p-8"
    >
      <p className="caption-1 text-brand-primary">{t.received}</p>
      <h2 className="mt-2 heading-5 text-foreground">{t.thanks}</h2>
      <p className="mt-3 body-3 text-muted">{t.nextSteps}</p>
      <div className="mt-6 inline-block rounded-2xl bg-brand-background px-5 py-3">
        <p className="caption-4 text-muted">{t.yourReference}</p>
        <p className="title-1 text-brand-primary tabular-nums">{reference}</p>
      </div>
      <div className="mt-6">
        <button
          type="button"
          onClick={onReset}
          className="button-md text-brand-primary underline-offset-4 hover:underline"
        >
          {t.requestMore}
        </button>
      </div>
    </div>
  );
}

export function CadForm({
  gccCountries,
  otherCountries,
  turnstileSiteKey,
  locale,
}: {
  gccCountries: Country[];
  otherCountries: Country[];
  turnstileSiteKey: string | null;
  locale: Locale;
}) {
  const t = text[locale];
  const [state, formAction, pending] = useActionState<CadFormState, FormData>(submitCadRequest, {});
  // A confirmation stays on screen until the visitor starts a new request.
  const [dismissed, setDismissed] = useState<string | null>(null);
  const uid = useId();
  const id = (name: string) => `${uid}-${name}`;
  const err = (name: CadRequestField) => state.fieldErrors?.[name];
  const a11y = (name: CadRequestField) => errorProps(id(name), err(name));

  if (state.reference && state.reference !== dismissed) {
    const reference = state.reference;
    return (
      <>
        <LeadEvent formName="cad" locale={locale} reference={reference} />
        <Confirmation reference={reference} onReset={() => setDismissed(reference)} t={t} />
      </>
    );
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
      <LocaleInput locale={locale} />
      <h2 className="heading-5 text-brand-primary">{t.heading}</h2>
      <p className="mt-1 body-6 text-muted">{t.intro}</p>

      {state.message && (
        <p role="alert" className="mt-6 rounded-lg bg-danger-tint px-3 py-2 body-5 text-danger">
          {state.message}
        </p>
      )}

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <Field id={id("fullName")} label={t.fullName} error={err("fullName")}>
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
        <Field id={id("company")} label={t.company} error={err("company")}>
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
        <Field id={id("email")} label={t.email} error={err("email")}>
          <input
            id={id("email")}
            name="email"
            type="email"
            dir={locale === "ar" ? "ltr" : undefined}
            autoComplete="email"
            required
            maxLength={254}
            className={control}
            {...a11y("email")}
          />
        </Field>
        <PhoneField
          id={id("phone")}
          label={t.phone}
          error={err("phone")}
          gcc={gccCountries}
          other={otherCountries}
          locale={locale}
        />
        <Field id={id("role")} label={t.role} error={err("role")}>
          <select
            id={id("role")}
            name="role"
            required
            defaultValue=""
            className={selectControl}
            {...a11y("role")}
          >
            <option value="" disabled>
              {t.chooseRole}
            </option>
            {roles.map((r) => (
              <option key={r.value} value={r.value}>
                {optionLabel(r, locale)}
              </option>
            ))}
          </select>
          <Chevron />
        </Field>
        <Field id={id("project")} label={t.project} required={false} error={err("project")}>
          <input
            id={id("project")}
            name="project"
            maxLength={160}
            placeholder={t.projectPlaceholder}
            className={`${control} placeholder:text-muted/70`}
            {...a11y("project")}
          />
        </Field>

        <fieldset className="sm:col-span-2">
          <legend className="caption-4 text-muted">
            {t.formats}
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
                  <span className="block caption-4 text-muted">
                    {locale === "ar" ? format.ar.detail : format.detail}
                  </span>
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
          label={t.products}
          error={err("products")}
          className="sm:col-span-2"
        >
          <textarea
            id={id("products")}
            name="products"
            rows={4}
            required
            maxLength={3000}
            placeholder={t.productsPlaceholder}
            className={`${control} resize-y placeholder:text-muted/70`}
            {...a11y("products")}
          />
        </Field>
      </div>

      <Honeypot id={id("hp")} locale={locale} />
      <div className="mt-6 space-y-3">
        <Turnstile siteKey={turnstileSiteKey} resetSignal={state} />
        <div>
          <button type="submit" disabled={pending} className={`${buttonClasses("primary")} w-full`}>
            {pending ? t.sending : t.submit}
          </button>
          <p className="mt-3 caption-5 text-muted">
            {t.privacyBefore}{" "}
            <a href={site.privacyPolicyUrl} className="underline underline-offset-2">
              {t.privacyLink}
            </a>
            .
          </p>
        </div>
      </div>
    </form>
  );
}
