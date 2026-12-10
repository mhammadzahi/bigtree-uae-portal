import type { Metadata } from "next";
import { pages } from "@/config/pages";
import { pageMetadata } from "@/lib/seo";
import { MaterialsView } from "./view";

export const metadata: Metadata = pageMetadata(pages.materials);

export default function MaterialsPage() {
  return <MaterialsView locale="en" />;
}
