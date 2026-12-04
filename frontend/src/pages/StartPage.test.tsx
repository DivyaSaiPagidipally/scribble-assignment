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

describe("start page word count", () => {
  it("shows the number of seed words under the main heading", async () => {
    vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
    vi.spyOn(api, "fetchWords").mockResolvedValue({
      words: ["rocket", "pizza", "castle"]
    });
    const container = document.createElement("div");
    document.body.appendChild(container);
    const root = createRoot(container);
    try {
      await act(async () => root.render(
        <MemoryRouter>
          <StartPage />
        </MemoryRouter>
      ));
      const heading = container.querySelector("h1");
      const line = container.querySelector(".start-word-count");
      expect(heading?.textContent).toBe("Scribble Game");
      expect(line?.textContent).toBe("3 words to draw");
      expect(container.querySelector(".page-header")?.nextElementSibling).toBe(line);
    } finally {
      act(() => root.unmount());
      container.remove();
    }
  });

  it("hides the word count and keeps the start page usable when the backend is unreachable", async () => {
    vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
    vi.spyOn(api, "fetchWords").mockRejectedValue(new TypeError("Failed to fetch"));
    const container = document.createElement("div");
    document.body.appendChild(container);
    const root = createRoot(container);
    try {
      await act(async () => root.render(
        <MemoryRouter>
          <StartPage />
        </MemoryRouter>
      ));
      expect(container.querySelector(".start-word-count")).toBeNull();
      expect(container.querySelector("h1")?.textContent).toBe("Scribble Game");
      expect(container.querySelector('a[href="/create-room"]')?.textContent).toBe("Create Room");
      expect(container.querySelector('a[href="/join-room"]')?.textContent).toBe("Join Room");
    } finally {
      act(() => root.unmount());
      container.remove();
    }
  });
});
