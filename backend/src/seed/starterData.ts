import type { ParticipantRole } from "../models/game.js";

export const STARTER_WORDS = [
  "rocket",
  "pizza",
  "castle",
  "guitar",
  "sunflower",
  "dragon",
  "comet",
  "kite",
  "balloon",
  "otter",
  "maple",
  "fox",
  "pearl",
  "giraffe",
  "koala"
] as const;

export const STARTER_ROLES: ParticipantRole[] = ["drawer", "guesser"];
