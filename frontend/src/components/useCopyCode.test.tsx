import { act, useEffect } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useCopyCode, type CopyState } from "./useCopyCode";

type Hook = ReturnType<typeof useCopyCode>;

let container: HTMLDivElement;
let root: Root;
let latest: Hook | undefined;

function Probe({ code }: { code: string }) {
  const result = useCopyCode(code);
  useEffect(() => {
    latest = result;
  });
  return <span data-state={result.copyState} />;
}

function render(code: string) {
  act(() => root.render(<Probe code={code} />));
}

function hook(): Hook {
  if (!latest) throw new Error("Hook not rendered");
  return latest;
}

function state(): CopyState {
  return hook().copyState;
}

function setClipboard(writeText: ((text: string) => Promise<void>) | undefined) {
  Object.defineProperty(navigator, "clipboard", {
    configurable: true,
    value: writeText === undefined ? undefined : { writeText },
  });
}

beforeEach(() => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  latest = undefined;
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
  vi.useRealTimers();
  Reflect.deleteProperty(navigator, "clipboard");
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("useCopyCode", () => {
  it("starts idle", () => {
    render("ABCD");
    expect(state()).toBe("idle");
  });

  it("copies the code, shows copied, then resets to idle after 2000 ms", async () => {
    vi.useFakeTimers();
    const writeText = vi.fn().mockResolvedValue(undefined);
    setClipboard(writeText);
    render("ABCD");

    await act(() => hook().copy());
    expect(writeText).toHaveBeenCalledWith("ABCD");
    expect(state()).toBe("copied");

    act(() => vi.advanceTimersByTime(1999));
    expect(state()).toBe("copied");
    act(() => vi.advanceTimersByTime(1));
    expect(state()).toBe("idle");
  });

  it("shows error when the clipboard write rejects", async () => {
    setClipboard(vi.fn().mockRejectedValue(new Error("denied")));
    render("ABCD");

    await act(() => hook().copy());
    expect(state()).toBe("error");
  });

  it("shows error when the clipboard API is unavailable", async () => {
    setClipboard(undefined);
    render("ABCD");

    await act(() => hook().copy());
    expect(state()).toBe("error");
  });

  it("ignores the first copy result when a second copy starts before it resolves", async () => {
    vi.useFakeTimers();
    const resolvers: Array<() => void> = [];
    const rejecters: Array<(error: Error) => void> = [];
    setClipboard(() => new Promise<void>((resolve, reject) => {
      resolvers.push(resolve);
      rejecters.push(reject);
    }));
    render("ABCD");

    let first!: Promise<void>;
    let second!: Promise<void>;
    act(() => {
      first = hook().copy();
      second = hook().copy();
    });

    // First (stale) request fails: must not show error.
    await act(async () => {
      rejecters[0](new Error("late failure"));
      await first;
    });
    expect(state()).toBe("idle");

    // Second (current) request succeeds: shows copied.
    await act(async () => {
      resolvers[1]();
      await second;
    });
    expect(state()).toBe("copied");
  });

  it("ignores a stale successful copy when a newer copy is pending", async () => {
    const resolvers: Array<() => void> = [];
    setClipboard(() => new Promise<void>((resolve) => { resolvers.push(resolve); }));
    render("ABCD");

    let first!: Promise<void>;
    let second!: Promise<void>;
    act(() => {
      first = hook().copy();
      second = hook().copy();
    });

    await act(async () => {
      resolvers[0]();
      await first;
    });
    expect(state()).toBe("idle");

    await act(async () => {
      resolvers[1]();
      await second;
    });
    expect(state()).toBe("copied");
  });

  it("resets to idle and ignores a pending copy when the code changes", async () => {
    vi.useFakeTimers();
    let resolveCopy: () => void = () => {};
    setClipboard(() => new Promise<void>((resolve) => { resolveCopy = resolve; }));
    render("OLD");

    let pending!: Promise<void>;
    act(() => {
      pending = hook().copy();
    });
    render("NEW");
    expect(state()).toBe("idle");

    await act(async () => {
      resolveCopy();
      await pending;
    });
    expect(state()).toBe("idle");
  });

  it("resets copied to idle when the code changes before the timer fires", async () => {
    vi.useFakeTimers();
    setClipboard(vi.fn().mockResolvedValue(undefined));
    render("OLD");

    await act(() => hook().copy());
    expect(state()).toBe("copied");

    render("NEW");
    expect(state()).toBe("idle");
  });

  it("restarts the 2000 ms reset timer on each new successful copy", async () => {
    vi.useFakeTimers();
    setClipboard(vi.fn().mockResolvedValue(undefined));
    render("ABCD");

    await act(() => hook().copy());
    act(() => vi.advanceTimersByTime(1500));
    await act(() => hook().copy());
    act(() => vi.advanceTimersByTime(1999));
    expect(state()).toBe("copied");
    act(() => vi.advanceTimersByTime(1));
    expect(state()).toBe("idle");
  });

  it("does not update state after unmount while a copy is pending", async () => {
    let resolveCopy: () => void = () => {};
    setClipboard(() => new Promise<void>((resolve) => { resolveCopy = resolve; }));
    render("ABCD");

    let pending!: Promise<void>;
    act(() => {
      pending = hook().copy();
    });
    const before = latest;
    act(() => root.unmount());
    root = createRoot(container);

    await act(async () => {
      resolveCopy();
      await pending;
    });
    expect(before?.copyState).toBe("idle");
  });
});
