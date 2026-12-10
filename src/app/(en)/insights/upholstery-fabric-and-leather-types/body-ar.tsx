import Link from "next/link";
import { pages } from "@/config/pages";
import { localizePath } from "@/i18n/config";
import type { FaqItem } from "@/lib/json-ld";
import { Term, fabrics, leathers } from "./body-en";

const ar = (path: string) => localizePath(path, "ar");

export const faq: FaqItem[] = [
  {
    question: "ما الفرق بين ستائر التعتيم الكامل والتعتيم الجزئي؟",
    answer:
      "صُممت ستائر التعتيم الكامل (blackout) لحجب الضوء في الغرف التي تحتاج إلى الظلام، بينما تخفف ستائر التعتيم الجزئي (dimout) الضوء والوهج دون إظلام الغرفة بالكامل.",
  },
  {
    question: "ما الفرق بين جلد الأنيلين والجلد المصبوغ؟",
    answer:
      "جلد الأنيلين الخالص (pure aniline) مصبوغ في عمقه دون طبقة سطحية مصبوغة، فتبقى حبيباته وعلاماته الطبيعية ظاهرة. أما الجلد المصبوغ (pigmented) فله طبقة سطحية مصبوغة تمنحه لوناً متجانساً.",
  },
  {
    question: "ما القماش أو الجلد المناسب لمشروعي؟",
    answer:
      "يعتمد ذلك على مكان استخدام الخامة وطريقة استخدامها. شاركنا مراجع المنتجات ومجال الاستخدام، مثل كراسي الطعام أو ستائر غرف النزلاء أو مقاعد الاستراحة، وسيؤكد فريقنا الخيارات المتاحة لمشروعك.",
  },
];

/** The guide's Arabic body, a faithful translation of body-en.tsx. */
export function Body() {
  return (
    <>
      <p>
        قد تكون أسماء الأقمشة والجلود مربكة عند إعداد المواصفات. يشرح هذا الدليل الأنواع الرئيسية في
        كتالوج BigTree بعبارات مبسطة، مع رابط لكل تشكيلة لتتصفح الخامات وتدوّن مراجعها.
      </p>

      <h2>أنواع أقمشة التنجيد</h2>
      <dl>
        <Term href={`${fabrics}/velvet-fabrics/`}>المخمل (velvet)</Term>
        <dd>قماش منسوج بوبر قصير وكثيف مقصوص، يمنح سطحاً ناعماً بلمعة تتغير مع الضوء.</dd>
        <Term href={`${fabrics}/boucle-fabrics/`}>بوكليه (bouclé)</Term>
        <dd>مصنوع من خيوط ملتفة على شكل حلقات، يمنح سطحاً بارزاً ذا ملمس محبب.</dd>
        <Term href={`${fabrics}/chenille-fabrics/`}>شنيل (chenille)</Term>
        <dd>منسوج من خيط مُخمَّل تبرز أليافه من قلبه، يمنح وبراً ناعماً بارزاً قليلاً.</dd>
        <Term href={`${fabrics}/jacquard-fabrics/`}>جاكار (jacquard)</Term>
        <dd>نقشة منسوجة في القماش على نول الجاكار، لا مطبوعة عليه.</dd>
        <Term href={`${fabrics}/melange-fabrics/`}>ميلانج (mélange)</Term>
        <dd>خيوط بألوان أو درجات مختلفة ممزوجة معاً لمظهر مُبرقش.</dd>
        <Term href={`${fabrics}/plain-weave/`}>النسيج السادة (plain weave)</Term>
        <dd>أبسط أنواع النسج: يمر كل خيط لُحمة فوق خيط سَدى وتحته بالتناوب.</dd>
        <Term href={`${fabrics}/dobby-weave/`}>نسيج دوبي (dobby weave)</Term>
        <dd>نقوش أو ملامس هندسية صغيرة منسوجة على نول الدوبي.</dd>
        <Term href={`${fabrics}/leno-weave/`}>نسيج لينو (leno weave)</Term>
        <dd>أزواج من خيوط السَّدى ملتفة حول خيوط اللُّحمة، تكوّن بنية مفتوحة تحافظ على شكلها.</dd>
        <Term href={`${fabrics}/wool-effect/`}>بمظهر الصوف (wool effect)</Term>
        <dd>أقمشة بمظهر الأقمشة الصوفية وملمسها.</dd>
        <Term href={`${fabrics}/knitted/`}>المحبوك والمطاطي (knitted and stretch)</Term>
        <dd>
          تُصنع الأقمشة المحبوكة بتشابك حلقات الخيوط، أما{" "}
          <a href={`${fabrics}/stretch/`} target="_blank" rel="noopener">
            الأقمشة المطاطية
          </a>{" "}
          فتتمدد، ما يفيد في التنجيد المنحني والمحكم.
        </dd>
        <Term href={`${fabrics}/faux-leather-fabrics/`}>الجلد الصناعي (faux leather)</Term>
        <dd>
          قماش مطلي مصنوع ليشبه الجلد. ويضم الكتالوج أيضاً أقمشة{" "}
          <a href={`${fabrics}/suede/`} target="_blank" rel="noopener">
            الشمواه (suede)
          </a>{" "}
          ذات السطح الناعم المصقول بالفرشاة.
        </dd>
      </dl>

      <h2>أقمشة الستائر</h2>
      <dl>
        <Term href={`${fabrics}/drapery-fabrics/`}>تعتيم كامل (blackout)</Term>
        <dd>أقمشة ستائر مصممة لحجب الضوء، للغرف التي تحتاج إلى الظلام.</dd>
        <Term href={`${fabrics}/drapery-fabrics/`}>تعتيم جزئي (dimout)</Term>
        <dd>تخفف الضوء والوهج دون إظلام الغرفة بالكامل.</dd>
        <Term href={`${fabrics}/voiles/`}>الفوال (voiles)</Term>
        <dd>
          أقمشة شفافة خفيفة تُرشّح ضوء النهار وتُلطّف الإطلالة، وغالباً ما تُستخدم طبقةً مع ستائر التعتيم
          الكامل أو الجزئي.
        </dd>
        <Term href={`${fabrics}/net/`}>الشبك (nets)</Term>
        <dd>أقمشة شفافة ذات نسج مفتوح.</dd>
      </dl>

      <h2>أنواع الجلود</h2>
      <dl>
        <Term href={`${leathers}/pure-aniline-leathers/`}>أنيلين خالص (pure aniline)</Term>
        <dd>
          مصبوغ في عمقه بأصباغ شفافة دون طبقة سطحية مصبوغة، فتبقى الحبيبات والعلامات الطبيعية ظاهرة.
        </dd>
        <Term href={`${leathers}/semi-aniline-leathers/`}>شبه أنيلين (semi aniline)</Term>
        <dd>
          مصبوغ بأصباغ الأنيلين مع طبقة سطحية خفيفة توحّد اللون وتحافظ على كثير من مظهره الطبيعي.
        </dd>
        <Term href={`${leathers}/pigmented-and-printed/`}>
          المصبوغ والمطبوع (pigmented and printed)
        </Term>
        <dd>
          للجلود المصبوغة طبقة سطحية تمنحها لوناً متجانساً، وتحمل الجلود المطبوعة نقشة أو حبيبات
          مطبوعة.
        </dd>
        <Term href={`${leathers}/laminate-embossed/`}>
          المغلّف والمنقوش (laminated and embossed)
        </Term>
        <dd>
          للجلود المغلّفة طبقة تشطيب مضافة على السطح، وللجلود المنقوشة نقشة أو حبيبات مضغوطة فيه.
        </dd>
        <Term href={`${leathers}/velvet-leathers/`}>المخملي (velvet)</Term>
        <dd>جلود مصقولة لتكتسب وبراً ناعماً مخملياً.</dd>
      </dl>

      <h2>الزخارف والإكسسوارات</h2>
      <p>
        <a href={`${fabrics}/trimmings/`} target="_blank" rel="noopener">
          الزخارف والإكسسوارات (trimmings)
        </a>{" "}
        تُكمل التنجيد والستائر: الضفائر والأشرطة والحبال، إضافة إلى المسامير الزخرفية والأزرار
        والخيوط.
      </p>

      <h2>اختيار الخامات لمشروع</h2>
      <ul>
        <li>دوّن اسم المنتج أو رمز اللون لكل خامة تختارها.</li>
        <li>
          حدد مكان استخدام كل خامة، مثل كراسي الطعام أو مقاعد الاستراحة أو ستائر غرف النزلاء، ليؤكد
          فريقنا الخيارات المناسبة لذلك الاستخدام.
        </li>
        <li>
          تتوفر قطع كثيرة من المقاعد وأثاث غرف النوم ضمن{" "}
          <Link href={ar(pages.commercialFurniture.path)}>تشكيلة الأثاث</Link> بعدة أقمشة تنجيد
          وجلود: أضف التشطيب المفضل لديك مع مرجع قطعة الأثاث.
        </li>
        <li>
          اطّلع على جميع التشكيلات في <Link href={ar(pages.materials.path)}>صفحة الخامات</Link>.
        </li>
      </ul>
    </>
  );
}
