# UM · Builder — session log

Newest entry on top. Each entry: what, shas, what is needed from the owner, any owner's-PC line written out in
full. Committed on `dev` after every entry; chat is a copy. The last entry before a hand-over is the hand-over
(state, hashes, open items, what a successor would get wrong untold). This file has one writer: this session.

## 2026-11-08 — Read-cap slice: drawing signed, tests first, no product code

- Worktree `.claude/worktrees/um-builder-read-cap`, branch `um-builder-read-cap` cut from dev @ ff2869a,
  dev merged in at 5587508. Tip 301dd06.
- Drawing `docs/design/v6-read-cap/` (0b1c73f, 5d77635, 0b6fdab words settled with Design, 7a3cd37 reading
  record groups) — Design signed. Tests failing on purpose: aa54dd2 (core/read-cap.test.ts, snapshot,
  events, reader). Field names: diag.held/limit, ReadResult.capped, AccountSnapshot.capped (undefined =
  unknown, null = reached the end), ReadEvent.capped. Build list carries help/line.md and help/lost-login.md.
- Waiting on Q1. `npm install` in the worktree after QA's runs end.
