"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import {
  Lock,
  MessageSquare,
  MessageSquareQuote,
  Send,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import {
  createBlogCommentAction,
  deleteBlogCommentAction,
} from "@/lib/actions/blog";
import { formatDate } from "@/lib/utils";
import { AUTH_ROUTES } from "@/lib/routes";
import type { BlogCommentItem } from "../_data/blog-detail";
import { PublicEmptyState } from "../../../_components/public-empty-state";

type BlogCommentsProps = {
  postId: string;
  initialComments: BlogCommentItem[];
  currentUserId?: string;
  isAdminUser: boolean;
};

export function BlogComments({
  postId,
  initialComments,
  currentUserId,
  isAdminUser,
}: BlogCommentsProps) {
  const [comments, setComments] = useState<BlogCommentItem[]>(initialComments);
  const [content, setContent] = useState("");
  const [isPending, startTransition] = useTransition();

  const isAuthenticated = Boolean(currentUserId);
  const trimmed = content.trim();
  const isValidLength = trimmed.length >= 1 && trimmed.length <= 2000;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAuthenticated) {
      toast.info("Silakan masuk untuk menulis komentar.");
      return;
    }
    if (!isValidLength) {
      if (trimmed.length < 1) {
        toast.error("Komentar tidak boleh kosong.");
      } else {
        toast.error("Komentar maksimal 2000 karakter.");
      }
      return;
    }

    startTransition(async () => {
      try {
        const res = await createBlogCommentAction(postId, trimmed);
        if (res.ok && res.commentId) {
          toast.success("Komentar berhasil dipublikasikan.");
          setComments((prev) => [
            ...prev,
            {
              id: res.commentId!,
              content: trimmed,
              createdAt: new Date(),
              authorId: currentUserId!,
              authorName: "Anda",
            },
          ]);
          setContent("");
        } else {
          toast.error(res.error || "Gagal mengirim komentar.");
        }
      } catch (err: unknown) {
        toast.error(
          err instanceof Error ? err.message : "Gagal mengirim komentar."
        );
      }
    });
  };

  const handleDelete = (commentId: string) => {
    startTransition(async () => {
      try {
        const res = await deleteBlogCommentAction(commentId);
        if (res.ok) {
          toast.success("Komentar berhasil dihapus.");
          setComments((prev) => prev.filter((c) => c.id !== commentId));
        }
      } catch (err: unknown) {
        toast.error(
          err instanceof Error ? err.message : "Gagal menghapus komentar."
        );
      }
    });
  };

  return (
    <section
      aria-label="Kolom Komentar"
      className="mt-12 border-t border-[var(--home-line)] pt-8"
    >
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <MessageSquare className="size-5 text-[var(--home-blue)]" />
          <h2 className="text-xl font-bold tracking-tight text-[var(--home-ink)]">
            Komentar ({comments.length})
          </h2>
        </div>
      </div>

      {/* Form Tambah Komentar / Banner Login */}
      {isAuthenticated ? (
        <form onSubmit={handleSubmit} className="mb-10">
          <div className="overflow-hidden rounded-xl border border-[var(--home-line)] bg-white/80 shadow-xs focus-within:border-[var(--home-blue)] focus-within:ring-2 focus-within:ring-blue-500/20">
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Tulis tanggapan atau pertanyaan Anda tentang artikel ini..."
              rows={3}
              maxLength={2000}
              className="w-full resize-y border-0 bg-transparent p-4 text-base text-[var(--home-ink)] placeholder:text-[var(--home-muted)] focus:outline-hidden"
            />
            <div className="flex items-center justify-between border-t border-[var(--home-line)] bg-[var(--home-soft)] px-4 py-2.5">
              <span
                className={`text-xs ${
                  content.length > 2000
                    ? "font-semibold text-rose-500"
                    : "text-[var(--home-muted)]"
                }`}
              >
                {content.length}/2000
              </span>
              <button
                type="submit"
                disabled={!isValidLength || isPending}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--home-blue)] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[var(--home-blue-hover)] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Send className="size-3.5" />
                <span>Kirim</span>
              </button>
            </div>
          </div>
        </form>
      ) : (
        <div className="mb-10 flex flex-col items-center justify-between gap-4 rounded-xl border border-dashed border-[var(--home-line)] bg-[var(--home-soft)] p-6 text-center sm:flex-row sm:text-left">
          <div className="flex items-center gap-3">
            <div className="rounded-full bg-[var(--home-sky)] p-2 text-[var(--home-blue)]">
              <Lock className="size-4" />
            </div>
            <div>
              <p className="text-sm font-semibold text-[var(--home-ink)]">
                Masuk untuk Berdiskusi
              </p>
              <p className="text-sm text-[var(--home-muted)]">
                Tulis tanggapan dan bagikan pemikiran Anda dengan komunitas
                Aldera Tech.
              </p>
            </div>
          </div>
          <Link
            href={AUTH_ROUTES.login}
            className="inline-flex items-center rounded-lg bg-[var(--home-blue)] px-4 py-2 text-sm font-semibold text-white shadow-xs transition hover:bg-[var(--home-blue-hover)]"
          >
            Masuk Sekarang
          </Link>
        </div>
      )}

      {/* Daftar Komentar */}
      <div className="space-y-4">
        {comments.length === 0 ? (
          <PublicEmptyState
            icon={MessageSquareQuote}
            title="Belum ada komentar untuk artikel ini"
            description="Jadilah yang pertama berbagi pendapat!"
            compact
          />
        ) : (
          comments.map((comment) => {
            const canDelete =
              Boolean(currentUserId && comment.authorId === currentUserId) ||
              isAdminUser;

            return (
              <div
                key={comment.id}
                className="group relative rounded-xl border border-[var(--home-line)] bg-white/85 p-4 transition-all duration-200 hover:border-blue-300"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div className="flex size-8 items-center justify-center rounded-full bg-gradient-to-tr from-blue-600 to-indigo-500 text-xs font-bold text-white uppercase shadow-xs">
                      {comment.authorName ? comment.authorName[0] : "U"}
                    </div>
                    <div>
                      <span className="text-sm font-semibold text-[var(--home-ink)]">
                        {comment.authorName}
                      </span>
                      <span className="ml-2 text-xs text-[var(--home-muted)]">
                        {formatDate(comment.createdAt, {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </span>
                    </div>
                  </div>

                  {canDelete && (
                    <button
                      type="button"
                      disabled={isPending}
                      onClick={() => handleDelete(comment.id)}
                      aria-label="Hapus komentar"
                      className="p-1 text-[var(--home-muted)] opacity-70 transition hover:text-rose-600 hover:opacity-100"
                    >
                      <Trash2 className="size-3.5" />
                    </button>
                  )}
                </div>

                <p className="mt-2 text-sm leading-relaxed whitespace-pre-wrap text-[var(--home-ink)]">
                  {comment.content}
                </p>
              </div>
            );
          })
        )}
      </div>
    </section>
  );
}
