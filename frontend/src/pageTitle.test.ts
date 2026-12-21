import { describe, expect, it } from "vitest";
import indexHtml from "../index.html?raw";

describe("index.html", () => {
  it("sets the browser tab title to Scribble Notes", () => {
    const document = new DOMParser().parseFromString(indexHtml, "text/html");

    expect(document.title).toBe("Scribble Notes");
  });
});
