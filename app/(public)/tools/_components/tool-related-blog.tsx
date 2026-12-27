import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { PUBLIC_ROUTES } from "@/lib/routes";
import type { RelatedBlogSummary } from "../_data/tool-blog-matching";
import styles from "./tools.module.css";

export function ToolRelatedBlog({
  posts,
}: {
  posts: readonly RelatedBlogSummary[] | null;
}) {
  if (posts === null) {
    return (
      <div className="mt-14 border-t border-[#DCE5F2] pt-10">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#DCE5F2] bg-[#F5F8FD] px-5 py-4 text-sm text-[#465872]">
          <span>
            Artikel terkait sedang tidak dapat dimuat sementara waktu.
          </span>
          <Link
            href={PUBLIC_ROUTES.blog}
            className="font-semibold text-[#245FE5] hover:underline"
          >
            Buka Blog Aldera
          </Link>
        </div>
      </div>
    );
  }

  if (posts.length === 0) return null;

  return (
    <div className="mt-14 border-t border-[#DCE5F2] pt-12">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className={styles.sectionEyebrow}>Bacaan Terkait dari Blog</p>
          <h2 className="text-2xl font-bold tracking-tight text-[#102651]">
            Panduan & wawasan untuk mendukung bisnis Anda
          </h2>
        </div>
        <Link
          href={PUBLIC_ROUTES.blog}
          className="text-sm font-semibold text-[#245FE5] hover:underline"
        >
          Lihat semua artikel
        </Link>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {posts.map((post) => (
          <Link
            key={post.id}
            href={PUBLIC_ROUTES.blogDetail(post.slug)}
            className="group flex flex-col justify-between rounded-2xl border border-[#DCE5F2] bg-[#F5F8FD] p-5 transition-colors hover:border-[#245FE5] hover:bg-white"
          >
            <div>
              <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-[#245FE5]">
                <BookOpen className="size-3.5" aria-hidden="true" />
                <span>{post.categoryName ?? "Artikel Aldera"}</span>
              </div>
              <h3 className="text-base leading-snug font-bold text-[#102651] transition-colors group-hover:text-[#245FE5]">
                {post.title}
              </h3>
              {post.excerpt && (
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#465872]">
                  {post.excerpt}
                </p>
              )}
            </div>

            <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#245FE5]">
              Baca selengkapnya
              <ArrowRight
                className="size-3.5 transition-transform group-hover:translate-x-1 motion-reduce:transform-none"
                aria-hidden="true"
              />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
