## Summary

Add penguin and volcano to starter words

## What changed

- Appended `penguin` and `volcano` after `sunflower` in `STARTER_WORDS`.
- Added a focused test and updated the README word list.

## Decisions

Kept the existing word order and made no other production-code changes.

## How each criterion is met

1. `STARTER_WORDS` ends with `sunflower`, `penguin`, `volcano`; `backend/src/seed/starterData.test.ts` tests that exact suffix.

## How to verify

Run `cd backend && npm test -- src/seed/starterData.test.ts`.

## Tests

- Added `STARTER_WORDS > ends with sunflower, penguin, and volcano`. Before the change it failed with `castle`, `guitar`, `sunflower`; after the change it passed (1 test). An initial command from the root failed because there is no root `package.json`.
- Backend full suite: 14 tests passed. Frontend full suite: 14 tests passed, with React Router future-flag warnings.
- Both `npm run build` commands and `npx tsc -p tsconfig.json --noEmit` in each app passed.
- No code lint script or configuration is provided; the existing PR lint workflow checks PR descriptions, not source code.

## Docs updated

Updated the starter word list in `README.md`. No agent instructions or API documentation needed changes.

## Open questions

None.
