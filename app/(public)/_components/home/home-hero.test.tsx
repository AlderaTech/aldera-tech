import { expect, it, mock } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { DASHBOARD_ROUTES } from "@/lib/routes";

mock.module("@/components/shared/motion", () => ({
  FadeUp: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
}));
mock.module("./hero-visual", () => ({
  HeroVisual: () => <div aria-hidden="true" />,
}));

const { HomeHero } = await import("./home-hero");

it("renders the landing hero with its project CTA", () => {
  const html = renderToStaticMarkup(<HomeHero />);

  expect(html).toContain("WUJUDKAN SOLUSI DIGITAL.");
  expect(html).toContain(`href="${DASHBOARD_ROUTES.home}"`);
  expect(html).toContain("Mulai Proyek");
});
