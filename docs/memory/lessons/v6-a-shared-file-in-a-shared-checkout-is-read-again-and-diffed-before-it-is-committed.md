---
id: v6-a-shared-file-in-a-shared-checkout-is-read-again-and-diffed-before-it-is-committed
date: 2026-12-08
agent: claude
title: In a checkout several sessions write to, a shared file is read again just before an edit and its diff is read before a commit, or the commit carries another session's half-finished lines
triggers: [BOARD.md, shared file, shared checkout, collision, duplicate row, two R8 rows, git add, git commit, another session's edits, uncommitted edits, one row at a time, claim a row, git diff before commit, pathspec, git commit -- file, session logs]
files: [docs/plans/BOARD.md, docs/plans/pending-register.md, docs/plans/sessions/chief-of-staff.md, docs/plans/sessions/researcher.md]
cost: On 2026-11-29 the board carried two rows with the same id (R8), written the same day by two sessions; one had to be removed by hand and its result folded into the other (0925731). Chief of Staff also reports a board commit that carried another session's edits with it (its "board collision"). In a checkout with seven writers, one file is the ledger of who owns what, so an error in it misleads every session that reads it.
evidence: git log docs/plans/BOARD.md. 271abf3 (Chief of Staff, 2026-11-29) added row R8 "Two PCs disagree..." and 2c24228 (Researcher, the same day) added a second row beginning "R8 The owner's PC shows chats pending that a manager's PC shows replied", with the research result in it; 0925731 "board R8 - the Researcher's duplicate row removed, the result folded into Chief of Staff's R8 state line (271abf3)". The duplicate row and its removal are in the repository. That a commit also swept in another session's uncommitted lines is Chief of Staff's report, relayed to the Librarian on 2026-12-08; the Librarian did not find the commit and does not claim one. Same practice kept by the Librarian: `git commit -m ... -- <paths>` for its own files only, and `M v6/tests/smoke.spec.ts` (QA's, uncommitted) left alone in the same working tree on 2026-11-07.
status: live
---

**What happened.** `docs/plans/BOARD.md` is the one list every session edits, "one row at a time" as a plain docs
commit on `dev`, and all of them edit the same working tree. Two sessions added a row for the same piece of work
within the same day; the repository then held two R8 rows. It does not record why the second writer did not see the first, but the usual cause is writing from the board as last read.
Separately, a commit of the board took more than its author's lines, because `git add <file>` stages the whole file
as it stands on disk, including another session's edits made since the last commit.

**The rule, for any file more than one session writes** (the board, the register, `AGENTS.md`):

1. **Read it again immediately before editing it**, not at the start of the task: `git log -3 -- <file>` and a
   look at the row you are about to add or change. If the id already exists, update that row; never add a second.
2. **Claim by the id the board already holds**, and put the work's result in that row's state, not in a new row.
3. **Commit with a pathspec**, `git commit -m "..." -- <your files>`, so nothing else already staged rides along;
   and read `git diff -- <file>` before committing a shared file: every hunk in it must be yours. A hunk you did not
   write is another session's work in progress; leave it out (`git add -p`) or wait.
4. **After the commit, read `git show --stat`** and confirm it names only the files you meant to change.
5. **Never revert or reformat a shared file wholesale** to "clean it up": the Librarian keeps the board tidy by
   editing single rows, one commit each, with the row id in the message.

**Why it matters more here than on a normal team.** The sessions edit without a lock, mostly from what they last read, and a session cut off by a usage limit resumes from its log, not from the file. The
repository is the only thing they share, so its shared files must be small enough to re-read and strict enough
(one row, one id, one owner) that a second writer can see at a glance that the row exists.
