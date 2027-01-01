import type { StaticImageData } from "next/image";
import briefImage from "@/assets/catalogue/modular-sofa-seating.webp";
import fabricsImage from "@/assets/catalogue/upholstery-fabric-swatches.webp";
import outdoorImage from "@/assets/catalogue/outdoor-lighting-olive-tree-planter.webp";
import ffeImage from "@/assets/catalogue/collections/dd-selection/modular-sofa-lounge.webp";
import materialsImage from "@/assets/catalogue/outdoor-rope-armchair-terrace.webp";

/** Image and alt text (English and Arabic) for each Insights article, keyed by the article's `image`. */
export const insightImages: Record<
  string,
  { src: StaticImageData; alt: string; ar: { alt: string } }
> = {
  brief: {
    src: briefImage,
    alt: "Modular sofa with ribbed cushions in yellow, green and grey around a timber side unit",
    ar: {
      alt: "كنبة معيارية بوسائد مضلعة باللون الأصفر والأخضر والرمادي حول وحدة جانبية خشبية",
    },
  },
  fabrics: {
    src: fabricsImage,
    alt: "Fanned upholstery fabric swatches in neutral, red, purple and navy tones",
    ar: { alt: "عينات أقمشة تنجيد مفرودة بدرجات محايدة وبالأحمر والبنفسجي والكحلي" },
  },
  ffe: {
    src: ffeImage,
    alt: "Lounge with a cream modular sofa, a round wooden coffee table and sheer curtains",
    ar: { alt: "صالة بكنبة معيارية كريمية وطاولة قهوة خشبية دائرية وستائر شفافة" },
  },
  materials: {
    src: materialsImage,
    alt: "Dark grey rope-weave armchair with grey cushions and a round side table on a timber deck",
    ar: {
      alt: "كرسي بذراعين رمادي داكن منسوج بالحبال بوسائد رمادية وطاولة جانبية دائرية على أرضية خشبية",
    },
  },
  outdoor: {
    src: outdoorImage,
    alt: "Olive tree in a round concrete planter with an integrated light ring, in a modern courtyard",
    ar: { alt: "شجرة زيتون في حوض خرساني دائري بحلقة إضاءة مدمجة، في فناء عصري" },
  },
};
