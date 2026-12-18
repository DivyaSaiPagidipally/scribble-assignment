import type { NextFunction, Request, Response } from "express";
import { Router } from "express";
import { createRoomsRouter } from "./rooms.js";
import { roomCountResponseSchema, validateResponse } from "./schemas.js";
import { countRooms } from "../services/roomStore.js";

export function createApiRouter() {
  const router = Router();

  router.get("/", (_request, response) => {
    response.json({
      ok: true,
      service: "scribble-api"
    });
  });

  router.get("/api/rooms/count", (_request, response) => {
    response.json(validateResponse(roomCountResponseSchema, { count: countRooms() }));
  });

  router.use("/rooms", createRoomsRouter());

  return router;
}

export function notFoundHandler(_request: Request, response: Response) {
  response.status(404).json({
    message: "Route not found"
  });
}

export function errorHandler(
  error: Error & { statusCode?: number },
  _request: Request,
  response: Response,
  _next: NextFunction
) {
  if (error.name === "ZodError") {
    response.status(400).json({ message: "Invalid request payload" });
    return;
  }

  const statusCode = error.statusCode ?? 500;
  response.status(statusCode).json({
    message: error.message || "Unexpected server error"
  });
}
