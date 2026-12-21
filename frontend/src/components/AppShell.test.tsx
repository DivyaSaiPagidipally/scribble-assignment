import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { AppShell } from "./AppShell";

let container: HTMLDivElement;
let root: Root;

beforeEach(() => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
  vi.unstubAllGlobals();
});

describe("AppShell", () => {
  it("shows a footer that says Made with Scribble after the page content", () => {
    act(() => root.render(<AppShell><p>Page content</p></AppShell>));
    const footer = container.querySelector("footer");
    expect(footer?.textContent).toBe("Made with Scribble");
    expect(container.querySelector("main")?.nextElementSibling).toBe(footer);
  });
});
