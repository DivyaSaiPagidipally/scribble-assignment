import { act, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { RoomSnapshot } from "../services/api";
import { RoomStoreProvider, useRoomStore } from "../state/roomStore";
import { StartPage } from "./StartPage";

const room: RoomSnapshot = {
  code: "ABCD", status: "lobby", participants: [], availableWords: [], roles: ["drawer", "guesser"]
};

function SeededStart({ seed }: { seed?: RoomSnapshot }) {
  const store = useRoomStore();
  useEffect(() => {
    if (seed) store.setRoomSession({ participantId: "p1", room: seed });
  }, [seed, store]);
  return <StartPage />;
}

function renderStart(seed?: RoomSnapshot) {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  const container = document.createElement("div");
  document.body.appendChild(container);
  const root = createRoot(container);
  act(() => root.render(
    <RoomStoreProvider>
      <MemoryRouter><SeededStart seed={seed} /></MemoryRouter>
    </RoomStoreProvider>
  ));
  return {
    container,
    cleanup() {
      act(() => root.unmount());
      container.remove();
    }
  };
}

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("start page how to play link", () => {
  it("links to HOW_TO_PLAY.md on GitHub in a new tab, right after the heading", () => {
    const view = renderStart();
    try {
      const link = view.container.querySelector<HTMLAnchorElement>(".page-header + .start-hero__how-to");
      expect(link?.textContent).toBe("How to play");
      expect(link?.getAttribute("href"))
        .toBe("https://github.com/DivyaSaiPagidipally/scribble-assignment/blob/main/HOW_TO_PLAY.md");
      expect(link?.getAttribute("target")).toBe("_blank");
      expect(link?.getAttribute("rel")).toBe("noopener noreferrer");
    } finally {
      view.cleanup();
    }
  });
});

describe("start page room code", () => {
  it("shows no room code or Copy button when there is no room", () => {
    const view = renderStart();
    try {
      expect(view.container.querySelector(".room-code-badge")).toBeNull();
      expect(Array.from(view.container.querySelectorAll("button"), (b) => b.textContent)).not.toContain("Copy");
    } finally {
      view.cleanup();
    }
  });

  it("shows the current room code and copies it to the clipboard", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal("navigator", { clipboard: { writeText } });
    const view = renderStart(room);
    try {
      expect(view.container.querySelector(".room-code-badge__code")?.textContent).toBe("ABCD");
      const button = view.container.querySelector<HTMLButtonElement>(".room-code-badge__copy");
      await act(async () => button?.click());
      expect(writeText).toHaveBeenCalledWith("ABCD");
      expect(button?.textContent).toBe("Copied");
    } finally {
      view.cleanup();
    }
  });
});
