import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { KanSelectionView, collection } from "@/app/(en)/collections/kan-selection/view";

export const metadata: Metadata = pageMetadata(collection, "ar");

export default function ArabicKanSelectionPage() {
  return <KanSelectionView locale="ar" />;
}
