import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { ApSelectionView, collection } from "./view";

export const metadata: Metadata = pageMetadata(collection);

export default function ApSelectionPage() {
  return <ApSelectionView locale="en" />;
}
