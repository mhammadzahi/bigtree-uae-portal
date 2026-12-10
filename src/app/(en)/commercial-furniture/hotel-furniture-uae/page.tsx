import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { HotelFurnitureView, sector } from "./view";

export const metadata: Metadata = pageMetadata(sector);

export default function HotelFurniturePage() {
  return <HotelFurnitureView locale="en" />;
}
