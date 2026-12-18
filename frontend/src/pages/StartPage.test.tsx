import { act } from "react";
import { createRoot } from "react-dom/client";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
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
    cleanup: () => {
      act(() => root.unmount());
      container.remove();
    }
  };
}

describe("start page room stats", () => {
  it("shows the rooms and players line from the stats endpoint under the title", async () => {
    vi.spyOn(api, "fetchRoomStats").mockResolvedValue({ rooms: 2, players: 5 });
    const { container, cleanup } = await renderStartPage();
    try {
      expect(api.fetchRoomStats).toHaveBeenCalledTimes(1);
      expect(container.querySelector(".start-stats")?.textContent).toBe("2 rooms open · 5 players");
      expect(container.querySelector("h1, h2")?.textContent).toBe("Scribble Game");
    } finally {
      cleanup();
    }
  });

  it("uses singular wording for one room and one player", async () => {
    vi.spyOn(api, "fetchRoomStats").mockResolvedValue({ rooms: 1, players: 1 });
    const { container, cleanup } = await renderStartPage();
    try {
      expect(container.querySelector(".start-stats")?.textContent).toBe("1 room open · 1 player");
    } finally {
      cleanup();
    }
  });

  it("still renders the Start page without the line when the stats request fails", async () => {
    vi.spyOn(api, "fetchRoomStats").mockRejectedValue(new Error("Network error"));
    const { container, cleanup } = await renderStartPage();
    try {
      expect(api.fetchRoomStats).toHaveBeenCalledTimes(1);
      expect(container.querySelector(".start-stats")).toBeNull();
      expect(container.textContent).toContain("Scribble Game");
      expect(container.textContent).toContain("Create Room");
      expect(container.textContent).toContain("Join Room");
    } finally {
      cleanup();
    }
  });
});
