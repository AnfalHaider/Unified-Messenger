# UM · Release Ops — session log

Newest entry on top. Each entry: what, shas, what is needed from the owner, any owner's-PC line written out in
full. Committed on `dev` after every entry; chat is a copy. The last entry before a hand-over is the hand-over
(state, hashes, open items, what a successor would get wrong untold). This file has one writer: this session.

## 2026-12-09 (later) — Phase A done: 9589a8c, v6.3.0; waiting for the runs and the owner's word

- **9589a8c** on `dev`: `v6/package.json` 6.2.1 → 6.3.0 and the CHANGELOG entry (six bullets). `npm run release:notes
  v6.3.0` proof: six one-line bullets, 1790 characters, nothing wrapped. Tip when I committed: fd44a97 + this commit;
  R1 was merged as acc4d3f. No `cloud/` or `site/` change, so no deploy and no `rules:test`.
- **Decision (Chief of Staff):** `package-lock.json`'s own `version` field has read 6.0.0 since the first v6
  release and stays as it is for 6.3.0, like every earlier release; checklist A4 and A7 corrected to say so.
  **For the improvement plan's Phase 4 list:** align package-lock's own version field once, deliberately.
- `v6/tests/smoke.spec.ts` carried 93 uncommitted lines in the shared checkout: QA's F5 in progress; I did not
  stage or touch it. QA's two runs will be on F5's commit on top of 9589a8c, which differs from mine by the test
  file only; B4 checks the tip QA names against `dev`.
- Waiting for Chief of Staff's three texts (QA's two run summaries, Design's "R1 SIGNED at 06ab317, no drift left")
  to put in front of the owner with the request for "release v6.3.0" in this chat. Owner's-PC lines: none.

## 2026-12-09 — Re-briefed under the playbook; R18 prepared, nothing released

- Start ritual done (AGENTS.md roster, board R6/R18, this log, the checklist and `scripts/ops`). State: v6.2.1 is
  the latest release; `main` = `origin/main` = 50f8605; `dev` efc016b is 81 commits ahead (docs, QA's test fixes
  77ce76b and e1a2224, my scripts; nothing customer-visible); `v6/cloud` and `v6/site` untouched on `dev` and on
  `um-builder-read-cap` (06ab317), so no deploy and no `rules:test`. The branch lacks 32 `dev` commits, so Chief of
  Staff's merge is a merge commit; `main` stays an ancestor of `dev`, so the release itself is a fast-forward.
- Version proposed and accepted by Chief of Staff: **v6.3.0** (R1, the read-cap mark, is a visible feature). The
  CHANGELOG entry (six bullets, from Design's README table and Builder's commit bodies) was sent to Chief of
  Staff and accepted as written; Design's strings ("Read limit", "Needs you") and the saved-list reader following
  the Settings limit (`whatsapp-idb.js`, max + 1 rows) confirmed true on the signed tip. **Not yet written to the
  repo**: Phase A (bump to 6.3.0, the entry, `release:notes` proof) waits for Chief of Staff's word after the merge.
- `docs/release-checklist.md` folded with the playbook: A0 (Chief of Staff's word first), the docs-commits rule,
  the run summaries and sign-off line as texts Chief of Staff hands over for the owner's message, and G2–G4 (the
  record in the repo, the Librarian's question, Chief of Staff's installed-copy check as the last step).
- Needed from the owner: nothing yet. The word, "release 6.3.0", is typed here with QA's two run summaries and
  Design's sign-off line in the same message. Owner's-PC lines: none written.

## 2026-11-07 — Checklist and scripts; nothing released

- 6c12320 `docs/release-checklist.md` (release worktree per release, kept installers under
  `v6/dist/release-X.Y.Z/`, deploys separate). 0299e95 five parameterised scripts; 1363801 three bugs found by
  running the read-only three against v6.2.1 (size as float, ls-remote outside the repo read a tag as absent,
  oversized verify report). publish/install UNKNOWN until the first release. Latest release v6.2.1.
