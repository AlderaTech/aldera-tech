import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PUBLIC_ROUTES } from "@/lib/routes";
import { ToolPageShell } from "../_components/tool-page-shell";
import { getRelatedBlogPostsForTool } from "../_data/related-blog-posts";
import { getFreeToolBySlug } from "../_data/tools-registry";
import { WaQrGeneratorView } from "./_components/wa-qr-generator-view";

const SLUG = "generator-link-wa-qr";
const tool = getFreeToolBySlug(SLUG);

export const metadata: Metadata = {
  title: tool?.title ?? "Generator Link WhatsApp & QR Code Bisnis",
  description: tool?.seoDescription ?? "",
  keywords: tool?.keywords,
  alternates: { canonical: PUBLIC_ROUTES.toolDetail(SLUG) },
};

export default async function WaQrGeneratorPage() {
  if (!tool) notFound();
  const relatedPosts = await getRelatedBlogPostsForTool(tool);

  return (
    <ToolPageShell tool={tool} relatedPosts={relatedPosts}>
      <WaQrGeneratorView />
    </ToolPageShell>
  );
}
