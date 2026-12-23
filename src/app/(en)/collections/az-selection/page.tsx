import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { AzSelectionView, collection } from "./view";

export const metadata: Metadata = pageMetadata(collection);

export default function AzSelectionPage() {
  return <AzSelectionView locale="en" />;
}
