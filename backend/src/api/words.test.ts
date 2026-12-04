import { once } from "node:events";
import type { Server } from "node:http";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { createApp } from "../app.js";
import { STARTER_WORDS } from "../seed/starterData.js";

let server: Server;
let baseUrl: string;

beforeAll(async () => {
  server = createApp().listen(0, "127.0.0.1");
  await once(server, "listening");
  const address = server.address();
  if (!address || typeof address === "string") throw new Error("Missing server address");
  baseUrl = `http://127.0.0.1:${address.port}`;
});

afterAll(async () => {
  await new Promise<void>((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
});

describe("GET /words", () => {
  it("returns the seed words so the start page can count them", async () => {
    const response = await fetch(`${baseUrl}/words`);
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ words: [...STARTER_WORDS] });
  });
});
