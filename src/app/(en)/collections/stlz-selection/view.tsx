import { stlzSelection } from "@/config/collections/stlz-selection";
import type { Locale } from "@/i18n/config";
import { CollectionPage } from "@/components/collection-page";
import hero from "@/assets/catalogue/collections/stlz-selection/woven-embossed-leather.webp";
import select from "@/assets/catalogue/collections/stlz-selection/select-semi-aniline-350.webp";
import divina from "@/assets/catalogue/collections/stlz-selection/divina-pure-aniline-d705.webp";
import velvet from "@/assets/catalogue/collections/stlz-selection/velvet-nubuck-506.webp";
import atlas from "@/assets/catalogue/collections/stlz-selection/atlas-pigmented-a748.webp";
import orlando from "@/assets/catalogue/collections/stlz-selection/orlando-semi-aniline-44020.webp";
import prestige from "@/assets/catalogue/collections/stlz-selection/prestige-embossed-trec-europa.webp";

export const collection = stlzSelection;

/** Shown on the collections hub. */
export const cardImage = hero;

/** The STLZ Selection page in either language. */
export function StlzSelectionView({ locale }: { locale: Locale }) {
  return (
    <CollectionPage
      collection={collection}
      hero={hero}
      images={{ select, divina, velvet, atlas, orlando, prestige }}
      locale={locale}
    />
  );
}
