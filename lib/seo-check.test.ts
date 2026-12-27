import { describe, expect, it } from "bun:test";
import {
  isBlockedIpAddress,
  runSafeSeoCheck,
  validatePublicTargetUrl,
} from "./seo-check";

describe("anti-SSRF IP and URL validation", () => {
  it("blocks private, loopback, link-local, metadata, and IPv4-mapped private IPs", () => {
    const blocked = [
      "127.0.0.1",
      "10.0.0.1",
      "172.16.0.1",
      "172.31.255.255",
      "192.168.1.10",
      "169.254.169.254",
      "100.64.0.1",
      "0.0.0.0",
      "224.0.0.1",
      "::1",
      "::",
      "fc00::1",
      "fd12:3456::1",
      "fe80::1",
      "::ffff:127.0.0.1",
      "::ffff:169.254.169.254",
      "::ffff:a9fe:a9fe",
      "not-an-ip",
    ];
    for (const ip of blocked) {
      expect(isBlockedIpAddress(ip)).toBe(true);
    }

    expect(isBlockedIpAddress("1.1.1.1")).toBe(false);
    expect(isBlockedIpAddress("8.8.8.8")).toBe(false);
    expect(isBlockedIpAddress("2606:4700:4700::1111")).toBe(false);
  });

  it("blocks local domains, credentials, non-standard ports, and private IPs in URLs", () => {
    const unsafeUrls = [
      "http://localhost",
      "http://sub.localhost",
      "http://printer.local",
      "http://metadata.google.internal",
      "http://127.0.0.1",
      "http://169.254.169.254/latest/meta-data",
      "http://[::1]/admin",
      "https://user:pass@aldera.tech",
      "https://aldera.tech:8443",
      "ftp://aldera.tech",
      "javascript:alert(1)",
      "intranet",
    ];
    for (const url of unsafeUrls) {
      expect(validatePublicTargetUrl(url).ok).toBe(false);
    }

    const okRes = validatePublicTargetUrl("aldera.tech/about");
    expect(okRes.ok).toBe(true);
    if (okRes.ok) {
      expect(okRes.url.toString()).toBe("https://aldera.tech/about");
    }
  });

  it("blocks DNS rebinding to private IPs and redirects to cloud metadata", async () => {
    const privateDns = await runSafeSeoCheck("https://evil.example.com", {
      lookup: async () => [{ address: "10.0.0.12" }],
      fetcher: (async () => {
        throw new Error("should not fetch private IP");
      }) as unknown as typeof fetch,
    });
    expect(privateDns.ok).toBe(false);
    if (!privateDns.ok) expect(privateDns.status).toBe(400);

    const redirectSsrf = await runSafeSeoCheck("https://public.example.com", {
      lookup: async () => [{ address: "93.184.216.34" }],
      fetcher: (async () =>
        new Response(null, {
          status: 302,
          headers: { location: "http://169.254.169.254/latest/meta-data" },
        })) as unknown as typeof fetch,
    });
    expect(redirectSsrf.ok).toBe(false);
    if (!redirectSsrf.ok) expect(redirectSsrf.status).toBe(400);
  });

  it("rejects non-HTML responses and parses valid public HTML pages", async () => {
    const nonHtml = await runSafeSeoCheck(
      "https://public.example.com/file.pdf",
      {
        lookup: async () => [{ address: "93.184.216.34" }],
        fetcher: (async () =>
          new Response("%PDF-1.7", {
            status: 200,
            headers: { "content-type": "application/pdf" },
          })) as unknown as typeof fetch,
      }
    );
    expect(nonHtml.ok).toBe(false);
    if (!nonHtml.ok) expect(nonHtml.status).toBe(422);

    const html = `<!doctype html><html lang="id"><head>
      <title>Aldera Tech — Studio Rekayasa Perangkat Lunak</title>
      <meta name="description" content="Mitra teknologi untuk membangun website cepat, aplikasi mobile, dan sistem enterprise kustom bagi bisnis modern di Indonesia." />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <link rel="canonical" href="https://aldera.tech/" />
      <meta property="og:title" content="Aldera Tech" />
      <meta property="og:description" content="Partner teknologi untuk bisnis modern." />
      <meta property="og:image" content="/og.png" />
      <script type="application/ld+json">{"@type":"Organization"}</script>
    </head><body><h1>Aldera Tech</h1><h2>Layanan</h2><img src="/a.png" alt="Logo" /></body></html>`;

    const success = await runSafeSeoCheck("https://aldera.tech/", {
      lookup: async () => [{ address: "93.184.216.34" }],
      fetcher: (async () =>
        new Response(html, {
          status: 200,
          headers: { "content-type": "text/html; charset=utf-8" },
        })) as unknown as typeof fetch,
    });
    expect(success.ok).toBe(true);
    if (success.ok) {
      expect(success.report.score).toBe(100);
      expect(success.report.ogImage).toBe("https://aldera.tech/og.png");
      expect(success.report.h1Count).toBe(1);
    }
  });
});
