## Summary

Add support guidance for questions

## What changed

- Added root `SUPPORT.md` directing questions to GitHub issues.
- Added support file checks alongside the existing backend documentation tests.

## Decisions

Kept the support file short and limited to the requested guidance.

## How each criterion is met

1. `backend/src/support.test.ts`: `exists at the repository root` and `directs questions to a GitHub issue` verify the file and its guidance.

## How to verify

Run `cd backend && npm test -- src/support.test.ts` and read `SUPPORT.md`.

## Tests

- Added two static documentation checks; targeted backend run passed both. The checks were added after the document, so no red run was recorded. The shell check `test -f SUPPORT.md && grep -Eiq 'questions.*open a GitHub issue' SUPPORT.md` also passed.
- Backend full suite: 16 tests passed. Frontend full suite: 14 tests passed, with React Router future-flag warnings.
- Both apps' `npm run build` and `npx tsc -p tsconfig.json --noEmit` passed.
- `npm run lint` failed in both apps because neither defines a lint script.
- An initial `npm test -- src/support.test.ts` at the root failed because there is no root package.json; the subsequent backend run passed.
- `git check-ignore` confirmed dependencies and build output are ignored.

## Docs updated

Added `SUPPORT.md` and this change note. No existing documentation or API instructions needed changes.

## Open questions

None.
