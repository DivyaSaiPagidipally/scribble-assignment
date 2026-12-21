import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";
import { MemoryRouter } from "react-router-dom";
import { StartPage } from "./StartPage";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("StartPage", () => {
  it("shows the welcome line on the home page", () => {
    vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
    const container = document.createElement("div");
    document.body.appendChild(container);
    const root = createRoot(container);
    try {
      act(() => root.render(
        <MemoryRouter initialEntries={["/"]}>
          <StartPage />
        </MemoryRouter>
      ));
      expect(container.querySelector(".start-hero__welcome")?.textContent).toBe("Welcome to Scribble");
    } finally {
      act(() => root.unmount());
      container.remove();
    }
  });
});
