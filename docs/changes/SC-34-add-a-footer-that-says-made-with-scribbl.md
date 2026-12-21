# Summary

Add a "Made with Scribble" footer to the app

## What changed

- `frontend/src/components/AppShell.tsx`: added `<footer className="app-shell__footer">Made with Scribble</footer>` after `<main>`.
- `frontend/src/styles/app.css`: `.app-shell__footer` shares the header/main width and centering, and has muted, small, centered text.
- `frontend/src/components/AppShell.test.tsx`: new test.

## Decisions

- I put the footer in `AppShell` because it wraps every route, so the footer shows on all pages.
- The footer is plain static text with no links or new props.

## How each criterion is met

- The app shows a footer with the text "Made with Scribble". This is covered by `AppShell > shows a footer that says Made with Scribble after the page content` in `frontend/src/components/AppShell.test.tsx`.

## How to verify

- Run `cd frontend && npx vitest run src/components/AppShell.test.tsx`.
- Or run the app (see CONTRIBUTING.md) and check that "Made with Scribble" appears at the bottom of every page.

## Tests

- I added the AppShell footer test. It failed before the change because there was no footer, and it passed after (1 test).
- Frontend full suite: 52 tests passed. `npm run build` (typecheck + build) passed.
- Backend full suite: 15 tests passed.
- There is no lint script. `git diff --check` passed.

## Docs updated

- `README.md`: the "Current Implementation" list now mentions the footer.

## Open questions

- None.
