import { describe, expect, it } from "vitest";
import { STARTER_WORDS } from "./starterData.js";

describe("STARTER_WORDS", () => {
  it("ends with sunflower, penguin, and volcano", () => {
    expect(STARTER_WORDS.slice(-3)).toEqual(["sunflower", "penguin", "volcano"]);
  });
});
