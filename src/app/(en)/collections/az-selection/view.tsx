import { azSelection } from "@/config/collections/az-selection";
import type { Locale } from "@/i18n/config";
import { CollectionPage } from "@/components/collection-page";
import hero from "@/assets/catalogue/collections/az-selection/fitting-room-curtains.webp";
import twinface from "@/assets/catalogue/collections/az-selection/fr-twinface-blackout-917.webp";
import sateen from "@/assets/catalogue/collections/az-selection/fr-sateen-dimout-961.webp";
import notte from "@/assets/catalogue/collections/az-selection/fr-notte-2100-dimout-070.webp";
import night from "@/assets/catalogue/collections/az-selection/fr-night-1000-blackout-082.webp";
import canvas from "@/assets/catalogue/collections/az-selection/fr-canvas-voile-020.webp";
import acrylic from "@/assets/catalogue/collections/az-selection/solution-dyed-acrylic-800-040.webp";

export const collection = azSelection;

/** Shown on the collections hub. */
export const cardImage = hero;

/** The AZ Selection page in either language. */
export function AzSelectionView({ locale }: { locale: Locale }) {
  return (
    <CollectionPage
      collection={collection}
      hero={hero}
      images={{
        "fr-twinface-blackout-917": twinface,
        "fr-sateen-dimout-961": sateen,
        "fr-notte-2100-dimout-070": notte,
        "fr-night-1000-blackout-082": night,
        "fr-canvas-voile-020": canvas,
        "solution-dyed-acrylic-800-040": acrylic,
      }}
      locale={locale}
    />
  );
}
