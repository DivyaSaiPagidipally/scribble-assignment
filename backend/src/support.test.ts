import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("SUPPORT.md", () => {
  it("says questions go to GitHub issues", () => {
    const support = readFileSync(new URL("../../SUPPORT.md", import.meta.url), "utf8");

    expect(support.trim()).toBe("Questions go to GitHub issues.");
  });
});
