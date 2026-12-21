# UM · Researcher — session log

Newest entry on top. Each entry: what, shas, what is needed from the owner, any owner's-PC line written out in
full. Committed on `dev` after every entry; chat is a copy. The last entry before a hand-over is the hand-over
(state, hashes, open items, what a successor would get wrong untold). This file has one writer: this session.

## 2026-12-21 — Phase 3 notes: addenda A (index, clock skew) and B (full-read cadence)

- Chief of Staff, on QA's list 220068a and on `um-phase3-sync` `3d15ba9`. Both are appended to `docs/research/phase3-sync-build-notes-2026-12-20.md`.
  A (`057503d`, `9d94446`): the composite index `(accountId, writtenAt)` on `marks`, a separate index-only deploy on the owner's go;
  the cursor is a server `writtenAt`, not `at`. B: the owner's `app.log` read through Win32_Process, counts only (115 launches,
  34 in steady use 27 Sep-10 Dec, 1.17 per launch-day, median 83 min); the three full-read rules replayed on that list and
  priced for 4 PCs at 300 marks (2,152 / 2,086 / 1,900 reads a day, steady); recommendation (b), the 6-hour rule alone, with
  the future-stamp condition (`marksFullAt > clock` is due). Only the owner's PC was measured; no manager log read (Q20).
  Nothing written under the owner's data folder; nothing run against Firestore.
  C (put-back linger, N3/register 3a59f26): by rule 0 / 6 h / 24 h on top of 30 days + the next launch of a PC that sees the account (owner PC gaps: median 1 d, p90 3.8 d, max 17.9 d); recommendation (b) unchanged, (c) argued against; live marks are never deleted, a fact for the owner.

## 2026-12-20 — Phase 3 build notes (3a SY10/SY11, 3b R4) and the later window of the 9 Dec launch

- On Chief of Staff's message after the owner's HIGH go (Q19, "Yes, go", 2026-12-20). Code and rules read at `dev`
  `51c7f53`; one read-only count of the 12-09 launch through Win32_Process (`later1209.ps1` in the scratchpad; the
  scratchpad had been cleaned, the script was rewritten). Nothing run against Firestore; nothing written under the
  owner's data folder.
- Note: `docs/research/phase3-sync-build-notes-2026-12-20.md`. Board: R4 line extended.
- One line each. SY10: a limited-access admin's edit makes `pushNow` replace `config/main` with the filtered list
  (`workspace.ts:549-553`), other PCs then `forgetHere` the missing accounts (`main.ts:1359-1363`); close with
  `&& myAccounts(wid) == null` on the config write plus a client refusal. SY11: `pullNow` sets `appliedKey` after
  every pull (`:531`) so an unsent edit is never sent; set it only when the pull applied something. Both have
  `rules:test`/`sync.spec` cases written as allowed-write-plus-one-failure. 3b: cursor must be a server `writtenAt`,
  not `at`; keep a local copy of the workspace's marks so `mergeMarks` is unchanged; composite index the emulator
  cannot check; one back-off for the project (cap 30 min, jitter), `runQuery` errors come as an array so the status
  word is dropped today (unverified); a press can then push even when the read fails (SY2). Budget: about 9,100
  reads/day worst case at 300 marks (all four PCs open) against 44,400–659,100 today. 12-09 later window: bridge counts
  settled after 30 min (de1b5592 never capped, 919), and every one of 112 `query 429` and 54 `list 429` in the 108
  minutes was refused; that launch ended with no quit line.
- Needed from the owner: the console's Usage tab for 9 Dec (reads against the 50,000 line) would turn the quota
  inference into a fact; decisions listed at the end of the note (admin invariant, full-read cadence, back-off cap).
- Not verified: Firestore's own behaviour marked UNVERIFIED in the note (runQuery error body, `IN` billing,
  timestamp ordering); M and C (mark count and changes per day); whether a limited admin exists today.

## 2026-12-09 — QA-R1-10 / checklist G4: the first live read of v6.3.0

- On Chief of Staff's message (v6.3.0 installed, startup logged 13:43:46Z). Read-only, counts only, through
  Win32_Process (`r1-live.ps1`, `r1-alerts.ps1` in the scratchpad); nothing written under the owner's data folder.
  Read twice: at 4.3 minutes (no read had landed yet) and at 15.8 minutes (after waiting for the window).
- Note: `docs/research/app-audit-2026-12-08.md` §13 (addendum). Board: R18 line extended.
- One line each. R1 fired on a real account: b87bf7cd `1000/held 2390`, 6c604e13 `1000/held 1143`, de1b5592 914
  uncapped; `held` is logged only when capped and is empty on the saved-list fallback. First figures at 4.9–5.8 min,
  after 8 `read-failed` (30 s) in the first 246 s, from the fallback (6/3/15 awaiting; the bridge shows 174/127/115
  minutes later) and still moving at 15 min (de1b5592 127 → 118 → 33 on a constant 914). `query 429` ×18 (about every
  60 s, the check's clock does not advance on failure) and `list 429` ×8, all refused, from second 6 of a launch after 9
  days of the PC being off, so something else had used the quota (inference). Digest shown 1 s after startup on the
  old snapshot.
- Needed from the owner: nothing new; Q20 would settle who uses the quota.
- Not done: any later window, which of the two alerts is genuine, why de1b5592 sits at 914 now.

## 2026-12-08 — R15: application audit written (feeds R16)

- On the owner's typed word relayed by Chief of Staff 2026-12-08 ("research the current application, identify all
  weaklinks and issues"). Read-only. Five code readers (readers; figures; sync and membership; lifecycle, logging and
  privacy; smoke suite) plus my own `app.log` counts and data-folder sizes through Win32_Process (`log-*.ps1`,
  `datafolder.ps1`, `orphans.ps1` in the scratchpad); ids only, counts only; no manager's log; nothing written under
  the owner's data folder.
- Note: `docs/research/app-audit-2026-12-08.md`. Board: R15 line added. I re-read the code behind the items marked ✔
  (RD1, SN5, FG1, FG4, SY3, SY10, SY11); the rest are the readers' reports with their cited lines.
- One line each. The owner PC's app watched about 68 hours in 79 days (113 starts, median 19.7 min, 35 with no quit
  line): "reports empty after days off" is the normal state (FG1–FG3, LC5). Instagram answered threads stay "waiting"
  up to 7 days (RD1). The line is cut to 60 rows before the location filter (SN5). "Today" tiles are lifetime figures
  (FG4). Marks: `list 429` 1,178 plus a second 429 path in the workspace check (594), only 300 marks read, a failed
  read blocks the push, nothing on screen (SY1–SY4). A limited-access admin's push can wipe other PCs' logins (SY10).
  Four removed accounts left partition folders (about 87 MB, LC18). The suspended-workspace poll runs every minute
  (SY15). The `:142` flake still has no known cause (TS1). The "44 and 46 empty reads" were not reproduced.
- Needed from the owner: nothing new; Q20 (a manager's log) still decides how far the marks items can be weighed.
- Not done: memory and per-read duration on 12 accounts (Q18 guardrails), the orphan partitions' contents, Firestore's
  real mark count, Q15 depth measurement (parked).

## 2026-12-07 — R14 (Q16): the Cloud API route, wacrm as the WhatsApp module — research note written

- On the owner's words relayed by Chief of Staff 2026-12-07 ("Yes, analyze it … research first"). Web reads plus counts
  from the owner's `history.json` and `response-times.json` through Win32_Process (`volumes.ps1` in the scratchpad;
  first run failed because the file is `response-times.json`, not `times.json`); nothing written but the note, this log
  and the board line.
- Note: `docs/research/cloud-api-wacrm-2026-12-07.md`; board R14 line added.
- One line each. Pricing: Pakistan USD list rates read from Meta's own file (effective 2026-10-01): marketing 0.0473,
  utility/authentication/service 0.015, auth-international 0.075; PKR not billable; 1,000 free service messages per
  number a month. Volume (lower bounds): about 250–300 customers write a week across the three numbers; 286 of 1,317
  first replies took over 24 h (about 22 a week); estimate about $6–125 a month, driven by messages per customer, which
  is unmeasured. Coexistence: needs a Solution Partner or Tech Provider; direct single-business use and Pakistan
  eligibility UNKNOWN; plain route deletes the number's history. Hosting: nothing read is free, business-permitted and
  always on. wacrm: MIT, one effective maintainer (788 of 931 commits), 24-hour window UI-only, phone-sent messages
  not handled, no read-only mode, no PWA, no push, no telemetry found in the files read.
- Needed from the owner: Q16. Not done: Pakistan volume tiers, Business Verification documents and time, display-name
  review time, whether a direct developer may use coexistence, most of wacrm's 60 migrations.

## 2026-11-29 (later) — intermittent use: R9 back-fill, R12/R13 re-derivation, R11 budget and rules

- On the owner's decisions relayed by Chief of Staff ("Yes, latest observation wins"; "the app should be designed
  around intermittent use"). Code only; no owner data read for this note; no manager's log (not permitted).
- Note: `docs/research/intermittent-use-2026-11-29.md`. Board: R9, R11, R12, R13 state lines extended.
- One line each. R9: `whatsapp-messages.js:18-39` already yields direction + timestamp per message for whatever
  WhatsApp holds per chat (depth unmeasured; one page call per chat); first replies, customers-wrote, reopened,
  missed calls can be back-filled honestly, waiting-over-a-day cannot, nothing from the fallback or Instagram;
  `recordHistory` credits only today/yesterday (`history.ts:81`); the chart's 0% is `dailyResponse`'s placeholder.
  R13: on WhatsApp the sticky carry engages only for a revoked last message — the first read after a gap already
  re-derives; Instagram is what the rule is for. R12: the snapshot's `capturedAt` is the only per-account last-read
  that survives a restart; `lastRead` is memory-only. R11: changed-since ≈ 2,000–4,000 reads/day for 4 PCs; full
  list ≈ 209,000 on the owner's PC alone; writes 300–1,800/day if "changed" is judged against the workspace's
  record, ~11,000 if against this PC's last read; rules mirror the marks rule plus "may only raise `at`";
  composite index (accountId, at) for restricted members.
- Needed from the owner: whether one read-only page call per chat may measure message depth on their PC; Q13.
- Not done: message depth, state changes per day (no complete recorded day), listener pricing not re-read.

## 2026-11-29 — R8 (stale reads between PCs) and R4 (marks `list 429`): research note written

- On the owner's typed word (relayed by Chief of Staff 2026-11-29: "yes, put Researcher on it"). Read-only, counts
  and timestamps only, through Win32_Process (`reads-and-marks.ps1`, `runs.ps1` in the session scratchpad); nothing
  written under the owner's data folder; ids only.
- Note: `docs/research/stale-reads-and-marks-sync-2026-11-29.md`. Board: R4 state updated, R8 added.
- Findings in one line each. (A) Inside a run every WhatsApp/Instagram account is read every 60 s with no account
  behind the others; the app ran 20 min (11-25), 20 min (11-28, ended with no quit line) and 33 min (11-29) in 14
  days; a failed read never touches the snapshot (`main.ts:435-500`), the screen says "behind" only after 30 min
  (`freshness.ts:5`), the line's freshness is the newest capture across accounts (`view-model.ts:350`), a chat once
  waiting stays waiting 7 days unless a read sees our reply (`snapshot.ts:66-73`); the log cannot tell a page that is
  behind from a reader that failed; the check is the newest `lastActivity` against `capturedAt` per account in
  `snapshot.json` (1–7 min today at 16:44). b87bf7cd still at the 1,000 cap on 62 of 66 reads. (B) 1,053 × `list 429`
  from 09-29 to 11-07 in day-long blocks, 34 × `fetch failed`, one `marks-pushed` ever (2026-09-24 13:40 local);
  every PC lists the whole marks collection every 2 min (`workspace.ts:55`, `:606-608`), one read per mark against
  the project's 50,000 free reads/day (reset ~midnight Pacific = midday PKT); `list` drops Firestore's status word;
  no `nextPageToken`; a quiet success logs nothing.
- Needed from the owner: which lane for R4 (seven options in B.4, all but two HIGH); whether a manager's `app.log`
  may be read the same way; whether to run the A.5 check at the next disagreement.
- Not done: Firestore itself (mark count, usage graph), any manager's PC.

## 2026-11-07 — §5.11: all three Google accounts still signed out

- Read-only, counts and stages only, through Win32_Process; scripts in the session scratchpad.
- reviews-failed stage=signed-out: 34 lines per account in 24 h, newest 14:41:29Z; reviews-read: zero lines
  ever since 2026-09-19. Note: researcher-5-11-google-reviews-signed-out-2026-11-07.md. Next: R4 (marks 429).
