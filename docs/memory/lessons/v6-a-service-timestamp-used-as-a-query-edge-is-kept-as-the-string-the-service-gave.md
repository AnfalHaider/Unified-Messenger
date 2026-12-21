---
id: v6-a-service-timestamp-used-as-a-query-edge-is-kept-as-the-string-the-service-gave
date: 2026-12-21
agent: claude
title: A "strictly newer than the cursor" query that sent the cursor back through a Date lost Firestore's microseconds, so every mark written in the same millisecond came back on every round (the cost figure belongs to several fixes, not one)
supersedes: [v6-a-timestamp-from-the-service-is-sent-back-as-the-service-gave-it-never-through-a-date]
triggers: [cursor, changed-since, writtenAt, timestamp, microseconds, Date.parse, toISOString, Firestore, marks sync, strictly newer, billed reads, precision, marksCursor, RFC 3339]
files: [v6/app/workspace.ts, v6/core/workspace-sync.ts]
cost: In QA's batch day for the marks sync (one commit of 30 marks) the quiet-round query returned the whole batch on every round, found by Builder on the way while fixing QA-R4-1. The 17,086 to 5,521 billed reads a day was measured once, on QA's batch day, with all of commit 83141ba in (QA-R4-1, -3, -4, -5, -8 and N3); three of those act on a batch day's reads (the precision fix, the look-back limited to two rounds, and no full read on every launch). No one of them was measured alone, so the share owed to precision is not known.
evidence: Builder's log entry for QA-R4-1 on `um-phase3-sync` (commit 83141ba, not yet on `dev`): "the strict query went through a Date and lost the cursor's microseconds, so everything written in that millisecond came back on every round; it now sends the cursor as the service gave it." The code that now says so: `readMarks` in `v6/app/workspace.ts` (`um-phase3-sync` line 372, the comment above `from`) and `rawTimestamp` (line 855). The build notes' "Precision" line (`docs/research/phase3-sync-build-notes-2026-12-20.md`, line 450 on that branch) says to keep the cursor as the ISO string the document returned, or floor it; whether Builder had read it before the first build is not in the files. QA's fake Firestore numbers its writes in microseconds that grow with every write, "as the real service's are" (`v6/tests/fake-firestore.ts:48`). Commit 2695d3c compares the cursor and the newest `writtenAt` with `Date.parse`; that is an ordering decision and sends nothing back. Builder confirmed the reading and the "several fixes" correction on 2026-12-21.
status: live
---

Firestore's timestamps carry microseconds and a variable-length fraction. A JavaScript `Date` carries milliseconds. A
cursor read from a document, turned into a `Date` and written back into the next query is a millisecond *earlier* than
what the service holds. For a "strictly newer than the cursor" query that is not a rounding detail: every document
written in the cursor's own millisecond is, to the query, newer than the cursor, so it comes back on every round until
something later moves the cursor. A batch of marks written together is exactly that case, and each round is billed for
all of them.

- **A timestamp the service gave you is kept as the string it gave you** (`timestampValue`) and sent back unchanged when
  it is the boundary of a query. `Date.parse` and `toISOString` are for deciding order or for adding or subtracting a
  span (the look-back goes back two minutes on purpose, so a lost millisecond cannot matter there); they are never in
  the path of a value handed back to the service as an exact edge.
- **A cursor that is slightly low is safe and one that is slightly high loses data.** Rounding that can only go down
  re-reads a document that de-duplication discards; rounding that can go up skips one. Say which way a conversion
  rounds before it is used on a cursor.
- **Give the fake service the precision of the real one.** A fake that stamps whole milliseconds would have passed this
  bug; QA's numbers its writes in growing microseconds.
- **Read a cost figure for what it covers.** 17,086 to 5,521 came from six fixes in one commit; do not quote it as the
  price of the precision loss alone.

Related: a cursor moves only on a whole successful round ([[v6-a-failed-read-must-record-its-attempt]]).
