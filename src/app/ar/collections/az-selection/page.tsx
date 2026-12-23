import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { AzSelectionView, collection } from "@/app/(en)/collections/az-selection/view";

export const metadata: Metadata = pageMetadata(collection, "ar");

export default function ArabicAzSelectionPage() {
  return <AzSelectionView locale="ar" />;
}
