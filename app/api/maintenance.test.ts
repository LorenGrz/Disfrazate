import { beforeEach, describe, expect, it, vi } from "vitest";

const getSupabase = vi.fn(() => null);
const getImageProvider = vi.fn();
const nameCostume = vi.fn();

vi.mock("@/lib/supabase.server", () => ({
  getSupabase,
  isScraperConfigured: () => getSupabase() !== null,
}));
vi.mock("@/lib/image-provider.server", () => ({ getImageProvider }));
vi.mock("@/lib/costume-namer.server", () => ({ nameCostume }));

const routes = {
  "/api/disfrazar": () => import("./disfrazar/route"),
  "/api/escenas": () => import("./escenas/route"),
  "/api/evento": () => import("./evento/route"),
  "/api/scrapear": () => import("./scrapear/route"),
} as const;

function post(path: string): Request {
  return new Request(`http://localhost${path}`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ query: "vampiro", code: "x" }),
  });
}

describe("API routes in maintenance mode", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  for (const [path, load] of Object.entries(routes)) {
    it(`should answer 503 { error: "mantenimiento" } when ${path} is called`, async () => {
      const { POST } = await load();

      const response = await POST(post(path));

      expect(response.status).toBe(503);
      expect(await response.json()).toEqual({ error: "mantenimiento" });
      expect(getSupabase).not.toHaveBeenCalled();
      expect(getImageProvider).not.toHaveBeenCalled();
      expect(nameCostume).not.toHaveBeenCalled();
    });
  }
});
