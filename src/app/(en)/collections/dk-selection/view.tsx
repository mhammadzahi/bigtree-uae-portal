import { dkSelection } from "@/config/collections/dk-selection";
import type { Locale } from "@/i18n/config";
import { CollectionPage } from "@/components/collection-page";
import hero from "@/assets/catalogue/collections/dk-selection/sheer-curtains-lounge.webp";
import scot from "@/assets/catalogue/collections/dk-selection/scot-velvet-caribbean-34.webp";
import breve from "@/assets/catalogue/collections/dk-selection/breve-boucle-pine-45.webp";
import praga from "@/assets/catalogue/collections/dk-selection/praga-fr-houndstooth-13.webp";
import underground from "@/assets/catalogue/collections/dk-selection/underground-faux-leather-periwinkle-211.webp";
import wibo from "@/assets/catalogue/collections/dk-selection/wibo-sheer-680.webp";
import grado from "@/assets/catalogue/collections/dk-selection/grado-outdoor-jacquard-black-992.webp";

export const collection = dkSelection;

/** Shown on the collections hub. */
export const cardImage = hero;

/** The DK Selection page in either language. */
export function DkSelectionView({ locale }: { locale: Locale }) {
  return (
    <CollectionPage
      collection={collection}
      hero={hero}
      images={{ scot, breve, praga, underground, wibo, grado }}
      locale={locale}
    />
  );
}
