import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { api } from "../services/api";
import { RoomStoreProvider } from "../state/roomStore";
import { JoinRoomPage } from "./JoinRoomPage";
import { LobbyPage } from "./LobbyPage";

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("join room", () => {
  it("shows the welcome line directly under the Join Room heading", () => {
    vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
    const container = document.createElement("div");
    document.body.appendChild(container);
    const root = createRoot(container);
    try {
      act(() => root.render(
        <RoomStoreProvider>
          <MemoryRouter>
            <JoinRoomPage />
          </MemoryRouter>
        </RoomStoreProvider>
      ));
      const heading = container.querySelector("h1");
      expect(heading?.textContent).toBe("Join Room");
      expect(heading?.nextElementSibling?.textContent).toBe("Enter a room code to join your friends");
    } finally {
      act(() => root.unmount());
      container.remove();
    }
  });

  it("joins with the entered name and code and shows the joined player in the lobby", async () => {
    vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
    const joinRoom = vi.spyOn(api, "joinRoom").mockResolvedValue({
      participantId: "p2",
      room: {
        code: "ABCD", status: "lobby", availableWords: [], roles: [],
        participants: [{ id: "p2", name: "Bob", role: "guesser", joinedAt: "2025-01-02" }],
      },
    });
    const container = document.createElement("div");
    document.body.appendChild(container);
    const root = createRoot(container);
    try {
      act(() => root.render(
        <RoomStoreProvider>
          <MemoryRouter initialEntries={["/join-room"]}>
            <Routes>
              <Route path="/join-room" element={<JoinRoomPage />} />
              <Route path="/lobby" element={<LobbyPage />} />
            </Routes>
          </MemoryRouter>
        </RoomStoreProvider>
      ));
      const inputs = container.querySelectorAll("input");
      const setValue = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set;
      if (!setValue || inputs.length !== 2) throw new Error("Join room inputs missing");
      act(() => {
        setValue.call(inputs[0], "Bob");
        inputs[0].dispatchEvent(new Event("input", { bubbles: true }));
        setValue.call(inputs[1], "abcd");
        inputs[1].dispatchEvent(new Event("input", { bubbles: true }));
      });
      const form = container.querySelector("form");
      if (!form) throw new Error("Join room form missing");
      await act(async () => form.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true })));
      expect(joinRoom).toHaveBeenCalledWith("ABCD", "Bob");
      expect(container.querySelector("h1")?.textContent).toBe("Lobby");
      expect(container.querySelector(".room-code-badge__code")?.textContent).toBe("ABCD");
      expect(container.querySelector(".player-card--current")?.textContent).toContain("Bob (You)");
    } finally {
      act(() => root.unmount());
      container.remove();
    }
  });
});
