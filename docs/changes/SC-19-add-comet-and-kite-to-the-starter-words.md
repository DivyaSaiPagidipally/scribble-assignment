# Summary

Add comet and kite to the starter words

## What changed

Appended `comet` and `kite` after `balloon` in `STARTER_WORDS`.

## Decisions

Kept the existing order and changed no other application behavior.

## How each criterion is met

- The list ends with `balloon`, `comet`, `kite`: covered by `STARTER_WORDS > ends with balloon, comet, and kite` in `backend/src/seed/starterData.test.ts`.

## How to verify

Run `cd backend && npm test -- src/seed/starterData.test.ts`.

## Tests

- Updated the existing ending test because the expected ending intentionally changed. Before the implementation, the focused test failed with the old ending; afterward it passed (1 test).
- `cd backend && npm test`: 14 passed; `npm run build`: passed (TypeScript).
- `cd frontend && npm test`: 14 passed, with React Router future-flag warnings; `npm run build`: passed (TypeScript and Vite).
- No lint script or project lint configuration is present; `git diff --check` passed.

## Docs updated

Updated the starter word list in `README.md`.

## Open questions

None.
