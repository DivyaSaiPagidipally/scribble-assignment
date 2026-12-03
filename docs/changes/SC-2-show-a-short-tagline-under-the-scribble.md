# Summary

Show a tagline under the Scribble title

## What changed

- Show the requested tagline beneath the Scribble title on the Start page, using the existing lede styling.
- Added Start page and room-action regression tests.

## Decisions

The shared shell retains its original description on other routes; only the Start route gets the new copy. Room actions and styles are unchanged.

## How each criterion is met

1. The tagline follows the title: `start page > shows the tagline directly under the Scribble title`.
2. Both room actions navigate to their forms and submit to the lobby: `start page > opens and submits the Create Room flow from the start page` and `start page > opens and submits the Join Room flow from the start page`. These tests stub the API boundary.

## How to verify

Run the backend and frontend using the README instructions, open the Start page, and check the title and tagline. Use Create Room and Join Room to enter a lobby. Run `npm test` and `npm run build` in each app directory.

## Tests

- Added the three tests in `frontend/src/pages/StartPage.test.tsx`.
- Focused tagline test initially failed with the old description, then passed after the change. The focused suite later passed all 3 tests.
- Frontend `npm test`: 17 passed; backend `npm test`: 14 passed. React Router emitted future-flag warnings.
- Frontend and backend `npm run build` passed, including TypeScript checks.
- `npm run lint --if-present` completed in each app, but neither defines a lint script, so no lint checks ran.
- An accidental root `npm test` failed because there is no root `package.json`; the actual suites were run in each app directory.
- Browser runtime verification was unavailable in this environment; the navigation tests run in jsdom.

## Docs updated

README Quick Verification now includes the tagline.

## Open questions

None.
