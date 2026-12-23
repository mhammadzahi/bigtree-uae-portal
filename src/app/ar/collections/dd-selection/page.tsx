import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { DdSelectionView, collection } from "@/app/(en)/collections/dd-selection/view";

export const metadata: Metadata = pageMetadata(collection, "ar");

export default function ArabicDdSelectionPage() {
  return <DdSelectionView locale="ar" />;
}
