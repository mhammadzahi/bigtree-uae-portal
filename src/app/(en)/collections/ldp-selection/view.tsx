import { ldpSelection } from "@/config/collections/ldp-selection";
import type { Locale } from "@/i18n/config";
import { CollectionPage } from "@/components/collection-page";
import hero from "@/assets/catalogue/collections/ldp-selection/sakura-rug-lounge.webp";
import medallion from "@/assets/catalogue/collections/ldp-selection/medallion-blue-night.webp";
import suzani from "@/assets/catalogue/collections/ldp-selection/suzani-nordic.webp";
import papercut from "@/assets/catalogue/collections/ldp-selection/papercut-rust.webp";
import sakura from "@/assets/catalogue/collections/ldp-selection/sakura-lake-blue.webp";
import streaks from "@/assets/catalogue/collections/ldp-selection/streaks-long-island-blue.webp";
import shapes from "@/assets/catalogue/collections/ldp-selection/shapes-duck-song.webp";

export const collection = ldpSelection;

/** Shown on the collections hub. */
export const cardImage = hero;

/** The LDP Selection page in either language. */
export function LdpSelectionView({ locale }: { locale: Locale }) {
  return (
    <CollectionPage
      collection={collection}
      hero={hero}
      images={{ medallion, suzani, papercut, sakura, streaks, shapes }}
      locale={locale}
    />
  );
}
