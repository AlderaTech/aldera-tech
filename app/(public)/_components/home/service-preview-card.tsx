import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, type LucideIcon } from "lucide-react";
import { PUBLIC_ROUTES } from "@/lib/routes";
import { getServiceArtwork } from "@/lib/service-artwork";
import { cn } from "@/lib/utils";
import styles from "./services-preview.module.css";

export type ServicePreviewItem = {
  slug: string;
  title: string;
  icon: LucideIcon;
  description: string;
  deliverables: string[];
};

type ServicePreviewCardProps = {
  service: ServicePreviewItem;
  index: number;
  featured?: boolean;
};

export function ServicePreviewCard({
  service,
  index,
  featured = false,
}: ServicePreviewCardProps) {
  const artwork = getServiceArtwork(service.slug);
  const Icon = service.icon;

  return (
    <article
      className={cn(styles.serviceCard, featured && styles.serviceCardFeatured)}
    >
      <div className={styles.cardVisual} aria-hidden="true">
        <span className={styles.cardIndex}>
          {String(index + 1).padStart(2, "0")}
        </span>
        {artwork ? (
          <div className={styles.cardArtwork}>
            <Image
              src={artwork}
              alt=""
              fill
              sizes="(min-width: 1280px) 360px, (min-width: 640px) 45vw, 90vw"
              quality={90}
            />
          </div>
        ) : (
          <span className={styles.artFallback}>
            <Icon strokeWidth={1.5} />
          </span>
        )}
      </div>

      <div className={styles.cardBody}>
        <div className={styles.cardHeading}>
          <span className={styles.cardIcon} aria-hidden="true">
            <Icon strokeWidth={1.7} />
          </span>
          <h3>{service.title}</h3>
        </div>
        <p className={styles.cardDescription}>{service.description}</p>

        <div className={styles.deliverables}>
          <h4>Ruang lingkup</h4>
          <ul>
            {service.deliverables.map((deliverable) => (
              <li key={deliverable}>
                <Check aria-hidden="true" />
                <span>{deliverable}</span>
              </li>
            ))}
          </ul>
        </div>

        <Link
          href={PUBLIC_ROUTES.contactWithService(service.slug)}
          className={styles.cardLink}
        >
          Minta Penawaran
          <ArrowRight aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
