import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import {
  OfficeFurnitureView,
  sector,
} from "@/app/(en)/commercial-furniture/office-furniture-uae/view";

export const metadata: Metadata = pageMetadata(sector, "ar");

export default function ArabicOfficeFurniturePage() {
  return <OfficeFurnitureView locale="ar" />;
}
