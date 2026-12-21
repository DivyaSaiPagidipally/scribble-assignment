## Summary

Add pull request line to CONTRIBUTING.md

## What changed

- `CONTRIBUTING.md` already existed; added one line explaining how to open a pull request (push your branch to your fork, open it against `main`, fill in `.github/pull_request_template.md`).
- Added a test to `backend/src/contributing.test.ts` checking for that line.

## Decisions

- Kept the existing guide and appended to it rather than recreating the file.
- The wording follows the README's Repository Workflow (branch on fork → PR to `main`, use the PR template).

## How each criterion is met

1. `CONTRIBUTING.md` has exactly one line on opening a pull request; covered by `CONTRIBUTING.md > explains how to open a pull request in one line` in `backend/src/contributing.test.ts`.

## How to verify

Read the last line of `CONTRIBUTING.md`, then run:

```bash
cd backend
npm test -- src/contributing.test.ts
```

## Tests

- New test failed before the doc change (no matching line found) and passed after it.
- `cd backend && npm test`: 8 files, 16 tests passed.
- `cd backend && npx tsc -p tsconfig.json --noEmit`: passed.
- Lint not run: neither package has a lint script or configuration.

## Docs updated

`CONTRIBUTING.md` and this change note. README already describes the PR workflow, so it was left unchanged.

## Open questions

None.
