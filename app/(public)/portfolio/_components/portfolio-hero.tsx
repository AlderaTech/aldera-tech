import { ArrowDown } from "lucide-react";
import { FadeUp } from "@/components/shared/motion";
import { cn } from "@/lib/utils";
import shared from "../../_components/studio.module.css";
import type { PortfolioItem } from "../_data/portfolio";
import { PortfolioHeroVisual } from "./portfolio-hero-visual";
import styles from "./portfolio-page.module.css";

type PortfolioHeroProps = {
  items: PortfolioItem[];
};

export function PortfolioHero({ items }: PortfolioHeroProps) {
  return (
    <section className={styles.hero} aria-labelledby="portfolio-heading">
      <div className={cn(shared.container, styles.heroContainer)}>
        <FadeUp className={styles.heroLabel}>
          <p className={shared.heroKicker}>Portofolio Aldera Tech</p>
        </FadeUp>

        <FadeUp className={styles.heroCopy}>
          <h1 id="portfolio-heading" className={styles.heroTitle}>
            Proyek yang kami <span>banggakan</span>
          </h1>
          <p className={styles.heroDescription}>
            Dari startup ke korporat, inilah kolaborasi yang telah kami bangun
            bersama klien kami.
          </p>
          <a className={styles.exploreLink} href="#daftar-proyek">
            Jelajahi proyek
            <ArrowDown className="size-4" aria-hidden="true" />
          </a>
        </FadeUp>

        <FadeUp delay={0.1} className={styles.visualWrap}>
          <PortfolioHeroVisual items={items} />
        </FadeUp>
      </div>
    </section>
  );
}
