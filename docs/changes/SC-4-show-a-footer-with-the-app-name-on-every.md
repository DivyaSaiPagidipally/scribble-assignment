# Summary

Show Scribble footer on every page

## What changed

- `frontend/src/components/AppShell.tsx`: added a `<footer className="app-shell__footer">` containing "Scribble" after `<main>`. `AppShell` wraps every route in `frontend/src/routes/index.tsx`, so one footer covers all pages.
- `frontend/src/styles/app.css`: added `.app-shell__footer` (and `p` reset) styling in normal document flow, matching the header's max width.
- `frontend/src/components/AppShell.test.tsx`: new test file.

## Decisions

- Put the footer in `AppShell` rather than each page, since every route already renders through it.
- Used normal flow (no `position: fixed`/`absolute`) so the footer can never overlay content; it follows `<main>` in the DOM and in layout.
- Footer text is the static word "Scribble" only, no links or extra copy, per the ticket.

## How each criterion is met

1. Every page shows a footer containing "Scribble": `AppShell.test.tsx` > "AppShell footer > shows a footer containing Scribble on <path>" (5 cases: `/`, `/create-room`, `/join-room`, `/lobby`, `/game`).
2. Footer sits below the content and does not cover it: `AppShell.test.tsx` > "AppShell footer > places the footer after the page content so it sits below and does not cover it". Layout guarantee comes from the CSS (normal flow, no fixed/absolute positioning).

## How to verify

- `cd frontend && npm test` — expect 20 passing tests.
- `cd frontend && npm run build` — typecheck and Vite build succeed.
- Run `VITE_API_URL=http://localhost:3001 npm run dev` and open any route; the "Scribble" footer appears below the page content.

## Tests

- Red: `npx vitest run src/components/AppShell.test.tsx` before implementation → 6 failed ("Footer missing on …").
- Green: same command after implementation → 6 passed.
- Criterion 2 focused run (`-t "sits below"`) → 1 passed.
- Full frontend suite (`npx vitest run`) → 20 passed across 5 files (14 existing + 6 new). React Router future-flag warnings are pre-existing and unchanged.
- `npx tsc -b` → passes. `npx vite build` → passes.
- No lint script is defined in `frontend/package.json`; none was run.
- No existing tests were changed, skipped, or removed.

## Docs updated

- None of the README, AGENTS.md, or CONTRIBUTING.md describe the page chrome in enough detail to need an update; the README's "Current Implementation" list is not changed since the footer is presentational. Documented here instead.

## Open questions

- None.
