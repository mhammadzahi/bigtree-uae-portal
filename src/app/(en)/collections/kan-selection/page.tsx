import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { KanSelectionView, collection } from "./view";

export const metadata: Metadata = pageMetadata(collection);

export default function KanSelectionPage() {
  return <KanSelectionView locale="en" />;
}
