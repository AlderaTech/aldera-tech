import type { Metadata } from "next";
import { Wrench } from "lucide-react";
import { PUBLIC_ROUTES } from "@/lib/routes";
import { StudioPageHero } from "../_components/studio-page-hero";
import shared from "../_components/studio.module.css";
import { ToolCtaBanner } from "./_components/tool-cta-banner";
import { ToolsDirectory } from "./_components/tools-directory";
import styles from "./_components/tools.module.css";
import { filterFreeTools } from "./_data/tools-registry";

export const metadata: Metadata = {
  title: "Tools Gratis Bisnis, Foto, Dokumen & SEO",
  description:
    "11 tools gratis dari Aldera Tech: hapus latar foto AI, kompres gambar WebP, watermark foto, CV ATS generator PDF, privacy policy Indonesia, tanda tangan digital, cek SEO website, generator meta tag, kalkulator biaya jualan, invoice PDF, dan link WhatsApp + QR Code.",
  alternates: { canonical: PUBLIC_ROUTES.tools },
};

type PageProps = {
  searchParams: Promise<{ category?: string; q?: string }>;
};

const DIRECTORY_CTA = {
  eyebrow: "Dibuat oleh tim engineering Aldera Tech",
  title: "Ingin tools seperti ini terintegrasi di website bisnis Anda?",
  description:
    "Kami membantu UMKM, startup, dan perusahaan membangun website, toko online, serta aplikasi web kustom yang cepat, aman, dan dirancang khusus untuk pertumbuhan bisnis.",
  primaryLabel: "Hitung Estimasi Website",
  primaryHref: PUBLIC_ROUTES.calculatorWithSource("tools-directory"),
  secondaryLabel: "Konsultasi Gratis",
  secondaryHref: PUBLIC_ROUTES.contactWithSource("tools-directory"),
};

export default async function ToolsPage({ searchParams }: PageProps) {
  const { category, q } = await searchParams;
  const activeCategory =
    category && category !== "all" ? category.trim().toLowerCase() : undefined;
  const visibleTools = filterFreeTools({ category: activeCategory, q });

  return (
    <div className={styles.page}>
      <StudioPageHero
        icon={Wrench}
        label="Tools Gratis"
        title="11 alat praktis gratis untuk bantu bisnis Anda tumbuh"
        description="Hapus latar foto AI, kompres WebP, buat CV ATS & invoice PDF, hitung margin jualan, hingga audit SEO website—gratis, cepat, dan tanpa perlu login."
      />

      <section
        className={styles.listSection}
        aria-labelledby="tools-directory-heading"
      >
        <div className={shared.container}>
          <div className={styles.listIntro}>
            <div>
              <p className={styles.sectionEyebrow}>Siap Dipakai Langsung</p>
              <h2 id="tools-directory-heading">
                Pilih tool yang Anda butuhkan
              </h2>
            </div>
            <p>
              Mayoritas pemrosesan berjalan langsung di browser Anda agar cepat
              dan menjaga privasi data bisnis.
            </p>
          </div>

          <ToolsDirectory
            tools={visibleTools}
            activeCategory={activeCategory}
            q={q}
          />

          <div className="mt-14">
            <ToolCtaBanner cta={DIRECTORY_CTA} />
          </div>
        </div>
      </section>
    </div>
  );
}
