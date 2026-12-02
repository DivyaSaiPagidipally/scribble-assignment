# Summary

Add giraffe and koala to starter words

## What changed

- Appended `giraffe` and `koala` to `STARTER_WORDS`.

## Decisions

- Preserved the existing word order and updated the existing suffix test because the expected ending intentionally changed.

## How each criterion is met

- Both words are in the starter list: `STARTER_WORDS > includes giraffe and koala at the end of the starter words` in `backend/src/seed/starterData.test.ts` verifies the new suffix.

## How to verify

- Run `cd backend && npm test -- src/seed/starterData.test.ts`.
- Run `npm test` and `npm run build` in both `backend` and `frontend`.

## Tests

- Updated the existing suffix test; it failed before the implementation and passed afterward (1 test).
- An initial test command from the repository root failed because there is no root `package.json`; running it from `backend` worked.
- Backend full suite: 14 tests passed; build/typecheck passed.
- Frontend full suite: 14 tests passed with React Router future-flag warnings; build/typecheck passed.
- No lint script or configuration is defined; `git diff --check` passed.

## Docs updated

- Updated the starter word list in `README.md`.

## Open questions

- None.
