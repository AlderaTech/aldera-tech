import { expect, it, mock } from "bun:test";

const queryRouter = mock();
const sendTelegramMessage = mock();
const getServiceAvailability = mock(
  async (service: string) => service === "telegram_bot"
);

mock.module("@/lib/router-db", () => ({ queryRouter }));
mock.module("@/lib/prisma", () => ({ prisma: {} }));
mock.module("@/lib/telegram", () => ({ sendTelegramMessage }));
mock.module("@/lib/service-availability", () => ({ getServiceAvailability }));

const { runBalanceGuard } = await import("./balance-guard");

it("does not send top-up alerts while AI Relay is paused", async () => {
  const now = new Date("2026-12-15T00:00:00.000Z");

  const result = await runBalanceGuard(undefined, now);

  expect(result).toEqual({
    totalChecked: 0,
    alertsDispatched: 0,
    alertsSuppressed: 0,
    results: [],
    timestamp: now.toISOString(),
  });
  expect(getServiceAvailability).toHaveBeenCalledWith("ai_router");
  expect(queryRouter).not.toHaveBeenCalled();
  expect(sendTelegramMessage).not.toHaveBeenCalled();
});
