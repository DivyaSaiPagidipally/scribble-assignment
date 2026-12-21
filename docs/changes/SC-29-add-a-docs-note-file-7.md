## Summary

Add docs/notes/check-7.md note

## What changed

- Added `docs/notes/check-7.md` containing the single line `Check 7.`.

## Decisions

Static documentation with no behavioural impact, so no automated test was added; verified with a shell check instead.

## How each criterion is met

1. `docs/notes/check-7.md` exists with the line `Check 7.`; verified by `test "$(cat docs/notes/check-7.md)" = "Check 7."` (no test file, static content).

## How to verify

Run `test "$(cat docs/notes/check-7.md)" = "Check 7." && echo OK` from the repository root.

## Tests

- Shell check above printed `OK`; `wc -l docs/notes/check-7.md` reports 1 line.
- App test suites, typecheck and lint not run: no code changed.

## Docs updated

Added `docs/notes/check-7.md` and this change note. No other docs affected.

## Open questions

None.
