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
  LocaleInput,
  PhoneField,
  control,
  errorProps,
  selectControl,
} from "@/components/form-fields";
import type { Locale } from "@/i18n/config";
import type { Country } from "@/lib/enquiry/countries";
import { optionLabel, projectTypes, roles } from "@/lib/enquiry/options";
import type { EnquiryField } from "@/lib/enquiry/schema";
import { submitEnquiry, type EnquiryFormState } from "./actions";

/** Form text in English and Arabic. */
const en = {
  heading: "Send your project details",
  intro: "We reply by email or phone. Fields marked * are required.",
  fullName: "Full name",
  company: "Company",
  email: "Business email",
  phone: "Phone or WhatsApp",
  role: "Role",
  chooseRole: "Choose your role",
  projectType: "Project type",
  chooseProjectType: "Choose a project type",
  projectCountry: "Project location",
  details: "Project details",
  detailsPlaceholder: "Products, quantities, city and timeline",
  sending: "Sending…",
  submit: "Send enquiry",
  privacyBefore: "We use your details only to respond to this enquiry. See our",
  privacyLink: "privacy policy",
};

const ar: typeof en = {
  heading: "أرسل تفاصيل مشروعك",
  intro: "نرد عبر البريد الإلكتروني أو الهاتف. الحقول المميزة بعلامة * مطلوبة.",
  fullName: "الاسم الكامل",
  company: "الشركة",
  email: "البريد الإلكتروني للعمل",
  phone: "الهاتف أو واتساب",
  role: "الدور الوظيفي",
  chooseRole: "اختر دورك",
  projectType: "نوع المشروع",
  chooseProjectType: "اختر نوع المشروع",
  projectCountry: "موقع المشروع",
  details: "تفاصيل المشروع",
  detailsPlaceholder: "المنتجات والكميات والمدينة والجدول الزمني",
  sending: "جارٍ الإرسال…",
  submit: "أرسل الطلب",
  privacyBefore: "نستخدم بياناتك فقط للرد على هذا الطلب. راجع",
  privacyLink: "سياسة الخصوصية",
};

const text: Record<Locale, typeof en> = { en, ar };

export function EnquiryForm({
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
        <Field id={id("projectType")} label={t.projectType} error={err("projectType")}>
          <select
            id={id("projectType")}
            name="projectType"
            required
            defaultValue=""
            className={selectControl}
            {...a11y("projectType")}
          >
            <option value="" disabled>
              {t.chooseProjectType}
            </option>
            {projectTypes.map((p) => (
              <option key={p.value} value={p.value}>
                {optionLabel(p, locale)}
              </option>
            ))}
          </select>
          <Chevron />
        </Field>

        <Field
          id={id("projectCountry")}
          label={t.projectCountry}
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
              locale={locale}
            />
          </select>
          <Chevron />
        </Field>

        <Field
          id={id("details")}
          label={t.details}
          required={false}
          error={err("details")}
          className="sm:col-span-2"
        >
          <textarea
            id={id("details")}
            name="details"
            rows={3}
            maxLength={3000}
            placeholder={t.detailsPlaceholder}
            className={`${control} resize-y placeholder:text-muted/70`}
            {...a11y("details")}
          />
        </Field>
      </div>

      <Honeypot id={id("hp")} locale={locale} />
      {/* 24px from the last field to the security check, 12px from the check to the button. */}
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
