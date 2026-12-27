import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PUBLIC_ROUTES } from "@/lib/routes";
import { ToolPageShell } from "../_components/tool-page-shell";
import { getRelatedBlogPostsForTool } from "../_data/related-blog-posts";
import { getFreeToolBySlug } from "../_data/tools-registry";
import { LegalGeneratorView } from "./_components/legal-generator-view";

const SLUG = "generator-privacy-policy";
const tool = getFreeToolBySlug(SLUG);

export const metadata: Metadata = {
  title: tool?.title ?? "Generator Privacy Policy & Terms of Service Indonesia",
  description: tool?.seoDescription ?? "",
  keywords: tool?.keywords,
  alternates: { canonical: PUBLIC_ROUTES.toolDetail(SLUG) },
};

export default async function LegalGeneratorPage() {
  if (!tool) notFound();
  const effectiveDate = new Date().toISOString().slice(0, 10);
  const relatedPosts = await getRelatedBlogPostsForTool(tool);

  return (
    <ToolPageShell tool={tool} relatedPosts={relatedPosts}>
      <LegalGeneratorView defaultEffectiveDate={effectiveDate} />
    </ToolPageShell>
  );
}
