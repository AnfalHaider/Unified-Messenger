---
id: v6-a-timestamp-from-the-service-is-sent-back-as-the-service-gave-it-never-through-a-date
date: 2026-12-21
agent: claude
title: A "strictly newer than the cursor" query that sent the cursor back through a Date lost Firestore's microseconds, so every mark written in the same millisecond came back on every round
triggers: [cursor, changed-since, writtenAt, timestamp, microseconds, Date.parse, toISOString, Firestore, marks sync, strictly newer, billed reads, precision, marksCursor, RFC 3339]
files: [v6/app/workspace.ts, v6/core/workspace-sync.ts]
cost: In QA's batch day for the marks sync (one commit of 30 marks) the quiet-round query returned the whole batch on every round, which Builder found on the way while fixing QA-R4-1 (17,086 billed reads a day before; 5,521 after, with the look-back change in the same commit, so the share owed to precision alone is not measured). The wrong query was built even though the Phase 3 build notes had already said, in one line, to keep the cursor as the string the document returned.
evidence: Builder's log entry for QA-R4-1 on `um-phase3-sync` (commit 83141ba, not yet on `dev`): "the strict query went through a Date and lost the cursor's microseconds, so everything written in that millisecond came back on every round; it now sends the cursor as the service gave it." The code that now says so is `readMarks` in `v6/app/workspace.ts` (`um-phase3-sync` line 372, the comment above `from`) and `rawTimestamp` (line 855). The rule was already in `docs/research/phase3-sync-build-notes-2026-12-20.md` (line 450 on that branch, "Precision": keep the cursor as the ISO string the document returned, or floor it). QA's fake Firestore adds microseconds that grow with every write (`v6/tests/fake-firestore.ts:48`), which is what let a test see it. Commit 2695d3c, a different change, compares the cursor and the newest `writtenAt` with `Date.parse`; that is an ordering decision and sends nothing back.
status: live
---

Firestore's timestamps carry microseconds and a variable-length fraction. A JavaScript `Date` carries milliseconds. A
cursor that is read from a document, turned into a `Date`, and written back into the next query is therefore a
millisecond *earlier* than what the service holds. For a query that asks "strictly newer than the cursor" that is not a
rounding detail: every document written in the cursor's own millisecond is, to the query, newer than the cursor, so it
comes back on every round until something later moves the cursor. A batch of marks written together is exactly that
case, and each round is billed for all of them.

- **A timestamp the service gave you is kept as the string it gave you** (`timestampValue`) and sent back unchanged when
  it is used as a boundary in a query. `Date.parse` and `toISOString` are for deciding order or for adding or subtracting
  a span (the look-back deliberately goes back two minutes, so a lost millisecond cannot matter there); they are never in
  the path of a value that will be handed back to the service as an exact edge.
- **A cursor that is slightly low is safe and one that is slightly high loses data.** Rounding that can only go down
  re-reads a document that de-duplication discards; rounding that can go up skips one. Say which way a conversion
  rounds before it is used on a cursor.
- **A rule written in a note is not a rule applied.** The build notes had the line, and the first build still went
  through a `Date`. When a research note names a precision or a format rule for a boundary value, the builder's first
  test for that value uses data that has the precision, so the mistake is red the first time. QA's fake service numbers
  its writes in microseconds that grow with every write, "as the real service's are" (`fake-firestore.ts:48`); a fake
  that stamped whole milliseconds would have passed the bug.
- **Read a cost figure for what it covers.** The 17,086 to 5,521 figure came from two fixes in one commit; do not
  quote it as the price of the precision loss alone.

Related: a failed or partial read must record its attempt, so a cursor moves only on a whole successful round
([[v6-a-failed-read-must-record-its-attempt]]); and a fixture's shape has to come from the producer, not from what the
test author expected ([[v6-fixture-shape-must-come-from-producer]]).
