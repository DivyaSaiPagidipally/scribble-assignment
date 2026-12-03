import { act } from "react";
import { createRoot } from "react-dom/client";
import { describe, expect, it, vi } from "vitest";
import { MemoryRouter } from "react-router-dom";
import { StartPage } from "./StartPage";

describe("Start page", () => {
  it("shows the room code help line under Join Room", () => {
    vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
    const container = document.createElement("div");
    document.body.appendChild(container);
    const root = createRoot(container);
    try {
      act(() => root.render(<MemoryRouter><StartPage /></MemoryRouter>));
      const joinLink = container.querySelector('a[href="/join-room"]');
      expect(joinLink?.textContent?.trim()).toBe("Join Room");
      expect(joinLink?.nextElementSibling?.textContent).toBe("Ask a friend for the room code");
    } finally {
      act(() => root.unmount());
      container.remove();
      vi.unstubAllGlobals();
    }
  });
});
