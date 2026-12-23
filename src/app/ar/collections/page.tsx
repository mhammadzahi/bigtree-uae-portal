import type { Metadata } from "next";
import { pages } from "@/config/pages";
import { pageMetadata } from "@/lib/seo";
import { CollectionsView } from "@/app/(en)/collections/view";

export const metadata: Metadata = pageMetadata(pages.collections, "ar");

export default function ArabicCollectionsPage() {
  return <CollectionsView locale="ar" />;
}
