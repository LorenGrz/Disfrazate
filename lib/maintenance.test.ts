import { describe, expect, it } from "vitest";
import {
  MAINTENANCE,
  MAINTENANCE_KIND,
  MAINTENANCE_MESSAGE,
  isMaintenanceError,
  isMaintenanceOn,
} from "./maintenance";

describe("isMaintenanceOn", () => {
  it("should be on when the variable is not set", () => {
    expect(isMaintenanceOn(undefined)).toBe(true);
    expect(isMaintenanceOn("")).toBe(true);
  });

  it("should be on when the value is anything but an off value", () => {
    expect(isMaintenanceOn("on")).toBe(true);
    expect(isMaintenanceOn("true")).toBe(true);
    expect(isMaintenanceOn("ofx")).toBe(true);
  });

  it("should be off when the value is off, false or 0, in any case", () => {
    expect(isMaintenanceOn("off")).toBe(false);
    expect(isMaintenanceOn(" OFF ")).toBe(false);
    expect(isMaintenanceOn("false")).toBe(false);
    expect(isMaintenanceOn("0")).toBe(false);
  });
});

describe("MAINTENANCE", () => {
  it("should be on by default when NEXT_PUBLIC_MAINTENANCE is not set", () => {
    expect(process.env.NEXT_PUBLIC_MAINTENANCE).toBeUndefined();
    expect(MAINTENANCE).toBe(true);
  });
});

describe("isMaintenanceError", () => {
  it("should be true when the body is the maintenance error", () => {
    expect(
      isMaintenanceError({
        error: { kind: MAINTENANCE_KIND, message: MAINTENANCE_MESSAGE },
      }),
    ).toBe(true);
  });

  it("should be false when the body is another error or not an error", () => {
    expect(
      isMaintenanceError({ error: { kind: "offline", message: "apagado" } }),
    ).toBe(false);
    expect(isMaintenanceError({ error: "mantenimiento" })).toBe(false);
    expect(isMaintenanceError(undefined)).toBe(false);
  });
});
