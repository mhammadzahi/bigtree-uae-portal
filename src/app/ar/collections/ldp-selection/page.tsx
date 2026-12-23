import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { LdpSelectionView, collection } from "@/app/(en)/collections/ldp-selection/view";

export const metadata: Metadata = pageMetadata(collection, "ar");

export default function ArabicLdpSelectionPage() {
  return <LdpSelectionView locale="ar" />;
}
