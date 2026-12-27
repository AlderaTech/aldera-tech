export type SeoCheckSeverity = "pass" | "warn" | "fail";

export type SeoAuditItem = {
  id: string;
  label: string;
  status: SeoCheckSeverity;
  value: string;
  recommendation: string;
};

export type SeoAuditReport = {
  finalUrl: string;
  hostname: string;
  statusCode: number;
  responseTimeMs: number;
  score: number;
  isHttps: boolean;
  title: string;
  description: string;
  canonical: string;
  robots: string;
  viewport: string;
  lang: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  twitterCard: string;
  h1Count: number;
  h1Samples: string[];
  h2Count: number;
  h3Count: number;
  totalImages: number;
  imagesMissingAlt: number;
  jsonLdCount: number;
  checks: SeoAuditItem[];
};

function decodeHtmlEntities(input: string): string {
  return input
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&#(\d+);/g, (_, num: string) =>
      String.fromCharCode(Number.parseInt(num, 10))
    )
    .replace(/\s+/g, " ")
    .trim();
}

function stripTags(html: string): string {
  return decodeHtmlEntities(html.replace(/<[^>]+>/g, " "));
}

function parseAttributes(tag: string): Record<string, string> {
  const attrs: Record<string, string> = {};
  const attrRegex =
    /([a-zA-Z0-9_:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/g;
  let match: RegExpExecArray | null;
  while ((match = attrRegex.exec(tag)) !== null) {
    const key = match[1].toLowerCase();
    const rawVal = match[2] ?? match[3] ?? match[4] ?? "";
    attrs[key] = decodeHtmlEntities(rawVal);
  }
  return attrs;
}

function resolveOptionalUrl(raw: string, baseUrl: string): string {
  if (!raw) return "";
  try {
    const resolved = new URL(raw, baseUrl);
    if (resolved.protocol === "http:" || resolved.protocol === "https:") {
      return resolved.toString();
    }
    return "";
  } catch {
    return "";
  }
}

export function analyzeSeoHtml(
  html: string,
  finalUrl: string,
  statusCode: number,
  responseTimeMs: number
): SeoAuditReport {
  const parsedUrl = new URL(finalUrl);
  const isHttps = parsedUrl.protocol === "https:";

  const htmlTagMatch = html.match(/<html\b[^>]*>/i);
  const lang = htmlTagMatch
    ? (parseAttributes(htmlTagMatch[0]).lang ?? "")
    : "";

  const titleMatch = html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i);
  const title = titleMatch ? stripTags(titleMatch[1]) : "";

  const metaMap = new Map<string, string>();
  const metaRegex = /<meta\b[^>]*>/gi;
  let metaMatch: RegExpExecArray | null;
  while ((metaMatch = metaRegex.exec(html)) !== null) {
    const attrs = parseAttributes(metaMatch[0]);
    const key = (attrs.name ?? attrs.property ?? "").toLowerCase();
    if (key && attrs.content && !metaMap.has(key)) {
      metaMap.set(key, attrs.content);
    }
  }

  let canonical = "";
  const linkRegex = /<link\b[^>]*>/gi;
  let linkMatch: RegExpExecArray | null;
  while ((linkMatch = linkRegex.exec(html)) !== null) {
    const attrs = parseAttributes(linkMatch[0]);
    if ((attrs.rel ?? "").toLowerCase().split(/\s+/).includes("canonical")) {
      canonical = attrs.href ?? "";
      break;
    }
  }

  const h1Samples: string[] = [];
  const h1Regex = /<h1\b[^>]*>([\s\S]*?)<\/h1>/gi;
  let h1Match: RegExpExecArray | null;
  while ((h1Match = h1Regex.exec(html)) !== null) {
    const text = stripTags(h1Match[1]);
    if (text) h1Samples.push(text);
  }
  const h1Count = (html.match(/<h1\b[^>]*>/gi) ?? []).length;
  const h2Count = (html.match(/<h2\b[^>]*>/gi) ?? []).length;
  const h3Count = (html.match(/<h3\b[^>]*>/gi) ?? []).length;

  let totalImages = 0;
  let imagesMissingAlt = 0;
  const imgRegex = /<img\b[^>]*>/gi;
  let imgMatch: RegExpExecArray | null;
  while ((imgMatch = imgRegex.exec(html)) !== null) {
    totalImages += 1;
    const attrs = parseAttributes(imgMatch[0]);
    if (!("alt" in attrs)) {
      imagesMissingAlt += 1;
    }
  }

  const jsonLdCount = (
    html.match(
      /<script\b[^>]*type\s*=\s*["']application\/ld\+json["'][^>]*>/gi
    ) ?? []
  ).length;

  const description = metaMap.get("description") ?? "";
  const robots = metaMap.get("robots") ?? "";
  const viewport = metaMap.get("viewport") ?? "";
  const ogTitle = metaMap.get("og:title") ?? "";
  const ogDescription = metaMap.get("og:description") ?? "";
  const ogImage = resolveOptionalUrl(metaMap.get("og:image") ?? "", finalUrl);
  const twitterCard = metaMap.get("twitter:card") ?? "";

  const checks: SeoAuditItem[] = [];
  let earned = 0;
  const addCheck = (
    id: string,
    label: string,
    status: SeoCheckSeverity,
    weight: number,
    value: string,
    recommendation: string
  ) => {
    if (status === "pass") earned += weight;
    else if (status === "warn") earned += Math.round(weight * 0.5);
    checks.push({ id, label, status, value, recommendation });
  };

  addCheck(
    "https",
    "Keamanan HTTPS",
    isHttps ? "pass" : "fail",
    10,
    isHttps ? "Aktif (HTTPS)" : "Belum HTTPS (HTTP)",
    isHttps
      ? "Koneksi aman dengan SSL/HTTPS sudah aktif."
      : "Aktifkan sertifikat SSL/HTTPS agar aman dan tidak ditandai tidak aman oleh browser."
  );

  addCheck(
    "title",
    "Tag <title>",
    !title
      ? "fail"
      : title.length >= 25 && title.length <= 65
        ? "pass"
        : "warn",
    15,
    title ? `${title.length} karakter` : "Tidak ditemukan",
    !title
      ? "Tambahkan tag <title> unik yang menjelaskan isi halaman."
      : title.length >= 25 && title.length <= 65
        ? "Panjang judul sudah ideal untuk hasil pencarian Google."
        : "Idealnya panjang title berada di rentang 25–65 karakter agar tidak terpotong."
  );

  addCheck(
    "description",
    "Meta Description",
    !description
      ? "fail"
      : description.length >= 100 && description.length <= 165
        ? "pass"
        : "warn",
    15,
    description ? `${description.length} karakter` : "Tidak ditemukan",
    !description
      ? "Tambahkan meta description untuk meningkatkan rasio klik (CTR) di Google."
      : description.length >= 100 && description.length <= 165
        ? "Panjang meta description sudah optimal."
        : "Sesuaikan meta description ke kisaran 100–165 karakter agar ringkas dan jelas."
  );

  addCheck(
    "h1",
    "Heading Utama (H1)",
    h1Count === 1 ? "pass" : h1Count === 0 ? "fail" : "warn",
    10,
    `${h1Count} tag H1`,
    h1Count === 1
      ? "Halaman memiliki tepat 1 heading H1 utama."
      : h1Count === 0
        ? "Tambahkan 1 tag <h1> utama untuk menegaskan topik halaman."
        : "Gunakan cukup 1 tag <h1> utama dan pakai H2/H3 untuk subbagian."
  );

  addCheck(
    "viewport",
    "Meta Viewport Mobile",
    viewport ? "pass" : "fail",
    10,
    viewport || "Tidak ditemukan",
    viewport
      ? "Viewport mobile terdeteksi untuk tampilan responsif."
      : 'Tambahkan <meta name="viewport" content="width=device-width, initial-scale=1">.'
  );

  addCheck(
    "canonical",
    "Canonical URL",
    canonical ? "pass" : "warn",
    10,
    canonical || "Belum diatur",
    canonical
      ? "Tag rel=canonical membantu mencegah duplikasi indeks."
      : "Tambahkan link rel=canonical agar Google mengindeks URL utama secara konsisten."
  );

  const hasFullOg = Boolean(ogTitle && ogDescription && ogImage);
  const hasPartialOg = Boolean(ogTitle || ogDescription || ogImage);
  addCheck(
    "opengraph",
    "OpenGraph (Share WA/Sosmed)",
    hasFullOg ? "pass" : hasPartialOg ? "warn" : "fail",
    10,
    hasFullOg
      ? "Lengkap (title, description, image)"
      : hasPartialOg
        ? "Sebagian terisi"
        : "Belum ada",
    hasFullOg
      ? "Kartu pratinjau share link di WhatsApp dan media sosial sudah lengkap."
      : "Lengkapi og:title, og:description, dan og:image (1200×630) agar link menarik saat dibagikan."
  );

  addCheck(
    "images-alt",
    "Atribut Alt Gambar",
    totalImages === 0 || imagesMissingAlt === 0 ? "pass" : "warn",
    10,
    totalImages === 0
      ? "Tidak ada tag <img>"
      : `${totalImages - imagesMissingAlt}/${totalImages} gambar memiliki alt`,
    imagesMissingAlt === 0
      ? "Seluruh gambar sudah dilengkapi atribut alt."
      : `Ada ${imagesMissingAlt} gambar tanpa atribut alt; tambahkan deskripsi alt untuk SEO & aksesibilitas.`
  );

  addCheck(
    "structured-data",
    "Structured Data (JSON-LD)",
    jsonLdCount > 0 ? "pass" : "warn",
    5,
    jsonLdCount > 0 ? `${jsonLdCount} skema JSON-LD` : "Belum terdeteksi",
    jsonLdCount > 0
      ? "Structured data JSON-LD terdeteksi untuk membantu rich snippet Google."
      : "Pertimbangkan menambahkan JSON-LD (Organization, Article, atau FAQPage)."
  );

  addCheck(
    "response-time",
    "Kecepatan Respons Server",
    responseTimeMs <= 1000 ? "pass" : responseTimeMs <= 2500 ? "warn" : "fail",
    5,
    `${responseTimeMs} ms`,
    responseTimeMs <= 1000
      ? "Respons HTML awal cepat (di bawah 1 detik)."
      : "Pertimbangkan optimasi caching, CDN, atau arsitektur server agar waktu respons lebih cepat."
  );

  return {
    finalUrl,
    hostname: parsedUrl.hostname,
    statusCode,
    responseTimeMs,
    score: Math.min(100, Math.max(0, earned)),
    isHttps,
    title,
    description,
    canonical,
    robots,
    viewport,
    lang,
    ogTitle,
    ogDescription,
    ogImage,
    twitterCard,
    h1Count,
    h1Samples: h1Samples.slice(0, 3),
    h2Count,
    h3Count,
    totalImages,
    imagesMissingAlt,
    jsonLdCount,
    checks,
  };
}
