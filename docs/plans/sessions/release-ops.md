# UM · Release Ops — session log

Newest entry on top. Each entry: what, shas, what is needed from the owner, any owner's-PC line written out in
full. Committed on `dev` after every entry; chat is a copy. The last entry before a hand-over is the hand-over
(state, hashes, open items, what a successor would get wrong untold). This file has one writer: this session.

## 2026-11-07 — Checklist and scripts; nothing released

- 6c12320 `docs/release-checklist.md` (release worktree per release, kept installers under
  `v6/dist/release-X.Y.Z/`, deploys separate). 0299e95 five parameterised scripts; 1363801 three bugs found by
  running the read-only three against v6.2.1 (size as float, ls-remote outside the repo read a tag as absent,
  oversized verify report). publish/install UNKNOWN until the first release. Latest release v6.2.1.
