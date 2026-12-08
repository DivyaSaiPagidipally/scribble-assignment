## Summary
Simplify useCopyCode hook and add its tests

## What changed
- `frontend/src/components/useCopyCode.ts`: the 2000 ms reset delay is now a module constant `COPY_RESET_MS`. The reset is `setTimeout(setCopyState, COPY_RESET_MS, "idle")` with no arrow function. `copy` now runs the `try`/`catch` only to compute an outcome (`copied` or `error`), then does one stale-request check and one state update. The old code had two stale-request checks, one in the `try` and one in the `catch`.
- `frontend/src/components/useCopyCode.test.tsx` (new): 10 characterisation tests for the hook itself.

## Decisions
- The stale-request guard now runs once, after the `await`. Both the success and failure paths pass through the same check and the same `setCopyState`. This removes one branch without changing when state is written.
- The timer is set only for the `copied` outcome. Errors never start a timer, as before.
- `CopyState`, `useCopyCode(code)` and the returned `{ copyState, copy }` are unchanged. `RoomCodeBadge.tsx` is not touched.
- The aim of total complexity below 5 is not met (see criterion 7). Reaching it needs `copy` to have no branches, which means removing the guard or the error path. Both would change behaviour, so the ticket's stated fallback applies.
- Tests live next to the hook in `useCopyCode.test.tsx`, following the `RoomCodeBadge.*.test.tsx` naming in the same folder. No existing test file was edited.

## How each criterion is met
1. Characterisation tests written and passing before any change: `useCopyCode.test.tsx` (10 tests), run against the unchanged hook: 10 passed.
2. Existing tests unchanged and passing: `RoomCodeBadge.test.tsx`, `RoomCodeBadge.characterisation.test.tsx`, `CreateRoomPage.test.tsx`, `LobbyPage.test.tsx`, `api.test.ts`. `git diff` shows no changes to them.
3. Public surface unchanged: `export type CopyState` and `export function useCopyCode(code: string)` returning `{ copyState, copy }`. Covered by `RoomCodeBadge.test.tsx` and `RoomCodeBadge.characterisation.test.tsx`, and by `useCopyCode.test.tsx` through the hook.
4. Refactor only: `useCopyCode > copies the code, shows copied, then resets to idle after 2000 ms`, `ignores the first copy result when a second copy starts before it resolves`, `ignores a stale successful copy when a newer copy is pending`, `resets to idle and ignores a pending copy when the code changes`, `restarts the 2000 ms reset timer on each new successful copy`, and `does not update state after unmount while a copy is pending` all pass.
5. No new dependencies, config, env vars or migrations: `package.json`, the lockfile, `vitest.config.ts`, `tsconfig.json`, `vite.config.ts` and `.gitignore` are unchanged.
6. Only the hook and its new test changed: `git status --untracked-files=all` shows `useCopyCode.ts` (M) and `useCopyCode.test.tsx` (new). No files were extracted.
7. Complexity, counted with the SC-8 method (AST: 1 per function, plus 1 for each `if`, `?:`, `catch`, loop, `case`, `&&` and `||`; `??` not counted):
   - Before (`41f8f62`): total 8. `useCopyCode` 1, `copy` 4, effect 1, cleanup 1, timer arrow 1. 5 functions, 35 lines.
   - After: total 7. `useCopyCode` 1, `copy` 4, effect 1, cleanup 1. 4 functions, 38 lines.
   - Below 8 is met. Below 5 is not: `copy` keeps 3 decision points (the `catch`, the stale check and the `copied` check). The ticket allows raising the target when a design change would be needed.
8. Test stage and regression suite pass: frontend `npx vitest run` 6 files, 39 passed; frontend `npx tsc -b` exit 0; backend `npm test` 8 files, 15 passed.

## How to verify
From `frontend`: `npx vitest run` (expect 6 files, 39 tests) and `npx tsc -b` (expect exit 0). From `backend`: `npm test` (expect 15 tests). To check the hook alone: `npx vitest run src/components/useCopyCode.test.tsx` (10 tests). Complexity is measured with the AST counter described in criterion 7.

## Tests
- Added `useCopyCode.test.tsx` with 10 tests: idle start; copied then idle after exactly 2000 ms; error on rejected write; error when the clipboard API is missing; a stale failure is ignored by a newer copy; a stale success is ignored by a newer copy; code change resets to idle and drops a pending result; code change clears copied; the timer restarts on each new copy; no state update after unmount during a pending copy.
- Before the change: `npx vitest run src/components/useCopyCode.test.tsx` against the original hook: 10 passed.
- After the change: `npx vitest run src/components` 3 files, 29 passed; full frontend suite 6 files, 39 passed.
- `npx tsc -b`: exit 0 before and after.
- Backend `npm test`: 15 passed, unchanged.
- No lint script exists in either package, so no lint was run.
- No tests were failing before this change, and none were skipped.

## Docs updated
- None. The change is internal to the hook, and no README, AGENTS.md or API doc describes it. `docs/changes/SC-9-simplify-usecopycode-ts.md` is this note.

## Open questions
- The aim of total complexity below 5 is not met (current total 7). Getting there means either a design change to the race guard, or accepting a lower bar. The ticket allows either. Which one should it be?
- The analysis counts only the file; the 2000 ms timer is still set inside `copy`, so the count cannot drop further without a design change.
