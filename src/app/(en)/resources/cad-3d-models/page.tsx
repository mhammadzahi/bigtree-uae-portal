import type { Metadata } from "next";
import { pages } from "@/config/pages";
import { pageMetadata } from "@/lib/seo";
import { CadView } from "./view";

export const metadata: Metadata = pageMetadata(pages.cad);

export default function CadPage() {
  return <CadView locale="en" />;
}
