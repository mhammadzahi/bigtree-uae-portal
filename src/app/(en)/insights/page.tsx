import type { Metadata } from "next";
import { pages } from "@/config/pages";
import { pageMetadata } from "@/lib/seo";
import { InsightsView } from "./view";

export const metadata: Metadata = pageMetadata(pages.insights);

export default function InsightsPage() {
  return <InsightsView locale="en" />;
}
