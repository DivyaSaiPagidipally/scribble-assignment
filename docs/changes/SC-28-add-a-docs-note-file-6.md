## Summary

Add docs/notes/check-6.md note file

## What changed

- Added `docs/notes/check-6.md` containing the single line `Check 6.`.
- Added `backend/src/checkNote6.test.ts` to guard its content.

## Decisions

Followed the existing pattern of repo-file tests in the backend Vitest suite (like `codeowners.test.ts`), since there is no root test runner.

## How each criterion is met

1. `docs/notes/check-6.md` exists with exactly `Check 6.`; covered by `backend/src/checkNote6.test.ts` ("contains exactly the line: Check 6.").

## How to verify

Run `cd backend && npm test -- src/checkNote6.test.ts` and inspect `docs/notes/check-6.md`.

## Tests

- Added `backend/src/checkNote6.test.ts`: failed before the note existed (ENOENT), passed after.
- Full backend `npm test`: 9 files, 16 tests passed.
- `npx tsc -p tsconfig.json --noEmit` in backend: passed. No lint script exists in the project.

## Docs updated

Added `docs/notes/check-6.md` and this change note. No other docs affected.

## Open questions

None.
