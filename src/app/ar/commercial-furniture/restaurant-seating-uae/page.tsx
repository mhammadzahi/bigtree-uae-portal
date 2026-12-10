import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import {
  RestaurantSeatingView,
  sector,
} from "@/app/(en)/commercial-furniture/restaurant-seating-uae/view";

export const metadata: Metadata = pageMetadata(sector, "ar");

export default function ArabicRestaurantSeatingPage() {
  return <RestaurantSeatingView locale="ar" />;
}
