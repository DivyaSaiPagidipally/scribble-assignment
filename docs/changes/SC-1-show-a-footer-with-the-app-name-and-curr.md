## Summary

Add a shared Scribble footer with the current year

## What changed

- Added a semantic footer to the shared app shell and styled it in the normal page flow.
- Added route and shell tests; enabled CSS processing in Vitest for the style test.

## Decisions

- Use the browser's local year at render time and place the footer after the main content, so it does not obscure long pages. Scrolling may be needed to reach it.
- Keep the footer shared by all routes, including redirects, rather than repeating it in each page.

## How each criterion is met

1. `app footer > shows Scribble and the current year on %s` in `frontend/src/routes/index.test.tsx` covers all five screens with a fixed test year and a seeded room for lobby/game.
2. `keeps the footer in the responsive shell flow with readable spacing` in `frontend/src/components/AppShell.test.tsx` checks the footer's flow and styling. A headless Chromium check additionally verified its visible bounding box at 320, 375, and 1440 pixels after scrolling.
3. Both existing test suites pass: `npm test` in `frontend` and `backend`.

## How to verify

Start the frontend as described in README, visit each screen, and scroll to the footer on desktop and phone widths. Confirm the app name and current year. Run `npm test` and `npm run build` in both `frontend` and `backend`.

## Tests

- Route test: five failures before adding the footer, then five passed.
- Shell style test: failed before styling; also failed after styling until Vitest CSS processing was enabled, then passed.
- Full frontend suite: 20 passed; full backend suite: 14 passed. React Router emitted its existing v7 future-flag warnings.
- Headless Chromium: footer visible at 320, 375 and 1440 pixels on the start page, without horizontal overflow or page errors.
- Both builds passed, including TypeScript checks. Neither package defines a lint script or lint configuration, so no project lint command was available.

## Docs updated

- `README.md`: shared footer and manual verification steps.

## Open questions

- None.
