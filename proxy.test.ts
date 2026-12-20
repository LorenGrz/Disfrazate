import { NextRequest } from "next/server";
import {
  getRewrittenUrl,
  isRewrite,
  unstable_doesMiddlewareMatch,
} from "next/experimental/testing/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { MAINTENANCE_KIND, MAINTENANCE_MESSAGE } from "@/lib/maintenance";
import { config, proxy } from "./proxy";

function post(path: string): NextRequest {
  return new NextRequest(`http://localhost${path}`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ query: "vampiro", code: "x" }),
  });
}

const apiPaths = [
  "/api/disfrazar",
  "/api/escenas",
  "/api/evento",
  "/api/scrapear",
  // Una ruta que todavía no existe también queda cortada.
  "/api/ruta-nueva",
];

describe("proxy in maintenance mode", () => {
  for (const path of apiPaths) {
    it(`should answer 503 with the shared error shape when ${path} is called`, async () => {
      const response = proxy(post(path));

      expect(response.status).toBe(503);
      expect(await response.json()).toEqual({
        error: { kind: MAINTENANCE_KIND, message: MAINTENANCE_MESSAGE },
      });
    });
  }

  it("should run for every /api path when a request comes in", () => {
    for (const url of [...apiPaths, "/api", "/api/a/b"]) {
      expect(unstable_doesMiddlewareMatch({ config, url })).toBe(true);
    }
  });

  it("should not run for pages when they are not a costume detail", () => {
    expect(unstable_doesMiddlewareMatch({ config, url: "/" })).toBe(false);
    expect(unstable_doesMiddlewareMatch({ config, url: "/disfraces" })).toBe(
      false,
    );
  });
});

describe("proxy costume slugs", () => {
  it("should rewrite to the not-found page when the slug does not exist", () => {
    const response = proxy(new NextRequest("http://localhost/disfraz/nada"));

    expect(isRewrite(response)).toBe(true);
    expect(getRewrittenUrl(response)).toBe(
      "http://localhost/disfraz-no-encontrado",
    );
  });

  it("should let the request through when the slug exists", () => {
    const response = proxy(new NextRequest("http://localhost/disfraz/vampiro"));

    expect(isRewrite(response)).toBe(false);
    expect(response.status).toBe(200);
  });
});

describe("proxy with maintenance off", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.resetModules();
  });

  it("should let /api requests reach the route when the flag is off", async () => {
    vi.stubEnv("NEXT_PUBLIC_MAINTENANCE", "off");
    vi.resetModules();
    const { proxy: proxyOff } = await import("./proxy");

    const response = proxyOff(post("/api/escenas"));

    expect(response.status).toBe(200);
    expect(response.headers.get("x-middleware-next")).toBe("1");
  });
});
