import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { importWithMaintenance } from "@/test/maintenance-flag";

// next/font solo funciona compilado por Next.
vi.mock("next/font/google", () => ({
  Archivo: () => ({ variable: "font-archivo" }),
}));

async function renderLayout(maintenance: boolean): Promise<string> {
  const { default: RootLayout } = await importWithMaintenance(
    maintenance,
    () => import("./layout"),
  );
  return renderToStaticMarkup(
    <RootLayout params={Promise.resolve({})}>
      <main>contenido</main>
    </RootLayout>,
  );
}

describe("RootLayout maintenance banner", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("should show the banner when maintenance is on", async () => {
    expect(await renderLayout(true)).toContain(
      'aria-label="Aviso de mantenimiento"',
    );
  });

  it("should not show the banner when maintenance is off", async () => {
    expect(await renderLayout(false)).not.toContain(
      'aria-label="Aviso de mantenimiento"',
    );
  });
});
