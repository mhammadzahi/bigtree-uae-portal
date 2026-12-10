import type { Metadata } from "next";
import { articles } from "@/config/insights";
import { pageMetadata } from "@/lib/seo";
import { ArticleLayout } from "@/components/article-layout";
import { Body, faq } from "./body-en";

const article = articles.find((a) => a.path === "/insights/upholstery-fabric-and-leather-types/")!;

export const metadata: Metadata = pageMetadata(article);

export default function FabricLeatherTypesPage() {
  return (
    <ArticleLayout article={article} faq={faq}>
      <Body />
    </ArticleLayout>
  );
}
