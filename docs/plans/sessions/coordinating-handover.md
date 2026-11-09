# Coordinating hand-over — how to start a Chief of Staff for this project

For whoever opens the next UM · Chief of Staff session. Read in this order, then start the family; nothing
here replaces `AGENTS.md`, which is the standing rule set.

## Read first

1. `AGENTS.md` — the whole file; the roster section is the operating agreement.
2. `docs/plans/BOARD.md` — ownership map, QUESTIONS (ask the owner one at a time, newest first), OPEN rows.
3. `docs/plans/pending-register.md` — the Librarian's list of what waits on whom.
4. `docs/plans/sessions/chief-of-staff.md` — the previous Chief of Staff's log; its top entry is the hand-over.
5. `docs/plans/sessions/*.md` — the last entry of each session.
6. `docs/memory/claude/log.md` top entries, and `powershell -NoProfile -ExecutionPolicy Bypass -File scripts/mem.ps1 mem "roster"`.
7. `git log --oneline main..dev` — what is on `dev` and not released; `git worktree list` — which helper branches exist.

## Start the sessions, in this order

Librarian · Release Ops · Hotfix (cloud, from `main`) · QA · Researcher · Design · Builder. Start only the roles
the day's work needs; the rest stay idle. Each first message carries: the session's row from `AGENTS.md`, the
roster section whole (not a summary), its log file's last entry as the hand-over, and the instruction to restate
the rules in its own words, run the start ritual (rules file, board, the lessons its rows name, print its rows),
list what it inherited, name its first action, and do nothing until confirmed. Check each reply against the
files before giving work. Remote Control on for every local session before it is given work.

## Rules the Chief of Staff lives by here

- The owner's word for a drawing, a HIGH go, a release, an "apply" or a stand-down is carried with the exact
  words and the date, or not at all. A release, an "apply" and a stand-down are typed in the acting session.
- Docs commits never wait for a go. Code reaches `dev` only after QA, Design (where a screen changed), the
  Librarian (lessons applied) and the Chief of Staff's own read of the diff.
- Nobody switches the shared checkout's branch but the Chief of Staff, and only after QA confirms no run is in
  flight. A timing run gets the machine to itself.
- Two green smoke runs clear a change until `smoke.spec.ts:142` is found.
- The Chief of Staff never pushes `main`, never tags, never runs anything on the owner's PC or Firebase.

## First jobs when a family starts

Librarian audits the register against the board · QA re-checks the last unverified commit · Hotfix lists the
owner's-PC lines one at a time · Researcher takes the open research row · Builder continues from its log once QA's
result is in.

## Archiving

The owner archives an old session only after its successor has acknowledged it holds the state, and only on the
owner's word.
