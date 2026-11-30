import { describe, expect, it } from "vitest";
import { STARTER_WORDS } from "./starterData.js";

describe("STARTER_WORDS", () => {
  it("ends with balloon, otter, and maple", () => {
    expect(STARTER_WORDS.slice(-3)).toEqual(["balloon", "otter", "maple"]);
  });
});
