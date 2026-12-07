import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { RoomCodeBadge } from "./RoomCodeBadge";

const SHARE_HINT = "Share this code with friends to join";
const FAILED_HINT = "Copy failed; select the code manually.";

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
  vi.useRealTimers();
  Reflect.deleteProperty(navigator, "clipboard");
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

function button() {
  const element = container.querySelector("button");
  if (!element) throw new Error("Copy button missing");
  return element;
}

function hint() {
  const element = container.querySelector('[role="status"]');
  if (!element) throw new Error("Hint missing");
  return element;
}

function mockClipboard(writeText: (text: string) => Promise<void>) {
  Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText } });
}

function deferredClipboard() {
  const pending: { resolve: () => void; reject: (error: Error) => void }[] = [];
  const writeText = vi.fn(
    () =>
      new Promise<void>((resolve, reject) => {
        pending.push({ resolve, reject });
      }),
  );
  mockClipboard(writeText);
  return { writeText, pending };
}

describe("RoomCodeBadge characterisation", () => {
  it("renders the label, code, idle button and share hint", () => {
    act(() => root.render(<RoomCodeBadge code="Ab12" />));
    expect(container.querySelector(".room-code-badge__label")?.textContent).toBe("Room Code");
    expect(container.querySelector(".room-code-badge__row")).not.toBeNull();
    expect(button().className).toBe("button button--secondary room-code-badge__copy");
    expect(button().textContent).toBe("Copy");
    expect(hint().textContent).toBe(SHARE_HINT);
    expect(hint().className).toBe("room-code-badge__hint");
  });

  it("shows Copied and keeps the share hint after a successful copy", async () => {
    vi.useFakeTimers();
    mockClipboard(vi.fn().mockResolvedValue(undefined));
    act(() => root.render(<RoomCodeBadge code="Ab12" />));
    await act(async () => button().click());
    expect(button().textContent).toBe("Copied");
    expect(hint().textContent).toBe(SHARE_HINT);
  });

  it("returns to Copy after two seconds without a further click", async () => {
    vi.useFakeTimers();
    mockClipboard(vi.fn().mockResolvedValue(undefined));
    act(() => root.render(<RoomCodeBadge code="Ab12" />));
    await act(async () => button().click());
    act(() => vi.advanceTimersByTime(2000));
    expect(button().textContent).toBe("Copy");
  });

  it("restarts the two-second window on a second click and clears the earlier timer", async () => {
    vi.useFakeTimers();
    const clearSpy = vi.spyOn(globalThis, "clearTimeout");
    mockClipboard(vi.fn().mockResolvedValue(undefined));
    act(() => root.render(<RoomCodeBadge code="Ab12" />));
    await act(async () => button().click());
    act(() => vi.advanceTimersByTime(1000));
    await act(async () => button().click());
    expect(clearSpy).toHaveBeenCalled();
    act(() => vi.advanceTimersByTime(1500));
    expect(button().textContent).toBe("Copied");
    act(() => vi.advanceTimersByTime(500));
    expect(button().textContent).toBe("Copy");
  });

  it("shows the failure hint and keeps the Copy label when the clipboard rejects", async () => {
    mockClipboard(vi.fn().mockRejectedValue(new Error("denied")));
    act(() => root.render(<RoomCodeBadge code="ABCD" />));
    await act(async () => button().click());
    expect(button().textContent).toBe("Copy");
    expect(hint().textContent).toBe(FAILED_HINT);
  });

  it("clears a failure hint on the next successful copy", async () => {
    vi.useFakeTimers();
    mockClipboard(vi.fn().mockRejectedValue(new Error("denied")));
    act(() => root.render(<RoomCodeBadge code="ABCD" />));
    await act(async () => button().click());
    expect(hint().textContent).toBe(FAILED_HINT);
    mockClipboard(vi.fn().mockResolvedValue(undefined));
    await act(async () => button().click());
    expect(button().textContent).toBe("Copied");
    expect(hint().textContent).toBe(SHARE_HINT);
  });

  it("resets the button to Copy immediately when a click starts a new copy", async () => {
    vi.useFakeTimers();
    mockClipboard(vi.fn().mockResolvedValue(undefined));
    act(() => root.render(<RoomCodeBadge code="Ab12" />));
    await act(async () => button().click());
    expect(button().textContent).toBe("Copied");
    const pending = deferredClipboard();
    await act(async () => {
      button().click();
    });
    expect(button().textContent).toBe("Copy");
    expect(pending.writeText).toHaveBeenCalledWith("Ab12");
    await act(async () => pending.pending[0].resolve());
    expect(button().textContent).toBe("Copied");
  });

  it("ignores a superseded failure when a newer copy succeeds", async () => {
    const first = deferredClipboard();
    act(() => root.render(<RoomCodeBadge code="Ab12" />));
    act(() => button().click());
    const second = deferredClipboard();
    act(() => button().click());
    await act(async () => second.pending[0].resolve());
    expect(button().textContent).toBe("Copied");
    await act(async () => first.pending[0].reject(new Error("late")));
    expect(button().textContent).toBe("Copied");
    expect(hint().textContent).toBe(SHARE_HINT);
  });

  it("ignores a superseded success when a newer copy fails", async () => {
    const first = deferredClipboard();
    act(() => root.render(<RoomCodeBadge code="Ab12" />));
    act(() => button().click());
    const second = deferredClipboard();
    act(() => button().click());
    await act(async () => second.pending[0].reject(new Error("denied")));
    expect(hint().textContent).toBe(FAILED_HINT);
    await act(async () => first.pending[0].resolve());
    expect(button().textContent).toBe("Copy");
    expect(hint().textContent).toBe(FAILED_HINT);
  });

  it("does not show Copied when the component unmounts during a copy", async () => {
    const pending = deferredClipboard();
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
    act(() => root.render(<RoomCodeBadge code="Ab12" />));
    act(() => button().click());
    act(() => root.unmount());
    await act(async () => pending.pending[0].resolve());
    expect(consoleError).not.toHaveBeenCalled();
    expect(container.innerHTML).toBe("");
    root = createRoot(container);
  });

  it("does not show a failure when the component unmounts during a failing copy", async () => {
    const pending = deferredClipboard();
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
    act(() => root.render(<RoomCodeBadge code="Ab12" />));
    act(() => button().click());
    act(() => root.unmount());
    await act(async () => pending.pending[0].reject(new Error("denied")));
    expect(consoleError).not.toHaveBeenCalled();
    expect(container.innerHTML).toBe("");
    root = createRoot(container);
  });

  it("clears a pending reset timer on unmount without errors", async () => {
    vi.useFakeTimers();
    const clearSpy = vi.spyOn(globalThis, "clearTimeout");
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
    mockClipboard(vi.fn().mockResolvedValue(undefined));
    act(() => root.render(<RoomCodeBadge code="Ab12" />));
    await act(async () => button().click());
    act(() => root.unmount());
    expect(clearSpy).toHaveBeenCalled();
    act(() => vi.advanceTimersByTime(2000));
    expect(consoleError).not.toHaveBeenCalled();
    root = createRoot(container);
  });

  it("returns to Copy and the share hint when the room code changes after a copy", async () => {
    vi.useFakeTimers();
    mockClipboard(vi.fn().mockResolvedValue(undefined));
    act(() => root.render(<RoomCodeBadge code="OLD" />));
    await act(async () => button().click());
    expect(button().textContent).toBe("Copied");
    act(() => root.render(<RoomCodeBadge code="NEW" />));
    expect(button().textContent).toBe("Copy");
    expect(container.querySelector(".room-code-badge__code")?.textContent).toBe("NEW");
    expect(hint().textContent).toBe(SHARE_HINT);
  });

  it("clears a failure hint when the room code changes", async () => {
    mockClipboard(vi.fn().mockRejectedValue(new Error("denied")));
    act(() => root.render(<RoomCodeBadge code="OLD" />));
    await act(async () => button().click());
    expect(hint().textContent).toBe(FAILED_HINT);
    act(() => root.render(<RoomCodeBadge code="NEW" />));
    expect(hint().textContent).toBe(SHARE_HINT);
  });

  it("copies the latest code after the room code changes", async () => {
    const pending = deferredClipboard();
    act(() => root.render(<RoomCodeBadge code="OLD" />));
    act(() => root.render(<RoomCodeBadge code="NEW" />));
    await act(async () => {
      button().click();
    });
    expect(pending.writeText).toHaveBeenCalledWith("NEW");
  });
});
