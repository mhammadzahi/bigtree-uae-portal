import type { Metadata } from "next";
import { pages } from "@/config/pages";
import { pageMetadata } from "@/lib/seo";
import { EstimatorView } from "./view";

export const metadata: Metadata = pageMetadata(pages.estimator);

export default function EstimatorPage() {
  return <EstimatorView locale="en" />;
}
