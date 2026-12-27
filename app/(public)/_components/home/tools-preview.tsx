import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  FadeUp,
  StaggerContainer,
  StaggerItem,
} from "@/components/shared/motion";
import { PUBLIC_ROUTES } from "@/lib/routes";
import { ToolIcon } from "../../tools/_components/tool-icon";
import {
  getCategoryLabel,
  getFeaturedTools,
  getFreeTools,
} from "../../tools/_data/tools-registry";
import shared from "../studio.module.css";
import styles from "./tools-preview.module.css";

export function ToolsPreview() {
  const featuredTools = getFeaturedTools(6);
  const totalCount = getFreeTools().length;

  return (
    <section
      className={styles.section}
      id="tools-gratis"
      aria-labelledby="tools-preview-heading"
    >
      <div className={shared.container}>
        <FadeUp className={styles.header}>
          <div className={styles.intro}>
            <p className={styles.eyebrow}>
              <span aria-hidden="true">05</span>
              Tools Gratis / Utilitas Bisnis
            </p>
            <h2 id="tools-preview-heading" className={styles.heading}>
              Alat Praktis Bisnis, <span>Gratis Tanpa Login.</span>
            </h2>
          </div>
          <div className={styles.overview}>
            <p className={styles.description}>
              Buktikan langsung kualitas rekayasa kami lewat {totalCount} tools
              gratis untuk bantu foto produk, dokumen bisnis, WhatsApp, hingga
              audit SEO website Anda.
            </p>
          </div>
        </FadeUp>

        <StaggerContainer className={styles.grid}>
          {featuredTools.map((tool) => (
            <StaggerItem key={tool.slug} className="h-full min-w-0">
              <Link
                href={PUBLIC_ROUTES.toolDetail(tool.slug)}
                className={styles.card}
              >
                <div>
                  <div className={styles.cardTop}>
                    <div className={styles.iconBox}>
                      <ToolIcon name={tool.iconName} className="size-5" />
                    </div>
                    <span className={styles.categoryPill}>
                      {getCategoryLabel(tool.category)}
                    </span>
                  </div>
                  <p className={styles.badge}>{tool.badge}</p>
                  <h3 className={styles.cardTitle}>{tool.shortTitle}</h3>
                  <p className={styles.cardTagline}>{tool.tagline}</p>
                </div>

                <div className={styles.cardFooter}>
                  <span className={styles.privacyTag}>
                    {tool.privacyLabel ?? "Gratis · Tanpa login"}
                  </span>
                  <span className={styles.cardAction}>
                    Buka Tool
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <FadeUp className={styles.ctaWrap}>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="rounded-full border-brand-navy/25 bg-white/90 px-8 font-semibold text-brand-navy shadow-sm backdrop-blur transition-[background,color,border,transform] hover:-translate-y-0.5 hover:border-brand-navy hover:bg-brand-navy hover:text-white motion-reduce:transition-none"
          >
            <Link href={PUBLIC_ROUTES.tools}>
              Jelajahi Semua {totalCount} Tools Gratis
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </Button>
        </FadeUp>
      </div>
    </section>
  );
}
