import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { MemoryRouter } from "react-router-dom";
import { StartPage } from "./StartPage";

let container: HTMLDivElement;
let root: Root;

beforeEach(() => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  act(() => root.render(
    <MemoryRouter>
      <StartPage />
    </MemoryRouter>
  ));
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
  vi.unstubAllGlobals();
});

describe("start page", () => {
  it("shows quick tips under the intro", () => {
    const tips = container.querySelector(".start-tips");
    expect(tips?.getAttribute("aria-label")).toBe("Quick tips");
    expect(tips?.querySelector("h2")?.textContent).toBe("Quick tips");
    const items = Array.from(tips?.querySelectorAll("li") ?? []).map((li) => li.textContent);
    expect(items).toEqual(["Take turns drawing.", "Guess in the chat.", "Faster guesses score more."]);

    const header = container.querySelector(".page-header");
    const buttons = container.querySelector(".button-row--hero");
    if (!tips || !header || !buttons) throw new Error("Start page elements missing");
    expect(header.compareDocumentPosition(tips) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(tips.compareDocumentPosition(buttons) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it("shows the player count hint under the buttons", () => {
    const hint = container.querySelector(".start-hero__players-hint");
    expect(hint?.textContent).toBe("Players: 2\u20138");
    expect(hint?.previousElementSibling?.classList.contains("button-row--hero")).toBe(true);
    expect(container.querySelector('a[href="/create-room"]')?.textContent).toBe("Create Room");
    expect(container.querySelector('a[href="/join-room"]')?.textContent).toBe("Join Room");
  });

  it("keeps the Draw, Guess and Win cards", () => {
    const text = container.querySelector(".hero__grid")?.textContent ?? "";
    expect(text).toContain("Draw");
    expect(text).toContain("Guess");
    expect(text).toContain("Win");
  });
});
