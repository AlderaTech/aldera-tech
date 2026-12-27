import { PUBLIC_ROUTES } from "@/lib/routes";
import { getFreeToolBySlug } from "./tools-registry";

export type ToolSourceAttribution = {
  id: string;
  label: string;
  contactSubject: string;
  calculatorContext: string;
  toolHref: string;
};

const SPECIAL_SOURCES: Record<string, ToolSourceAttribution> = {
  "tools-directory": {
    id: "tools-directory",
    label: "Direktori Tools Gratis Aldera",
    contactSubject: "Konsultasi Pembuatan Website — dari Tools Gratis",
    calculatorContext:
      "Anda datang dari Direktori Tools Gratis. Simulasikan estimasi investasi website atau aplikasi web kustom untuk bisnis Anda di bawah ini.",
    toolHref: PUBLIC_ROUTES.tools,
  },
  "tool-kalkulator-savings": {
    id: "tool-kalkulator-savings",
    label: "Kalkulator Biaya Jualan (Simulasi Hemat Website)",
    contactSubject: "Konsultasi Website Toko Online — dari Kalkulator Jualan",
    calculatorContext:
      "Anda datang dari simulasi penghematan potongan marketplace. Hitung estimasi pembuatan website toko online milik brand Anda sendiri di bawah ini.",
    toolHref: PUBLIC_ROUTES.toolDetail("kalkulator-biaya-jualan"),
  },
};

export function resolveToolSource(
  rawSource: string | null | undefined
): ToolSourceAttribution | null {
  const key = rawSource?.trim().toLowerCase();
  if (!key || key.length > 80) return null;

  if (key in SPECIAL_SOURCES) {
    return SPECIAL_SOURCES[key];
  }

  if (!key.startsWith("tool-")) {
    return null;
  }

  const slug = key.slice("tool-".length);
  const tool = getFreeToolBySlug(slug);
  if (!tool) return null;

  return {
    id: key,
    label: tool.shortTitle,
    contactSubject: `Konsultasi Website — dari ${tool.shortTitle}`,
    calculatorContext: `Anda datang dari tool ${tool.shortTitle}. Gunakan kalkulator di bawah untuk mensimulasikan estimasi biaya pembuatan website atau sistem bisnis Anda.`,
    toolHref: PUBLIC_ROUTES.toolDetail(tool.slug),
  };
}
