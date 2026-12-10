import type { Metadata } from "next";
import { pages } from "@/config/pages";
import { pageMetadata } from "@/lib/seo";
import { CadView } from "@/app/(en)/resources/cad-3d-models/view";

export const metadata: Metadata = pageMetadata(pages.cad, "ar");

export default function ArabicCadPage() {
  return <CadView locale="ar" />;
}
