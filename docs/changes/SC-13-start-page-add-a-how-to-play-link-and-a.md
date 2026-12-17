## Summary
Add How to play link and room code copy to Start

## What changed
- `frontend/src/pages/StartPage.tsx`: a `How to play` link (`.start-hero__how-to`) right under `PageHeader`. It opens `HOW_TO_PLAY.md` on GitHub's `main` branch in a new tab (`rel="noopener noreferrer"`). When the in-memory room store has a room, the existing `RoomCodeBadge` (code + Copy button) appears in the button row next to Create/Join.
- `frontend/src/styles/app.css`: new `.start-hero__how-to` rule (left aligned, bold, underlined). No other styles changed.
- `HOW_TO_PLAY.md` (new, repo root): short four-step guide.
- `frontend/src/pages/StartPage.test.tsx` (new): 3 tests.
- `README.md`: verification step 3 mentions the link and the badge.

## Decisions
- The planner notes list "How to play link and guide" as out of scope, but the ticket asks for it and the notes' own technical notes include it. I followed the ticket and built both.
- The Start page has no room code of its own, so the badge shows the code of the room created or joined during this visit (from `useRoomState().room`) and shows nothing otherwise. No new storage or copy logic; `RoomCodeBadge`/`useCopyCode` are reused as-is.
- Link URL is absolute, built from the `origin` remote (`DivyaSaiPagidipally/scribble-assignment`) and the `main` branch, matching the URL style already used in `SECURITY.md`. It will 404 until this change is merged to `main`.

## How each criterion is met
1. How to play link under the heading opening HOW_TO_PLAY.md on GitHub: `start page how to play link > links to HOW_TO_PLAY.md on GitHub in a new tab, right after the heading` (asserts the link is the sibling right after `.page-header`, its text, href, target and rel). `HOW_TO_PLAY.md` exists at the repo root.
2. Copy room code button next to the room code: `start page room code > shows the current room code and copies it to the clipboard` (code `ABCD` shown, clicking Copy calls `navigator.clipboard.writeText("ABCD")`, label becomes `Copied`) and `shows no room code or Copy button when there is no room`.
3. Nothing else changes: existing suite unchanged and passing; `git status` shows only the files listed above.

## How to verify
- `cd frontend && npx vitest run src/pages/StartPage.test.tsx` (3 tests)
- `cd frontend && npm test` (54 tests) and `npm run build`
- Manually: open the Start page, see `How to play` under the heading; create a room, go back to `/` with the browser back button, see the room code with Copy, click it and paste.

## Tests
- Added `frontend/src/pages/StartPage.test.tsx` (3 tests).
- Red run before implementation: 2 failed (link, badge), 1 passed (no-room case, trivially true before the change).
- Green: frontend `npm test` 8 files, 54 passed. `npm run build` (tsc -b + vite build) succeeded. Backend `npm test` 8 files, 15 passed.
- No lint script exists in the project; typecheck runs as part of `npm run build`.

## Docs updated
- `README.md` (verification step 3), new `HOW_TO_PLAY.md`.

## Open questions
- The Start page has no room of its own; showing the last created/joined room's code is an interpretation (from the planner notes). Confirm this is the intended behaviour.
- The link points at `main`; the guide is only reachable once this is merged there.
