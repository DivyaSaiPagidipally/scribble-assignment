import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";
import { AppShell } from "./AppShell";

function renderShell() {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  const container = document.createElement("div");
  document.body.appendChild(container);
  const root = createRoot(container);
  act(() => root.render(<AppShell><p>Page</p></AppShell>));
  return {
    container,
    cleanup() {
      act(() => root.unmount());
      container.remove();
    }
  };
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("AppShell", () => {
  it("shows a Help link in the header pointing to GitHub issues", () => {
    const { container, cleanup } = renderShell();
    const header = container.querySelector("header");
    const help = Array.from(header?.querySelectorAll("a") ?? []).find((link) => link.textContent === "Help");

    expect(help).toBeDefined();
    expect(help?.getAttribute("href")).toBe("https://github.com/DivyaSaiPagidipally/scribble-assignment/issues");
    cleanup();
  });
});
