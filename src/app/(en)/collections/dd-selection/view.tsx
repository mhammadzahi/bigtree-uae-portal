import { ddSelection } from "@/config/collections/dd-selection";
import type { Locale } from "@/i18n/config";
import { CollectionPage } from "@/components/collection-page";
import hero from "@/assets/catalogue/collections/dd-selection/modular-sofa-lounge.webp";
import moduleCorner from "@/assets/catalogue/collections/dd-selection/module-corner-sofa.webp";
import oneSeater from "@/assets/catalogue/collections/dd-selection/one-seater-accent-chair.webp";
import barChair from "@/assets/catalogue/collections/dd-selection/high-bar-chair.webp";
import diningTable from "@/assets/catalogue/collections/dd-selection/round-dining-table.webp";
import boxspring from "@/assets/catalogue/collections/dd-selection/boxspring-bed.webp";
import centerpiece from "@/assets/catalogue/collections/dd-selection/travertine-centerpiece.webp";

export const collection = ddSelection;

/** Shown on the collections hub. */
export const cardImage = hero;

/** The DD Selection page in either language. */
export function DdSelectionView({ locale }: { locale: Locale }) {
  return (
    <CollectionPage
      collection={collection}
      hero={hero}
      images={{
        "module-corner": moduleCorner,
        "one-seater": oneSeater,
        "bar-chair": barChair,
        "dining-table": diningTable,
        boxspring,
        centerpiece,
      }}
      locale={locale}
    />
  );
}
