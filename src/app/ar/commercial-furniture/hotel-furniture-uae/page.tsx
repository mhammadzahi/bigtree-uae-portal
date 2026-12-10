import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import {
  HotelFurnitureView,
  sector,
} from "@/app/(en)/commercial-furniture/hotel-furniture-uae/view";

export const metadata: Metadata = pageMetadata(sector, "ar");

export default function ArabicHotelFurniturePage() {
  return <HotelFurnitureView locale="ar" />;
}
