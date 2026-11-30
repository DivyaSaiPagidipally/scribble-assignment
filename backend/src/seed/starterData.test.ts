import { describe, expect, it } from "vitest";
import { STARTER_WORDS } from "./starterData.js";

describe("STARTER_WORDS", () => {
  it("includes comet and kite before ending with balloon, otter, and maple", () => {
    expect(STARTER_WORDS.slice(-5)).toEqual(["comet", "kite", "balloon", "otter", "maple"]);
  });
});
