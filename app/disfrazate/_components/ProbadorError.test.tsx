import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { ProbadorError } from "./ProbadorError";

function renderError(retryable: boolean): string {
  return renderToStaticMarkup(
    <ProbadorError
      message="No anda"
      retryable={retryable}
      onRetry={() => undefined}
      onReset={() => undefined}
    />,
  );
}

describe("ProbadorError", () => {
  it("should offer Probar de nuevo when the error is retryable", () => {
    expect(renderError(true)).toContain("Probar de nuevo");
  });

  it("should show the message without Probar de nuevo when the error is not retryable", () => {
    const html = renderError(false);

    expect(html).toContain("No anda");
    expect(html).toContain("Elegir otro disfraz");
    expect(html).not.toContain("Probar de nuevo");
  });
});
