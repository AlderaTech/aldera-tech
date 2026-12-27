import { createHash } from "node:crypto";

export type ToolUsageRange = "today" | "7d" | "30d" | "all";
export type ToolUsageSort = "popular" | "least" | "recent";
export type ToolUsageUserType = "ALL" | "REGISTERED" | "GUEST";
export type ToolUsageEventFilter = "ALL" | "VIEW" | "USE";

export function normalizeUsageRange(raw?: string | null): ToolUsageRange {
  if (raw === "today" || raw === "7d" || raw === "30d" || raw === "all") {
    return raw;
  }
  return "30d";
}

export function normalizeUsageSort(raw?: string | null): ToolUsageSort {
  if (raw === "popular" || raw === "least" || raw === "recent") {
    return raw;
  }
  return "popular";
}

export function normalizeUsageUserType(raw?: string | null): ToolUsageUserType {
  const upper = raw?.trim().toUpperCase();
  if (upper === "REGISTERED" || upper === "GUEST") {
    return upper;
  }
  return "ALL";
}

export function normalizeUsageEventFilter(
  raw?: string | null
): ToolUsageEventFilter {
  const upper = raw?.trim().toUpperCase();
  if (upper === "VIEW" || upper === "USE") {
    return upper;
  }
  return "ALL";
}

export function resolveUsageRangeStart(
  range: ToolUsageRange,
  now: Date = new Date()
): Date | undefined {
  if (range === "all") return undefined;

  const start = new Date(now);
  if (range === "today") {
    start.setHours(0, 0, 0, 0);
    return start;
  }

  const days = range === "7d" ? 7 : 30;
  start.setDate(start.getDate() - days);
  return start;
}

export function extractRequestClientIp(request: Request): string | null {
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp.slice(0, 64);

  const forwarded = request.headers
    .get("x-forwarded-for")
    ?.split(",")[0]
    ?.trim();
  if (forwarded) return forwarded.slice(0, 64);

  return null;
}

export function deriveFallbackVisitorId(
  ip: string | null,
  userAgent: string | null
): string {
  const digest = createHash("sha256")
    .update(`${ip ?? "unknown"}|${userAgent ?? "unknown"}`)
    .digest("hex")
    .slice(0, 16);
  return `anon_${digest}`;
}

export function formatGuestLabel(visitorId: string): string {
  const clean = visitorId
    .replace(/^(anon_|vid_|usr_)/i, "")
    .replace(/[^a-zA-Z0-9]/g, "")
    .slice(0, 6)
    .toUpperCase();
  return `Tamu #${clean || "ANON"}`;
}

export function parseDeviceSummary(
  userAgent: string | null | undefined
): string {
  if (!userAgent?.trim()) return "Perangkat tidak dikenal";

  const ua = userAgent.toLowerCase();
  const device = /ipad|tablet|playbook|silk/i.test(ua)
    ? "Tablet"
    : /mobile|iphone|android.*mobile|windows phone/i.test(ua)
      ? "Mobile"
      : "Desktop";

  const browser = ua.includes("edg/")
    ? "Edge"
    : ua.includes("opr/") || ua.includes("opera")
      ? "Opera"
      : ua.includes("firefox/")
        ? "Firefox"
        : ua.includes("chrome/") || ua.includes("crios/")
          ? "Chrome"
          : ua.includes("safari/")
            ? "Safari"
            : "Browser";

  return `${device} · ${browser}`;
}
