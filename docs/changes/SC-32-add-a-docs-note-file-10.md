## Summary

Add docs/notes/check-10.md note file

## What changed

- Added `docs/notes/check-10.md` containing the single line `Check 10.`.
- Added `backend/src/check10Note.test.ts` to guard its content.

## Decisions

Followed the existing repository-file test pattern (`backend/src/codeowners.test.ts`) since there is no root test runner.

## How each criterion is met

1. `docs/notes/check-10.md` contains exactly `Check 10.`; covered by `backend/src/check10Note.test.ts` ("contains exactly the line: Check 10.").

## How to verify

Run `cd backend && npm test -- src/check10Note.test.ts` and inspect `docs/notes/check-10.md`.

## Tests

- Added `backend/src/check10Note.test.ts`: failed before the note existed (file not found), passed after (1 test).
- Full `npm test`: backend 16 passed; frontend 51 passed.
- `npx tsc -p tsconfig.json --noEmit` in backend passed. No lint script is defined in the project.

## Docs updated

Added the note file and this change note. No other docs affected.

## Open questions

None.
