import { describe, expect, it } from "vitest";
import { STARTER_WORDS } from "./starterData.js";

describe("STARTER_WORDS", () => {
  it("ends with balloon, comet, and kite", () => {
    expect(STARTER_WORDS.slice(-3)).toEqual(["balloon", "comet", "kite"]);
  });
});
