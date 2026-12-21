import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("docs/notes/check-8.md", () => {
  it("contains the single line: Check 8.", () => {
    const note = readFileSync(new URL("../../docs/notes/check-8.md", import.meta.url), "utf8");

    expect(note).toBe("Check 8.\n");
  });
});
