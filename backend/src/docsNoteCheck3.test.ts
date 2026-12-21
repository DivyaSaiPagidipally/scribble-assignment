import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("docs/notes/check-3.md", () => {
  it("contains the single line: Check 3.", () => {
    const note = readFileSync(new URL("../../docs/notes/check-3.md", import.meta.url), "utf8");

    expect(note).toBe("Check 3.\n");
  });
});
