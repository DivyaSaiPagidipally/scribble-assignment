import { describe, expect, it } from "vitest";
import { STARTER_WORDS } from "./starterData.js";

describe("STARTER_WORDS", () => {
  it("retains the starter words and ends with sunflower, penguin, and volcano", () => {
    expect(STARTER_WORDS).toEqual([
      "rocket",
      "pizza",
      "castle",
      "guitar",
      "dragon",
      "comet",
      "kite",
      "balloon",
      "otter",
      "maple",
      "fox",
      "pearl",
      "sunflower",
      "penguin",
      "volcano"
    ]);
  });
});
