import { ArrowDown } from "lucide-react";
import mascot from "@/public/images/blog/aldera-cat-reading.webp";
import { StudioIllustratedHero } from "../../_components/studio-illustrated-hero";
import shared from "../../_components/studio.module.css";

export function BlogHero() {
  return (
    <StudioIllustratedHero
      headingId="blog-heading"
      label="Blog / Aldera Tech"
      title={
        <>
          Wawasan & <span>cerita</span> dari tim kami
        </>
      }
      description="Artikel tentang pengembangan, desain, dan strategi digital untuk bisnis modern."
      illustration={mascot}
    >
      <a href="#blog-list-heading" className={shared.blueButton}>
        Jelajahi Artikel
        <ArrowDown className="size-4" aria-hidden="true" />
      </a>
    </StudioIllustratedHero>
  );
}
