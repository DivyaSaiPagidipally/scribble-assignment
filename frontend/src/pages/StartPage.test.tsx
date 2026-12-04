import { act } from "react";
import { createRoot } from "react-dom/client";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import { StartPage } from "./StartPage";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("start page", () => {
  it("shows the tagline directly under the Scribble Game heading", () => {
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
      const heading = container.querySelector("h1");
      const tagline = container.querySelector(".page-header__tagline");
      expect(heading?.textContent).toBe("Scribble Game");
      expect(tagline?.textContent).toBe("It's time for chillout");
      expect(heading?.nextElementSibling).toBe(tagline);
    } finally {
      act(() => root.unmount());
      container.remove();
    }
  });
});
