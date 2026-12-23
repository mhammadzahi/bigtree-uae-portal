import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { DkSelectionView, collection } from "@/app/(en)/collections/dk-selection/view";

export const metadata: Metadata = pageMetadata(collection, "ar");

export default function ArabicDkSelectionPage() {
  return <DkSelectionView locale="ar" />;
}
