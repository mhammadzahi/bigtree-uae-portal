import type { Metadata } from "next";
import { pages } from "@/config/pages";
import { pageMetadata } from "@/lib/seo";
import { InsightsView } from "@/app/(en)/insights/view";

export const metadata: Metadata = pageMetadata(pages.insights, "ar");

export default function ArabicInsightsPage() {
  return <InsightsView locale="ar" />;
}
