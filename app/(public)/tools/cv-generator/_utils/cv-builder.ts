import type { CvGeneratorInput } from "@/lib/validations/free-tools";

export const CV_STORAGE_KEY = "aldera-free-tools:cv-draft:v1";

export const DEFAULT_CV_INPUT: CvGeneratorInput = {
  template: "ats_classic",
  fullName: "Raka Pratama",
  headline: "Full-Stack Web Developer",
  email: "raka.pratama@email.id",
  phone: "0812-3456-7890",
  location: "Jakarta, Indonesia",
  website: "linkedin.com/in/rakapratama",
  summary:
    "Pengembang web berpengalaman 4+ tahun dalam merancang aplikasi web modern berbasis TypeScript, React, dan Next.js. Terbiasa meningkatkan performa halaman, menjaga kualitas kode, dan berkolaborasi lintas tim produk.",
  experiences: [
    {
      id: "exp-1",
      role: "Frontend Engineer",
      company: "PT Solusi Digital Nusantara",
      location: "Jakarta",
      period: "Jan 2024 – Sekarang",
      highlights:
        "Membangun ulang halaman checkout toko online hingga mempercepat waktu muat halaman sebesar 38%.\nMengembangkan pustaka komponen UI terstandarisasi yang dipakai di 4 produk internal.\nBerkolaborasi dengan tim backend untuk integrasi API pembayaran dan pelacakan pesanan.",
    },
    {
      id: "exp-2",
      role: "Junior Web Developer",
      company: "Studio Kreasi Web",
      location: "Bandung",
      period: "Jun 2022 – Des 2023",
      highlights:
        "Menyelesaikan 12 proyek website company profile dan landing page UMKM tepat waktu.\nMengoptimalkan struktur SEO teknis dan metadata yang meningkatkan trafik organik klien.",
    },
  ],
  educations: [
    {
      id: "edu-1",
      institution: "Universitas Teknologi Indonesia",
      degree: "S1 Teknik Informatika",
      period: "2018 – 2022",
      note: "IPK 3.74 / 4.00",
    },
  ],
  skillsText:
    "TypeScript, React, Next.js, Tailwind CSS, Node.js, PostgreSQL, REST API, Git, UI/UX Dasar",
  languagesText: "Bahasa Indonesia (Aktif), Bahasa Inggris (Profesional)",
};

export function parseSkillList(raw: string): string[] {
  return raw
    .split(/[,;\n]+/)
    .map((item) => item.trim())
    .filter(Boolean);
}

export function parseBulletLines(raw: string): string[] {
  return raw
    .split(/\r?\n/)
    .map((line) => line.replace(/^[\s•\-*]+/, "").trim())
    .filter(Boolean);
}

export function buildCvFilename(fullName: string): string {
  const clean = fullName
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return `cv-${clean || "profesional"}.pdf`;
}
