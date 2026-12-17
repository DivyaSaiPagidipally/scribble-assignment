# Summary

Add a Quick tips box to the Start page

## What changed

- `frontend/src/pages/StartPage.tsx`: added an `<aside className="quick-tips">` between the intro (`PageHeader`) and the Create Room / Join Room buttons, with a "Quick tips" heading and three tips ("Take turns drawing.", "Guess in the chat.", "Faster guesses score more.") rendered from a module-level readonly `QUICK_TIPS` array.
- `frontend/src/styles/app.css`: added `.quick-tips`, `.quick-tips__title` and `.quick-tips__list` next to the `.start-hero` rules, using the existing `--surface-muted`, `--line`, `--ink` and `--ink-soft` tokens.
- New `frontend/src/pages/StartPage.test.tsx`.

## Decisions

- The "Players: 2–8" hint was unticked by the person, so it is out of scope and was not built.
- The box is an `<aside>` labelled by its heading, so screen readers announce it as a named section.
- Spacing between the intro, tips and buttons comes from the existing 32px grid gap in `.start-hero__content`, so the box needs no extra margin.

## How each criterion is met

- Quick tips box with three one-line tips under the intro, above the buttons: `start page > shows three quick tips under the intro`.
- Nothing else on the page changes: `start page > keeps the Create Room and Join Room links and the three step cards`.

## How to verify

- `cd frontend && npm test` and `npm run build`.
- Run the app and open the Start page. The "Quick tips" box appears below the intro text and above the Create Room / Join Room buttons.

## Tests

- Added `StartPage.test.tsx` (2 tests). Before the change, the quick-tips test failed because the `.quick-tips` element was missing, and the regression test passed. After the change, both passed.
- Frontend full suite: 8 files, 53 tests passed.
- `npm run build` (`tsc -b && vite build`) passed. There is no lint script, and `git diff --check` is clean.

## Docs updated

- `README.md` Quick Verification step 3 now mentions the Quick tips box.

## Open questions

- None.
