# Summary

Add dragon and balloon to starter words

## What changed

- Appended `dragon` and `balloon` after `sunflower` in `STARTER_WORDS`.
- Added a focused seed-data test and updated the README word list.

## Decisions

- Preserved the existing word order and all other starter data.

## How each criterion is met

- `STARTER_WORDS` ends with `sunflower`, `dragon`, `balloon`: covered by `STARTER_WORDS > ends with sunflower, dragon, and balloon` in `backend/src/seed/starterData.test.ts`.

## How to verify

- Run `cd backend && npm test -- src/seed/starterData.test.ts`.
- Run `npm test` and `npm run build` in both `backend` and `frontend`.

## Tests

- Added one Vitest test for the final three starter words. It failed before the change and passed afterward.
- Backend full suite: 14 tests passed; backend build/typecheck passed.
- Frontend full suite: 14 tests passed (React Router future-flag warnings); frontend build/typecheck passed.
- No lint script or source lint configuration is defined in either package; `git diff --check` passed.

## Docs updated

- Updated the starter word list in `README.md`. No other existing documentation was affected.

## Open questions

- None.
