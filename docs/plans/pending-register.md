# Pending register

Kept by UM · Librarian for UM · Chief of Staff. From 2026-12-08 the register is an index into `docs/plans/BOARD.md`:
every line names a board row or a question (Q#, R#), or it is struck below with its evidence. Words the owner typed are quoted
in the decisions trail, with the date and the chat they were typed in; every one was typed in the Chief of Staff
chat and carried here by Chief of Staff, so this session has not read the chats themselves.

Audited 2026-12-08 by the Librarian against the board at `b71ea97`, and brought level with the board at `4684119` (Q19, Q20, R18, R19 added by Chief of Staff from the audit) and the session logs under `docs/plans/sessions/`. Refreshed 2026-12-21 at `9be8d6c` (Q19, Q23, Q24, R4, R20); before that 2026-12-09 at `361cb6b`: R1 merged (`acc4d3f`), R16 approved, 6.3.0 published (`b25df00`), the Phase 1 drawing approved (Q22) and the build (R20) started.

## Waiting on the owner

| Board | What | Where it is decided |
|---|---|---|
| Q5 | `SessionStart` wiring for `.claude/hooks/sync-claude-md.sh` in `.claude/settings.local.json` (an agent may not edit it: self-modification) | owner, by hand or `/update-config` |
| Q6 | Roadmap §5.10(a): raise the WhatsApp read cap to 1,500 for one pass — one press of + under Settings › Reading on the owner's PC | owner's PC |
| Q7 | Roadmap §5.11: sign in on the three Google pages in the app. Owner 2026-11-29: "Not yet"; stays open, ask again when the owner raises reviews. | owner's PC |
| Q8 | Roadmap §5.9: Meta's API for Instagram and Messenger — start Business Verification, look at Messenger volume, then decide | owner |
| Q9 | Roadmap §5.3: holiday dates (none recorded; the reply clock runs through every public holiday) | Settings › Opening hours |
| Q10 | Roadmap §5.2 and §5.7: the old Co-Authored-By trailers; the v5 history import into Reports. Recommendation: leave both. | owner |
| Q17 | A fifth shared mark, *assigned to*, built with R11 once the marks sync (R4) is fixed | owner |
| Q24 | Approve the sync line's drawing (Settings and Needs you: last sync succeeded, refused, unreachable; `docs/design/v6-phase3-sync/`, 24 pictures). Open on the board 2026-12-21. Recommendation: yes | owner, relayed by Chief of Staff |
| R4 deploy | Phase 3's live deploy, after QA's checks, the merge and the owner's go: the composite index alone first (wait for READY), then the rules. Written out before and logged after (AGENTS.md boundaries); not yet asked | owner |
| Q20 | May a manager's `app.log` be read the same way as the owner's, and may the A.5 check run on the owner's PC at the next disagreement between PCs? Recommendation: the check yes (Q18); a manager's log only with that manager's consent | owner |
| Q21 | Start with Windows, hidden to the tray, switchable, on every member's PC (audit LC5; Phase 0 and Phase 1 of the improvement plan name it). Recommendation: yes, with a Settings switch. Fact (Chief of Staff, 2026-12-09): the app had not run on the owner's PC from 29 Nov until the 6.3.0 install | owner |

## Standing checks added to the session check lists

Each is one line a session adds to its own sign-off method; the lesson holds the reason.

| Since | Check | Whose | Lesson |
|---|---|---|---|
| 2026-12-21 | Every media query the branch adds or moves is a width to render: one pixel under and at it, and at 1280 and 1366, as well as the drawing's widths (1440, 1100). The window buttons' positions are read in the render, not only the text. A sign-off says which widths it covers | UM · Design (built-screen sign-off) | `v6-every-breakpoint-the-code-adds-is-a-width-to-render-on-both-sides` |
| 2026-12-21 | The same widths in QA's screen walks and acceptance lists for any slice whose diff touches `tokens.css` or a `@media` | UM · QA | same |
| 2026-12-21 | A diff reader (Chief of Staff, the Librarian) names each new or moved media query, with file and line, to Design and QA at the hand-over | UM · Chief of Staff, UM · Librarian | same |
| 2026-12-21 | A weekday, month or date in a smoke test's expected text is computed from the clock the test seeded, with the screen's own formatting; a literal only where the test fixes the clock. A failure with no product change is first checked against the weekday it ran on | UM · QA | `v6-a-test-writes-the-day-it-expects-from-the-clock-it-seeded-never-as-a-literal` |

## Waiting on a session

| Board | What | Session |
|---|---|---|
| R2, R3 | `smoke.spec.ts:142` is still unexplained (it passed in QA's R1 runs, cause not found); the `:2095` fix landed (e1a2224); two green runs stay the bar | UM · QA |
| R6 | `release-publish.ps1` ran for the first real release (v6.3.0, proofs E1–E6 PASS); `release-install.ps1` ran, but its fixed Inno log path (`2f1e3fa`) is UNKNOWN until the next install's report says `inno.log: present` (Release Ops, 2026-12-09) | UM · Release Ops |
| R20 | Phase 1 build on `um-phase1-honesty`: the Librarian's lessons line was signed at `2549fd0` and **carries to `b746ba3` and to the merge tip `cd1db1c`** (2026-12-21; read `git diff 2549fd0 b746ba3` and `git diff b746ba3 cd1db1c`, below). QA signed `b746ba3` (typecheck 0, node 555, full run 43 passed / 2 skipped, axe 0) and Design's sign-off carries (`37c513c`). The four help pictures and the "Target 15 min" label are built (they were open at `2549fd0`). **Merged into `dev` as `5976d65`; two green gate runs (QA Group 5, `0d4e4ff`: typecheck, node 555/555, smoke 43 passed / 2 skipped, 767 s each).** Left: Release Ops asks for the release word (the owner types "release <version>" in Release Ops, with QA's two runs and Design's sign-off pasted in the same message); "log and lesson written?" for Phase 1 is answered by Builder, QA and Design (2026-12-21): all three logs are written, and eight lessons came out of their answers (below in the Librarian's log). QA says `smoke.spec.ts:142` did not show in four consecutive green runs (43 passed each) and is still unexplained; it stays on QA's list as the relaunch race | UM · Release Ops, owner, UM · QA |
| R4 | Phase 3a and 3b built on `um-phase3-sync` (HIGH; owner's go Q19, 2026-12-20): the Librarian's lessons and privacy line is signed at `2695d3c` and **carries to the fix tip `24e9222`** (2026-12-21: the diff of `2695d3c..24e9222` read; no log line added or widened, none carries a key, name or message; no `cloud/` change; QA's fakes only, no real address; the refusal wording says what happened and does not claim a connection fault; the 6-hour full read still bounds how long a late-visible mark can be missed). Left: QA's checks (`docs/plans/r4-acceptance.md`), Chief of Staff's merge, the deploy above, the screen after Q24. Merging both Builder branches conflicts at the top of `docs/plans/sessions/builder.md`: keep both entries | UM · QA, Chief of Staff, UM · Builder |
| R19 | Roadmap §5.9's Meta figure brought to R14's rate file (effective 2026-10-01), pointing at the research note | UM · QA |
| R17 | Test design: written, not run (`docs/plans/test-design-2026-12-08.md`). Open for Chief of Staff: who runs the owner's-PC start and stop lines; a second reader for the live tier's scrubber before any live run; step 0 (is the loopback port reachable from the agent shell?) is UNKNOWN until run | UM · QA, Chief of Staff |
| R8, R9, R12, R13 | Design's drawings from Researcher's notes (`docs/research/intermittent-use-2026-11-29.md`). R9 depends on Q15's depth measurement, answered "Yes, once"; no result is recorded yet. | UM · Design, UM · Researcher |
| R11 | Resumed after Q16. Researcher's remaining budget facts are open; the Q15 depth measurement waits on the owner's port. Blocked on R4's lane and on the privacy page and `site/site.test.ts` being re-pinned before any code | UM · Researcher → Design |

## Promised and not yet delivered

| Board | Promise | By |
|---|---|---|
| Phase 4 | Align `package-lock.json`'s own version field once, deliberately (Release Ops' 6.3.0 Phase A; carried by the plan in `2bf5c66`) | UM · Builder, in Phase 4 |
| R7 | A Reports/digest footnote for the read cap, only if the owner wants one; deferred by design | UM · Design |
| R5 | The title bar at 1100 (drawn before built); waits for the owner to want it | UM · Researcher → Design → Builder |

## Risks

| Board | Risk | Watched by |
|---|---|---|
| R2 | `smoke.spec.ts:142` is unexplained, so one green smoke run clears nothing; two are the bar (`v6-the-quit-helper-has-57-call-sites-across-37-tests`) | UM · QA |

| R4 | **Privacy wording, to do with R11's release (and before it):** Settings › Privacy (`v6/ui/screens/settings.tsx`) and `site/privacy.html` are to be reworded for what R11 sends (key, who wrote last, when), and `site/site.test.ts` re-pinned before that release (AGENTS.md, Q13). Phase 3 changes neither page: it adds one server write time (`writtenAt`) to the four marks' own documents, and the page's "nothing else about them goes" stays true. When it is reworded, name that time and say that an undone mark's put-back is cleaned up within hours, not minutes | Chief of Staff, UM · Builder |
| R4 | The put-back marks' clean-up now runs only on a full read (at launch and every 6 hours), where it ran every round; an undone mark, which carries the customer's number, stays in Firestore for hours longer than before. `site/privacy.html` says "a mark you undo is removed", which is still true, later | Chief of Staff |

## Decisions trail

What the owner typed, with the date. Each was typed in the Chief of Staff chat and relayed with the words and the
date (AGENTS.md: a drawing approval and a HIGH go are carried exactly, never inferred). The board holds the same
words in the Answer column.

| Date | Owner's words | Decides | Board |
|---|---|---|---|
| 2026-12-20 | "Yes, go" | The HIGH go for Phase 3a (SY10 and SY11, the safety fixes) and 3b (R4: the marks sync and the workspace check's 429 path), built on `um-phase3-sync`; nothing deploys on it | Q19, R4 |
| 2026-12-20 | "Yes, approve it" | Design's added state "First figures, loading" for the Phase 1 build: after a start, a read from the saved list or a store still filling shows every count with a "+", nothing is "caught up", no alert | Q23, R20 |
| 2026-12-09 | "Yes, build it" | The Phase 1 drawing, honesty on screen (`docs/design/v6-phase1-honesty/`, 15 boards, README word table with Design's five decisions and the integrity-failure rule) is approved; Builder builds it as drawn (R20) | Q22, R20 |
| 2026-12-09 | "Yes, approve it" | Improvement plan v1 (`docs/plans/improvement-plan-2026-12.md`) approved: Phase 0 finishes what is in flight; Phase 1 (honesty on screen) starts with Design's drawing, which the owner approves before any build; later phases follow their own questions (Q15, Q19, Q21). Recorded on the board at `b54a421` | R16 |
| 2026-12-08 | "you can use my local installation to test since it have whatsapp logged in, so the tests are realistic." | Tests may run against the owner's installation, under the guardrails as recommended (read-only through the debugging port the owner starts, after opening hours, counts and states only, nothing written under the owner's data folder, every live check written out before and logged after, no real-data picture in the repo) | Q18 |
| 2026-12-08 | "design tests accordingly" | The test design: three tiers | R17 |
| 2026-12-08 | "draft a detailed plan for improvement, including what we just discussed and sync" | The improvement plan | R16 |
| 2026-12-08 | "research the current application, identify all weaklinks and issues" | The application audit | R15 |
| 2026-12-07 | "ok, makes sense, and replacing seems like a bad idea. how can we improve our current module with it then?" | Stay on the phones; no pilot of the Cloud API route; R11 resumes | Q16 |
| 2026-12-07 | "Yes, analyze it … research first" (as recorded in Researcher's log) | The Cloud API route is researched before any decision | R14 |
| 2026-11-29 | "the app should be designed around intermittent use." | The principle: a reply-time ledger with a live view whenever someone opens it; every figure says what was and was not observed | Q14 |
| 2026-11-29 | "Yes, confirmed" (after the mechanism and the consequence were put to the owner) | The one privacy exception is widened once: in a workspace, each conversation's key, who wrote last and when may travel between members' PCs. Written into AGENTS.md the same day; the privacy page changes with R11's release | Q13 |
| 2026-11-29 | "Owner's PC rules", then "Yes, latest observation wins" | Per conversation, the most recent observation from any member's PC wins; no PC is the source of truth | Q12 |
| 2026-11-29 | "Yes, once" | One read-only page call per chat on the owner's running app, outside opening hours, counts only | Q15 |
| 2026-11-29 | "Yes, build it" | The read-cap drawing, as walked and signed by Design | Q1 |
| 2026-11-29 | "Yes, fix it" | The `:2095` test fix | Q2 |
| 2026-11-29 | "Yes, archive both" | UM · Review and UM · Testing (outgoing) archived | Q3 |
| 2026-11-29 | "Keep it" | The timing-hold protocol stands on the owner's word | Q4 |
| 2026-11-29 | "Not yet" | Google sign-in stays open | Q7 |
| 2026-11-29 | "Yes, adopt it" | Model routing: helpers on Sonnet, Chief of Staff on Opus | Q11 |
| 2026-11-29 | "yes, put Researcher on it, i want the application refined, tested, and seamless." | Research into disagreeing PCs and the marks sync | R8, R4 |
| 2026-11-09 | "Yes, adopt it" | The Session Family Playbook | roster in AGENTS.md |
| 2026-11-07 | the eight roles, Hotfix as a cloud session, Remote Control on every session, the boundaries (see the log, entries of that day) | The roster and the boundaries in AGENTS.md | — |

## Closed in this audit (2026-12-08), with evidence

| Was | Closed because |
|---|---|
| Approve the read-cap drawing | Q1 answered 2026-11-29, "Yes, build it" |
| One line from the owner on the hold/timing protocol | Q4 answered 2026-11-29, "Keep it" |
| Stand the outgoing Testing session down | Done; Q3 answered, both archived |
| Hotfix's one report | In `sessions/hotfix.md`, 2026-11-07: nothing to fix |
| QA's restatement; smoke run 1 of 2 | QA re-briefed 2026-11-29; the 2026-11-08 runs were red on the test's own race (`:549`, `:2095`, `:618`) and are superseded by R1's two runs |
| Landing change 6(b) | `77ce76b` |
| Docs true to what landed (header date, current release, `gh`, "mostly about v5", the `:142` bullet) | `f95b27a`; "plus one skipped" matches QA's 34 / 2 / 1 runs of 2026-11-08; line endings: `git ls-files --eol docs/revamp/roadmap.md` prints `i/lf w/lf`, nothing to normalise |
| Read cap: does the headline follow the location filter? | Design's decision (drawing README, "Scope", 2026-11-07); built and pinned by a test at 1578cd8 |
| Release Ops at the usage limit; the `scripts/ops` parameterised copies | `0299e95`, `1363801`; Q11 moved the helpers to Sonnet |
| Researcher at the usage limit; §5.11 | Researcher's note 2026-11-07; the owner line is Q7 |
| Title bar wraps at 1100 | R5 |
| Salon wording in the render library | `df7a985`, `b253350` |
| Three lessons from the month nobody had written | `5281263` (a poll that lists the whole collection, R4), `02ffbe6` (a figure in a picture must survive the shoot), `acd993e` (a shared file is re-read and diffed before it is committed) |
| Re-read Meta's per-message charge | R14 read Meta's own file (`bf728bc`); the roadmap text is board row R19 |

## Closed 2026-12-09, with evidence

| Was | Closed because |
|---|---|
| R1: Design's rulings at 1100 and dark; QA's acceptance checks A–F and two runs; the lessons-applied sign-off; Chief of Staff's diff read; the merge | Merged into `dev` as `acc4d3f`; board R1 DONE and roadmap §5.10 carry the sha (`fd44a97`); sign-off line "applied, with one fact added" is in `3c0200f`, the lesson in `df07014`. The two smoke runs that count now are R18's |
| "Log and lesson written?" asked of Builder at the R1 hand-off | Builder's slice log is written and it named the lesson, `v6-a-read-completeness-mark-must-reach-every-surface-that-says-nobody` (`df07014`) |
| Risk: Builder stopped once by the usage limit with the pictures uncommitted | The branch was read in the diff, not trusted; merged after the Chief of Staff diff read |
| R16: v1 of the improvement plan, and the owner's approval | v1 `19bf8f0`; approved 2026-12-09, `b54a421` |
| R15: the application audit | Done at `27859c5` (about 120 weak links in 11 areas, evidence and the ranked ten); board line and Researcher's log committed with it |
| R16 Phase 1: the drawing approval | Q22, "Yes, build it", 2026-12-09 (`361cb6b`) |
| R18: release v6.3.0 | Published and installed: `main` and tag `v6.3.0` at `b25df00`, E1–E6 PASS, the owner's PC 6.2.1 → 6.3.0, the cap mark seen live on a real account (QA's note `61b60d4`); board row DONE at `3f9ea17`; Release Ops' log and lesson at `f50dae0` |
