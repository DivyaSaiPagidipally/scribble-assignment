## Summary
Split RoomCodeBadge copy logic into useCopyCode hook

## What changed
- Moved the copy state, request and timer refs, reset effect and `handleCopy` out of `frontend/src/components/RoomCodeBadge.tsx` into a new `frontend/src/components/useCopyCode.ts` hook.
- `RoomCodeBadge` now calls `useCopyCode(code)` and renders from two lookup maps (`BUTTON_LABELS`, `HINTS`) keyed by copy state, replacing the label and hint ternaries.
- The timer guard `if (timer.current !== null) clearTimeout(timer.current)` became `clearTimeout(timer.current ?? undefined)` in both the effect cleanup and the copy handler.
- Added `frontend/src/components/RoomCodeBadge.characterisation.test.tsx` (15 tests) to pin the behaviour before the change.

## Decisions
- The hook returns `{ copyState, copy }`. `copy` is the former `handleCopy` with the same body, so stale-request and unmount guards are unchanged.
- `clearTimeout(undefined)` is accepted: `lib.dom` declares `clearTimeout(id: number | undefined)`, and `tsc -b` passes.
- Lookup maps replace the ternaries. Both maps are typed `Record<CopyState, string>`, so a missing state is a compile error. The error state's button label stays `Copy`, as before.
- The characterisation tests go in a new file, so `RoomCodeBadge.test.tsx` and the other existing tests are not edited.
- The hook lives beside the component in `components/` because that is where the component and its tests already sit. The ticket did not name a location.

## How each criterion is met
1. Characterisation tests written and passing before any change: `RoomCodeBadge.characterisation.test.tsx` (15 tests, run on the unchanged component: 15 passed).
2. Existing tests untouched and passing: `RoomCodeBadge.test.tsx` (4) and the pages/services tests all pass, with no edits (git shows them unmodified).
3. Public surface unchanged: `RoomCodeBadge({ code })` is still the only export with the same props. Markup is unchanged (class names, `role="status"` hint, `Copy`/`Copied` labels, hint strings). Covered by `RoomCodeBadge > keeps the code readable next to a focusable, named native button` and the characterisation test `renders the label, code, idle button and share hint`.
4. Refactor only: the 15 characterisation tests pass unchanged after the refactor. Covered by `shows Copied and keeps the share hint after a successful copy`, `ignores a superseded failure when a newer copy succeeds`, `does not show Copied when the component unmounts during a copy`, and `returns to Copy and the share hint when the room code changes after a copy`.
5. No dependencies, config, env vars or migrations: `package.json`, lockfile, vite/vitest/tsconfig and backend are unchanged in git.
6. Only the component and extracted files changed: `git status` shows `RoomCodeBadge.tsx` (modified), `useCopyCode.ts` (new hook) and `RoomCodeBadge.characterisation.test.tsx` (new test).
7. Complexity (see Tests section for method): `RoomCodeBadge.tsx` total 12 before, 1 after. The new `useCopyCode.ts` scores 8, which is equal to the aim of 8 and not below it. This is recorded as-is; the ticket measures `RoomCodeBadge.tsx`.
8. Test stage and regression suite pass: frontend 29/29, backend 15/15, frontend `tsc -b` exit 0.

## How to verify
From `frontend`: `npx vitest run` (expect 5 files, 29 tests) and `npx tsc -b` (expect exit 0). From `backend`: `npm test` (expect 15 tests). To reproduce the complexity counts, run a TypeScript AST counter over the file: 1 per function, plus 1 for each `if`, `?:`, `catch`, loop, `case`, `&&` and `||`; `??` is not counted. It gives 12 for the old `RoomCodeBadge.tsx` and 1 for the new one.

## Tests
- Added `RoomCodeBadge.characterisation.test.tsx` with 15 tests. They cover the label, hint and button class; the two-second reset and restart on re-click; the clipboard failure hint and its clearing; stale success and failure ignored across overlapping requests; no state set after unmount during a pending copy; timer cleared on unmount; and reset and failure-clearing on code change.
- Before the change (characterisation written against the old component): `npx vitest run` in frontend, 5 files, 29 passed (14 existing + 15 new).
- After the change: `npx vitest run` in frontend, 5 files, 29 passed. `npx vitest run src/components`: 19 passed.
- `npx tsc -b` in frontend: exit 0, before and after.
- Backend `npm test`: 15 passed, unchanged.
- No lint script exists in either package, so no lint was run.
- Complexity: old `RoomCodeBadge.tsx` total 12 (matches the ticket: RoomCodeBadge 3, handleCopy 5, effect cleanup 2, timer callback 1, effect setup 1); new `RoomCodeBadge.tsx` total 1; new `useCopyCode.ts` total 8.
- Not run: browser or visual checks. jsdom does not do layout, and the markup is unchanged.

## Docs updated
- None. The README, AGENTS.md, CONTRIBUTING.md and existing change notes do not mention `RoomCodeBadge` internals, and there is no API change.

## Open questions
- Hotspot churn: this refactor adds churn to `RoomCodeBadge.tsx`, so the file may stay high on the hotspot list until the older commits leave the three-month window.
- The new `useCopyCode.ts` scores 8 on the same counter. If the analysis should keep every file below 8, the hook's effect-setup and timer-callback functions could be trimmed further, but that is outside this ticket's stated target.
