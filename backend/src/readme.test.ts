import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("README.md", () => {
  it("ends with the line 'Hello from Factory (check 1)'", () => {
    const readme = readFileSync(new URL("../../README.md", import.meta.url), "utf8");
    const lines = readme.replace(/\r?\n$/, "").split(/\r?\n/);

    expect(lines.at(-1)).toBe("Hello from Factory (check 1)");
  });
});
