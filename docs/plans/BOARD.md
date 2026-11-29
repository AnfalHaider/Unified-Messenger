# BOARD — Unified Messenger

The one list. A row is claimed (session, date) before any code; its state and sha are updated the moment work
lands. Questions for the owner go here, numbered, with a recommendation; the answer is written in place with
the owner's words and the date. Every session edits this file as a plain docs commit on `dev`, one row at a
time; the Librarian keeps it tidy. Risk: LOW (one area, no shared config) · MEDIUM (several files or a shared
part) · HIGH (auth, membership, Firestore rules, any deploy, the four marks, the privacy wording `site.test.ts`
pins) — HIGH builds only on the owner's go, typed in the building session or relayed by Chief of Staff with the
exact words and date.

## Ownership map

| Area | Owner |
|---|---|
| `v6/channels/`, `v6/app/`, `v6/core/`, `v6/ui/`, `v6/help/` text | Builder (branch `um-builder-read-cap`, worktree `.claude/worktrees/um-builder-read-cap`) |
| `v6/tests/smoke.spec.ts`, `v6/playwright.config.ts`, `v6/scripts/smoke-quit-probe.mjs`, `npm run smoke` | QA |
| `docs/design/` (drawings, the Front Desk render library), help pictures' wording and sign-off | Design |
| `docs/research/`, read-only reads of the owner's `app.log` and config (counts only, `Win32_Process`) | Researcher |
| `docs/memory/` (log digest, lessons hygiene, `mem.ps1`), `docs/plans/pending-register.md`, this board's tidiness | Librarian |
| `scripts/ops/`, `docs/release-checklist.md`, `v6/package.json` version, `CHANGELOG.md` entry, `main`, tags, releases | Release Ops |
| Breakage in the installed app, on a branch from `main`; the owner's-PC lines | Hotfix (cloud) |
| `AGENTS.md` (on the owner's word), `docs/plans/sessions/coordinating-handover.md`, merges into `dev` | Chief of Staff |

## QUESTIONS (for the owner)

| # | Asked | Question | Recommendation | Answer |
|---|---|---|---|---|
| Q1 | 2026-11-07 | Approve the WhatsApp read-cap drawing, as walked and signed by Design (`um-builder-read-cap` @ 301dd06, `docs/design/v6-read-cap/`)? | Yes: it is the "a figure that could be wrong says what is missing" rule made visible, with nothing undecided left in it. | — |
| Q2 | 2026-11-08 | QA's `:2095` test fix — `expect.poll` reads `.accounts` before the workspace config is written and the thrown callback ends the poll; read `.accounts ?? []` so it keeps polling. A test-only change in QA's file, run twice. | Yes. | — |
| Q3 | 2026-11-07 | Archive `UM · Review` and `UM · Testing (outgoing)`? Both handed over, hold nothing. | Yes. | — |
| Q4 | 2026-11-07 | The timing-hold protocol in AGENTS.md stands on Chief of Staff's ruling, not the owner's. Keep it, or pass/fail-only timings? | Keep it. | — |
| Q5 | 2026-11-07 | `SessionStart` wiring for `.claude/hooks/sync-claude-md.sh` in `.claude/settings.local.json` (agent refused: self-modification). | Add it by hand: copy the `WorktreeCreate` entry under `SessionStart`. | — |
| Q6 | 2026-09-24 | Roadmap §5.10(a): raise the WhatsApp read cap to 1,500 for one pass — one press of + under Settings › Reading on the owner's PC. | Yes, once; it shows in `app.log` a minute later. | — |
| Q7 | 2026-09-24 | Roadmap §5.11: the three Google accounts are still signed out (re-checked 2026-11-07; `reviews-read` has never logged). Sign in on the three Google pages in the app (start the app first). | Owner's PC, no code. | — |
| Q8 | 2026-09-24 | Roadmap §5.9: Meta's API — start Business Verification, look at Messenger volume, then decide. | Start verification; it costs nothing and decides nothing. | — |
| Q9 | 2026-09-24 | Roadmap §5.3: holiday dates (none recorded; the reply clock runs through every public holiday). | Owner supplies dates; Settings › Opening hours. | — |
| Q10 | 2026-09-20 | Roadmap §5.2 / §5.7: old Co-Authored-By trailers; v5 history import into Reports. | Leave both. | — |
| Q11 | 2026-11-09 | Model routing per the playbook: helpers on Sonnet, Librarian on Haiku/Sonnet, Chief of Staff on Opus. Yesterday two Opus helpers hit the 5-hour limit. | Adopt. | — |
| Q12 | 2026-11-29 | When PCs disagree (R8): should every PC show its *own* figures, honest about what it did and did not observe (last good read per account, accounts not signed in here, days not recorded) — or should the owner's PC become the source of truth for the workspace, which means oversight data travelling between PCs and a deliberate change to the privacy promise? | Each PC honest about itself. It keeps the hard constraint, and the disagreement becomes explainable on screen. | Owner, 2026-11-29, in the Chief of Staff chat: first "Owner's PC rules", then, after discussing the mechanism, "Yes, latest observation wins" — per conversation, the most recent observation from any member's PC wins; the owner's PC shows all accounts, a manager's PC its own; no PC is the source of truth (R11). |
| Q13 | 2026-11-29 | R11 means that, inside the workspace, each conversation's key (the number), who wrote last and when travel between members' PCs through Firebase — not only the four marks. That widens the one privacy exception in AGENTS.md and the promise on `site/privacy.html` (pinned by `site/site.test.ts`), and is HIGH work. Confirm, knowing that? | Confirm: it is the smallest thing that can travel — never a name, a message or a figure — and it is written into AGENTS.md and the privacy page before any code. | Owner, 2026-11-29, in the Chief of Staff chat: "Yes, confirmed" — after the mechanism (latest observation wins) and the consequence (key, last writer, time; never a name, a message or a figure) were put to them in that order. Written into AGENTS.md the same day; the privacy page changes with R11's release. |
| Q14 | 2026-11-29 | None of the PCs is on all day. Put one always-on PC at the business to run the app continuously, or design the app around intermittent use? | An always-on PC would restore the real-time view at no recurring cost. | Owner, 2026-11-29, in the Chief of Staff chat: "the app should be designed around intermittent use." **Principle from here:** the app is a reply-time ledger with a live view whenever someone opens it; every figure says what was and was not observed; nothing unobserved is shown as a number. |

## OPEN

| Row | Risk | Owner | Claimed | State |
|---|---|---|---|---|
| R1 WhatsApp read cap: a capped read says so (roadmap §5.10) | MEDIUM | Builder | 2026-11-07 | Drawing signed by Design (301dd06, tests-first aa54dd2). Waiting on Q1. Then build → QA + Design sign-off → merge to dev → two green smoke runs. Help wording drafted (Design note). Live evidence afterwards: Researcher reads `app.log` counts. |
| R2 `smoke.spec.ts:142` relaunch race | LOW | QA | 2026-11-07 | Instrumentation landed (77ce76b, owner-approved). Two gate runs on 2026-11-08: 34/2/1 each, :142 passed both — no log kept yet. Open. |
| R3 `smoke.spec.ts:2095` test race | LOW | QA | 2026-11-08 | Read from output, not fixed. Waiting on Q2. |
| R4 `marks-sync-failed` 1,087 vs `marks-pushed` 1, last error `list 429` (seen in `app.log` by Release Ops, 2026-11-07) | HIGH (the four marks, Firestore) | Researcher (facts), then the owner decides the lane | 2026-11-09 | Research done 2026-11-29: `docs/research/stale-reads-and-marks-sync-2026-11-29.md` Part B — every PC lists the whole marks collection every 2 min (`workspace.ts:55,:606`), one read per mark per listing against the project's 50,000 free reads/day; 1,053 × `list 429` in day-long blocks, none since 11-07 (success is silent); seven options with trade-offs. Owner decides the lane. |
| R5 Title bar wraps at the 1100 minimum (library and app; app ~200 px over with three locations + Find + Help) | LOW | Researcher → Design → Builder | — | Design's walk note is the research start. Waits for the owner to want it. |
| R6 Release scripts `release-publish.ps1`, `release-install.ps1` untested until the first real release (UNKNOWN) | LOW | Release Ops | 2026-11-07 | Read-only three tested against v6.2.1 and fixed (1363801). |
| R7 Reports/digest footnote for the read cap, if the owner wants one | LOW | Design | — | Deferred by design; not asked. |
| R8 Two PCs disagree: the owner (all 12 accounts signed in) sees chats pending that a manager's PC (branch accounts only) shows replied, from the same branch account, persistently. One manager once saw a phone reply not appear in the app. | MEDIUM | Researcher (facts: stale or failed reads per account from `app.log`; how old a snapshot may be before the screen says so) → Design → Builder | 2026-11-29 | Owner 2026-11-29: "put Researcher on it, i want the application refined, tested, and seamless." Research done 2026-11-29 (2c24228): `docs/research/stale-reads-and-marks-sync-2026-11-29.md` Part A — reads healthy inside a run, but the app ran 20 + 20 + 33 min in 14 days; a page behind on WhatsApp's own sync logs a normal `read`; the sticky-waiting rule (`snapshot.ts:66-73`) holds old verdicts 7 days; failed marks sync (R4) keeps a manager's marks away; the line's freshness is the newest capture across accounts (`view-model.ts:350`). The log cannot tell "page behind" from "reader failed"; the single check is in A.5. Next: Design. Likely outcomes: the screen says how old each account's last good read is and names accounts not signed in on this PC. |
| R9 Reports after days off: unrecorded days show as 0% answered (the 7-day chart read 6% with Mon–Wed flat, 17 replies measured, median 1,386 min). | MEDIUM | Researcher (what each figure is computed from) → Design → Builder | 2026-11-29 | **Central after Q14** — back-fill is the main source of reply times, not an extra. Two parts: days with no read are shown as *not recorded*, with "recorded N of 7 days" ("empty is not zero"); first-reply times back-filled from message timestamps on the first read after a gap, where the page still holds them. Waiting-at-the-morning-read cannot be reconstructed and is not to be invented. |
| R10 Reports day chart: location labels collide at the last day ("F-11 0%" drawn over "Men-DHA-2 0%", Sunday). | LOW | Design → Builder | 2026-11-29 | Seen in the owner's screenshot 2026-11-29. Fix with R9's drawing. |
| R11 Workspace convergence: per conversation, the latest observation (key, who wrote last, when) from any member's PC wins; every PC shows each conversation from whichever PC saw it most recently, with the source and age shown; the owner sees all accounts, a manager their own. First slice is convergence only; shared reports are a later row. | HIGH (the privacy exception, Firestore traffic and rules) | Researcher (after R4: the write budget on the free plan, changes-only publishing, the rules) → Design → owner approves → Builder, on the owner's typed go | 2026-11-29 | Owner 2026-11-29: "Yes, latest observation wins". Blocked on Q13 (privacy, knowingly) and on R4's facts — no more traffic is designed onto the marks path until the `list 429` is understood. Free plan: 20,000 writes a day, so publish changes only, batched per read. |
| R12 Startup honesty: on launch the app opens on the last snapshot (24.6 h old on 2026-11-29) and says "behind" only after 30 min (`freshness.ts:5`); the line takes the newest account's freshness for all (`view-model.ts:350`). After a gap the first screen must say when each account was last read and show nothing as current until the first read lands. | MEDIUM | Researcher (done in 2c24228) → Design → Builder | 2026-11-29 | Follows from Q14. Drawn with R9. |
| R13 The 7-day sticky "waiting" verdict (`snapshot.ts:66-73`): a chat stays waiting until a read sees our reply as the last message, so days without reads leave stale pendings. Re-derive every conversation's state from the page on the first read after a gap, and show the verdict's age. | MEDIUM | Researcher (done) → Design → Builder | 2026-11-29 | Follows from Q14; one of the three causes of R8 that point in the owner's direction. |

## DONE

| Row | Owner | Sha | Date |
|---|---|---|---|
| Roadmap §5.10 and §5.11 written down from the Pending Tasks hand-over | Chief of Staff | 52637c0 | 2026-11-07 |
| Quit wait fixed in the smoke helper, suite ~4 min | Testing (outgoing) | 50f8605 (on main) | 2026-11-07 |
| Slow quit measured: the process, not the app; shared-machine contamination | Testing (outgoing) | 2ba2ed6 | 2026-11-07 |
| Release and install scripts kept under `scripts/ops` | Chief of Staff | 2c64c4b | 2026-11-07 |
| Roadmap read cap, Meta charge, test counts made true | Review (dissolved) | eaa21d2 | 2026-11-07 |
| Four-role, then eight-role roster; cloud Hotfix; Remote Control | Chief of Staff | e54e28e, d0972bc, 411c67d | 2026-11-07 |
| Release checklist; parameterised release scripts; three bugs found by running them | Release Ops | 6c12320, 0299e95, 1363801 | 2026-11-07 |
| Salon wording out of the Front Desk render library (17 strings) | Design | df7a985, b253350 | 2026-11-08 |
| Keep-folder instrumentation for :142 (owner-approved) | QA | 77ce76b | 2026-11-08 |
| Roadmap header, AGENTS.md line, gh line, :142 bullet | QA | f95b27a | 2026-11-08 |
| §5.11 re-checked: still signed out, reviews never read | Researcher | note only | 2026-11-07 |
| Register, hand-overs logged, superseding lesson for the 57-count | Librarian | b6151a0, b104950, d5bb48b, 9a5753d, fb60f89 | 2026-11-07 |
