## Summary

Add docs/notes/check-5.md note file

## What changed

- Added `docs/notes/check-5.md` containing the single line `Check 5.`.
- Added `backend/src/checkNote5.test.ts` to guard its content.

## Decisions

Followed the existing `codeowners.test.ts` pattern (a backend vitest test reading a repository file), since there is no root test runner.

## How each criterion is met

1. `docs/notes/check-5.md` contains exactly `Check 5.`; covered by `backend/src/checkNote5.test.ts` ("contains exactly the line 'Check 5.'").

## How to verify

Run `cd backend && npm test -- src/checkNote5.test.ts` and inspect `docs/notes/check-5.md`.

## Tests

- Added `backend/src/checkNote5.test.ts`: failed before the note existed (ENOENT), passed after (1 test).
- Full `npm test`: backend 16 passed; frontend 51 passed.
- `npx tsc -p tsconfig.json --noEmit` passed in both apps. No lint script exists in either app.

## Docs updated

Added the note file and this change note. No README, AGENTS.md or API docs affected.

## Open questions

None.
