# Summary

Add otter and maple to starter words

## What changed

- Appended `otter` and `maple` after `balloon` in `STARTER_WORDS`.

## Decisions

- Preserved the existing word order and other starter data.
- Updated the existing suffix test because the expected ending intentionally changed.

## How each criterion is met

- `STARTER_WORDS` ends with `balloon`, `otter`, `maple`: covered by `STARTER_WORDS > ends with balloon, otter, and maple` in `backend/src/seed/starterData.test.ts`.

## How to verify

- Run `cd backend && npm test -- src/seed/starterData.test.ts`.
- Run `npm test` and `npm run build` in both `backend` and `frontend`.

## Tests

- Updated the existing suffix test; it failed before the change and passed afterward.
- Backend full suite: 14 tests passed; build/typecheck passed.
- Frontend full suite: 14 tests passed with React Router future-flag warnings; build/typecheck passed.
- No lint script or source lint configuration is defined; `git diff --check` passed.

## Docs updated

- Updated the starter word list in `README.md`.

## Open questions

- None.
