# Summary

Add wolf and ruby to starter words

## What changed

- Appended `wolf` and `ruby` after `maple` in `STARTER_WORDS`.

## Decisions

- Preserved existing word order and other starter data.
- Updated the existing suffix test because the expected ending intentionally changed; it still checks the prior five words.

## How each criterion is met

- `STARTER_WORDS` ends with `maple`, `wolf`, `ruby`: covered by `STARTER_WORDS > includes comet and kite before ending with balloon, otter, maple, wolf, and ruby` in `backend/src/seed/starterData.test.ts`.

## How to verify

- Run `cd backend && npm test -- src/seed/starterData.test.ts`.
- Run `npm test` and `npm run build` in both `backend` and `frontend`.

## Tests

- Updated the existing suffix test: failed before the change and passed afterward (1 test).
- Backend full suite: 14 tests passed; build/typecheck passed.
- Frontend full suite: 14 tests passed; build/typecheck passed. Tests emitted React Router future-flag warnings.
- npm warned that its version (12.2.3) does not support the configured Node 24.13.0; commands still passed. An initial focused test invocation from the repository root failed because there is no root `package.json`; rerunning from `backend` worked.
- No lint script or lint configuration is defined; `git diff --check` passed.

## Docs updated

- Updated the starter word list in `README.md`.

## Open questions

- None.
