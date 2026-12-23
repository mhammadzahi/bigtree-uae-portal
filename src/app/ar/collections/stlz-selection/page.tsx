import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { StlzSelectionView, collection } from "@/app/(en)/collections/stlz-selection/view";

export const metadata: Metadata = pageMetadata(collection, "ar");

export default function ArabicStlzSelectionPage() {
  return <StlzSelectionView locale="ar" />;
}
