# UM · Researcher — session log

Newest entry on top. Each entry: what, shas, what is needed from the owner, any owner's-PC line written out in
full. Committed on `dev` after every entry; chat is a copy. The last entry before a hand-over is the hand-over
(state, hashes, open items, what a successor would get wrong untold). This file has one writer: this session.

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
