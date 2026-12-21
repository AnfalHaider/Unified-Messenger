# R4 (Phase 3a + 3b) — QA results, 2026-12-21

By UM · QA. Tip under test: **`um-phase3-sync` 2695d3c** (3d15ba9 first, then the same checks again on 2695d3c; the figures did not change).
Method: a throwaway worktree (`.claude/worktrees/um-qa-r4`, `node_modules` junctioned), Builder's branch untouched. Invented data only.
Nothing reached the real Firebase: every test launch points at a closed port or at a fake in the test's own process, the cloud config is
the invented `tests/fixtures/cloud-config.json` (project `test-project`), and the emulator tier runs on `127.0.0.1:8181`.
Acceptance list: `docs/plans/r4-acceptance.md`. QA's tests (kept on branch `um-qa-r4`, 7bad28f, tests only): `tests/fake-firestore.ts`,
`tests/r4-sync-test.ts`, one test appended to `tests/smoke.spec.ts`.

**Verdict: not ready for the gate runs.** One BLOCKS (the read budget, by a mechanism the build adds), three FIX BEFORE MERGE, five NOTEs.
The safety half (3a) is sound; the 3b mechanics (changed-since, paging, status word, back-off, no loss of a press) work.

## The gate legs (on 2695d3c)

| Leg | Command | Result |
|---|---|---|
| F1 | `npm run typecheck` | exit 0 |
| F2 | `npm test` | Builder's 413 tests: 413 pass. With QA's `tests/r4-sync-test.ts` added: 430 tests, 424 pass, **6 fail — all six are QA's acceptance checks below** (they are the findings, not regressions) |
| F3 | `npm run rules:test` (Java 21.0.12 from `~\.jdks`, `--test-concurrency=1`) | 41 tests, 41 pass, 0 fail |
| F4 | `npm run smoke` ×2 | **NOT RUN** — comes after fixes, Design's sign-off and Chief of Staff's diff read. One R4 smoke test run on its own: passes (below) |

## A. Node (QA's fake Firestore, a simulated clock; `tests/r4-sync-test.ts`)

| ID | Result | Evidence |
|---|---|---|
| A1 merge rules unchanged | PASS | `v6/core/` has no change between 92ad99f and 2695d3c; `core/mark-sync.test.ts` green in the 413 |
| A2 changed-since | PASS in mechanism, **FAIL on cost** (QA-R4-1) | a quiet round asks `writtenAt > cursor − 2 min`; cursor kept in `workspace.json`; a restart starts with one full read (by design) |
| A3 cursor moves only on a whole round | PASS | `cursor before / after a failed push: [1970-01-01T00:00:00Z, 1970-01-01T00:00:00Z]`; the held push goes next round and the read mark arrives |
| A4 clock skew | PASS | a PC 1 h behind presses; the other PC has it in one cycle (the cursor is the server's time) |
| A5 server-side deletion | PASS | after a server delete nobody put it back in 10 rounds nor after the 6-hourly full read; the other PC keeps its copy until that read (the named trade-off) |
| A6 paging | PASS | M=305 → 2 list pages, 305 held; M=1,000 → 4 pages, 1,000 held (the last one included); an endless `nextPageToken` stops at 50 requests and logs `marks-list-capped` |
| A7 status word | PASS | `list 429 RESOURCE_EXHAUSTED`, `marks 429 RESOURCE_EXHAUSTED` (query), `commit 429 RESOURCE_EXHAUSTED`; a gone connection logs `fetch failed`, `failing.kind: unreachable`, no back-off |
| A8 growing back-off | PASS | gaps between refused marks reads, jitter fixed at 0 / 0.5 / 0.9999: `[125,195,385,770,1440,1440,…]`, `[125,240,480,960,1800,…]`, `[145,290,580,1155,2160,…]` s. Never under the 120 s cadence, doubling, capped at 30 min ×(0.8 to 1.2), one read that works resets it (next wait 96 / 120 / 144 s) |
| A8b `Retry-After` honoured | **FAIL → NOTE** (QA-R4-7) | the service sent `Retry-After: 900`; the logged wait was 120 s |
| A9 press during a pause | PASS for the press, NOTE for the extra read (QA-R4-6) | 3 presses in a pause → `query:429, commit:200` ×3; all three on the server, each commit carried `writtenAt` |
| A10 the counted line | **FAIL** (QA-R4-3) | a quiet day on one PC adds 764 lines (714 `marks-synced`, 47 `marks-heartbeat`); the check allows 24 |
| A11 the read budget | **FAIL** (QA-R4-1, QA-R4-2) | below |
| A12 a failed read never blocks the push | PASS | reads 429 for good, writes allowed: all three pressed marks reached the server |
| A13 a failed push loses nothing | PASS | commit 500 ×2 → mark not on the server, `pushedMarks` does not claim it, cursor unmoved; later sent once |
| A14 index declared | PASS | shapes issued: `email EQUAL GROUP`, `accountId IN`, `writtenAt GREATER_THAN ORDER writtenAt`, `accountId IN AND writtenAt GREATER_THAN ORDER writtenAt`; the last is the declared composite `marks:COLLECTION:accountId,writtenAt`; no field override disables the automatic marks indexes. **The emulator and the fake cannot prove the real service accepts it: D2 stays UNKNOWN** |
| A15 the check's own 429 | **FAIL on the sentence**, PASS on the rest (QA-R4-4) | phase stays `member`, `reconnect: false`, `lastContactAt` not moved, one `workspace-backoff` logged; but the state's error reads "The workspace could not be reached. The setup on this PC is used until it can." |
| A16 suspended workspace | **FAIL → NOTE** (QA-R4-8) | 300 requests (300 billed reads) in one simulated hour, one full check a minute |
| A17 two PCs converge | PASS | Builder's `sync.spec.ts` (B) and QA's day: after a day every PC holds exactly the marks of its accounts |

### The budget (A11), counted as the service bills (one read per document, at least one per query or page)

Four PCs (two with all accounts, two with two accounts each), one workspace of 100 marks, a day of 714 rounds each.

| Day | Billed reads | Changed-since rounds | Full reads | Docs per changed round |
|---|---|---|---|---|
| 44 single presses, never two within two minutes (`spread`) | **4,561** (plan: 2,000–4,000) | 3,024 | 1,401 | 1.0 |
| the same plus three tidy-ups of 30 marks written in one go (`batches`) | **17,086** | 15,249 | 1,701 | 5.3 |

Today's baseline, from the audit, is about 209,000 on the owner's PC alone: this is still a large reduction. The findings are about the plan's figure and one mechanism.

## B. `rules:test`

| ID | Result | Evidence |
|---|---|---|
| B1 SY10 limited admin cannot write the setup | PASS | allowed half and refused half both in `rules.spec.ts`; **broken on purpose** (removed `&& myAccounts(wid) == null`): `✖ SY10: an admin who holds only some accounts reads the setup but never writes it`, 40 pass 1 fail; restored |
| B2 the same from the client | PASS (QA's test) — **gap in Builder's tests: QA-R4-5** | with the client guard removed from `pushNow` and `tick`, **all 41 stay green** (the rule hides it). QA's `R4-B2` asserts zero writes to `config/main` from a limited admin after a local edit: green with the guard, **red** (1 write) without it |
| B3 SY11 | PASS | broken on purpose (`this.kept.appliedKey = …` always): `✖ SY11: a pull that applied nothing does not mark an unsent edit as sent`, 40/1; restored |
| B4 member scope on the marks read | PASS | broken on purpose (`&& canSee(...)` removed from `allow read`): `✖ marks: a member carries only the ones for accounts they may see…`; `sync.spec.ts` "a member with some accounts gets only theirs" passes |
| B5, B6 shape unchanged | PASS | extra `customer` / `preview` fields refused; broken on purpose (`'customer'` added to `hasOnly`): same marks test red |
| B7 `writtenAt` only as the server's time | PASS | allowed `serverTimestamp()`, refused `new Date(2020,0,1)` (`rules.spec.ts:310-312`); broken on purpose (`|| true`): `Expected request to fail, but it succeeded` at line 312 |
| B8 SY21 | not taken by Builder | NOTE only |
| B9 break-on-purpose record | DONE | rules weakened four times, one test red each, restored (`git status` clean) |

## C. Smoke (one test, the real app against QA's fake Firestore that answers 429)

`R4: a member whose reads the service refuses…` — **passed** on 3d15ba9 and on 2695d3c. A member admin of an invented workspace with 305 marks signs in at the gate (invented sign-in server); then:

| ID | Result | Evidence |
|---|---|---|
| C5 reads counted in the app's own line | PASS | first `marks-synced`: `mode full, docs 305, pages 2`; the fake returned 305 over 2 listing pages |
| C1 429 end to end | PASS for the log, UNKNOWN for the gaps in the app | `marks-sync-failed` carries `429 RESOURCE_EXHAUSTED`, `workspace-backoff` `{status 429, refusals 1}`. The growth of the gaps is proved in node (A8); the app's real cadence is 2 minutes, so it is not waited for in smoke |
| C2 press during the outage | PASS | the chat leaves the line and stays off it; exactly one write for that mark, `workspaces/w1/marks/test-wa__first@c.us`, fields `[accountId, activity, at, key, kind, writtenAt]` |
| recovery | PASS | "Sync now" while the pause is on makes one attempt; the next `marks-synced` follows; still exactly one write for the mark |
| C6 nothing leaves | PASS | `app.log` holds none of the seeded keys, names or previews |
| C3 the screen says when the last sync succeeded | **N/A** — no screen on this tip (Design's drawing awaits the owner's approval) |
| C4 status word on screen | N/A for the marks (no screen); the check's 429 sentence is QA-R4-4 |
| C7 the gate twice | NOT RUN (see above) |
| C8 accessibility | N/A (no screen) |

## D. Live tier — designed only, none run. Q18's rules stand; nothing deployed.

R4-D2 (the real service accepting the composite index) is the one the emulator cannot answer; the build falls back to a full read on `FAILED_PRECONDITION` and says so (`marks-query-fallback`), so a missing index costs reads, not marks. D3–D5 wait for the release and the index deploy (separate go).

## E. Docs against what landed

| ID | Result |
|---|---|
| E1 privacy page, Settings › Privacy, `site/site.test.ts` | PASS — no change under `v6/site/` or in the privacy wording between 92ad99f and 2695d3c; the marks exception is not widened (a server write time is one more moment on a mark) |
| E2 `CHANGELOG.md`, E3 roadmap / README | NOT YET — they close at release |
| E4 board | Chief of Staff's |

## Findings

```
QA-R4-1 · BLOCKS · A2 / A11b
Checked:  four simulated PCs for a day on QA's fake Firestore; three tidy-ups of 30 marks written in one commit (one server time).
Expected: a changed-since round with nothing new reads at most 1 document (A2); the day stays inside 2,000–4,000 reads.
Saw:      17,086 billed reads. The query is `writtenAt > cursor − 2 min` and the cursor is the NEWEST mark's time, so every mark within
          two minutes of the newest comes back on EVERY round until a newer mark moves the cursor. One commit of 30 marks (a shift's
          tidy-up, or a PC catching up after being offline) is re-read on every 2-minute round by every other PC: 30 documents × 30 rounds an hour until a newer
          mark arrives. 5.3 documents per round on the day, 15,249 of the 17,086 reads. A single newest mark always costs 1 a round.
Evidence: tests/r4-sync-test.ts "R4-A11b" (`R4FIG [batches] billed reads: all: 17086`); app/workspace.ts readMarks `from` (CURSOR_OVERLAP_MS, line ~319 on 2695d3c) and marksNow.
Fix is:   Builder's. The overlap only has a job in the first rounds after the cursor moves (a write that becomes visible a moment late).
          One way: keep the 2-minute lookback for the next two rounds after the cursor advances (measured on this PC's own clock, so
          clock skew cannot matter), then ask strictly `> cursor`. A quiet round then returns 0 documents and is billed 1.

QA-R4-2 · FIX BEFORE MERGE · A11
Checked:  the same day with single, spread presses.
Expected: 2,000–4,000 reads for four PCs (plan §4 3b).
Saw:      4,561 (14 % over), with NO re-reads (1.0 document per round). It is the floor of the design at M = 100: 4 PCs × 714 rounds
          is at least 2,856 reads (a query that finds nothing is billed 1), plus 1,401 for the first read and the 6-hourly full reads
          (about 5 per PC a day, each M documents). The full reads scale with M: at 1,000 marks about 5 × 1,000 × 4 PCs = 20,000 a day.
Evidence: R4FIG [spread] lines in tests/r4-sync-test.ts output; 3d15ba9 and 2695d3c give identical figures.
Fix is:   Chief of Staff's / the owner's decision, then Builder's: restate the plan's figure (still ~46× under today's 209,000, and under
          the free plan's 50,000 a day for the whole project at four PCs), or slow a PC down after N quiet rounds (2 → 10 min), or
          make the full read daily, not 6-hourly (Researcher's N3 note is about the cost of that on put-backs).

QA-R4-3 · FIX BEFORE MERGE · A10
Checked:  one PC, a quiet simulated day, lines added to app.log.
Expected: a quiet success logs at most one line an hour (24 a day).
Saw:      764 lines: 714 `marks-synced` (one per round) and 47 `marks-heartbeat` (every 30 min). `marks-synced` fires when `docs > 0`, and
          docs is never 0 once any mark exists, because the newest mark is re-read each round (QA-R4-1). On a busy day it is one line a round.
Evidence: tests/r4-sync-test.ts "R4-A10"; `workspace.ts` the `if (this.spent.docs > 0 || push.length > 0 || applied > 0 || mode === 'full')` line.
Fix is:   Builder's. Log `marks-synced` only when something was applied or pushed or it was a full read; make the heartbeat hourly.

QA-R4-4 · FIX BEFORE MERGE · A15 / C4
Checked:  a 429 on the membership query (`check()`), on a PC that has a kept workspace.
Expected: not worded as unreachable; the PC stays a member, the reconnect clock untouched, a back-off starts.
Saw:      the last three hold. The state's error text is "The workspace could not be reached. The setup on this PC is used until it can." —
          a quota refusal reads as a connection fault.
Evidence: tests/r4-sync-test.ts "R4-A15"; `workspace.ts` checkNow catch → unreachable().
Fix is:   Builder's (carry the status to unreachable()) with Design's words; the screen Design drew for the marks line has a quota state, this is the
          sentence the existing Workspace panel shows until that screen is built.

QA-R4-5 · NOTE · B2
Checked:  removed the client half of SY10 (`pushNow` and `tick` skip a limited admin) and ran `rules:test`.
Saw:      41/41 stay green: the rule refuses the write anyway, so Builder's tests cannot tell the client guard is gone.
Fix is:   QA's `R4-B2` (zero writes to config/main from a limited admin; red without the guard) closes it once merged with the branch.

QA-R4-6 · NOTE · A9 (Chief of Staff's N2, left as built per SY2)
Saw:      during a pause every press sends one read that is certain to be refused, then the commit (3 presses → `query:429, commit:200` ×3).
          The acceptance text expected no request until the pause ends. The press is never lost, which is the part that matters.
Fix is:   nobody's unless the owner wants it: skip the read while paused and push alone.

QA-R4-7 · NOTE · A8b
Saw:      a `Retry-After: 900` on the 429 is ignored (wait 120 s). Whether the live Firestore sends one is UNKNOWN until D3 shows a refusal.

QA-R4-8 · NOTE · A16 (SY15, not in 3b's list and not named in Builder's "did not do")
Saw:      a suspended workspace costs one full check a minute: 300 billed reads an hour, about 7,200 a day per PC, more than the whole
          four-PC budget. `syncedAt` only advances through `pullNow`, which runs for active workspaces only.
Fix is:   Chief of Staff's: take it into 3b, or name it as the next row.

QA-R4-9 · NOTE · A2 (mixed versions at rollout)
Saw:      a mark written by an older copy (no `writtenAt`) reached a new copy after 357 minutes; a new copy only finds it at the next
          full read. While 6.3.0 copies are still in the workspace a Handled from one reaches the others up to six hours late.
Fix is:   the release note / rollout: update the workspace's PCs together; or (Builder) shorten the full read while no cursor mark exists.
```

## What is owed

- The two `npm run smoke` runs: after the fixes, Design's sign-off on the screen (after Q24) and Chief of Staff's diff read.
- C1 gaps in the app, C3, C4, C8: when the screen exists. D: the release and the index deploy (separate go).
- Re-run `tests/r4-sync-test.ts` on the fix tip; the six red checks go green or are agreed as notes. The branch `um-qa-r4` (7bad28f, tests only) holds them and is not to be merged into `dev` while they are red; its smoke test and the fake are ready to merge now.

---

## Rerun on the fix tip 24e9222 (2026-12-21, later)

**Tip:** `um-phase3-sync` at `24e9222` (e5c9d1b my 7bad28f unchanged, 83141ba the fixes, 24e9222 Chief of Staff's restated budget asserts). QA's branch `um-qa-r4b` = 24e9222 + `2fe0706` + `922e31f`, tests only (worktree `.claude/worktrees/um-qa-r4`). The machine was not held: durations, not timings.

**Gate legs:** `npm run typecheck` exit 0. `npm test` **438 of 438** (includes my 21 R4 tests). `npm run rules:test` **not run**: the diff 2695d3c..24e9222 touches no file under `cloud/` (`git diff --stat`), and Chief of Staff's 41/41 stands for that reason. R4 smoke test: failed once on **my own** assertion (it counted `marks-synced` lines to see recovery, and a quiet round now rightly logs none, QA-R4-3); it now reads recovery from the service's record (a 200 answer to a marks read after the fault clears) and passes.

**Chief of Staff's restated budget (24e9222): accepted, with one tightening of mine.** The bound is floor (one billed read per round per PC) + the day's own full reads + three reads of each pressed mark per PC. As written, a regression that did a full read on every round would raise its own allowance (the full reads are inside the bound), so I added an independent cap: each PC may do five full reads a day (a start and four six-hourly), each at most every mark. Spread: 4,429 billed ≤ bound 4,797; full reads 1,401 ≤ cap 2,900. Batches: 5,521 ≤ 5,769; full reads 1,701 ≤ cap 4,020.

| Finding | Now | Evidence |
|---|---|---|
| QA-R4-1 BLOCKS the overlap re-reads the newest cluster every round | **PASS.** Batch day 17,086 → **5,521** billed. One batch of 30 read by another PC per round: **[30, 30, 30, 1, 1, 1]** (the 1 is the service's minimum charge for a query). *Broken on purpose:* with the look-back set to 1,000 rounds, A11b and the new A17 go red (30 on every round); restored, git clean | A11b, A17 (2fe0706) |
| QA-R4-2 reads vs the plan | **Ruled** by Chief of Staff (floor, not 4,000); spread day **4,429**; 46× under the old 209,000 | A11 |
| QA-R4-3 log lines on a quiet day | **PASS.** 29 lines (23 heartbeats, 3 `marks-synced`, 3 `workspace-found`) against 32 | A10 |
| QA-R4-4 a 429 on the membership check | **PASS.** The 429 says "…told this PC to slow down…", the reconnect clock and `lastContactAt` unmoved; a **503 still says "could not be reached"** (new A15b: only a 429 is worded as a refusal) | A15, A15b |
| QA-R4-5 the client SY10 guard had no test | **PASS.** `R4-B2` runs in `npm test` (writes to `config/main` after a local edit: 0); red without the guard (shown earlier) | npm test |
| QA-R4-6 a press during a pause | unchanged (NOTE) | |
| QA-R4-7 `Retry-After` ignored | **PASS.** A 900 s `Retry-After` gives a 900 s wait | A8b |
| QA-R4-8 suspended workspace polls 300 reads an hour | **PASS.** 0 requests and 0 billed reads in the hour after the check (hourly re-check) | A16 |
| QA-R4-9 a 6.3.0 copy's marks reach new copies up to 6 h late | **Not taken** (release note), as Chief of Staff said; A2b still documents the 357-minute figure | A2b |
| N3 full reads only for no copy/cursor, access change, future stamp, over 6 h | read in the diff (`needFull` at app/workspace.ts) and exercised by Builder's `r4-sync-fixes-test.ts`; QA's A5 (a deleted mark leaves at the next full read) passes | A5 |

**A8 (the back-off) is unchanged and green:** gaps `[125,195,385,770,1440…]`, `[125,240,480,960,1800…]`, `[145,290,580,1155,2160…]` s at jitter 0, 0.5, 0.9999.

**Verdict:** the Phase 3 build clears every R4 finding I raised that was in scope: nothing BLOCKS, nothing FIX BEFORE MERGE open. Still not run: C3, C4, C8 (no sync screen yet; Design's sign-off waits on Q24), the live tier D (designed only), and the two gate runs, which follow Design's screen sign-off. Merge guidance for my tests: `tests/fake-firestore.ts`, `tests/r4-sync-test.ts` (now green and in `npm test`) and the smoke test can all go to `dev` with the build; they are on `um-qa-r4b`.
