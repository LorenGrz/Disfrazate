import type * as React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { importWithMaintenance } from "@/test/maintenance-flag";

// Sin DOM no se puede enviar el formulario: el estado arranca con una
// búsqueda ya hecha que no está en el catálogo.
vi.mock("react", async (importOriginal) => {
  const actual = await importOriginal<typeof React>();
  return {
    ...actual,
    useState: () => [{ id: 1, query: "zzzz" }, () => undefined],
  };
});
vi.mock("./ScrapeCostume", () => ({
  ScrapeCostume: () => <p>boton-scrapear</p>,
}));

async function renderAfterSearch(maintenance: boolean): Promise<string> {
  const { FakeScraper } = await importWithMaintenance(
    maintenance,
    () => import("./FakeScraper"),
  );
  return renderToStaticMarkup(<FakeScraper />);
}

describe("FakeScraper after a search without results", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("should show the paused scraper instead of the scrape button when maintenance is on", async () => {
    const html = await renderAfterSearch(true);

    expect(html).toContain("El scraper está en mantenimiento");
    expect(html).not.toContain("boton-scrapear");
  });

  it("should offer the scrape button when maintenance is off", async () => {
    const html = await renderAfterSearch(false);

    expect(html).toContain("boton-scrapear");
    expect(html).not.toContain("El scraper está en mantenimiento");
  });
});
