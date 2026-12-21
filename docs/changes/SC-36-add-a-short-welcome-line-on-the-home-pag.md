## Summary
Add welcome line to the home page

## What changed
- `frontend/src/pages/StartPage.tsx`: added a `Welcome to Scribble` paragraph at the top of the hero content.
- `frontend/src/styles/app.css`: added a `.start-hero__welcome` class (brand colour, semi-bold) next to the existing `start-hero` styles.
- `frontend/src/pages/StartPage.test.tsx`: new test.

## Decisions
- Used a `<p>` rather than changing the existing `PageHeader` `h1` ("Scribble Game"), so the page keeps a single heading and existing copy stays unchanged.
- Styled through `app.css` per AGENTS.md, not inline styles.

## How each criterion is met
- The home page shows "Welcome to Scribble": `StartPage > shows the welcome line on the home page` renders `StartPage` at `/` and checks the welcome element's text.

## How to verify
Start both apps per README/CONTRIBUTING, open http://localhost:5173 and check "Welcome to Scribble" appears above the "Play Now" header.

## Tests
- Added `StartPage > shows the welcome line on the home page`; it failed before the implementation (element missing) and passed after.
- Frontend `npm test`: 8 files, 52 tests passed.
- Backend `npm test`: 8 files, 15 tests passed.
- Frontend `npx tsc -b` and `npm run build`: passed.
- Lint: unavailable, no lint script in either package. No browser visual check performed.

## Docs updated
- README: the manual verification step now mentions the welcome line.

## Open questions
None.
