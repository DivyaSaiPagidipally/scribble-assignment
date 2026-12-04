# Summary

Add "It's time for chillout" tagline under heading

## What changed

- `frontend/src/components/PageHeader.tsx`: new optional `tagline` prop, rendered as `<p className="page-header__tagline">` directly under the `<h1>`.
- `frontend/src/pages/StartPage.tsx`: passes `tagline="It's time for chillout"` to the `PageHeader` for the "Scribble Game" heading.
- `frontend/src/styles/app.css`: added `.page-header p.page-header__tagline` so the tagline is styled apart from the description.
- `frontend/src/pages/StartPage.test.tsx`: new test file.

## Decisions

- Added an optional prop to the shared `PageHeader` rather than hard-coding markup in `StartPage`, so other pages are unchanged (they omit the prop and render exactly as before).
- The tagline is a `<p>` placed right after the `<h1>`, so it sits under the heading and above the existing description.
- The selector is more specific than the generic `.page-header p` rule so the tagline's weight and color take effect.

## How each criterion is met

1. Tagline under the heading on the main page: covered by `StartPage > shows the tagline directly under the Scribble Game heading` in `frontend/src/pages/StartPage.test.tsx`. It checks the tagline text, that it is the heading's next sibling.

## How to verify

- `cd frontend && npx vitest run src/pages/StartPage.test.tsx` (1 test).
- `cd frontend && npx vitest run` (full suite).
- `cd frontend && npm run build` (typecheck via `tsc -b` plus Vite build).
- Optionally, run `cd frontend && npm run dev` with `VITE_API_URL=http://localhost:3001` and open http://localhost:5173 to see the tagline under "Scribble Game".

## Tests

- Red: `StartPage.test.tsx` failed before the change with `expected undefined to be 'It's time for chillout'`.
- Green: `npx vitest run src/pages/StartPage.test.tsx` passed (1 test).
- Full frontend suite: `npx vitest run` passed, 5 files and 15 tests. The React Router future-flag warnings were already printed and are not failures.
- `npm run build` (`tsc -b && vite build`) passed.
- No lint script exists in `frontend/package.json`, so no lint was run.

## Docs updated

- None. The README describes the landing page only generically, and nothing in it documents the copy under the heading.

## Open questions

- None.
