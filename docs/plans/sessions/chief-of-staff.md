# UM · Chief of Staff — session log

Newest entry on top. Each entry: what, shas, what is needed from the owner, any owner's-PC line written out in
full. Committed on `dev` after every entry; chat is a copy. The last entry before a hand-over is the hand-over
(state, hashes, open items, what a successor would get wrong untold). This file has one writer: this session.

## 2026-11-09 — Playbook adopted; board and session logs created

- Owner: "Yes, adopt it" (the Session Family Playbook, with the eight changes for this project listed in the
  roster section of AGENTS.md). Board at `docs/plans/BOARD.md`; one log per session here; the register stays
  the Librarian's. Re-briefing the seven existing sessions with the full rules rather than restarting them.
- State inherited: `dev` 22 docs commits + 77ce76b ahead of `main` (50f8605 = origin). Builder's branch
  `um-builder-read-cap` @ 301dd06 holds the signed drawing and failing-first tests. Q1–Q11 open on the board.
## 2026-11-29 — The owner's two problems become R8, R9, R10 and Q12; Researcher assigned

- Discussion with the owner, one question at a time: managers reply from the same branch account (phone or
  app) and their PCs show replied while the owner's PC shows pending, persistently; the owner has all twelve
  accounts signed in, managers only theirs. Reports after days off show unrecorded days as 0%.
- Owner 2026-11-29: "yes, put Researcher on it, i want the application refined, tested, and seamless."
  Researcher briefed: stale/failed reads per account from app.log and the snapshot code path (R8), plus R4
  (marks-sync 429), read-only, one note under docs/research/. R9 (reports gaps, back-fill of reply times),
  R10 (chart labels) and Q12 (each PC honest vs owner as source of truth) added to the board.
- Nothing landed on dev between 2026-11-09 and today; dev is 27 commits ahead of main (50f8605).
## 2026-11-29 (later) — Intermittent use is the principle; R12, R13 added; Researcher's R8/R4 facts in

- Researcher (2c24228): the owner's app ran ~75 min in 14 days; within a run reads are healthy and the
  pages current; the marks sync lists the whole collection every 2 min from every PC and has pushed once in
  its life (1,053 × list 429 against the 50,000 reads/day free quota). Owner: no PC is on all day, and the
  app is to be designed around intermittent use (Q14). R9 becomes central (back-fill); R12 startup honesty
  and R13 the sticky verdict added. Q13 (privacy widening for R11) still open.
## 2026-12-07 — wacrm and the Cloud API route: R14 researched before Q16; R11 paused

- The owner asked how github.com/ArnasDon/wacrm could be incorporated (a web-fetch read: MIT, Next.js +
  Supabase, official WhatsApp Cloud API, sends, hosted database, affiliate-linked paid hosting). My first
  answer — different product class, close with a note — was too quick: the owner pointed out it would solve
  the sync problem outright (one always-on server by webhook), which is true. Owner: "research first",
  leaning to replacing the whole WhatsApp module with it. R14 and Q16 on the board; R11 paused; Researcher
  briefed for the migration-and-cost analysis with sources and dates.
## 2026-12-08 — Owner shutting down; where to resume

- R1 (read cap) is on `um-builder-read-cap` @ 06ab317, worktree `.claude/worktrees/um-builder-read-cap`, tree clean,
  typecheck 0, node --test 413/413. Sign-offs: Design signed at 06ab317 (a4d3086), Librarian "applied, with one fact
  added" (3c0200f; lesson df07014), Chief of Staff diff read done, merge-tree clean against dev. **Open:** QA's two smoke
  runs on 06ab317 — run 1 was in progress when the owner shut down; both runs must be re-done from the start. Then
  merge into dev, add the sha to roadmap §5.10, QA lands its F5 smoke test on dev, R18 goes to Release Ops.
- Plan v1 (19bf8f0) waits on the owner's approval (R16); Q21 (start with Windows) open; Q15's port lines wait for an
  evening the owner chooses. Researcher, Design, Builder, Librarian idle; Release Ops and Hotfix need waking under the
  playbook when R18 starts.
