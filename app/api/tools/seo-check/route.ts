import { NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/rate-limit";
import { runSafeSeoCheck } from "@/lib/seo-check";
import { seoCheckRequestSchema } from "@/lib/validations/free-tools";

function extractClientKey(request: Request): string {
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp.slice(0, 64);
  const forwarded = request.headers
    .get("x-forwarded-for")
    ?.split(",")[0]
    ?.trim();
  if (forwarded) return forwarded.slice(0, 64);
  return "anonymous";
}

export async function POST(request: Request) {
  const clientKey = extractClientKey(request);
  const limit = checkRateLimit(`tool:seo-check:${clientKey}`, 15, 60);
  if (!limit.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Terlalu banyak permintaan pemeriksaan SEO. Tunggu sebentar lalu coba lagi.",
      },
      {
        status: 429,
        headers: limit.retryAfter
          ? { "Retry-After": String(limit.retryAfter) }
          : undefined,
      }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Body permintaan harus berupa JSON valid." },
      { status: 400 }
    );
  }

  const parsed = seoCheckRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error:
          parsed.error.issues[0]?.message ??
          "Masukkan URL website yang ingin diperiksa.",
      },
      { status: 400 }
    );
  }

  const result = await runSafeSeoCheck(parsed.data.url);
  if (!result.ok) {
    return NextResponse.json(
      { ok: false, error: result.error },
      { status: result.status }
    );
  }

  return NextResponse.json({ ok: true, report: result.report });
}
