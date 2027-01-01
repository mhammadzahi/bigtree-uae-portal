import { vcSelection } from "@/config/collections/vc-selection";
import type { Locale } from "@/i18n/config";
import { CollectionPage } from "@/components/collection-page";
import hero from "@/assets/catalogue/collections/vc-selection/bollards-timber-entrance.webp";
import taccia from "@/assets/catalogue/collections/vc-selection/taccia-v1502-850.webp";
import mekko from "@/assets/catalogue/collections/vc-selection/mekko-v50403-900.webp";
import chain from "@/assets/catalogue/collections/vc-selection/chain-v50501.webp";
import marvel from "@/assets/catalogue/collections/vc-selection/marvel-t2-v1602.webp";
import fob from "@/assets/catalogue/collections/vc-selection/fob-v11158.webp";
import pop from "@/assets/catalogue/collections/vc-selection/pop-v51102.webp";

export const collection = vcSelection;

/** Shown on the collections hub. */
export const cardImage = hero;

/** The VC Selection page in either language. */
export function VcSelectionView({ locale }: { locale: Locale }) {
  return (
    <CollectionPage
      collection={collection}
      hero={hero}
      images={{ taccia, mekko, chain, marvel, fob, pop }}
      locale={locale}
    />
  );
}
