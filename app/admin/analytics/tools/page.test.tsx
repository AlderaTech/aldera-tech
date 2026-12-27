import { beforeEach, describe, expect, it } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { ADMIN_ROUTES } from "@/lib/routes";
import { installAdminPageMocks } from "../../_test-utils/page-mocks";

const testContext = installAdminPageMocks(ADMIN_ROUTES.toolsUsage);
const { default: AdminToolsUsagePage } = await import("./page");

describe("Antarmuka admin pemantauan tools gratis", () => {
  beforeEach(() => {
    testContext.query("toolUsageLog", "findMany").mockReset();
    testContext.query("toolUsageLog", "count").mockReset();
    testContext
      .query("toolUsageLog", "findMany")
      .mockImplementation(async () => []);
    testContext
      .query("toolUsageLog", "count")
      .mockImplementation(async () => 0);
  });

  it("merender header, KPI, peringkat tools paling ramai, dan tabel riwayat pengguna", async () => {
    const sampleDate = new Date("2026-12-27T08:00:00Z");
    testContext
      .query("toolUsageLog", "findMany")
      .mockImplementationOnce(async () => [
        {
          toolSlug: "hapus-latar-foto",
          eventType: "USE",
          userId: "u-client-1",
          visitorId: "vid_12345678",
          createdAt: sampleDate,
        },
        {
          toolSlug: "hapus-latar-foto",
          eventType: "VIEW",
          userId: null,
          visitorId: "vid_abcdef12",
          createdAt: sampleDate,
        },
      ])
      .mockImplementationOnce(async () => [
        {
          id: "log-1",
          toolSlug: "hapus-latar-foto",
          toolCategory: "media",
          eventType: "USE",
          visitorId: "vid_12345678",
          ip: "203.0.113.15",
          userAgent: "Mozilla/5.0 Chrome/126.0.0.0 Safari/537.36",
          createdAt: sampleDate,
          user: {
            id: "u-client-1",
            name: "Budi Santoso",
            email: "budi@klien.id",
            roles: ["CLIENT"],
          },
        },
      ]);
    testContext
      .query("toolUsageLog", "count")
      .mockImplementationOnce(async () => 1);

    const html = renderToStaticMarkup(
      await AdminToolsUsagePage({ searchParams: Promise.resolve({}) })
    );

    expect(html).toContain("Pemantauan Tools Gratis");
    expect(html).toContain("data-admin-page-header");
    expect(html).toContain("Peringkat Tools Paling Ramai");
    expect(html).toContain("Riwayat Pengguna Tools Gratis");
    expect(html).toContain("Budi Santoso");
    expect(html).toContain("budi@klien.id");
    expect(html).toContain("Hapus Latar Foto");
    expect(html).not.toContain("undefined");
  });

  it("tidak menjalankan mutasi database saat halaman dibuka", async () => {
    await AdminToolsUsagePage({ searchParams: Promise.resolve({}) });

    expect(testContext.query("toolUsageLog", "create")).not.toHaveBeenCalled();
    expect(testContext.query("toolUsageLog", "update")).not.toHaveBeenCalled();
    expect(testContext.query("toolUsageLog", "delete")).not.toHaveBeenCalled();
  });
});
