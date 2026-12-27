import Image from "next/image";
import Link from "next/link";
import { PUBLIC_ROUTES } from "@/lib/routes";
import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  href?: string | null;
  size?: "sm" | "md" | "lg";
  showText?: boolean;
  variant?: "light" | "dark";
  plainIcon?: boolean;
};

const sizes = {
  sm: { px: 28, text: "text-base" },
  md: { px: 36, text: "text-lg" },
  lg: { px: 48, text: "text-2xl" },
} as const;

export function Logo({
  className,
  href = PUBLIC_ROUTES.home,
  size = "md",
  showText = true,
  variant = "light",
  plainIcon = false,
}: LogoProps) {
  const s = sizes[size];
  const content = (
    <div className={cn("flex items-center gap-2.5", className)}>
      <div
        className={cn(
          "relative shrink-0 overflow-hidden",
          !plainIcon && "rounded-md bg-white ring-1 ring-border"
        )}
        style={{ width: s.px, height: s.px }}
      >
        <Image
          src="/logo/logo-mark-blue.png"
          alt="Aldera Tech"
          fill
          sizes={`${s.px}px`}
          className={cn("object-contain", !plainIcon && "p-0.5")}
        />
      </div>
      {showText && (
        <span
          className={cn(
            "font-bold tracking-tight",
            s.text,
            variant === "dark" ? "text-white" : "text-brand-navy"
          )}
        >
          Aldera{" "}
          <span
            className={variant === "dark" ? "text-[#92b0f3]" : "text-[#245fe5]"}
          >
            Tech
          </span>
        </span>
      )}
    </div>
  );
  if (!href) return content;
  return (
    <Link
      href={href}
      className="inline-flex transition-opacity hover:opacity-80"
    >
      {content}
    </Link>
  );
}
