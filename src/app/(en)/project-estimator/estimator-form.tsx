"use client";

import { startTransition, useActionState, useId, useState, type ReactNode } from "react";
import { UNITS_MAX, UNITS_MIN, industries, styles } from "@/config/estimator";
import { site } from "@/config/site";
import { buttonClasses } from "@/components/button";
import { Turnstile } from "@/components/turnstile";
import {
  Field,
  Honeypot,
  LocaleInput,
  PhoneField,
  control,
  errorProps,
} from "@/components/form-fields";
import { ChatIcon } from "@/components/icons";
import type { Locale } from "@/i18n/config";
import type { Country } from "@/lib/enquiry/countries";
import { formatAED } from "@/lib/estimate/estimate";
import type { EstimateField } from "@/lib/estimate/schema";
import { LeadEvent } from "@/components/lead-event";
import { submitEstimate, type EstimateFormState, type EstimateResult } from "./actions";

/** Form and result text in English and Arabic. `unit` is the industry's unit word. */
const en = {
  resultEyebrow: "Your project estimate",
  indicative: "Indicative budget",
  range: (min: ReactNode, max: ReactNode): ReactNode => (
    <>
      {min} to {max}
    </>
  ),
  basedOn: "Based on your selections. Final pricing is confirmed in a project quotation.",
  teamPrepares: "Our team will prepare your estimate",
  teamPreparesBody:
    "Pricing depends on the products selected for your project, so BigTree confirms it per project. We will send your estimate and the product spec package by WhatsApp or email.",
  yourReference: "Your reference",
  continueWhatsapp: "Continue on WhatsApp",
  restart: "Start a new estimate",
  notRecorded:
    "We couldn't record your request automatically. Send it on WhatsApp so our team receives it: your project details are already in the message.",
  sendWhatsapp: "Send my request on WhatsApp",
  industry: "Your industry",
  countedIn: (unit: string) => `Counted in ${unit}`,
  numberOf: (unit: string) => `Number of ${unit}`,
  fewer: (unit: string) => `Fewer ${unit}`,
  more: (unit: string) => `More ${unit}`,
  unitsPlaceholder: "e.g. 40",
  style: "Style",
  sendTo: "Where should we send your estimate?",
  company: "Company name",
  email: "Work email",
  whatsapp: "WhatsApp number",
  preparing: "Preparing your estimate…",
  submit: "See my estimate",
  privacyBefore:
    "We use your details only to send your estimate and follow up on this project. See our",
  privacyLink: "privacy policy",
};

const ar: typeof en = {
  resultEyebrow: "تقدير مشروعك",
  indicative: "الميزانية التقديرية",
  range: (min, max) => (
    <>
      من {min} إلى {max}
    </>
  ),
  basedOn: "بناءً على اختياراتك. تُؤكَّد الأسعار النهائية في عرض سعر للمشروع.",
  teamPrepares: "سيُعدّ فريقنا التقدير الخاص بك",
  teamPreparesBody:
    "تعتمد الأسعار على المنتجات المختارة لمشروعك، لذا تؤكدها BigTree لكل مشروع على حدة. سنرسل إليك التقدير وحزمة مواصفات المنتجات عبر واتساب أو البريد الإلكتروني.",
  yourReference: "رقمك المرجعي",
  continueWhatsapp: "تابع عبر واتساب",
  restart: "ابدأ تقديراً جديداً",
  notRecorded:
    "تعذّر تسجيل طلبك تلقائياً. أرسله عبر واتساب ليصل إلى فريقنا، فتفاصيل مشروعك مضمّنة في الرسالة.",
  sendWhatsapp: "أرسل طلبي عبر واتساب",
  industry: "قطاع نشاطك",
  countedIn: (unit) => `يُحسب بعدد ${unit}`,
  numberOf: (unit) => `عدد ${unit}`,
  fewer: (unit) => `تقليل عدد ${unit}`,
  more: (unit) => `زيادة عدد ${unit}`,
  unitsPlaceholder: "مثال: 40",
  style: "الطراز",
  sendTo: "أين نرسل إليك التقدير؟",
  company: "اسم الشركة",
  email: "بريد العمل الإلكتروني",
  whatsapp: "رقم واتساب",
  preparing: "جارٍ إعداد التقدير…",
  submit: "اعرض التقدير",
  privacyBefore: "نستخدم بياناتك فقط لإرسال التقدير ومتابعة هذا المشروع. راجع",
  privacyLink: "سياسة الخصوصية",
};

const text: Record<Locale, typeof en> = { en, ar };

const choice =
  "cursor-pointer rounded-xl border border-border-strong bg-surface transition-colors duration-300 ease-brand hover:border-brand-primary has-checked:border-brand-primary has-checked:bg-brand-background has-checked:ring-1 has-checked:ring-brand-primary has-focus-visible:ring-2 has-focus-visible:ring-focus";

/** A numbered step of the estimator with its own legend and inline error. */
function Step({
  number,
  legend,
  error,
  errorId,
  children,
}: {
  number: number;
  legend: string;
  error?: string;
  errorId: string;
  children: ReactNode;
}) {
  return (
    <fieldset>
      <legend className="flex items-center gap-3 title-2 text-foreground">
        <span className="flex size-7 items-center justify-center rounded-full bg-brand-primary title-4 text-on-brand tabular-nums">
          {number}
        </span>
        {legend}
      </legend>
      <div className="mt-4">{children}</div>
      {error && (
        <p id={errorId} className="mt-2 caption-2 text-danger">
          {error}
        </p>
      )}
    </fieldset>
  );
}

function Result({
  result,
  onRestart,
  t,
  rtl,
}: {
  result: EstimateResult;
  onRestart: () => void;
  t: typeof en;
  rtl: boolean;
}) {
  const saved = result.reference !== null;
  // Amounts such as "AED 40,000" keep their order inside Arabic text.
  const amount = (value: number) => (rtl ? <bdi>{formatAED(value)}</bdi> : formatAED(value));
  return (
    <div
      role="status"
      // Masked in Microsoft Clarity recordings: the result repeats the visitor's project.
      data-clarity-mask="true"
      className="rounded-3xl border border-border bg-surface p-6 shadow-soft sm:p-8"
    >
      <p className="caption-1 text-brand-primary">{t.resultEyebrow}</p>
      <h2 className="mt-2 heading-5 text-foreground">{result.summary}</h2>

      {result.range ? (
        <div className="mt-6 rounded-2xl bg-brand-background p-6">
          <p className="caption-4 text-muted">{t.indicative}</p>
          <p className="mt-1 heading-4 text-brand-primary tabular-nums">
            {t.range(amount(result.range.min), amount(result.range.max))}
          </p>
          <p className="mt-2 body-6 text-muted">{t.basedOn}</p>
        </div>
      ) : (
        <div className="mt-6 rounded-2xl bg-brand-background p-6">
          <p className="title-1 text-brand-primary">{t.teamPrepares}</p>
          <p className="mt-2 body-3 text-muted">{t.teamPreparesBody}</p>
        </div>
      )}

      {saved ? (
        <>
          <div className="mt-6 inline-block rounded-2xl border border-border px-5 py-3">
            <p className="caption-4 text-muted">{t.yourReference}</p>
            <p className="title-1 text-brand-primary tabular-nums">{result.reference}</p>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a
              href={result.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClasses("primary")}
            >
              <ChatIcon />
              {t.continueWhatsapp}
            </a>
            <button
              type="button"
              onClick={onRestart}
              className="button-md text-brand-primary underline-offset-4 hover:underline"
            >
              {t.restart}
            </button>
          </div>
        </>
      ) : (
        <>
          <p className="mt-6 rounded-lg border border-border-strong px-4 py-3 body-5 text-foreground">
            {t.notRecorded}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a
              href={result.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClasses("primary")}
            >
              <ChatIcon />
              {t.sendWhatsapp}
            </a>
            <button
              type="button"
              onClick={onRestart}
              className="button-md text-brand-primary underline-offset-4 hover:underline"
            >
              {t.restart}
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export function EstimatorForm({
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
  const rtl = locale === "ar";
  const [state, formAction, pending] = useActionState<EstimateFormState, FormData>(
    submitEstimate,
    {},
  );
  // A result stays on screen until the client starts a new estimate.
  const [dismissed, setDismissed] = useState<EstimateResult | null>(null);
  const [industry, setIndustry] = useState<string>("");
  const [units, setUnits] = useState("");

  const uid = useId();
  const id = (name: string) => `${uid}-${name}`;
  const err = (name: EstimateField) => state.fieldErrors?.[name];
  const selected = industries.find((i) => i.value === industry);
  const unit = rtl ? (selected?.ar.unit ?? "المقاعد") : (selected?.unit ?? "seats");

  if (state.result && state.result !== dismissed) {
    const result = state.result;
    return (
      <>
        {/* A null reference means the lead email failed: not a confirmed lead. */}
        {result.reference && (
          <LeadEvent formName="estimator" locale={locale} reference={result.reference} />
        )}
        <Result
          t={t}
          rtl={rtl}
          result={result}
          onRestart={() => {
            setDismissed(result);
            setIndustry("");
            setUnits("");
          }}
        />
      </>
    );
  }

  const step = (delta: number) => {
    const next = Math.min(UNITS_MAX, Math.max(UNITS_MIN, (Number(units) || 0) + delta));
    setUnits(String(next));
  };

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
      className="space-y-8 rounded-3xl border border-border bg-surface p-6 shadow-soft sm:p-8"
    >
      <LocaleInput locale={locale} />
      {state.message && (
        <p role="alert" className="rounded-lg bg-danger-tint px-3 py-2 body-5 text-danger">
          {state.message}
        </p>
      )}

      <div className="space-y-8">
        <Step
          number={1}
          legend={t.industry}
          error={err("industry")}
          errorId={`${id("industry")}-error`}
        >
          <div className="grid grid-cols-2 gap-3 xl:grid-cols-3">
            {industries.map((option) => (
              <label key={option.value} className={`${choice} block p-3 sm:p-4`}>
                <input
                  type="radio"
                  name="industry"
                  value={option.value}
                  required
                  checked={industry === option.value}
                  onChange={() => setIndustry(option.value)}
                  className="sr-only"
                  {...errorProps(id("industry"), err("industry"))}
                />
                <span className="block title-3 text-foreground">
                  {rtl ? option.ar.label : option.label}
                </span>
                <span className="mt-0.5 block caption-4 text-muted">
                  {t.countedIn(rtl ? option.ar.unit : option.unit)}
                </span>
              </label>
            ))}
          </div>
        </Step>

        <Step
          number={2}
          legend={t.numberOf(unit)}
          error={err("units")}
          errorId={`${id("units")}-error`}
        >
          <div className="flex max-w-xs items-stretch gap-2">
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label={t.fewer(unit)}
              className={`${buttonClasses("secondary")} w-12 shrink-0`}
            >
              −
            </button>
            <input
              id={id("units")}
              name="units"
              type="number"
              inputMode="numeric"
              min={UNITS_MIN}
              max={UNITS_MAX}
              step={1}
              required
              placeholder={t.unitsPlaceholder}
              aria-label={t.numberOf(unit)}
              value={units}
              onChange={(event) => setUnits(event.target.value)}
              className="w-full rounded-lg border border-border-strong px-3 text-center title-2 text-foreground tabular-nums transition-colors duration-300 ease-brand outline-none placeholder:body-3 placeholder:text-muted/70 focus:border-brand-primary focus:ring-1 focus:ring-brand-primary aria-invalid:border-danger aria-invalid:ring-1 aria-invalid:ring-danger"
              {...errorProps(id("units"), err("units"))}
            />
            <button
              type="button"
              onClick={() => step(1)}
              aria-label={t.more(unit)}
              className={`${buttonClasses("secondary")} w-12 shrink-0`}
            >
              +
            </button>
          </div>
        </Step>

        <Step number={3} legend={t.style} error={err("style")} errorId={`${id("style")}-error`}>
          <div className="flex flex-wrap gap-2">
            {styles.map((option) => (
              <label key={option.value} className={`${choice} px-4 py-2 body-5 text-foreground`}>
                <input
                  type="radio"
                  name="style"
                  value={option.value}
                  required
                  className="sr-only"
                  {...errorProps(id("style"), err("style"))}
                />
                {rtl ? option.ar.label : option.label}
              </label>
            ))}
          </div>
        </Step>

        <Step number={4} legend={t.sendTo} errorId={`${id("contact")}-error`}>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field
              id={id("company")}
              label={t.company}
              error={err("company")}
              className="sm:col-span-2"
            >
              <input
                id={id("company")}
                name="company"
                autoComplete="organization"
                required
                maxLength={160}
                className={control}
                {...errorProps(id("company"), err("company"))}
              />
            </Field>
            <Field id={id("email")} label={t.email} error={err("email")}>
              <input
                id={id("email")}
                name="email"
                type="email"
                dir={rtl ? "ltr" : undefined}
                autoComplete="email"
                required
                maxLength={254}
                className={control}
                {...errorProps(id("email"), err("email"))}
              />
            </Field>
            <PhoneField
              id={id("phone")}
              label={t.whatsapp}
              error={err("phone")}
              gcc={gccCountries}
              other={otherCountries}
              locale={locale}
            />
          </div>
        </Step>
      </div>

      <Honeypot id={id("hp")} locale={locale} />

      <div className="space-y-3">
        <Turnstile siteKey={turnstileSiteKey} resetSignal={state} />
        <div>
          <button type="submit" disabled={pending} className={`${buttonClasses("primary")} w-full`}>
            {pending ? t.preparing : t.submit}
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
