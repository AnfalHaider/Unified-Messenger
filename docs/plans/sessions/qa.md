# UM · QA — session log

Newest entry on top. Each entry: what, shas, what is needed from the owner, any owner's-PC line written out in
full. Committed on `dev` after every entry; chat is a copy. The last entry before a hand-over is the hand-over
(state, hashes, open items, what a successor would get wrong untold). This file has one writer: this session.

## 2026-12-21 (R20 gate) — two green gate runs on dev 5976d65

- Run 1 and run 2, each `npm run typecheck && npm test && npm run smoke`: typecheck clean, node 555/555, smoke `2 skipped, 43 passed (12.7m)`, exit 0, 767 s each. Own worktree detached at 5976d65; machine held. No failing test, no :142 pattern. Details in r20-qa-results Group 5.
- **Next:** Phase 3 gate runs wait on Q24 and Design's sign-off; R17 live-tier harness waits on Chief's word. Cleanup of worktrees um-qa-p1/um-qa-r4 when Chief releases the machine.

## 2026-12-21 (R20 sign-off) — b746ba3: typecheck 0, node 555/555, full run 43 passed + 2 skipped; QA signs Phase 1

- **Tip:** `um-phase1-honesty` b746ba3 (QA-R20-14, -15 as ruling 22, -16/D10, the nits, four pictures placed). QA's `um-qa-accept2` = b746ba3 + 7b9985a (the four UNKNOWN tests: sign-in recovery one alert, Notifications wording, reader-stopped alerts 0 before and 1 after the clock, the median-reply tile's three notes).
- **Both red tests green:** the failed-load test and the gap accessibility test (with the coverage panel, ruling 22). The four-states help picture now has all four cells ("Page did not load, 3 min" included).
- **Open:** NOTE QA-R20-8, NOTE QA-R20-17. Nothing blocks. **Next:** the two gate runs on `dev` after Chief of Staff merges, announced, machine held; Phase 3 gate runs wait on Q24 and Design.

## 2026-12-21 (R4 rerun) — 24e9222: every R4 finding in scope closed; typecheck 0, node 438/438

- **Tip:** `um-phase3-sync` 24e9222. QA's `um-qa-r4b` = 24e9222 + 2fe0706 (A17: a batch of 30 read 3 times then nothing; A15b: only a 429 is worded as a refusal; a full-read cap of its own) + 922e31f (the R4 smoke reads recovery from the service's record). Tests only. Look-back broken on purpose: A11b and A17 red (30 reads every round), restored.
- **Figures:** batch day 17,086 → 5,521; spread day 4,429 (bound 4,797); quiet day 29 lines (limit 32); a batch of 30 read [30,30,30,1,1,1]; suspended workspace 0 requests in an hour; Retry-After 900 s honoured. Chief of Staff's restated asserts (24e9222) accepted with one tightening: the full reads are capped on their own (5 per PC per day).
- **My own failure:** the R4 smoke counted `marks-synced` lines to see recovery; a quiet round rightly logs none now. Fixed.
- **Not run:** rules:test (nothing under cloud/ changed), C3/C4/C8 (no screen), live tier, the two gate runs. Results: `docs/plans/r4-qa-results-2026-12-21.md`, "Rerun on the fix tip".

## 2026-12-21 (R20 rerun, group 3) — ab00772: typecheck 0, node 552/552, one BLOCKS (a failed load is never said), one FIX (dimmed rows fail AA)

- **Tip and branch:** `um-phase1-honesty` at ab00772. QA's `um-qa-accept2` = ab00772 + 5a3537d (break tests re-pinned to Design's rulings 7 and the neutral phase) + 4d21789 (four help-picture seeds, failed-load test) + 166025e (B8/B22, B23 gap, Relay-seed fix). Tests only.
- **Runs:** full Playwright on ab00772 + 5a3537d: 37 passed, 1 skipped, 1 failed (my own literal "Sat." on a Monday, fixed). Full on 166025e: 39 passed, 2 skipped, 2 failed (both mine, red on purpose). Machine not held: durations, not timings. Announced both.
- **Found:** QA-R20-14 BLOCKS (a page whose load fails reads "The page has loaded": Electron's getURL() after a failed load is the attempted address, so the `chrome-error:` guard never trips; "Page did not load" cannot be reached in the real app; unit tests set the flag by hand). QA-R20-15 (B23: the as-of rows and the digest's owed list are 2.6 to 3.6 to 1, AA needs 4.5). QA-R20-16 (digest says "the app did not run" of a day watched 25 min). Last "has" in the digest (`work.tsx:590`).
- **My own bug, fixed:** `tests/fixtures/direct/inbox/seeded.html` keyed the unread flag without `$r:`, so since 2079245 every seeded Instagram thread read as already opened. Nothing else changed in the suite.
- **Passed on screen:** QA-R20-3, -4 (ruled), -5, -7 (seven widths, window buttons reachable at every one, both themes), -9, -10, -11, -13; B8, B15, B19 (12 cells), B22 for B8.
- **UNKNOWN:** the sign-in-recovery alert, the 5-minute span on screen, Settings > Notifications wording, QA-R20-12 on screen.
- **Owed:** the two gate runs (after Design's sign-off and a tip that clears QA-R20-14 and -15), the R17 live tier, acceptance lists for R9, R12, R13, the :142 relaunch race. Phase 3 follow-ups wait on a fix tip.
- **Worktrees:** `.claude/worktrees/um-qa-p1` (branches um-qa-smoke-seeds, um-qa-accept, um-qa-accept2) and `um-qa-r4` stay until the next tip; remove each `node_modules` junction with `cmd /c rmdir` first.

## 2026-12-21 (R4, Phase 3a + 3b) — 2695d3c: typecheck 0, node 413/413, rules:test 41/41, one BLOCKS (read budget), three FIX

- **Ran:** A (QA's own fake Firestore with a simulated clock), B (`rules:test`, Java 21.0.12, broken on purpose six times: SY10 rule, SY10 client guard, SY11, member scope, mark shape, `writtenAt`), C (one Playwright test, the real app against a fake that answers 429). 3d15ba9 first, then 2695d3c: same figures. Details and findings QA-R4-1 to -9: `docs/plans/r4-qa-results-2026-12-21.md`.
- **Open:** QA-R4-1 BLOCKS (the 2-minute overlap re-reads the newest cluster of marks every round: 17,086 billed reads on a day with three tidy-ups of 30; the plan's 4,000). QA-R4-2 (4,561 even with no re-reads: the floor of the cadence and the 6-hourly full reads; plan's figure to restate or the cadence to relax), QA-R4-3 (764 log lines on a quiet day), QA-R4-4 (a 429 on the membership check reads "could not be reached"). Notes: B2 client guard untested by Builder (QA's test closes it), press during a pause sends a refused read, Retry-After ignored, suspended workspace polls (300 reads/h), old copies' marks arrive up to 6 h late.
- **Branch `um-qa-r4` (7bad28f on 2695d3c, tests only):** `tests/fake-firestore.ts`, `tests/r4-sync-test.ts` (6 red on purpose until the findings are fixed or agreed), one smoke test (passes). Throwaway worktree `.claude/worktrees/um-qa-r4` stays for the re-run; remove its `node_modules` junction with `cmd /c rmdir` first.
- **Not run:** the two gate smokes; C3/C4/C8 (no screen); D (designed only, nothing deployed). Test launches checked: closed port or local fake, invented cloud config, emulator on 127.0.0.1.

## 2026-12-20 (R20 group 2, full A–E) — 07f79a3: 544/544, one BLOCKS still open, seed branch done

- **Seeds:** `um-qa-smoke-seeds` at 2079245 (tests only). Every smoke seed that needs figures to count reads an invented store (WhatsApp stub, Instagram Relay stub) on this run through `openReading()`. Full run on it with one local, uncommitted patch for QA-R20-9: 37 passed, 1 skipped. Builder told to merge; the four tests that need QA-R20-9 (handled/snoozed, alert, both docked) stay red until its fix. Expectations moved on purpose are listed in the results file.
- **A–E on 07f79a3 + seeds** (`docs/plans/r20-qa-results-2026-12-20.md`, "Group 2"): typecheck 0, node 544/544. Screens walked at both widths and themes on invented data. Open: QA-R20-3 BLOCKS (lane says "nobody waiting" on an unread account), -4, -5, -9, -11 (help/line.md lacks the cut sentence), -6 grammar. New NOTEs: -10 (strip says "Reading now", Accounts says "Reader not working"), -12 (tile says "in opening hours" about pre-6.4 replies), -13 (digest "PM"). QA-R20-7 (1100 title bar) now passes.
- **Not done, owed:** the arrow with equal coverage on screen, B8 with a Relay seed on screen, B19 chart labels, B22 restart marks, B23 a gap seed for the a11y test. The two gate runs wait for Design's sign-off and Chief of Staff's diff read; the tip moves again after Design's S1 to S5, H1 to H5, D1, D3, D4, S6.
- **Hand-over:** worktree `.claude/worktrees/um-qa-p1` (branches `um-qa-smoke-seeds` and `um-qa-accept`) stays until the next tip; remove the `node_modules` junction with `cmd /c rmdir` first, never `Remove-Item -Recurse`.

## 2026-12-08 (later) — R1 checks A–F run on 1578cd8; two green smoke runs; not clear on one tile

- Chief of Staff's "Builder held, tip 1578cd8" arrived; worktree clean at 1578cd8 at the start, middle and end,
  carrying 77ce76b, e1a2224, f02db50, 814455e. Announced both smoke runs' start and end.
- A: typecheck exit 0; `npm test` 410 pass, 0 fail. B/C/D/E: walked on invented data in light and dark at 1440
  and 1100 (script in the scratchpad, not the repo); help blocks matched Design's wording verbatim; axe 0
  violations on the six capped boards × four cells (the suite's own a11y test does not seed a capped account).
- Smoke run 1: `1 skipped`, `36 passed (3.6m)`, exit 0. Run 2: `1 skipped`, `36 passed (3.7m)`, exit 0. :2095 and
  :142 passed in both. Machine not held: durations, not timings. `dist-ui` was written in Builder's worktree.
- Findings in `docs/plans/r1-qa-results-2026-12-08.md`: QA-R1-1 FIX BEFORE MERGE (1100 "Chats read" tile),
  QA-R1-2 FIX BEFORE MERGE (`roadmap.md:376`), four NOTEs. Six 1100 pictures for Design are in the scratchpad
  (paths in the results file), not in the repo.
- F5 (my smoke test for the slice) is written in the scratchpad and not run as a spec; waiting on Chief of Staff
  to say where it lands (on `dev` after the merge is my suggestion). C1 (the live `limit`/`held` log line) is not
  reachable in a smoke run and stays UNKNOWN until Researcher reads the installed copy's `app.log`.

## 2026-12-20 (R20 group 1, screens) — b5e308c: seeds green, one BLOCKS, smoke seeds need a rewrite

- Own throwaway worktree `.claude/worktrees/um-qa-p1` at b5e308c (removed after); Builder's worktree and the shared
  branch untouched. Announced the smoke look's start; it ran about 8 minutes, machine not held. Results:
  `docs/plans/r20-qa-results-2026-12-20.md`.
- typecheck 0; `npm test` 507/507; the three §10 seeds green (were red on dev); RD6 boundaries 12/8, 12/4, 9/9, 10/5 as
  ruled; four independent mutations each turned a test red.
- QA-R20-3 BLOCKS (a lane says "nobody waiting" about accounts not read this run, `ui/charts.tsx:91`; Design's board 9
  has no chart there). QA-R20-4/5 FIX BEFORE MERGE (undrawn words; tile counts the 60 drawn rows). QA-R20-6/7/8 notes.
- Smoke on b5e308c: 17 passed, 1 skipped, 20 failed: seeds that rely on a saved snapshot counting as current. Mine to
  rewrite before "screens ready"; recommended: point them at the stub store (a read on this run).
- What a successor would get wrong untold: the smoke failures are the drawn behaviour (as-of until the first read),
  not a regression; the loaded-but-unread wording is a ruling after the build, not a FAIL.

## 2026-12-20 (later) — Design's rulings folded into the Phase 1 checks

- Design 002e39f: not-ready asks at every read (never "every 15 seconds"); direction unknown is not ready only at half or more with at least ten handed over, otherwise Reader working plus "N of M chats are not counted yet", no clock below the line. Added section 10.10 (P1-RD6-15 to -18: the boundaries 5 of 10, 4 of 10, 9 of 9, 357 and 356 of 714, both numbers in the words, no clock below the line); P1-RD6-8/-13 single-chat expectation superseded. The stub-store fixture takes ?n and ?u (defaults unchanged, so the red run stands, checked in node:vm). First figures added to the R20 list: A15, A16, B25 to B28. Nothing run.

## 2026-12-20 — R4 acceptance list (the marks sync rebuild, SY10, SY11), before the code

- Wrote `docs/plans/r4-acceptance.md` after Q19 (owner, "Yes, go", HIGH): A 17 node checks, B 9 `rules:test` checks (each the allowed write plus the one thing that must fail, broken on purpose), C 8 smoke checks, D 5 live checks (designed only), E docs, F gate. Names are placeholders until Researcher's build notes land.
- Found while reading: (1) the smoke fake only answers sign-in, so no smoke test has a Firestore at all; QA writes a fake Firestore, not just a 429 switch. (2) The emulator enforces no indexes (the repo's own indexes file says it already cost a live failure), so a limited member's `accountId IN` plus `at >` query needs a static index check (A14) and a live acceptance check (D2). (3) A client-time cursor loses marks from a PC with a slow clock (A4). (4) The screen line "last sync succeeded" is in no approved drawing; it must be drawn first (C3 waits). (5) A live press of Handled on the owner's PC writes a real customer key to Firestore, so the live tier only observes the owner's own presses, never presses one.
- Not run, nothing built. Back to R20: standing by for "screens ready".

## 2026-12-09 (R20 group 1, node tier) — adadf32: pass, two notes

- Read-only on um-phase1-honesty @ adadf32 (RD6 4fdb3a9 + LC3/LC4 rules adadf32): typecheck 0, node 465/465. All node-tier §10 checks PASS; smoke seeds and screen checks not run (words not built). Own sweep of core/page-health.ts: 18,132 reloads, 20,294 declarations, 0 violations (5 first-pass hits were my harness). Findings QA-R20-1 (a good load ends a load episode before a read; Design says first good read) and QA-R20-2 (saved-list fallback null-direction has no node test), both NOTE. Results in docs/plans/r20-qa-results-2026-12-09.md; C8 added to the acceptance list.

## 2026-12-09 (R20 acceptance list) — the rest of Phase 1, before the code

- Wrote `docs/plans/r20-acceptance.md` from the approved README: 14 node checks (A), 24 screen checks over boards 1 to 15 (B), 7 on non-screen surfaces (C), help (D), docs (E), gate (F), plus the order in which groups are run. Words are Design's, final. LC3, LC4 and RD6 stay in test-design §10 and are not repeated.
- Limits stated in the file: no clock hook in the app, so every date word is computed from the seed's own timestamps and today's own day state is not asserted; the seeding field names for watched minutes, per-account read time and verdict age are Builder's and the helper is finished when a group is reported ready. Today red where known: freshness threshold is 30 min (core/freshness.ts:5), README says 10 (A6).
- Brought forward from Phase 4: the a11y test seeds no gap (B23). Not run, nothing built. Standing by for "a group is ready".

## 2026-12-09 (Phase 1, red runs) — all three seeds red on unchanged dev

- Ran the LC4, LC3 and RD6 seeds once on dev 2726b68 (3 Playwright-Electron launches, invented data, machine not held). 3 failed, each on its intended assertion (f70f4bb, section 10.8). LC4: 1 `page-load-failed`, reading record `awake, not-ready x3`, 0 alerts; the error page takes the injection without an exception and reads as not ready. LC3: `forcefullyCrashRenderer` reports reason `crashed`; page still dead 30 s later; no read after it. RD6: with the real bridge fed a stub store, heading "Nobody is waiting" inside the cold window, "1 customer is waiting" once the store fills.
- RD6 seed changed from "fixture poses as the bridge" to "fixture gives the real bridge a stub window.require", because the bug is in the bridge script. Builder says the same stub works in node:vm, so P1-RD6-7 is a node test.
- Design (21a86a4) and Builder (751971a) answers folded into 10.9; 5 new checks. One disagreement for the board: integrity-failure (Builder: no reload, failure at once; Design: all reload except clean-exit).
- Not seeded yet: P1-RD6-10 and the samples half of RD6.

## 2026-12-09 (Phase 1) — acceptance checks for LC3, LC4 and RD6, before the code

- `docs/plans/test-design-2026-12-08.md` §10 (04a72c3), asked for by Chief of Staff: what the code does today
  with `file:line`; the numbers needed from Design and Builder (N, backoff, which crash reasons reload, a
  `UM_PAGE_FAIL_MS` knob, `lastMessageFromMe: boolean | null`); LC4 (10 tier-1 checks, 4 smoke), LC3 (5 + 3),
  RD6 (7 + 5, plus one live count probe). Seeds, all on invented data: a refused loopback port that a test-owned
  server later answers (page fails to load, then comes back); `webContents.getAllWebContents()
  .forcefullyCrashRenderer()` from `app.evaluate` (page crashes); a fixture page posing as the store bridge that
  answers "direction unknown" and then known (the 60–120 s launch window in about 5 s).
- Every seed runs once on the unchanged app first and the result is recorded; red is the finding. Nothing built or
  run. UNKNOWN until run: what the Chromium error page does with the injection today, and which
  `render-process-gone` reason `forcefullyCrashRenderer` reports.
- Open for Design/Builder (§10.7): N and backoff, the words, the reload reasons, the knob, whether the bridge runs
  in `node:vm` with a small stub, what "not read yet" looks like in the figures.

## 2026-12-09 (later) — F5 landed; R18's two green runs on dev

- R1 merged as acc4d3f. F5 landed as fecbb25 (`v6/tests/smoke.spec.ts` +95, its own `v6:` commit, no trailers):
  seeds F-11 1,000 of 1,412 and DHA-2 read to the end; walks the board texts, a restart, app.log without names,
  and an old snapshot saying nothing. Alone: `1 passed (44.1s)`; went red with a wrong seeded figure, then restored.
  Two repairs on the way (old tile wording; Settings has its own "Quit" button, so leave it before quitting).
- R18 runs on dev: run A `1 skipped, 37 passed (13.1m)`, run B `1 skipped, 37 passed (9.4m)`, both exit 0, no
  "failed" line; typecheck 0; node 413/413. Machine busy with other sessions and not held: loads, not timings.
  Tip fecbb25 at the start, b25df00 at the end (docs commits only, `git diff fecbb25..HEAD -- v6` empty).
- Results and what the evidence does not say (assistant facts: node tests only; the live `limit`/`held` log line
  unseen) are in `docs/plans/r1-qa-results-2026-12-08.md`, section "R18's two green runs" (704af98).
- Not mine and left alone in the shared checkout: `docs/plans/pending-register.md`, `docs/design/v6-phase1-honesty/`.
- Next: nothing owed on R1 or R18 from QA. R17's live tier is designed only; no harness built.

## 2026-12-09 — R1 re-check on 06ab317: clear for merge on QA's list

- Builder held at 06ab317 (clean before, between and after the runs). typecheck 0; node 413/413. Smoke run 1:
  `1 skipped, 36 passed (3.4m)`; run 2: `1 skipped, 36 passed (3.1m)`; both exit 0, no "failed" line. The first
  attempt, cut off by a shutdown (`13 passed, 21 did not run`), was not counted. Machine not held.
- Re-walked the capped and fallback boards (25 of 25) and measured the "Chats read" tile at 1440 and 1100, light
  and dark: B8, B10, B18, E2 closed (`docs/plans/r1-qa-results-2026-12-08.md`, section "Re-check on 06ab317", 1c4475a).
  Two notes (QA-R1-7 roadmap prose, QA-R1-8 chart label overlap in a help picture). The assistant's facts, new in
  this tip, are checked by node tests only, not by asking the model.
- Next: F5 lands on `dev` after the merge, runs once alone, then R18's two green runs include it. Scratchpad
  scripts (`r1-walk*.mjs`, `axe-tail.mjs`, `tile-tail.mjs`, `f5-test.ts.txt`) are not in the repository.

## 2026-12-08 (after the results) — decisions and what is next

- Chief of Staff accepted the R1 results (2259852). F5 lands on `dev` right after the merge, runs once alone, and
  R18's two green runs include it. Builder's post-hold commit changes code, so its final tip gets two fresh runs
  on Chief of Staff's "Builder held, tip <hash>"; QA then re-checks B8 and E2 on it, no full re-walk unless
  something else changed. The axe gap in the suite's a11y test is written into the results file for Phase 4.
- R17 answers (Hotfix owns the owner's-PC lines; Chief of Staff reads the scrubber and registry first; port 9222
  on loopback accepted for a short window) are in the test design's §9 (2265208). Nothing in the live tier built.
- Waiting for "Builder held, tip <hash>". The walk, axe and Design-pictures scripts are in the scratchpad
  (`r1-walk*.mjs`, `axe-tail.mjs`) and F5 in `f5-test.ts.txt`; none is in the repository.

## 2026-12-08 — R1 checklist lines fixed; R17 test design written (designed, not run)

- d14828e: `docs/plans/r1-acceptance.md` cites Design's wording from the repository (e08ee87) and D5 expects the
  help-pictures seed's 16 and 32, not the drawing's 214 (Chief of Staff's two lines).
- `docs/plans/test-design-2026-12-08.md` (R17, owner: "design tests accordingly"; Q18 guardrails): three tiers,
  what each proves and cannot, coverage table for R1/R4/R8/R9/R11/R12/R13, the live tier's mechanics (loopback
  `connectOverCDP`, a reviewed probe registry, a scrubber that fails the run on any free string, hostname-only
  page classes, pairing by logged counts and UNKNOWN on a tie, stop conditions, rehearsal on invented data with
  refused cases first), pre-registered expectations, the owner's-PC request shape. Nothing built, nothing run on
  the owner's installation, no live probe written yet.
- Builder reports the R1 branch final at 1578cd8, clean, held. I wait for Chief of Staff's "Builder held, tip
  <hash>" before A–F and the two smoke runs in its worktree; told Chief of Staff what Builder said.
- Open for Chief of Staff: who runs the owner's-PC start/stop lines; a second reader for the scrubber before any
  live run; step 0 (loopback reachable from the agent shell?) is UNKNOWN until run.

## 2026-11-29 (later) — Q2 landed: the :2095 poll keeps polling

- e1a2224: `tests/smoke.spec.ts:2120` reads `.accounts ?? []`, so a staff PC config without the key yet keeps
  `expect.poll` polling instead of throwing. Test-only, one line and its comment. Owner: "Yes, fix it", typed
  in the Chief of Staff chat 2026-11-29 (Q2). typecheck exit 0; node --test 391 pass, 0 fail.
- The two confirming smoke runs are folded into the R1 runs on Builder's branch (QA's call: Builder mid-build,
  machine not quiet enough for an answer of its own). Condition: the branch carries e1a2224 before those runs
  (Builder merges dev); otherwise two runs on dev afterwards.
- Chief of Staff's ruling on where the R1 runs execute recorded at 4532fc2 (Builder's worktree, Builder held).
- Help-pictures seed, two `v6:` commits on dev at Builder's and Chief of Staff's ask: f02db50 — 'main-wa'
  snapshot gains `capped: { limit: 1000, held: 1412 }`, settings gain `readLimits.whatsappChats = 1000`;
  814455e — events.json for 'main-wa': 16 reads `capped: null` (998 chats, 7 waiting) then 32 reads capped
  (1,000, 8 waiting), ReadEvent shape, same `capped` object. Counts are 16/32, not the drawing's 104/214:
  KEEP_EVENTS is 60 and the shoot's own passes push more, so a bigger seed would be cut and the uncapped run
  lost. Design must hear this before it signs the lost-login picture (told Chief of Staff). typecheck 0 on both.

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
