import { safeDb } from "@/lib/safe-db";
import type { FreeToolDefinition } from "./tools-registry";
import {
  rankBlogPostsForTool,
  type RelatedBlogSummary,
} from "./tool-blog-matching";

export async function getRelatedBlogPostsForTool(
  tool: FreeToolDefinition,
  limit = 3
): Promise<RelatedBlogSummary[] | null> {
  if (process.env.NODE_ENV === "test" && !process.env.DATABASE_URL) {
    return [];
  }

  const publishedPosts = await safeDb<RelatedBlogSummary[] | null>(
    async () => {
      const { prisma } = await import("@/lib/prisma");
      const rows = await prisma.blogPost.findMany({
        where: { published: true },
        orderBy: [{ isPinned: "desc" }, { publishedAt: "desc" }],
        take: 18,
        select: {
          id: true,
          slug: true,
          title: true,
          excerpt: true,
          publishedAt: true,
          category: { select: { name: true } },
        },
      });

      return rows.map((row) => ({
        id: row.id,
        slug: row.slug,
        title: row.title,
        excerpt: row.excerpt,
        publishedAt: row.publishedAt,
        categoryName: row.category?.name ?? null,
      }));
    },
    null,
    { errorFallback: true }
  );

  if (!publishedPosts) return null;
  return rankBlogPostsForTool(publishedPosts, tool, limit);
}
