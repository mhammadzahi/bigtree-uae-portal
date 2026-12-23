import { apSelection } from "@/config/collections/ap-selection";
import type { Locale } from "@/i18n/config";
import { CollectionPage } from "@/components/collection-page";
import hero from "@/assets/catalogue/collections/ap-selection/corian-bathroom-interior.webp";
import icube from "@/assets/catalogue/collections/ap-selection/icube-freestanding-washbasin.webp";
import magnum from "@/assets/catalogue/collections/ap-selection/magnum-countertop-bowl.webp";
import prisma from "@/assets/catalogue/collections/ap-selection/prisma-wall-hung-top.webp";
import minioide from "@/assets/catalogue/collections/ap-selection/minioide-freestanding-bathtub.webp";
import sliceStep from "@/assets/catalogue/collections/ap-selection/slice-step-shower-tray.webp";
import ring from "@/assets/catalogue/collections/ap-selection/ring-mirror.webp";

export const collection = apSelection;

/** Shown on the collections hub. */
export const cardImage = hero;

/** The AP Selection page in either language. */
export function ApSelectionView({ locale }: { locale: Locale }) {
  return (
    <CollectionPage
      collection={collection}
      hero={hero}
      images={{ icube, magnum, prisma, minioide, "slice-step": sliceStep, ring }}
      locale={locale}
    />
  );
}
