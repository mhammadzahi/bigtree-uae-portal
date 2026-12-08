import type { Metadata } from "next";
import { sectors } from "@/config/sectors";
import { pageMetadata } from "@/lib/seo";
import { SectorPage } from "@/components/sector-page";
import hero from "@/assets/catalogue/sectors/desk-concrete-wall.webp";
import desks from "@/assets/catalogue/furniture/trestle-desk.webp";
import sofas from "@/assets/catalogue/furniture/curved-chaise-sofa.webp";
import loungeChairs from "@/assets/catalogue/sectors/swivel-lounge-chair.webp";
import tables from "@/assets/catalogue/furniture/stone-pedestal-side-table.webp";
import storage from "@/assets/catalogue/furniture/sideboard.webp";
import games from "@/assets/catalogue/furniture/air-hockey-table.webp";

const sector = sectors.find((s) => s.key === "office")!;

export const metadata: Metadata = pageMetadata(sector);

export default function OfficeFurniturePage() {
  return (
    <SectorPage
      sector={sector}
      hero={hero}
      images={{ desks, sofas, "lounge-chairs": loungeChairs, tables, storage, games }}
    />
  );
}
