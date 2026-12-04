# Summary

Show the number of seed words on the Start page

## What changed

- Backend: added `GET /words` in `backend/src/api/router.ts`. It returns `{ words: listWords() }`, reusing the existing `listWords()` from the room store, which copies `STARTER_WORDS`.
- Frontend: added `api.fetchWords()` in `frontend/src/services/api.ts`.
- Frontend: `frontend/src/pages/StartPage.tsx` fetches the words on mount and renders `<N> words to draw` in a `<p class="start-word-count">` directly after the page header (under the `Scribble Game` heading). If the request fails, the line is not rendered.
- Frontend: `frontend/src/styles/app.css` adds a `.start-word-count` rule with `font-style: italic`, following the reviewer's change request (the line uses the same colour and size as the page-header paragraphs). The class is needed because the line sits outside `.page-header`, so the existing `.page-header p` rule does not reach it.

## Decisions

- Added a new endpoint rather than reading `availableWords` from a room, because the Start page has no room. This keeps N read from the backend, so it follows changes to the seed list.
- The count is computed on the frontend from the returned array (`words.length`), so the backend only returns data.
- On failure the state stays `null` and nothing is shown. No error text is displayed, per the ticket ("the line is hidden").
- Used the existing `request` helper, so the API base URL and error handling are unchanged.
- Italic styling was added at reviewer request. The rule lives in `app.css` (the project keeps classes there), not inline, so it matches the other styles.

## How each criterion is met

1. The Start page shows "<N> words to draw" under the main heading: `frontend/src/pages/StartPage.test.tsx > start page word count > shows the number of seed words under the main heading` (checks the text and that it follows the header block).
2. N matches the number of seed words in the backend: `backend/src/api/words.test.ts > GET /words > returns the seed words so the start page can count them` (the response equals `STARTER_WORDS`). The frontend test uses a mocked list of 3 words and expects "3 words to draw", which confirms the count comes from the returned list.
3. If the backend cannot be reached, the line is hidden and the page still works: `frontend/src/pages/StartPage.test.tsx > start page word count > hides the word count and keeps the start page usable when the backend is unreachable` (fetch rejects; the line is absent and the heading and Create/Join links remain).

## How to verify

- Backend: `cd backend && npm run dev`, then open `http://localhost:3001/words`. Expect `{"words":["rocket",...,"pearl"]}` (13 words).
- Frontend: `cd frontend && VITE_API_URL=http://localhost:3001 npm run dev`, then open `http://localhost:5173`. Expect "13 words to draw" under "Scribble Game".
- Stop the backend and reload the page: the line disappears and the buttons still work.
- Tests: `cd backend && npm test` and `cd frontend && npm test`.

## Tests

- Added `frontend/src/pages/StartPage.test.tsx` (2 tests). The first failed before the change ("fetchWords does not exist") and passed after it.
- Added `backend/src/api/words.test.ts` (1 test). It failed before the route existed (404) and passed after.
- The failure-path test (criterion 3) was written together with the implementation, so I did not record a separate red run for it. It passed on its first run.
- Backend `npm test`: 9 files, 16 tests passed (before: 15).
- Frontend `npm test`: 5 files, 16 tests passed (before: 14). The React Router future-flag warnings were already there before this change.
- Reviewer change (italic): no unit test was added. The rule is styling-only, so there is no behaviour a test can assert. Verified by `npx vite build`, which emits `.start-word-count{...font-style:italic}` into the CSS bundle. A browser check of the italic line is still needed (see Open questions).
- Re-run after the italic change: backend `npx vitest run` 9 files / 16 tests passed; frontend `npx vitest run` 5 files / 16 tests passed; backend `npx tsc -p tsconfig.json --noEmit` passed; frontend `npx tsc -b && npx vite build` passed.
- Backend `npx tsc -p tsconfig.json --noEmit`: passed.
- Frontend `npx tsc -b`: passed. `npx vite build`: passed.
- No lint script or config exists in either package. `git diff --check`: passed.
- No pre-existing failing tests were found.

## Docs updated

- `README.md`: added `GET /words` to the list of backend endpoints.

## Open questions

- The reviewer asked for an E2E check of the italic line. No browser tool was available in this run, so the italic style is verified by the build output and not in a browser. Someone should load `http://localhost:5173` and confirm the line is italic.
