## Summary
Split React bindings out of roomStore.ts

## What changed
- `frontend/src/state/roomStoreContext.tsx` (new): `RoomStoreProvider`, `useRoomStore` and `useRoomState`, moved unchanged from `roomStore.ts`. It imports the `RoomStore` class.
- `frontend/src/state/roomStore.ts`: the `RoomStore` class is now exported. The three hooks and the provider are re-exported from `./roomStoreContext`, so existing imports keep working. `RoomState` and the class body are otherwise unchanged.
- `frontend/src/state/roomStore.characterisation.test.tsx` (new): 12 characterisation tests for the store's current behaviour, written before the change.

## Decisions
- Only the React bindings were moved. Inlining `setRoomSession` and `setRoomSnapshot` (step 3 of the ticket) was not done. `frontend/src/pages/LobbyPage.test.tsx` calls `store.setRoomSession(...)` directly. Criteria 2 and 3 forbid changing that test or the public methods, so both setters stay. This is why complexity is 16, not below 15 (see criterion 7).
- `withLoading` and the setState calls are untouched, so loading and error states behave the same.
- `RoomStore` is exported so the context file can construct it. This is the only addition to the public surface.
- The two files import each other: `roomStore.ts` re-exports from `roomStoreContext.tsx`, and that file imports `RoomStore`. Neither uses the other at module load, so this is safe under ESM.
- The characterisation tests go through the public provider and hooks, because the class was not exported before. The helper runs each store call inside `act` and returns its outcome, so rejected requests are asserted rather than escaping `act`.

## How each criterion is met
1. Characterisation tests written and passing before the change: `roomStore.characterisation.test.tsx`, 12 tests, run against the unchanged store: 12 passed.
2. Existing tests unchanged and passing: `git diff --stat -- '*.test.*'` is empty. Full suite 51/51 passed (39 existing plus 12 new).
3. Public surface unchanged: a temporary check compared runtime exports of HEAD and the new `roomStore.ts`. The three hooks and provider match, with the same arity. The only difference is the added `RoomStore` export.
4. Refactor only: `roomStore.characterisation.test.tsx` (12) and the existing suite pass on the split code. The `setState` calls are byte-identical to HEAD.
5. No new dependencies, config, env vars or migrations: `git diff HEAD` is empty for `frontend/package.json`, `package-lock.json`, `vitest.config.ts`, `tsconfig.json`, `vite.config.ts`, `.gitignore` and `backend`.
6. Only the store and its extracted file changed: `git status --untracked-files=all` shows `roomStore.ts` (M), `roomStoreContext.tsx` and the characterisation test (new), all in `frontend/src/state`.
7. Complexity, counted with the SC-8/SC-9 method (1 per function, +1 per if, ?:, catch, loop, case, &&, ||; ?? not counted):
   - Before (`4f92e1a3527b`): `roomStore.ts` 22 (17 functions, 5 decision points).
   - After: `roomStore.ts` 16 (13 functions, 3 decision points). `roomStoreContext.tsx` 6.
   - Lower than 22: met. Aim below 15: not met, 16. Reaching it needs inlining `setRoomSession`/`setRoomSnapshot`, which the existing `LobbyPage.test.tsx` forbids. Tracked as an open question.
8. Test stage and regression suite pass: frontend `npx vitest run` 7 files, 51 passed. Frontend `npx tsc -b` exit 0. Backend `npm test` 8 files, 15 passed.

## How to verify
From `frontend`:
- `npx vitest run` (expect 7 files, 51 tests)
- `npx vitest run src/state` (expect 12 tests)
- `npx tsc -b` (expect exit 0)

From `backend`: `npm test` (expect 15 tests).

Complexity: count the file's functions and decision points with the SC-8/SC-9 rule. HEAD gives 22, the working tree gives 16.

## Tests
- Added `frontend/src/state/roomStore.characterisation.test.tsx` (12 tests): initial state, createRoom and joinRoom success, loading order, error recording and rethrow, the generic message for non-Error failures, error clearing on a new operation, fetchRoom with and without a room, fetchRoom failure keeping the room, and the missing-provider error.
- Runs:
  - Before the change: 12 new tests passed against the unchanged store. The full suite was 51/51.
  - After the change: `npx vitest run src/state` 12/12; `npx vitest run` 51/51; `npx tsc -b` exit 0; backend `npm test` 15/15.
- Development note: my first draft of the characterisation tests was wrong in three ways (rejections escaping `act`, a shared module-level store, and a render-error assertion). I fixed the harness, not the expectations, and the final assertions describe the store as it is.

## Docs updated
None. The change is internal to `frontend/src/state` and the public import paths are unchanged, so no README, AGENTS.md, CLAUDE.md or API docs needed updating.

## Open questions
- The aim of total complexity below 15 is not met (16). Reaching it needs `setRoomSession` and `setRoomSnapshot` inlined into their callers, which removes two public methods. `LobbyPage.test.tsx` calls `setRoomSession` directly, so that test would have to change. That needs an owner's decision: either accept 16, or allow a change to that test and to the public surface.
- The refactor's own churn will keep this file flagged as high risk until the changes are more than 3 months old, as the ticket notes.
