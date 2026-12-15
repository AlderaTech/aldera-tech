import Link from "next/link";
import { AtSign, ArrowUpRight, Github, Instagram } from "lucide-react";
import { Logo } from "@/components/shared/logo";
import { getFooterSections } from "@/lib/nav-config";
import { defaultSiteSettings, SITE_SETTING_ID } from "@/lib/public-settings";
import { DASHBOARD_ROUTES } from "@/lib/routes";
import { prisma } from "@/lib/prisma";
import { safeDb } from "@/lib/safe-db";
import { cn } from "@/lib/utils";
import styles from "./studio-footer.module.css";

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg
      role="img"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.24 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
    </svg>
  );
}

export async function Footer({
  aiRelayEnabled = true,
}: {
  aiRelayEnabled?: boolean;
} = {}) {
  const settings = await safeDb(
    async () => {
      return await prisma.siteSetting.findUnique({
        where: { id: SITE_SETTING_ID },
      });
    },
    null,
    { brandingFallback: true }
  );

  const brandName = settings?.brandName || defaultSiteSettings.brandName;
  const footerDescription =
    settings?.footerDescription || defaultSiteSettings.footerDescription;
  const email = settings?.email?.trim();
  const phone = settings?.phone?.trim();

  type SocialPlatformConfig = {
    label: string;
    href: string | null | undefined;
    icon: React.ComponentType<{ className?: string }>;
  };

  type ActiveSocialLink = {
    label: string;
    href: string;
    icon: React.ComponentType<{ className?: string }>;
  };

  const allPlatforms: SocialPlatformConfig[] = [
    { label: "GitHub", href: settings?.githubUrl, icon: Github },
    { label: "Instagram", href: settings?.instagramUrl, icon: Instagram },
    { label: "Threads", href: settings?.threadsUrl, icon: AtSign },
    { label: "TikTok", href: settings?.tiktokUrl, icon: TikTokIcon },
  ];

  const socialLinks: ActiveSocialLink[] = allPlatforms
    .filter(
      (item): item is SocialPlatformConfig & { href: string } =>
        typeof item.href === "string" && item.href.trim().length > 0
    )
    .map((item) => ({
      label: item.label,
      href: item.href.trim(),
      icon: item.icon,
    }));

  const year = new Date().getFullYear();
  const contactLinks = [
    { href: DASHBOARD_ROUTES.home, label: "Hubungi Kami" },
    ...(email ? [{ href: `mailto:${email}`, label: email }] : []),
    ...(phone ? [{ href: toWhatsappHref(phone), label: "WhatsApp" }] : []),
  ];
  const sections = getFooterSections(aiRelayEnabled).map((section) =>
    section.title !== "Perusahaan"
      ? section
      : {
          ...section,
          links: [...section.links, ...contactLinks],
        }
  );

  return (
    <footer className={cn("editorial-ink", styles.footer)}>
      <div
        className={cn(
          "public-container-px mx-auto w-full max-w-screen-xxxl py-6",
          styles.container
        )}
      >
        <div
          className={cn(
            "overflow-hidden rounded-xl border border-white/10 bg-white/[0.04]",
            styles.panel
          )}
        >
          <div
            className={cn(
              "grid gap-10 p-6 sm:p-8 md:grid-cols-2 lg:grid-cols-[1.55fr_repeat(2,1fr)] lg:p-10",
              styles.grid
            )}
          >
            <div className={cn("space-y-5", styles.brand)}>
              <Logo size="md" variant="dark" className={styles.brandLogo} />
              <p className="max-w-md text-sm leading-relaxed text-white/68">
                {footerDescription}
              </p>
              <Link
                href={DASHBOARD_ROUTES.home}
                className={cn(
                  "inline-flex cursor-pointer rounded-lg bg-brand-cyan px-4 py-2 text-sm font-bold text-brand-navy transition-colors hover:bg-brand-cyan-hover",
                  styles.consultation
                )}
              >
                Konsultasi Gratis
                <span className={styles.ctaIcon} aria-hidden="true">
                  <ArrowUpRight className="size-4" />
                </span>
              </Link>
            </div>
            {sections.map((section, index) => (
              <div key={section.title} className={styles.linkGroup}>
                <div className={styles.groupHeading}>
                  <span className={styles.sectionIndex} aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mb-3 text-sm font-semibold">
                    {section.title}
                  </h3>
                </div>
                <ul className="space-y-2">
                  {section.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="cursor-pointer text-sm text-white/68 transition-colors hover:text-white"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          {socialLinks.length > 0 && (
            <div className={styles.socials}>
              {socialLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.label}
                    className="inline-flex size-9 cursor-pointer items-center justify-center rounded-md border border-white/10 bg-white/5 text-white/70 transition-colors hover:bg-white/10 hover:text-white"
                  >
                    <Icon className="size-4" />
                  </a>
                );
              })}
            </div>
          )}
          <div className={styles.wordmark} aria-hidden="true">
            {brandName}
          </div>
          <div
            className={cn(
              "flex flex-col items-center justify-between gap-4 border-t border-white/10 px-6 py-5 sm:flex-row sm:px-8 lg:px-10",
              styles.bottom
            )}
          >
            <p className="text-xs text-white/64">
              © {year} {brandName}. All rights reserved.
            </p>
            <p className="text-xs text-white/64">Dibuat di Indonesia</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

function toWhatsappHref(value: string) {
  if (!value) return "";
  if (value.startsWith("http")) return value;
  const digits = value.replace(/\D/g, "");
  if (!digits) return value;

  let normalized = digits;
  if (digits.startsWith("0")) {
    normalized = "62" + digits.slice(1);
  } else if (!digits.startsWith("62")) {
    normalized = "62" + digits;
  }

  return `https://wa.me/${normalized}`;
}
