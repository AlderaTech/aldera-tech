import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { resolveCaseStudyImage } from "@/lib/public-fallbacks";
import { PUBLIC_ROUTES } from "@/lib/routes";
import { getPortfolioItem } from "../_data/portfolio";
import { PortfolioDetailContent } from "./_components/portfolio-detail-content";
import { PortfolioCta } from "./_components/portfolio-cta";
import { PortfolioDetailHero } from "./_components/portfolio-detail-hero";
import styles from "./_components/portfolio-detail.module.css";

type PageProps = {
  params: Promise<{ slug: string }>;
};

// Portfolio records are managed in the database after the app image is built.
// Render every slug on demand so new and updated projects never switch a
// statically generated route into dynamic rendering at request time.
export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = await getPortfolioItem(slug);
  if (!item) return { title: "Portfolio tidak ditemukan" };

  const featuredImage = resolveCaseStudyImage(item.slug, item.featuredImage);

  return {
    title: item.title,
    description: item.summary,
    alternates: { canonical: PUBLIC_ROUTES.portfolioDetail(item.slug) },
    openGraph: {
      title: item.title,
      description: item.summary,
      images: featuredImage ? [featuredImage] : undefined,
    },
  };
}

export default async function PortfolioDetail({ params }: PageProps) {
  const { slug } = await params;
  const item = await getPortfolioItem(slug);
  if (!item) notFound();

  const featuredImage = resolveCaseStudyImage(item.slug, item.featuredImage);

  return (
    <div className={styles.page}>
      <PortfolioDetailHero item={item} featuredImage={featuredImage} />
      <PortfolioDetailContent item={item} />
      <PortfolioCta />
    </div>
  );
}
