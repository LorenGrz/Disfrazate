import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { getCostume } from "@/lib/catalog";
import { importWithMaintenance } from "@/test/maintenance-flag";

// Fuera de Next `'use cache'` no corre: se lee el catálogo estático.
vi.mock("@/lib/costumes.server", () => ({
  getAnyCostume: async (slug: string) => getCostume(slug),
}));

async function renderCostume(maintenance: boolean): Promise<string> {
  const { default: CostumePage } = await importWithMaintenance(
    maintenance,
    () => import("./page"),
  );
  return renderToStaticMarkup(
    await CostumePage({
      params: Promise.resolve({ slug: "vampiro" }),
      searchParams: Promise.resolve({}),
    }),
  );
}

describe("CostumePage Disfrazate button", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("should keep the listing link but hide Disfrazate when maintenance is on", async () => {
    const html = await renderCostume(true);

    expect(html).toContain("Ver publicación");
    expect(html).not.toContain('href="/disfrazate?disfraz=vampiro"');
  });

  it("should show Disfrazate when maintenance is off", async () => {
    expect(await renderCostume(false)).toContain(
      'href="/disfrazate?disfraz=vampiro"',
    );
  });
});
