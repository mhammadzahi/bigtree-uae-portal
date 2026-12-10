import type { Metadata } from "next";
import { pages } from "@/config/pages";
import { pageMetadata } from "@/lib/seo";
import { CommercialFurnitureView } from "./view";

export const metadata: Metadata = pageMetadata(pages.commercialFurniture);

export default function CommercialFurniturePage() {
  return <CommercialFurnitureView locale="en" />;
}
