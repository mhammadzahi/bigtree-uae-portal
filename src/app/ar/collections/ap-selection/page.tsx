import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { ApSelectionView, collection } from "@/app/(en)/collections/ap-selection/view";

export const metadata: Metadata = pageMetadata(collection, "ar");

export default function ArabicApSelectionPage() {
  return <ApSelectionView locale="ar" />;
}
