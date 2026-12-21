## Summary

Add docs/notes/check-8.md note

## What changed

- Added `docs/notes/check-8.md` containing the single line `Check 8.`.
- Added `backend/src/checkNote8.test.ts` to check the file's content.

## Decisions

Followed the existing `codeowners.test.ts` pattern: a backend vitest test that reads the repo file. The test expects exactly `Check 8.` plus a trailing newline.

## How each criterion is met

1. `docs/notes/check-8.md` exists and contains only `Check 8.`. Covered by `backend/src/checkNote8.test.ts` ("contains the single line: Check 8.").

## How to verify

Run `cd backend && npx vitest run src/checkNote8.test.ts`, then run `cat docs/notes/check-8.md`.

## Tests

- Added `backend/src/checkNote8.test.ts`. It failed before the note existed (ENOENT) and passed after the note was added (1 test).
- Backend `npm test`: 16 passed. Frontend `npm test`: 51 passed.
- `npx tsc -p tsconfig.json --noEmit` passed in both apps. Neither app defines a lint script.

## Docs updated

Added `docs/notes/check-8.md` and this change note. No other docs were affected.

## Open questions

None.
