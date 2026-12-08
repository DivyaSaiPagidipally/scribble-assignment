import { Component, act, type PropsWithChildren } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";
import { api, type RoomSnapshot } from "../services/api";
import { RoomStoreProvider, useRoomState, useRoomStore, type RoomState } from "./roomStore";

type Store = ReturnType<typeof useRoomStore>;

const room: RoomSnapshot = {
  code: "ABCD", status: "lobby", participants: [], availableWords: [], roles: []
};
const session = { participantId: "p1", room };

function renderProbe() {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  const container = document.createElement("div");
  document.body.appendChild(container);
  const root = createRoot(container);
  let captured: Store | null = null;

  function Probe() {
    captured = useRoomStore();
    useRoomState();
    return null;
  }

  act(() => root.render(<RoomStoreProvider><Probe /></RoomStoreProvider>));
  if (!captured) throw new Error("Store not rendered");
  const store: Store = captured;
  return {
    store,
    state: (): RoomState => store.getSnapshot(),
    cleanup() {
      act(() => root.unmount());
      container.remove();
    }
  };
}

// Runs a store call inside async act and returns its outcome, so a rejected
// request is inspected by the test rather than escaping act.
async function settle<T>(operation: () => Promise<T>) {
  let outcome: { value: T } | { error: unknown } | undefined;
  await act(async () => {
    try {
      outcome = { value: await operation() };
    } catch (error) {
      outcome = { error };
    }
  });
  if (!outcome) throw new Error("Operation did not settle");
  return outcome;
}

function recordStates(store: Store): RoomState[] {
  const states: RoomState[] = [];
  store.subscribe(() => states.push(store.getSnapshot()));
  return states;
}

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("roomStore characterisation", () => {
  it("starts with no room, no participant, no error and not loading", () => {
    const view = renderProbe();
    try {
      expect(view.state()).toEqual({ room: null, participantId: null, error: null, isLoading: false });
    } finally {
      view.cleanup();
    }
  });

  it("createRoom stores the participant and room, then returns the response", async () => {
    vi.spyOn(api, "createRoom").mockResolvedValue(session);
    const view = renderProbe();
    try {
      const outcome = await settle(() => view.store.createRoom("Ada"));
      expect(api.createRoom).toHaveBeenCalledWith("Ada");
      expect(outcome).toEqual({ value: session });
      expect(view.state()).toEqual({ room, participantId: "p1", error: null, isLoading: false });
    } finally {
      view.cleanup();
    }
  });

  it("createRoom sets loading first, then clears it after the request settles", async () => {
    vi.spyOn(api, "createRoom").mockResolvedValue(session);
    const view = renderProbe();
    try {
      const states = recordStates(view.store);
      await settle(() => view.store.createRoom("Ada"));
      expect(states.map((state) => [state.isLoading, state.error, state.participantId])).toEqual([
        [true, null, null],
        [false, null, null],
        [false, null, "p1"]
      ]);
    } finally {
      view.cleanup();
    }
  });

  it("joinRoom passes the code and name, then stores the session", async () => {
    vi.spyOn(api, "joinRoom").mockResolvedValue(session);
    const view = renderProbe();
    try {
      const outcome = await settle(() => view.store.joinRoom("ABCD", "Bob"));
      expect(api.joinRoom).toHaveBeenCalledWith("ABCD", "Bob");
      expect(outcome).toEqual({ value: session });
      expect(view.state()).toEqual({ room, participantId: "p1", error: null, isLoading: false });
    } finally {
      view.cleanup();
    }
  });

  it("createRoom records the error message, clears loading and rethrows the error", async () => {
    vi.spyOn(api, "createRoom").mockRejectedValue(new Error("Name taken"));
    const view = renderProbe();
    try {
      const states = recordStates(view.store);
      const outcome = await settle(() => view.store.createRoom("Ada"));
      expect(outcome).toEqual({ error: new Error("Name taken") });
      expect(states.map((state) => [state.isLoading, state.error])).toEqual([
        [true, null],
        [true, "Name taken"],
        [false, "Name taken"]
      ]);
      expect(view.state()).toEqual({ room: null, participantId: null, error: "Name taken", isLoading: false });
    } finally {
      view.cleanup();
    }
  });

  it("uses a generic message when the failure is not an Error", async () => {
    vi.spyOn(api, "joinRoom").mockRejectedValue("boom");
    const view = renderProbe();
    try {
      const outcome = await settle(() => view.store.joinRoom("ABCD", "Bob"));
      expect(outcome).toEqual({ error: "boom" });
      expect(view.state().error).toBe("Unexpected request failure");
      expect(view.state().isLoading).toBe(false);
    } finally {
      view.cleanup();
    }
  });

  it("a new loading operation clears the previous error before it starts", async () => {
    vi.spyOn(api, "createRoom")
      .mockRejectedValueOnce(new Error("First failed"))
      .mockResolvedValueOnce(session);
    const view = renderProbe();
    try {
      await settle(() => view.store.createRoom("Ada"));
      expect(view.state().error).toBe("First failed");
      const states = recordStates(view.store);
      await settle(() => view.store.createRoom("Ada"));
      expect(states[0]).toMatchObject({ isLoading: true, error: null });
      expect(view.state().error).toBeNull();
    } finally {
      view.cleanup();
    }
  });

  it("fetchRoom returns null and makes no request when there is no room", async () => {
    vi.spyOn(api, "fetchRoom").mockResolvedValue({ room });
    const view = renderProbe();
    try {
      const outcome = await settle(() => view.store.fetchRoom());
      expect(outcome).toEqual({ value: null });
      expect(api.fetchRoom).not.toHaveBeenCalled();
      expect(view.state().room).toBeNull();
    } finally {
      view.cleanup();
    }
  });

  it("fetchRoom requests the stored room code with the stored participant id", async () => {
    vi.spyOn(api, "createRoom").mockResolvedValue(session);
    const refreshed: RoomSnapshot = { ...room, status: "lobby", roles: ["drawer"] };
    const fetchRoom = vi.spyOn(api, "fetchRoom").mockResolvedValue({ room: refreshed });
    const view = renderProbe();
    try {
      await settle(() => view.store.createRoom("Ada"));
      const outcome = await settle(() => view.store.fetchRoom());
      expect(fetchRoom).toHaveBeenCalledWith("ABCD", "p1");
      expect(outcome).toEqual({ value: refreshed });
      expect(view.state()).toEqual({ room: refreshed, participantId: "p1", error: null, isLoading: false });
    } finally {
      view.cleanup();
    }
  });

  it("fetchRoom does not set loading, and clears an earlier error when it succeeds", async () => {
    vi.spyOn(api, "createRoom").mockResolvedValue(session);
    vi.spyOn(api, "joinRoom").mockRejectedValue(new Error("Nope"));
    vi.spyOn(api, "fetchRoom").mockResolvedValue({ room });
    const view = renderProbe();
    try {
      await settle(() => view.store.createRoom("Ada"));
      await settle(() => view.store.joinRoom("ABCD", "Bob"));
      expect(view.state().error).toBe("Nope");
      const states = recordStates(view.store);
      await settle(() => view.store.fetchRoom());
      expect(states.map((state) => state.isLoading)).toEqual([false]);
      expect(view.state().error).toBeNull();
    } finally {
      view.cleanup();
    }
  });

  it("fetchRoom rejects without changing the stored room when the request fails", async () => {
    vi.spyOn(api, "createRoom").mockResolvedValue(session);
    vi.spyOn(api, "fetchRoom").mockRejectedValue(new Error("Network error"));
    const view = renderProbe();
    try {
      await settle(() => view.store.createRoom("Ada"));
      const before = view.state().room;
      const outcome = await settle(() => view.store.fetchRoom());
      expect(outcome).toEqual({ error: new Error("Network error") });
      expect(view.state().room).toBe(before);
      expect(view.state().isLoading).toBe(false);
    } finally {
      view.cleanup();
    }
  });

  it("useRoomStore throws when no provider is present", () => {
    vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
    const container = document.createElement("div");
    document.body.appendChild(container);
    const root = createRoot(container);
    const errors = vi.spyOn(console, "error").mockImplementation(() => undefined);
    const caught: unknown[] = [];
    class Boundary extends Component<PropsWithChildren, { failed: boolean }> {
      state = { failed: false };
      static getDerivedStateFromError() {
        return { failed: true };
      }
      componentDidCatch(error: unknown) {
        caught.push(error);
      }
      render() {
        return this.state.failed ? null : this.props.children;
      }
    }
    function Probe() {
      useRoomStore();
      return null;
    }
    try {
      act(() => root.render(<Boundary><Probe /></Boundary>));
      expect(caught).toHaveLength(1);
      expect((caught[0] as Error).message).toBe("RoomStoreProvider is missing");
    } finally {
      errors.mockRestore();
      act(() => root.unmount());
      container.remove();
    }
  });
});
