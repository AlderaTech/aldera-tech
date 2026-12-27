import { describe, expect, it } from "bun:test";
import {
  formatGuestLabel,
  parseDeviceSummary,
  resolveUsageRangeStart,
} from "@/lib/tool-usage";
import {
  buildToolRankingsAndSummary,
  normalizeToolUsageFilters,
  type ToolUsageStatRecord,
} from "./tools-usage";

describe("admin tools usage helpers & ranking aggregation", () => {
  const sampleRecords: ToolUsageStatRecord[] = [
    {
      toolSlug: "hapus-latar-foto",
      eventType: "VIEW",
      userId: "user-1",
      visitorId: "vid-u1",
      createdAt: new Date("2026-12-26T09:00:00Z"),
    },
    {
      toolSlug: "hapus-latar-foto",
      eventType: "USE",
      userId: "user-1",
      visitorId: "vid-u1",
      createdAt: new Date("2026-12-26T09:05:00Z"),
    },
    {
      toolSlug: "hapus-latar-foto",
      eventType: "USE",
      userId: null,
      visitorId: "vid-guest-a",
      createdAt: new Date("2026-12-27T08:00:00Z"),
    },
    {
      toolSlug: "cek-seo-website",
      eventType: "USE",
      userId: null,
      visitorId: "vid-guest-b",
      createdAt: new Date("2026-12-27T10:30:00Z"),
    },
  ];

  it("ranks tools by popularity, least used, and most recently used accurately", () => {
    const popular = buildToolRankingsAndSummary(sampleRecords, {
      category: "ALL",
      sort: "popular",
    });

    expect(popular.rankings.length).toBe(11);
    expect(popular.rankings[0]?.slug).toBe("hapus-latar-foto");
    expect(popular.rankings[0]?.totalEvents).toBe(3);
    expect(popular.rankings[0]?.useCount).toBe(2);
    expect(popular.rankings[0]?.viewCount).toBe(1);
    expect(popular.rankings[0]?.uniqueVisitors).toBe(2);
    expect(popular.rankings[0]?.registeredUsers).toBe(1);
    expect(popular.rankings[0]?.guestVisitors).toBe(1);

    expect(popular.summary.totalEvents).toBe(4);
    expect(popular.summary.useEvents).toBe(3);
    expect(popular.summary.viewEvents).toBe(1);
    expect(popular.summary.uniqueVisitors).toBe(3);
    expect(popular.summary.registeredUsers).toBe(1);
    expect(popular.summary.guestVisitors).toBe(2);
    expect(popular.summary.topTool?.slug).toBe("hapus-latar-foto");

    const recent = buildToolRankingsAndSummary(sampleRecords, {
      category: "ALL",
      sort: "recent",
    });
    expect(recent.rankings[0]?.slug).toBe("cek-seo-website");
    expect(recent.rankings[1]?.slug).toBe("hapus-latar-foto");

    const least = buildToolRankingsAndSummary(sampleRecords, {
      category: "media",
      sort: "least",
    });
    expect(least.rankings.length).toBe(3);
    expect(least.rankings[0]?.totalEvents).toBe(0);
    expect(least.rankings[least.rankings.length - 1]?.slug).toBe(
      "hapus-latar-foto"
    );
  });

  it("normalizes filters safely and formats device/guest labels", () => {
    const normalized = normalizeToolUsageFilters({
      category: "media",
      tool: "invalid-slug",
      userType: "registered",
      event: "use",
      range: "7d",
      sort: "recent",
      page: "2",
    });
    expect(normalized).toEqual({
      q: "",
      tool: "ALL",
      category: "media",
      userType: "REGISTERED",
      event: "USE",
      range: "7d",
      sort: "recent",
      page: 2,
    });

    expect(
      parseDeviceSummary(
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/126.0.0.0 Safari/537.36"
      )
    ).toBe("Desktop · Chrome");
    expect(
      parseDeviceSummary(
        "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148 Safari/604.1"
      )
    ).toBe("Mobile · Safari");
    expect(formatGuestLabel("vid_ab12cd3456")).toBe("Tamu #AB12CD");
    expect(resolveUsageRangeStart("all")).toBeUndefined();
    expect(resolveUsageRangeStart("today")).toBeInstanceOf(Date);
  });
});
