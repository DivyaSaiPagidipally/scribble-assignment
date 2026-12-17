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
    <MemoryRouter initialEntries={["/"]}>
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
  it("shows three quick tips under the intro", () => {
    const tips = container.querySelector(".quick-tips");
    const buttons = container.querySelector(".button-row--hero");
    const intro = container.querySelector(".page-header");
    if (!tips || !buttons || !intro) throw new Error("Start page section missing");

    expect(tips.querySelector("h2")?.textContent).toBe("Quick tips");
    expect(Array.from(tips.querySelectorAll("li"), (li) => li.textContent)).toEqual([
      "Take turns drawing.",
      "Guess in the chat.",
      "Faster guesses score more.",
    ]);
    expect(intro.compareDocumentPosition(tips) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(tips.compareDocumentPosition(buttons) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it("keeps the Create Room and Join Room links and the three step cards", () => {
    const hrefs = Array.from(container.querySelectorAll(".button-row--hero a"), (a) => a.getAttribute("href"));
    expect(hrefs).toEqual(["/create-room", "/join-room"]);
    expect(container.querySelectorAll(".hero__grid .card")).toHaveLength(3);
  });
});
