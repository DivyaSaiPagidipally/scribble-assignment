# Summary

Change the page title to Scribble Notes

## What changed

- `frontend/index.html`: `<title>` changed from `Scribble` to `Scribble Notes`.
- Added `frontend/src/pageTitle.test.ts`, which parses `index.html` and checks the document title.

## Decisions

- Changed the static `<title>` in `index.html`. No code sets `document.title` at runtime, so this one title is what every route shows.
- The test imports `index.html` with Vite's `?raw` import and parses it with `DOMParser` (jsdom). It sits under `src/` because `vitest.config.ts` only picks up `src/**/*.test.{ts,tsx}`.

## How each criterion is met

- The browser tab title is "Scribble Notes": covered by `index.html > sets the browser tab title to Scribble Notes` in `frontend/src/pageTitle.test.ts`.

## How to verify

- Run `cd frontend && npx vitest run src/pageTitle.test.ts`.
- Or run `cd frontend && npm run dev`, open http://localhost:5173 and check that the tab reads "Scribble Notes".

## Tests

- New test: it failed before the change (the title was "Scribble") and passed after it.
- Frontend full suite (`npm test`): 8 files and 52 tests passed.
- Frontend `npm run build` (`tsc -b` + vite build): passed.
- Backend full suite (`npm test`): 8 files and 15 tests passed.
- The project has no lint script. `git diff --check` passed.

## Docs updated

- None. No doc mentions the page title.

## Open questions

- None.
