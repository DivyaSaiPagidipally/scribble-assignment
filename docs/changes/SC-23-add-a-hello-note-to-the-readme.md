## Summary

Add a hello note to the end of the README

## What changed

- Appended the line `Hello from Factory (check 1)` to `README.md`, separated from the list above by a blank line.
- Added `backend/src/readme.test.ts` to check that the README ends with that line.

## Decisions

- Put a blank line before the note so Markdown does not attach it to the last item of the list before it.
- Put the test next to the other repository-file tests (`codeowners.test.ts`, `contributing.test.ts`). It ignores one trailing newline at the end of the file.

## How each criterion is met

1. `README.md` ends with `Hello from Factory (check 1)`. The test `backend/src/readme.test.ts` ("ends with the line 'Hello from Factory (check 1)'") covers this.

## How to verify

Run `cd backend && npx vitest run src/readme.test.ts`, or run `tail -1 README.md`.

## Tests

- Added `backend/src/readme.test.ts`. It failed before the README edit, as expected, and passed after it.
- Backend `npm test`: 16 passed. Frontend `npm test`: 51 passed.
- Backend `npx tsc -p tsconfig.json --noEmit` passed. The project has no lint script.
- Second run (this branch already had the change; re-verified with no code changes): `npx vitest run src/readme.test.ts` 1 passed, backend `npm test` 16 passed, frontend `npm test` 51 passed, backend `tsc --noEmit` clean.

## Docs updated

Updated `README.md` and added this change note.

## Open questions

None.
