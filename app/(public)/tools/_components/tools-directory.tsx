import Link from "next/link";
import { RotateCcw, Search, Wrench } from "lucide-react";
import { PUBLIC_ROUTES } from "@/lib/routes";
import { PublicEmptyState } from "../../_components/public-empty-state";
import {
  getCategoryLabel,
  getFreeTools,
  getToolCountByCategory,
  TOOL_CATEGORIES,
  type FreeToolDefinition,
  type ToolCategoryId,
} from "../_data/tools-registry";
import { ToolCard } from "./tool-card";
import styles from "./tools.module.css";

export function ToolsDirectory({
  tools,
  activeCategory,
  q,
}: {
  tools: readonly FreeToolDefinition[];
  activeCategory?: string;
  q?: string;
}) {
  const totalTools = getFreeTools().length;
  const countsByCategory = getToolCountByCategory();
  const activeCategoryLabel = activeCategory
    ? TOOL_CATEGORIES.find((cat) => cat.id === activeCategory)?.label
    : undefined;
  const hasFilter = Boolean(activeCategory || q?.trim());

  return (
    <>
      <div className={styles.toolbar}>
        <nav className={styles.filters} aria-label="Kategori tools gratis">
          <Link
            href={PUBLIC_ROUTES.toolsWithParams({ q })}
            aria-current={!activeCategory ? "page" : undefined}
            className={!activeCategory ? styles.activeFilter : styles.filter}
          >
            <span>Semua</span>
            <span className={styles.filterCount}>{totalTools}</span>
          </Link>
          {TOOL_CATEGORIES.map((category) => {
            const active = activeCategory === category.id;
            const count = countsByCategory[category.id as ToolCategoryId] ?? 0;
            return (
              <Link
                key={category.id}
                href={PUBLIC_ROUTES.toolsWithParams({
                  category: category.id,
                  q,
                })}
                aria-current={active ? "page" : undefined}
                className={active ? styles.activeFilter : styles.filter}
              >
                <span>{category.label}</span>
                <span className={styles.filterCount}>{count}</span>
              </Link>
            );
          })}
        </nav>

        <form
          action={PUBLIC_ROUTES.tools}
          method="get"
          className={styles.search}
          role="search"
        >
          {activeCategory && (
            <input type="hidden" name="category" value={activeCategory} />
          )}
          <label htmlFor="tools-search" className="sr-only">
            Cari tool gratis
          </label>
          <Search className="size-4" aria-hidden="true" />
          <input
            key={q ?? ""}
            id="tools-search"
            name="q"
            type="search"
            defaultValue={q ?? ""}
            placeholder="Cari hapus latar, CV, SEO..."
          />
          <button type="submit">Cari</button>
        </form>
      </div>

      {hasFilter && (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 text-sm text-[#465872]">
          <p>
            Menampilkan{" "}
            <strong className="text-[#102651]">{tools.length}</strong> tool
            {activeCategoryLabel ? (
              <>
                {" "}
                di kategori{" "}
                <strong className="text-[#102651]">
                  {getCategoryLabel(activeCategory as ToolCategoryId)}
                </strong>
              </>
            ) : null}
            {q ? (
              <>
                {" "}
                untuk kata kunci{" "}
                <strong className="text-[#102651]">“{q}”</strong>
              </>
            ) : null}
          </p>
          <Link
            href={PUBLIC_ROUTES.tools}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#245FE5] hover:underline"
          >
            <RotateCcw className="size-3.5" aria-hidden="true" />
            Reset filter
          </Link>
        </div>
      )}

      {tools.length === 0 ? (
        <PublicEmptyState
          icon={Wrench}
          title="Tool tidak ditemukan"
          description="Coba kata kunci lain atau lihat seluruh tools gratis yang tersedia di Aldera Tech."
          action={{
            href: PUBLIC_ROUTES.tools,
            label: "Tampilkan Semua Tools",
          }}
        />
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {tools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      )}
    </>
  );
}
