import { PUBLIC_ROUTES } from "@/lib/routes";

export type NavLink = {
  href: string;
  label: string;
  badge?: string;
  description?: string;
};

export const publicNavLinks: NavLink[] = [
  { href: PUBLIC_ROUTES.home, label: "Beranda" },
  { href: PUBLIC_ROUTES.portfolio, label: "Portofolio" },
  { href: PUBLIC_ROUTES.tools, label: "Tools", badge: "Gratis" },
  { href: PUBLIC_ROUTES.blog, label: "Blog" },
  { href: PUBLIC_ROUTES.pricing, label: "Harga" },
  { href: PUBLIC_ROUTES.about, label: "Tentang Kami" },
];

export const footerSections: { title: string; links: NavLink[] }[] = [
  {
    title: "Perusahaan",
    links: [
      { href: PUBLIC_ROUTES.about, label: "Tentang Kami" },
      { href: PUBLIC_ROUTES.portfolio, label: "Portfolio" },
    ],
  },
  {
    title: "Sumber Daya",
    links: [
      { href: PUBLIC_ROUTES.tools, label: "Tools Gratis" },
      { href: PUBLIC_ROUTES.aiRelay, label: "AI Relay API" },
      { href: PUBLIC_ROUTES.blog, label: "Blog" },
      { href: PUBLIC_ROUTES.testimonials, label: "Testimoni" },
      { href: PUBLIC_ROUTES.faq, label: "FAQ" },
      { href: PUBLIC_ROUTES.pricing, label: "Harga" },
    ],
  },
];

export function getPublicNavLinks() {
  return publicNavLinks;
}

export function getFooterSections(aiRelayEnabled: boolean) {
  return aiRelayEnabled
    ? footerSections
    : footerSections.map((section) => ({
        ...section,
        links: section.links.filter(
          (link) => link.href !== PUBLIC_ROUTES.aiRelay
        ),
      }));
}
