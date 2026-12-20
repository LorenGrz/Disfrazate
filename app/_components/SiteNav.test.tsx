import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { importWithMaintenance } from "@/test/maintenance-flag";

async function renderNav(maintenance: boolean): Promise<string> {
  const { SiteNav } = await importWithMaintenance(
    maintenance,
    () => import("./SiteNav"),
  );
  return renderToStaticMarkup(<SiteNav />);
}

describe("SiteNav Disfrazame button", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("should hide the Disfrazame button when maintenance is on", async () => {
    const html = await renderNav(true);

    expect(html).not.toContain('href="/disfrazate"');
    expect(html).not.toContain("Disfrazame");
    // El nav no queda vacío en pantallas angostas.
    expect(html).toMatch(/<a class="press py-3[^"]*" href="\/disfraces">/);
  });

  it("should show the Disfrazame button when maintenance is off", async () => {
    expect(await renderNav(false)).toContain('href="/disfrazate"');
  });
});
