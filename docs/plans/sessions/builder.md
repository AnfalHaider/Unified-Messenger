# UM · Builder — session log

Newest entry on top. Each entry: what, shas, what is needed from the owner, any owner's-PC line written out in
full. Committed on `dev` after every entry; chat is a copy. The last entry before a hand-over is the hand-over
(state, hashes, open items, what a successor would get wrong untold). This file has one writer: this session.

## 2026-12-21 (R20, Phase 1) - roadmap and README brought to what landed (dev 5976d65)

docs/revamp/roadmap.md: a row and an entry for R20 Phase 1 (done, 5976d65, what it changed, what is deferred); the checks block now says 555 unit tests and 45 Playwright tests (43 run, 2 skipped, about 13 minutes); the code-page lists ui/when.ts. v6/README.md: core table gains read-state and page-health; ui row names when.ts; npm test line says 555. CHANGELOG.md untouched (Release Ops's). AGENTS.md also still says "391 tests" in its build block: it changes only on the owner's typed word, so it is left and flagged to Chief of Staff.

Deferred, not built (logged for the next touch of those files): (1) the Librarian's nit - the hand-off paragraph left as a comment in ui/tokens.css; (2) the Librarian's nit - "After 5 minutes" as a literal in ui/screens/settings.tsx (should come from PAGE_FAIL_AFTER_MS); (3) N1 - the status dot sits 90-230 px from the counts at 1280-1365 wide (.fresh / .fresh-split in ui/tokens.css).

## 2026-12-21 (R20, Phase 1) - clock-proof help sentences; merges of QA's tests-only tips

Design's correction on b746ba3 (37c513c) is in line.md, accounts.md and digest.md word for word: no clock time a retake would move, DHA-2 as "Page did not load, 3 min", no note about D10 (it was never pasted into digest.md; the picture's sentence stands alone). reports.md stands. Nothing retaken. QA's um-qa-accept2 tip 7b9985a merged at 194247f (tests only), after c7c7e62 at b746ba3.

Proof: typecheck exit 0; npm test 555/555; smoke not run (QA's).

## 2026-12-21 (R20, Phase 1) - QA-R20-15: dimming by ink, never by opacity (Design ruling 22)

Design's block (docs/design/v6-phase1-honesty/dimming-tokens.css, ba8590f) is in v6/ui/tokens.css as written, appended after the Phase 1 rules. The five opacity declarations it replaces are deleted from their rules (.tok.asof .85, .row.asof .62, .row.opened .85, .days7 > div.none .55, .asof-row td .62), so the block is not the only thing holding them at 1. --asof-ink = --ink-2 (name at weight 500, the dashed token's initials), --asof-ink-2 = --ink-3 (everything else in the row); .tok.asof and .tok.opened are filled with the surface; the Open chat button in a dimmed row is untouched (full strength). No colour was chosen by me.

Also merged QA's rebased um-qa-accept2 (06782b6, c04bf06): the account-detail help shot waits for the account page.

Proof: typecheck exit 0; npm test 555/555; help:shots 2 passed; looked at line-after-gap, digest-after-gap, reports-covers (dimmed rows and the Sat/Sun days are readable at full opacity). QA's B23 (axe on the built app) NOT run: smoke is QA's.

## 2026-12-21 (R20, Phase 1) - D10, two nits, four pictures placed

D10 (honesty): the digest's recentNote treated every day that was not "recorded" as "not recorded: the app did not run", so a partly watched Friday (25 min in the covers) read as not recorded. Now days with state none read "Saturday and Sunday were not recorded: the app did not run."; days with state partly read "Friday was recorded only in part."; both can follow one another. "Yesterday was not recorded" in the summary likewise says "recorded only in part" when yesterday was partly watched. Tests in app/view-model-reads.test.ts.

Nits: `watchedText` (core/report.ts) says "under 1 min" for a day watched less than a minute, never "0 min" - used by the coverage line, the day's label, the covers panel in ui/screens/reports.tsx and "Today so far". The digest title says "since Mon 14 Dec" when the oldest read is a week or more back, and the weekday alone within the week (`sinceWhen`).

The four new pictures are in the help pages with Design's sentences, word for word: line-after-gap (line.md), accounts-states (accounts.md), reports-covers (reports.md), digest-after-gap (digest.md). Pictures retaken (npm run help:shots, 2 passed); looked at digest-after-gap, digest and reports-covers.

Proof: typecheck exit 0; npm test 555/555; smoke not run (QA's).

## 2026-12-21 (R20, Phase 1) - QA-R20-14: a failed load is no longer taken for a loaded page

Cause: after a failed main-frame load Chromium shows its own error page and that page "finishes loading" too; `getURL()` keeps the address that was attempted, so main.ts's `startsWith('chrome-error:')` never matched, `onLoaded` ran and the episode said "The page has loaded" instead of "Page did not load". Probed in a throwaway Electron script (not the app): the order is did-start-loading, did-fail-load (-324 ERR_EMPTY_RESPONSE, main frame), did-finish-load, with getURL() unchanged and `location.protocol` "chrome-error:".

Fix: the failure comes from the load itself. `did-fail-load` (main frame, not -3) sets a flag, cleared at the next `did-start-loading`; `did-finish-load` counts a load, and injects the reader, only if `isRealLoad(flag, document protocol)` (core/page-health.ts): no failure since the load began, and the document actually there is not "chrome-error:" (asked with `executeJavaScript('location.protocol')`; a document that cannot be asked is not counted). The episode itself was already started at the moment of the failure by `onLoadFailed`, so the account reads Page did not load / not reading from that minute and the next good read ends it, as before; no change to the ladder or to what an integrity failure does. Unit test in core/page-health.test.ts.

Proof: typecheck exit 0; npm test 552 + 1; QA's red smoke test not run (QA's).

## 2026-12-21 (R20, Phase 1) - Design signed Phase 1 at fdac6c5 (61bb7e1); N1 deferred

Design's ruling 21: the name yields between 1400 and 1520, as built. The 1440 picture set was already retaken in ca4ae7b (date and counts, the mark, no name), after QA's seeds merged; nothing to redo.

**Deferred, not this round (Design's nit N1):** from 1280 to about 1365 with the date hidden, the status dot stays at the left of the freshness group, 90-230 px from the counts. At the next touch of that rule, either the dot moves with the counts or the group is as wide as what is shown (`.fresh` / `.fresh-split` in ui/tokens.css).

## 2026-12-21 (R20, Phase 1) - QA's seeds merged (um-qa-accept2, 4d21789); pictures retaken, four new

Merged um-qa-accept2 (QA: the four help-picture seeds, a fortnight with a hole, the "Sat." literal fix, the heading wait, and a test for a real failed load) as 828251b. `npm run help:shots` passes both tests (5.5 min); all 22 pictures retaken and the four new ones taken: line-after-gap, accounts-states, reports-covers, digest-after-gap. I looked at all four, account-detail and the line. Two things found in them and fixed: "Fri 6:22 / am" broke with "am" alone on a line (the no-break space now holds the clock's am/pm as well: ui/when.ts), and the digest said "once some accounts has been read" (now "have"). The four new pictures are not yet referenced from any help page: that is Design's text to place (the pages, not the pictures, are what Design keeps true).

**QA-R20-14 is a product finding, not mine to leave:** QA's new test for a real failed load is red on ab00772 on purpose: after a failed main-frame load `getURL()` stays at the attempted address, so main.ts takes Chromium's error page for a page that loaded. Not touched here; asked Chief of Staff whether to fix it on this branch.

Proof: typecheck exit 0; npm test 552/552. Smoke not run (QA's).

## 2026-12-21 (R20, Phase 1, fifth fix round, T2) - the date in the title bar is whole or gone

Design's T2 (ruling 20): the date no longer ellipsises through its time, and the name's return no longer takes the date's room. Built: date and counts are two whole pieces in a one-line, row-reverse wrapping group (counts first, date to their left); the one that does not fit wraps onto a second line the group cuts off, so "Oldest Tue 6:10 pm ·" is whole with its dot or absent. The counts never wrap or shrink; shrink factors and pills as built in T1. The date is hidden below 1280 by a rule again (the compact bar's smaller spacing otherwise showed it at 1279 and hid it at 1280). The name now shows from 1520 up, measured: the date is whole from about 1375-1399 px with the longest counts ("12 reading · 10 not reading") and without the name; the name is 119 px plus an 18 px gap, so both fit together from about 1515. Nit: the lane and Accounts labels hold "Tue" and "6:10 pm" together with a no-break space (ui/when.ts `holdWeekday`, applied in the two labels only; the view model's text and the tests keep the plain space).

Measured with four pills and the badge, long tail: 1100 hidden, 1279 hidden, 1280 hidden, 1366 hidden, 1376 hidden, 1399 WHOLE, 1400 WHOLE, 1440 WHOLE, 1519 WHOLE (name none), 1520 WHOLE (name shown), 1600 WHOLE; the bar fits the window and the counts are whole at every one, pills neither overlap nor clip. The date is hidden up to about 1376 and whole from there up: monotonic, one change. Short mix ("3 reading · 1 not reading"): hidden 1100/1280, whole from 1366 up, name from 1520. Not checked: dark theme (colour only), the failure-rows scene itself (same width class as the mix). Pictures not retaken (taken at 1440; the title bar there now shows the date whole and no name, which the pictures' bar did not show before either way: unchanged apart from the name).

## 2026-12-21 (R20, Phase 1, fourth fix round, T1) - the title bar fits at every width from 1100

Cause (Design's, confirmed): `.tb-right .fresh:has(.fresh-tail) { flex-shrink: 0 }` kept the whole span at full width at 1280+. Built as Design preferred: the span shrinks. The date and counts sit in a grid (`minmax(0,1fr) max-content`), so the span's own minimum is the dot plus the counts; `.fresh` and `.tb-right` shrink at factor 8 against the location pills' 1, so the date gives way first (ellipsis), the counts never, the pills only if that is not enough. One more fact: with four pills, the Needs you badge and the counts, the bar's least width without the date and without the product name is about 1210 px, and with the name about 1350 px, so the product name now gives way below 1400 px (the mark stays) instead of the pills clipping. That is a layout change Design did not draw; say if it should be otherwise.

Checked by measurement in the browser pane (four pills, the badge, the mix "3 reading · 1 not reading"), at 1100, 1279, 1280, 1340, 1400, 1440: the bar's width equals the window's, Close's right edge equals the window's, the counts are never clipped, the pills neither overlap nor clip. Date left: 0 px at 1100 and 1279 (dropped), 35 at 1280, 91 at 1340, 19 at 1400, 57 at 1440 of 115. Not checked: the failure-rows scene (same width class of tail), a very long tail ("12 reading · 10 not reading") at 1280, dark theme. Pictures not retaken (the 1440 bar in them is unchanged).

## 2026-12-21 (R20, Phase 1, fourth fix round) - Design's sign-off of 1c8b3a2: L1, A1, ruling 17

L1 `.lane` and `.lane-label` have `min-height` (66/74 px), not a fixed height, so a lane grows to fit its label and a label never crosses a rule; rendered with the four-line F-11 label ("3 waiting now, 1 of 2 read" / "1 not read yet · 5 as of Tue 6:10 pm" / channel count) at 1100 wide: name clear of the top rule, count clear of the bottom one (dark theme not rendered; colour only). Ruling 17 the Accounts location label takes the lane's words ("5 now, 1 of 2 read", "not read yet · 7 as of ...", "N now" when all were read). A1 the "Choose an account" flash was a real one: the screen drew it between the click and the account's page arriving from the main process. `AccountDetailScreen` now draws nothing (busy) while an account id is set and its page is on the way. The picture step in QA's spec (smoke.spec.ts ~1589) still takes the shot right after the click without waiting for the heading, so a slow run could catch the empty frame; QA may want `await expect(heading(win, ...))` before `shot('account-detail')`. The picture is retaken and shows the account page.

## 2026-12-21 (R20, Phase 1, third fix round) - Design's sign-off of 2549fd0: D-S1, D-S4, D5, D7, D8, D9, ruling 16

D-S1 the title bar's freshness is two parts, `lead` (the date) and `tail` (the counts); the counts never shrink (`.fresh-tail`, and a bar with counts does not shrink as a unit), the date gives way first, and under 1280 px the date is dropped and the counts stand alone. Rendered at 1100 wide with four location pills and the Needs you badge: "3 reading · 1 not reading" whole; at 1280+ the whole sentence. Dark theme not separately rendered (colour only, no layout change). D-S4 the account subtitle lowercases only the first letter ("not ready, 3 min · as of Tue 6:10 pm"). D5 `notReading()` in core/read-state.ts:77 is the one rule: any failure episode (Not read yet, Not ready, Page did not load/stopped) from its first minute, and behind, and the owner-needs states; the title bar and the Accounts summary both use it (`ReadView.notReading`), ink not red until a failure is declared. D7 `episode()` (read-state.ts:242): under a minute the label has no number. D9 the Histogram's target label sits above the plot (ui/charts.tsx Histogram, pt 34, label y 14). Ruling 16 built in the lane note (two lines, "3 waiting now, 1 of 2 read" / "nobody waiting in 1 of 2 read", then "1 not read yet · N as of ..."); seen in the Main branch lane of line.jpg.

D8, what fires and when (file:line): the old trigger is `readersStopped` (core/events.ts:176), "three failed reads in a row", read from the reading record by main.ts:1078. It counts only reads that THREW ('failed'), not empty ones, but with a read a minute it could fire at about 3 minutes, before N. It now also needs the run of failures to have lasted N minutes from the first failure after the last good read (`since`, minMs = pageCfg.failAfterMs); test in core/events.test.ts. The other "Not reading" early alarm was the channel module's tone (view-model.ts:877 `readerHealth`): 'late' from the first failed read, which is what put "Instagram reader: Not reading" in Needs you at 0 min. It is now 'neutral' (the words stay) until an account on that channel has been declared failed (page-failed or reader-stopped); a channel with no account reads (Google reviews) has no clock and keeps its tone. The page episode, the not-ready clock and the notification all use N = 5 min (pageCfg.failAfterMs). Settings > Notifications says "After 5 minutes without a good read, once until it reads again". Intermittent keeps tone 'due' (some reads landed; not part of this ruling).

Pictures: all retaken, looked at line, needs, reports-reply-times, accounts and reader (reports unchanged).

## 2026-12-21 (R20, Phase 1, second fix round) - Chief of Staff's re-read C1-C6

C1 lane "N as of ..." and "N not known" and their dates now come from `laneStats` (asOf, asOfWhen, opened) and `openedWhen`, counted from the uncut lists; the Accounts label reads `line.asOfTotal`/`asOfWhen`. Test: 80 old chats, 60 drawn, lane says 80. C2 NOT built: waiting for Design's words for a location with one account read and one not (`laneStats.accounts/current` are there). C3 `asOfWaiting` leaves out a signed-out account (test). C4 a sign-in page now ends the page episode (`onRead` + `armPage` in the signed-out branch) and `pageFailed` skips signed-out accounts: one alert. Not unit-testable (main.ts); read, not run. C5 help: Needs you says **Details**; strip states Healthy / Intermittent / Not reading / Idle; "Waking up" dropped (nothing writes it); "Page stopped" with "for 5 minutes" under it; "As of Tue 6:10 pm"; account-detail title is the state label. C6 salon wording gone from the preview rows.

Notes, one line each: work.tsx "N more customers were waiting" - left; it describes the dimmed as-of rows and is true, say if Design wants other words. view-model "saved list" sniff of read.detail - left, not changed this round. preview-state `channelCounts: []` - left, preview-only; the preview shows no channel split. reports.tsx sum - moved into the view model (`repliesBefore64`). forgetHere not dropping pageHealths/pageTimers - left, a map leak only; to fix with the next main.ts round. smoke.spec.ts items are QA's.

## 2026-12-21 (R20, Phase 1, fix round) - QA's and Design's findings built; pictures retaken

Tip: `um-phase1-honesty`, code `1805a70` (+ the thrown-read clock and the pictures in the commits after it). Gate at the tip: `npm run typecheck` exit 0; `npm test` 548 tests, 548 pass, 0 fail. Smoke NOT run (QA's).

Built: S1 the mix form "Oldest Tue 6:10 pm - 3 reading - 1 not reading" (only for the mix; "reading now"/"not reading" stay otherwise). S2 "have". S3 "needs". S4 "Not ready, 3 min - as of Tue 6:10 pm". S5 "None yet" / "No reply measured today". S6 "signed in but not ready for N minutes". D1 "Partly recorded"/"Not recorded" drawn on the chart where the column is wide enough, "*" on a partly recorded day, footnote under the chart. D3 "it recorded 5 of 7 days, this week 3.". D4/QA-R20-5 `laneStats`, `channelCounts`, `lastReadWhen` come from the view model (tested at 396 waiting; DHA-2's 12 are none of the longest 60 and still count). QA-R20-3 a lane says "not read yet" from the view model's current count; nothing read and nothing old: the sentence plus "Why it takes a minute or two", no chart. QA-R20-4 the strip chip is the freshness ("Read just now"), the Accounts cell keeps "Reading". QA-R20-10 / ruling 7 an empty (or thrown) read starts the not-ready clock with kind `page`: "Not read yet, N min" to 5 min, then "Reader stopped"; counted under "not reading" in the strip, the title bar and the Accounts summary ("N not reading"), never "reading now". QA-R20-9 selection effect (QA's patch). QA-R20-11 `help/line.md` explains the 60 cut. QA-R20-12 `replyNote`: "N replies measured before 6.4" / "N replies, M of them measured before 6.4" / "in opening hours" only with none before. QA-R20-13 digest times "9:11 pm", no tab. H1-H5 in help. Also fixed in passing: the Reports summary printed "null, 7 recorded days each." (mine, from ruling 6) - now left out, and a test says no "null" reaches the sentence.

Decisions of mine: 24 h limit on a carried verdict stands (Design ruled it so); pre-6.4 days count as Recorded and an arrow needs the same NUMBER of recorded days (Design confirmed); LC6 flat 90 s accepted; the page-cannot-be-read episode uses the same N clock as "not ready". The failure marker's colour is not decided (ring, ink, as ruled).

Not checked: dark theme; the title bar at 1100 wide with three location pills and the longest mix (the form is Design's own, ~46 characters, but I did not render it at 1100); the new pictures `line-after-gap`, `accounts-states`, `reports-covers`, `digest-after-gap` (they need QA's smoke seeds, which are not mine to edit). Seen in the retaken pictures and NOT mine: the "Target 15 min" label sits on top of the 15-30 bar's value in the Reply times histogram.

Hand-over: Phase 3 is on `um-phase3-sync` (3d15ba9), unchanged; its SHARED_LIMITED sentence still needs Design's reworded wording.

## 2026-12-20 (R20, Phase 1, late) — Design's rulings 3-6 applied; branch um-phase3-sync cut

On `um-phase1-honesty`: e2ba0ed (ruling 3: a page that has loaded but not been read says "Not read yet, N min", then "Reader stopped"; the
episode records `loaded`, `core/page-health.ts` onLoaded; words in `core/read-state.ts` readWords), 405d9da (the reading record's declared failure
says "Reader stopped" when the page had loaded, `core/events.ts` page-failure line, `loaded` flag from `app/main.ts` handlePageStep), 2deac41
(ruling 6: "Recorded · before 6.4" in the coverage panel; the note beside an arrow ends ", N recorded days each"; ruling 5's "All caught up
unsaid while a Not-known row exists" was already so, pinned at `app/view-model-reads.test.ts:235`). Proof at 2deac41: typecheck exit 0; npm test
544 tests, 544 pass, 0 fail. Title bar: kept as built ("N reading now" / "N not reading", each for its own accounts; Chief of Staff's ruling).
Still owed on this branch: the help pictures, when QA's seed fix lands (QA's file).
`um-phase3-sync` cut from dev 92ad99f in its own worktree `.claude/worktrees/um-builder-sync` (HIGH, Q19 go relayed 2026-12-20).

## 2026-12-20 (R20, Phase 1) — every screen group built; "screens ready" except the help pictures

Branch `um-phase1-honesty`. Commits after group 1, in order: 4a16924 (the verdict's age, B8/A8), c919ed5 (Reports: day states, coverage,
comparability, opening-hours timing and closers, Instagram "Not measured", B13–B17/A4/A9–A12), 40f3148 (digest B18/A13, chart labels
R10 B19, 1100 title bar R5 B20), f88f6ed (support report C2/B17/B28, `app.log` read line `firstFigures`, CSV and weekly coverage,
assistant facts, LC6 wake settle), afefe9f (help text and CHANGELOG).
Proof at afefe9f: `npm run typecheck` exit 0; `npm test` 541 tests, 541 pass, 0 fail (507 after group 1). Broken on purpose and
restored: removing the opened-on-phone clause from `isAwaiting` (1 red), counting partly recorded days in the 7-day totals (A9 red).
Looked at in a browser build on invented data: Reports overview and Reply times (1440 and 1100, light), the digest (1440, light), the
line after a gap (1100) and the title bar at 1100 (one row, nothing clipped). **Not looked at: dark theme, 1100 Reports/digest, the
verdict-age group in a browser after the final build.** `npm run smoke` not run (QA's).

Differences from the lists, each one line:
- **Carried-verdict limit is 24 h** (`CARRIED_VERDICT_MAX_MS`). The drawing gives the rule, not the number: this is MY figure, for Design or the
  owner to rule on. Snapshots written before this have no age: counted as before until their next carry, which dates them by the previous
  read (it can make an old carry look a little younger than it is). The rule applies to every channel; WhatsApp only carries for
  revoked/unknown last messages, yet its group header says "Opened on the phone" too.
- **A day record from before 6.4 has no watched minutes and counts as Recorded**; a day with measured replies but no record (v5 import)
  is Recorded too. Across accounts a day's state is the most any account watched. Watching = the minutes between two reads at most
  10 min apart, inside the location's opening hours (all minutes with none), split over midnight; today starts at 0 after upgrade.
- Today's totals include today when partly recorded (it is "today so far"); 7/30-day totals never include a partly recorded day, but its
  figure is still drawn (hatched). A week-on-week comparison needs the same number of recorded days in both ranges (not the same days).
- FG6 as built: a customer's closing message (word rules only, not the model) never starts the reply clock; samples have `inHours: true`
  from 6.4. Old samples stay in 7/30-day ranges (labelled "measured before 6.4") and are out of Today.
- Digest: when yesterday was not recorded the right panel shows the last recorded day within a fortnight, with its breaks; the stale
  title names the channel when it is one ("WhatsApp"), else "some accounts".
- LC6 as built: the not-ready clock does not start until 90 s after a resume (60 s is the earliest if the store says ready, which it
  cannot while not ready, so effectively 90 s); page-load failures are not deferred (their 5-minute ladder already outlasts a wake).
- Title bar at under 1280 px: name hidden, "Ctrl K" label hidden, tighter gaps; the freshness text is not clipped at 1100 with four
  locations.

**Blocked, for QA:** the help pictures. `npm run help:shots` fails in `tests/smoke.spec.ts` (QA's file) at "customers are waiting" because
a seeded snapshot now reads "Reading now" until a read lands on the run (correct by the new rule). Its seed needs a landed read; the new
pictures (line-after-gap, accounts-states, reports-covers, digest-after-gap) are not made and no help page references them. Help TEXT is
in. Roadmap `E2` and the board row are left to Chief of Staff; README unchanged.

Next: tell Chief of Staff "screens ready" (minus pictures), then cut `um-phase3-sync` from dev (3a SY10/SY11, then 3b R4; HIGH: rules:test
green and four sign-offs), answering Design's two sync questions with file:line in this log.

## 2026-12-20 (R20, Phase 1) — group 1 "the first screen after a gap" is built; ready for QA's seeds

Branch `um-phase1-honesty` (cut from dev, dev merged in 2026-12-20). Owner's go: "Yes, build it" (Q22, 2026-12-09); "resume
phase 1" typed here 2026-12-20 after a pause. Commits, in order: 2d4dc63 (core: `core/read-state.ts` — one model of what this PC
knows about each account's reading, its words, `directionNotReady`, `loadStep`; a page episode ends on the first good READ,
QA-R20-1), f1e5f41 (view model + main: `lines` per location, `accountReads`, as-of rows, this run's clock, not-ready episodes,
reader-stopped alert RD8), 6c8410e (the line, Accounts, Needs you), b5e308c (title bar, pills, rail badge).
Proof at b5e308c: `npm run typecheck` exit 0; `npm test` 507 tests, 507 pass, 0 fail (493 before this group; 14 new in
`app/view-model-reads.test.ts`, 26 in `core/read-state.test.ts`). I broke the not-current filter in `waitingQueue` on purpose:
3 of the new tests went red (as-of counted nowhere; nothing alerts; "not all caught up"); restored, green.
Covers (QA's ids): B1–B6, B9–B11, A1–A3, A5–A7, A14–A16 in part — the view-model side is tested; the drawn side is looked at in
a browser on built data (gap scene and first-figures scene, 1440, light) and matches the drawing; I have not taken both widths
or the dark theme yet. **Not run: `npm run smoke` (QA's).**

Where my build differs from the lists I received, one line each:
- First figures = the saved list always, or a store read until two consecutive store reads hand over the same chat count.
- "Behind" is 10 minutes, or twice the read interval if that is larger (a 15-minute setting is not "behind" at minute 11).
- With no facts from main (previews, older tests) an account that has a snapshot counts as read, so nothing dims in a preview.
- Wording caveat for Design: a page that loaded but has not produced a good read yet still says "Page did not load, N min",
  because the episode ends on a good read (QA-R20-1), not on a load.
- The title bar's "Oldest read … · N reading now" counts accounts with no read from this run; "behind" accounts are included in the oldest.
- The account cell for an account not read on this run says "5 waiting, as of Tue 6:10 pm" in dim ink; `waiting` on the view
  model's account row is now only the count from THIS run (null otherwise); `asOfWaiting` carries the old one.

Still to build in Phase 1, in QA's order: verdict's age (Instagram), Reports, digest, chart labels (R10) and the 1100 title
bar (R5), assistant facts / support report / `app.log` read line / export coverage, wake settle (LC6), help text and pictures,
CHANGELOG/roadmap/README. Then Phase 3a/3b on `um-phase3-sync` after "screens ready".

## 2026-12-08 (rulings applied) — Design's tile and wording rulings, and the assistant's "nobody" facts

- The commit after d6767c8: QA-R1-1 the Chats read tile, one wording at every width (known: unit "of 1,412", note
  "in the last read · stopped at the limit set in Settings"; fallback: unit "at least", note "in the last read; the
  saved list holds more"); QA-R1-4 the health line says "Settings › Look and reading"; the assistant makes none of
  its "nobody"/zero facts while any account is capped (the per-account fact stands alone; positive counts still
  said; control test); account-detail.jpg retaken. Proof: typecheck exit 0; npm test 413/413. Nothing waits on
  Design any more.
- Not decided here: the assistant treats "any account capped" as in scope for every global fact; it has no location
  filter, as the signed-out line has none. If Design wants the zero facts to return for a location whose accounts are
  all uncapped, that is a per-location rule and a new decision.

## 2026-12-08 (after QA's runs) — Design's and QA's follow-ups in one commit; two items wait on Design

- d6767c8, on top of 1578cd8 (QA's two runs green there: typecheck 0, node 410/410, smoke 36 passed twice, axe 0):
  the assistant fact per capped account (`capFact` in core/read-cap.ts, `readCaps[].fact` on the view model,
  core/assistant-summary.ts adds it under the account's location and no longer says "nobody is waiting" of that
  location; unknown or no cap adds nothing; two new tests); the fallback tile unit "in the last read; the saved
  list holds more" with its test; line.jpg retaken as the sixth picture; roadmap.md §5.10 marked built in R1 and
  the §6 sentence rewritten (QA-R1-2; Chief of Staff adds the merge sha); the Settings stepper reads STEPS.
  Proof: typecheck exit 0; npm test 412/412.
- **Waiting on Design, not done:** QA-R1-1 (the 1100 "Chats read" tile breaks "…in the last / read / Stopped…"; the
  exact break comes from Design) and the "Settings › Reading" (screen, view model, boards) against "Settings ›
  Look and reading" (help/accounts.md) wording. Apply both as one more small commit when the rulings arrive.
- What a successor would get wrong untold: the assistant's global facts ("Nobody is waiting.", "Nobody is past the
  target") are unchanged and ignore the cap, exactly as they ignore a signed-out account; the cap fact sits
  under the location only.

## 2026-12-08 — R1 complete on the branch: five help pictures in, holding for QA's runs

- 0964d4f: the five help pictures (accounts, account-detail, settings-look-and-reading, needs, lost-login),
  retaken with `npm run help:shots` from QA's seed and each looked at before the commit. The shoot did not race
  this time (account-detail shows the account, not "Choose an account"). The lost-login picture shows "16 good
  reads" then "32 good reads, all stopped at the limit · The last saw 1,000 of 1,412 chats read, 8 waiting."
  The other seventeen pictures the shoot rewrites differ only by re-encoding and were discarded.
- Code tip before this log commit: 786780e, plus the pictures. Proof on the final tree: typecheck exit 0; npm test
  410/410 (pasted to Chief of Staff). Holding for QA's checks and two smoke runs; no writes in the worktree.
- Notes for QA and Design, not changes: the Settings stepper still reads "1000 chats" (its own format, from before
  this slice, no separator); line.jpg also changed with the headline sentence and was left out because Design's
  list names five pictures.
- Deviations from the lists, unchanged, all one line each at Design's sign-off: the fallback sentences are derived
  from Design's rule in core/read-cap.ts; the fallback figure tile reads "1,000 · at least, in the last read".

## 2026-11-29 (later) — Usage limit reached mid-step: pictures not yet committed

- Since the entry below: dev merged twice (dbc0a68 with QA's seed f02db50/814455e, e1a2224 and the acceptance
  list d462f72; 7d1778f with Design's help-wording e08ee87). 69501d9: Design's three sign-off words (fallback
  health line "older conversations"; single capped read "Good read, stopped at the limit"; lost-login help
  examples 16 and 32) and acceptance A11/C3 (support report bare numbers: "1000 of 1412 chats, 145 waiting ·
  stopped at the limit"). 786780e: two things the first pictures showed — the Settings sentence's account
  name inline (the row's bold is block-level), and the Reader working line counts the limit, not the seeded
  snapshot's length. Last proof: typecheck exit 0; npm test 410/410. Tip 786780e, tree clean.
- **Left undone: the five help pictures.** `npm run help:shots` ran twice. The first set was right except the
  two fixes above (the lost-login picture reads "16 good reads" then "32 good reads, all stopped at the
  limit · The last saw 1,000 of 1,412 chats read, 8 waiting."; the Needs you, Accounts and account pictures
  show the mark). The second set, after the fixes, captured "Choose an account" for account-detail.jpg (the
  shoot raced the detail screen; it finished in 4.6 s against 10 s), so the whole set was discarded with
  `git checkout -- v6/help/shots`, nothing committed. Next session: run `npm run help:shots` once more, open
  account-detail.jpg, settings-look-and-reading.jpg, needs.jpg, accounts.jpg and lost-login.jpg before
  committing, and commit all retaken pictures in one commit; then typecheck and node --test pasted, tip to
  Chief of Staff, then HOLD for QA's two runs in this worktree.
- What a successor would get wrong untold: do not commit a picture set without looking at account-detail.jpg
  first; `npm run help:shots` is not `npm run smoke` and is Builder's to run; the fallback wording and the
  tile's "at least, in the last read" are accepted deviations noted for Design.

## 2026-11-29 — Read-cap slice built (R1): four code commits, help text in, pictures waiting on QA's seed

- Q1 approved: owner, 2026-11-29, in the Chief of Staff chat, "Yes, build it" (board Q1). Start ritual done:
  dev merged at a21be8a, roster and board read, `npm install` in the worktree (QA's runs were over).
- Commits on `um-builder-read-cap`, each with typecheck and `node --test` in its body:
  0e67f9a reader (core/read-cap.ts; bridge `held`/`limit` before the cut; fallback `max + 1`; `capped` on
  ReadResult) · c707df7 main (snapshot keeps the cap, undefined = unknown; reading record groups capped reads;
  app.log `limit`/`held` counts only; support report) · 99cd66b screens (view model `readCaps` rows with every
  surface's words; headline follows the filter, Needs you "Read limit" does not; Accounts cell; figure
  "1,000 of 1,412"; fourth health line with the three-dot mark; Settings sentence per account;
  app/view-model.test.ts new) · 1d8df1a help text (Design's lines verbatim in accounts, account-detail,
  settings, line, lost-login). Last proof: typecheck exit 0, tests 410 pass 410, vite build ok.
- Where the build differs from the lists: the fallback's sentences for the headline, cell, Needs you detail
  and health line are derived from Design's rule ("the saved list holds more than this"), not given word for
  word; the fallback's figure tile reads "1,000 · at least, in the last read". Two of my own tests from
  aa54dd2 were tightened (explicit null for reached-the-end; case-insensitive "at least"). All in
  core/read-cap.ts and view-model.ts, one line each to change at Design's sign-off.
- Open: the five help pictures (`npm run help:shots`) need one capped WhatsApp account in QA's
  help-screenshots seed (tests/smoke.spec.ts ~1367, `'main-wa'`: add `capped: { limit: 1000, held: 1412 }`;
  a few `read` events with the same object would show the capped group on the reading record). Asked QA
  2026-11-29; no reply yet. Then: QA's checks, Design's sign-off against docs/design/v6-read-cap, Librarian's
  lessons check, Chief of Staff's diff read, merge to dev.
- What a successor would get wrong untold: `AccountSnapshot.capped` absent means unknown and must stay
  absent (never default it to null); the Needs you badge counts `readCaps` from the whole queue, not the
  60 drawn rows; the help never says "cap"; the line boards in docs/design/v6-read-cap still show the old
  lib.js sample strings (df7a985) and are retaken only after merge, as agreed.

## 2026-11-08 — Read-cap slice: drawing signed, tests first, no product code

- Worktree `.claude/worktrees/um-builder-read-cap`, branch `um-builder-read-cap` cut from dev @ ff2869a,
  dev merged in at 5587508. Tip 301dd06.
- Drawing `docs/design/v6-read-cap/` (0b1c73f, 5d77635, 0b6fdab words settled with Design, 7a3cd37 reading
  record groups) — Design signed. Tests failing on purpose: aa54dd2 (core/read-cap.test.ts, snapshot,
  events, reader). Field names: diag.held/limit, ReadResult.capped, AccountSnapshot.capped (undefined =
  unknown, null = reached the end), ReadEvent.capped. Build list carries help/line.md and help/lost-login.md.
- Waiting on Q1. `npm install` in the worktree after QA's runs end.
