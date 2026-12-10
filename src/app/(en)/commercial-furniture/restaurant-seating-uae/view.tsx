import { sectors } from "@/config/sectors";
import type { Locale } from "@/i18n/config";
import { SectorPage } from "@/components/sector-page";
import hero from "@/assets/catalogue/sectors/restaurant-seating-set.webp";
import diningChairs from "@/assets/catalogue/furniture/upholstered-dining-armchair.webp";
import barStools from "@/assets/catalogue/sectors/upholstered-bar-stool.webp";
import benches from "@/assets/catalogue/sectors/boucle-bench.webp";
import tables from "@/assets/catalogue/sectors/round-cafe-table.webp";
import outdoor from "@/assets/catalogue/furniture/outdoor-lounge-set.webp";
import accessories from "@/assets/catalogue/materials/brass-nesting-bowls.webp";

export const sector = sectors.find((s) => s.key === "restaurant")!;

/** The restaurant furniture page in either language. */
export function RestaurantSeatingView({ locale }: { locale: Locale }) {
  return (
    <SectorPage
      sector={sector}
      hero={hero}
      images={{
        "dining-chairs": diningChairs,
        "bar-stools": barStools,
        benches,
        tables,
        outdoor,
        accessories,
      }}
      locale={locale}
    />
  );
}
