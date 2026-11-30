import { describe, expect, it } from "vitest";
import { STARTER_WORDS } from "./starterData.js";

describe("STARTER_WORDS", () => {
  it("keeps fox and pearl and ends with maple, wolf, and ruby", () => {
    expect(STARTER_WORDS.slice(-9)).toEqual(["comet", "kite", "balloon", "otter", "fox", "pearl", "maple", "wolf", "ruby"]);
  });
});
