import { expect, it, mock } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { PUBLIC_ROUTES } from "@/lib/routes";

const findMany = mock(async () => [
  {
    slug: "web-application-engineering",
    title: "Web Application Engineering",
    icon: "Code2",
    summary: "Ringkasan web",
    description: "Deskripsi lengkap layanan web enterprise.",
    deliverables: [
      "Arsitektur frontend performa tinggi",
      "Automated CI/CD pipeline",
    ],
    order: 1,
    active: true,
  },
]);

mock.module("server-only", () => ({}));
mock.module("@/lib/prisma", () => ({ prisma: { service: { findMany } } }));
mock.module("@/components/shared/motion", () => ({
  FadeUp: ({
    children,
    className,
  }: {
    children: React.ReactNode;
    className?: string;
  }) => <div className={className}>{children}</div>,
  StaggerContainer: ({
    children,
    className,
  }: {
    children: React.ReactNode;
    className?: string;
  }) => <div className={className}>{children}</div>,
  StaggerItem: ({
    children,
    className,
  }: {
    children: React.ReactNode;
    className?: string;
  }) => <div className={className}>{children}</div>,
}));

const { ServicesPreview } = await import("./services-preview");

it("renders Pilihan Layanan cards inside the Keahlian studio section without /services links", async () => {
  const html = renderToStaticMarkup(await ServicesPreview());

  expect(findMany).toHaveBeenCalledWith({
    where: { active: true },
    orderBy: { order: "asc" },
  });
  expect(html).toContain('id="keahlian-studio"');
  expect(html).toContain("Keahlian studio");
  expect(html).toContain("Web Application Engineering");
  expect(html).toContain("Deskripsi lengkap layanan web enterprise.");
  expect(html).toContain("Ruang lingkup");
  expect(html).toContain("Arsitektur frontend performa tinggi");
  expect(html).toContain("Minta Penawaran");
  expect(html).toContain(
    PUBLIC_ROUTES.contactWithService("web-application-engineering")
  );
  expect(html).not.toContain('href="/services"');
});

it("falls back to static services list with deliverables when database returns empty", async () => {
  findMany.mockImplementationOnce(async () => []);
  const html = renderToStaticMarkup(await ServicesPreview());

  expect(html).toContain("Pengembangan Web");
  expect(html).toContain("Ruang lingkup");
  expect(html).toContain("Minta Penawaran");
  expect(html).toContain(PUBLIC_ROUTES.contactWithService("web-development"));
});
