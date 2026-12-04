## Summary

Point support questions to GitHub issues

## What changed

- Replaced the contents of root `SUPPORT.md` with one sentence: "Questions go to GitHub issues." The previous "For help, email the maintainers." text was removed.
- Added `backend/src/support.test.ts` to check the file's content.

## Decisions

Kept the file to exactly the one sentence the ticket asks for, with no heading. The test compares the trimmed file content exactly, so any extra text fails.

## How each criterion is met

1. `backend/src/support.test.ts` — `says questions go to GitHub issues` reads `SUPPORT.md` at the repository root and asserts its trimmed content is "Questions go to GitHub issues."

## How to verify

Run `cd backend && npm test -- src/support.test.ts` and read `SUPPORT.md` at the repository root.

## Tests

- Added `backend/src/support.test.ts`. Red: failed against the old file ("For help, email the maintainers."). Green after the change: 1 passed.
- Backend full suite (`npm test`): 15 passed across 8 files. `npm run build` and `npx tsc -p tsconfig.json --noEmit` passed.
- Frontend full suite (`npm test`): 14 passed across 4 files. `npm run build` passed. `npx tsc -p tsconfig.json --noEmit` produced no errors.
- No lint script exists in either app (frontend scripts: dev, build, preview, test), so lint was not run. This predates this change.
- No pre-existing failing tests were found.

## Docs updated

None beyond `SUPPORT.md` itself. The README and CONTRIBUTING do not mention SUPPORT.md, so no edits were needed.

## Open questions

- None. The ticket specified the one-sentence content, so the former email instruction was removed as requested.
