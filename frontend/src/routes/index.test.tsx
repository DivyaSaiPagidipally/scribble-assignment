import { act, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";
import { RoomStoreProvider, useRoomState, useRoomStore } from "../state/roomStore";
import { AppRoutes } from "./index";

function SeededRoutes() {
  const store = useRoomStore();
  const { room } = useRoomState();
  useEffect(() => {
    store.setRoomSession({
      participantId: "p1",
      room: { code: "ABCD", status: "lobby", participants: [], availableWords: [], roles: ["drawer", "guesser"] }
    });
  }, [store]);
  return room ? <AppRoutes /> : null;
}

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe("app footer", () => {
  it.each([
    ["/", "Create Room"],
    ["/create-room", "Create Room"],
    ["/join-room", "Join Room"],
    ["/lobby", "Lobby"],
    ["/game", "Guess the Word!"],
  ])("shows Scribble and the current year on %s", (path, pageText) => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2032, 5, 1));
    vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
    window.history.pushState({}, "", path);
    const container = document.createElement("div");
    document.body.appendChild(container);
    const root = createRoot(container);
    try {
      act(() => root.render(<RoomStoreProvider><SeededRoutes /></RoomStoreProvider>));
      expect(container.querySelector("main")?.textContent).toContain(pageText);
      expect(container.querySelector(".app-shell > footer")?.textContent).toContain("Scribble");
      expect(container.querySelector(".app-shell > footer")?.textContent).toContain("2032");
    } finally {
      act(() => root.unmount());
      container.remove();
    }
  });
});
