import { vi } from "vitest";

/**
 * `MAINTENANCE` se lee al importar `lib/maintenance.ts`: para probar los dos
 * estados se recargan los módulos con la variable puesta.
 */
export async function importWithMaintenance<T>(
  on: boolean,
  load: () => Promise<T>,
): Promise<T> {
  vi.resetModules();
  if (!on) vi.stubEnv("NEXT_PUBLIC_MAINTENANCE", "off");
  return load();
}
