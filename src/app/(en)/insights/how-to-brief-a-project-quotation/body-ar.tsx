import Link from "next/link";
import { catalogueUrl } from "@/config/catalogue";
import { pages } from "@/config/pages";
import { site, whatsappHref } from "@/config/site";
import { localizePath } from "@/i18n/config";
import type { FaqItem } from "@/lib/json-ld";

const { contact } = site;
const ar = (path: string) => localizePath(path, "ar");

export const faq: FaqItem[] = [
  {
    question: "هل أحتاج إلى مراجع المنتجات لطلب عرض سعر؟",
    answer:
      "لا. تُسرّع مراجع الكتالوج العملية، لكن يمكنك بدلاً من ذلك وصف أنواع المنتجات ومتطلباتك، وسيحدد فريقنا المنتجات والخامات المناسبة.",
  },
  {
    question: "هل يمكنني إرسال المخططات مع ملخص مشروعي؟",
    answer:
      "نعم. تساعد المخططات ومراجع المنتجات فريقنا على فهم المشروع. أرسلها عبر واتساب أو البريد الإلكتروني، أو اذكرها في نموذج التواصل.",
  },
  {
    question: "هل تُعرض الأسعار قبل طلب عرض السعر؟",
    answer: "لا. لا تنشر BigTree الأسعار عبر الإنترنت، وتُؤكَّد الأسعار لكل مشروع في عرض سعر.",
  },
];

/** The guide's Arabic body, a faithful translation of body-en.tsx. */
export function Body() {
  return (
    <>
      <p>
        ملخص المشروع الواضح هو أسرع طريق إلى عرض سعر دقيق. وسواء كنت تؤثث فندقاً أو مطعماً أو مكتباً في
        الإمارات أو في دولة خليجية أخرى، فإن مجموعة صغيرة من التفاصيل تتيح لفريق BigTree فهم المشروع
        وتأكيد المواصفات واختيار المنتجات المناسبة دون مراسلات مطوّلة.
      </p>

      <h2>ما يجب تضمينه في ملخص مشروعك</h2>
      <ul>
        <li>
          <strong>نوع المشروع:</strong> فندق أو شقق فندقية أو مطعم أو مقهى أو مكتب أو مساحة تجارية
          أخرى، والمناطق التي تؤثثها.
        </li>
        <li>
          <strong>فئات المنتجات:</strong> مثل المقاعد أو الطاولات أو الستائر أو أقمشة التنجيد أو
          الجلود أو الإضاءة أو السجاد. وإن كان لديك{" "}
          <Link href={ar("/insights/what-is-ffe/")}>جدول FF&amp;E</Link>، فشاركه كما هو.
        </li>
        <li>
          <strong>مراجع المنتجات</strong> إن توفرت لديك: أسماء المنتجات أو رموز الألوان من الكتالوج.
        </li>
        <li>
          <strong>الكميات</strong> لكل منتج.
        </li>
        <li>
          <strong>مدينة المشروع ودولته.</strong>
        </li>
        <li>
          <strong>المتطلبات:</strong> التشطيبات والتنجيد والمقاسات وكل ما يحدده تصميمك.
        </li>
        <li>
          <strong>تاريخ التسليم المفضل.</strong>
        </li>
      </ul>
      <p>تساعد المخططات ومراجع المنتجات، لكنها ليست شرطاً للبدء.</p>

      <h2>استخدم مراجع من كتالوج BigTree</h2>
      <p>
        لكل منتج في{" "}
        <a href={`${site.groupWebsite}/`} target="_blank" rel="noopener">
          كتالوج BigTree
        </a>{" "}
        (باللغة الإنجليزية) اسم، وتُدرج الأقمشة والجلود باسم منتج أو رمز لون. وتدوين هذه المراجع
        أثناء التصفح يزيل أي لبس حول المنتج المقصود. ابدأ من{" "}
        <a href={`${catalogueUrl}/furniture/`} target="_blank" rel="noopener">
          كتالوج الأثاث
        </a>{" "}
        أو تشكيلات{" "}
        <a href={`${catalogueUrl}/fabrics/`} target="_blank" rel="noopener">
          الأقمشة
        </a>{" "}
        و
        <a href={`${catalogueUrl}/leathers/`} target="_blank" rel="noopener">
          الجلود
        </a>{" "}
        و
        <a href={`${catalogueUrl}/lighting/`} target="_blank" rel="noopener">
          الإضاءة
        </a>
        ، أو اطّلع على نظرة عامة على{" "}
        <Link href={ar(pages.commercialFurniture.path)}>الأثاث التجاري</Link> و
        <Link href={ar(pages.materials.path)}>الخامات</Link> في هذا الموقع.
      </p>

      <h2>اختر طريقة الإرسال</h2>
      <ul>
        <li>
          <strong>واتساب:</strong>{" "}
          <a
            href={whatsappHref() ?? ar(pages.contact.path)}
            target="_blank"
            rel="noopener"
            dir="ltr"
          >
            {contact.whatsapp}
          </a>
          ، وهو أسرع طريق للحصول على عرض سعر.
        </li>
        <li>
          <strong>نموذج التواصل:</strong> يمنح{" "}
          <Link href={ar(pages.contact.path)}>نموذج الاستفسار</Link> كل طلب رقماً مرجعياً.
        </li>
        <li>
          <strong>الهاتف:</strong>{" "}
          <a href={`tel:${contact.phone?.replace(/\s/g, "")}`} dir="ltr">
            {contact.phone}
          </a>
        </li>
        <li>
          <strong>البريد الإلكتروني:</strong>{" "}
          <a href={`mailto:${contact.email}`} dir="ltr">
            {contact.email}
          </a>
        </li>
      </ul>

      <h2>لست متأكداً من الكميات بعد؟</h2>
      <p>
        لمشاريع المقاهي والمطاعم والفنادق والمكاتب، تأخذ{" "}
        <Link href={ar(pages.estimator.path)}>أداة تقدير الميزانية</Link> نوع المشروع والكمية
        والطراز، ثم يتابع معك فريقنا بتقدير ومواصفات المنتجات.
      </p>

      <h2>ماذا يحدث بعد ذلك</h2>
      <ol>
        <li>
          <strong>نراجع ملخص مشروعك.</strong> يتحقق فريقنا من متطلباتك ويؤكد المواصفات.
        </li>
        <li>
          <strong>نختار المنتجات المناسبة.</strong> نحدد المنتجات والخامات المناسبة لمشروعك.
        </li>
        <li>
          <strong>تتلقى عرض السعر.</strong> نتابع معك بالخيارات وعرض سعر للمشروع، وتُؤكَّد الأسعار
          دائماً لكل مشروع على حدة.
        </li>
      </ol>

      <h2>ملفات CAD و3D والمواصفات</h2>
      <p>
        يمكن للمصممين والمهندسين المعماريين طلب ملفات DWG وSKP وRFA ومواصفات PDF لتطوير التصاميم من
        خلال <Link href={ar(pages.cad.path)}>نموذج طلب ملفات CAD و3D</Link>، ويرسل فريق المبيعات
        الملفات عبر البريد الإلكتروني.
      </p>
    </>
  );
}
