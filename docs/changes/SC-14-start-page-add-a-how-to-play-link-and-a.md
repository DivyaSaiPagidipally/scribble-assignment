## Summary
Show room code with Copy button on start page

## What changed
- `frontend/src/pages/StartPage.tsx`: reads `useRoomState()`; when the player is in a room it renders a `Your room` label and the existing `RoomCodeBadge` (code + Copy) below the hero buttons. Nothing extra renders when there is no room.
- `frontend/src/pages/LobbyPage.tsx`: added a `Back to start` link (`/`) in the bottom button row so the start page can be reached while keeping the room. It does not touch the store.
- `frontend/src/styles/app.css`: added `.start-room` and `.start-room__label`; reuses existing button and badge classes.

## Decisions
- The "How to play page and start-page link" sub-story was unticked, so no How to play link, page, route or styles were added, despite the ticket title.
- Reused `RoomCodeBadge`/`useCopyCode` instead of a new copy button, so copy feedback and failure handling match the lobby.
- Placed `Back to start` between Refresh Room and Start Game as a secondary button.

## How each criterion is met
- No badge/Copy when not in a room: `start page room code > shows no room code or Copy button when the player is not in a room`.
- Room code and working Copy when in a room: `start page room code > shows the current room code with a Copy button that copies it` (checks `ABCD`, `writeText("ABCD")`, label becomes `Copied`).
- Existing start actions unchanged: `start page room code > keeps the Create Room and Join Room links`.
- Lobby reachability without losing the room: `lobby participants > offers a Back to start link that keeps the room session` (href `/`, room code still in store after click). Existing lobby tests still pass.

## How to verify
Start both apps per README, create a room, select `Back to start` in the Lobby, and confirm the Start screen shows `Your room` with the code; select Copy and paste. Reload the page (store is in memory) and confirm the badge is gone.

## Tests
- Added `frontend/src/pages/StartPage.test.tsx` (3 tests) and one test in `LobbyPage.test.tsx`.
- Red: before the implementation, `npx vitest run` had 2 failures (the two new behaviour tests), 53 passed.
- Green: frontend `npx vitest run` 55/55 passed; `npx tsc -b` and `npm run build` passed; backend `npm test` 15/15 passed; `git diff --check` clean.
- Lint: no lint script in either package. No browser visual check was performed.

## Docs updated
- README: listed the start-page room code and Lobby `Back to start` link, and added a verification step.

## Open questions
- The How to play link was descoped; the ticket title still mentions it. A follow-up ticket is needed if it is still wanted.
