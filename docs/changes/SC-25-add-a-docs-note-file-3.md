## Summary

Add docs/notes/check-3.md note file

## What changed

- Added `docs/notes/check-3.md` containing the single line `Check 3.`.
- Added `backend/src/docsNoteCheck3.test.ts` to check its content.

## Decisions

Followed the existing `codeowners.test.ts` pattern of reading a repository file from a backend Vitest test. The file ends with a trailing newline.

## How each criterion is met

1. `docs/notes/check-3.md` exists with the line `Check 3.`; covered by `backend/src/docsNoteCheck3.test.ts` ("contains the single line: Check 3.").

## How to verify

Run `cd backend && npm test -- src/docsNoteCheck3.test.ts`, or `cat docs/notes/check-3.md`.

## Tests

- Added `backend/src/docsNoteCheck3.test.ts`: failed before the note existed (file not found), passed after (1 test).
- Full backend `npm test`: 9 files, 16 tests passed.
- `npx tsc -p tsconfig.json --noEmit` in backend passed. There is no lint script in the project.
- Re-run on this branch: `cd backend && npm test` passed again (9 files, 16 tests); `cd backend && npx tsc -p tsconfig.json --noEmit` passed.

## Docs updated

Added `docs/notes/check-3.md` and this change note. No other docs needed updating.

## Open questions

None.
