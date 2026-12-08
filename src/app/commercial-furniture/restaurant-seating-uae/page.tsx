import type { Metadata } from "next";
import { sectors } from "@/config/sectors";
import { pageMetadata } from "@/lib/seo";
import { SectorPage } from "@/components/sector-page";
import hero from "@/assets/catalogue/sectors/restaurant-seating-set.webp";
import diningChairs from "@/assets/catalogue/furniture/upholstered-dining-armchair.webp";
import barStools from "@/assets/catalogue/sectors/upholstered-bar-stool.webp";
import benches from "@/assets/catalogue/sectors/boucle-bench.webp";
import tables from "@/assets/catalogue/sectors/round-cafe-table.webp";
import outdoor from "@/assets/catalogue/furniture/outdoor-lounge-set.webp";
import accessories from "@/assets/catalogue/materials/brass-nesting-bowls.webp";

const sector = sectors.find((s) => s.key === "restaurant")!;

export const metadata: Metadata = pageMetadata(sector);

export default function RestaurantSeatingPage() {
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
    />
  );
}
