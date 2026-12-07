import { useEffect, useRef, useState } from "react";

export type CopyState = "idle" | "copied" | "error";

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

    try {
      await navigator.clipboard.writeText(code);
      if (currentRequest !== request.current) return;
      setCopyState("copied");
      timer.current = setTimeout(() => setCopyState("idle"), 2000);
    } catch {
      if (currentRequest === request.current) setCopyState("error");
    }
  }

  return { copyState, copy };
}
