import { PortfolioImage } from "../../_components/portfolio-image";
import styles from "./portfolio-detail.module.css";

type PortfolioFeaturedImageProps = {
  src: string | null;
  alt: string;
};

export function PortfolioFeaturedImage({
  src,
  alt,
}: PortfolioFeaturedImageProps) {
  if (!src) return null;

  return (
    <figure className={styles.featured}>
      <PortfolioImage
        src={src}
        alt={alt}
        sizes="(min-width: 1280px) 520px, (min-width: 1024px) 45vw, (min-width: 640px) 560px, 90vw"
        imageClassName={styles.featuredImage}
        fallbackClassName={styles.imageFallback}
        preload
      />
    </figure>
  );
}
