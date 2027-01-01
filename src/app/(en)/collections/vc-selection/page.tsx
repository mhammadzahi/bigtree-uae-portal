import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { VcSelectionView, collection } from "./view";

export const metadata: Metadata = pageMetadata(collection);

export default function VcSelectionPage() {
  return <VcSelectionView locale="en" />;
}
