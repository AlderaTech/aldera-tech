"use client";

import { Fragment } from "react";
import Link from "next/link";
import { SheetClose } from "@/components/ui/sheet";
import { getPublicNavLinks } from "@/lib/nav-config";
import { PUBLIC_ROUTES } from "@/lib/routes";
import { cn } from "@/lib/utils";
import styles from "./studio-navbar.module.css";

export function NavbarLinks({
  pathname,
  mobile = false,
  modern = false,
}: {
  pathname: string;
  mobile?: boolean;
  modern?: boolean;
}) {
  const links = getPublicNavLinks();

  return (
    <nav
      aria-label={mobile ? "Navigasi mobile" : "Navigasi utama"}
      className={cn(
        mobile
          ? cn("flex flex-1 flex-col gap-1", modern ? "mt-4" : "mt-6")
          : "relative hidden items-center gap-3 lg:flex xl:gap-4",
        modern && (mobile ? styles.mobileNav : styles.desktopNav)
      )}
    >
      {links.map((link) => {
        const active =
          link.href === PUBLIC_ROUTES.home
            ? pathname === PUBLIC_ROUTES.home
            : pathname.startsWith(link.href);
        const item = (
          <Link
            href={link.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              mobile
                ? "flex items-center justify-between gap-2 rounded-xl px-3 py-3 text-base font-semibold transition-colors"
                : "relative inline-flex items-center gap-1.5 rounded-sm py-2 text-sm font-semibold whitespace-nowrap transition-colors",
              mobile
                ? active
                  ? "bg-brand-cyan/10 text-brand-navy"
                  : "text-brand-navy/70 hover:bg-brand-canvas hover:text-brand-navy"
                : active
                  ? "text-brand-navy"
                  : "text-slate-600 hover:text-brand-cyan-ink"
            )}
          >
            {modern ? (
              <span className={styles.linkLabel}>{link.label}</span>
            ) : (
              <span>{link.label}</span>
            )}
            {link.badge ? (
              <span
                className={
                  modern
                    ? styles.navBadge
                    : "inline-flex items-center rounded-full border border-brand-cyan/30 bg-brand-cyan/12 px-1.5 py-0.5 text-[10px] leading-none font-bold tracking-wide text-brand-navy uppercase"
                }
              >
                {link.badge}
              </span>
            ) : null}
          </Link>
        );

        return mobile ? (
          <SheetClose asChild key={link.href}>
            {item}
          </SheetClose>
        ) : (
          <Fragment key={link.href}>{item}</Fragment>
        );
      })}
    </nav>
  );
}
