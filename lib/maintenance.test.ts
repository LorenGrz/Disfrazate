import { describe, expect, it } from "vitest";
import { MAINTENANCE, isMaintenanceOn } from "./maintenance";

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
