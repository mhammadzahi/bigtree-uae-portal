import { sectors } from "@/config/sectors";
import type { Locale } from "@/i18n/config";
import { SectorPage } from "@/components/sector-page";
import hero from "@/assets/catalogue/materials/blue-upholstered-sofa-interior.webp";
import beds from "@/assets/catalogue/furniture/boxspring-bed.webp";
import sofas from "@/assets/catalogue/furniture/curved-chaise-sofa.webp";
import loungeChairs from "@/assets/catalogue/sectors/accent-lounge-chair.webp";
import tables from "@/assets/catalogue/furniture/stone-pedestal-side-table.webp";
import drapery from "@/assets/catalogue/materials/striped-sheer-drapery.webp";
import bathroom from "@/assets/catalogue/furniture/freestanding-washbasin.webp";

export const sector = sectors.find((s) => s.key === "hotel")!;

/** The hotel furniture page in either language. */
export function HotelFurnitureView({ locale }: { locale: Locale }) {
  return (
    <SectorPage
      sector={sector}
      hero={hero}
      images={{ beds, sofas, "lounge-chairs": loungeChairs, tables, drapery, bathroom }}
      locale={locale}
    />
  );
}
