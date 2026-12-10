import type { Metadata } from "next";
import { pages } from "@/config/pages";
import { pageMetadata } from "@/lib/seo";
import { HomeView } from "./home-view";

export const metadata: Metadata = pageMetadata(pages.home);

export default function HomePage() {
  return <HomeView locale="en" />;
}
