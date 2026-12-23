import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { DkSelectionView, collection } from "./view";

export const metadata: Metadata = pageMetadata(collection);

export default function DkSelectionPage() {
  return <DkSelectionView locale="en" />;
}
