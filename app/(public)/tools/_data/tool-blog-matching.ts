import {
  getFreeTools,
  type FreeToolDefinition,
  type ToolCategoryId,
} from "./tools-registry";

const CATEGORY_HINTS: Record<string, readonly ToolCategoryId[]> = {
  seo: ["website", "media"],
  marketing: ["marketing", "bisnis", "website"],
  bisnis: ["bisnis", "dokumen", "marketing"],
  umkm: ["bisnis", "media", "marketing"],
  web: ["website", "media", "dokumen"],
  teknologi: ["website", "dokumen"],
  desain: ["media", "website"],
  karier: ["dokumen"],
};

const DEFAULT_FALLBACK_SLUGS = [
  "kalkulator-biaya-jualan",
  "cek-seo-website",
  "generator-invoice",
] as const;

export function matchToolsForBlogPost(params: {
  title: string;
  excerpt?: string | null;
  categorySlug?: string | null;
  limit?: number;
}): FreeToolDefinition[] {
  const limit = params.limit ?? 3;
  const tools = getFreeTools();
  const haystack =
    `${params.title} ${params.excerpt ?? ""} ${params.categorySlug ?? ""}`
      .toLowerCase()
      .trim();
  const catSlug = (params.categorySlug ?? "").toLowerCase();

  const scored = tools.map((tool) => {
    let score = 0;

    for (const [hintKey, cats] of Object.entries(CATEGORY_HINTS)) {
      if (catSlug.includes(hintKey) && cats.includes(tool.category)) {
        score += 3;
      }
    }

    for (const kw of tool.keywords) {
      const tokens = kw
        .toLowerCase()
        .split(/\s+/)
        .filter((t) => t.length >= 3);
      for (const token of tokens) {
        if (haystack.includes(token)) {
          score += 2;
        }
      }
    }

    if (haystack.includes(tool.shortTitle.toLowerCase())) {
      score += 5;
    }

    return { tool, score };
  });

  const matched = scored
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((entry) => entry.tool);

  if (matched.length >= limit) {
    return matched.slice(0, limit);
  }

  const picked = new Set(matched.map((t) => t.slug));
  const combined = [...matched];
  for (const fallbackSlug of DEFAULT_FALLBACK_SLUGS) {
    if (combined.length >= limit) break;
    if (picked.has(fallbackSlug)) continue;
    const found = tools.find((t) => t.slug === fallbackSlug);
    if (found) {
      combined.push(found);
      picked.add(found.slug);
    }
  }

  return combined.slice(0, limit);
}

export type RelatedBlogSummary = {
  id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  publishedAt: Date | null;
  categoryName: string | null;
};

export function rankBlogPostsForTool(
  posts: readonly RelatedBlogSummary[],
  tool: FreeToolDefinition,
  limit = 3
): RelatedBlogSummary[] {
  if (posts.length === 0) return [];

  const tokens = Array.from(
    new Set(
      [tool.shortTitle, tool.category, ...tool.keywords]
        .join(" ")
        .toLowerCase()
        .split(/\s+/)
        .filter((t) => t.length >= 3)
    )
  );

  return [...posts]
    .map((post) => {
      const text =
        `${post.title} ${post.excerpt ?? ""} ${post.categoryName ?? ""}`.toLowerCase();
      let score = 0;
      for (const token of tokens) {
        if (text.includes(token)) score += 1;
      }
      return { post, score };
    })
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      const timeB = b.post.publishedAt?.getTime() ?? 0;
      const timeA = a.post.publishedAt?.getTime() ?? 0;
      return timeB - timeA;
    })
    .slice(0, limit)
    .map((entry) => entry.post);
}
