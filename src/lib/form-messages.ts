import "server-only";
import { site } from "@/config/site";
import { ltr, type Locale } from "@/i18n/config";
import { LOCALE_FIELD } from "@/lib/form-locale-field";
import { TURNSTILE_FAILED_MESSAGE } from "@/lib/turnstile";

/** The language of the page a form was sent from. Anything but "ar" is English. */
export function formLocale(formData: FormData): Locale {
  return formData.get(LOCALE_FIELD) === "ar" ? "ar" : "en";
}

/**
 * Arabic versions of the English validation messages in the form schemas. The
 * schemas stay in English (and so do the English pages); messages are
 * translated after validation.
 */
const arabicMessages: Record<string, string> = {
  "Enter your full name": "أدخل اسمك الكامل",
  "Enter your company name": "أدخل اسم شركتك",
  "Use 160 characters or fewer": "استخدم 160 حرفاً أو أقل",
  "Use 3,000 characters or fewer": "استخدم 3,000 حرف أو أقل",
  "Enter a valid email address, like name@company.com":
    "أدخل بريداً إلكترونياً صحيحاً، مثل name@company.com",
  "Enter a valid work email, like name@company.com":
    "أدخل بريد عمل إلكترونياً صحيحاً، مثل name@company.com",
  "Choose a country code": "اختر رمز الدولة",
  "Enter your phone number": "أدخل رقم هاتفك",
  "Enter a valid phone number": "أدخل رقم هاتف صحيحاً",
  "Enter your WhatsApp number": "أدخل رقم واتساب",
  "Enter a valid WhatsApp number": "أدخل رقم واتساب صحيحاً",
  "Choose your role": "اختر دورك",
  "Choose the project type": "اختر نوع المشروع",
  "Choose the project location": "اختر موقع المشروع",
  "Choose at least one file format": "اختر صيغة ملف واحدة على الأقل",
  "List the products you need files for": "اذكر المنتجات التي تحتاج إلى ملفاتها",
  "Choose your industry": "اختر قطاع نشاطك",
  "Enter a number": "أدخل رقماً",
  "Enter a whole number": "أدخل عدداً صحيحاً",
  "Enter at least 1": "أدخل 1 على الأقل",
  "For more than 5,000, contact us": "لأكثر من 5,000، تواصل معنا",
  "Choose a style": "اختر الطراز",
};

/** Shown for any message without a translation, such as Zod's built-in type errors. */
const arabicFallback = "تحقق من هذا الحقل";

/** A field's validation message in the page's language. */
export function fieldMessage(message: string, locale: Locale): string {
  return locale === "ar" ? (arabicMessages[message] ?? arabicFallback) : message;
}

/** Collects the first message per field, in the page's language. */
export function fieldErrors<Field extends string>(
  issues: readonly { path: readonly PropertyKey[]; message: string }[],
  locale: Locale,
): Partial<Record<Field, string>> {
  const errors: Partial<Record<Field, string>> = {};
  for (const issue of issues) {
    const field = issue.path[0] as Field;
    errors[field] ??= fieldMessage(issue.message, locale);
  }
  return errors;
}

/** Form level messages shared by every lead form, in the page's language. */
export function formMessages(locale: Locale) {
  const whatsapp = site.contact.whatsapp;
  if (locale === "ar") {
    return {
      checkFields: "تحقق من الحقول المميزة وحاول مرة أخرى.",
      turnstileFailed: "يرجى إكمال التحقق الأمني أدناه والمحاولة مرة أخرى.",
      tooManyRequests: `طلبات كثيرة من اتصالك. انتظر بضع دقائق، أو راسلنا عبر واتساب على ${ltr(`${whatsapp}`)}.`,
      couldNotSend: `تعذّر إرسال طلبك. يرجى المحاولة مرة أخرى، أو راسلنا عبر واتساب على ${ltr(`${whatsapp}`)}.`,
    };
  }
  return {
    checkFields: "Check the highlighted fields and try again.",
    turnstileFailed: TURNSTILE_FAILED_MESSAGE,
    tooManyRequests: `Too many requests from your connection. Wait a few minutes, or message us on WhatsApp at ${whatsapp}.`,
    couldNotSend: `We couldn't send your request. Please try again, or message us on WhatsApp at ${whatsapp}.`,
  };
}
