# Summary

Add quick tips and player hint to Start page

## What changed

- `frontend/src/pages/StartPage.tsx`: added an `<aside className="start-tips" aria-label="Quick tips">` between the intro (`PageHeader`) and the button row, with an `<h2>Quick tips</h2>` and three tips: "Take turns drawing.", "Guess in the chat.", "Faster guesses score more.". Added `<p className="start-hero__players-hint">Players: 2–8</p>` (en dash, U+2013) directly after the Create Room / Join Room button row.
- `frontend/src/styles/app.css`: added `.start-tips` rules and a `.start-hero__players-hint` rule (small muted text) next to `.start-hero__content`, using the existing `--line`, `--surface` and `--ink-soft` tokens.
- New `frontend/src/pages/StartPage.test.tsx`.

## Decisions

- Used `<aside>` with an `aria-label` so the tips box is a labelled landmark for screen readers.
- Did not change the Draw / Guess / Win cards, the links or the inline styles. The backend is untouched.

## How each criterion is met

- Quick tips box under the intro with the three tips: `start page > shows quick tips under the intro` (checks the heading, the exact list items, and that it comes after `.page-header` and before `.button-row--hero`).
- "Players: 2–8" hint under the buttons: `start page > shows the player count hint under the buttons` (checks the exact text with an en dash, that it directly follows `.button-row--hero`, and that the `/create-room` and `/join-room` links are still there).
- Nothing else changes: `start page > keeps the Draw, Guess and Win cards`, plus the existing suite still passing.

## How to verify

```bash
cd frontend
npx vitest run src/pages/StartPage.test.tsx
npm test
npm run build
```

Or run the app (see CONTRIBUTING.md), open http://localhost:5173, and check that the tips box sits under the intro and the "Players: 2–8" hint sits under the buttons.

## Tests

- Added `StartPage.test.tsx` (3 tests). Before the implementation: 2 failed (tips, hint) and 1 passed (cards, which were already there). After: 3 passed.
- Frontend full suite: 8 files, 54 tests passed. `npm run build` (tsc + vite) passed.
- Backend full suite: 8 files, 15 tests passed (no backend changes).
- The project has no lint script; `git diff --check` passed.

## Docs updated

- None needed. The README's check ("Start screen shows `Create Room` and `Join Room`") still holds.

## Open questions

- None.
