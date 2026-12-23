import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { BntSelectionView, collection } from "./view";

export const metadata: Metadata = pageMetadata(collection);

export default function BntSelectionPage() {
  return <BntSelectionView locale="en" />;
}
