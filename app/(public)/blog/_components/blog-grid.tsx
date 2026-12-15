import { StaggerContainer, StaggerItem } from "@/components/shared/motion";
import { PUBLIC_ROUTES } from "@/lib/routes";
import type { BlogListItem } from "../_data/blog-list";
import { PublicEmptyState } from "../../_components/public-empty-state";
import { BlogCard } from "./blog-card";
import styles from "./blog.module.css";

export function BlogGrid({
  posts,
  query,
  category,
}: {
  posts: BlogListItem[];
  query?: string;
  category?: string;
}) {
  if (posts.length === 0) {
    return (
      <PublicEmptyState
        title={
          query || category
            ? "Tidak ada artikel yang cocok"
            : "Belum ada artikel"
        }
        description={
          query || category
            ? "Coba ubah kata kunci atau kategori untuk menemukan artikel lain."
            : "Artikel baru akan muncul di sini setelah dipublikasikan."
        }
        action={
          query || category
            ? { href: PUBLIC_ROUTES.blog, label: "Lihat semua artikel" }
            : { href: PUBLIC_ROUTES.home, label: "Kembali ke beranda" }
        }
      />
    );
  }

  return (
    <StaggerContainer className={styles.grid}>
      {posts.map((post) => (
        <StaggerItem key={post.id}>
          <BlogCard post={post} />
        </StaggerItem>
      ))}
    </StaggerContainer>
  );
}
