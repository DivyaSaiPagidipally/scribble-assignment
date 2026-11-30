import { describe, expect, it } from "vitest";
import { STARTER_WORDS } from "./starterData.js";

describe("STARTER_WORDS", () => {
  it("retains dragon and balloon and ends with sunflower, penguin, and volcano", () => {
    expect(STARTER_WORDS).toEqual([
      "rocket",
      "pizza",
      "castle",
      "guitar",
      "sunflower",
      "dragon",
      "balloon",
      "penguin",
      "volcano"
    ]);
  });
});
