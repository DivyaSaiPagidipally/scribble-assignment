## Summary
Show open rooms and players on the Start page

## What changed
- Backend: `getRoomStats()` in `services/roomStore.ts` counts the rooms in the in-memory store and the participants across them. `roomStatsResponseSchema` (Zod) in `api/schemas.ts` validates the response. `GET /api/rooms/stats` (`getRoomStatsHandler` in `api/rooms.ts`, mounted in `api/router.ts`) returns `{"rooms": n, "players": m}`.
- Frontend: `api.fetchRoomStats()` and the `RoomStats` type in `services/api.ts`. `StartPage` fetches stats once on mount and shows `N rooms open · M players` (class `.start-stats`, styled in `app.css`) between the header and the buttons. If the request fails, the page renders without the line.

## Decisions
- The path is `/api/rooms/stats`, as the ticket specifies, even though the other room routes have no `/api` prefix (`/rooms`, ...). The handler is registered on the API router before `/rooms`, so it cannot collide with `GET /rooms/:code`.
- "Players" means all participants in every room in the store. Every stored room counts as open because there is no room cleanup or other status yet (`status` is always `lobby`).
- Singular and plural wording: `1 room open · 1 player`.
- The page fetches stats once on load, with no polling, as the ticket asks. On failure it shows nothing (no error message), so the Start page stays unchanged.
- The response goes through `validateResponse`, matching the existing routes.

## How each criterion is met
1. Endpoint returns counts from the store: `room API roles > GET /api/rooms/stats returns room and player counts from the room store` (real HTTP server) and `roomStore > getRoomStats counts open rooms and players across all rooms`.
2. Start page shows the line using the endpoint: `start page room stats > shows the rooms and players line from the stats endpoint under the title`, `start page room stats > uses singular wording for one room and one player`, and `api service > fetchRoomStats sends GET to /api/rooms/stats and returns the counts`.
3. Failure still renders the page without the line: `start page room stats > still renders the Start page without the line when the stats request fails`.

## How to verify
1. `cd backend && npm run dev`, then `curl http://localhost:3001/api/rooms/stats` returns `{"rooms":0,"players":0}`.
2. `cd frontend && VITE_API_URL=http://localhost:3001 npm run dev`, then open http://localhost:5173. The Start page shows `0 rooms open · 0 players` under the title.
3. Create a room, join it from another tab, and reload the Start page. It shows `1 room open · 2 players`.
4. Stop the backend and reload. The Start page renders normally without the line.

ESF-224 manual check: the preview must be able to reach the backend port, so the frontend's `VITE_API_URL` must point at a backend the browser can reach. A run on port 3101 (the port in the local, git-ignored `frontend/.env.local`) answered `/api/rooms/stats` with `Access-Control-Allow-Origin: *`. I did not view the page in a browser.

## Tests
- Added: `frontend/src/pages/StartPage.test.tsx` (3 tests), 1 test in `frontend/src/services/api.test.ts`, 1 test in `backend/src/api/rooms.test.ts` and 1 in `backend/src/services/roomStore.test.ts`.
- Red: the new backend tests failed (2 failed) before the implementation, and the new StartPage tests failed (3 failed) before the implementation.
- Mutation check: with the `.catch` removed from StartPage, the failure test run reported 1 unhandled rejection error. With it restored, the run was clean.
- Green: backend `npm test` passed 17/17, and `npm run build` (tsc) passed. Frontend `npm test` passed 55/55, and `npm run build` (`tsc -b` + vite) passed. React Router future-flag warnings appear, as they did before this change. `git diff --check` was clean.
- Lint: no lint script exists in either package.
- Live: with the backend on port 3101, `curl /api/rooms/stats` returned `{"rooms":0,"players":0}` and then `{"rooms":1,"players":1}` after `POST /rooms`.

## Docs updated
- README: added the new endpoint to the API list, and the stats line to step 3 of Quick Verification.

## Open questions
- None blocking. If "open" should later exclude rooms that are finished or inactive, `getRoomStats` is the single place to change.
