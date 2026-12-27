import { describe, expect, it } from "bun:test";
import { POST } from "./route";

describe("POST /api/tools/seo-check", () => {
  it("returns 400 on invalid JSON and empty URL", async () => {
    const badJson = await POST(
      new Request("http://localhost:3000/api/tools/seo-check", {
        method: "POST",
        headers: { "x-real-ip": "198.51.100.10" },
        body: "{not-json",
      })
    );
    expect(badJson.status).toBe(400);

    const emptyUrl = await POST(
      new Request("http://localhost:3000/api/tools/seo-check", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "x-real-ip": "198.51.100.11",
        },
        body: JSON.stringify({ url: "" }),
      })
    );
    expect(emptyUrl.status).toBe(400);
  });

  it("blocks SSRF loopback and metadata URLs at the route boundary", async () => {
    const loopbackRes = await POST(
      new Request("http://localhost:3000/api/tools/seo-check", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "x-real-ip": "198.51.100.12",
        },
        body: JSON.stringify({ url: "http://127.0.0.1:3000/admin" }),
      })
    );
    expect(loopbackRes.status).toBe(400);

    const metaRes = await POST(
      new Request("http://localhost:3000/api/tools/seo-check", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "x-real-ip": "198.51.100.13",
        },
        body: JSON.stringify({
          url: "http://169.254.169.254/latest/meta-data",
        }),
      })
    );
    expect(metaRes.status).toBe(400);
  });

  it("enforces per-IP rate limiting with HTTP 429", async () => {
    const ip = "198.51.100.99";
    for (let i = 0; i < 15; i += 1) {
      const res = await POST(
        new Request("http://localhost:3000/api/tools/seo-check", {
          method: "POST",
          headers: {
            "content-type": "application/json",
            "x-real-ip": ip,
          },
          body: JSON.stringify({ url: "http://localhost" }),
        })
      );
      expect(res.status).toBe(400);
    }

    const limited = await POST(
      new Request("http://localhost:3000/api/tools/seo-check", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "x-real-ip": ip,
        },
        body: JSON.stringify({ url: "http://localhost" }),
      })
    );
    expect(limited.status).toBe(429);
  });
});
