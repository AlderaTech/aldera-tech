import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";
import { FadeUp } from "@/components/shared/motion";
import { cn } from "@/lib/utils";
import shared from "./studio.module.css";
import styles from "./studio-illustrated-hero.module.css";

type StudioIllustratedHeroProps = {
  headingId: string;
  label: string;
  title: ReactNode;
  description: string;
  illustration: StaticImageData;
  children: ReactNode;
};

export function StudioIllustratedHero({
  headingId,
  label,
  title,
  description,
  illustration,
  children,
}: StudioIllustratedHeroProps) {
  return (
    <section className={styles.hero} aria-labelledby={headingId}>
      <div className={cn(shared.container, styles.layout)}>
        <FadeUp className={styles.copy}>
          <p className={cn(shared.eyebrow, styles.eyebrow)}>{label}</p>
          <h1 id={headingId}>{title}</h1>
          <p className={cn(shared.description, styles.description)}>
            {description}
          </p>
          <div className={styles.actions}>{children}</div>
        </FadeUp>

        <FadeUp delay={0.1} className={styles.artworkStage}>
          <div className={styles.artwork} aria-hidden="true">
            <Image
              src={illustration}
              alt=""
              fill
              sizes="(min-width: 1280px) 430px, (min-width: 1024px) 36vw, (min-width: 640px) 390px, 80vw"
              quality={90}
              preload
              className={styles.illustration}
            />
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
