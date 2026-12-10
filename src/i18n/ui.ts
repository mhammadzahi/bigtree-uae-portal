import type { Locale } from "@/i18n/config";

/**
 * Interface text shared by every page: header, menu, footer, breadcrumbs and
 * the 404 page. Page content lives with each page. The Arabic object must have
 * every key the English one has, so a missing translation fails type checking.
 */
const en = {
  skipToContent: "Skip to content",
  logoAlt: "BigTree home",
  mainNav: "Main",
  openMenu: "Open menu",
  closeMenu: "Close menu",
  quote: "Request a quote on WhatsApp",
  quoteShort: "Quote on WhatsApp",
  sendDetails: "Send project details",
  breadcrumb: "Breadcrumb",
  home: "Home",
  footerNav: "Footer",
  projectTypes: "Project types",
  explore: "Explore",
  contact: "Contact",
  phone: "Phone",
  email: "Email",
  whatsapp: "WhatsApp",
  address: "Address",
  toBeConfirmed: "to be confirmed",
  serving: (countries: string) => `Serving the ${countries}.`,
  socialList: "BigTree Group on social media",
  socialLink: (org: string, network: string) => `${org} on ${network} (opens in a new tab)`,
  privacyPolicy: "Privacy policy",
  termsOfUse: "Terms of use",
  /** Label of the link to the other language, written in that language. */
  switchLanguage: "العربية",
  switchLanguageLabel: "اقرأ هذه الصفحة بالعربية",
  opensCatalogue: " (opens the BigTree catalogue in a new tab)",
  notFound: {
    title: "Page not found",
    eyebrow: "Error 404",
    body: "This page does not exist or has moved. Return to the homepage, or send us your project requirements directly.",
    home: "Go to the homepage",
    contact: "Contact us",
  },
};

export type UiText = typeof en;

const ar: UiText = {
  skipToContent: "انتقل إلى المحتوى",
  logoAlt: "الصفحة الرئيسية لـ BigTree",
  mainNav: "القائمة الرئيسية",
  openMenu: "فتح القائمة",
  closeMenu: "إغلاق القائمة",
  quote: "اطلب عرض سعر عبر واتساب",
  quoteShort: "عرض سعر عبر واتساب",
  sendDetails: "أرسل تفاصيل المشروع",
  breadcrumb: "مسار التنقل",
  home: "الرئيسية",
  footerNav: "روابط التذييل",
  projectTypes: "أنواع المشاريع",
  explore: "تصفّح",
  contact: "تواصل معنا",
  phone: "الهاتف",
  email: "البريد الإلكتروني",
  whatsapp: "واتساب",
  address: "العنوان",
  toBeConfirmed: "بانتظار التأكيد",
  serving: (countries) => `نخدم المشاريع في ${countries}.`,
  socialList: "BigTree Group على وسائل التواصل الاجتماعي",
  socialLink: (org, network) => `${org} على ${network} (يفتح في علامة تبويب جديدة)`,
  privacyPolicy: "سياسة الخصوصية",
  termsOfUse: "شروط الاستخدام",
  switchLanguage: "English",
  switchLanguageLabel: "Read this page in English",
  opensCatalogue: " (يفتح كتالوج BigTree في علامة تبويب جديدة)",
  notFound: {
    title: "الصفحة غير موجودة",
    eyebrow: "خطأ 404",
    body: "هذه الصفحة غير موجودة أو تم نقلها. عُد إلى الصفحة الرئيسية، أو أرسل إلينا متطلبات مشروعك مباشرة.",
    home: "العودة إلى الصفحة الرئيسية",
    contact: "تواصل معنا",
  },
};

export const ui: Record<Locale, UiText> = { en, ar };
