## Summary

Add docs/notes/check-2.md note

## What changed

- Added `docs/notes/check-2.md` containing the single line `Check 2.`
- Added `backend/src/docsNotes.test.ts` to check its content.

## Decisions

Followed the existing `codeowners.test.ts` pattern (backend vitest reading a repo file) for the regression test.

## How each criterion is met

1. `docs/notes/check-2.md` contains only `Check 2.`; covered by `backend/src/docsNotes.test.ts` ("contains the single line: Check 2.").

## How to verify

Run `cd backend && npx vitest run src/docsNotes.test.ts` and inspect `docs/notes/check-2.md`.

## Tests

- `backend/src/docsNotes.test.ts`: failed before the note existed (ENOENT), passed after (1 test).
- Full backend `npm test`: 16 passed. Frontend `npm test`: 51 passed.
- `npx tsc -p tsconfig.json --noEmit` in backend passed. No lint script exists in the project.
- Re-verification run (follow-up attempt, no code changes needed): `cd backend && npx vitest run` → 9 files, 16 tests passed; `npx tsc -p tsconfig.json --noEmit` passed.

## Docs updated

Added `docs/notes/check-2.md` and this change note. No other docs affected.

## Open questions

None.
