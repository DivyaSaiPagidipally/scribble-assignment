## Summary

Add a README line on starting the app locally

## What changed

- `README.md`: added one line under the intro giving the backend and frontend start commands and the URL to open.
- `backend/src/readme.test.ts`: new test checking the line exists exactly once with the working commands.

## Decisions

- Placed the line at the top so it is the first thing readers see; existing detailed "Run The Backend/Frontend" sections are unchanged.
- Commands are inline and copy-pasteable (per `REVIEWER_NOTE.md`) and match `CONTRIBUTING.md`, including `VITE_API_URL` since the starter default URL contains `/bug`.
- Test lives in `backend/src/` next to the existing doc tests (`contributing.test.ts`), since there is no root package.

## How each criterion is met

1. README.md has one line saying how to start the app locally — covered by `backend/src/readme.test.ts` ("has one line saying how to start the app locally").

## How to verify

Read the line under the title in `README.md` and run its commands in two terminals; open http://localhost:5173. Run `cd backend && npm test -- src/readme.test.ts`.

## Tests

- Added `backend/src/readme.test.ts`. Before the README edit it failed (1 failed); after, it passed.
- `cd backend && npm test`: 9 files, 16 tests passed. `npx tsc -p tsconfig.json --noEmit` and `npm run build` passed.
- `cd frontend && npm test`: 7 files, 51 tests passed.
- No lint script or configuration exists in either package, so lint was not run.

## Docs updated

`README.md` and this change note. No API, AGENTS.md or CONTRIBUTING.md changes needed.

## Open questions

None.
