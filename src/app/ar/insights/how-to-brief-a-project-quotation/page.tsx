import type { Metadata } from "next";
import { articles } from "@/config/insights";
import { pageMetadata } from "@/lib/seo";
import { ArticleLayout } from "@/components/article-layout";
import { Body, faq } from "@/app/(en)/insights/how-to-brief-a-project-quotation/body-ar";

const article = articles.find((a) => a.path === "/insights/how-to-brief-a-project-quotation/")!;

export const metadata: Metadata = pageMetadata(article, "ar");

export default function ArabicHowToBriefPage() {
  return (
    <ArticleLayout article={article} faq={faq} locale="ar">
      <Body />
    </ArticleLayout>
  );
}
