import type { Prisma, Role, ToolUsageEvent } from "@prisma/client";
import {
  FREE_TOOLS,
  getCategoryLabel,
  getFreeToolBySlug,
  TOOL_CATEGORIES,
  type ToolCategoryId,
} from "@/app/(public)/tools/_data/tools-registry";
import { parsePage } from "@/lib/pagination";
import { prisma } from "@/lib/prisma";
import { safeDb } from "@/lib/safe-db";
import {
  formatGuestLabel,
  normalizeUsageEventFilter,
  normalizeUsageRange,
  normalizeUsageSort,
  normalizeUsageUserType,
  parseDeviceSummary,
  resolveUsageRangeStart,
  type ToolUsageEventFilter,
  type ToolUsageRange,
  type ToolUsageSort,
  type ToolUsageUserType,
} from "@/lib/tool-usage";

const PAGE_SIZE = 20;
const STATS_SCAN_LIMIT = 25_000;

export type ToolUsageRawSearchParams = {
  q?: string;
  tool?: string;
  category?: string;
  userType?: string;
  event?: string;
  range?: string;
  sort?: string;
  page?: string;
};

export type NormalizedToolUsageFilters = {
  q: string;
  tool: string;
  category: string;
  userType: ToolUsageUserType;
  event: ToolUsageEventFilter;
  range: ToolUsageRange;
  sort: ToolUsageSort;
  page: number;
};

export type ToolUsageStatRecord = {
  toolSlug: string;
  eventType: ToolUsageEvent;
  userId: string | null;
  visitorId: string;
  createdAt: Date;
};

export type ToolRankingItem = {
  slug: string;
  shortTitle: string;
  title: string;
  category: ToolCategoryId;
  categoryLabel: string;
  totalEvents: number;
  useCount: number;
  viewCount: number;
  uniqueVisitors: number;
  registeredUsers: number;
  guestVisitors: number;
  lastUsedAt: Date | null;
};

export type ToolUsageRow = {
  id: string;
  toolSlug: string;
  toolTitle: string;
  toolCategoryLabel: string;
  eventType: ToolUsageEvent;
  createdAt: Date;
  visitorId: string;
  guestLabel: string;
  ip: string | null;
  deviceSummary: string;
  user: {
    id: string;
    name: string;
    email: string;
    roles: Role[];
  } | null;
};

export type AdminToolsUsageSummary = {
  totalEvents: number;
  useEvents: number;
  viewEvents: number;
  uniqueVisitors: number;
  registeredUsers: number;
  guestVisitors: number;
  topTool: {
    slug: string;
    shortTitle: string;
    totalEvents: number;
    uniqueVisitors: number;
  } | null;
};

export type AdminToolsUsageData = {
  filters: NormalizedToolUsageFilters;
  summary: AdminToolsUsageSummary;
  rankings: ToolRankingItem[];
  logs: ToolUsageRow[];
  totalLogCount: number;
  page: number;
  pageSize: number;
};

const VALID_CATEGORY_IDS = new Set<string>(TOOL_CATEGORIES.map((c) => c.id));

export function normalizeToolUsageFilters(
  raw: ToolUsageRawSearchParams
): NormalizedToolUsageFilters {
  const categoryCandidate = raw.category?.trim().toLowerCase() ?? "";
  const category = VALID_CATEGORY_IDS.has(categoryCandidate)
    ? categoryCandidate
    : "ALL";

  const toolCandidate = raw.tool?.trim().toLowerCase() ?? "";
  const tool = getFreeToolBySlug(toolCandidate) ? toolCandidate : "ALL";

  return {
    q: raw.q?.trim() ?? "",
    tool,
    category,
    userType: normalizeUsageUserType(raw.userType),
    event: normalizeUsageEventFilter(raw.event),
    range: normalizeUsageRange(raw.range),
    sort: normalizeUsageSort(raw.sort),
    page: parsePage(raw.page),
  };
}

export function buildToolRankingsAndSummary(
  records: readonly ToolUsageStatRecord[],
  options: { category: string; sort: ToolUsageSort }
): {
  summary: AdminToolsUsageSummary;
  rankings: ToolRankingItem[];
} {
  const eligibleTools =
    options.category !== "ALL"
      ? FREE_TOOLS.filter((t) => t.category === options.category)
      : FREE_TOOLS;

  type Bucket = {
    totalEvents: number;
    useCount: number;
    viewCount: number;
    uniqueKeys: Set<string>;
    registeredIds: Set<string>;
    guestIds: Set<string>;
    lastUsedAt: Date | null;
  };

  const buckets = new Map<string, Bucket>();
  for (const tool of eligibleTools) {
    buckets.set(tool.slug, {
      totalEvents: 0,
      useCount: 0,
      viewCount: 0,
      uniqueKeys: new Set(),
      registeredIds: new Set(),
      guestIds: new Set(),
      lastUsedAt: null,
    });
  }

  let totalEvents = 0;
  let useEvents = 0;
  let viewEvents = 0;
  const globalUnique = new Set<string>();
  const globalRegistered = new Set<string>();
  const globalGuests = new Set<string>();

  for (const row of records) {
    const bucket = buckets.get(row.toolSlug);
    if (!bucket) continue;

    totalEvents += 1;
    bucket.totalEvents += 1;

    if (row.eventType === "USE") {
      useEvents += 1;
      bucket.useCount += 1;
    } else {
      viewEvents += 1;
      bucket.viewCount += 1;
    }

    const identityKey = row.userId ? `u:${row.userId}` : `v:${row.visitorId}`;
    bucket.uniqueKeys.add(identityKey);
    globalUnique.add(identityKey);

    if (row.userId) {
      bucket.registeredIds.add(row.userId);
      globalRegistered.add(row.userId);
    } else {
      bucket.guestIds.add(row.visitorId);
      globalGuests.add(row.visitorId);
    }

    if (!bucket.lastUsedAt || row.createdAt > bucket.lastUsedAt) {
      bucket.lastUsedAt = row.createdAt;
    }
  }

  const rankings: ToolRankingItem[] = eligibleTools.map((tool) => {
    const bucket = buckets.get(tool.slug)!;
    return {
      slug: tool.slug,
      shortTitle: tool.shortTitle,
      title: tool.title,
      category: tool.category,
      categoryLabel: getCategoryLabel(tool.category),
      totalEvents: bucket.totalEvents,
      useCount: bucket.useCount,
      viewCount: bucket.viewCount,
      uniqueVisitors: bucket.uniqueKeys.size,
      registeredUsers: bucket.registeredIds.size,
      guestVisitors: bucket.guestIds.size,
      lastUsedAt: bucket.lastUsedAt,
    };
  });

  const mostPopular = [...rankings].sort(
    (a, b) =>
      b.totalEvents - a.totalEvents ||
      b.useCount - a.useCount ||
      b.uniqueVisitors - a.uniqueVisitors ||
      a.shortTitle.localeCompare(b.shortTitle)
  )[0];

  rankings.sort((a, b) => {
    if (options.sort === "least") {
      return (
        a.totalEvents - b.totalEvents ||
        a.useCount - b.useCount ||
        a.shortTitle.localeCompare(b.shortTitle)
      );
    }
    if (options.sort === "recent") {
      const aTime = a.lastUsedAt?.getTime() ?? -1;
      const bTime = b.lastUsedAt?.getTime() ?? -1;
      return (
        bTime - aTime ||
        b.totalEvents - a.totalEvents ||
        a.shortTitle.localeCompare(b.shortTitle)
      );
    }
    return (
      b.totalEvents - a.totalEvents ||
      b.useCount - a.useCount ||
      b.uniqueVisitors - a.uniqueVisitors ||
      a.shortTitle.localeCompare(b.shortTitle)
    );
  });

  return {
    summary: {
      totalEvents,
      useEvents,
      viewEvents,
      uniqueVisitors: globalUnique.size,
      registeredUsers: globalRegistered.size,
      guestVisitors: globalGuests.size,
      topTool:
        mostPopular && mostPopular.totalEvents > 0
          ? {
              slug: mostPopular.slug,
              shortTitle: mostPopular.shortTitle,
              totalEvents: mostPopular.totalEvents,
              uniqueVisitors: mostPopular.uniqueVisitors,
            }
          : null,
    },
    rankings,
  };
}

export async function getAdminToolsUsage(
  rawParams: ToolUsageRawSearchParams
): Promise<AdminToolsUsageData> {
  const filters = normalizeToolUsageFilters(rawParams);
  const rangeStart = resolveUsageRangeStart(filters.range);

  const baseWhere: Prisma.ToolUsageLogWhereInput = {};
  if (rangeStart) {
    baseWhere.createdAt = { gte: rangeStart };
  }
  if (filters.category !== "ALL") {
    baseWhere.toolCategory = filters.category;
  }
  if (filters.userType === "REGISTERED") {
    baseWhere.userId = { not: null };
  } else if (filters.userType === "GUEST") {
    baseWhere.userId = null;
  }
  if (filters.event !== "ALL") {
    baseWhere.eventType = filters.event;
  }

  const logWhere: Prisma.ToolUsageLogWhereInput = { ...baseWhere };
  if (filters.tool !== "ALL") {
    logWhere.toolSlug = filters.tool;
  }

  if (filters.q) {
    const qLower = filters.q.toLowerCase();
    const matchedSlugs = FREE_TOOLS.filter(
      (t) =>
        t.slug.includes(qLower) ||
        t.title.toLowerCase().includes(qLower) ||
        t.shortTitle.toLowerCase().includes(qLower)
    ).map((t) => t.slug);

    logWhere.OR = [
      { user: { name: { contains: filters.q, mode: "insensitive" } } },
      { user: { email: { contains: filters.q, mode: "insensitive" } } },
      { visitorId: { contains: filters.q, mode: "insensitive" } },
      { ip: { contains: filters.q, mode: "insensitive" } },
      { toolSlug: { contains: filters.q, mode: "insensitive" } },
      ...(matchedSlugs.length > 0 ? [{ toolSlug: { in: matchedSlugs } }] : []),
    ];
  }

  const [statRows, rawLogs, totalLogCount] = await safeDb(
    async () =>
      await Promise.all([
        prisma.toolUsageLog.findMany({
          where: baseWhere,
          orderBy: { createdAt: "desc" },
          take: STATS_SCAN_LIMIT,
          select: {
            toolSlug: true,
            eventType: true,
            userId: true,
            visitorId: true,
            createdAt: true,
          },
        }),
        prisma.toolUsageLog.findMany({
          where: logWhere,
          orderBy: { createdAt: "desc" },
          skip: (filters.page - 1) * PAGE_SIZE,
          take: PAGE_SIZE,
          include: {
            user: {
              select: { id: true, name: true, email: true, roles: true },
            },
          },
        }),
        prisma.toolUsageLog.count({ where: logWhere }),
      ]),
    [[], [], 0]
  );

  const { summary, rankings } = buildToolRankingsAndSummary(statRows, {
    category: filters.category,
    sort: filters.sort,
  });

  const logs: ToolUsageRow[] = rawLogs.map((row) => {
    const tool = getFreeToolBySlug(row.toolSlug);
    return {
      id: row.id,
      toolSlug: row.toolSlug,
      toolTitle: tool?.shortTitle ?? row.toolSlug,
      toolCategoryLabel: tool
        ? getCategoryLabel(tool.category)
        : row.toolCategory,
      eventType: row.eventType,
      createdAt: row.createdAt,
      visitorId: row.visitorId,
      guestLabel: formatGuestLabel(row.visitorId),
      ip: row.ip,
      deviceSummary: parseDeviceSummary(row.userAgent),
      user: row.user,
    };
  });

  return {
    filters,
    summary,
    rankings,
    logs,
    totalLogCount,
    page: filters.page,
    pageSize: PAGE_SIZE,
  };
}
