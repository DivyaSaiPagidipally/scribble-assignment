import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("docs/notes/check-10.md", () => {
  it("contains exactly the line: Check 10.", () => {
    const note = readFileSync(new URL("../../docs/notes/check-10.md", import.meta.url), "utf8");

    expect(note.split(/\r?\n/).filter((line) => line !== "")).toEqual(["Check 10."]);
  });
});
