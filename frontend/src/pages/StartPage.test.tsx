import { act, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { RoomSnapshot } from "../services/api";
import { RoomStoreProvider, useRoomStore } from "../state/roomStore";
import { StartPage } from "./StartPage";

const room: RoomSnapshot = {
  code: "ABCD",
  status: "lobby",
  participants: [{ id: "p1", name: "Ada", role: "drawer", joinedAt: "2025-01-01" }],
  availableWords: [],
  roles: ["drawer", "guesser"]
};

function SeededStart({ seed }: { seed: RoomSnapshot | null }) {
  const store = useRoomStore();
  useEffect(() => {
    if (seed) store.setRoomSession({ participantId: "p1", room: seed });
  }, [seed, store]);
  return <StartPage />;
}

function renderStart(seed: RoomSnapshot | null) {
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

function copyButton(container: HTMLElement) {
  return Array.from(container.querySelectorAll("button")).find((item) => item.textContent === "Copy" || item.textContent === "Copied");
}

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("start page room code", () => {
  it("shows no room code or Copy button when the player is not in a room", () => {
    const view = renderStart(null);
    try {
      expect(view.container.querySelector(".room-code-badge")).toBeNull();
      expect(view.container.textContent).not.toContain("Your room");
      expect(copyButton(view.container)).toBeUndefined();
    } finally {
      view.cleanup();
    }
  });

  it("shows the current room code with a Copy button that copies it", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal("navigator", { clipboard: { writeText } });
    const view = renderStart(room);
    try {
      expect(view.container.querySelector(".start-room")?.textContent).toContain("Your room");
      expect(view.container.querySelector(".room-code-badge__code")?.textContent).toBe("ABCD");
      const button = copyButton(view.container);
      expect(button?.textContent).toBe("Copy");
      await act(async () => button?.click());
      expect(writeText).toHaveBeenCalledWith("ABCD");
      expect(button?.textContent).toBe("Copied");
    } finally {
      view.cleanup();
    }
  });

  it("keeps the Create Room and Join Room links", () => {
    const view = renderStart(room);
    try {
      const links = Array.from(view.container.querySelectorAll("a"), (link) => [link.textContent, link.getAttribute("href")]);
      expect(links).toEqual(expect.arrayContaining([["Create Room", "/create-room"], ["Join Room", "/join-room"]]));
    } finally {
      view.cleanup();
    }
  });
});
