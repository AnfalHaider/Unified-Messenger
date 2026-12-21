# Design sign-off of the built Phase 1 screens, tip 2549fd0 (code 1805a70) — 2026-12-21

**Verdict: NOT signed. Two defects stand on the screens (S1 at 1100, S4), one ruling of mine was ambiguous and the build
followed it to the letter (D5), and the 22 pictures cannot be signed until two conflicts in them are settled.** Everything
else from the 2deac41 list is fixed and passes.

Method (as before, nothing under `v6/` or in Builder's worktree touched): `git archive 2549fd0 v6` into a scratch copy, the tip's
own `buildUiState` fed invented scenes (the drawn Friday 12:32 pm; plus an unreadable page at 2 and 7 min, and nothing read
with an empty old queue), the tip's own React/CSS in Vite, Chromium at 1440 x 900 and 1100 x 700, light and dark. 124 frames
plus the 22 help pictures opened one by one. Tests are QA's evidence, not mine.

## The 2deac41 list

| Item | Result | Seen |
|---|---|---|
| S1 title bar, mix | **FAIL at 1100** (fixed at 1440) | 1440: "Oldest Tue 6:10 pm · 3 reading · 1 not reading", whole. 1100, light and dark, three pills and the Needs you badge: "… · 3 reading · 1 not r…" with an ellipsis; same in the failure-rows state ("· 4 readi…"). The part that tells the owner something is wrong is the part that is cut, as before. Builder said it did not render this; this is the check |
| S2 "have not been read" | PASS | "WhatsApp and Instagram have not been read yet on this run." |
| S3 "1 needs signing in" | PASS | Accounts summary |
| S4 "tue" / stray full stop | **FAIL, one place** | Account page subtitle still reads "signed in on this PC · not ready, 3 min · as of **tue** 6:10 pm". Cause: `ui/screens/accounts.tsx:145`, `d.freshness.text.toLowerCase()` lowercases a day name. Fix: do not lowercase it (only the first word of a sentence needs care). The stray full stop is gone |
| S5 "None yet / No reply measured today" | PASS | line tiles |
| S6 "signed in but not ready for 6 minutes" | PASS | Needs you, 1100 dark |
| D1 day chart labels | PASS | "Partly recorded", "Not recorded" drawn on the columns, Mon* and Fri*, footnote "Gaps are days this PC did not record. * partly recorded.", both themes |
| D3 not comparable names both | PASS | "Not comparable with last week: it recorded 7 of 7 days, this week 3." |
| D4 lane and channel totals | PASS | 396 waiting: F-11 "384 waiting, 254 late", DHA-2 "12 waiting", Men DHA-2 "nobody waiting"; tile and legend "396 WhatsApp"; filtered DHA-2 "12" |
| H1-H5 help lines | PASS | account-detail.md:13 (last figure as of), accounts.md:16 ("asks again", Not read yet), lost-login.md:16 (Reader not ready / Not ready, N times, as the record says), reports.md:19 (same number, both counts, gap labels), line.md:56 (the cut) |
| QA-R20-3 (blocker) | PASS | Nothing read, empty old queue: the drawn sentence and "Why it takes a minute or two", no chart, at 1440 light and 1100 dark. Unread location with other accounts read: "not read yet" lane |
| QA-R20-4 | PASS | chip "Read just now" and the cell "Reading", as drawn; "Nothing is being read" and "Nobody counted yet" accepted in ruling 8 |
| QA-R20-12 | PASS | tile "87 replies, 41 of them measured before 6.4" |
| QA-R20-13 | PASS on the digest screen | "pm" in the digest; see D6 for other places |
| Ruling 7, the unreadable page | PASS on words, **see D5 on counting** | 2 min: "Not read yet, 2 min" (ring), "Its page cannot be read yet. The app asks again at every read…". 7 min: **Reader stopped** ("Its page cannot be read, so its customers are not being counted. This is not zero."), under Readers in Needs you with Details, count 2. Never "Reading now" or "Reader not working" |

Unchanged and still right: board 6 (Opened on the phone), board 7 (filter), board 9 states 1 to 3, the reader record, the Reports
coverage panel ("Recorded · before 6.4"), Reply times, the digest, the verdict list.

## New findings

- **D5, counting is inconsistent (my wording, now settled).** At 2 minutes, "Not read yet" counts as **not reading** in the title bar
  and Accounts summary ("3 reading · 2 not reading"), while "Not ready, 3 min" and "Page did not load, 3 min" on the same screen count
  as **reading**. My ruling 7 said "not reading" for the unreadable page; the other two episodes were already counted the other way
  and I had called "not reading" the owner-needs word (signoff-e2ba0ed.md). The build followed each rule literally. **Ruling 12 in the README
  settles it:** one rule for all three. "Reading now" is only a first read in flight with no failure; a failure episode in its first
  minutes is counted as **not reading**, a fact and not an alarm (ink, no colour, no Needs you until N = 5 min). Builder aligns Not ready
  and Page did not load to the unreadable page.
- **D7, "Not read yet, 0 min".** Four of the pictures say "0 min". Under a minute the state says **"Not read yet"** without the number.
- **D8, two clocks for one alert (pictures: needs, reader, accounts, line).** `needs.jpg` and `reader.jpg` show Needs you telling the
  owner "Instagram reader: Not reading. Nothing has been read." while `accounts.jpg` says the same account is "Not read yet, 0 min"
  and "After 5 minutes this counts as a failure, and you are told". Settings › Notifications says "After three failed reads in a row".
  At the default read interval three reads is three minutes. **Ruling 13:** one clock, N = 5 minutes (the first README's ruling 2
  already said this); Settings reads "After 5 minutes without a good read, once until it reads again", and the old three-reads trigger
  does not fire before N. Builder to confirm whether it does today (UNKNOWN to me: I see the screen, not the trigger).
- **D9, "Target 15 min" on a bar (Builder's question).** `reports-reply-times.jpg`: the label sits on the 15-30 bar's value ("Target15 min" struck
  through "29"); the build at 1100 crowds it too. **It is Phase 1's:** the drawn chart rule is "no label sits on data" (chart-labels board,
  R10), and a published picture shows it. Ruling 14: the label goes in the gutter above the plot, left of the line or at the top, clear of every
  bar value.
- **D6, time case (nit, later pass).** House form is "9:11 pm". Still upper case in: lost-login and reader timelines ("12:13 PM"), missed
  calls ("4:27 AM"), backlog table, the dock ("12:07 AM"), Settings (quiet hours "9 PM"). Not Phase 1's list; one formatter would do it.
- Nits, deferred: palette says "waiting 3180 min" where the line says "2 days 5 h" (one word per thing); the crimson failure marks on
  the reader and lost-login timelines and the Needs you reader triangle (colour is lateness; already deferred); `reviews.jpg` shows only
  "Gathering the reviews…" (an empty state, as before the round, not Phase 1's).
- Scene artefact, not a defect: the digest greeting and date follow the real clock.

## The 22 help pictures (all opened)

| Picture | Verdict |
|---|---|
| line, accounts, needs, reader | **Hold**: D7 ("0 min") and D8 (Needs you vs "told after 5 minutes"). Otherwise the words are right: "Read just now", "Not reading" count, "1 not reading" in the title bar |
| account-detail | Passes (Chats read 1,000 of 1,412; limit named) |
| lost-login | Passes as an empty record ("Nothing has been recorded for this account yet"); the failure rows are shown on screen, not in the picture |
| reports | Passes ("4% fewer, 7 recorded days each", "65 replies measured before 6.4") |
| reports-reply-times | **Hold**: D9 |
| reports-backlog-and-reopened, reports-missed-calls, reports-weekly-report (7 of 7, "it recorded 6 of 7 days, this week 7"), digest, dock, set-aside, add-account, assistant, palette, reviews, settings x4 | Pass (D6 time case and the palette minutes noted, not blocking) |

Not yet taken (need QA's seeds): line-after-gap, accounts-states, reports-covers, digest-after-gap. I sign those when they exist.

## What is needed to sign

Builder: S1 at 1100 (a shorter second form when it does not fit, e.g. "Oldest Tue 6:10 pm · 1 not reading", never cut the not-reading
part), S4 (`accounts.tsx:145`), D5 (Not ready and Page did not load count as not reading, one rule), D7, D8 (Settings words and, if it fires early, the
trigger), D9 (label in the gutter), then retake line, accounts, needs, reader and reports-reply-times. I rerun the same scenes on the next tip and
sign or list what is left. Phase 1 is otherwise as drawn.
