# SC-2: Add a SUPPORT file pointing to Discussions

## Summary

Point SUPPORT.md at GitHub Discussions.

## What changed

- `SUPPORT.md` now contains one sentence: "Questions go to GitHub Discussions." It replaces the previous text, "For help, email the maintainers."

## Decisions

- Replaced the existing file rather than adding a new one, because `SUPPORT.md` already existed at the root.
- Kept the file to exactly one sentence, as the ticket asks. No headings or extra links.
- Did not change any code, tests or other docs. This is static copy, so no test was added (TDD exception for static content).

## How each criterion is met

1. SUPPORT.md at the root says questions go to GitHub Discussions. Verified by the file content check below (`grep -c "GitHub Discussions" SUPPORT.md` returns 1).

## How to verify

```bash
cat SUPPORT.md
grep -c "GitHub Discussions" SUPPORT.md
```

Expected: the sentence "Questions go to GitHub Discussions." and a count of 1.

## Tests

- No automated tests added: the change is static copy with no behavioural impact.
- Run: `cat SUPPORT.md` and `grep -c "GitHub Discussions" SUPPORT.md`. Result: sentence printed, count 1. Pass.
- No project test suite, typecheck or lint was run, because the change touches no code.

## Docs updated

- `SUPPORT.md` (the file itself). No README, CONTRIBUTING, AGENTS or API docs reference it, so none were changed.

## Open questions

- The ticket gives no Discussions URL. The sentence names GitHub Discussions without a link, as specified. A link could be added later if the maintainers want one.
