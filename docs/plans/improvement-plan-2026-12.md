# Improvement plan — December 2026 (v1, after the audit)

Chief of Staff, 2026-12-08, for the owner. **v1** folds in Researcher's audit (R15,
`docs/research/app-audit-2026-12-08.md`: about 120 items in 11 areas, each with `file:line`, `app.log` counts and a
severity, and a ranked ten for the owner's two complaints) and the owner's confirmation of the phase order ("Yes,
that order", 2026-12-08). Audit ids (FG…, SN…, RD…, SY…, LC…, TS…) point at the audit's tables. QA's test design
(R17, `docs/plans/test-design-2026-12-08.md`) is the authority for §6. Nothing here is built until the owner approves
the plan (board R16); each phase's drawing is approved on its own.

## 1. What the owner asked for, in their words

- 2026-11-29: "my managers … see different stats and my system shows different stats, i see messages that have not
  been responded to yet they see it as responded. also when i turn the application on after a few days, the reports
  bar does not refill the old data."
- 2026-11-29: "i want the application refined, tested, and seamless."
- 2026-12-08: "research the current application, identify all weaklinks and issues, then draft a detailed plan for
  improvement, including what we just discussed and sync … design tests accordingly … you can use my local
  installation to test since it have whatsapp logged in, so the tests are realistic." — and, on the order: "Yes,
  that order" (honesty on screen, then back-fill, then sync).

## 2. The principles every phase is held to (owner decisions)

| Principle | Decided |
|---|---|
| **Intermittent use.** No PC is on all day. The app is a reply-time ledger with a live view whenever someone opens it; every figure says what was and was not observed; nothing unobserved is shown as a number. | Q14, 2026-11-29 |
| **Latest observation wins.** Per conversation, the most recent observation from any member's PC is what every PC shows, with its source and age; the owner sees all accounts, a manager their own; no PC is the source of truth. | Q12, 2026-11-29 |
| **The privacy exception, widened once.** Key, who wrote last and when may travel between members' PCs; never a name, a message or a figure. In AGENTS.md; the privacy page changes with R11's release. | Q13, 2026-11-29 |
| **Stay on the phones.** The Cloud API route is not taken; its ideas (a complete record, a conversation row with status and assignee, realtime instead of polling) are folded in. | Q16, 2026-12-07 |
| **Drawn before built; two green smoke runs; the four sign-offs; the owner's word typed in the acting session for a release.** | AGENTS.md roster |
| **Tests may run against the owner's installation**, read-only through the debugging port after opening hours, counts and states only, nothing written under the data folder, no real-data picture in the repo. | Q18, 2026-12-08 |

## 3. What the audit established (the facts the phases answer)

**The app barely runs.** On the owner's PC, 113 starts in 79 days, median session 19.7 minutes, 68 hours watched in
all, 40 of 79 days with no record, 35 of 113 sessions with no quit line (killed or powered off). It does not start with
Windows (LC5) and records no downtime. **This is the root of complaint (b)** and most of (a): every per-PC figure
inherits it.

**Reports lie when days are missing.** A day record exists after one read and gap days sum to zero; the coverage line
counts calendar days; nothing is back-filled (FG1–FG3). "Answered on time" and "First reply" are lifetime figures
labelled *Today*, poisoned by closers and measured in wall-clock minutes against an opening-hours line (FG4–FG6).
"All caught up" shows when nothing was measured (SN3).

**Two PCs cannot agree by construction.** Per PC and never synced: snapshots, history, samples, the read limit (500 vs
1,000), the sticky carry, the first read of the day, the account set, the clock, page lag. Shared: the setup and the four
marks — by a sync that fails (§4 of the audit).

**The readers.** The WhatsApp cap cut 25 % and 17 % of reads on two accounts, silently (RD5; R1 fixes the "silently").
Instagram's "waiting" never clears on the page and the carry depends on each PC's prior snapshot (RD1 + SN4) — the
exact threads a manager answers on a phone. Unknown direction reads as "we replied" for 60–120 s after every launch
(RD6); a not-ready page never becomes a failure (RD8, LC4); a crashed page is never reopened (LC3). One Instagram
account logged 197 `reader-not-ready` in the log's last 24 hours with no good read. The three Google accounts have
never read a review (2,578 `signed-out`).

**Sync.** Marks: 1,178 `list 429` on 16 days, a failed read blocks the push, only 300 marks are ever read, `marks-pushed`
once in the app's life (SY1–SY4). The workspace check has a second 429 path: 594 `query 429` on 12 days (new). A
limited-access admin can push a partial setup that wipes other PCs' accounts (SY10, HIGH); a pull can mark an unsent
admin edit as synced (SY11). No screen says which accounts, days and settings a PC's figures cover (FG14).

**Screens.** At the owner's volume (~396 awaiting) the queue is cut to 60 *before* the location filter, so a branch view
can say "Nobody is waiting" while the pill says 12 (SN5). Freshness is global, so one stale account hides behind the
others (SN1–SN2). Startup opens on the last snapshot and says "behind" only after 30 minutes (R12).

**Lifecycle and safety.** No handling of sleep/resume or network loss (LC6); shutdown never flushes cookies (LC7);
"Install and restart" quits even when Setup never starts (LC1); the installer waits less than a measured slow quit
(LC2); update downloads have no integrity check (LC13); only two fuses flipped, DevTools reachable (LC15); account pages
have no new-window or permission control (LC14); removed accounts leave 87 MB of partitions behind (LC18); `.broken`
copies and the raw error text keep customer data (LC16); `app.log` has no rotation (11.8 MB) and records no
sent-message counts (§7).

**The gate.** 37 smoke tests, ~250 bare `expect`s on Playwright's 5 s default (TS3 — the cause of "failing sets differ
run to run"); `:142`'s cause UNKNOWN and possibly a real defect (TS1); `:618` is a test-design race (known now); the
update check is not pointed at a fixture in tests (TS6); no run has been recorded green twice since the quit fix (TS5).

## 4. The phases (order confirmed by the owner)

Each phase: rows and audit ids, the change, dependencies, risk, owner decisions, the tests it must pass (§6), and
"done when". Phases 0–2 travel nothing new between PCs; Phase 3 uses the widened exception.

### Phase 0 — Finish what is in flight, and the one decision that precedes everything

| Item | State | Done when |
|---|---|---|
| R1 read-cap mark | Built on `um-builder-read-cap` @ 1578cd8 (410/410, typecheck 0, six help pictures); Design signed; Librarian signed with one fact to add (the assistant names capped accounts); QA's 56 checks and two smoke runs in progress; Builder's post-hold commit (line picture, tile wording, assistant fact); my diff read; merge to `dev`. | Merged; two green runs; CHANGELOG entry. |
| R3 `:2095` | Fixed (e1a2224); confirmed inside R1's runs. | Two runs green on it. |
| Q15 depth measurement | Script ready; owner restarts the app with the port after 21:00 and says "running with the port". | Distribution in the research note; decides Phase 2's reach. |
| **Q21 start with Windows** (LC5) | New. The app does not start with Windows and median uptime is 20 minutes. Under "intermittent use" the owner chose not to keep a PC on; but *when a PC is on*, the app should be reading. Options: (a) start with Windows, hidden to tray, on every member's PC — reading whenever the PC is on; (b) leave it to people opening it. | Owner answers Q21. Recommendation: (a), with a Settings switch and coverage recorded either way. |
| R18 release | Release Ops' checklist; the owner's word in its chat. | 6.3.0 published with R1. |

### Phase 1 — Honesty on screen (nothing new travels)

**Rows / ids:** R12 (SN1, SN2, RD6, RD8, LC4), R13 (RD1, SN4 — the verdict's age), R9 part 1 (FG1–FG3, FG14), SN5,
SN3, FG4–FG6, R10, R5 (optional), LC3, LC6.

**Changes, drawn as one round (Design), both themes, 1440 and 1100:**
1. **Startup after a gap:** the first screen says per account "last read Tue 18:10 · reading now"; nothing is shown as
   current until the first read lands; freshness on the line is the **oldest** account's, with the stale ones named.
2. **Unknown is unknown:** for 60–120 s after launch, a store that has not synced is "not ready", never "we replied";
   a not-ready or failed-to-load page becomes a failure with an alert after N minutes, and is reloaded with backoff
   (LC3, LC4); after resume from sleep, reads and alerts hold for a settle period (LC6).
3. **The verdict's age:** a carried "waiting" shows how old its evidence is; on Instagram, where the page cannot
   resolve it, the line says "answered on the phone? unknown since Tue" instead of a 7-day silent carry.
4. **Reports that say what they cover:** days with no read are *not recorded* (dimmed, labelled), never 0 %; "recorded N
   of 7 days" counts days with a record; the headline says "of the N recorded days"; the "Today" tiles become today's
   figures or say there are none (FG4); reply times are measured inside opening hours on the same line as the SLA (FG6);
   closers are excluded from the first-reply sample as the drawing decides (FG5); the location filter runs **before**
   the queue cut (SN5); "All caught up" appears only when something was measured (SN3).
5. **Coverage on screen (FG14):** the Reports page and the support report name the accounts, days and settings the
   figures cover on this PC — the sentence that explains any two-PC difference.
6. Day-chart labels no longer collide (R10); the title bar at 1100 if Design folds it in (R5).

**Depends on:** nothing new; Researcher's facts are in. **Risk:** MEDIUM (view model, core, screens; no data travels).
**Owner decisions:** approve the Phase 1 drawing (one round); Q21.
**Tests (§6):** core tests for oldest-account freshness, verdict age, not-recorded days, daysRecorded, the Today tiles,
the location-before-cut order, opening-hours measurement; smoke with a 3-day gap seeded and with ~400 invented awaiting
across three locations (SN5 at scale); **live:** after a real gap on the owner's PC, the first screen's per-account
"last read" equals `app.log`'s last `read` per account; the location view's count equals the pill's.
**Done when:** the owner and a manager, after a gap, both see when each account was last read on their own PC; a branch
view never says "nobody is waiting" while the pill says otherwise; the reports page never shows 0 % for an unobserved
day and says which days it covers.

### Phase 2 — Back-fill: reports from the message record (WhatsApp)

**Rows / ids:** R9 part 2 (FG1–FG3), §7 of the audit (what `app.log` must record).

**Changes:**
- On the first read after a gap, and then on a schedule, the WhatsApp reader fetches each chat's recent messages —
  direction and timestamp only, to the depth Q15 shows is available — and the app computes first-reply times,
  customers-who-wrote (whole days only), reopened and missed calls for the gap. "Waiting over a day" stays unrecorded for
  the gap. Instagram and the fallback reader are excluded and the reports say so.
- Reports draw from the message-derived record first; the live snapshot supplies only "waiting now". A back-filled day
  is marked "from message history" on the chart, never "observed".
- `app.log` gains per-account counts the audit found missing: messages sent per day, reads that returned empty, the
  back-fill's reach and wall time; and rotation (11.8 MB with none today).

**Depends on:** Q15; Phase 1's not-recorded rule. **Risk:** MEDIUM — ~2,800 chats on the owner's PC at up to 30 s per
page call must not starve the 60 s cycle; the message text never leaves the page.
**Owner decisions:** approve the drawing of the back-filled chart and its marks; accept the first-read delay (measured
live).
**Tests:** core tests on synthetic message sets (gaps, replies inside and outside windows, revoked, customer-only chats);
reader tests that the page script returns direction and time and nothing else; smoke with chats carrying histories;
**live:** after a known gap, the back-filled first-reply count per day equals the count the page's messages show
(computed in the page, integers only); the back-fill's wall time per account recorded.
**Done when:** after three days off, the 7-day chart shows reply times for those days from message history, labelled;
the one figure that cannot be known says so.

### Phase 3 — Sync: safety, then the marks, then convergence

**Rows / ids:** SY10, SY11 (safety), R4 (SY1–SY4, the `query 429` path), R11, Q17.

**3a — Safety first** (HIGH, Firestore rules and the setup sync): a limited-access admin can no longer push a partial
setup that wipes other PCs' accounts (SY10); a pull cannot mark an unsent admin edit as synced (SY11); `rules:test`
pins both. Small, and it protects every manager's PC before anything else is built on the sync.

**3b — R4, the marks sync** (HIGH; Q19 is its approval): changed-since against the workspace record (or a listener),
back-off on 429 keeping the status word, a counted success line in `app.log`, paging beyond 300; the workspace check's
own 429 path handled the same way; the screen says when the last sync succeeded. Budget: 2,000–4,000 reads/day for four
PCs (listener ~5,800) against today's ~209,000 on the owner's PC alone.
**Tests:** `rules:test`; core tests for merge and back-off; smoke with a fake Firestore that answers 429 then succeeds
(the fake never fails today — a coverage gap the audit names); **live:** a mark on the owner's PC produces
`marks-pushed` and `marks-synced` lines within one cycle; a full day with zero 429s.
**Done when:** a *Handled* on a manager's PC reaches the owner's PC within one cycle, the log shows it, a day shows no
429.

**3c — R11, convergence** (HIGH; the widened exception): per conversation, each PC publishes changes only — key, state,
who wrote last, when, which PC — against the workspace record; every PC shows each conversation from the newest
observation with "seen by F-11's PC 3 min ago"; owner sees all, a manager only theirs (rules on `accountId`, composite
index, "may only raise `at`"). The shared settings that today differ per PC and change figures (the read limit, the
closed filter…) are either synced or shown in the coverage sentence (FG14). The privacy page and `site.test.ts` change
in the same release. A state-change count per day is measured on a full recorded day before the budget is final.
**Tests:** core merge rule (newest wins; ties; an older observation never overwrites); `rules:test` for scopes; smoke
with two invented PCs converging through one fake Firestore; **live:** owner's PC and one manager's PC (with that
manager's consent, Q20) disagree on a conversation and converge within one cycle, source shown.
**Done when:** the owner's PC, opened after days off, shows the managers' observations with their ages before its own
first read completes; two PCs never disagree longer than one cycle while both are on.

**3d — Q17, assigned-to** (if the owner says yes): a fifth mark, key + member id, on the same path.

### Phase 4 — Reliability, lifecycle and safety of the app and of its gate

**Rows / ids:** R2 (TS1), TS2–TS8, LC1, LC2, LC7, LC8, LC13–LC18, LC10–LC12, §7.

- **The gate:** one generous `expect.timeout` in the config (TS3 — the single change most likely to end "failing sets
  differ run to run"); `:142` chased with the kept folder's log and the toast phase added to the probe (TS1); `:618`'s
  race fixed in the test (known); the update check pointed at a fixture in every launch (TS6); each gate run's full
  summary recorded and a quarantine list with reasons (TS5); the real clock seeded relative to app start (TS8).
- **Lifecycle:** quit only after Setup has started, with a message on failure (LC1); an `app.exit` watchdog after
  pages close, and an installer that says when it gives up (LC2); cookies flushed at shutdown (LC7); a time limit on
  the Google page load (LC8); a corrupt config says so on screen (LC9). Align `v6/package-lock.json`'s own `version` field once, deliberately (it has read 6.0.0 since the first v6 release; Release Ops, 2026-12-09).
- **Safety:** SHA-256 for update downloads (LC13); deny new windows and allowlist permissions on account pages (LC14);
  the remaining fuses flipped and the menu nulled in packaged builds (LC15); `.broken` copies expire and the error log
  carries no path or fragment (LC16); the support report's guard enforced in main (LC17); a removed account's partition
  deleted (LC18).
- **Performance:** stagger first loads, measure the Settings folder walk once and asynchronously (LC10–LC12);
  **live:** memory, per-read duration and time to first figures measured on the owner's 12-account PC.

### Phase 5 — Instagram and Google (decisions after Phases 1–3)

Instagram's page carries no direction (RD1): either the official API (roadmap §5.9: Business Verification, App Review,
no WhatsApp involved) or the verdict's age from Phase 1 as the honest limit. Google reviews have never read (Q7: the
owner signs in). Put to the owner after Phase 3.

## 5. The ten the audit ranked, and where each lands

| Rank | Audit | Lands in |
|---|---|---|
| 1 | FG1–FG3 reports after gaps | Phase 1 (not recorded) + Phase 2 (back-fill) |
| 2 | LC5 app not running | Q21 (Phase 0) + coverage on screen (Phase 1) |
| 3 | RD1 + SN4 Instagram sticky waiting | Phase 1 (verdict age) + Phase 5 |
| 4 | RD5 + SN6 cap and per-PC limit | R1 now; the limit synced or shown (Phase 3c) |
| 5 | SN5 location view cut before filter | Phase 1 |
| 6 | SY1–SY4 marks sync | Phase 3b |
| 7 | FG4–FG6 "Today" is lifetime | Phase 1 |
| 8 | SN1–SN3 + RD9 global freshness, silent signed-out | Phase 1 |
| 9 | RD6 + RD8 unknown reads as replied; not-ready never fails | Phase 1 |
| 10 | SY10 + SY11 + FG14 partial setup wipes; coverage unexplained | Phase 3a + Phase 1 |

## 6. The tests, by tier (QA's design, R17, is the authority)

| Tier | Runs where | Proves | Cannot prove |
|---|---|---|---|
| **Node** (`npm test`, 410 today) | any machine, seconds | every rule of computation: freshness, verdict age, back-fill arithmetic, merge rule, budget | that the page returns what the fixture says |
| **Smoke** (`npm run smoke`, Playwright on invented data) | QA only, in the branch's worktree; two green runs | the screens show the words and figures the drawing says, across restarts, gaps, two PCs, ~400 awaiting | WhatsApp's real page; load-free timings on a shared machine |
| **Live** (Q18) | the owner's installation through the port the owner starts, after hours | the real page's depth, direction and timestamps; read cadence; sync lines in `app.log`; the first screen after a real gap; memory and timings | anything that needs a write: it never sends, marks or writes |

Live-tier rules (QA's design, 39ef70a): loopback only; a fixed, reviewed probe registry; a scrubber that fails the run
on any free string; integers, booleans and declared enum words only; nine stop conditions; a rehearsal on invented data
first; expectations written before each probe; Hotfix writes the owner's-PC start and stop lines; the port comes off
straight after. A probe that cannot run is UNKNOWN, never guessed.

## 7. Order, dependencies, decisions

```
Phase 0: R1 merge → R18 release · Q15 measurement · Q21 answered
Phase 1: drawing → owner approves → build → four sign-offs → merge → two green runs → release
Phase 2: needs Q15 → drawing → approve → build …
Phase 3a: HIGH go (rules) — can start after Phase 0, parallel to Phase 1
Phase 3b: R4 (Q19's go) after 3a; proven on a full day
Phase 3c: R11 after 3b; privacy page in the same release; Q17 after
Phase 4: alongside, in QA's and Builder's gaps — the expect.timeout change first, since every gate run pays for it
Phase 5: after 1–3
```

Owner decisions on the way: approve this plan (R16); Q21; the Phase 1 drawing; the HIGH go for 3a, 3b and 3c (typed in
Builder's chat or relayed with the exact words and date); Q17; Q20 for the live check on a manager's PC; each release
word, typed in Release Ops' chat.

## 8. What the audit could not settle

A manager's `app.log` (Q20); one measured run on the owner's PC for memory and timings (Phase 4, live tier); Firestore's
real mark count and usage; the contents of the four orphan partitions (not read); which Instagram not-ready path
occurs; whether `loadJson`'s read-error path has ever fired.
