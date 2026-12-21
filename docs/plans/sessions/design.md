# UM · Design — session log

Newest entry on top. Each entry: what, shas, what is needed from the owner, any owner's-PC line written out in
full. Committed on `dev` after every entry; chat is a copy. The last entry before a hand-over is the hand-over
(state, hashes, open items, what a successor would get wrong untold). This file has one writer: this session.

## 2026-12-21 — Phase 1 check on b746ba3: sign-off at fdac6c5 carries; D10, nits, ruling 22 pass; one help-text correction (mine)

- D10: digest-after-gap now reads "Saturday and Sunday were not recorded: the app did not run. Friday was recorded only in part."; digest.jpg says "since Mon 14 Dec"; coverage says "Mon under 1 min". Ruling 22 on the built screens (scratch copy of b746ba3, axe color-contrast at 1440): 0 failing nodes on the line after a gap, the digest (stale and fresh), the coverage panel, Accounts, caught-up 3 and the verdict, light and dark; the dimmed rows read as dimmed (frames opened, both themes, 1440 and 1100). Title bar re-measured at the ten widths, both themes, three scenes: 60 renders, 0 failures, identical to fdac6c5. Help pages: the four placements are where I put them and the pictures are present; but three of my sentences quote a clock time or a state the retaken pictures no longer show (DHA-2 is now "Page did not load"): my error, corrected text in help-wording.md. Docs only.

## 2026-12-21 — Deferred: the line's account strip at many accounts (QA-R20-17)

- QA's walk on fdac6c5: with 22 accounts the strip lays cards on top of each other at 1280 (names and "Not read yet / Last read" collide, cut at the right edge); 8 accounts are fine. Beyond today's real count, so not this round. At the strip's next touch I owe a ruling: wrap to rows (my lean: cards keep their size, the strip wraps, never scrolls sideways, so no account is hidden) and a cap with "and N more" only if wrapping costs the lanes their room. Added to my deferred list beside D6 (AM/PM), the 3180 min palette row, crimson failure marks, N1 (the dot detached from the counts, 1280-1365). QA's title-bar walk at ten widths agrees with mine. Docs only.

## 2026-12-21 — Ruling 22: dimming by ink, not opacity (QA-R20-15 / B23)

- Chief of Staff asked for dimming values that hold AA in both themes for the as-of rows, the strip token and the digest's owed list. Ruled: ink, not opacity; --asof-ink = --ink-2, --asof-ink-2 = --ink-3 (no new colours), the dashed token filled with --surface. Exact CSS in docs/design/v6-phase1-honesty/dimming-tokens.css. Checked on the built screens in a scratch copy of 664c8b0: axe color-contrast 64 failing nodes before (reproduces QA, incl. the not-recorded days on the coverage panel, which QA's list did not name), 0 after, light and dark. Docs only.

## 2026-12-21 — Help pictures on ca4ae7b: 25 of 26 pass, digest-after-gap held (D10); sentences and places for the four new ones

- The 22 retaken at 1440: all bars checked, mark and no product name, date and counts whole, Close at the edge (ruling 21 holds). Line-after-gap, accounts-states, reports-covers pass against the drawing (rulings 16, 17, 6, 2).
- **D10, digest-after-gap held:** it says "Friday, Saturday, Sunday were not recorded: the app did not run", but Friday is partly recorded (Reports shows Fri 25 min, and the last read was Fri 6:34 am). Cause: view-model.ts:1327 takes every day that is not "recorded" (so "partly" too) as "not recorded: the app did not run". Fix: none-days "Saturday and Sunday were not recorded: the app did not run." and partly days "Friday was recorded only in part." The panel also never names the last recorded day (Thursday); acceptable, not blocking.
- Nits: (a) "Mon 0 min" on a partly recorded day: under a minute should say "under 1 min", not 0 (ruling 15 spirit), in the covers panel and the coverage line; (b) digest.jpg says "since Monday" on a Monday (the read was 14 Dec, seven days back): when the last read was a week or more ago or the weekday is today's, name the date ("since Mon 14 Dec").
- **Sentences and places for the four new pictures:** docs/design/v6-phase1-honesty/help-wording.md, last section (line.md after the partial-WhatsApp paragraph; accounts.md after the location-label paragraph; reports.md at the end of "What this covers"; digest.md after the "What it shows" list, its last sentence only with D10 fixed). Docs only.

## 2026-12-21 — Phase 1 SIGNED on fdac6c5 (T2 and the nit), ruling 21

- Title bar at 1100, 1279, 1280, 1366, 1376, 1399, 1400, 1440, 1519, 1520, both themes, three scenes: 60 renders, 0 failures; date and name whole or absent, one change as the window widens; "Tue 6:10 pm" held in the lane and Accounts labels. Ruling 21: the name yields between 1400 and 1520 (the date is the oversight fact); 1440 pictures retaken to match, I check the retake. N1 (the dot detached from the counts at 1280-1365) carried as a nit. Four pictures await QA seeds. Docs only.

## 2026-12-21 — Phase 1 rerun on ab00772: L1, A1, ruling 17, T1 pass; not signed on T2 (cut time)

- Title bar measured at 1100, 1279, 1280, 1366, 1399, 1400, 1440, light and dark, three scenes (breakpoint lesson): bar always fits, Close at the window edge, counts whole, pills clean. L1, A1, 17 fixed, 22 pictures good. Open: T2, the date ellipsises through its time ("Tue 6:1…") and loses its separator; the date must be whole or absent; name threshold must not cut the date. Rulings 19 (name hides below 1400, accepted) and 20 (whole or absent). Dark renders of filters/caught/failrows/reader/lost-login not all opened. Docs only.

## 2026-12-21 — Phase 3: words for the Workspace panel when the membership check is refused (P3-7)

- Chief of Staff (QA-R4-4): a 429 shows as "could not be reached". Ruled four exact sentences in docs/design/v6-phase3-sync/README.md (refused with a workspace kept / not kept; unreachable unchanged). A refused check must not advance lastContactAt; the week rule and its reconnect message are unchanged. Help sentence follows the build. Docs only.

## 2026-12-21 — 1280 check on 1c8b3a2: title bar overflows (T1)

- Chief of Staff asked for the mix form at 1280 with four pills and the badge. Counts stay whole, but from 1280 to about 1410 the bar content (1389 px at 1280) is wider than the window and Minimise, Maximise and Close are off screen; pills squeezed. 1279 and 1440 fit. Ruling 18 amended: the bar must fit at every width from 1100; the date truncates first. Details in signoff-1c8b3a2.md addendum. Docs only.

## 2026-12-21 — Phase 1 sign-off on 1c8b3a2: not yet signed, three small items (signoff-1c8b3a2.md)

- Rerendered every board (136 frames, 1440 and 1100, light and dark) and opened all 22 pictures. Passing: S1 (date drops at 1100, counts whole; accepted, ruling 18), S4, D5/ruling 12, D7, D8/ruling 13, D9, the lane words (ruling 16), the three help pages (line.md:96, accounts.md:42, lost-login.md:20).
- Open: L1 (the lane label overflows its lane at four lines: name on the rule, count struck), A1 (account-detail.jpg shows "Choose an account", not an account), ruling 17 (the Accounts location label takes the lane words; today "2 now · 5 as of …" hides the unread one). Four pictures still to be taken. Docs only.

## 2026-12-21 — Lane words for a partly read location; help pass queued

- Chief of Staff's question (charts.tsx:102 says "not read yet" only when none of a location's accounts is read): README ruling 16. Partial read, nobody waiting: "nobody waiting in 1 of 2 read" + "1 not read yet" (+ " · 5 as of Tue 6:10 pm" when an old snapshot exists); partial with waiting: "3 waiting now, 1 of 2 read"; all read as built. My lane verdict waits for Builder's second round.
- Queued for the help pass on the next tip: line.md:96 (Open page vs Details), accounts.md:42 (strip states vs Not reading / Intermittent / Healthy / Idle), lost-login.md:20 (a "Waking up" entry nothing writes), checked against the screens.

## 2026-12-21 — Phase 1 sign-off on 2549fd0: NOT signed (signoff-2549fd0.md)

- Rerendered every board on the new tip (tip's own view model and UI, 1440 and 1100, light and dark, plus an unreadable page at 2 and 7 min and the nothing-read empty case); opened all 22 help pictures.
- Fixed and passing: S2, S3, S5, S6, D1, D3, D4, H1-H5, QA-R20-3 (blocker), -4, -12, -13, the Reports and digest, the unread-page words (Not read yet, then Reader stopped).
- Open: S1 still truncates at 1100 (both themes, three pills plus the Needs you badge; "· 1 not r…"), S4 once more on the account page subtitle (accounts.tsx:145 lowercases "Tue"), D5 counting (my ruling 7 was ambiguous; ruling 12: all failure episodes count as not reading from the first minute, Needs you only at 5 min), D7 "0 min", D8 two clocks for one alert (Settings "three failed reads" vs 5 min; needs.jpg and reader.jpg show both), D9 "Target 15 min" label on a bar (ruled Phase 1's, ruling 14).
- Pictures: line, accounts, needs, reader and reports-reply-times on hold; 16 pass; four not yet taken. Nit list: time case (D6), palette minutes, crimson failure marks.
- Rulings 12-15 in the README. Docs only.

## 2026-12-21 — Phase 3 sync: Builder's two answers and the limited-admin sentence

- Builder's answers (carried by Chief of Staff; Phase 3 logic at 3d15ba9, the screen line not built until the owner approves my a157907 drawing, board Q24): (a) the marks sync covers all three of the cases I asked about, workspace.ts:248 (marksStatus: last success, failing since/kind, next try, marks waiting); (b) "Sync now" is workspace.check() and ends in a marks round, main.ts:1420 — so the button I drew does retry the marks. Both fit the drawing as it is; no picture changes.
- SHARED_LIMITED (main.ts:261), Builder's provisional words, REWORDED: "This PC holds only some of the workspace’s accounts, so it cannot change what the workspace shares. Change it on a PC that holds all of them." Why: the reader of this sentence IS an admin, so "An admin who sees the whole business can" sounds like someone else and gives no step; the new last sentence says where to go. "Accounts" and "workspace" are the product's words; no "instance". Not drawn on any board; words only.
- Sync-screen sign-off waits for the owner's approval (Q24) and Builder's build. Phase 1 rerun waits for Builder's fix tip.

## 2026-12-20 — Phase 1 rulings; Phase 3 sync line drawn: `docs/design/v6-phase3-sync/`

- Phase 1 (earlier today): drew the loading state (first figures, store still loading; owner approved, Q23) and
  wrote the help wording for every affected page (`help-wording.md`). Rulings for Builder and QA at 002e39f:
  the not-ready detail says "asks again at every read, once a minute at the default" (15 s is only the reload
  ladder's first step; my drawn error, boards and pictures corrected); RD6 direction-unknown is "not ready" at half or
  more of the chats handed over with a floor of ten, else "Reader working" plus a note "12 of 714 chats are not
  counted yet". Sent to Chief of Staff, Builder and QA.
- Phase 3 (Chief of Staff's request, HIGH go given): drew QA's R4-C3, the "last sync succeeded at …" line and its
  failing forms, in Settings › Workspace (own row above the setup row) and in Needs you after 15 minutes; not on
  Accounts (no workspace line there; its chip is about readers). 24 pictures, README with exact words, rules and the
  questions left for Builder. Docs only. Needed from the owner: approval of the drawing through Chief of Staff.
- Later (Builder's b5e308c, group 1): ruled that a loaded page with no good read yet says "Not read yet, N min", never
  "Page did not load" (README rulings 3 and 4); Builder's three departures change no picture, one README sentence
  ("behind" = 10 min or twice the interval). All 24 Phase 3 pictures opened and checked.
- Later (afefe9f, "screens ready"): ruled 24 h for a carried unseen verdict (README ruling 5: "Answered on the phone?
  Not known", listed apart, counted nowhere) and that Reports stand as built (ruling 6: pre-6.4 day counts Recorded and
  is marked in the panel; the arrow compares the same NUMBER of recorded days, as drawn). Sign-off of the built screens
  comes on the tip Builder names after the rulings commit.
- Sign-off of Phase 1 on e2ba0ed, PARTIAL (signoff-e2ba0ed.md): first-screen group seen on the tip's own view model and UI,
  five word/clip fixes (S1 title bar truncates the owner-needs count, S2 "has"/"have", S3 "1 need", S4 lowercase "tue", S5 "— yet")
  and two help corrections (H1 "Not ready, 3 min" is Design's error, H2 Chats read). Reports, digest, chart labels, verdict age,
  coverage and the pictures are not yet looked at, so not signed.
- Sign-off on 2deac41 (signoff-2deac41.md, 03725cb): not signed. Drift: S1 title bar truncates a mix, S2 to S5 words, D1 Reports
  chart column labels, D3 the not-comparable note; five boards not exercised. Own correction: my Reports overview drawing did not
  match the app's real layout (build is right).
- Addendum to the 2deac41 sign-off: rendered the five unexercised boards and the failure-row help. 5 (S6 wording), 8 (D4: lane labels and channel split count the 60 kept rows, not the location) fail; 6, 7, 9, reader history and lost-login pass. Help: H2 still open, H3 to H5 new.
- Slip noted: one commit carried a Co-Authored-By trailer against the repo rule; amended before anything was shared.
- QA's A–E on 07f79a3 (r20-qa-results Group 2) added five items; ruled in README rulings 7–11: one word for an account whose page cannot be read (never "Reading now"; "Not read yet, N min" then "Reader stopped", counted under "not reading" everywhere, QA-R20-10), strip chip "Read just now" and the Accounts cell "Reading" both drawn, "Nothing is being read"/"Nobody counted yet" accepted (QA-R20-4), lane "not read yet" and no chart when nothing is read (QA-R20-3, as drawn), tile note not "in opening hours" for pre-6.4 replies (QA-R20-12), digest "pm" lower case (QA-R20-13). Waiting for Builder's fix tip to rerun all boards.

## 2026-12-09 — Phase 1 (honesty on screen) drawn: `docs/design/v6-phase1-honesty/`

- Fifteen boards, today beside proposed, light and dark, 1440 and 1100 (136 pictures in `shots/`), README with the
  word table, the decisions drawn on, the non-visual surfaces and what a build would touch. Docs only; nothing under
  `v6/`. Walked every board in both themes at both widths for wraps, clipping, colour and wording; fixed chart label
  collisions, a clipped Friday band, and the 1100 line overflowing its panel before committing.
- Boards: line after a gap · accounts after a gap · four ways of not reading · one account not ready · Needs you ·
  verdict's age (Instagram) · location view · queue cut · "All caught up" (3 states) · Reports after a gap ·
  Reply times · What this PC covers (+ support report) · morning digest · chart labels (R10) · title bar (R5).
- Defaults drawn on while Chief of Staff's answers are open (a "no" changes words or one board, not the round):
  recorded day = at least 1 h of opening hours watched (three states); N = 5 min; "behind" = more than 10 min;
  dimmed rows after a gap, never "All caught up"; digest, FG7 and R5 included.
- Rules held: no new colour (ring, dashed, dotted, hatch, dimmed are ink); no salon wording or real business name;
  invented customers; Q12 (this PC's observation, said so), Q13 (nothing implies sync), Q21 (open, not drawn).
- Later the same day (3fd7298, 4ab2b16): drew Builder's rules FG5/FG6 on new samples only ("measured before 6.4"
  label on boards 11 and 12) and the RD6 tri-state; Chief of Staff settled "behind" at 10 min and the wake wait at
  60 to 90 s, now "Decided" in the README. Chief of Staff takes the drawing to the owner after the release word.
- Needed from the owner: approval of the drawing through Chief of Staff, words and date on the board. Not done:
  published as an artifact (not asked); R7 (footnote on Reports/digest) is now covered by boards 10 and 13.

## 2026-12-08 (final) — R1 SIGNED at 06ab317

- Read the committed files at 06ab317 (`git show`), no launch: `view-model.ts` tile strings, `read-cap.ts` path
  "Settings › Look and reading", `help/accounts.md`, and the retaken `account-detail.jpg` and `line.jpg`.
- Tile reads "1,000 of 1,412" first line, note on two lines, no orphan word; line.jpg shows the headline sentence.
  No drift remains. 1100 and dark rest on QA's six files and my ruling above.
- Notes, no action for R1: `read-cap.ts:39` comment still says "Settings › Reading row"; the "Target 15 min"
  label overlapping the Tue bar in `account-detail.jpg` is R10's collision.
- Needed from the owner: nothing. R5 waits for the owner; R7 and R10 not started.

## 2026-12-08 (later) — R1 at 1100 and in dark: signed except the Chats read tile and one string

- Looked at QA's six built pictures at 1100x700 (account-detail, Needs you, Settings; light and dark).
- SIGNED, agree with the drawing: Needs you (light, dark) and Settings (light, dark). No new colour; the
  three-dot sign is ink in both themes; the account name does not break.
- REJECTED (drift): the account-detail "Chats read" tile at 1100 wraps "1,000 of 1,412 in the last" / "read" (an
  orphan word); the drawing's 1100 board has "1,000 of 1,412" over "in the last read · stopped at the limit set in
  Settings". Ruling (QA-R1-1): the drawing stands, one wording at every width. Known: unit `of 1,412`, note
  `in the last read · stopped at the limit set in Settings`. Fallback: unit `at least`, note `in the last read; the
  saved list holds more`. This supersedes the 1440 account-detail cell's longer unit; no redraw.
- Ruling (QA-R1-4): the path is "Settings › Look and reading" (the section's nav name, `SETTINGS_SECTIONS`); the
  screen's `capHealthDetail` string said "Settings › Reading" and changes; the help stays as written.
- Sent exact text to Builder (applies after QA's runs end), the full ruling to Chief of Staff, and to QA: retake
  the 1100 account-detail picture; fix `r1-acceptance.md` D5 (214 → 32).
- Still pending before R1 is fully signed: the retaken 1100 tile and the five help pictures plus `line.jpg`.
- Needed from the owner: nothing. R5 (title bar at 1100) still waits for the owner; R7, R10 not started.

## 2026-12-08 — R1 sign-off at 1578cd8 (signed; 1100 and dark UNKNOWN)

- Read only committed files (`git show 1578cd8:<path>`), not the held worktree: the words in `core/read-cap.ts`,
  `core/events.ts`, `app/view-model.ts`, the five help pages and the six help pictures, against the drawing's
  word table (README at 7a3cd37). No drift rejected.
- Signed for 1440 light: Accounts cell, account figures and health line, Settings sentence, Needs you under
  "Read limit", the reading record "16 good reads" then "32 good reads, all stopped at the limit", and the scope
  rule (headline follows the title-bar filter, Needs you does not; pinned by a test).
- Ruling: `line.jpg` joins the set (six pictures), because `help/line.md` now describes the headline sentence and
  the committed old picture does not show it. Builder commits the retaken one.
- Re-wording sent to Builder: the fallback tile's unit becomes "in the last read; the saved list holds more".
- UNKNOWN: the built screens at 1100x700 and in dark. Asked QA for the account-detail, Needs you and Settings
  screens at 1100, light and dark, from the same help-shots seed; I rule on those six files. I did not start the
  app or a preview while QA held the machine.
- Noted, no action: the Settings stepper reads "1000 chats" as the app always has; my drawing drew "1,000 chats"
  for today as well. The drawing was wrong about today; the build is right.
- Needed from the owner: nothing. The R1 row stays open until the 1100 and dark files are ruled on.

## 2026-11-29 — Woken for the R1 sign-off; help wording in the repo; fallback words checked

- Start ritual under the playbook (the 9 Nov re-brief was cut by the usage limit): `AGENTS.md` roster on dev,
  the board (my rows R5, R7, R10, and R1's sign-off; Q1 approved by the owner 2026-11-29, "Yes, build it"),
  this log. No lesson is named on my rows.
- e08ee87: the help wording moved from the shared notes folder to `docs/design/v6-read-cap-help/help-wording.md`
  on dev (the drawing is on `um-builder-read-cap` until merged; the file moves beside it afterwards). One change
  from the draft: `help/lost-login.md` quotes "16 good reads" and "32 good reads, all stopped at the limit", to
  match QA's help-pictures seed (814455e; the record keeps the newest 60 events, so 104 and 214 cannot be shot).
- Builder's five help pages on the branch (99cd66b) match my draft word for word; only that line changes.
- The fallback ("at least") sentences the Builder derived in `core/read-cap.ts` (headline, Accounts cell, Needs
  you detail, health line, the tile's "at least, in the last read"): mine in substance. One word changes, in the
  health line: "The older chats are not counted" becomes "The older conversations are not counted", so all four
  name what is left out the same way. Sent to Builder; I do not write under `v6/`.
- One undrawn case found in `core/events.ts`: a single capped read is titled "Good read", with the cap only in
  its detail. Word given to Builder: "Good read, stopped at the limit". Same row, no new board.
- Not done yet: the R1 sign-off itself (built screens against the drawing at 1440 and 1100, light and dark, and
  the five retaken pictures). Waiting for Chief of Staff to say the build and the pictures are ready.
- Needed from the owner: nothing.

## 2026-11-08 — Read-cap walk signed; help wording drafted; salon sweep done

- Walk of all 48 boards: approvable with four wording fixes and the Settings edge-case words (applied by
  Builder, 0b6fdab; signed). 1100 title-bar wrap is pre-existing in library and app (R5).
- Help wording note for five pages: side-session-notes/design-read-cap-help-wording-2026-11-07.md.
- df7a985 and b253350: 17 salon-flavoured sample strings reworded across the Front Desk render library.
