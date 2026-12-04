## Summary
Add footer with helll@scribble contact

## What changed
- `AppShell` now renders a `<footer>` after `<main>` containing a `mailto:helll@scribble` link labelled `helll@scribble`.
- New `.app-shell__footer` style in `frontend/src/styles/app.css`, aligned to the same 1200px container as the header and main.

## Decisions
- Used the address exactly as written in the ticket (`helll@scribble`). It looks like a possible typo of `hello@scribble`, but nothing in the repo specifies an address, so I did not guess a correction.
- Placed the footer in the shared `AppShell` so it appears on every page, not one screen.
- Used a plain `mailto:` link with no new dependencies.

## How each criterion is met
1. "Add footer helll@scribble": `AppShell > shows a footer with the helll@scribble contact address as a mailto link` checks the footer exists, contains the address, and links to `mailto:helll@scribble`. `AppShell > keeps the page content inside the main region above the footer` checks the footer sits after `<main>` with its content unchanged.

## How to verify
Run the frontend per README and open http://localhost:5173. Scroll to the bottom of any page and confirm the `helll@scribble` link appears below the content and opens a mail composer addressed to `helll@scribble`.

## Tests
- Added `frontend/src/components/AppShell.test.tsx` with 2 tests.
- Red: `npx vitest run src/components/AppShell.test.tsx` failed 2/2 before the change (Footer missing).
- Green: frontend `npx vitest run` passed 16/16 (14 before, plus 2 new).
- Backend `npx vitest run`: passed 15/15 (unchanged).
- Frontend `npx tsc -b --pretty false`: passed. `npm run build`: passed.
- Backend `npx tsc -p tsconfig.json --noEmit`: passed.
- `npm run lint`: unavailable, neither package defines a lint script.
- Browser visual check not performed; jsdom does not perform layout.

## Docs updated
- README: "Current Implementation" lists the footer.
- No agent instructions or API documentation changed; no API change.

## Open questions
- Is `helll@scribble` the intended address, or a typo for `hello@scribble`? The change uses it verbatim; changing it is a one-line edit in `AppShell.tsx` and its test.
