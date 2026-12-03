import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";
import { MemoryRouter } from "react-router-dom";
import App from "../App";
import { AppShell } from "../components/AppShell";
import { api } from "../services/api";
import { StartPage } from "./StartPage";

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("start page", () => {
  it("shows the tagline directly under the Scribble title", () => {
    vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
    const container = document.createElement("div");
    document.body.appendChild(container);
    const root = createRoot(container);
    try {
      act(() => root.render(
        <MemoryRouter initialEntries={["/"]}>
          <AppShell><StartPage /></AppShell>
        </MemoryRouter>
      ));
      const title = container.querySelector(".app-shell__title");
      expect(title?.textContent).toBe("Scribble");
      expect(title?.nextElementSibling?.textContent?.trim()).toBe("Draw, guess and have fun with friends");
    } finally {
      act(() => root.unmount());
      container.remove();
    }
  });

  it.each([
    { action: "Create Room", method: "createRoom" as const },
    { action: "Join Room", method: "joinRoom" as const },
  ])("opens and submits the $action flow from the start page", async ({ action, method }) => {
    vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
    const request = vi.spyOn(api, method).mockResolvedValue({
      participantId: "p1",
      room: { code: "ABCD", status: "lobby", participants: [], availableWords: [], roles: [] },
    });
    window.history.replaceState(null, "", "/");
    const container = document.createElement("div");
    document.body.appendChild(container);
    const root = createRoot(container);
    try {
      act(() => root.render(<App />));
      const link = Array.from(container.querySelectorAll("a")).find((item) => item.textContent?.trim() === action);
      if (!link) throw new Error(`${action} link missing`);
      act(() => link.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true, button: 0 })));
      expect(container.querySelector("h1")?.textContent).toBe(action);
      const form = container.querySelector("form");
      if (!form) throw new Error(`${action} form missing`);
      const inputs = form.querySelectorAll("input");
      const setValue = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set;
      if (!setValue || !inputs[0]) throw new Error("Player name input missing");
      act(() => {
        setValue.call(inputs[0], "Alex");
        inputs[0].dispatchEvent(new Event("input", { bubbles: true }));
        if (method === "joinRoom") {
          if (!inputs[1]) throw new Error("Room code input missing");
          setValue.call(inputs[1], "abcd");
          inputs[1].dispatchEvent(new Event("input", { bubbles: true }));
        }
      });
      await act(async () => form.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true })));
      if (method === "createRoom") expect(request).toHaveBeenCalledWith("Alex");
      else expect(request).toHaveBeenCalledWith("ABCD", "Alex");
      expect(container.querySelector(".room-code-badge__code")?.textContent).toBe("ABCD");
    } finally {
      act(() => root.unmount());
      container.remove();
    }
  });
});
