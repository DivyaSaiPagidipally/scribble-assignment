import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { AppRoutes } from "../routes";
import { RoomStoreProvider } from "../state/roomStore";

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
  vi.restoreAllMocks();
});

function renderAt(path: string) {
  window.history.pushState({}, "", path);
  act(() => root.render(
    <RoomStoreProvider>
      <AppRoutes />
    </RoomStoreProvider>
  ));
  const footer = container.querySelector("footer");
  if (!footer) throw new Error(`Footer missing on ${path}`);
  return footer;
}

describe("AppShell footer", () => {
  it.each(["/", "/create-room", "/join-room", "/lobby", "/game"])(
    "shows a footer containing Scribble on %s",
    (path) => {
      const footer = renderAt(path);
      expect(footer.textContent).toContain("Scribble");
    }
  );

  it("places the footer after the page content so it sits below and does not cover it", () => {
    renderAt("/");
    const main = container.querySelector("main");
    const footer = container.querySelector("footer");
    if (!main || !footer) throw new Error("main or footer missing");
    expect(main.compareDocumentPosition(footer) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(footer.parentElement).toBe(main.parentElement);
    expect(main.nextElementSibling).toBe(footer);
  });
});
