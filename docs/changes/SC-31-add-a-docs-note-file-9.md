## Summary

Add docs/notes/check-9.md note file

## What changed

- Added `docs/notes/check-9.md` containing the single line `Check 9.`

## Decisions

This is a static documentation file with no behavioural impact, so no automated test was added; it is verified with a shell check instead.

## How each criterion is met

1. `docs/notes/check-9.md` exists with exactly one line, `Check 9.`; verified by the shell command below (no automated test, static content).

## How to verify

```bash
test "$(cat docs/notes/check-9.md)" = "Check 9." && echo OK
```

## Tests

- No tests added (static docs change). The shell check above printed `OK`, and `wc -l` reported 1 line.
- No code was changed, so the backend and frontend test suites, typecheck and lint were not affected and were not rerun.

## Docs updated

Added `docs/notes/check-9.md` and this change note. Nothing else needed changes.

## Open questions

None.
