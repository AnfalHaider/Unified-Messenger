---
id: v6-a-test-that-counts-log-lines-fails-when-the-code-gets-quieter-assert-recovery-from-the-services-own-record
date: 2026-12-21
agent: claude
title: A smoke test that waited for more "marks-synced" log lines failed on the fix that made a quiet round log nothing
triggers: [marks-synced, log line count, quiet round, recovery, fake Firestore, request log, QA-R4-3, outage, smoke test, assert on logs, heartbeat]
files: [v6/tests/smoke.spec.ts]
cost: A correct fix (QA-R4-3: `marks-synced` only when something was applied, pushed or it was a full read; a quiet day from 764 lines to 29) turned QA's own R4 smoke test red, because the test took "recovered" to mean "one more `marks-synced` line". A red test on a right change is read as a regression or a flake until the cause is looked at.
evidence: QA's 922e31f on `um-qa-r4b` (not yet on `dev`): the test's `const afterOutage = ev('marks-synced').length` and the poll for a larger count were replaced by a marker into the fake service's request log (`fsr.log.length`) and a poll for a 200 answer to a read of the marks, with the comment "A quiet round says nothing in the log any more (QA-R4-3), so recovery is the service's own record". Builder's QA-R4-3 entry on `um-phase3-sync` gives the 764-to-29 figures.
status: live
---

A log line is an output the code is free to make quieter, and the product wants it to (the app log carries counts and
timings only, and a quiet day should not write 720 lines). A test that counts those lines ties the test to how chatty the
code is, so improving the code breaks it.

- **Assert what happened to the world, not what the code said about it.** Recovery after an outage is the service
  answering a read of the marks, which the fake service's own request log records; use a marker taken before the step
  (`log.length`) and look only at what came after.
- **Where a log line is the thing being specified, say so.** The test "a quiet day writes at most N lines" counts lines
  on purpose; a test of something else must not.
- **When a fix makes a test red, read what the test was counting before calling the fix a regression.**
