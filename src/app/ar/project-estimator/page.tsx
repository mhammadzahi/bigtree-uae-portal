import type { Metadata } from "next";
import { pages } from "@/config/pages";
import { pageMetadata } from "@/lib/seo";
import { EstimatorView } from "@/app/(en)/project-estimator/view";

export const metadata: Metadata = pageMetadata(pages.estimator, "ar");

export default function ArabicEstimatorPage() {
  return <EstimatorView locale="ar" />;
}
