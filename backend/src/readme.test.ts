import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("README.md", () => {
  it("has one line saying how to start the app locally", () => {
    const readme = readFileSync(new URL("../../README.md", import.meta.url), "utf8");

    const startLines = readme.split("\n").filter((line) => line.startsWith("To start the app locally"));

    expect(startLines).toHaveLength(1);
    expect(startLines[0]).toContain("`cd backend && npm install && npm run dev`");
    expect(startLines[0]).toContain(
      "`cd frontend && npm install && VITE_API_URL=http://localhost:3001 npm run dev`"
    );
    expect(startLines[0]).toContain("http://localhost:5173");
  });
});
