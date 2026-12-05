import { afterEach, describe, expect, it, vi } from "vitest";
import { verifyTurnstile } from "@/lib/turnstile";

vi.mock("server-only", () => ({}));

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

function mockSiteverify(body: unknown, ok = true) {
  const fetchMock = vi.fn().mockResolvedValue({ ok, json: async () => body });
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

describe("verifyTurnstile", () => {
  it("is switched off when no secret key is configured", async () => {
    vi.stubEnv("TURNSTILE_SECRET_KEY", "");
    const fetchMock = mockSiteverify({ success: false });
    expect(await verifyTurnstile(null, "1.2.3.4")).toBe(true);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("sends the secret, token and visitor IP, and accepts a valid token", async () => {
    vi.stubEnv("TURNSTILE_SECRET_KEY", "test-secret");
    const fetchMock = mockSiteverify({ success: true });
    expect(await verifyTurnstile("token-123", "1.2.3.4")).toBe(true);
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("https://challenges.cloudflare.com/turnstile/v0/siteverify");
    expect(Object.fromEntries(init.body)).toEqual({
      secret: "test-secret",
      response: "token-123",
      remoteip: "1.2.3.4",
    });
  });

  it("rejects missing, oversized and refused tokens without trusting the client", async () => {
    vi.stubEnv("TURNSTILE_SECRET_KEY", "test-secret");
    const fetchMock = mockSiteverify({ success: false, "error-codes": ["invalid-input-response"] });
    expect(await verifyTurnstile(null, "1.2.3.4")).toBe(false);
    expect(await verifyTurnstile("", "1.2.3.4")).toBe(false);
    expect(await verifyTurnstile("x".repeat(2049), "1.2.3.4")).toBe(false);
    expect(fetchMock).not.toHaveBeenCalled();
    expect(await verifyTurnstile("used-token", "1.2.3.4")).toBe(false);
  });

  it("fails closed when Cloudflare errors or can't be reached", async () => {
    vi.stubEnv("TURNSTILE_SECRET_KEY", "test-secret");
    vi.spyOn(console, "error").mockImplementation(() => {});
    mockSiteverify({}, false);
    expect(await verifyTurnstile("token", "1.2.3.4")).toBe(false);
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("network down")));
    expect(await verifyTurnstile("token", "1.2.3.4")).toBe(false);
  });

  it("omits the IP when it is unknown", async () => {
    vi.stubEnv("TURNSTILE_SECRET_KEY", "test-secret");
    const fetchMock = mockSiteverify({ success: true });
    await verifyTurnstile("token", "unknown");
    expect(Object.fromEntries(fetchMock.mock.calls[0][1].body)).not.toHaveProperty("remoteip");
  });
});
