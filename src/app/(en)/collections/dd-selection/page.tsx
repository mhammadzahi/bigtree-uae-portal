import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { DdSelectionView, collection } from "./view";

export const metadata: Metadata = pageMetadata(collection);

export default function DdSelectionPage() {
  return <DdSelectionView locale="en" />;
}
