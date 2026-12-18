## Summary
Show open room count on the Start page

## What changed
- Backend: added `countRooms()` to `backend/src/services/roomStore.ts`, `roomCountResponseSchema` to `backend/src/api/schemas.ts`, and `GET /api/rooms/count` in `backend/src/api/router.ts`. The endpoint returns `{"count": n}`.
- Frontend: added `api.fetchRoomCount()` in `frontend/src/services/api.ts`. `StartPage` calls it once on mount and shows `N rooms open` (or `1 room open`) under the page header. The line is styled by `.start-hero__room-count` in `app.css`.

## Decisions
- The ticket asks for the path `/api/rooms/count`, and existing room routes live at `/rooms`. I registered the endpoint at exactly that path in the API router instead of adding an `/api` prefix to everything, which would have broken the existing routes. If it had gone in the rooms router as `/rooms/count`, it would also have been caught by `/:code`.
- The response goes through `validateResponse` with a Zod schema, as the other routes' responses do (AGENTS.md: Zod for responses).
- On the frontend, the line only appears after a successful response with a non-negative integer. Any failure is caught and ignored, so the page renders as before. An `active` flag stops a state update after unmount.
- `0 rooms open` uses the plural; only exactly 1 uses the singular.
- The count is loaded once when the page loads, with no polling (not asked for).

## How each criterion is met
- GET /api/rooms/count returns `{"count": n}`: `room count API > GET /api/rooms/count returns the number of rooms in the store` (backend/src/api/rooms.test.ts) and `roomStore > countRooms counts created rooms but not joins`.
- Start page shows `N rooms open` / `1 room open` from that endpoint: `StartPage room count > shows the plural count of open rooms under the title`, `uses the singular for one open room` and `shows zero open rooms in the plural` (frontend/src/pages/StartPage.test.tsx), plus `api service > fetchRoomCount sends GET to /api/rooms/count and returns the count`.
- Failed request still renders the page without the line: `StartPage room count > still renders the page without the line when the request fails` (network error) and `omits the line when the backend answers with an error status`.

## How to verify
```bash
cd backend && npm install && npm run dev
curl http://localhost:3001/api/rooms/count   # {"count":0}
```
```bash
cd frontend && npm install && VITE_API_URL=http://localhost:3001 npm run dev
```
Open http://localhost:5173 and check that `0 rooms open` appears under the title. Create a room, go back to Start, and check for `1 room open`. Stop the backend and reload: the Start page still renders, without the line.

## Tests
- Added: 2 backend tests (endpoint, store count), 6 frontend tests (5 Start page, 1 api service).
- Red runs: backend `npx vitest run` failed on the new store test before implementation. Frontend `npx vitest run`: 4 failed, 51 passed before implementation.
- Green runs: backend `npx vitest run` passed 17/17. Frontend `npx vitest run` passed 57/57. The only output was the known React Router future-flag warnings.
- Mutation check: I replaced the Start page's `.catch` with `.finally`, and the failure test then reported unhandled rejections. I restored the code afterwards.
- Typecheck/build: backend `npm run build` (tsc) passed. Frontend `npx tsc -b` and `npm run build` passed.
- Lint: neither package defines a lint script.
- Manual: ran the backend with `PORT=3011 npx tsx src/server.ts`. `curl /api/rooms/count` returned `{"count":0}`, and after `POST /rooms` it returned `{"count":1}`. I did not check the UI in a browser.

## Docs updated
- README: added the endpoint to the API list, the count line to Current Implementation, and a step to Quick Verification.

## Open questions
- ESF-224 manual preview check: the browser preview was not run here. The local, git-ignored `frontend/.env.local` sets `VITE_API_URL=http://localhost:3002`, while the backend defaults to port 3001. For the preview to reach the backend, either start the backend with `PORT=3002` or set `VITE_API_URL` to the backend's real port. Otherwise the count line will (correctly) be omitted.
