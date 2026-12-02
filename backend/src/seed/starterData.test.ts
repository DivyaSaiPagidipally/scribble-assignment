import { describe, expect, it } from "vitest";
import { STARTER_WORDS } from "./starterData.js";

describe("STARTER_WORDS", () => {
  it("includes giraffe and koala at the end of the starter words", () => {
    expect(STARTER_WORDS.slice(-9)).toEqual(["comet", "kite", "balloon", "otter", "maple", "fox", "pearl", "giraffe", "koala"]);
  });
});
