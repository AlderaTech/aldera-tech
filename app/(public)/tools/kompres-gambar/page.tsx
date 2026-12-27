import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PUBLIC_ROUTES } from "@/lib/routes";
import { ToolPageShell } from "../_components/tool-page-shell";
import { getRelatedBlogPostsForTool } from "../_data/related-blog-posts";
import { getFreeToolBySlug } from "../_data/tools-registry";
import { ImageCompressorView } from "./_components/image-compressor-view";

const SLUG = "kompres-gambar";
const tool = getFreeToolBySlug(SLUG);

export const metadata: Metadata = {
  title: tool?.title ?? "Kompres & Konversi Gambar Massal",
  description: tool?.seoDescription ?? "",
  keywords: tool?.keywords,
  alternates: { canonical: PUBLIC_ROUTES.toolDetail(SLUG) },
};

export default async function ImageCompressorPage() {
  if (!tool) notFound();
  const relatedPosts = await getRelatedBlogPostsForTool(tool);

  return (
    <ToolPageShell tool={tool} relatedPosts={relatedPosts}>
      <ImageCompressorView />
    </ToolPageShell>
  );
}
