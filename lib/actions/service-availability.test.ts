import { afterAll, describe, expect, it, mock } from "bun:test";
import { closeRouterPool, queryRouter } from "@/lib/router-db";

let mockSession: {
  user: { id: string; role?: string; roles?: string[] };
} | null = null;

mock.module("@/auth", () => ({
  auth: mock(async () => mockSession),
}));

const revalidatePath = mock();
mock.module("next/cache", () => ({ revalidatePath }));

const { updateServiceAvailability } = await import("./service-availability");

describe("AI Relay availability administration", () => {
  afterAll(async () => {
    await closeRouterPool();
  });

  it("allows admins to pause and resume AI Relay", async () => {
    const initial = await queryRouter<{ enabled: boolean }>(
      "SELECT enabled FROM service_availability WHERE service = 'ai_router'"
    );
    mockSession = {
      user: { id: "relay-admin", role: "ADMIN", roles: ["ADMIN"] },
    };

    try {
      const paused = await updateServiceAvailability("ai_router", false);
      expect(paused.enabled).toBe(false);

      const resumed = await updateServiceAvailability("ai_router", true);
      expect(resumed.enabled).toBe(true);
      expect(revalidatePath).toHaveBeenCalled();
    } finally {
      await queryRouter(
        "UPDATE service_availability SET enabled = $1 WHERE service = 'ai_router'",
        [initial.rows[0]?.enabled ?? true]
      );
    }
  });

  it("rejects client attempts to change availability", async () => {
    mockSession = {
      user: { id: "relay-client", role: "CLIENT", roles: ["CLIENT"] },
    };

    await expect(updateServiceAvailability("ai_router", false)).rejects.toThrow(
      "Aksi ini memerlukan akses admin."
    );
  });
});
