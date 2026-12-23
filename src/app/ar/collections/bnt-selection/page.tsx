import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { BntSelectionView, collection } from "@/app/(en)/collections/bnt-selection/view";

export const metadata: Metadata = pageMetadata(collection, "ar");

export default function ArabicBntSelectionPage() {
  return <BntSelectionView locale="ar" />;
}
