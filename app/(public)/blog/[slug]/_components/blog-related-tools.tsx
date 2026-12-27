import Link from "next/link";
import { ArrowRight, Wrench } from "lucide-react";
import { PUBLIC_ROUTES } from "@/lib/routes";
import { ToolIcon } from "@/app/(public)/tools/_components/tool-icon";
import { matchToolsForBlogPost } from "@/app/(public)/tools/_data/tool-blog-matching";

export function BlogRelatedTools({
  title,
  excerpt,
  categorySlug,
}: {
  title: string;
  excerpt?: string | null;
  categorySlug?: string | null;
}) {
  const recommendedTools = matchToolsForBlogPost({
    title,
    excerpt,
    categorySlug,
    limit: 3,
  });

  if (recommendedTools.length === 0) return null;

  return (
    <section
      aria-labelledby="blog-related-tools-heading"
      className="my-10 rounded-2xl border border-[#DCE5F2] bg-[#F5F8FD] p-6"
    >
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-bold tracking-widest text-[#245FE5] uppercase">
            <Wrench className="size-3.5" aria-hidden="true" />
            Tools Gratis Aldera
          </p>
          <h2
            id="blog-related-tools-heading"
            className="mt-1 text-xl font-bold tracking-tight text-[#102651]"
          >
            Coba alat praktis terkait artikel ini
          </h2>
        </div>
        <Link
          href={PUBLIC_ROUTES.tools}
          className="text-xs font-bold text-[#245FE5] hover:underline"
        >
          Semua 11 Tools Gratis
        </Link>
      </div>

      <div className="grid gap-3.5 sm:grid-cols-3">
        {recommendedTools.map((tool) => (
          <Link
            key={tool.slug}
            href={PUBLIC_ROUTES.toolDetail(tool.slug)}
            className="group flex flex-col justify-between rounded-xl border border-[#DCE5F2] bg-white p-4 transition-colors hover:border-[#245FE5]"
          >
            <div>
              <div className="mb-3 flex size-9 items-center justify-center rounded-xl bg-[#E6F0FC] text-[#245FE5] transition-colors group-hover:bg-[#245FE5] group-hover:text-white">
                <ToolIcon name={tool.iconName} className="size-4" />
              </div>
              <h3 className="text-sm font-bold text-[#102651] group-hover:text-[#245FE5]">
                {tool.shortTitle}
              </h3>
              <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#465872]">
                {tool.tagline}
              </p>
            </div>

            <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#245FE5]">
              Buka Tool
              <ArrowRight
                className="size-3.5 transition-transform group-hover:translate-x-0.5 motion-reduce:transform-none"
                aria-hidden="true"
              />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
