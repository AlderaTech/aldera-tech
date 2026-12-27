import { beforeEach, describe, expect, it, mock } from "bun:test";

const mockAuth = mock(
  async (): Promise<{ user?: { id: string } } | null> => null
);
const mockFindFirst = mock(async () => null as { id: string } | null);
const mockCreate = mock(async () => ({ id: "log-1" }));

mock.module("@/auth", () => ({
  auth: mockAuth,
}));

mock.module("@/lib/prisma", () => ({
  prisma: {
    toolUsageLog: {
      findFirst: mockFindFirst,
      create: mockCreate,
    },
  },
}));

const { POST } = await import("./route");

describe("POST /api/tools/usage", () => {
  beforeEach(() => {
    mockAuth.mockReset();
    mockAuth.mockImplementation(async () => null);
    mockFindFirst.mockReset();
    mockFindFirst.mockImplementation(async () => null);
    mockCreate.mockReset();
    mockCreate.mockImplementation(async () => ({ id: "log-1" }));
  });

  it("rejects malformed JSON and unknown tool slugs with 400", async () => {
    const badJson = await POST(
      new Request("http://localhost:3000/api/tools/usage", {
        method: "POST",
        headers: { "x-real-ip": "10.0.0.1" },
        body: "{bad",
      })
    );
    expect(badJson.status).toBe(400);

    const unknownTool = await POST(
      new Request("http://localhost:3000/api/tools/usage", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "x-real-ip": "10.0.0.2",
        },
        body: JSON.stringify({
          toolSlug: "non-existent-tool",
          eventType: "VIEW",
        }),
      })
    );
    expect(unknownTool.status).toBe(400);
    expect(mockCreate).not.toHaveBeenCalled();
  });

  it("records guest VIEW and deduplicates repeat views within 5 minutes", async () => {
    const first = await POST(
      new Request("http://localhost:3000/api/tools/usage", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "x-real-ip": "203.0.113.10",
          "user-agent": "Mozilla/5.0 Chrome/126.0.0.0 Safari/537.36",
        },
        body: JSON.stringify({
          toolSlug: "hapus-latar-foto",
          eventType: "VIEW",
          visitorId: "vid_guest123456",
        }),
      })
    );
    expect(first.status).toBe(201);
    expect(await first.json()).toEqual({ ok: true, recorded: true });
    expect(mockCreate).toHaveBeenCalledTimes(1);

    mockFindFirst.mockImplementationOnce(async () => ({ id: "existing-view" }));
    const repeat = await POST(
      new Request("http://localhost:3000/api/tools/usage", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "x-real-ip": "203.0.113.10",
        },
        body: JSON.stringify({
          toolSlug: "hapus-latar-foto",
          eventType: "VIEW",
          visitorId: "vid_guest123456",
        }),
      })
    );
    expect(repeat.status).toBe(200);
    expect(await repeat.json()).toEqual({ ok: true, recorded: false });
    expect(mockCreate).toHaveBeenCalledTimes(1);
  });

  it("attaches server-authenticated userId on USE events", async () => {
    mockAuth.mockImplementationOnce(async () => ({
      user: { id: "user_client_42" },
    }));

    const res = await POST(
      new Request("http://localhost:3000/api/tools/usage", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "x-real-ip": "203.0.113.20",
        },
        body: JSON.stringify({
          toolSlug: "kalkulator-biaya-jualan",
          eventType: "USE",
          visitorId: "vid_authuser01",
        }),
      })
    );

    expect(res.status).toBe(201);
    expect(mockCreate).toHaveBeenCalledWith({
      data: expect.objectContaining({
        toolSlug: "kalkulator-biaya-jualan",
        toolCategory: "bisnis",
        eventType: "USE",
        userId: "user_client_42",
        visitorId: "vid_authuser01",
        ip: "203.0.113.20",
      }),
    });
  });
});
