import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { OfficeFurnitureView, sector } from "./view";

export const metadata: Metadata = pageMetadata(sector);

export default function OfficeFurniturePage() {
  return <OfficeFurnitureView locale="en" />;
}
