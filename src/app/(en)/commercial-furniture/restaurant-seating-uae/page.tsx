import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { RestaurantSeatingView, sector } from "./view";

export const metadata: Metadata = pageMetadata(sector);

export default function RestaurantSeatingPage() {
  return <RestaurantSeatingView locale="en" />;
}
