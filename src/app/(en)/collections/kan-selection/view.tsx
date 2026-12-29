import { kanSelection } from "@/config/collections/kan-selection";
import type { Locale } from "@/i18n/config";
import { CollectionPage } from "@/components/collection-page";
import hero from "@/assets/catalogue/collections/kan-selection/crane-lounge.webp";
import orchidee from "@/assets/catalogue/collections/kan-selection/orchidee-expressive.webp";
import galileo from "@/assets/catalogue/collections/kan-selection/galileo-c1v6.webp";
import monstera from "@/assets/catalogue/collections/kan-selection/monstera-c1v5.webp";
import botticelli from "@/assets/catalogue/collections/kan-selection/botticelli-med-249.webp";
import pekania from "@/assets/catalogue/collections/kan-selection/pekania-nomad.webp";
import yak from "@/assets/catalogue/collections/kan-selection/yak-tobacco.webp";

export const collection = kanSelection;

/** Shown on the collections hub. */
export const cardImage = hero;

/** The KAN Selection page in either language. */
export function KanSelectionView({ locale }: { locale: Locale }) {
  return (
    <CollectionPage
      collection={collection}
      hero={hero}
      images={{ orchidee, galileo, monstera, botticelli, pekania, yak }}
      locale={locale}
    />
  );
}
