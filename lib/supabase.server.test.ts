import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const createClient = vi.fn(() => {
  throw new Error("no debería crear el cliente de Supabase");
});

vi.mock("@supabase/supabase-js", () => ({ createClient }));
// Fuera de Next las APIs de cache lanzan: se reemplazan en el borde.
vi.mock("next/cache", () => ({
  cacheTag: vi.fn(),
  cacheLife: vi.fn(),
  revalidateTag: vi.fn(),
}));

describe("Supabase in maintenance mode", () => {
  beforeEach(() => {
    // El proyecto se borró, pero las variables pueden seguir cargadas en Vercel.
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "https://borrado.supabase.co");
    vi.stubEnv("SUPABASE_SERVICE_ROLE_KEY", "clave-de-prueba");
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.resetModules();
    createClient.mockClear();
  });

  it("should return no client and turn the scraper off when the Supabase variables are set", async () => {
    const { getSupabase, isScraperConfigured } =
      await import("./supabase.server");

    expect(getSupabase()).toBeNull();
    expect(isScraperConfigured()).toBe(false);
    expect(createClient).not.toHaveBeenCalled();
  });

  it("should list only the static catalog when costumes are read", async () => {
    const { listAllCostumes, getAnyCostume } =
      await import("./costumes.server");
    const { costumes } = await import("./catalog");

    expect(await listAllCostumes()).toEqual(costumes);
    expect(await getAnyCostume("s-tostadora")).toBeUndefined();
    expect((await getAnyCostume("vampiro"))?.slug).toBe("vampiro");
    expect(createClient).not.toHaveBeenCalled();
  });

  it("should skip saving participant photos when a generation finishes", async () => {
    const { saveGeneration } = await import("./participant-photos.server");

    await expect(
      saveGeneration({
        photoJpegB64: "/9j/AA==",
        imageJpegB64: "/9j/AA==",
        costumeSlug: "vampiro",
        sceneId: "x",
        styleId: "y",
        seed: 1,
      }),
    ).resolves.toBeUndefined();
    expect(createClient).not.toHaveBeenCalled();
  });
});
