import type { RequestHandler } from "express";
import { Router } from "express";
import {
  createRoomSchema,
  HttpError,
  joinRoomSchema,
  roomCodeParamsSchema,
  roomResponseSchema,
  roomSessionResponseSchema,
  roomStatsResponseSchema,
  roomViewerQuerySchema,
  validateResponse
} from "./schemas.js";
import { createRoom, getRoom, getRoomStats, joinRoom, toRoomSnapshot } from "../services/roomStore.js";

export const getRoomStatsHandler: RequestHandler = (_request, response, next) => {
  try {
    response.json(validateResponse(roomStatsResponseSchema, getRoomStats()));
  } catch (error) {
    next(error);
  }
};

export function createRoomsRouter() {
  const router = Router();

  router.post("/", (request, response, next) => {
    try {
      const { playerName } = createRoomSchema.parse(request.body);
      const result = createRoom(playerName);

      response.status(201).json(validateResponse(roomSessionResponseSchema, {
        participantId: result.participantId,
        room: toRoomSnapshot(result.room, result.participantId)
      }));
    } catch (error) {
      next(error);
    }
  });

  router.post("/:code/join", (request, response, next) => {
    try {
      const { code } = roomCodeParamsSchema.parse(request.params);
      const { playerName } = joinRoomSchema.parse(request.body);
      const result = joinRoom(code.toUpperCase(), playerName);

      if (!result) {
        throw new HttpError(404, "Unable to join room");
      }

      response.json(validateResponse(roomSessionResponseSchema, {
        participantId: result.participantId,
        room: toRoomSnapshot(result.room, result.participantId)
      }));
    } catch (error) {
      next(error);
    }
  });

  router.get("/:code", (request, response, next) => {
    try {
      const { code } = roomCodeParamsSchema.parse(request.params);
      const { participantId } = roomViewerQuerySchema.parse(request.query);
      const room = getRoom(code.toUpperCase());

      if (!room) {
        throw new HttpError(404, "Unable to load room");
      }

      response.json(validateResponse(roomResponseSchema, {
        room: toRoomSnapshot(room, participantId)
      }));
    } catch (error) {
      next(error);
    }
  });

  return router;
}
