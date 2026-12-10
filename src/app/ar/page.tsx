import type { Metadata } from "next";
import { pages } from "@/config/pages";
import { pageMetadata } from "@/lib/seo";
import { HomeView } from "@/app/(en)/home-view";

export const metadata: Metadata = pageMetadata(pages.home, "ar");

export default function ArabicHomePage() {
  return <HomeView locale="ar" />;
}
