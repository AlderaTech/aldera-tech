import type { MetaTagGeneratorInput } from "@/lib/validations/free-tools";
import { escapeHtml } from "../../generator-privacy-policy/_utils/legal-doc-generator";

export const DEFAULT_META_TAG_INPUT: MetaTagGeneratorInput = {
  title: "Jasa Pembuatan Website Cepat & SEO Friendly — Nama Bisnis Anda",
  description:
    "Bangun website perusahaan, toko online, atau aplikasi web kustom yang cepat, aman, dan dirancang khusus untuk membantu pertumbuhan bisnis Anda.",
  siteName: "Nama Bisnis Anda",
  canonicalUrl: "https://bisnisanda.id",
  ogImageUrl: "https://bisnisanda.id/og-image.jpg",
  ogType: "website",
  twitterCard: "summary_large_image",
  robots: "index, follow",
  locale: "id_ID",
};

export function getLengthHint(
  length: number,
  minOptimal: number,
  maxOptimal: number
): { status: "short" | "good" | "long"; label: string } {
  if (length === 0) {
    return { status: "short", label: "Belum diisi" };
  }
  if (length < minOptimal) {
    return {
      status: "short",
      label: `Agak pendek (ideal ${minOptimal}–${maxOptimal})`,
    };
  }
  if (length > maxOptimal) {
    return {
      status: "long",
      label: `Berpotensi terpotong (ideal ${minOptimal}–${maxOptimal})`,
    };
  }
  return { status: "good", label: "Panjang ideal" };
}

export function extractDisplayHost(rawUrl: string): string {
  try {
    const withProtocol = /^https?:\/\//i.test(rawUrl.trim())
      ? rawUrl.trim()
      : `https://${rawUrl.trim()}`;
    return new URL(withProtocol).hostname;
  } catch {
    return "bisnisanda.id";
  }
}

export function buildHtmlMetaTags(input: MetaTagGeneratorInput): string {
  const lines: string[] = [];
  const title = escapeHtml(input.title.trim());
  const description = escapeHtml(input.description.trim());
  const siteName = escapeHtml(input.siteName.trim());
  const canonical = escapeHtml(input.canonicalUrl.trim());
  const ogImage = escapeHtml(input.ogImageUrl.trim());

  lines.push("<!-- Basic SEO Meta Tags -->");
  if (title) lines.push(`<title>${title}</title>`);
  if (description) {
    lines.push(`<meta name="description" content="${description}" />`);
  }
  lines.push(`<meta name="robots" content="${escapeHtml(input.robots)}" />`);
  if (canonical) {
    lines.push(`<link rel="canonical" href="${canonical}" />`);
  }

  lines.push("", "<!-- OpenGraph (WhatsApp, Facebook, LinkedIn) -->");
  lines.push(`<meta property="og:type" content="${input.ogType}" />`);
  lines.push(`<meta property="og:locale" content="${input.locale}" />`);
  if (siteName) {
    lines.push(`<meta property="og:site_name" content="${siteName}" />`);
  }
  if (title) lines.push(`<meta property="og:title" content="${title}" />`);
  if (description) {
    lines.push(`<meta property="og:description" content="${description}" />`);
  }
  if (canonical)
    lines.push(`<meta property="og:url" content="${canonical}" />`);
  if (ogImage) {
    lines.push(`<meta property="og:image" content="${ogImage}" />`);
  }

  lines.push("", "<!-- Twitter / X Card -->");
  lines.push(`<meta name="twitter:card" content="${input.twitterCard}" />`);
  if (title) lines.push(`<meta name="twitter:title" content="${title}" />`);
  if (description) {
    lines.push(`<meta name="twitter:description" content="${description}" />`);
  }
  if (ogImage) {
    lines.push(`<meta name="twitter:image" content="${ogImage}" />`);
  }

  return lines.join("\n");
}

export function buildNextJsMetadataCode(input: MetaTagGeneratorInput): string {
  const index = !input.robots.startsWith("noindex");
  const follow = !input.robots.endsWith("nofollow");
  const metadataObj: Record<string, unknown> = {
    title: input.title.trim(),
    description: input.description.trim(),
    ...(input.canonicalUrl.trim()
      ? { alternates: { canonical: input.canonicalUrl.trim() } }
      : {}),
    robots: { index, follow },
    openGraph: {
      type: input.ogType,
      locale: input.locale,
      ...(input.siteName.trim() ? { siteName: input.siteName.trim() } : {}),
      title: input.title.trim(),
      description: input.description.trim(),
      ...(input.canonicalUrl.trim() ? { url: input.canonicalUrl.trim() } : {}),
      ...(input.ogImageUrl.trim()
        ? {
            images: [
              { url: input.ogImageUrl.trim(), width: 1200, height: 630 },
            ],
          }
        : {}),
    },
    twitter: {
      card: input.twitterCard,
      title: input.title.trim(),
      description: input.description.trim(),
      ...(input.ogImageUrl.trim() ? { images: [input.ogImageUrl.trim()] } : {}),
    },
  };

  return `import type { Metadata } from "next";\n\nexport const metadata: Metadata = ${JSON.stringify(
    metadataObj,
    null,
    2
  )};`;
}
