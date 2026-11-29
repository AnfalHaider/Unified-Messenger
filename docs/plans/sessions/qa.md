# UM · QA — session log

Newest entry on top. Each entry: what, shas, what is needed from the owner, any owner's-PC line written out in
full. Committed on `dev` after every entry; chat is a copy. The last entry before a hand-over is the hand-over
(state, hashes, open items, what a successor would get wrong untold). This file has one writer: this session.

## 2026-11-29 (later) — Q2 landed: the :2095 poll keeps polling

- e1a2224: `tests/smoke.spec.ts:2120` reads `.accounts ?? []`, so a staff PC config without the key yet keeps
  `expect.poll` polling instead of throwing. Test-only, one line and its comment. Owner: "Yes, fix it", typed
  in the Chief of Staff chat 2026-11-29 (Q2). typecheck exit 0; node --test 391 pass, 0 fail.
- The two confirming smoke runs are folded into the R1 runs on Builder's branch (QA's call: Builder mid-build,
  machine not quiet enough for an answer of its own). Condition: the branch carries e1a2224 before those runs
  (Builder merges dev); otherwise two runs on dev afterwards.
- Chief of Staff's ruling on where the R1 runs execute recorded at 4532fc2 (Builder's worktree, Builder held).
- Builder asked for `capped: { limit: 1000, held: 1412 }` on the 'main-wa' entry of the help-screenshots seed
  in smoke.spec.ts (its snapshot shape, commit 2 on its branch), so `npm run help:shots` shows the mark. Mine
  to do; after its commit 3 lands.

## 2026-11-29 — Re-briefed under the playbook; R1 acceptance checks written before the code

- Start ritual run: AGENTS.md roster on dev (a71b3c3), the board (Q1 answered "Yes, build it", 2026-11-29),
  this log, the two lessons R2 names. Rules restated to Chief of Staff in one paragraph; no second
  confirmation was needed.
- d462f72: `docs/plans/r1-acceptance.md` — sections A–F, PASS/FAIL per check, from the signed drawing at
  `um-builder-read-cap` @ 301dd06 and Design's help lines (shared note). The node tests Builder wrote first
  (aa54dd2: `core/read-cap.test.ts`, `snapshot.test.ts`, `events.test.ts`, `channels/reader.test.ts`) are
  section A; everything a node test cannot see (six boards × 1440/1100 × light/dark, title-bar filter,
  fallback wording, old snapshot, restart, colour, WCAG, app.log and support report counts only, five help
  pages, CHANGELOG/roadmap/README) is B–E; the gate on Builder's branch is F.
- Open for Chief of Staff before the runs: where the two smoke runs execute (shared checkout switched to the
  branch after QA confirms no run in flight, or inside Builder's worktree with Builder idle).
- No smoke run today. Q2 (:2095 fix) untouched, still unanswered. Nothing needed from the owner.

## 2026-11-08 — Inherited from Testing; 6(b) landed; two red gate runs

- Hold: `v6/tests/smoke.spec.ts`, `v6/playwright.config.ts`, `v6/scripts/smoke-quit-probe.mjs` (from the
  outgoing Testing session, owner-confirmed stand-down in its chat).
- 77ce76b: `UM_SMOKE_KEEP_ON_FAIL=1` keeps a failing :142 run's folder (owner: "Yes, approve it", in the
  Chief of Staff chat). typecheck exit 0, node --test 391/391.
- Gate runs on 77ce76b, machine not held, not timings: run 1 34 passed 2 failed (:549, :2095) 1 skipped;
  run 2 34/2/1 (:618, :2095). :142 passed both. Verdict: DOES NOT CLEAR. :2095 is the test's own race (Q2).
- f95b27a: roadmap header, AGENTS.md line, gh line, §6 bullet for :142.
