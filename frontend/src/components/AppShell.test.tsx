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

describe("AppShell footer", () => {
  it("shows a footer with the helll@scribble contact address as a mailto link", () => {
    act(() => root.render(<AppShell>content</AppShell>));
    const footer = container.querySelector("footer");
    if (!footer) throw new Error("Footer missing");
    const link = footer.querySelector("a");
    if (!link) throw new Error("Footer link missing");
    expect(footer.textContent).toContain("helll@scribble");
    expect(link.textContent).toBe("helll@scribble");
    expect(link.getAttribute("href")).toBe("mailto:helll@scribble");
  });

  it("keeps the page content inside the main region above the footer", () => {
    act(() => root.render(<AppShell>content</AppShell>));
    const main = container.querySelector("main");
    expect(main?.textContent).toBe("content");
    expect(main?.nextElementSibling?.tagName).toBe("FOOTER");
  });
});
