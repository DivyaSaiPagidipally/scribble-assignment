import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("docs/notes/check-6.md", () => {
  it("contains exactly the line: Check 6.", () => {
    const note = readFileSync(new URL("../../docs/notes/check-6.md", import.meta.url), "utf8");

    expect(note).toBe("Check 6.\n");
  });
});
