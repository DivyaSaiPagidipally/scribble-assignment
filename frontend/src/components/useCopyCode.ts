import { useEffect, useRef, useState } from "react";

export type CopyState = "idle" | "copied" | "error";

const COPY_RESET_MS = 2000;

export function useCopyCode(code: string) {
  const [copyState, setCopyState] = useState<CopyState>("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const request = useRef(0);

  useEffect(() => {
    setCopyState("idle");
    return () => {
      request.current += 1;
      clearTimeout(timer.current ?? undefined);
    };
  }, [code]);

  async function copy() {
    const currentRequest = ++request.current;
    clearTimeout(timer.current ?? undefined);
    setCopyState("idle");

    let outcome: CopyState = "copied";
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      outcome = "error";
    }
    if (currentRequest !== request.current) return;
    setCopyState(outcome);
    if (outcome === "copied") timer.current = setTimeout(setCopyState, COPY_RESET_MS, "idle");
  }

  return { copyState, copy };
}
