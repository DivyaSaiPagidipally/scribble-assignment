# Summary

Add a room code hint under Join Room

## What changed

The Start page displays “Ask a friend for the room code” below the Join Room link.

## Decisions

Reused the existing room-code hint styling and kept the buttons aligned, including on narrow screens. No navigation behavior changed.

## How each criterion is met

- The Start page shows the requested line under Join Room: `Start page > shows the room code help line under Join Room` checks the link and its adjacent hint.

## How to verify

Run the frontend and open the Start page; check the hint below Join Room. See the README for setup.

## Tests

- Added `frontend/src/pages/StartPage.test.tsx`; the focused test failed before the change (hint missing) and passed afterwards (1 test).
- `cd frontend && npm test`: 15 passed; React Router future-flag warnings appeared.
- `cd backend && npm test`: 14 passed.
- `npm run build` in both frontend and backend passed, including their TypeScript checks.
- `git diff --check` passed. No code lint script or configuration is provided; the existing PR lint workflow checks PR descriptions only.
- Browser visual verification was unavailable in this environment.

## Docs updated

Updated the README quick verification steps to include the hint.

## Open questions

None.
