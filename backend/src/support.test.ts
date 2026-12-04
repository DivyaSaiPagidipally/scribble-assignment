import { readFileSync, statSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("SUPPORT.md", () => {
  it("exists at the repository root", () => {
    expect(statSync(new URL("../../SUPPORT.md", import.meta.url)).isFile()).toBe(true);
  });

  it("directs questions to a GitHub issue", () => {
    const support = readFileSync(new URL("../../SUPPORT.md", import.meta.url), "utf8");

    expect(support).toMatch(/for questions, open a GitHub issue/i);
  });
});
