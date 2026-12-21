## Summary

Add a Help link to the app header

## What changed

- `frontend/src/components/AppShell.tsx`: the shared header now has a "Help" link to https://github.com/DivyaSaiPagidipally/scribble-assignment/issues. It opens in a new tab.
- `frontend/src/styles/app.css`: added a small `.app-shell__help` style in the brand colour.
- Added `frontend/src/components/AppShell.test.tsx`.

## Decisions

- The ticket doesn't say where Help should go. The link points to GitHub issues because `SUPPORT.md` says "Questions go to GitHub issues." The URL comes from the repository's `origin` remote and matches the one in `SECURITY.md`.
- It's a plain `<a>`, not a router `Link`, because the target is outside the app. `rel="noreferrer"` goes with `target="_blank"`.
- The link is in `AppShell`, so it shows on every page. The existing header flex layout (`justify-content: space-between`) puts it on the right.

## How each criterion is met

1. The header has a link labelled "Help". Covered by `AppShell > shows a Help link in the header pointing to GitHub issues`, which finds an `<a>` with text "Help" inside `<header>` and checks its href.

## How to verify

```bash
cd frontend
npx vitest run src/components/AppShell.test.tsx
```

Or run the app as described in the README and check that "Help" appears at the top right of the header on every page.

## Tests

- Added `AppShell.test.tsx`. Red: it failed before the change because there was no link. Green: 1 passed after the change.
- Frontend `npm test`: 52 passed across 8 files. `npm run build` (`tsc -b` + vite): passed.
- Backend `npm test`: 15 passed.
- Lint: neither package defines a lint script, so it was not run.
- No pre-existing failures.
- Not checked in a browser. jsdom does not do layout.

## Docs updated

- README "Current Implementation": now mentions the header Help link.

## Open questions

- Should Help point somewhere other than GitHub issues, such as a dedicated help page? The ticket doesn't specify, so the link follows `SUPPORT.md`.
