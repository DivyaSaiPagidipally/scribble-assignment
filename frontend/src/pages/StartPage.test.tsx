import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";
import { MemoryRouter } from "react-router-dom";
import { StartPage } from "./StartPage";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("start page", () => {
  it("shows the app version", () => {
    vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
    const container = document.createElement("div");
    document.body.appendChild(container);
    const root = createRoot(container);
    try {
      act(() => root.render(
        <MemoryRouter>
          <StartPage />
        </MemoryRouter>
      ));
      expect(container.querySelector(".app-version")?.textContent).toBe("Version 1.0");
    } finally {
      act(() => root.unmount());
      container.remove();
    }
  });
});
