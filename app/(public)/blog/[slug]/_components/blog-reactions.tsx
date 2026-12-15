"use client";

import { useState, useTransition } from "react";
import { ThumbsUp, ThumbsDown } from "lucide-react";
import { toast } from "sonner";
import { toggleBlogReactionAction } from "@/lib/actions/blog";
import { cn } from "@/lib/utils";

type BlogReactionsProps = {
  postId: string;
  initialLikes: number;
  initialDislikes: number;
  initialUserReaction: "LIKE" | "DISLIKE" | null;
  isAuthenticated: boolean;
};

export function BlogReactions({
  postId,
  initialLikes,
  initialDislikes,
  initialUserReaction,
  isAuthenticated,
}: BlogReactionsProps) {
  const [likes, setLikes] = useState(initialLikes);
  const [dislikes, setDislikes] = useState(initialDislikes);
  const [userReaction, setUserReaction] = useState<"LIKE" | "DISLIKE" | null>(
    initialUserReaction
  );
  const [isPending, startTransition] = useTransition();

  const handleToggle = (type: "LIKE" | "DISLIKE") => {
    if (!isAuthenticated) {
      toast.info("Silakan masuk ke akun Anda untuk memberikan reaksi.");
      return;
    }

    const prevReaction = userReaction;
    const prevLikes = likes;
    const prevDislikes = dislikes;

    // Optimistic calculation
    if (type === "LIKE") {
      if (prevReaction === "LIKE") {
        setUserReaction(null);
        setLikes((l) => Math.max(0, l - 1));
      } else if (prevReaction === "DISLIKE") {
        setUserReaction("LIKE");
        setDislikes((d) => Math.max(0, d - 1));
        setLikes((l) => l + 1);
      } else {
        setUserReaction("LIKE");
        setLikes((l) => l + 1);
      }
    } else {
      if (prevReaction === "DISLIKE") {
        setUserReaction(null);
        setDislikes((d) => Math.max(0, d - 1));
      } else if (prevReaction === "LIKE") {
        setUserReaction("DISLIKE");
        setLikes((l) => Math.max(0, l - 1));
        setDislikes((d) => d + 1);
      } else {
        setUserReaction("DISLIKE");
        setDislikes((d) => d + 1);
      }
    }

    startTransition(async () => {
      try {
        const res = await toggleBlogReactionAction(postId, type);
        if (res.action === "removed") {
          toast.success("Reaksi dihapus");
        } else {
          toast.success(
            type === "LIKE" ? "Menyukai artikel ini" : "Memberi tanggapan"
          );
        }
      } catch (err: unknown) {
        // Revert on error
        setUserReaction(prevReaction);
        setLikes(prevLikes);
        setDislikes(prevDislikes);
        toast.error(
          err instanceof Error ? err.message : "Gagal mengubah reaksi"
        );
      }
    });
  };

  return (
    <section
      aria-label="Reaksi Pembaca"
      className="my-8 rounded-2xl border border-[var(--home-line)] bg-white/75 p-5 shadow-xs backdrop-blur-md"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-base font-bold tracking-tight text-[var(--home-ink)]">
            Apakah artikel ini bermanfaat?
          </h3>
          <p className="text-sm text-[var(--home-muted)]">
            Berikan reaksi Anda untuk membantu kami menyajikan konten yang lebih
            baik.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            disabled={isPending}
            onClick={() => handleToggle("LIKE")}
            aria-label={`Suka artikel (${likes})`}
            className={cn(
              "inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-all duration-200",
              userReaction === "LIKE"
                ? "border-blue-600 bg-blue-50 text-blue-700 shadow-xs"
                : "border-zinc-200 bg-white text-zinc-700 hover:border-blue-400 hover:bg-zinc-50"
            )}
          >
            <ThumbsUp
              className={cn(
                "size-4 transition-transform duration-200",
                userReaction === "LIKE" && "scale-110 fill-blue-600"
              )}
            />
            <span>Suka</span>
            <span
              className={cn(
                "rounded-full px-1.5 py-0.5 text-xs font-bold",
                userReaction === "LIKE"
                  ? "bg-blue-200 text-blue-900"
                  : "bg-zinc-100 text-zinc-600"
              )}
            >
              {likes}
            </span>
          </button>

          <button
            type="button"
            disabled={isPending}
            onClick={() => handleToggle("DISLIKE")}
            aria-label={`Tidak suka artikel (${dislikes})`}
            className={cn(
              "inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-all duration-200",
              userReaction === "DISLIKE"
                ? "border-rose-500 bg-rose-50 text-rose-700 shadow-xs"
                : "border-zinc-200 bg-white text-zinc-700 hover:border-rose-300 hover:bg-zinc-50"
            )}
          >
            <ThumbsDown
              className={cn(
                "size-4 transition-transform duration-200",
                userReaction === "DISLIKE" && "scale-110 fill-rose-500"
              )}
            />
            <span>Kurang Bermanfaat</span>
            <span
              className={cn(
                "rounded-full px-1.5 py-0.5 text-xs font-bold",
                userReaction === "DISLIKE"
                  ? "bg-rose-200 text-rose-900"
                  : "bg-zinc-100 text-zinc-600"
              )}
            >
              {dislikes}
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
