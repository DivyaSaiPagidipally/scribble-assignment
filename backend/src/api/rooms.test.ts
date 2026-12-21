import { once } from "node:events";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { createApp } from "../app.js";
import type { Server } from "node:http";
import type { ParticipantRole } from "../models/game.js";
import { createRoom, saveRoom } from "../services/roomStore.js";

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

describe("room API roles", () => {
  it("includes assigned roles in create, join and refreshed snapshots", async () => {
    const post = (path: string, playerName: string) => fetch(`${baseUrl}${path}`, {
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ playerName })
    });
    const createdResponse = await post("/rooms", "Alice");
    expect(createdResponse.status).toBe(201);
    const created = await createdResponse.json();
    expect(created.room.participants).toEqual([expect.objectContaining({ name: "Alice", role: "drawer" })]);
    const joinedResponse = await post(`/rooms/${created.room.code}/join`, "Bob");
    expect(joinedResponse.status).toBe(200);
    const joined = await joinedResponse.json();
    expect(joined.room.participants).toEqual([
      expect.objectContaining({ name: "Alice", role: "drawer" }),
      expect.objectContaining({ name: "Bob", role: "guesser" })
    ]);
    const refreshedResponse = await fetch(`${baseUrl}/rooms/${created.room.code}`);
    expect(refreshedResponse.status).toBe(200);
    const refreshed = await refreshedResponse.json();
    expect(refreshed.room.participants).toEqual(joined.room.participants);
  });

  it("reports invalid stored response data as a server error", async () => {
    const { room } = createRoom("Alice");
    saveRoom({ ...room, participants: [{ ...room.participants[0], role: "invalid" as ParticipantRole }] });
    const response = await fetch(`${baseUrl}/rooms/${room.code}`);
    expect(response.status).toBe(500);
    expect(await response.json()).toEqual({ message: "Invalid room response" });
  });
});

describe("room count API", () => {
  it("returns the number of rooms held by the backend", async () => {
    createRoom("Alice");
    const response = await fetch(`${baseUrl}/rooms/count`);
    expect(response.status).toBe(200);
    const body = await response.json();
    expect(body).toEqual({ count: expect.any(Number) });
    expect(body.count).toBeGreaterThanOrEqual(1);
  });

  it("increases by one after a room is created through the API", async () => {
    const before = (await (await fetch(`${baseUrl}/rooms/count`)).json()).count;
    const created = await fetch(`${baseUrl}/rooms`, {
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ playerName: "Dana" })
    });
    expect(created.status).toBe(201);
    const after = (await (await fetch(`${baseUrl}/rooms/count`)).json()).count;
    expect(after).toBe(before + 1);
  });
});
