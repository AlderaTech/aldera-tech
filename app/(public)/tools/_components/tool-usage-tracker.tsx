"use client";

import { useEffect, useRef } from "react";
import { API_ROUTES } from "@/lib/routes";

const VISITOR_STORAGE_KEY = "aldera_tool_vid";
const USE_THROTTLE_MS = 30_000;

function getOrCreateVisitorId(): string {
  try {
    const existing = window.localStorage.getItem(VISITOR_STORAGE_KEY);
    if (existing && /^[a-zA-Z0-9_-]{8,64}$/.test(existing)) {
      return existing;
    }

    const generated =
      typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
        ? `vid_${crypto.randomUUID().replace(/-/g, "").slice(0, 20)}`
        : `vid_${Math.random().toString(36).slice(2, 12)}${Date.now().toString(36)}`;

    window.localStorage.setItem(VISITOR_STORAGE_KEY, generated);
    return generated;
  } catch {
    return `vid_${Math.random().toString(36).slice(2, 12)}${Date.now().toString(36)}`;
  }
}

export function sendToolUsageEvent(
  toolSlug: string,
  eventType: "VIEW" | "USE"
): void {
  if (typeof window === "undefined") return;

  const visitorId = getOrCreateVisitorId();
  const payload = JSON.stringify({ toolSlug, eventType, visitorId });

  void fetch(API_ROUTES.toolUsage, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: payload,
    keepalive: true,
  }).catch(() => {
    // Silent: usage telemetry must never interrupt tool interactions
  });
}

export function ToolUsageTracker({
  toolSlug,
  workspaceId = "tool-workspace",
}: {
  toolSlug: string;
  workspaceId?: string;
}) {
  const viewedSlugRef = useRef<string | null>(null);
  const lastUseTimestampRef = useRef<number>(0);

  useEffect(() => {
    if (viewedSlugRef.current !== toolSlug) {
      viewedSlugRef.current = toolSlug;
      sendToolUsageEvent(toolSlug, "VIEW");
    }

    const workspace = document.getElementById(workspaceId);
    if (!workspace) return;

    const recordUse = () => {
      const now = Date.now();
      if (now - lastUseTimestampRef.current < USE_THROTTLE_MS) return;
      lastUseTimestampRef.current = now;
      sendToolUsageEvent(toolSlug, "USE");
    };

    const handleClick = (event: Event) => {
      const target = event.target as HTMLElement | null;
      if (!target) return;
      if (target.closest("button, [role='button'], a[download]")) {
        recordUse();
      }
    };

    const handleChange = (event: Event) => {
      const target = event.target as HTMLInputElement | null;
      if (target?.tagName === "INPUT" && target.type === "file") {
        recordUse();
      }
    };

    workspace.addEventListener("click", handleClick);
    workspace.addEventListener("submit", recordUse);
    workspace.addEventListener("change", handleChange);

    return () => {
      workspace.removeEventListener("click", handleClick);
      workspace.removeEventListener("submit", recordUse);
      workspace.removeEventListener("change", handleChange);
    };
  }, [toolSlug, workspaceId]);

  return null;
}
