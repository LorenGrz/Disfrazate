import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { importWithMaintenance } from "@/test/maintenance-flag";

// El portón lee cookies y el probador usa la cámara: se cortan en el borde.
vi.mock("./actions", () => ({ unlockEvent: vi.fn() }));
vi.mock("@/lib/event-gate.server", () => ({
  hasEventAccess: vi.fn(async () => false),
}));
vi.mock("@/lib/costumes.server", () => ({
  getAnyCostume: vi.fn(async () => undefined),
  listAllCostumes: vi.fn(async () => []),
}));
vi.mock("./_components/Probador", () => ({ Probador: () => null }));

async function renderProbador(maintenance: boolean): Promise<string> {
  const { default: DisfrazatePage } = await importWithMaintenance(
    maintenance,
    () => import("./page"),
  );
  return renderToStaticMarkup(
    <DisfrazatePage
      params={Promise.resolve({})}
      searchParams={Promise.resolve({})}
    />,
  );
}

describe("DisfrazatePage in maintenance", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("should show the paused probador without the gate when maintenance is on", async () => {
    const html = await renderProbador(true);

    expect(html).toContain("Cerrado por mantenimiento");
    expect(html).not.toContain("Abriendo el probador");
  });

  it("should open the gate instead of the paused probador when maintenance is off", async () => {
    const html = await renderProbador(false);

    expect(html).toContain("Abriendo el probador");
    expect(html).not.toContain("Cerrado por mantenimiento");
  });
});
