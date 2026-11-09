# UM · QA — session log

Newest entry on top. Each entry: what, shas, what is needed from the owner, any owner's-PC line written out in
full. Committed on `dev` after every entry; chat is a copy. The last entry before a hand-over is the hand-over
(state, hashes, open items, what a successor would get wrong untold). This file has one writer: this session.

## 2026-11-08 — Inherited from Testing; 6(b) landed; two red gate runs

- Hold: `v6/tests/smoke.spec.ts`, `v6/playwright.config.ts`, `v6/scripts/smoke-quit-probe.mjs` (from the
  outgoing Testing session, owner-confirmed stand-down in its chat).
- 77ce76b: `UM_SMOKE_KEEP_ON_FAIL=1` keeps a failing :142 run's folder (owner: "Yes, approve it", in the
  Chief of Staff chat). typecheck exit 0, node --test 391/391.
- Gate runs on 77ce76b, machine not held, not timings: run 1 34 passed 2 failed (:549, :2095) 1 skipped;
  run 2 34/2/1 (:618, :2095). :142 passed both. Verdict: DOES NOT CLEAR. :2095 is the test's own race (Q2).
- f95b27a: roadmap header, AGENTS.md line, gh line, §6 bullet for :142.
