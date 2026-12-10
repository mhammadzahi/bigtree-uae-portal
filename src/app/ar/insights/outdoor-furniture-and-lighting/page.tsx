import type { Metadata } from "next";
import { articles } from "@/config/insights";
import { pageMetadata } from "@/lib/seo";
import { ArticleLayout } from "@/components/article-layout";
import { Body, faq } from "@/app/(en)/insights/outdoor-furniture-and-lighting/body-ar";

const article = articles.find((a) => a.path === "/insights/outdoor-furniture-and-lighting/")!;

export const metadata: Metadata = pageMetadata(article, "ar");

export default function ArabicOutdoorPage() {
  return (
    <ArticleLayout article={article} faq={faq} locale="ar">
      <Body />
    </ArticleLayout>
  );
}
