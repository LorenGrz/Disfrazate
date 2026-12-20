import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { importWithMaintenance } from "@/test/maintenance-flag";

async function renderHome(maintenance: boolean): Promise<string> {
  const { default: Home } = await importWithMaintenance(
    maintenance,
    () => import("./page"),
  );
  return renderToStaticMarkup(<Home />);
}

describe("Home Disfrazame buttons", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("should not link to the probador when maintenance is on", async () => {
    expect(await renderHome(true)).not.toContain('href="/disfrazate"');
  });

  it("should link to the probador from the hero and the closing section when maintenance is off", async () => {
    const links = (await renderHome(false)).match(/href="\/disfrazate"/g);

    expect(links).toHaveLength(2);
  });
});
