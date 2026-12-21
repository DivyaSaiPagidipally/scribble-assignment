## Summary

Add docs/notes/check-4.md note file

## What changed

- Added `docs/notes/check-4.md` containing the single line `Check 4.`.
- Added `backend/src/checkNote4.test.ts` to guard its content.

## Decisions

Followed the existing file-content test pattern (`backend/src/codeowners.test.ts`), since the repo has no root test runner.

## How each criterion is met

1. `docs/notes/check-4.md` exists with the line `Check 4.`; covered by `backend/src/checkNote4.test.ts` ("contains the single line 'Check 4.'").

## How to verify

From the repo root:

```sh
cat docs/notes/check-4.md
cd backend && npx vitest run src/checkNote4.test.ts
```

## Tests

- Added `backend/src/checkNote4.test.ts`: failed before the note existed (ENOENT), passed after.
- Full backend `npm test`: 9 files, 16 tests passed.
- `npx tsc -p tsconfig.json --noEmit` in backend: passed. No lint script exists in the project.
- Re-verification run (building on the earlier attempt, no code changes): focused test 1 passed; full backend `npm test` 9 files, 16 tests passed; typecheck passed.

## Docs updated

Added the note file and this change note; no other docs affected.

## Open questions

None.
