# Pending register

Kept by UM · Librarian for UM · Chief of Staff (owner decision 2026-11-07: eight roles). One line per thing someone is waiting on. Newest at the top of each list; a line
leaves the list when it is done, with the hash or the date, never by deletion in the same day it was added.

Last updated 2026-11-07 by the Librarian from Chief of Staff's relay. An owner word marked "relayed" is the relaying session's report of the owner's words in a chat this session cannot read.

## Waiting on the owner

| Since | What | Where it is decided |
|---|---|---|
| 2026-11-07 | Approve the read-cap drawing as walked by Design, once Builder applies Design's words (`docs/design/v6-read-cap/`, branch `um-builder-read-cap`; tip 7a3cd37 carries Design's words and Design's sign-off; it was 5d77635 before) so the code starts. Approving it also answers roadmap §5.10(b), "a capped read says so". Design's walk: `design-read-cap-walk-2026-11-07.md` in the shared notes folder. | Chief of Staff, with the owner |
| 2026-11-07 | One line from the owner on the hold/timing protocol now in `AGENTS.md` (a timing run gets the machine to itself). It stands on Chief of Staff's ruling: Testing asked the owner directly and the owner did not answer. Until the owner says it, it is not settled. | owner |
| 2026-11-07 | Add `SessionStart` wiring for `.claude/hooks/sync-claude-md.sh` in `.claude/settings.local.json` (agent refused: self-modification) | owner, by hand or `/update-config` |
| 2026-09-24 | Roadmap §5.10 (a): raise the WhatsApp read cap to 1,500 for one pass — one press of + under Settings › Reading on the owner's PC | owner's PC |
| 2026-09-24 | Roadmap §5.11: sign in on the three Google pages in the app. Re-checked 2026-11-07 (Researcher, counts only from `app.log`): all three still log `reviews-failed stage=signed-out` on `accounts.google.com` every 10 minutes (34 lines each in the last 24 hours), and there is no `reviews-read` line anywhere in the log (2026-09-12 to 2026-11-07), so the Reviews screen has never shown a review on this PC. No code involved. The app was not running at 20:20 local (quit at 19:41). | owner's PC |
| 2026-09-24 | Roadmap §5.9: Meta's API for Instagram and Messenger — start Business Verification, look at Messenger volume, then decide | owner |
| 2026-09-24 | Roadmap §5.3: holiday dates (none recorded; the reply clock runs through every public holiday) | Settings › Opening hours |
| 2026-09-20 | Roadmap §5.2: the Co-Authored-By trailers on old commits — leave, or rewrite history | owner |
| 2026-09-19 | Roadmap §5.7: import v5's daily history into Reports as a "before v6" series, or leave it | owner |

## Waiting on a session

| Since | What | Session |
|---|---|---|
| 2026-11-07 | Its one report, by message, once the cloud session has run (started 2026-11-07 as a cloud session from `main`) | UM · Hotfix |
| 2026-11-07 | Smoke run 1 of 2 in progress (a pass/fail run; no timing hold). Two green runs are the bar; one clears nothing (`v6-the-quit-helper-has-57-call-sites-across-37-tests`). | UM · QA |
| 2026-11-07 | The smoke leg: `tests/smoke.spec.ts:142` (relaunched copy goes away within six seconds; fails about one run in two in a suite run, 30 of 30 in isolation) — found, or kept open with two green runs as the bar | UM · QA |
| 2026-11-07 | Docs true to what landed, from the dissolved Review's hand-over (details in the log, entry "Hand-over from UM · Review"): the roadmap header date, the "current release" sentence (repo, tag and CHANGELOG are at 6.2.1; the exact sentence was not found by grep), the "gh is not installed" line against the line that says it is, "AGENTS.md is still mostly about v5", the "plus one skipped" in the smoke line, and a §6 bullet for the `:142` race | UM · QA (checks `CHANGELOG.md`, the roadmap and `v6/README.md`) |
| 2026-11-07 | Line endings: `eaa21d2` left `docs/revamp/roadmap.md` LF in the working tree while the repo converts to CRLF; not normalised | UM · QA, with Chief of Staff |
| 2026-11-07 | Read cap: do the headline sentence and the Needs you item follow the title bar's location filter? Builder is putting the question to Chief of Staff with its proposed answer (yes, they name an account, so they follow the filter like the counts beside them). Builder also adds an "old snapshot loads as UNKNOWN, not 'not capped'" rule and test to its build list. | UM · Design (decides), via Chief of Staff |
| 2026-11-07 | Stopped on the same usage limit after `6c12320`; the `scripts/ops` parameterised copies are not started; resumes at the reset | UM · Release Ops |
| 2026-11-07 | Re-read Meta's per-service-message charge from 1 October 2026 before anyone relies on the figure (roadmap §5.9 was re-tensed, not re-read) | UM · Researcher |

## Promised and not yet delivered

| Since | Promise | By |
|---|---|---|
| 2026-11-07 | Merge `um-builder-read-cap` (tip 5d77635) into `dev` once the drawing is approved | Chief of Staff |
| 2026-11-07 | Bring the merge-and-push question for `dev` → `main` with two green gate runs beside it | Chief of Staff, after QA |
| 2026-11-07 | Draw a Reports/digest footnote for the read cap if the owner wants one (Design draws it before Builder builds it) | UM · Design |
| 2026-11-07 | Tell the Librarian in the hand-off whether the read-cap build turned up a lesson | UM · Builder |

## Future slices (neither started)

From Design's read-cap walk; both pre-date the read cap and the cap neither causes nor worsens them.

| Since | Slice | Lane |
|---|---|---|
| 2026-11-07 | The title bar wraps at the 1100 window minimum, in both the render library and the app (`ui/tokens.css:65-75` and `docs/design/v6-front-desk/app.css:72-80`: no `white-space: nowrap` on the name, scope buttons, freshness or Needs). The app's bar is about 200 px wider than 1100 with three locations plus Find and Help. | Researcher → Design (drawn before built) → Builder, when the owner wants it |
| 2026-11-07 | The Front Desk render library `lib.js` carries two salon-flavoured sample messages ("Bridal package price", "Beard trim walk-in") against the rule that the product is for a business, never a salon. A library fix owed. | Design |

## Risks

| Since | Risk | Watched by |
|---|---|---|
| 2026-11-07 | UM · Release Ops has reached the account's 5-hour usage limit (reported by Chief of Staff) and resumes at the reset (23:30 Asia/Karachi); Researcher was stopped by the same limit mid-§5.11 and continued. Until then nothing release-side can move, and a release word typed now would find Release Ops unable to act. The checklist (`6c12320`) is what a successor would work from. | Chief of Staff |

## Done

| Date | What |
|---|---|
| 2026-11-07 | Roadmap §5.11 re-checked by Researcher (report `researcher-5-11-google-reviews-signed-out-2026-11-07.md` in the shared notes folder); the owner line above carries the result |
| 2026-11-07 | QA's change 6(b) landed as `77ce76b`: `UM_SMOKE_KEEP_ON_FAIL=1` keeps the failing `:142` test's data folder and prints its path; instrumentation for the open relaunch race, not a fix. The log entry waits for QA's hand-off. |
| 2026-11-07 | The superseding lesson for the "57 tests call `quit()`" wording: `v6-the-quit-helper-has-57-call-sites-across-37-tests` (Librarian) |
| 2026-11-07 | The outgoing Testing session stood down; the owner confirmed in its chat ("Yes, hand over", relayed); the three QA files passed to QA in writing (Chief of Staff) |
| 2026-11-07 | The `50f8605` gate change: the owner approved it, on the Testing session's report of its own chat (asked "Fix the quit() timeout so the gate can be trusted?", answered "Yes, fix it here"; both pushes of `main` were asked separately and answered "Yes, push main"). Previously recorded UNKNOWN. |
| 2026-11-07 | All six restatements confirmed by Chief of Staff (QA's included); Hotfix started as a cloud session |
| 2026-11-07 | Release Ops' release checklist landed on `dev` as `6c12320` |
| 2026-11-07 | Nested UM · Testing session started as UM · QA (um-qa) |
| 2026-11-07 | Dissolved UM · Review's hand-over logged under its name; its open items registered (Librarian, `b6151a0`) |
