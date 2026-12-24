import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";
import { MemoryRouter } from "react-router-dom";
import { StartPage } from "./StartPage";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("start page", () => {
  it("shows the Hello scribble greeting on the main page", () => {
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
      const greeting = container.querySelector(".start-hero__greeting");
      expect(greeting?.textContent).toBe("Hello scribble");
    } finally {
      act(() => root.unmount());
      container.remove();
    }
  });
});
