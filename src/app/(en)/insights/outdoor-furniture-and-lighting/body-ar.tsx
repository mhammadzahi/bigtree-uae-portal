import Link from "next/link";
import { catalogueUrl } from "@/config/catalogue";
import { pages } from "@/config/pages";
import { localizePath } from "@/i18n/config";
import type { FaqItem } from "@/lib/json-ld";
import { CatalogueLink, lighting, outdoor } from "./body-en";

const ar = (path: string) => localizePath(path, "ar");

export const faq: FaqItem[] = [
  {
    question: "هل توفر BigTree الأثاث والإضاءة الخارجية؟",
    answer:
      "نعم. يضم الكتالوج كنباً خارجياً وكراسي استراحة وكراسي طعام ومقاعد عالية وطاولات طعام وطاولات استراحة ومظلات، إضافة إلى أعمدة الإنارة والكشافات والإضاءة الجدارية والإضاءة المدفونة في الأرض وإضاءة الدرج والممرات والمصابيح القابلة لإعادة الشحن.",
  },
  {
    question: "هل تتوفر أقمشة خارجية؟",
    answer: "نعم. يضم كتالوج الأقمشة تشكيلة من الأقمشة الخارجية المنسوجة.",
  },
  {
    question: "كيف أتأكد من ملاءمة المنتجات لمساحتي الخارجية؟",
    answer:
      "أخبرنا بموقع المشروع وطبيعة تعرّض كل منطقة، مثل الشمس المباشرة أو الظل أو جوار المسبح أو المناطق الساحلية، وسيؤكد فريقنا الخيارات المناسبة لكل منطقة.",
  },
];

/** The guide's Arabic body, a faithful translation of body-en.tsx. */
export function Body() {
  return (
    <>
      <p>
        غالباً ما تكون التراسات وأسطح المسابح والأسطح العلوية والحدائق من أكثر المساحات ازدحاماً في
        الفندق أو المطعم. ويحافظ تخطيط أثاثها وإضاءتها معاً، منذ ملخص المشروع الأول، على اتساق
        التوزيع والتشطيبات وأجواء المساء. يتناول هذا الدليل التشكيلات الخارجية في كتالوج BigTree
        والمعلومات التي يجب جمعها قبل طلب عرض السعر.
      </p>

      <h2>الأثاث الخارجي</h2>
      <ul>
        <li>
          <CatalogueLink href={`${outdoor}/seating-outdoor-2/sofas-seating-outdoor-2/`}>
            الكنب
          </CatalogueLink>{" "}
          و
          <CatalogueLink href={`${outdoor}/seating-outdoor-2/lounge-chairs-seating-outdoor-2/`}>
            كراسي الاستراحة
          </CatalogueLink>{" "}
          للتراسات والصالات وأسطح المسابح.
        </li>
        <li>
          <CatalogueLink href={`${outdoor}/seating-outdoor-2/dining-chairs-seating-outdoor-2/`}>
            كراسي الطعام
          </CatalogueLink>{" "}
          و
          <CatalogueLink href={`${outdoor}/seating-outdoor-2/stools-seating-outdoor-2/`}>
            المقاعد العالية
          </CatalogueLink>{" "}
          لمناطق الطعام الخارجية والبارات.
        </li>
        <li>
          <CatalogueLink href={`${outdoor}/tables-outdoor-2/`}>
            طاولات الطعام والاستراحة
          </CatalogueLink>
          .
        </li>
        <li>
          <CatalogueLink href={`${outdoor}/parasols/`}>المظلات</CatalogueLink> للتظليل.
        </li>
        <li>
          <CatalogueLink href={`${catalogueUrl}/fabrics/outdoor-fabrics/`}>
            الأقمشة الخارجية المنسوجة
          </CatalogueLink>{" "}
          للوسائد والتنجيد.
        </li>
      </ul>

      <h2>أنواع الإضاءة الخارجية</h2>
      <dl>
        <dt>
          <CatalogueLink href={`${lighting}/bollard-lights-lighting-outdoor-2/`}>
            أعمدة الإنارة (bollard lights)
          </CatalogueLink>
        </dt>
        <dd>أعمدة قصيرة تضيء الممرات ومداخل السيارات وحواف المناطق المزروعة.</dd>
        <dt>
          <CatalogueLink href={`${lighting}/flood-lights-lighting-outdoor-2/`}>
            الكشافات (flood lights)
          </CatalogueLink>
        </dt>
        <dd>حزم ضوئية واسعة لإضاءة الواجهات والأشجار والمعالم الطبيعية.</dd>
        <dt>
          <CatalogueLink href={`${lighting}/wall-lights-lighting-outdoor-2/`}>
            الإضاءة الجدارية
          </CatalogueLink>
        </dt>
        <dd>تُثبَّت على الجدران بجوار المداخل والتراسات والممرات.</dd>
        <dt>
          <CatalogueLink href={`${lighting}/inground-lights-lighting-outdoor-2/`}>
            الإضاءة المدفونة في الأرض
          </CatalogueLink>
        </dt>
        <dd>تُثبَّت داخل الأرض لإضاءة الأشجار والجدران والممرات من الأسفل.</dd>
        <dt>
          <CatalogueLink href={`${outdoor}/step-path-lights/`}>إضاءة الدرج والممرات</CatalogueLink>
        </dt>
        <dd>إضاءة منخفضة تحدد الدرجات والحواف والمسارات.</dd>
        <dt>
          <CatalogueLink href={`${lighting}/rechargeable-lights-lighting-outdoor-2/`}>
            المصابيح القابلة لإعادة الشحن
          </CatalogueLink>
        </dt>
        <dd>مصابيح لاسلكية لطاولات الطعام والتراسات حيث لا تتوفر نقطة كهرباء.</dd>
        <dt>
          <CatalogueLink
            href={`${outdoor}/floor-lamps-outdoor-2/architectural-planters-floor-lamps-outdoor-2/`}
          >
            أحواض النباتات المعمارية
          </CatalogueLink>
        </dt>
        <dd>
          أحواض نباتات من فولاذ الكورتن أو الألمنيوم المطلي بالبودرة. تجمع طرازات كثيرة منها الخضرة
          والضوء في قطعة واحدة، بشريط ضوئي على طول الحافة العلوية أو حول المنتصف، وبعضها بلا إضاءة.
          وتختلف الخامات وموضع الإضاءة والأشكال والارتفاعات من طراز إلى آخر، لذا راجع صفحة كل منتج.
        </dd>
      </dl>

      <h2>ما يجب جمعه قبل طلب عرض السعر</h2>
      <ul>
        <li>
          <strong>المناطق:</strong> تراس أو سطح مسبح أو سطح علوي أو حديقة أو منطقة طعام خارجية، مع
          مخطط أو رسم إن توفر لديك.
        </li>
        <li>
          <strong>السعة:</strong> عدد الضيوف أو أسرّة التشمس أو المقاعد لكل منطقة.
        </li>
        <li>
          <strong>التعرّض:</strong> شمس مباشرة أو ظل أو جوار المسبح أو منطقة ساحلية، ليؤكد فريقنا
          الخيارات المناسبة لكل منطقة.
        </li>
        <li>
          <strong>احتياجات الإضاءة:</strong> الممرات والدرجات والأشجار والواجهات التي تحتاج إلى
          إضاءة، والأماكن التي تتوفر فيها الكهرباء.
        </li>
        <li>
          <strong>التشطيبات والألوان</strong> من تصميمك، وأي مراجع منتجات من الكتالوج.
        </li>
        <li>
          <strong>مدينة المشروع ودولته وتاريخ التسليم المفضل.</strong>
        </li>
      </ul>
      <p>
        يتناول دليلنا حول{" "}
        <Link href={ar("/insights/how-to-brief-a-project-quotation/")}>
          كيفية إعداد طلب عرض السعر
        </Link>{" "}
        بقية التفاصيل. وللتشكيلات الداخلية، اطّلع على{" "}
        <Link href={ar(pages.commercialFurniture.path)}>الأثاث التجاري</Link> و
        <Link href={ar(pages.materials.path)}>الإضاءة والخامات</Link>.
      </p>
    </>
  );
}
