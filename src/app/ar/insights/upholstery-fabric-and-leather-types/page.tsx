import type { Metadata } from "next";
import { articles } from "@/config/insights";
import { pageMetadata } from "@/lib/seo";
import { ArticleLayout } from "@/components/article-layout";
import { Body, faq } from "@/app/(en)/insights/upholstery-fabric-and-leather-types/body-ar";

const article = articles.find((a) => a.path === "/insights/upholstery-fabric-and-leather-types/")!;

export const metadata: Metadata = pageMetadata(article, "ar");

export default function ArabicFabricLeatherTypesPage() {
  return (
    <ArticleLayout article={article} faq={faq} locale="ar">
      <Body />
    </ArticleLayout>
  );
}
