# Summary

Show the app version on the home page

## What changed

- `frontend/src/pages/StartPage.tsx`: added a `<p className="app-version">Version 1.0</p>` below the step cards.
- `frontend/src/styles/app.css`: added a small, centred, muted `.app-version` style.
- `frontend/src/pages/StartPage.test.tsx`: new test for the home page.

## Decisions

- Hard-coded "Version 1.0" as the ticket specifies, rather than reading `package.json` (whose version is `0.1.0` and would not match the criterion).
- Styled via `app.css` per AGENTS.md, not inline styles.

## How each criterion is met

- The home page shows "Version 1.0": covered by `start page > shows the app version` in `frontend/src/pages/StartPage.test.tsx`.

## How to verify

- Run `cd frontend && npx vitest run src/pages/StartPage.test.tsx`.
- Or run the app (`cd frontend && npm run dev`), open http://localhost:5173 and see "Version 1.0" under the step cards.

## Tests

- Added `StartPage.test.tsx`; it failed before the change (no `.app-version` element) and passed afterward (1 test).
- Frontend full suite: 52 tests passed; `npm run build` (typecheck + build) passed.
- Backend full suite: 15 tests passed.
- No lint script is defined; `git diff --check` passed.

## Docs updated

- `README.md`: noted the version label on the landing page under Current Implementation.

## Open questions

- Should the version later be sourced from `package.json` (currently `0.1.0`) instead of being hard-coded?
