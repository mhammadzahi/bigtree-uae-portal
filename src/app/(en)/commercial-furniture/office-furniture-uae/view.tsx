import { sectors } from "@/config/sectors";
import type { Locale } from "@/i18n/config";
import { SectorPage } from "@/components/sector-page";
import hero from "@/assets/catalogue/sectors/desk-concrete-wall.webp";
import desks from "@/assets/catalogue/furniture/trestle-desk.webp";
import sofas from "@/assets/catalogue/furniture/curved-chaise-sofa.webp";
import loungeChairs from "@/assets/catalogue/sectors/swivel-lounge-chair.webp";
import tables from "@/assets/catalogue/furniture/stone-pedestal-side-table.webp";
import storage from "@/assets/catalogue/furniture/sideboard.webp";
import games from "@/assets/catalogue/furniture/air-hockey-table.webp";

export const sector = sectors.find((s) => s.key === "office")!;

/** The office furniture page in either language. */
export function OfficeFurnitureView({ locale }: { locale: Locale }) {
  return (
    <SectorPage
      sector={sector}
      hero={hero}
      images={{ desks, sofas, "lounge-chairs": loungeChairs, tables, storage, games }}
      locale={locale}
    />
  );
}
