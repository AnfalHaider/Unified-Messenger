---
id: v6-a-poll-that-lists-the-whole-collection-spends-the-free-quota-on-reads-nobody-needs
date: 2026-12-08
agent: claude
title: A sync that lists the whole shared collection every two minutes from every PC bills one read per document each time, so the free daily quota ends the owner's day with "list 429" and a log that cannot say so
triggers: [marks sync, marks-sync-failed, list 429, RESOURCE_EXHAUSTED, quota, 50,000 reads, free plan, Spark, listing, pageSize, nextPageToken, poll, every 2 minutes, workspace, shareMarks, readMarks, changes only, changed-since, convergence, R4, R11]
files: [v6/app/workspace.ts, v6/core/mark-sync.ts, v6/cloud/firestore.rules, docs/research/stale-reads-and-marks-sync-2026-11-29.md]
cost: 1,087 marks-sync-failed lines against one marks-pushed in the owner's app.log between 2026-09-24 and 2026-11-07 (1,053 of them "list 429", in day-long blocks), so a manager's mark may never have reached the owner. It went unseen for six weeks because the log shows failures and pushes, never a quiet success. It also blocked R11, which would have put more traffic on the same path.
evidence: Researcher's note docs/research/stale-reads-and-marks-sync-2026-11-29.md (commit 2c24228), Part B, read-only counts from the owner's app.log through Win32_Process. Code path with file:line - every 2 minutes the tick calls shareMarks (workspace.ts:55, :502); the owner, who sees the whole business, calls list('workspaces/<wid>/marks') (workspace.ts:222-231, :606-608) and a member limited to some accounts calls an IN query; list throws new Error('list <status>') on a failed page and drops Firestore's status word (query and commit keep it); no nextPageToken is read anywhere in the file. Per day, list 429 ran 15 on 09-29 up to 190 on 10-19, ending with the day; at one round per 2 minutes 190 failures is about 6.3 hours of every round failing. The count of marks in the collection and the console's Usage tab were NOT read, so "the daily quota" is the explanation that fits, not a measured one (the note says one look at the Usage tab would settle it).
status: live
---

**What happened.** The shared marks (handled, snoozed, not-a-customer, put-back) are kept in one Firestore
collection per workspace. Every PC, every two minutes, read the whole collection to merge it with its own marks,
and Firestore bills one read for every document a listing returns. The project is on the free plan, whose daily
allowance is 50,000 reads. Listing the whole collection from several PCs on a two-minute cycle uses it up
part-way through the day (the marks collection's size was not read; Researcher's R11 note estimates a full list at
about 209,000 reads a day on the owner's PC alone), after which every listing answers 429 until the quota resets (around midday in
Pakistan). The code treated every failure alike: it logged `marks-sync-failed error="list 429"` and tried the
same listing again two minutes later, with no back-off and no change of cadence.

**Why nobody saw it.** Three things hid it, and each is a rule for the next sync.

- **The emulator has no quota.** The rules and sync tests run against it and cannot hit a daily limit, so they
  were green beside a path the live service refused for blocks of whole days. Same shape as `v6-group-query-needs-an-index-the-emulator-never-asks-for` and
  `v6-rules-tested-on-the-emulator-are-not-rules-deployed`: a test that cannot hit the limit proves nothing about it.
- **A round that succeeds with nothing to push logs nothing.** Only `marks-pushed` and `marks-sync-failed` are
  written, so "no failures lately" is not evidence the sync works; here it meant the app had simply not run long
  enough to fail (about 75 minutes in the last 14 days). A sync should log its successes as counts.
- **The error dropped its own explanation.** `list` kept only the HTTP status, so "slow down" and "the day's quota
  is gone" looked identical. Keep Firestore's status word on every failure, as `query` and `commit` already do.

**The rule.**

1. A sync that must stay inside a free quota is designed in reads, not in requests: work out reads per day from
   documents x PCs x cycles before choosing the cadence, and prefer listing only what changed since the last
   pass (a `changedAt` query) over listing everything. Researcher's budget for R11, on the same path: about 2,000 to
   4,000 reads a day for four PCs with changed-since queries, against about 209,000 a day for a full list on the
   owner's PC alone.
2. On a 429 back off until the quota resets; do not retry on the same two-minute cycle. A caller that cannot tell
   "slow down" from "out for the day" must keep the status word to learn it.
3. Log successes as counts (`marks-synced`, how many read, how many pushed), so health is visible and silence is
   not mistaken for it.
4. Never add traffic to a path that is already failing (this is why R11 waited on R4).

This lesson records the cause and the rule. It does not record a fix: the lane for R4 is the owner's, with seven
options written down in Part B.4 of the note.
