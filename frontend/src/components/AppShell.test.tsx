import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, expect, it, vi } from "vitest";
import styles from "../styles/app.css?raw";
import { AppShell } from "./AppShell";

afterEach(() => vi.unstubAllGlobals());

it("keeps the footer in the responsive shell flow with readable spacing", () => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  const style = document.createElement("style");
  style.textContent = styles;
  document.head.appendChild(style);
  const container = document.createElement("div");
  document.body.appendChild(container);
  const root = createRoot(container);
  try {
    act(() => root.render(<AppShell>Page content</AppShell>));
    const footer = container.querySelector(".app-shell > footer");
    expect(footer).not.toBeNull();
    const computed = getComputedStyle(footer!);
    expect(computed.position).not.toBe("absolute");
    expect(computed.position).not.toBe("fixed");
    expect(computed.paddingTop).toBe("24px");
    expect(computed.textAlign).toBe("center");
  } finally {
    act(() => root.unmount());
    container.remove();
    style.remove();
  }
});
