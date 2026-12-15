import { expect, it, mock } from "bun:test";

mock.module("@/auth", () => ({
  auth: mock(async () => ({ user: { id: "relay-client", role: "CLIENT" } })),
}));

mock.module("@/lib/service-availability", () => ({
  getServiceAvailability: mock(async () => false),
  isServiceAvailable: mock(async () => false),
  getRouterAvailabilityAction: mock(async () => false),
  requireAiRelayAvailable: mock(async () => {}),
}));

const relayActions = {
  ensureRouterUser: mock(),
  createApiKey: mock(),
  revokeApiKey: mock(),
  getUserBalance: mock(),
  createTopupRequest: mock(),
  uploadTopupProof: mock(),
  getBalanceTransactions: mock(),
  listApiKeys: mock(),
  getUsageAnalytics: mock(),
  getUsageLogs: mock(),
  getModelCatalog: mock(),
  getModelHealthMetrics: mock(),
  executePlaygroundChat: mock(),
};

mock.module("@/lib/actions/ai-relay", () => relayActions);

const { default: AiRelayDashboardPage } = await import("./page");

it("shows the paused state without loading client relay data", async () => {
  const page = await AiRelayDashboardPage();

  expect(page.type).toBe("div");
  expect(page.props.children.props.view).toBe("dashboard");
  for (const action of Object.values(relayActions)) {
    expect(action).not.toHaveBeenCalled();
  }
});
