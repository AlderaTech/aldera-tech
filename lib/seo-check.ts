import { lookup as dnsLookup } from "node:dns/promises";
import { isIP } from "node:net";
import { analyzeSeoHtml, type SeoAuditReport } from "@/lib/seo-html-analyzer";

const MAX_REDIRECTS = 3;
const FETCH_TIMEOUT_MS = 6000;
const MAX_HTML_BYTES = 1.5 * 1024 * 1024;
const ALLOWED_PORTS = new Set(["", "80", "443"]);

function isBlockedIpv4(ip: string): boolean {
  const parts = ip.split(".").map((segment) => Number.parseInt(segment, 10));
  if (
    parts.length !== 4 ||
    parts.some((n) => !Number.isInteger(n) || n < 0 || n > 255)
  ) {
    return true;
  }
  const [a, b, c] = parts;
  if (a === 0 || a === 10 || a === 127) return true;
  if (a === 100 && b >= 64 && b <= 127) return true; // CGNAT
  if (a === 169 && b === 254) return true; // Link-local / cloud metadata
  if (a === 172 && b >= 16 && b <= 31) return true; // RFC1918
  if (a === 192 && b === 168) return true; // RFC1918
  if (a === 192 && b === 0 && (c === 0 || c === 2)) return true;
  if (a === 198 && (b === 18 || b === 19)) return true; // Benchmark
  if (a === 198 && b === 51 && c === 100) return true;
  if (a === 203 && b === 0 && c === 113) return true;
  if (a >= 224) return true; // Multicast & reserved
  return false;
}

function expandIpv6Hextets(ip: string): number[] | null {
  const lowered = ip.toLowerCase();
  const mappedDotted = lowered.match(/^(.*):(\d+\.\d+\.\d+\.\d+)$/);
  let normalized = lowered;
  if (mappedDotted) {
    const octets = mappedDotted[2]
      .split(".")
      .map((n) => Number.parseInt(n, 10));
    if (
      octets.length !== 4 ||
      octets.some((n) => Number.isNaN(n) || n < 0 || n > 255)
    ) {
      return null;
    }
    const hi = ((octets[0] << 8) | octets[1]).toString(16);
    const lo = ((octets[2] << 8) | octets[3]).toString(16);
    normalized = `${mappedDotted[1]}:${hi}:${lo}`;
  }

  const doubleColonParts = normalized.split("::");
  if (doubleColonParts.length > 2) return null;

  const left = doubleColonParts[0]
    ? doubleColonParts[0].split(":").filter(Boolean)
    : [];
  const right =
    doubleColonParts.length === 2 && doubleColonParts[1]
      ? doubleColonParts[1].split(":").filter(Boolean)
      : [];

  const missing = 8 - (left.length + right.length);
  if (doubleColonParts.length === 1 && missing !== 0) return null;
  if (doubleColonParts.length === 2 && missing < 1) return null;

  const full = [
    ...left,
    ...Array.from({ length: Math.max(0, missing) }, () => "0"),
    ...right,
  ];
  if (full.length !== 8) return null;

  const values = full.map((h) => Number.parseInt(h, 16));
  if (values.some((n) => Number.isNaN(n) || n < 0 || n > 0xffff)) return null;
  return values;
}

export function isBlockedIpAddress(rawIp: string): boolean {
  const cleaned = rawIp
    .trim()
    .replace(/^\[|\]$/g, "")
    .split("%")[0]
    .toLowerCase();
  const version = isIP(cleaned);
  if (version === 4) return isBlockedIpv4(cleaned);
  if (version !== 6) return true;

  const hextets = expandIpv6Hextets(cleaned);
  if (!hextets) return true;

  const isAllZero = hextets.every((h) => h === 0);
  const isLoopback =
    hextets.slice(0, 7).every((h) => h === 0) && hextets[7] === 1;
  if (isAllZero || isLoopback) return true;

  // IPv4-mapped IPv6 ::ffff:a.b.c.d
  const isIpv4Mapped =
    hextets.slice(0, 5).every((h) => h === 0) && hextets[5] === 0xffff;
  if (isIpv4Mapped) {
    const ipv4 = [
      hextets[6] >> 8,
      hextets[6] & 0xff,
      hextets[7] >> 8,
      hextets[7] & 0xff,
    ].join(".");
    return isBlockedIpv4(ipv4);
  }

  const first = hextets[0];
  if ((first & 0xfe00) === 0xfc00) return true; // fc00::/7 ULA
  if ((first & 0xffc0) === 0xfe80) return true; // fe80::/10 link-local
  if ((first & 0xffc0) === 0xfec0) return true; // fec0::/10 site-local
  if ((first & 0xff00) === 0xff00) return true; // ff00::/8 multicast
  if (first === 0x2001 && hextets[1] === 0x0db8) return true; // documentation
  return false;
}

export function validatePublicTargetUrl(
  rawUrl: string
): { ok: true; url: URL } | { ok: false; error: string } {
  const trimmed = rawUrl.trim();
  if (!trimmed || trimmed.length > 2048 || /[\r\n\t\0]/.test(trimmed)) {
    return { ok: false, error: "Format URL tidak valid." };
  }

  const withProtocol = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;

  let parsed: URL;
  try {
    parsed = new URL(withProtocol);
  } catch {
    return {
      ok: false,
      error: "Format URL tidak valid. Contoh: https://aldera.tech",
    };
  }

  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    return { ok: false, error: "Hanya URL HTTP dan HTTPS yang diizinkan." };
  }
  if (parsed.username || parsed.password) {
    return {
      ok: false,
      error: "URL tidak boleh menyertakan kredensial login.",
    };
  }
  if (!ALLOWED_PORTS.has(parsed.port)) {
    return {
      ok: false,
      error: "Hanya port standar HTTP (80) dan HTTPS (443) yang didukung.",
    };
  }

  const host = parsed.hostname.toLowerCase().replace(/\.$/, "");
  const unbracketed = host.replace(/^\[|\]$/g, "");
  if (
    !unbracketed ||
    unbracketed === "localhost" ||
    unbracketed.endsWith(".localhost") ||
    unbracketed.endsWith(".local") ||
    unbracketed.endsWith(".internal") ||
    unbracketed.endsWith(".home.arpa")
  ) {
    return {
      ok: false,
      error: "Alamat lokal atau internal tidak dapat diperiksa.",
    };
  }

  const ipVersion = isIP(unbracketed);
  if (ipVersion !== 0) {
    if (isBlockedIpAddress(unbracketed)) {
      return {
        ok: false,
        error: "Alamat IP privat atau lokal tidak diperbolehkan.",
      };
    }
    return { ok: true, url: parsed };
  }

  if (!unbracketed.includes(".")) {
    return {
      ok: false,
      error:
        "Masukkan nama domain publik lengkap (contoh: https://aldera.tech).",
    };
  }

  return { ok: true, url: parsed };
}

export type SeoCheckDeps = {
  lookup?: (hostname: string) => Promise<Array<{ address: string }>>;
  fetcher?: typeof fetch;
};

async function assertPublicDns(
  hostname: string,
  lookup: (hostname: string) => Promise<Array<{ address: string }>>
): Promise<{ ok: true } | { ok: false; error: string }> {
  const unbracketed = hostname.replace(/^\[|\]$/g, "");
  if (isIP(unbracketed) !== 0) {
    return isBlockedIpAddress(unbracketed)
      ? { ok: false, error: "Alamat IP privat atau lokal tidak diperbolehkan." }
      : { ok: true };
  }

  try {
    const records = await lookup(unbracketed);
    if (!records || records.length === 0) {
      return {
        ok: false,
        error: "Domain tidak ditemukan (DNS gagal diakses).",
      };
    }
    for (const record of records) {
      if (isBlockedIpAddress(record.address)) {
        return {
          ok: false,
          error:
            "Domain mengarah ke alamat jaringan privat yang tidak diizinkan.",
        };
      }
    }
    return { ok: true };
  } catch {
    return {
      ok: false,
      error: "Domain tidak dapat dijangkau atau tidak ditemukan di DNS.",
    };
  }
}

async function readResponseTextWithLimit(
  response: Response,
  maxBytes: number
): Promise<string> {
  const contentLength = Number(response.headers.get("content-length") ?? "0");
  if (Number.isFinite(contentLength) && contentLength > maxBytes) {
    throw new Error(
      "Ukuran halaman HTML terlalu besar untuk dianalisis (maks. 1,5 MB)."
    );
  }

  const reader = response.body?.getReader();
  if (!reader) {
    const text = await response.text();
    if (text.length > maxBytes) {
      throw new Error(
        "Ukuran halaman HTML terlalu besar untuk dianalisis (maks. 1,5 MB)."
      );
    }
    return text;
  }

  const chunks: Uint8Array[] = [];
  let total = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    if (!value) continue;
    total += value.byteLength;
    if (total > maxBytes) {
      await reader.cancel();
      throw new Error(
        "Ukuran halaman HTML terlalu besar untuk dianalisis (maks. 1,5 MB)."
      );
    }
    chunks.push(value);
  }

  const combined = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    combined.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return new TextDecoder("utf-8", { fatal: false }).decode(combined);
}

export type RunSeoCheckResult =
  | { ok: true; report: SeoAuditReport }
  | { ok: false; status: number; error: string };

export async function runSafeSeoCheck(
  rawUrl: string,
  deps: SeoCheckDeps = {}
): Promise<RunSeoCheckResult> {
  const lookup =
    deps.lookup ?? ((host: string) => dnsLookup(host, { all: true }));
  const fetcher = deps.fetcher ?? fetch;

  const initial = validatePublicTargetUrl(rawUrl);
  if (!initial.ok) {
    return { ok: false, status: 400, error: initial.error };
  }

  let currentUrl = initial.url;
  const startedAt = Date.now();

  for (let hop = 0; hop <= MAX_REDIRECTS; hop += 1) {
    const dnsCheck = await assertPublicDns(currentUrl.hostname, lookup);
    if (!dnsCheck.ok) {
      return { ok: false, status: 400, error: dnsCheck.error };
    }

    let response: Response;
    try {
      response = await fetcher(currentUrl.toString(), {
        method: "GET",
        redirect: "manual",
        signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
        headers: {
          "User-Agent":
            "AlderaSeoAuditBot/1.0 (+https://aldera.tech/tools/cek-seo-website)",
          Accept: "text/html,application/xhtml+xml;q=0.9,*/*;q=0.1",
        },
      });
    } catch (error) {
      const timedOut =
        error instanceof Error &&
        (error.name === "TimeoutError" || error.name === "AbortError");
      return {
        ok: false,
        status: 502,
        error: timedOut
          ? "Server website tujuan terlalu lambat merespons (timeout 6 detik)."
          : "Tidak dapat terhubung ke website tujuan. Periksa URL atau firewall situs.",
      };
    }

    if (response.status >= 300 && response.status < 400) {
      const location = response.headers.get("location");
      if (!location || hop === MAX_REDIRECTS) {
        return {
          ok: false,
          status: 422,
          error: "Terlalu banyak redirect pada URL tujuan.",
        };
      }
      let nextUrlString: string;
      try {
        nextUrlString = new URL(location, currentUrl).toString();
      } catch {
        return {
          ok: false,
          status: 422,
          error: "Tujuan redirect tidak valid.",
        };
      }
      const nextCheck = validatePublicTargetUrl(nextUrlString);
      if (!nextCheck.ok) {
        return { ok: false, status: 400, error: nextCheck.error };
      }
      currentUrl = nextCheck.url;
      continue;
    }

    const contentType = (
      response.headers.get("content-type") ?? ""
    ).toLowerCase();
    if (
      contentType &&
      !contentType.includes("text/html") &&
      !contentType.includes("application/xhtml")
    ) {
      return {
        ok: false,
        status: 422,
        error: "URL tujuan tidak mengembalikan halaman HTML.",
      };
    }

    let html: string;
    try {
      html = await readResponseTextWithLimit(response, MAX_HTML_BYTES);
    } catch (error) {
      return {
        ok: false,
        status: 422,
        error:
          error instanceof Error
            ? error.message
            : "Gagal membaca konten HTML halaman.",
      };
    }

    const elapsedMs = Math.max(1, Date.now() - startedAt);
    const report = analyzeSeoHtml(
      html,
      currentUrl.toString(),
      response.status,
      elapsedMs
    );
    return { ok: true, report };
  }

  return {
    ok: false,
    status: 422,
    error: "Tidak dapat menyelesaikan analisis URL tujuan.",
  };
}
