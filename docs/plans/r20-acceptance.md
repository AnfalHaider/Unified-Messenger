# R20 acceptance: Phase 1, honesty on screen (the groups beyond LC3, LC4 and RD6)

Written by UM · QA on 2026-12-09, before Builder's code, from the approved drawing
(`docs/design/v6-phase1-honesty/README.md`, boards 1 to 15 and its word table; owner approved "Yes, build it",
2026-12-09, board Q22 / R20) and the improvement plan §4 Phase 1. The LC3, LC4 and RD6 checks are **not repeated
here**: they are `P1-*` in `docs/plans/test-design-2026-12-08.md` §10 (seeds, red baseline at f70f4bb, rulings in 10.9).
This list is for the other groups, so that Builder builds towards it and QA runs it on Builder's branch (`um-phase1-honesty`)
before anything reaches `dev`. Every check gets PASS, FAIL or UNKNOWN with the evidence beside it; a FAIL is a numbered
finding in the shape at the end. Design's words are approved and final; where a check quotes one it quotes the README.

**What I could not fix from the drawing, and say so.** (1) The app has no clock hook (`UM_NOW` or similar does not
exist), so "Friday 12:32 pm" and "Tue 6:10 pm" cannot be forced. Every date word below is computed **from the seed's own
timestamps with the same formatter the screen uses**, and no check asserts today's own state of a day (whether *today* is
"Partly recorded" depends on the hour the test runs at); the six days before today carry the day-state checks. (2) The
field names for "watched minutes per day", the per-account read time and the verdict's age are Builder's; seeds below
state the *figures* and the seeding helper is finished against Builder's shapes when the first group is reported ready,
the way F5 was finished against the built code. (3) The mechanisms in "What the build would touch" are not tested; the
behaviour is.

## Invented data (one set for every check)

One business, three locations, five accounts, the README's scene moved to relative time (`T` = the moment of the run):

| Account | Channel / page | Location | Seed |
|---|---|---|---|
| F-11 WhatsApp | whatsapp, `about:blank` (never lands) | F-11 | snapshot `capturedAt = T − 3 d`, 8 chats awaiting, oldest 3 d |
| F-11 WhatsApp (landing variant) | whatsapp, `tests/fixtures/whatsapp-saved-list.html` or `whatsapp-stub-store.html` (lands in seconds) | F-11 | same snapshot, so a read can replace it |
| DHA-2 WhatsApp | whatsapp, `about:blank` | DHA-2 | `capturedAt = T − 3 d`, 12 awaiting |
| Instagram, F-11 | instagram, `tests/fixtures/direct/inbox/index.html` | F-11 | 2 awaiting threads, one carried with no new evidence for 3 d |
| Volume set (boards 7, 8) | three WhatsApp accounts on `about:blank` | F-11 / DHA-2 / Clifton | 396 awaiting in all: DHA-2 holds exactly 12, the rest spread; invented names only |
| History (boards 10, 11, 12) | per-account `history.json` | all | the last seven days as `T − 1 d … T − 7 d`: days −1 recorded, −2 recorded, −3 recorded (the three), −4 and −5 absent, −6 partly (35 min watched), −7 absent. Replies in the "before 6.4" kind on day −1: 41 |

Settings: `closeToBackground: false`, `morningDigest: false` except where the digest is the subject; opening hours
11 am to 9 pm and target 15 min as in the README; `readEverySeconds` 15. Widths and themes: every section-B check at
**1440 × 900 and 1100 × 700, light and dark** (four cells), compared with
`docs/design/v6-phase1-honesty/shots/<board>-proposed-<width>-<theme>.jpg`. Nothing is coloured late except lateness
(rule: unknown is ink); the rule is checked in B12.

---

## A. Figures and words, `node --test`, written first (the five cases of the README, plus)

| ID | Check | Where | Expected | Result | Evidence |
|---|---|---|---|---|---|
| A1 | A failed read is not "caught up" | `core/snapshot.test.ts` or `app/view-model.test.ts` | an account whose read failed, or has not landed this run, is not in the set the headline calls caught up | — | |
| A2 | A branch view equals its pill | `app/view-model.test.ts` | with 396 awaiting and a filter on DHA-2, the headline count, the queue length and the pill are all 12; the queue is filtered **before** the cut of 60 and counted from the unsliced queue | — | |
| A3 | The cut says it is a cut | same | 396 in scope: "396 customers are waiting", and "Showing the longest 60 of 396. Choose a location above to see all of its own."; with 60 or fewer there is no such sentence | — | |
| A4 | "Recorded N of 7" counts days with a record | `core/report.test.ts` | the seeded history gives 3 of 7; a day with no record is *not recorded*, a day with under 1 h of opening hours watched is *partly recorded*, 1 h or more is *recorded* (exactly 1 h is recorded, 59 min is not); a gap day is never 0 % | — | |
| A5 | An old snapshot is unknown | `core/snapshot.test.ts` | a snapshot with no per-account read time loads as unknown: no "as of" invented, no "caught up", no number as current | — | |
| A6 | "Behind" is 10 minutes | `core/freshness.test.ts` | an account read 9 min ago is current, 10 min is behind, while the app runs; after a gap (last read before this launch) it is behind from the first second with its age; today's constant is `STALE_AFTER_MS = 30 * 60_000` (`core/freshness.ts:5`), so this is red today | — | |
| A7 | The line's freshness is the oldest in scope | `core/freshness.test.ts` | with F-11 read just now and DHA-2 read 3 d ago, the unfiltered line names DHA-2 and says "Oldest read <ddd h:mm am/pm>"; filtered to F-11 it says "Read just now"; filtered to DHA-2 it names DHA-2 | — | |
| A8 | The verdict's age | `core/snapshot.test.ts` | a carried "waiting" keeps the time of the evidence that made it waiting; a carry older than the Instagram rule's limit (README board 6) moves to "Answered on the phone? Not known", is not counted and has no lateness colour | — | |
| A9 | Arrows only at equal coverage | `core/report.test.ts` | a period-over-period change is computed only when this range and the previous one recorded the same number of days; otherwise the comparison is withheld and the sentence reads "Not comparable with last week: recorded 5 of 7 days" (with the real figures) | — | |
| A10 | New samples only | `core/response-times.test.ts` | a sample written after the change is timed inside opening hours and excludes closing messages; a sample written before it is kept as stored, flagged "measured before 6.4", never recomputed, never in Today | — | |
| A11 | Instagram reply time | `core/report.test.ts` | an Instagram account has no reply-time figure: "Not measured", not 0 and not a median | — | |
| A12 | "Today" is today's | `core/report.test.ts` | the Today tiles are today's figures or "None yet"; a lifetime figure is never labelled Today | — | |
| A13 | The digest's age and days | `core/digest.test.ts` | the digest carries the age of its data ("as of …"), the owed list is dated, and "who wrote since" is "not known yet" while any counted account has not been read this run; the last recorded days carry their breaks | — | |
| A14 | Restart keeps the marks | `core/snapshot.test.ts` | the per-account read time and the verdict's age round-trip a save and load | — | |
| A15 | **Complete** is one boolean | `core/snapshot.test.ts` or the reader tests | a read is complete only when it came from the store and the store has stopped growing (Builder's signal); anything else, including every saved-list read however long it lasts, is first figures; a read that was complete stays complete after a later read of the same size | — | |
| A16 | First figures never say caught up | `app/view-model.test.ts` | with any account in first figures the headline carries "At least N" / "N+", the Caught up tile is "—" with "Counted once WhatsApp has settled", and no "All caught up" or "Nobody is waiting" is produced; location counts carry the "+" | — | |

## B. The boards, on screen, invented data, four cells each

| ID | Board / place | Expected (the README's words) | Result | Evidence |
|---|---|---|---|---|
| B1 | **1 · The line after a gap**, title bar | "**Oldest read** <ddd h:mm am/pm> · 3 reading now" with the ring; never "Read just now" while any account in scope has not landed; follows the location filter | — | |
| B2 | **1**, the strip and the rows | one entry per account: last read and whether its read has landed; old rows **dimmed** under "As of <ddd h:mm am/pm>", no lateness colour, not counted | — | |
| B3 | **1**, the headline | "At least 3" or the "+" form (e.g. "3+"), never "All caught up", never "Nobody is waiting" before each account's first read has landed; "Reading now" with "Nothing is counted as current until each account's first read lands" | — | |
| B4 | **1**, the Today tiles | today's figures or "None yet" (A12) | — | |
| B5 | **1**, after the read lands (landing variant) | the ring and the dim clear for the account that landed, not for the others; the account says "Read just now. Before that: <ddd h:mm am/pm>" | — | |
| B6 | **2 · Accounts after a gap** | each cell has its own last read; ring and "Reading now" until it lands; then "Read just now. Before that: …" | — | |
| B7 | **3, 4, 5** (the LC and RD words on screen) | the four wordings (Sign in needed, Not ready, Reader stopped, Page did not load) and the Needs you **Readers** heading with its two new items, the badge counting them; the seeds and expected strings are `P1-LC4-12/15`, `P1-RD6-13` and `P1-LC3-6/7` | — | |
| B8 | **6 · The verdict's age** | an Instagram thread opened since is listed in its own group "Opened on the phone. Answered? Not known"; the row says "**Answered on the phone? Not known since <ddd h:mm am/pm>.**"; wait column "Opened"; the thread is not counted in the headline and is not coloured | — | |
| B9 | **7 · A location's view** | filtered to DHA-2 the headline, the pill and the rows all say 12 | — | |
| B10 | **8 · All locations at volume** | "396 customers are waiting"; "Showing the longest 60 of 396. Choose a location above to see all of its own." (A3); at both widths the sentence does not clip | — | |
| B11 | **9 · "All caught up"**, three states | no account read yet: "Reading now", never "Nobody is waiting"; every account read, queue empty: "Nobody is waiting" · "All caught up" · "All 5 accounts were read at <h:mm am/pm>"; some not read: "Nobody is waiting **in the accounts being read**" · "**Not all caught up**" | — | |
| B12 | The colour rule | nothing added in this phase is coloured late: ring, dashed outline, dotted outline, hatch and dimmed column are ink; `grep` of the new CSS for a colour token = 0; the stale dot is not red | — | |
| B13 | **10 · Reports after a gap**, day states | the seven days: **Recorded** (full), **Partly recorded** ("35 min": hatched, shows its figure, not counted), **Not recorded** (dimmed, no figure), never a 0 % bar; today's state is not asserted (see the note above) | — | |
| B14 | **10**, coverage | "**Recorded 3 of 7 days**"; the headline "of the 3 recorded days"; the sentence agrees with the chart | — | |
| B15 | **10**, the arrows | with 3 recorded now against 5 recorded in the previous range: no arrow, "Not comparable with last week: recorded 5 of 7 days"; with equal coverage (a second seed with both ranges at 5 of 7) the arrow appears | — | |
| B16 | **11 · Reply times** | the subtitle says "counted in opening hours"; "Closing messages such as 'ok thanks' are not counted"; Instagram reads "**Not measured**"; "41 replies on <ddd> were measured before 6.4" appears on the day and is not in Today | — | |
| B17 | **12 · What this PC covers** | the same coverage sentence on Reports and in the support report (C2), in the same words; "What this covers" opens the panel; nothing implies two PCs agree (Q13), and "last read" is this PC's (Q12) | — | |
| B18 | **13 · The morning digest** | titled with its age; owed list dimmed and dated; "who wrote since: not known yet" while an account has not been read this run; last recorded days with their breaks; first opening of the day only | — | |
| B19 | **14 · Chart labels** (R10) | end labels spaced with leaders, no overlap at either width and both themes; "Target 15 min" sits in a gutter and not on the last bar. This also closes QA-R1-8 (the overlap in `account-detail.jpg`) if the help picture is retaken | — | |
| B20 | **15 · The title bar at 1100** (R5) | one row at both widths: the name drops to the mark, nothing else leaves the bar (Find, Help, the filter, the freshness text, Quit); no wrapping, no overflow, no clipped control at 1100 × 700; the window minimum is unchanged | — | |
| B21 | Words the same everywhere | each README table word appears the same on the line, Accounts, the account detail, the reading record, Needs you, the digest and Reports (one word per thing); `grep` the screens for the superseded wordings ("Read just now" while stale, "Nobody is waiting" while unread, a bare "caught up") = 0 | — | |
| B22 | Restart | after quit and relaunch on the same folder, B1, B2, B8 and B13 read the same before any new read (the marks are on disk, A14) | — | |
| B23 | WCAG 2.1 AA | the suite's a11y test stays green with a gap seeded (stale accounts, a dimmed list, a hatched day), light and dark. **The suite's own a11y test seeds none of this today**; QA adds the gap seed to it (the gap recorded in `r1-qa-results-2026-12-08.md`, "Gap in the suite, for Phase 4", is brought forward here) | — | |
| B24 | Not drawn, not built | no phone layout; no "Waking up" state; no "start with Windows" row (Q21 is the owner's); Google reviews unchanged | — | |
| B25 | **1b · First figures, store still loading** | strip chip and Accounts cell: "First figures, loading" (ring, ink), "Counts will go up."; headline "At least 6 customers are waiting" with "6 are past your 15-minute target so far…"; tiles "6+ so far · WhatsApp still loading", Caught up "—" / "Counted once WhatsApp has settled" | — | |
| B26 | **1b**, the queue and the title bar | queue header "6 so far · WhatsApp still loading", the group line "WhatsApp is still loading"; title bar "First figures · WhatsApp still loading" (ring), becoming "Read 20 s ago" (green dot) only when every account in view is complete; no alert and no Needs you item (loading is not a failure) | — | |
| B27 | **1b**, the account page | health line "Reading, still loading" with the chat count handed over so far; for the saved-list fallback "Reading from the saved list", and it stays first figures however long it lasts; the stub store (`?n=<chats>`) seeds the first, `tests/fixtures/whatsapp-saved-list.html` the second | — | |
| B28 | **1b**, the digest and the support report | a digest taken from first figures never states a count without "at least"; the support report line says `first figures` (counts only) until complete and `from the saved list` for a fallback read | — | |

## C. Surfaces that are not a screen, same marks (the README's "non-visual surfaces")

| ID | Surface | Expected | Result | Evidence |
|---|---|---|---|---|
| C1 | The assistant's facts (`core/assistant-summary.ts`) | "nobody is waiting" is withheld for any account not read this run; a fact built from an old snapshot carries "as of <ddd h:mm am/pm>". Node tests only: no model is asked, as for R1 (said so in the results, not assumed) | — | |
| C2 | Support report (`core/support-report.ts`) | a Coverage section in the same words as B17; per account "last read <ddd h:mm> (not yet read this run)" instead of "last read just now"; counts only, no name, no number, no message | — | |
| C3 | `app.log` | the `read` line carries counts and ages only; `grep` of the run's log for every seeded customer name and number = 0 hits (the F5 pattern) | — | |
| C4 | An old `snapshot.json` | loads as unknown: no "caught up", no number as current, no "as of" (A5, B2 on a file with no per-account time) | — | |
| C5 | The digest and the weekly report | use the same recorded / partly recorded / not recorded days as Reports | — | |
| C6 | Export (Reports › Export) | carries the coverage line | — | |
| C7 | Nothing new leaves the machine | the workspace sync (`core/workspace-sync.ts`) carries no per-account read time, no verdict age and no day state; `site/site.test.ts` stays green and unchanged; the Q13 wording is not touched in this phase | — | |
| C8 | A stopped account is announced once | with the shortened window (`UM_PAGE_FAIL_MS`), after the failure is declared and several 5-second pushes, `app.log` has exactly one `alert` line of kind reader-stopped for that account (Builder's fix, `core/alerts.ts readingIds`; node test passes at adadf32) | — | |

## D. Help, five pages against the screen

`help/line.md`, `help/accounts.md`, `help/account-detail.md`, `help/lost-login.md`, `help/reports.md` (the README's list).

| ID | Check | Expected | Result | Evidence |
|---|---|---|---|---|
| D1 | Each page names the new states in the README's words | Reading now, Oldest read, As of, At least, Recorded / Partly recorded / Not recorded, Recorded 3 of 7 days, Answered on the phone? Not known, Showing the longest 60 of N, Not measured | — | |
| D2 | Pictures | `npm run help:shots` retaken from invented data that includes a gap; each picture shows the mark its page describes; no real name or number | — | |
| D3 | The help test | the suite's help test still finds every page and loads every picture | — | |
| D4 | Words kept out | `grep -i "cap\b\|capped\|instance\|salon" help/*.md` = 0 new hits | — | |

## E. Docs against what landed

| ID | Check | Expected | Result | Evidence |
|---|---|---|---|---|
| E1 | `CHANGELOG.md` | a customer-readable entry under the next version: what each mark says and where; no jargon | — | |
| E2 | `docs/revamp/roadmap.md` | Phase 1 rows closed with the sha; the status sentences that said the app showed stale figures as current corrected | — | |
| E3 | `v6/README.md` | unchanged unless a sentence there became false | — | |
| E4 | `AGENTS.md` hard constraints | untouched (nothing here widens what travels); `core/events.ts` wording about a reopened page is true (`P1-LC3-4`) | — | |
| E5 | Board | the R20 row carries QA's results, the shas and the integrity-failure ruling | — | |

## F. The gate, on Builder's branch, before merge

| ID | Check | Expected | Result | Evidence |
|---|---|---|---|---|
| F1 | `npm run typecheck` | exit 0 | — | |
| F2 | `npm test` | all pass; the count stated, not assumed (413 today, so the number must rise by Builder's new cases) | — | |
| F3, F4 | `npm run smoke`, two runs | summary pasted whole, "N failed" read above "N passed"; both green clears; otherwise the failing sets are named and compared with the known flaky sets (:142, :549, :618, :2095) | — | |
| F5 | The Phase 1 smoke tests | QA's own, written from the built code in `tests/smoke.spec.ts`: one walking B1 to B6, B8 to B11 and B22 on the gap seed (with a landing variant for B5); one walking B13 to B17; the P1 seeds of section 10 turned into tests (the red spec at `docs/plans/p1-red-seeds/`); no time is quoted because the machine is not held; also the `unknownDirection` number on the `app.log` read line with the stub store (first read 1, later 0), and a saved-list fixture whose chat has no last message (QA-R20-2) | — | |

**Order of readiness.** QA's checks for a group run when Chief of Staff says "a group is ready". The groups are:
LC3, LC4 and RD6 (section 10); the first screen after a gap (B1 to B6, A5 to A7, A14); the verdict's age (B8, A8);
the location filter before the cut and the three caught-up states (B9 to B11, A1 to A3); Reports (B13 to B17, A4, A9
to A12); the digest (B18, A13); the chart labels and the 1100 title bar (B19, B20). Each group is run on its own as
soon as it is reported; the full list is run once at the end, and the two smoke runs are on the final tip only.

**Where the runs execute** is as for R1 (Chief of Staff's ruling, 2026-11-29): inside Builder's worktree with Builder
held idle for the duration, QA announcing start and end, the shared checkout staying on `dev`.

---

## The findings shape (for every FAIL)

```
QA-R20-<n> · <BLOCKS | FIX BEFORE MERGE | NOTE> · <check id: board, width, theme>
Checked:  <what, and how: the test or the click path, the data used>
Expected: <the drawing's exact words or the exact figure>
Saw:      <the exact words or figure on screen, or UNKNOWN and what is missing>
Evidence: <command and its output | shot path | file:line>
Fix is:   Builder's | Design's (drawing wrong, build right) | docs (which file) | nobody's (noted only)
```

BLOCKS: a figure wrong or shown as current when it could be wrong without saying what is missing; "Nobody is
waiting" or "All caught up" on an unread or failed account; a lateness colour on an unknown; oversight data in a log,
report or sync; a gate leg red twice. FIX BEFORE MERGE: words differ from the approved drawing; a width or theme
breaks; help disagrees with the screen; a doc made false. NOTE: true and worth knowing.

A check QA could not run is UNKNOWN with the reason, never PASS.
