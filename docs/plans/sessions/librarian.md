# UM · Librarian — session log

Newest entry on top. Each entry: what, shas, what is needed from the owner, any owner's-PC line written out in
full. Committed on `dev` after every entry; chat is a copy. The last entry before a hand-over is the hand-over
(state, hashes, open items, what a successor would get wrong untold). This file has one writer: this session.

## 2026-12-09 (evening) — Release Ops' G3 hand-off: R18 closed on the register

- Asked "log and lesson written?" by Release Ops at the v6.3.0 hand-off; answered yes after reading `f50dae0`, the
  lesson body (cost, evidence, rule; both links resolve) and `mem.ps1 check` (CHECK OK).
- Register: R18 closed with `b25df00`, `3f9ea17`, `f50dae0`; R6 narrowed to the Inno log path, which stays UNKNOWN until
  the next install's report says `inno.log: present`; R2/R3 reworded (`:142` still unexplained; two green runs stay the bar).
- Next: Builder's R20 hand-over: ask "log and lesson written?", then sign the lessons-applied line against its final tip.

## 2026-12-09 (later) — Q22 recorded, R20 lessons sent to Builder, 6.3.0 on the register

- Decisions trail: "Yes, build it", 2026-12-09, the Phase 1 drawing (board Q22, row R20, `361cb6b`), relayed by Chief of
  Staff; I have not read that chat. Register committed, then the Q21 row's column count fixed in a second commit.
- Register: R18 now reads published (`main` `b25df00`, tag `v6.3.0`, Release Ops' `173cfdd`), installed on the owner's PC,
  closing when Researcher confirms the live read lines; R20 is the Phase 1 build; R15 and F5 closed earlier in the day.
  Q21 carries Chief of Staff's fact that the app had not run on the owner's PC from 29 Nov to the 6.3.0 install.
- Sent UM · Builder, at its task start, ten lessons (the seven sent to Design plus the gate, fixture-shape and
  failed-read-attempt lessons; each body read) tied to the R20 items, with Q12, Q14, Q22 and Q13 as context.
- Next: ask Builder "log and lesson written?" at hand-over and sign the lessons-applied line against its final tip.

## 2026-12-09 — R16 approval recorded, register refreshed, Phase 1 lessons sent to Design

- Decisions trail: "Yes, approve it", 2026-12-09, improvement plan v1 (board R16, `b54a421`), typed in the Chief of Staff
  chat and relayed; I have not read that chat. Register committed as `2b3ea36` (pathspec; the working tree's
  `v6/tests/smoke.spec.ts` is QA's F5 and was left alone).
- Register now: R1 closed with evidence (merge `acc4d3f`, sign-off `3c0200f`, lesson `df07014`); R16 closed; the Builder
  usage-limit risk closed; R18 is in flight with Release Ops (`9589a8c`, nothing released; the owner's "release v6.3.0"
  is not yet asked for); F5 is QA's smoke test for the read-cap slice, uncommitted in the shared checkout; Q21 and the
  Phase 1 drawing approval added to what waits on the owner; the lockfile-version alignment (Phase 4) added as promised.
- Sent UM · Design, at its task start, seven lessons (each body read) with where each bites in Phase 1, plus Q12 and
  Q14 verbatim and Q13 as context. No answer yet.
- Next: ask Design "log and lesson written?" at its hand-over; sign the lessons-applied line against the built Phase 1
  screens; the daily waiting-on list goes to Chief of Staff whenever something changes hands.

## 2026-12-08 (later) — R1 lessons sign-off closed: applied, with one fact added in the slice

- Final tip `06ab317` on `um-builder-read-cap`, read in the diff against `1578cd8` (I ran no tests; Builder's log pastes
  typecheck 0 and `npm test` 413/413, QA's two runs on the tip are the last gate). The miss is closed: `capFact` in
  `core/read-cap.ts`, one fact per capped account in `core/assistant-summary.ts` under its location, and every
  "nobody"/zero fact withheld while any account is capped, with three tests (a capped account gets a fact and its
  location is never told "nobody is waiting"; no zero fact while any is capped; an unknown cap adds none). `line.jpg` is
  in and Design signed. Builder noted the one thing left undecided: the withholding is global, not per location.
- "Log and lesson written?" sent to Builder. Its slice log is the top of `docs/plans/sessions/builder.md`.

## 2026-12-08 — Re-brief, R1 lessons check, register audit, digest, three lessons

- Woken by Chief of Staff (the 9 Nov re-brief was cut by the usage limit); start ritual run, rules restated in one
  paragraph, no second confirmation. Four docs commits and three lesson files, each its own commit, none pushed.
- R1 sign-off sent to Chief of Staff against `1578cd8` on `um-builder-read-cap` (read-only; I ran no tests): nine
  lessons applied, one gap (`line.jpg`, which Design has since ruled joins the set), one miss (the assistant's facts in
  `core/assistant-summary.ts` do not name a capped account while saying "nobody is waiting"; Chief of Staff rules
  whether it is added in R1 or becomes its own row).
- `434bd91`: the register audited against the board: every line a board row or question, three owner questions that
  sit in logs with no board question listed for Chief of Staff, the owner's answers of 29 Nov and 7-8 Dec in a
  decisions trail with their words and dates, and the closed lines with evidence.
- `b1455ac`: the digest entry for 29 Nov to 8 Dec in `docs/memory/claude/log.md`. `mem.ps1 check` before it: CHECK OK.
- Lessons: `5281263` (the whole-collection poll and the free quota, R4), `02ffbe6` (a figure in a help picture must
  survive the shoot), `acd993e` (re-read and diff a shared file before committing it; the duplicate R8 rows). The third
  rests on the duplicate rows in git; the sweep-in commit Chief of Staff described is not in the repository as far as I
  could find, and the lesson says so. `check` after them: CHECK OK, 122 lessons.
- Open for me: ask "log and lesson written?" of Builder at the R1 hand-off; send each working session the lessons and
  decisions that apply at its next task start. Nothing needed from the owner.
- What a successor would get wrong untold: the register is now an index into the board (no line without a row or a
  question); the owner's words in it were typed in the Chief of Staff chat and relayed, never read by this session.

## 2026-11-07 — Register, hand-overs, lessons

- b6151a0 register rewritten; Review's hand-over logged. b104950, d5bb48b (owner words as relayed; the
  superseding lesson v6-the-quit-helper-has-57-call-sites-across-37-tests), 9a5753d, fb60f89 (§5.11). 119
  lessons, CHECK OK. Owns `docs/plans/pending-register.md` and `docs/memory/claude/log.md` (digest).
