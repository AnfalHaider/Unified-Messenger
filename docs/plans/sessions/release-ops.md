# UM · Release Ops — session log

Newest entry on top. Each entry: what, shas, what is needed from the owner, any owner's-PC line written out in
full. Committed on `dev` after every entry; chat is a copy. The last entry before a hand-over is the hand-over
(state, hashes, open items, what a successor would get wrong untold). This file has one writer: this session.

## 2026-12-09 (closed) — R18 DONE: v6.3.0 released, installed and seen live; standing by

- **R18 is DONE on Chief of Staff's word (board row, 3f9ea17).** G4 is complete: the installed 6.3.0 MATCHES, the
  startup is logged, and Researcher read the live `read` lines (61b60d4): `b87bf7cd chats=1000 limit=1000
  held=2390`, `6c604e13 1000 / 1000 / 1143`, `de1b5592` 914 uncapped with no `held`; on the saved-list fallback `limit`
  is set and `held` empty, as designed. So QA-R1-10 is no longer UNKNOWN.
- **The release, in one place:** `main` and tag `v6.3.0` at b25df00 (annotated, object a2e0bc9); installer 144,720,330
  bytes, SHA256 F48036C4…25A4; published through `release-publish.ps1`; E1–E6 PASS; `release-install.ps1` and
  `release-verify.ps1` worked on the owner's PC. Evidence and reports: `v6/dist/release-6.3.0/` (gitignored).
- **Lesson written (G3):** `v6-a-path-argument-with-a-space-is-cut-by-start-process-and-the-write-lands-outside-the-project`
  (`mem.ps1 check` OK). Other things this release taught, already in the checklist and README rather than a lesson of
  their own: release the commit QA's second run named, not whatever `dev` is by then; leave a worktree's folder
  before removing it; the project folder's name has a space, so any path handed to another program is quoted.
- **Still UNKNOWN:** `release-install.ps1`'s fixed Inno log (not re-run) — closes R6 when the next install's report says
  `inno.log: present`. **Nothing waits on the owner.** No owner's-PC line is outstanding.
- **Standing by.** The next release carries Phase 1 of the improvement plan, weeks away; it starts with Chief of
  Staff's word that the work is merged into `dev` (A0). `main` is b25df00 and `dev` is ahead by docs only, which the
  next release carries.

## 2026-12-09 (after G4's first half) — release-install.ps1 worked; its inno.log defect found and fixed

- Chief of Staff ran G4's first half: install 6.2.1 → 6.3.0, SHA256 equal, `verify` MATCHES, startup 13:43:46Z. They
  noted `inno.log` was not in K and that "running before: 0" (the app had not run since 29 Nov, so the quit race was
  not exercised). Both are fixed in `scripts/ops/release-install.ps1` and **not re-run: UNKNOWN until the next install**.
- **Cause of the missing log:** K's path contains a space ("Unified Messenger"); `Start-Process -ArgumentList` with
  separate elements does not quote them, so Inno read `/LOG=D:\Projects\Unified` and wrote its log to a file named
  `D:\Projects\Unified` (37,638 bytes, 18:43:46), **outside the project**. I found it, checked its first lines (Inno Setup
  6.7.3, our downloaded Setup's path, "Installation process succeeded."), and moved it into K as `inno.log`. Nothing
  else was written there. The argument is now one string with the log path quoted as Inno documents it; the report
  says `inno.log: present, N bytes` or `MISSING`, warns about files written in `D:\Projects` in the last ten minutes,
  and states whether the quit race was exercised. The other `Start-Process` calls are the September originals,
  whose paths had no spaces.
- `git worktree prune` run from the main checkout; `git worktree list` shows the main checkout and Builder's only.
- Left to others: the live `read` line with `limit` and `held` (Researcher), and R18's move to DONE (Chief of Staff).

## 2026-12-09 (release) — v6.3.0 published; installed-copy check (G4) is Chief of Staff's and still open

- **The word:** the owner typed "release v6.3.0" in this chat with the three texts pasted in the same message (first
  attempt without them was refused). QA run A on `dev` @ fecbb25 "1 skipped, 37 passed (13.1m)"; run B on `dev` @
  b25df00 "1 skipped, 37 passed (9.4m)"; typecheck 0; node 413/413; Design "R1 SIGNED at 06ab317, no drift left."
- **Release commit: b25df00**, the tip run B ran on, pinned deliberately: `dev` had moved on to docs-only commits
  (v6/ identical, `git diff b25df00..dev -- v6` empty), but only b25df00 is exactly what was tested. `main` was
  fast-forwarded to it from a release worktree (`.claude/worktrees/um-release-6.3.0`, 50f8605 → b25df00), no force.
  Tag `v6.3.0` is annotated (object a2e0bc9, peeled b25df00). Both pushes ran through `Win32_Process`.
- **Gate in the worktree:** `npm ci` exit 0; typecheck exit 0; `npm test` 413 pass, 0 fail; `npm run dist` exit 0
  ("EnableCookieEncryption and OnlyLoadAppFromAsar on"); installer ProductVersion 6.3.0.
- **Installer:** 144720330 bytes, SHA256 F48036C45DA6B0EF161AF62F5847FE364E83B4B05B0C02B72A0227DFB06425A4, kept in
  `v6/dist/release-6.3.0/` with the notes, `latest.json` and every report (preflight, push, publish, proof, e5).
- **Published:** `release-publish.ps1` exit 0 — https://github.com/AnfalHaider/Unified-Messenger/releases/tag/v6.3.0
  (not draft, not pre-release, the one asset, `--verify-tag --latest`). **The script's first real run: worked.**
- **Proof (E1–E6), `release-proof.ps1`: all PASS.** Latest is v6.3.0; asset 144720330 = the kept build; v6.2.1
  still holds its own 144606267 (sizes differ); body is six one-line bullets. **E5**, the app's own `readRelease`
  on the real JSON: from 6.2.1 and from 6.2.0 → offers 6.3.0 with that URL and 6 bullets; from 6.3.0 → nothing.
- **Preflight before it:** auth OK, v6.3.0 not a tag or release, v6.2.1 Latest and 144606267 bytes on record.
- **Not on `main`:** the docs commits after b25df00 (my G2 commit and others); the next release takes them. Local
  `main` = `origin/main` = b25df00. No deploy: `cloud/` and `site/` did not move.
- **Worktree:** `git worktree remove` removed the registration then failed on a file (Permission denied; my own
  shell's working directory was inside it); the folder was deleted by hand and `git worktree list` shows only the
  main checkout and Builder's. Note for the checklist: leave the worktree's folder before removing it.
- **Still UNKNOWN:** `release-install.ps1` (never run; Chief of Staff's G4 is its first run) and QA-R1-10 (the live
  `read` line with `limit` and `held`, read from the installed copy by Researcher). The release is not "done" until
  G4's report is in hand.
- **Needed from the owner:** nothing. **Owner's-PC line for G4 (Chief of Staff's):** install the uploaded asset and
  read `app.log`: `release-install.ps1 -Version 6.3.0` then `release-verify.ps1 -Version 6.3.0`, through
  `Win32_Process`; this ends and replaces the owner's running app.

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
