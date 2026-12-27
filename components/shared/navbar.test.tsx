import { expect, it, mock } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { PUBLIC_ROUTES, AUTH_ROUTES, DASHBOARD_ROUTES } from "@/lib/routes";
mock.module("server-only", () => ({}));
mock.module("@/auth", () => ({ signOut: mock(), auth: mock() }));
let pathname: string = PUBLIC_ROUTES.faq;
mock.module("next/navigation", () => ({
  usePathname: () => pathname,
  useRouter: () => ({ push: mock(), refresh: mock() }),
  useSearchParams: () => new URLSearchParams(),
}));
const { Navbar } = await import("./navbar");
it("preserves navigation, login and mobile menu while sharing the studio navbar without underline indicator", () => {
  for (const path of [
    PUBLIC_ROUTES.faq,
    PUBLIC_ROUTES.testimonials,
    PUBLIC_ROUTES.tools,
  ]) {
    pathname = path;
    const html = renderToStaticMarkup(<Navbar session={null} />);
    expect(html).toContain("Buka menu");
    expect(html).toContain(AUTH_ROUTES.login);
    expect(html).toContain(DASHBOARD_ROUTES.home);
    expect(html).toContain(PUBLIC_ROUTES.portfolio);
    expect(html).toContain(PUBLIC_ROUTES.tools);
    expect(html).toContain("Gratis");
    expect(html).not.toContain("/services");
    expect(html).not.toContain("activePill");
    expect(html).not.toContain("h-0.5 rounded-full bg-hero-blue");
    expect(html).toContain("lg:flex");
    expect(html).toContain("lg:hidden");
    expect(html).toContain("h-9");
    expect(html).toContain("size-10");
  }
});
