import { afterEach, describe, expect, it, vi } from "vitest";
import { MAINTENANCE_KIND, MAINTENANCE_MESSAGE } from "@/lib/maintenance";
import { requestImage, requestScenes } from "./api-client";

const scene = { id: "a", label: "A", styleId: "flash", styleLabel: "Flash" };

function answer(status: number, body: unknown) {
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => Response.json(body, { status })),
  );
}

describe("api-client errors", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("should show the maintenance message without a retry when the API is in maintenance", async () => {
    answer(503, {
      error: { kind: MAINTENANCE_KIND, message: MAINTENANCE_MESSAGE },
    });

    const outcome = await requestScenes(
      "vampiro",
      4,
      [],
      new AbortController().signal,
    );

    expect(outcome).toEqual({
      ok: false,
      status: 503,
      message: MAINTENANCE_MESSAGE,
      retryable: false,
    });
  });

  it("should offer a retry when the probador is offline", async () => {
    answer(503, {
      error: { kind: "offline", message: "El probador está apagado" },
    });

    const outcome = await requestImage({
      photo: "AAAA",
      costumeSlug: "vampiro",
      scene,
      signal: new AbortController().signal,
    });

    expect(outcome).toEqual({
      ok: false,
      status: 503,
      message: "El probador está apagado",
      retryable: true,
    });
  });

  it("should offer a retry when the network fails", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => {
        throw new TypeError("fetch failed");
      }),
    );

    const outcome = await requestScenes(
      "vampiro",
      4,
      [],
      new AbortController().signal,
    );

    expect(outcome).toMatchObject({ ok: false, status: 0, retryable: true });
  });
});
