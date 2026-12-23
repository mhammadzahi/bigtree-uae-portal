import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { LdpSelectionView, collection } from "./view";

export const metadata: Metadata = pageMetadata(collection);

export default function LdpSelectionPage() {
  return <LdpSelectionView locale="en" />;
}
