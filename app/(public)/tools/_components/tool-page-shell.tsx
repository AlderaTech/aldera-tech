import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight, ShieldCheck } from "lucide-react";
import { FaqLd, SoftwareApplicationLd } from "@/components/seo/json-ld";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { PUBLIC_ROUTES, SITE_ORIGINS } from "@/lib/routes";
import shared from "../../_components/studio.module.css";
import {
  getCategoryLabel,
  getRelatedTools,
  type FreeToolDefinition,
} from "../_data/tools-registry";
import { ToolCard } from "./tool-card";
import { ToolCtaBanner } from "./tool-cta-banner";
import { ToolIcon } from "./tool-icon";
import { ToolRelatedBlog } from "./tool-related-blog";
import { ToolUsageTracker } from "./tool-usage-tracker";
import type { RelatedBlogSummary } from "../_data/tool-blog-matching";
import styles from "./tools.module.css";

export function ToolPageShell({
  tool,
  relatedPosts = [],
  children,
}: {
  tool: FreeToolDefinition;
  relatedPosts?: readonly RelatedBlogSummary[] | null;
  children: ReactNode;
}) {
  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? SITE_ORIGINS.production;
  const pageUrl = `${appUrl}${PUBLIC_ROUTES.toolDetail(tool.slug)}`;
  const relatedTools = getRelatedTools(tool.slug);

  return (
    <div className={styles.page}>
      <SoftwareApplicationLd
        appUrl={appUrl}
        url={pageUrl}
        name={tool.title}
        description={tool.seoDescription}
      />
      <FaqLd items={tool.faq} />

      <section className={styles.toolHeaderSection}>
        <div className={shared.container}>
          <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
            <Link href={PUBLIC_ROUTES.home}>Beranda</Link>
            <ChevronRight className="size-4" aria-hidden="true" />
            <Link href={PUBLIC_ROUTES.tools}>Tools Gratis</Link>
            <ChevronRight className="size-4" aria-hidden="true" />
            <span className="font-semibold text-[#102651]">
              {tool.shortTitle}
            </span>
          </nav>

          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#245FE5]/10 px-3 py-1 text-xs font-bold tracking-wide text-[#245FE5] uppercase">
                  <ToolIcon name={tool.iconName} className="size-3.5" />
                  {getCategoryLabel(tool.category)}
                </span>
                <span className="rounded-full border border-[#DCE5F2] bg-white px-3 py-1 text-xs font-semibold text-[#465872]">
                  {tool.badge}
                </span>
              </div>
              <h1 className="text-3xl font-extrabold tracking-tight text-[#102651] sm:text-4xl">
                {tool.title}
              </h1>
              <p className="text-base leading-relaxed text-[#465872]">
                {tool.description}
              </p>
            </div>

            <p className={styles.privacyPill}>
              <ShieldCheck
                className="size-4 shrink-0 text-[#245FE5]"
                aria-hidden="true"
              />
              <span>{tool.privacyLabel ?? "Gratis · 100% di Browser"}</span>
            </p>
          </div>
        </div>
      </section>

      <ToolUsageTracker toolSlug={tool.slug} workspaceId="tool-workspace" />

      <section
        id="tool-workspace"
        className="pb-12 sm:pb-16"
        aria-label={`Area kerja ${tool.title}`}
      >
        <div className={shared.container}>
          {children}
          <p className="mt-4 flex items-center gap-2 text-xs text-[#465872]">
            <ShieldCheck
              className="size-4 shrink-0 text-[#245FE5]"
              aria-hidden="true"
            />
            <span>{tool.processingNote}</span>
          </p>
        </div>
      </section>

      <section className="border-t border-[#DCE5F2] bg-white py-12 sm:py-16">
        <div className={shared.container}>
          <ToolCtaBanner cta={tool.cta} />

          <div className="mt-14 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className={styles.sectionEyebrow}>Pertanyaan Umum</p>
              <h2 className="text-2xl font-bold tracking-tight text-[#102651]">
                Cara kerja & hal yang sering ditanyakan
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#465872]">
                Panduan singkat penggunaan {tool.shortTitle} agar hasil yang
                Anda dapatkan akurat dan siap pakai.
              </p>
            </div>
            <div className="rounded-2xl border border-[#DCE5F2] bg-[#F5F8FD] px-6 py-2 lg:col-span-7">
              <Accordion type="single" collapsible>
                {tool.faq.map((item, idx) => (
                  <AccordionItem value={`faq-${idx}`} key={item.question}>
                    <AccordionTrigger className="cursor-pointer text-left font-semibold text-[#102651]">
                      {item.question}
                    </AccordionTrigger>
                    <AccordionContent>
                      <p className="text-sm leading-relaxed text-[#465872]">
                        {item.answer}
                      </p>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>

          <ToolRelatedBlog posts={relatedPosts} />

          {relatedTools.length > 0 && (
            <div className="mt-14 border-t border-[#DCE5F2] pt-12">
              <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className={styles.sectionEyebrow}>Tools Gratis Lainnya</p>
                  <h2 className="text-2xl font-bold tracking-tight text-[#102651]">
                    Lanjutkan produktivitas bisnis Anda
                  </h2>
                </div>
                <Link
                  href={PUBLIC_ROUTES.tools}
                  className="text-sm font-semibold text-[#245FE5] hover:underline"
                >
                  Lihat semua tools
                </Link>
              </div>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {relatedTools.map((related) => (
                  <ToolCard key={related.slug} tool={related} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
