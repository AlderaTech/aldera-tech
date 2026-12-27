import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { getFreeToolBySlug } from "@/app/(public)/tools/_data/tools-registry";
import { prisma } from "@/lib/prisma";
import { checkRateLimit } from "@/lib/rate-limit";
import {
  deriveFallbackVisitorId,
  extractRequestClientIp,
} from "@/lib/tool-usage";
import { toolUsageTrackSchema } from "@/lib/validations/free-tools";

const VIEW_DEDUP_WINDOW_MS = 5 * 60 * 1000;

export async function POST(request: Request) {
  const ip = extractRequestClientIp(request);
  const rateKey = ip ?? "anonymous";
  const limit = checkRateLimit(`tool:usage:${rateKey}`, 60, 60);
  if (!limit.allowed) {
    return NextResponse.json(
      { ok: false, error: "Terlalu banyak permintaan pelacakan." },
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
      { ok: false, error: "Payload pelacakan harus berupa JSON valid." },
      { status: 400 }
    );
  }

  const parsed = toolUsageTrackSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: parsed.error.issues[0]?.message ?? "Data pelacakan tidak valid.",
      },
      { status: 400 }
    );
  }

  const tool = getFreeToolBySlug(parsed.data.toolSlug);
  if (!tool) {
    return NextResponse.json(
      { ok: false, error: "Tool tidak ditemukan." },
      { status: 400 }
    );
  }

  const userAgent =
    request.headers.get("user-agent")?.trim().slice(0, 255) ?? null;

  let userId: string | null = null;
  try {
    const session = await auth();
    userId = session?.user?.id ?? null;
  } catch {
    userId = null;
  }

  const visitorId =
    parsed.data.visitorId ??
    (userId
      ? `usr_${userId.slice(0, 24)}`
      : deriveFallbackVisitorId(ip, userAgent));

  try {
    if (parsed.data.eventType === "VIEW") {
      const recentWindow = new Date(Date.now() - VIEW_DEDUP_WINDOW_MS);
      const existingView = await prisma.toolUsageLog.findFirst({
        where: {
          toolSlug: tool.slug,
          eventType: "VIEW",
          visitorId,
          createdAt: { gte: recentWindow },
        },
        select: { id: true },
      });

      if (existingView) {
        return NextResponse.json({ ok: true, recorded: false });
      }
    }

    await prisma.toolUsageLog.create({
      data: {
        toolSlug: tool.slug,
        toolCategory: tool.category,
        eventType: parsed.data.eventType,
        userId,
        visitorId,
        ip,
        userAgent,
      },
    });

    return NextResponse.json({ ok: true, recorded: true }, { status: 201 });
  } catch {
    // Tracking failure must never disrupt public free tools
    return NextResponse.json({ ok: true, recorded: false });
  }
}
