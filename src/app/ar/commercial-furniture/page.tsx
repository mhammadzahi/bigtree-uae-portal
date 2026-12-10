import type { Metadata } from "next";
import { pages } from "@/config/pages";
import { pageMetadata } from "@/lib/seo";
import { CommercialFurnitureView } from "@/app/(en)/commercial-furniture/view";

export const metadata: Metadata = pageMetadata(pages.commercialFurniture, "ar");

export default function ArabicCommercialFurniturePage() {
  return <CommercialFurnitureView locale="ar" />;
}
