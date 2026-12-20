import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { MAINTENANCE_MESSAGE } from "@/lib/maintenance";
import {
  MaintenanceBanner,
  ProbadorPaused,
  ScraperPaused,
} from "./Maintenance";

describe("MaintenanceBanner", () => {
  it("should show the maintenance message in a labelled landmark when rendered", () => {
    const html = renderToStaticMarkup(<MaintenanceBanner />);

    expect(html).toContain('aria-label="Aviso de mantenimiento"');
    expect(html).toContain(MAINTENANCE_MESSAGE);
  });
});

describe("ScraperPaused", () => {
  it("should render nothing when the archive already has results", () => {
    expect(renderToStaticMarkup(<ScraperPaused hasResults />)).toBe("");
  });

  it("should explain the scraper is paused without a button when there are no results", () => {
    const html = renderToStaticMarkup(<ScraperPaused hasResults={false} />);

    expect(html).toContain("mantenimiento");
    expect(html).not.toContain("<button");
  });
});

describe("ProbadorPaused", () => {
  it("should point to the catalog instead of the camera flow when the probador is paused", () => {
    const html = renderToStaticMarkup(<ProbadorPaused />);

    expect(html).toContain("mantenimiento");
    expect(html).toContain('href="/disfraces"');
    expect(html).not.toContain("<form");
    expect(html).not.toContain("<input");
  });
});
