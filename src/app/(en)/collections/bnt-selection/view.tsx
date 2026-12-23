import { bntSelection } from "@/config/collections/bnt-selection";
import type { Locale } from "@/i18n/config";
import { CollectionPage } from "@/components/collection-page";
import hero from "@/assets/catalogue/collections/bnt-selection/hex-concrete-tile-wall.webp";
import san from "@/assets/catalogue/collections/bnt-selection/san-l-3d-concrete-tile-grey.webp";
import wave from "@/assets/catalogue/collections/bnt-selection/wave-concrete-tile-grey.webp";
import xian from "@/assets/catalogue/collections/bnt-selection/xian-leftover-stone-panel-grey.webp";
import o from "@/assets/catalogue/collections/bnt-selection/o-ceramic-waste-panel-pink.webp";
import candle from "@/assets/catalogue/collections/bnt-selection/cloud-candle-holder-white.webp";
import pot from "@/assets/catalogue/collections/bnt-selection/plant-pot-320-concrete-grey.webp";

export const collection = bntSelection;

/** Shown on the collections hub. */
export const cardImage = hero;

/** The BNT Selection page in either language. */
export function BntSelectionView({ locale }: { locale: Locale }) {
  return (
    <CollectionPage
      collection={collection}
      hero={hero}
      images={{ san, wave, xian, o, candle, pot }}
      locale={locale}
    />
  );
}
