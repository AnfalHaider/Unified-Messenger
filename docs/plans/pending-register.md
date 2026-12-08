# Pending register

Kept by UM · Librarian for UM · Chief of Staff. From 2026-12-08 the register is an index into `docs/plans/BOARD.md`:
every line names a board row or a question (Q#, R#), or it is struck below with its evidence. A line with no board
row is listed under "Not on the board yet" for Chief of Staff to row or strike. Words the owner typed are quoted
in the decisions trail, with the date and the chat they were typed in; every one was typed in the Chief of Staff
chat and carried here by Chief of Staff, so this session has not read the chats themselves.

Audited 2026-12-08 by the Librarian against the board at `b71ea97` and the session logs under `docs/plans/sessions/`.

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
| R4 | Which lane for the marks sync (`list 429`): seven options in `docs/research/stale-reads-and-marks-sync-2026-11-29.md` B.4. The board says "the owner decides the lane" but holds no question for it. | owner, via Chief of Staff |
| R16 | Approve the improvement plan (`docs/plans/improvement-plan-2026-12.md`, v0; v1 follows R15) | owner |

## Waiting on a session

| Board | What | Session |
|---|---|---|
| R1 | Retake and commit `line.jpg` (Design's ruling, 2026-12-08: it joins the set, six pictures, because `help/line.md` describes the headline sentence) | UM · Builder |
| R1 | The built screens at 1100 × 700 and in dark: account-detail, Needs you and Settings, light and dark, from the help-shots seed, for Design to rule on (Design signed 1440 light; 1100 and dark UNKNOWN) | UM · QA, then UM · Design |
| R1 | Acceptance checks A–F and the two smoke runs in Builder's worktree, after Chief of Staff says "Builder held, tip <hash>" (Builder reports the branch final at 1578cd8) | UM · QA |
| R1 | The Librarian's sign-off (sent 2026-12-08: nine applied, one gap, one miss) is accepted by Chief of Staff: the assistant fact for a capped account goes into R1 in Builder's post-hold commit, and `line.jpg` is Design's ruling. The Librarian records the sign-off as "applied, with one fact added in the slice" when Chief of Staff sends that commit's hash | Chief of Staff (hash), UM · Librarian (record), UM · Builder (commit) |
| R2, R3 | `smoke.spec.ts:142` still open; the `:2095` fix landed (e1a2224); the confirming runs are folded into R1's two runs | UM · QA |
| R6 | `release-publish.ps1` and `release-install.ps1` are UNKNOWN until the first real release | UM · Release Ops |
| R15 | The application audit (reader, snapshot and freshness, reports, marks sync, startup, logging, the smoke suite, performance, cookies and privacy), with `file:line` and `app.log` counts | UM · Researcher |
| R16 | v1 of the improvement plan, after R15 | Chief of Staff |
| R17 | Test design: written, not run (`docs/plans/test-design-2026-12-08.md`). Open for Chief of Staff: who runs the owner's-PC start and stop lines; a second reader for the live tier's scrubber before any live run; step 0 (is the loopback port reachable from the agent shell?) is UNKNOWN until run | UM · QA, Chief of Staff |
| R8, R9, R12, R13 | Design's drawings from Researcher's notes (`docs/research/intermittent-use-2026-11-29.md`). R9 depends on Q15's depth measurement, answered "Yes, once"; no result is recorded yet. | UM · Design, UM · Researcher |
| R11 | Resumed after Q16. Researcher's write budget is in; blocked on R4's lane and on the privacy page and `site/site.test.ts` being re-pinned before any code | UM · Researcher → Design |

## Promised and not yet delivered

| Board | Promise | By |
|---|---|---|
| R1 | Merge `um-builder-read-cap` into `dev` after QA, Design, the Librarian and Chief of Staff's own diff read | Chief of Staff |
| R1 | "Log and lesson written?" asked of Builder at the R1 hand-off (Builder's log names no lesson yet) | UM · Librarian |
| R7 | A Reports/digest footnote for the read cap, only if the owner wants one; deferred by design | UM · Design |
| R5 | The title bar at 1100 (drawn before built); waits for the owner to want it | UM · Researcher → Design → Builder |

## Not on the board yet (for Chief of Staff to row or strike)

| What | Source |
|---|---|
| The merge of `dev` into `main` and the next release, with two green smoke runs beside it. Promised since 2026-11-07; no row. | this register, 2026-11-07 |
| Owner questions that sit in Researcher's log with no board question: whether a manager's `app.log` may be read the same way as the owner's; whether to run the A.5 check (newest `lastActivity` against `capturedAt` per account in `snapshot.json`) at the next disagreement between PCs | `sessions/researcher.md`, 2026-11-29 |
| Roadmap §5.9 still carries the September Meta figure; R14 (`bf728bc`) read Meta's own rate file, effective 2026-10-01 (Pakistan USD list rates). Whether §5.9 should cite it is for QA's roadmap check. | `sessions/researcher.md`, 2026-12-07 |

## Risks

| Board | Risk | Watched by |
|---|---|---|
| R2 | `smoke.spec.ts:142` is unexplained, so one green smoke run clears nothing; two are the bar (`v6-the-quit-helper-has-57-call-sites-across-37-tests`) | UM · QA |
| R1 | Builder's log (2026-11-29, "Usage limit reached mid-step") shows the build stopped once by the usage limit, with the pictures uncommitted; the branch reads clean at 1578cd8, and a commit made after a limit stop is read in the diff, not trusted | Chief of Staff |

## Decisions trail

What the owner typed, with the date. Each was typed in the Chief of Staff chat and relayed with the words and the
date (AGENTS.md: a drawing approval and a HIGH go are carried exactly, never inferred). The board holds the same
words in the Answer column.

| Date | Owner's words | Decides | Board |
|---|---|---|---|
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
| Re-read Meta's per-message charge | R14 read Meta's own file (`bf728bc`); see "Not on the board yet" for the roadmap text |
