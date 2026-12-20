# Design sign-off, Phase 1 build, tip 2deac41 (2026-12-20): DRIFT LIST, not signed

Supersedes `signoff-e2ba0ed.md`. Same method: the tip's own `buildUiState` and UI, rendered from a copy in Design's scratchpad
on invented data in the drawing's scene (Friday 12:32 pm, last read Tue 6:10 pm, app started two minutes ago; a week with Sat before
6.4, Sun and Tue recorded, Mon 35 min, Fri 30 min, Wed and Thu none; the week before fully recorded). Nothing in the repository or
Builder's worktree was touched. 44 frames shot (11 screens x 1440/1100 x light/dark) and the ones that matter opened (every board
below was opened at 1440 light; 1100 and dark opened for the line, Accounts, Needs you, Reports, coverage, Reply times and the digest).
Artifacts of my scene, not defects: times drawn by the browser (digest rows "since Wed 3:32 AM") use this PC's zone while the
view model's strings use New York; the digest date is the real clock; the chart markers of a current and an as-of customer can land
on the same minute.

## Per board

| # | Board | Result | Notes |
|---|---|---|---|
| 1 | Line after a gap | **FAIL (S1, S2, S5)** | Headline, account strip, "so far" tiles, as-of rows dimmed under their own heading, dashed outlines, no lateness colour on any as-of figure: PASS. |
| 1b | First figures, store loading | PASS | Every count "+", "Counts will go up…", "Caught up" held back, no "All caught up". |
| 2 | Accounts after a gap | **FAIL (S3)** | States, as-of counts, ruling-3 words word for word, "Read 20 s ago. Before that: Tue 6:10 pm.": PASS. |
| 3, 4 | Reader states, one account not ready | **FAIL (S4)** on the account page | "Not ready, 3 min" with "asks again at every read, once a minute at the default" (ruling 1); "Not read yet, 3 min" (ruling 3); "Page did not load" with the 15 s, 1 min, 5 min ladder: PASS. Account page subtitle: S4. |
| 5 | Needs you | PASS (sign-in only) | A three-minute load is not yet a failure and is not listed: correct. **Not exercised:** the failure rows ("Reader stopped", "Page did not load for 5 minutes", "Page stopped"); they are unit-tested but I did not render them. |
| 6 | Verdict's age (Instagram) | PASS in part | Headline says two threads "may have been answered on the phone: listed apart, not counted"; legend "Answered? Not known"; dotted markers; "2 not known" beside the location; counted nowhere. **Not opened:** the "Opened on the phone" list group below the fold. |
| 7, 8, 9 | Location filter, queue cut, "All caught up" (3 states) | NOT EXERCISED | Not rendered by me; the build tests cover the words. |
| 10 | Reports after a gap | **FAIL (D1, D3)** | Headline "of the 3 recorded days", coverage sentence, three day states, hatch and dimmed columns, arrow replaced by a note: PASS. |
| 11 | Reply times | PASS | Opening hours made true, closers named, "41 replies on Sat were measured before 6.4…", Instagram "Not measured"; figures cover recorded days only (87 = Sat 41 + Sun 22 + Tue 24). |
| 12 | What this PC covers | PASS | "What this covers" panel: Sat "Recorded · before 6.4" (ruling 6), Mon/Fri "35 min"/"30 min" hatched, Wed/Thu "Not recorded"; the "Not measured" panel. The support report is not on a screen and I did not open it. |
| 13 | Morning digest | PASS | Titled with its age ("the app has not read some accounts since Tuesday"), owed list dimmed and dated "as of Tue 6:10 pm", "may have been answered since", last recorded days with the break named. |
| 14 | Chart labels (R10) | PASS in part | End label "F-11 78%" clear of the line, goal label in the gutter, histogram target label clear. The per-day bar chart (account page) was not exercised. |
| 15 | Title bar at 1100 (R5) | **FAIL (S1)** | One row at 1100 with a single clause. With both clauses it truncates. |

## Drift to fix (none changes the design; all are words or a label)

| # | Where | Built | Required |
|---|---|---|---|
| S1 | Title bar, mix of reading-now and not-reading accounts, 1440 and 1100 | "Oldest read Tue 6:10 pm · 3 reading now, 1 not…" (ellipsis; the part that tells the owner something needs them is the part cut) | Nothing truncated at either width with three location pills and both clauses. A form that fits: "Oldest Tue 6:10 pm · 3 reading · 1 not reading". |
| S2 | Line headline, floor note naming two channels | "WhatsApp and Instagram has not been read yet on this run." | "…have not been read yet…" |
| S3 | Accounts subline, count one | "1 need signing in" | "1 needs signing in" |
| S4 | Account page subtitle and Waiting now tile | "…not ready, 3 min. as of tue 6:10 pm"; "as of tue 6:10 pm" | "Tue"; "· as of Tue 6:10 pm" |
| S5 | Answered on time and First reply tiles, nothing measured | "— yet" / "No replies measured yet" | "None yet" / "No reply measured today" |
| D1 | Reports, "Answered on time, by location, day by day" | Hatched and grey columns carry a tooltip only | The column labels as drawn ("Partly recorded", "Not recorded") and the footnote "Gaps are days this PC did not record. * partly recorded." A tooltip does not reach a keyboard or a screenshot in a support report. |
| D3 | Reports, "Customers who wrote" note when the weeks differ | "Not comparable with last week: recorded 7 of 7 days" (reads as this week's coverage; this week recorded 3) | "Not comparable with last week: it recorded 7 of 7 days, this week 3." (ruling 6: the note carries both sides' counts) |

D2 (a correction of my own): my drawing of the Reports overview did not match the app as it is today. It showed four tiles and a median-by-day
bar chart where the app has six tiles and a "When customers write" grid. The build keeps the app's real layout and adds the coverage strip and
the Days panel; that is right and the drawing was wrong. Nothing to change in the build.

## Help text against the screens

PASS: Not ready / Not read yet / Page did not load / Reader stopped / Sign in needed, the title-bar sentence, the as-of groups, the Reports
paragraph (three states, "of the 3 recorded days"), Reply times (opening hours, closers, "Not measured"), "What this covers", the digest.
Needs a change: H1 ("Not ready yet, 3 min" on account-detail must read "Not ready, 3 min"; Design's error, help-wording.md corrected), H2
(Chats read: the screen shows the last read's figure dated "As of Tue 6:10 pm", not "—"), and the Reports sentence "otherwise the tile
says 'Not comparable with last week: recorded 5 of 7 days'" follows D3. Not checked, because the screens were not rendered: the
lost-login and reader-history sentences about the failure rows. No "stale", "cap" or "instance", and no lateness colour on an unknown
thing, in anything I opened.

## Not signed until

S1 to S5, D1 and D3 are fixed and I have seen the fixes; the five boards marked not exercised are rendered (7, 8, 9, 5's failure rows, 6's
list group) or Chief of Staff accepts them on the build's tests alone; the help pictures are retaken. Say the tip and I will rerun the same
scenes.

---

# Addendum (2026-12-20): the five boards I had not rendered, and the failure-row help, on the same tip 2deac41

Same method, same scene. Added scenes: 396 waiting at volume (384 F-11, 12 DHA-2), the three caught-up states, four failure rows
(store not ready 6 min, page did not load 6 min, page stopped 6 min, page failed its check), a reader history and a lost-login record
with load failures, and the Instagram-opened-on-the-phone list. Opened at 1440 light; 1100 and dark opened for Needs you, caught-up
state 3, the location filter and the verdict list. Frames in my scratchpad `built5/`.

| # | Board | Result | Notes |
|---|---|---|---|
| 5 | Needs you, failure rows | **FAIL (S6)** | Four rows, each with the account, the minutes, "customers are not being counted", the retry rhythm and "Last read Tue 6:10 pm"; amber, never red; the count in the bell is 4. The store-not-ready row and the account card say "signed in but **has been not ready** for 6 minutes"; the drawing says "signed in but not ready for 6 minutes". |
| 6 | Verdict's age, the list | PASS | "Opened on the phone. Answered? Not known" group under the counted list, each row "Opened", dimmed, "Answered on the phone? Not known since Tue 6:10 pm"; dotted markers, "2 not known" beside the location; not counted, not coloured. |
| 7 | A location's view | PASS | DHA-2 at volume says "12 customers are waiting" with the pill at 12 (the filter runs before the cut); the note "This is X only; All locations has N" is built. At 1100 the title bar still truncates (S1). |
| 8 | All locations at volume | **FAIL (D4)** | "Showing the longest 60 of 396. Choose a location above to see all of its own." is built and the pills are right. But the line's lane labels and the channel split count the 60 rows kept, not the customers. |
| 9 | "All caught up" | PASS | State 1 (nothing read since the app started): "Reading now", every account "Reading now · Last read Tue 6:10 pm", no "caught up" anywhere. State 2 (all five read, nobody waiting): "All caught up · All 5 accounts were read at 12:31 pm". State 3 (one account unread): "Not all caught up · 1 account is not being read, so nothing is counted for it", five customers listed as of Tue 6:10 pm. |
| — | Reader history, lost-login record | PASS (with two notes) | Words match the help; "Reader stopped" says the page loaded and was not read for 5 minutes (ruling 3); "Page did not load for 5 minutes", "Page stopped", "Nothing read for 6 min · Reading is tried again every minute". |

## New drift

| # | Where | Built | Required |
|---|---|---|---|
| S6 | Needs you row and the account card, store not ready 6 min | "WhatsApp is signed in but has been not ready for 6 minutes" | "…signed in but not ready for 6 minutes" |
| D4 | The line at All locations when more customers wait than the cut keeps (396 at volume) | Lane labels: F-11 "60 waiting, 60 late", DHA-2 "nobody waiting", Men DHA-2 "nobody waiting", while the pills say 384, 12, 0 and the headline says 396. The tile "Waiting now" splits "60 WhatsApp"; the line's legend says "60 WhatsApp". | The drawing (board 8): each lane counts its location's whole queue ("241 waiting, 216 late", "143 waiting, 126 late", "12 waiting, 10 late"), the tile and the legend count all customers by channel. A lane that says "nobody waiting" beside a pill that says 12 is the lie this board exists to remove. Cause: `ui/charts.tsx:95` builds the lane note from the rows it was given, which are the 60 kept; the totals per location and channel have to come from the view model. |

## Help, failure rows and the rest

| # | Where | Help says | Screen says / required |
|---|---|---|---|
| H2 (still open) | `help/account-detail.md:13` | Chats read shows "—" with "Not read since Tue 6:10 pm" | The last read's figure with "As of Tue 6:10 pm" |
| H4 | `help/accounts.md:16` ("Not read yet") | "It reads again at every read" | Ruling 1's word: "The app asks again at every read, once a minute at the default" (as the Not ready line already says) |
| H5 | `help/lost-login.md:16` | "**Reader not ready**" | The record's line is "Not ready, 2 times" |
| H3 (follows D3) | `help/reports.md:19` | "only when both weeks have the same coverage … 'recorded 5 of 7 days'" | Ruling 6: the same number of recorded days; the note names both counts (D3) |

The remaining failure-row sentences in `lost-login.md` and `reader.md` (Page reloaded by the app, Page stopped, Page did not load for 5
minutes, Page stopped for 5 minutes, Reader stopped, Page failed its check, Nothing came back) are true against the screens. No lateness
colour on any unknown thing among these boards; the red rings in the reader and lost-login timelines are old and not Phase 1's (see below).

## Two things I noticed that are not Phase 1's

- The reader screen subtitle reads "…Last problem: not ready.. Instagram is checked separately." (a doubled full stop; `app/view-model.ts:829`
  adds one and the screen adds another). It is on `dev` too.
- The reading record and the lost-login record draw failure markers as crimson rings. Colour means lateness; these are failures. Old, not
  in the Phase 1 drawing; a candidate for a later pass.

One scene artefact, not a defect: at volume my 60 customers all waited the same 42 minutes, so their markers stacked on one spot and
the initials collided; real queues spread.

## Where it stands

Open for Builder: S1 to S6, D1, D3, D4, and the help lines H2 to H5. Everything else on these ten boards at both widths and both themes is
as drawn. Not signed until I have seen the fixes on the new tip and the help pictures are retaken.
