import Link from "next/link";
import { Inbox } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import styles from "./public-empty-state.module.css";

type PublicEmptyStateProps = {
  title: string;
  description: string;
  icon?: LucideIcon;
  action?: { href: string; label: string };
  compact?: boolean;
  className?: string;
};

export function PublicEmptyState({
  title,
  description,
  icon: Icon = Inbox,
  action,
  compact = false,
  className,
}: PublicEmptyStateProps) {
  return (
    <div
      className={cn(styles.state, compact && styles.compact, className)}
      role="status"
    >
      <span className={styles.icon} aria-hidden="true">
        <Icon className="size-6" strokeWidth={1.7} />
      </span>
      <h3>{title}</h3>
      <p>{description}</p>
      {action && (
        <Link className={styles.action} href={action.href}>
          {action.label}
        </Link>
      )}
    </div>
  );
}
