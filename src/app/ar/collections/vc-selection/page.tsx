import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { VcSelectionView, collection } from "@/app/(en)/collections/vc-selection/view";

export const metadata: Metadata = pageMetadata(collection, "ar");

export default function ArabicVcSelectionPage() {
  return <VcSelectionView locale="ar" />;
}
