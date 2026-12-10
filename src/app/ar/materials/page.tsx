import type { Metadata } from "next";
import { pages } from "@/config/pages";
import { pageMetadata } from "@/lib/seo";
import { MaterialsView } from "@/app/(en)/materials/view";

export const metadata: Metadata = pageMetadata(pages.materials, "ar");

export default function ArabicMaterialsPage() {
  return <MaterialsView locale="ar" />;
}
