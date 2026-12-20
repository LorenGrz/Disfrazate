import { describe, expect, it } from "vitest";
import { MAINTENANCE_KIND, MAINTENANCE_MESSAGE } from "@/lib/maintenance";
import { canRetryScrape } from "./scrape-retry";

describe("canRetryScrape", () => {
  it("should not offer Reintentar when the 503 is maintenance", () => {
    expect(
      canRetryScrape(503, {
        error: { kind: MAINTENANCE_KIND, message: MAINTENANCE_MESSAGE },
      }),
    ).toBe(false);
  });

  it("should offer Reintentar when the error is a common 503 or 504", () => {
    expect(
      canRetryScrape(503, { error: { kind: "offline", message: "apagado" } }),
    ).toBe(true);
    expect(
      canRetryScrape(504, { error: { kind: "timeout", message: "tardó" } }),
    ).toBe(true);
    expect(canRetryScrape(503, undefined)).toBe(true);
  });

  it("should not offer Reintentar when the status is another error", () => {
    expect(
      canRetryScrape(400, { error: { kind: "invalid", message: "mal" } }),
    ).toBe(false);
    expect(canRetryScrape(500, undefined)).toBe(false);
  });
});
