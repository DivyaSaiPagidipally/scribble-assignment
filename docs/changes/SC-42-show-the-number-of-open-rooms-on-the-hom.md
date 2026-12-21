## Summary
Show the open room count on the Create Room page

## What changed
- `backend/src/services/roomStore.ts`: new `countRooms()`, which returns the size of the in-memory room map.
- `backend/src/api/schemas.ts`: new `roomCountResponseSchema` (`{ count: non-negative int }`).
- `backend/src/api/rooms.ts`: new `GET /rooms/count`, which returns `{ count }` validated with `validateResponse`. It is registered before `GET /:code` so `count` is not read as a room code.
- `frontend/src/services/api.ts`: new `api.fetchRoomCount()`.
- `frontend/src/pages/CreateRoomPage.tsx`: fetches the count on mount and shows `<p class="room-count">` directly under the form. The text is "1 room open" for one room and "N rooms open" otherwise.
- `frontend/src/styles/app.css`: new `.room-count` style that uses the existing `--ink-soft` token.

## Decisions
- Page: the Create Room page (`/create-room`), under the form, as the human confirmed. The ticket's "home page" wording refers to this page.
- "Open" means every room the backend holds in memory, as confirmed. Rooms are never removed today.
- Wording: "1 room open" for one room, "N rooms open" otherwise, including 0, as confirmed.
- A new endpoint instead of a list endpoint. It exposes only a number, with no room codes, so it reveals no joinable codes.
- If the count request fails, the line is hidden and the form keeps working. The count is informational and must not block creating a room (AGENTS.md: the UI must not crash on API errors).
- The count is read once per page load, with no polling, which matches "updates when the page is reloaded".

## How each criterion is met
1. "N rooms open" with the count from the backend:
   - backend `roomStore.test.ts` "countRooms counts every room held in memory, including a newly created one"
   - `rooms.test.ts` "room count API > returns the number of rooms held by the backend"
   - frontend `CreateRoomPage.count.test.tsx` "shows 'N rooms open' under the form with the count from the backend", "uses the singular for one room", "shows '0 rooms open' when the backend holds no rooms" and "leaves the form usable and shows no count when the count request fails"
   - `api.test.ts` "fetchRoomCount sends GET to /rooms/count and returns the count"
2. The count updates on reload after a room is created:
   - `rooms.test.ts` "room count API > increases by one after a room is created through the API"
   - `CreateRoomPage.count.test.tsx` "reads a fresh count from the backend on every page load"

## How to verify
1. `cd backend && npm test && npm run build`
2. `cd frontend && npm test && npm run build`
3. Manual check: start the backend (`cd backend && npm run dev`) and the frontend (`cd frontend && VITE_API_URL=http://localhost:3001 npm run dev`). Open http://localhost:5173/create-room and see "0 rooms open". Create a room, go back to `/create-room` and reload, and see "1 room open". Create a second room, reload, and see "2 rooms open".
4. API check: `curl http://localhost:3001/rooms/count` returns `{"count":N}`.

## Tests
- Added 3 backend tests: 1 in `roomStore.test.ts` and 2 in `rooms.test.ts`.
- Added 6 frontend tests: 1 in `api.test.ts` and 5 in the new `CreateRoomPage.count.test.tsx`.
- Runs:
  - RED, before the implementation: backend had 3 failed and 15 passed. Frontend had 6 failed ("fetchRoomCount does not exist" and "api.fetchRoomCount is not a function").
  - GREEN: backend `npx vitest run` passed 18/18. Frontend `npx vitest run` passed 57/57.
  - `npm run build` succeeded in both apps (this includes the `tsc` typecheck). Neither project has a lint script.
  - Manual check: `curl /rooms/count` returned `{"count":0}`, then `{"count":1}` after `POST /rooms`. `GET /rooms/ABCD` still returns 404 "Unable to load room".
- No existing tests were changed. No tests were already failing.

## Docs updated
- `README.md`: added `GET /rooms/count` to the API list, the room count to "Implemented today", and count checks to Quick Verification.

## Open questions
None.
