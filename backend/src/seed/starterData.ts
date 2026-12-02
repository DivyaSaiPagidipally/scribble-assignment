import type { ParticipantRole } from "../models/game.js";

export const STARTER_WORDS = [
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
] as const;

export const STARTER_ROLES: ParticipantRole[] = ["drawer", "guesser"];
