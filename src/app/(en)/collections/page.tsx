import type { Metadata } from "next";
import { pages } from "@/config/pages";
import { pageMetadata } from "@/lib/seo";
import { CollectionsView } from "./view";

export const metadata: Metadata = pageMetadata(pages.collections);

export default function CollectionsPage() {
  return <CollectionsView locale="en" />;
}
