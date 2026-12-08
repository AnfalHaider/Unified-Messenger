# Improvement plan — December 2026 (v0, before the audit)

Chief of Staff, 2026-12-08, for the owner. **v0** is drafted from what is already established: the board (R1–R17,
Q1–Q18), Researcher's three notes (`docs/research/stale-reads-and-marks-sync-2026-11-29.md`,
`intermittent-use-2026-11-29.md`, `cloud-api-wacrm-2026-12-07.md`) and the owner's decisions of 29 November and
7–8 December. **v1** follows Researcher's full audit (R15, `docs/research/app-audit-2026-12-08.md`) and will add
what the audit finds and re-rank the phases. Nothing here is built until the owner approves the plan (board R16).

## 1. What the owner asked for, in their words

- 2026-11-29: "my managers … see different stats and my system shows different stats, i see messages that have not
  been responded to yet they see it as responded. also when i turn the application on after a few days, the reports
  bar does not refill the old data."
- 2026-11-29: "i want the application refined, tested, and seamless."
- 2026-12-08: "research the current application, identify all weaklinks and issues, then draft a detailed plan for
  improvement, including what we just discussed and sync … design tests accordingly … you can use my local
  installation to test since it have whatsapp logged in, so the tests are realistic."

## 2. The principles every phase is held to (owner decisions)

| Principle | Decided |
|---|---|
| **Intermittent use.** No PC is on all day. The app is a reply-time ledger with a live view whenever someone opens it; every figure says what was and was not observed; nothing unobserved is shown as a number. | Q14, 2026-11-29 |
| **Latest observation wins.** Per conversation, the most recent observation from any member's PC is what every PC shows, with its source and age; the owner sees all accounts, a manager their own; no PC is the source of truth. | Q12, 2026-11-29 |
| **The privacy exception, widened once.** Key, who wrote last and when may travel between members' PCs; never a name, a message or a figure. Written into AGENTS.md; the privacy page changes with R11's release. | Q13, 2026-11-29 |
| **Stay on the phones.** The Cloud API route (wacrm) is not taken; its ideas (a complete record, a conversation row with status and assignee, realtime instead of polling) are folded in below. | Q16, 2026-12-07 |
| **Drawn before built; two green smoke runs; the four sign-offs; the owner's word typed in the acting session for a release.** | AGENTS.md roster |
| **Tests may run against the owner's installation**, read-only through the debugging port after opening hours, counts and states only, nothing written under the data folder, no real-data picture in the repo. | Q18, 2026-12-08 |

## 3. The two complaints, and what causes them (established facts)

**"Managers see different figures; I see pending, they see replied."**
1. The owner's app ran about 75 minutes in the 14 days to 2026-11-29 (`app.log`). Within a run every account is read
   every 60 s and the pages are current; between runs nothing is observed. (Researcher, 2c24228)
2. After days offline, WhatsApp's own linked-device sync can leave the owner's page behind for a while; the read
   logs as normal; the screen says "behind" only after 30 minutes (`freshness.ts:5`) and takes the newest account's
   freshness for the whole line (`view-model.ts:350`). (R12)
3. The app opens on the previous snapshot — 24.6 hours old on 2026-11-29 — until the first read lands. (R12)
4. The marks sync has pushed once in the app's life: every PC lists the whole marks collection every 2 minutes
   against Firestore's 50,000 reads/day, 1,053 × `list 429`, no back-off, no success logging. Every *Handled* a
   manager pressed was lost. (R4)
5. One WhatsApp account hits the 1,000-chat read cap on 62 of 66 reads; older chats are invisible on that PC, and a
   capped read is indistinguishable from a complete one. (R1 — being built)
6. On Instagram, the 7-day sticky "waiting" verdict (`snapshot.ts:66-73`) cannot be resolved from the page, which has
   no message direction. On WhatsApp the rule engages only on a revoked message; stale pendings there are the page
   being behind. (R13, corrected)

**"Reports don't refill after days off."**
7. Reports are built from forward-made samples and a history that credits only today and yesterday
   (`response-times.ts`, `history.ts:77-84`); unrecorded days are shown as **0 %** by a placeholder meant to be dimmed
   (`response-times.ts:87-88`); "days recorded" counts days since install, not days with a record (`report.ts:121-125`).
8. The WhatsApp page exposes direction and timestamp per message (`whatsapp-messages.js:18-39`) but the scan reads
   one message per chat; first replies, customers-who-wrote, reopened and missed calls **can** be back-filled for the
   days the app was off; "waiting over a day" cannot; Instagram and the fallback reader cannot. How many days back a
   page holds is unmeasured (Q15, waiting on the owner's port).

## 4. The phases

Each phase lists its rows, what it changes, what it depends on, its risk, the owner decisions it needs, the tests it
must pass (tiers in §5) and what "done" means. Phases 1–2 travel nothing new between PCs; phase 3 is where the
widened exception is used.

### Phase 0 — Finish what is in flight (this week)

| Row | State | Done when |
|---|---|---|
| R1 read-cap mark | Built on `um-builder-read-cap` (410/410, typecheck 0); five help pictures pending; then QA's 56 checks and two smoke runs, Design's sign-off, the Librarian's, mine; merge to `dev`. | Merged; two green runs; CHANGELOG entry. |
| R3 `:2095` test race | Fixed on `dev` (e1a2224); confirmation folded into R1's runs. | Two runs with `:2095` green. |
| Q15 depth measurement | Script ready; needs the owner's app restarted with `--remote-debugging-port=9222` after 21:00 and "running with the port". | Distribution of messages per chat and days-back by quartile in the research note; decides Phase 2's reach. |
| R6 release scripts | Read-only three tested; publish/install UNKNOWN until the first release. | First release through Release Ops' checklist. |

### Phase 1 — Honesty on screen (nothing new travels)

**Rows:** R12 startup honesty, R13 the verdict's age, R9 part 1 (unrecorded days), R10 chart labels, R5 title bar
at 1100 (optional, same drawing round).

**Changes:**
- On launch after a gap the first screen says per account "last read Tuesday 18:10 · reading now", and shows nothing
  as current until the first read lands; the line's freshness is the **oldest** account's, not the newest.
- A carried verdict gets an age (`chat-entry.ts` gains the prior `capturedAt`), shown on the line and the account.
- Reports: days with no read are drawn as *not recorded* (dimmed, labelled), never 0 %; "recorded N of 7 days"
  counts days with a record; the headline and the day chart say "of the N recorded days".
- The Accounts screen names accounts not signed in on this PC and the age of each account's last good read.
- Day-chart labels no longer collide at the last day.

**Depends on:** nothing new; Researcher's R12/R13 facts are in. **Risk:** LOW–MEDIUM (screens, view model, core).
**Owner decisions:** approve the drawing (one round, both themes, 1440 and 1100).
**Tests:** core tests for freshness-of-oldest, verdict age, daysRecorded, the not-recorded placeholder; smoke on
invented data with a 3-day gap seeded in `snapshot.json`/`history.json`; live tier: on the owner's PC after a
multi-day gap, the first screen's per-account "last read" matches `app.log`'s last `read` line for each account
(counts and timestamps only).
**Done when:** a manager and the owner, looking at the same account after a gap, both see when it was last read on
their own PC, and the reports page never shows 0 % for a day nobody observed.

### Phase 2 — Back-fill: reports from the message record (WhatsApp)

**Rows:** R9 part 2.

**Changes:**
- On the first read after a gap (and on a schedule after that), the WhatsApp reader fetches each chat's recent
  messages — direction and timestamp only, up to the depth Q15 shows is available — and the app computes first-reply
  times, customers-who-wrote (whole days only), reopened and missed calls for the gap. "Waiting over a day" stays
  unrecorded for the gap. Instagram and the fallback reader are explicitly excluded and the reports say so.
- Reports draw from the message-derived record first; the live snapshot supplies only "waiting now".
- A back-filled day is marked as such on the chart ("from message history", not "observed").

**Depends on:** Q15 (how far back); Phase 1's not-recorded rule (so a day beyond the back-fill reach stays honest).
**Risk:** MEDIUM — the per-chat page call costs time (30 s limit each; ~2,800 chats on the owner's PC) and must not
starve the 60 s read cycle; the message text never leaves the page (direction and time only).
**Owner decisions:** approve the drawing of the back-filled chart and its marks; accept the first-read-after-a-gap
delay the back-fill adds (to be measured in the live tier).
**Tests:** core tests on synthetic message sets (gap of N days, replies inside and outside windows, revoked messages,
a chat with only customer messages); reader tests that the page script returns direction and time and nothing else;
smoke with a fixture whose chats carry message histories; **live tier:** after a known gap on the owner's PC, the
back-filled first-reply count per day equals the count of first replies the page's messages show (computed in the
page, counts only), and the back-fill's wall time per account is recorded.
**Done when:** after three days off, the 7-day chart shows reply times for those days from message history, labelled
as such, and the one figure that cannot be known says so.

### Phase 3 — Sync: the marks fixed, then convergence

**Rows:** R4 (marks sync), R11 (convergence), Q17 (assigned-to mark, if the owner says yes).

**3a — R4, the marks sync.** HIGH (Firestore, the four marks).
- Replace "list the whole collection every 2 minutes" with a changed-since query against the workspace's record
  (or a listener), back-off on 429 with the status word kept, a counted success line in `app.log` (silence is not
  evidence), paging where the collection grows. Rules unchanged in shape (`firestore.rules:150-163`).
- Budget: Researcher's estimate — 2,000–4,000 reads/day for 4 PCs with changed-since; ~5,800 with a listener; the
  current pattern ~209,000 on the owner's PC alone.
- **Tests:** `rules:test` on the emulator; core tests for the sync's merge and back-off; smoke with a fake Firestore
  that returns 429 then succeeds; live tier: on the owner's PC with the port, `marks-pushed` and a new
  `marks-synced` line appear in `app.log` within one cycle of a mark, counts only.
- **Done when:** a *Handled* pressed on a manager's PC reaches the owner's PC within one sync cycle, with the log
  showing it, and a full day shows zero 429s.

**3b — R11, convergence.** HIGH (the widened privacy exception).
- Per conversation, each PC publishes changes only: key, state (waiting / replied / none), who wrote last, when, and
  which PC saw it. Every PC shows each conversation from the newest observation, with "seen by F-11's PC 3 min ago"
  beside it. Owner sees all accounts; a manager only theirs (rules keyed on `accountId`, composite index on
  `accountId, at`; a member may only raise `at`).
- Budget: 300–1,800 writes/day if "changed" is against the workspace record (not this PC's last read, which would
  republish the inbox on every launch); a state-change count per day is measured on a full recorded day first.
- The privacy page and `site.test.ts` change in the same release; Settings › Privacy says it in the app's words.
- **Tests:** core tests for the merge rule (newest wins, ties, a PC with an older observation never overwrites);
  `rules:test` for the member/owner scopes and "may only raise `at`"; smoke with two invented PCs (two data folders,
  one fake Firestore) converging; live tier: owner's PC and one manager's PC (with the manager's consent and the
  same guardrails) disagree on a conversation, and within one cycle both show the newer observation and its source.
- **Done when:** the owner's PC, opened after days off, shows the managers' observations with their ages before its
  own first read completes, and the two PCs never disagree for longer than one cycle while both are on.

**3c — Q17, assigned-to** (only if the owner says yes): a fifth mark, key + member id, same path as the four.

### Phase 4 — Reliability of the app and of its own tests

**Rows:** R2 (`:142`), the load-shaped failures (`:549`, `:618`), R8's remaining causes, app.log gaps.
- `app.log` records what the Cloud API estimate could not get: messages sent per day per account (counts), reads that
  returned empty, the back-fill's reach and time.
- The smoke suite: `:142` chased with the kept folder's log; held-machine runs for any timing figure; a known-flaky
  list with reasons so CI's one run stops being read as evidence.
- Startup and quit: the husk that blocks the installer; the update check's race; the 30 s page limit's effect when an
  account page goes silent.
- **Tests:** two held-machine smoke runs as the baseline; the live tier measuring read cadence and timeouts on the
  owner's 12-account PC.

### Phase 5 — Instagram (decision later)

Instagram's page carries no message direction, so neither back-fill nor the verdict's resolution exists for it. The
options are the official API for Instagram and Messenger (roadmap §5.9: Business Verification, App Review, no
WhatsApp involved) or staying as it is with the verdict's age shown (Phase 1). Put to the owner after Phases 1–3.

## 5. The tests, by tier (R17 — QA designs them in full)

| Tier | Runs where | Proves | Cannot prove |
|---|---|---|---|
| **Node** (`npm test`, core and app logic, 410 today) | any machine, seconds | every rule of computation: freshness, verdict age, back-fill arithmetic, merge rule, budget arithmetic | that the page returns what the fixture says |
| **Smoke** (`npm run smoke`, Playwright drives the real app on invented data) | QA only, in the branch's worktree; two green runs clear a change | the screens show the words and figures the drawing says, across restarts, gaps, two PCs | WhatsApp's real page behaviour; load-free timings on a shared machine |
| **Live** (new; Q18) | the owner's installation, through the debugging port the owner starts, after opening hours | that the real page behaves as the reader assumes: depth of history, direction and timestamps, read cadence, sync lines in `app.log`, the first screen after a real gap | anything it cannot see without writing: it never sends, never marks, never writes |

Live-tier rules (Q18): read-only; counts, states and timestamps only; nothing written under the data folder; every
check written out before it runs with its expected result, and logged after with pass/fail; no real-data picture
anywhere; the port comes off straight after. A live check that cannot run (port not up, app struggling) is reported
UNKNOWN, never guessed.

## 6. Order, dependencies and what the owner decides

```
Phase 0 (R1 merge, Q15 measurement)
   └─► Phase 1 drawing → owner approves → build → sign-offs → merge → two green runs
          └─► Phase 2 (needs Q15's depth) drawing → owner approves → build …
Phase 3a (R4) can start after Phase 0, in parallel with Phase 1 — HIGH go typed by the owner
   └─► Phase 3b (R11) after 3a is proven on a full day; privacy page in the same release
Phase 4 runs alongside, in QA's and Builder's gaps
Phase 5 after Phases 1–3
```

Owner decisions on the way: approve this plan (R16); the Phase 1 drawing; the HIGH go for R4 and for R11 (typed in
Builder's chat or relayed with the exact words and date); Q17; the first release word, typed in Release Ops' chat.

## 7. What v1 will add

Researcher's audit (R15) ranks every weak link by its effect on the two complaints; v1 re-orders the phases by that
ranking, adds the items no row names today, and attaches the audit's `file:line` to each change. QA's test design
(R17) replaces §5 with the full tier design. Design's drawings are linked from the rows as they are made.
