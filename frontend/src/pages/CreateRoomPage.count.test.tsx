import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";
import { MemoryRouter } from "react-router-dom";
import { api } from "../services/api";
import { RoomStoreProvider } from "../state/roomStore";
import { CreateRoomPage } from "./CreateRoomPage";

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

async function renderCreateRoomPage() {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  const container = document.createElement("div");
  document.body.appendChild(container);
  const root = createRoot(container);
  await act(async () => root.render(
    <RoomStoreProvider>
      <MemoryRouter initialEntries={["/create-room"]}>
        <CreateRoomPage />
      </MemoryRouter>
    </RoomStoreProvider>
  ));
  return {
    container,
    unmount: () => {
      act(() => root.unmount());
      container.remove();
    }
  };
}

describe("create room page open room count", () => {
  it("shows 'N rooms open' under the form with the count from the backend", async () => {
    vi.spyOn(api, "fetchRoomCount").mockResolvedValue({ count: 5 });
    const { container, unmount } = await renderCreateRoomPage();
    try {
      const line = container.querySelector(".room-count");
      expect(line?.textContent).toBe("5 rooms open");
      expect(container.querySelector("form")?.nextElementSibling).toBe(line);
    } finally {
      unmount();
    }
  });

  it("uses the singular for one room", async () => {
    vi.spyOn(api, "fetchRoomCount").mockResolvedValue({ count: 1 });
    const { container, unmount } = await renderCreateRoomPage();
    try {
      expect(container.querySelector(".room-count")?.textContent).toBe("1 room open");
    } finally {
      unmount();
    }
  });

  it("shows '0 rooms open' when the backend holds no rooms", async () => {
    vi.spyOn(api, "fetchRoomCount").mockResolvedValue({ count: 0 });
    const { container, unmount } = await renderCreateRoomPage();
    try {
      expect(container.querySelector(".room-count")?.textContent).toBe("0 rooms open");
    } finally {
      unmount();
    }
  });

  it("leaves the form usable and shows no count when the count request fails", async () => {
    vi.spyOn(api, "fetchRoomCount").mockRejectedValue(new Error("Request failed"));
    const { container, unmount } = await renderCreateRoomPage();
    try {
      expect(container.querySelector(".room-count")).toBeNull();
      expect(container.querySelector("form")).not.toBeNull();
    } finally {
      unmount();
    }
  });

  it("reads a fresh count from the backend on every page load", async () => {
    const fetchRoomCount = vi.spyOn(api, "fetchRoomCount").mockResolvedValueOnce({ count: 2 }).mockResolvedValueOnce({ count: 3 });
    const first = await renderCreateRoomPage();
    try {
      expect(first.container.querySelector(".room-count")?.textContent).toBe("2 rooms open");
    } finally {
      first.unmount();
    }
    const reloaded = await renderCreateRoomPage();
    try {
      expect(reloaded.container.querySelector(".room-count")?.textContent).toBe("3 rooms open");
      expect(fetchRoomCount).toHaveBeenCalledTimes(2);
    } finally {
      reloaded.unmount();
    }
  });
});
