# Summary

Add fox and pearl to starter words

## What changed

- Appended `fox` and `pearl` after `maple` in `STARTER_WORDS`.

## Decisions

- Preserved the existing word order and other starter data.
- Updated the existing suffix test because the expected ending intentionally changed.

## How each criterion is met

- `STARTER_WORDS` ends with `maple`, `fox`, `pearl`: covered by `STARTER_WORDS > includes comet and kite before ending with balloon, otter, maple, fox, and pearl` in `backend/src/seed/starterData.test.ts`.

## How to verify

- Run `cd backend && npm test -- src/seed/starterData.test.ts`.
- Run `npm test` and `npm run build` in both `backend` and `frontend`.

## Tests

- Updated the existing suffix test; it failed before the change and passed afterward (1 test).
- An initial test command from the repository root failed because there is no root `package.json`; rerunning from `backend` worked.
- Backend full suite: 14 tests passed; build/typecheck passed.
- Frontend full suite: 14 tests passed with React Router future-flag warnings; build/typecheck passed.
- No source lint script or configuration is defined; `git diff --check` passed.

## Docs updated

- Updated the starter word list in `README.md`.

## Open questions

- None.
