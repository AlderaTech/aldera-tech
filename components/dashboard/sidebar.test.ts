import { describe, expect, it } from "bun:test";
import { isNavItemActive } from "@/components/dashboard/sidebar";
import {
  clientNavConfig,
  getAdminNavConfig,
  getClientNavConfig,
} from "@/lib/dashboard-nav";

import { ADMIN_ROUTES, DASHBOARD_ROUTES } from "@/lib/routes";

describe("Sidebar Navigation Active State (isNavItemActive)", () => {
  it("menghapus menu Pengaturan dari sidebar pengguna dan menjaga grup menu tetap bersih", () => {
    const hrefs = clientNavConfig.groups.flatMap((group) =>
      group.items.map((item) => item.href)
    );
    expect(clientNavConfig.footerItem).toBeUndefined();
    expect(hrefs).not.toContain("/dashboard/settings");
    expect(
      hrefs.filter((href) =>
        isNavItemActive(DASHBOARD_ROUTES.projects, href, hrefs)
      )
    ).toEqual([DASHBOARD_ROUTES.projects]);
  });

  it("menyembunyikan menu AI Relay saat jeda dan mengembalikannya saat aktif", () => {
    const disabledHrefs = getClientNavConfig(false).groups.flatMap((group) =>
      group.items.map((item) => item.href)
    );
    const enabledHrefs = getClientNavConfig(true).groups.flatMap((group) =>
      group.items.map((item) => item.href)
    );

    expect(disabledHrefs).not.toContain(DASHBOARD_ROUTES.aiRelay);
    expect(enabledHrefs).toContain(DASHBOARD_ROUTES.aiRelay);
  });

  const allHrefs = [
    ADMIN_ROUTES.home,
    ADMIN_ROUTES.analytics,
    ADMIN_ROUTES.toolsUsage,
    ADMIN_ROUTES.projects,
    ADMIN_ROUTES.orders,
    ADMIN_ROUTES.calculator,
    ADMIN_ROUTES.blog,
    ADMIN_ROUTES.blogCategories,
    ADMIN_ROUTES.portfolio,
    ADMIN_ROUTES.settings,
    DASHBOARD_ROUTES.home,
    DASHBOARD_ROUTES.projects,
  ];

  it("activates /admin/blog when visiting /admin/blog", () => {
    expect(isNavItemActive("/admin/blog", ADMIN_ROUTES.blog, allHrefs)).toBe(
      true
    );
    expect(
      isNavItemActive("/admin/blog", ADMIN_ROUTES.blogCategories, allHrefs)
    ).toBe(false);
  });

  it("activates /admin/blog/categories exclusively when visiting /admin/blog/categories (NO DOUBLE HIGHLIGHT)", () => {
    // Crucial bug fix verification:
    // /admin/blog should NOT be active when visiting /admin/blog/categories
    expect(
      isNavItemActive("/admin/blog/categories", ADMIN_ROUTES.blog, allHrefs)
    ).toBe(false);

    // /admin/blog/categories SHOULD be active
    expect(
      isNavItemActive(
        "/admin/blog/categories",
        ADMIN_ROUTES.blogCategories,
        allHrefs
      )
    ).toBe(true);
  });

  it("activates /admin/blog for sub-routes like /admin/blog/new or /admin/blog/123/edit", () => {
    expect(
      isNavItemActive("/admin/blog/new", ADMIN_ROUTES.blog, allHrefs)
    ).toBe(true);
    expect(
      isNavItemActive("/admin/blog/new", ADMIN_ROUTES.blogCategories, allHrefs)
    ).toBe(false);

    expect(
      isNavItemActive("/admin/blog/my-post/edit", ADMIN_ROUTES.blog, allHrefs)
    ).toBe(true);
    expect(
      isNavItemActive(
        "/admin/blog/my-post/edit",
        ADMIN_ROUTES.blogCategories,
        allHrefs
      )
    ).toBe(false);
  });

  it("activates /admin/blog/categories for sub-routes of categories", () => {
    expect(
      isNavItemActive("/admin/blog/categories/new", ADMIN_ROUTES.blog, allHrefs)
    ).toBe(false);

    expect(
      isNavItemActive(
        "/admin/blog/categories/new",
        ADMIN_ROUTES.blogCategories,
        allHrefs
      )
    ).toBe(true);
  });

  it("handles home routes with exact match only", () => {
    expect(isNavItemActive("/admin", ADMIN_ROUTES.home, allHrefs)).toBe(true);
    expect(isNavItemActive("/admin/blog", ADMIN_ROUTES.home, allHrefs)).toBe(
      false
    );
    expect(isNavItemActive("/dashboard", DASHBOARD_ROUTES.home, allHrefs)).toBe(
      true
    );
    expect(
      isNavItemActive("/dashboard/projects", DASHBOARD_ROUTES.home, allHrefs)
    ).toBe(false);
  });

  it("highlights /admin/analytics/tools exclusively and exposes it only to ADMIN role", () => {
    expect(
      isNavItemActive(ADMIN_ROUTES.toolsUsage, ADMIN_ROUTES.analytics, allHrefs)
    ).toBe(false);
    expect(
      isNavItemActive(
        ADMIN_ROUTES.toolsUsage,
        ADMIN_ROUTES.toolsUsage,
        allHrefs
      )
    ).toBe(true);

    const adminHrefs = getAdminNavConfig(["ADMIN"]).groups.flatMap((g) =>
      g.items.map((item) => item.href)
    );
    const devHrefs = getAdminNavConfig(["DEVELOPER"]).groups.flatMap((g) =>
      g.items.map((item) => item.href)
    );

    expect(adminHrefs).toContain(ADMIN_ROUTES.toolsUsage);
    expect(devHrefs).not.toContain(ADMIN_ROUTES.toolsUsage);
  });
});
