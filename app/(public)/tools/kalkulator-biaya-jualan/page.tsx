import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PUBLIC_ROUTES } from "@/lib/routes";
import { ToolPageShell } from "../_components/tool-page-shell";
import { getRelatedBlogPostsForTool } from "../_data/related-blog-posts";
import { getFreeToolBySlug } from "../_data/tools-registry";
import { SellingCalculatorView } from "./_components/selling-calculator-view";

const SLUG = "kalkulator-biaya-jualan";
const tool = getFreeToolBySlug(SLUG);

export const metadata: Metadata = {
  title: tool?.title ?? "Kalkulator Biaya Jualan",
  description: tool?.seoDescription ?? "",
  keywords: tool?.keywords,
  alternates: { canonical: PUBLIC_ROUTES.toolDetail(SLUG) },
};

export default async function SellingCalculatorPage() {
  if (!tool) notFound();
  const relatedPosts = await getRelatedBlogPostsForTool(tool);

  return (
    <ToolPageShell tool={tool} relatedPosts={relatedPosts}>
      <SellingCalculatorView />
    </ToolPageShell>
  );
}
