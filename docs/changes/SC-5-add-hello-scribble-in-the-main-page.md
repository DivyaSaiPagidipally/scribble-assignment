## Summary

Add Hello scribble greeting to the main page

## What changed

- `frontend/src/pages/StartPage.tsx`: added `<p className="start-hero__greeting">Hello scribble</p>` above the page header on the `/` route.
- `frontend/src/styles/app.css`: added `.start-hero__greeting` styling (brand colour, bold, 1.5rem).
- `frontend/src/pages/StartPage.test.tsx`: new test.
- `README.md`: listed the greeting under "Implemented today".

## Decisions

- "Main page" is read as the Start page at `/`, the only page the README calls the landing page.
- The greeting is a plain paragraph with a dedicated class, reusing the existing brand colour variable and no new component.

## How each criterion is met

1. "Add Hello scribble in the main page": `frontend/src/pages/StartPage.test.tsx` ("shows the Hello scribble greeting on the main page") renders `StartPage` and checks `.start-hero__greeting` text is `Hello scribble`.

## How to verify

1. `cd frontend && npx vitest run src/pages/StartPage.test.tsx`
2. `cd frontend && VITE_API_URL=http://localhost:3001 npm run dev`, open http://localhost:5173 and confirm "Hello scribble" appears above "Scribble Game".

## Tests

- Added `StartPage.test.tsx`. RED: failed before the change (greeting element missing). GREEN after the change.
- Full frontend `npx vitest run`: 15 passed (5 files), including React Router future-flag warnings that were already present.
- `npm run build` in frontend (runs `tsc -b` and `vite build`): passed.
- Backend not touched; its tests were not run.
- No lint script exists in either app, so no lint was run.

## Docs updated

- `README.md` "Current Implementation" list. No API, CLAUDE.md or AGENTS.md changes needed.

## Open questions

- Is "main page" meant to be the Start page (`/`)? If it means another screen, the greeting should move.
