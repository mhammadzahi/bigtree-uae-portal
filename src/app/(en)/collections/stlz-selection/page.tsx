import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { StlzSelectionView, collection } from "./view";

export const metadata: Metadata = pageMetadata(collection);

export default function StlzSelectionPage() {
  return <StlzSelectionView locale="en" />;
}
