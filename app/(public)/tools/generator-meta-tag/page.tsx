import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PUBLIC_ROUTES } from "@/lib/routes";
import { ToolPageShell } from "../_components/tool-page-shell";
import { getRelatedBlogPostsForTool } from "../_data/related-blog-posts";
import { getFreeToolBySlug } from "../_data/tools-registry";
import { MetaTagGeneratorView } from "./_components/meta-tag-generator-view";

const SLUG = "generator-meta-tag";
const tool = getFreeToolBySlug(SLUG);

export const metadata: Metadata = {
  title: tool?.title ?? "Generator Meta Tag & OpenGraph",
  description: tool?.seoDescription ?? "",
  keywords: tool?.keywords,
  alternates: { canonical: PUBLIC_ROUTES.toolDetail(SLUG) },
};

export default async function MetaTagGeneratorPage() {
  if (!tool) notFound();
  const relatedPosts = await getRelatedBlogPostsForTool(tool);

  return (
    <ToolPageShell tool={tool} relatedPosts={relatedPosts}>
      <MetaTagGeneratorView />
    </ToolPageShell>
  );
}
