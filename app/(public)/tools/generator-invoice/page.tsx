import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PUBLIC_ROUTES } from "@/lib/routes";
import { ToolPageShell } from "../_components/tool-page-shell";
import { getRelatedBlogPostsForTool } from "../_data/related-blog-posts";
import { getFreeToolBySlug } from "../_data/tools-registry";
import { InvoiceGeneratorView } from "./_components/invoice-generator-view";

const SLUG = "generator-invoice";
const tool = getFreeToolBySlug(SLUG);

export const metadata: Metadata = {
  title: tool?.title ?? "Generator Invoice PDF Gratis",
  description: tool?.seoDescription ?? "",
  keywords: tool?.keywords,
  alternates: { canonical: PUBLIC_ROUTES.toolDetail(SLUG) },
};

function getInitialDates(): { issueDate: string; dueDate: string } {
  const now = new Date();
  const due = new Date(now.getTime() + 14 * 24 * 60 * 60 * 1000);
  return {
    issueDate: now.toISOString().slice(0, 10),
    dueDate: due.toISOString().slice(0, 10),
  };
}

export default async function InvoiceGeneratorPage() {
  if (!tool) notFound();
  const { issueDate, dueDate } = getInitialDates();
  const relatedPosts = await getRelatedBlogPostsForTool(tool);

  return (
    <ToolPageShell tool={tool} relatedPosts={relatedPosts}>
      <InvoiceGeneratorView
        defaultIssueDate={issueDate}
        defaultDueDate={dueDate}
      />
    </ToolPageShell>
  );
}
