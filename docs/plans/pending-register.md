# Pending register

Kept by UM · Librarian for UM · Chief of Staff (owner decision 2026-11-07: eight roles). One line per thing someone is waiting on. Newest at the top of each list; a line
leaves the list when it is done, with the hash or the date, never by deletion in the same day it was added.

Last rewritten 2026-11-07 by the Librarian, on Chief of Staff's rulings: Testing lines became QA, the footnote drawing became Design's, and §5.10(b) was merged into the drawing-approval line.

## Waiting on the owner

| Since | What | Where it is decided |
|---|---|---|
| 2026-11-07 | Approve the read-cap drawing (`docs/design/v6-read-cap/`, branch `um-builder-read-cap` at 5d77635) so the code starts. Approving it also answers roadmap §5.10(b), "a capped read says so". | Chief of Staff, with the owner |
| 2026-11-07 | Tell the outgoing Testing session (`UM · Testing (outgoing)`, local_d8d76e7a-bae3-42cb-a3db-41fdeeb5f5cf) to stand down — typed in its own chat | that session |
| 2026-11-07 | Confirm the owner approved the `50f8605` gate change (`timeout: 0` on the close wait, per-test timeout 90s → 180s). Recorded UNKNOWN: the outgoing Testing says the owner gave an explicit go in its chat; no other session has seen it. | owner, in the Testing chat or here |
| 2026-11-07 | Add `SessionStart` wiring for `.claude/hooks/sync-claude-md.sh` in `.claude/settings.local.json` (agent refused: self-modification) | owner, by hand or `/update-config` |
| 2026-09-24 | Roadmap §5.10 (a): raise the WhatsApp read cap to 1,500 for one pass — one press of + under Settings › Reading on the owner's PC | owner's PC |
| 2026-09-24 | Roadmap §5.11: Google reviews logged `signed-out` on three accounts; re-check `app.log`, then sign in on the owner's PC | owner's PC |
| 2026-09-24 | Roadmap §5.9: Meta's API for Instagram and Messenger — start Business Verification, look at Messenger volume, then decide | owner |
| 2026-09-24 | Roadmap §5.3: holiday dates (none recorded; the reply clock runs through every public holiday) | Settings › Opening hours |
| 2026-09-20 | Roadmap §5.2: the Co-Authored-By trailers on old commits — leave, or rewrite history | owner |
| 2026-09-19 | Roadmap §5.7: import v5's daily history into Reports as a "before v6" series, or leave it | owner |

## Waiting on a session

| Since | What | Session |
|---|---|---|
| 2026-11-07 | Its restatement of the rules, inheritance and first action (QA is started; the restatement has not arrived) | UM · QA (um-qa, local_632a578d-462f-463c-bf8b-2b77b7ddeea6) |
| 2026-11-07 | The smoke leg: `tests/smoke.spec.ts:142` (relaunched copy goes away within six seconds; fails about one run in two in a suite run, 30 of 30 in isolation) — found, or kept open with two green runs as the bar | UM · QA |
| 2026-11-07 | Docs true to what landed, from the dissolved Review's hand-over (details in the log, entry "Hand-over from UM · Review"): the roadmap header date, the "current release" sentence (repo, tag and CHANGELOG are at 6.2.1), the "gh is not installed" line against the line that says it is, "AGENTS.md is still mostly about v5", the "plus one skipped" in the smoke line, and a §6 bullet for the `:142` race | UM · QA (checks `CHANGELOG.md`, the roadmap and `v6/README.md`) |
| 2026-11-07 | Line endings: `eaa21d2` left `docs/revamp/roadmap.md` LF in the working tree while the repo converts to CRLF; not normalised | UM · QA, with Chief of Staff |
| 2026-11-07 | Read cap: do the headline sentence and the Needs you item follow the title bar's location filter? Builder is putting the question to Chief of Staff with its proposed answer (yes, they name an account, so they follow the filter like the counts beside them). Builder also adds an "old snapshot loads as UNKNOWN, not 'not capped'" rule and test to its build list. | UM · Design (decides), via Chief of Staff |
| 2026-11-07 | Re-read Meta's per-service-message charge from 1 October 2026 before anyone relies on the figure (roadmap §5.9 was re-tensed, not re-read) | UM · Researcher |

## Promised and not yet delivered

| Since | Promise | By |
|---|---|---|
| 2026-11-07 | Merge `um-builder-read-cap` (tip 5d77635) into `dev` once the drawing is approved | Chief of Staff |
| 2026-11-07 | Bring the merge-and-push question for `dev` → `main` with two green gate runs beside it | Chief of Staff, after QA |
| 2026-11-07 | Draw a Reports/digest footnote for the read cap if the owner wants one (Design draws it before Builder builds it) | UM · Design |
| 2026-11-07 | Hand the read-cap lessons to Builder, each body read first | UM · Librarian |
| 2026-11-07 | A superseding lesson for "57 tests call `quit()`" — it is 57 `await quit(` call sites across 37 tests. Held until Chief of Staff says whether a correction in the log is enough. | UM · Librarian |

## Done

| Date | What |
|---|---|
| 2026-11-07 | Nested UM · Testing session started as UM · QA (um-qa); its restatement is the open line above |
| 2026-11-07 | Dissolved UM · Review's hand-over logged under its name; its open items registered above (Librarian) |
