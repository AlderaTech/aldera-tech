import { describe, expect, it } from "bun:test";
import { getClientQuickNavItems } from "./command-palette";
import { DASHBOARD_ROUTES } from "@/lib/routes";

describe("Command palette AI Relay navigation", () => {
  it("hides AI Relay while paused and restores it when enabled", () => {
    const disabledHrefs = getClientQuickNavItems(false).map(
      (item) => item.href
    );
    const enabledHrefs = getClientQuickNavItems(true).map((item) => item.href);

    expect(disabledHrefs).not.toContain(DASHBOARD_ROUTES.aiRelay);
    expect(enabledHrefs).toContain(DASHBOARD_ROUTES.aiRelay);
  });
});
