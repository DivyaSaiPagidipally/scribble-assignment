## Summary
Add a copyright footer to the app shell

## What changed
- `frontend/src/components/AppShell.tsx`: added `<footer className="app-shell__footer">© 2026 Scribble</footer>` after `<main>`. `AppShell` wraps every route, so the footer shows on every page.
- `frontend/src/styles/app.css`: added `.app-shell__footer` (same max width and centring as the header and main, soft ink, small centred text, 40px top margin).
- `frontend/src/components/AppShell.test.tsx` (new): one test for the footer.

## Decisions
- The app had no page footer. The only `footer` was `Card`'s optional per-card footer. The copyright belongs to the page, so it goes in `AppShell` and not in `Card`.
- The year is the literal text "2026", as the criterion says. It is not computed from the current date, so it will not change on its own.
- The styles follow the existing `app-shell__*` BEM classes in `app.css`.

## How each criterion is met
1. The footer shows "© 2026 Scribble": `AppShell > shows the copyright line in the footer after the page content` checks that `footer.app-shell__footer` has exactly that text and comes right after `main`.

## How to verify
From `frontend`, run `npx vitest run` (expect 8 files and 52 tests) and `npx tsc -b` (expect exit 0). To see it in the browser, start the app as described in CONTRIBUTING.md. "© 2026 Scribble" appears at the bottom of every page.

## Tests
- Added `frontend/src/components/AppShell.test.tsx` with 1 test.
- Before the fix: `npx vitest run src/components/AppShell.test.tsx` failed (1 failed). The footer did not exist.
- After the fix: the full frontend suite `npx vitest run` gave 8 files, 52 passed. `npx tsc -b` exited 0. The backend `npm test` gave 8 files, 15 passed.
- Neither package has a lint script, so no lint was run. No tests were failing before this change, and none were skipped or edited.

## Docs updated
- `README.md`: the "Implemented today" app shell entry now mentions the footer.

## Open questions
- Should the year stay fixed at 2026 or follow the current year? The ticket says "2026", so it is fixed for now.
