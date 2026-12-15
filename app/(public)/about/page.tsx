import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/json-ld";
import { getSiteSettings } from "@/lib/public-settings";
import { PUBLIC_ROUTES } from "@/lib/routes";
import { AboutHero } from "./_components/about-hero";
import { AboutStory } from "./_components/about-story";
import { AboutValues } from "./_components/about-values";
import { AboutPurpose } from "./_components/about-purpose";
import { TechStackSection } from "./_components/tech-stack-section";
import { ContactSection } from "./_components/contact/contact-section";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description:
    "Kenali Aldera Tech, partner teknologi untuk bisnis Indonesia, dan sampaikan kebutuhan proyek Anda untuk konsultasi gratis.",
  alternates: { canonical: PUBLIC_ROUTES.about },
};

export default async function AboutPage() {
  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
  const settings = await getSiteSettings();
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: "Tentang Aldera Tech",
          url: `${appUrl}${PUBLIC_ROUTES.about}`,
          description: metadata.description,
          isPartOf: {
            "@type": "WebSite",
            url: appUrl,
            name: "Aldera Tech",
          },
        }}
      />
      <AboutHero />
      <AboutStory />
      <AboutPurpose />
      <AboutValues />
      <TechStackSection />
      <ContactSection settings={settings} />
    </>
  );
}
