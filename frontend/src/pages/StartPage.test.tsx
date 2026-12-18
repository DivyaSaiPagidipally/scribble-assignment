import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";
import { MemoryRouter } from "react-router-dom";
import { api } from "../services/api";
import { StartPage } from "./StartPage";

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

async function renderStartPage() {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  const container = document.createElement("div");
  document.body.appendChild(container);
  const root = createRoot(container);
  await act(async () => root.render(
    <MemoryRouter>
      <StartPage />
    </MemoryRouter>
  ));
  return {
    container,
    cleanup() {
      act(() => root.unmount());
      container.remove();
    }
  };
}

describe("StartPage room count", () => {
  it("shows the plural count of open rooms under the title", async () => {
    vi.spyOn(api, "fetchRoomCount").mockResolvedValue({ count: 3 });
    const { container, cleanup } = await renderStartPage();
    try {
      expect(api.fetchRoomCount).toHaveBeenCalledTimes(1);
      expect(container.querySelector(".start-hero__room-count")?.textContent).toBe("3 rooms open");
      expect(container.querySelector(".page-header + .start-hero__room-count")).not.toBeNull();
    } finally {
      cleanup();
    }
  });

  it("uses the singular for one open room", async () => {
    vi.spyOn(api, "fetchRoomCount").mockResolvedValue({ count: 1 });
    const { container, cleanup } = await renderStartPage();
    try {
      expect(container.querySelector(".start-hero__room-count")?.textContent).toBe("1 room open");
    } finally {
      cleanup();
    }
  });

  it("still renders the page without the line when the request fails", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("Failed to fetch")));
    const { container, cleanup } = await renderStartPage();
    try {
      await act(async () => new Promise((resolve) => setTimeout(resolve, 0)));
      expect(fetch).toHaveBeenCalledWith(expect.stringMatching(/\/api\/rooms\/count$/), expect.anything());
      expect(container.querySelector("h1")?.textContent).toBe("Scribble Game");
      expect(container.querySelector('a[href="/create-room"]')).not.toBeNull();
      expect(container.querySelector(".start-hero__room-count")).toBeNull();
      expect(container.textContent).not.toMatch(/open/);
    } finally {
      cleanup();
    }
  });

  it("omits the line when the backend answers with an error status", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({
      ok: false,
      json: () => Promise.resolve({ message: "Route not found" })
    } as unknown as Response));
    const { container, cleanup } = await renderStartPage();
    try {
      await act(async () => new Promise((resolve) => setTimeout(resolve, 0)));
      expect(container.querySelector("h1")?.textContent).toBe("Scribble Game");
      expect(container.querySelector(".start-hero__room-count")).toBeNull();
    } finally {
      cleanup();
    }
  });

  it("shows zero open rooms in the plural", async () => {
    vi.spyOn(api, "fetchRoomCount").mockResolvedValue({ count: 0 });
    const { container, cleanup } = await renderStartPage();
    try {
      expect(container.querySelector(".start-hero__room-count")?.textContent).toBe("0 rooms open");
    } finally {
      cleanup();
    }
  });
});
