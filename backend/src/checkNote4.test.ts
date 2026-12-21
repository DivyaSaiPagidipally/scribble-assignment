import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("docs/notes/check-4.md", () => {
  it("contains the single line 'Check 4.'", () => {
    const note = readFileSync(new URL("../../docs/notes/check-4.md", import.meta.url), "utf8");

    expect(note.split(/\r?\n/).filter((line) => line.trim())).toEqual(["Check 4."]);
  });
});
