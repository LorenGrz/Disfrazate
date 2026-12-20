import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { ResultCard } from "./ResultCard";

const scene = { id: "a", label: "A", styleId: "flash", styleLabel: "Flash" };

function renderError(retryable: boolean): string {
  return renderToStaticMarkup(
    <ResultCard
      card={{ scene, status: { kind: "error", message: "No anda", retryable } }}
      index={0}
      costumeSlug="vampiro"
      onRetry={() => undefined}
      onOtherScene={() => undefined}
    />,
  );
}

describe("ResultCard errors", () => {
  it("should offer Reintentar when the error is retryable", () => {
    expect(renderError(true)).toContain("Reintentar");
  });

  it("should show the message without Reintentar when the error is not retryable", () => {
    const html = renderError(false);

    expect(html).toContain("No anda");
    expect(html).not.toContain("Reintentar");
  });
});
