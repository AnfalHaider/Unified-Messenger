# Design sign-off of the built Phase 1 screens, tip 1c8b3a2 — 2026-12-21

**Verdict: NOT signed yet, but nearly. Two small defects and one picture stand; everything else from the 2549fd0 list is fixed.**
S1, S4, D5, D7, D8, D9, ruling 16 on the lane, and the three help pages all pass on the screens.

Method as before (nothing under `v6/` or in Builder's worktree touched): `git archive 1c8b3a2 v6` into a scratch copy, the tip's own
`buildUiState` fed invented scenes (the Friday 12:32 pm gap week; an unreadable page at 2 and 7 minutes; nothing read with an empty
old queue; failure rows; 396 waiting; three caught-up states), the tip's own React and CSS in Vite, Chromium at 1440 x 900 and
1100 x 700, light and dark, 136 frames; all 22 help pictures opened one by one. Tests are QA's evidence, not mine.

## The 2549fd0 list

| Item | Result | Seen |
|---|---|---|
| S1 title bar | PASS, with a departure I accept | 1440: "Oldest Tue 6:10 pm · 1 reading · 3 not reading", whole. 1100 (light and dark, four pills, the badge, and the failure-rows state): the date is dropped and the counts stand whole, "1 reading · 3 not reading", "4 not reading". The drawn board 15 kept the date and dropped the counts; this keeps what the owner needs, and the headline carries the date. Departure accepted |
| S4 "tue" | PASS | "not ready, 3 min · as of Tue 6:10 pm" |
| D5 counting (ruling 12) | PASS | Not read yet, Not ready, Page did not load all count as not reading from the first minute: Accounts "1 reading now, 1 needs signing in, 3 not reading", title bar "1 reading · 4 not reading"; Needs you only at 5 min ("Reader stopped", amber, Details) |
| D7 "0 min" | PASS | "Not read yet" with no number in the pictures; "Not read yet, 2 min" on screen |
| D8 two clocks (ruling 13) | PASS | needs.jpg now shows only the Read limit row; reader.jpg and accounts.jpg show "Not reading" in neutral ink; Settings "After 5 minutes without a good read, once until it reads again" |
| D9 Target label | PASS | above the plot, clear of every bar value, 1440 and 1100 |
| Ruling 16, the lane | PASS on the words | F-11 gap: "2 waiting now, 1 of 2 read" / "1 not read yet · 5 as of Tue 6:10 pm"; DHA-2 caught-up 3: "nobody waiting in 1 of 2 read" / "1 not read yet · 5 as of Tue 6:10 pm"; all read: "nobody waiting now". **See L1** |
| D4 at 396, filters, caught-up 1 to 3, Reports, coverage, Reply times, digest, reader and lost-login record, "Opened on the phone" | PASS | unchanged, still right, both themes |
| Help pass: line.md:96, accounts.md:42, lost-login.md:20 | PASS | "Details" is the button (overlays.tsx:141, :149); the four channel-reader states are Healthy, Intermittent, Not reading, Idle (view-model.ts:884 to 887); no "Waking up" anywhere |

## What still stands

- **L1, the lane label overflows its lane when it runs to four lines.** F-11 in the gap scene (1440 and 1100, light and dark): the name sits on the
  lane's top rule and the channel count line ("2") is struck by the lower rule, because "1 not read yet · 5 as of Tue 6:10 pm" wraps to two lines.
  Fix: the lane grows to fit its label (minimum as built), or the as-of clause moves to its own line only when it does not fit; never a label that crosses a rule.
- **A1, `account-detail.jpg` is wrong.** The retaken picture shows "Choose an account / Open an account from Accounts to see its figures." and nothing
  else; the seed did not open an account. It must show an account's page (the "Is it being read?" panel is what `help/account-detail.md` describes).
  Retake before the pictures are signed.
- **Ruling 17 (Builder's question), the Accounts location label.** Yes. It takes the lane's words, so a location never claims more than the line:
  partly read is "2 now, 1 of 2 read · 5 as of Tue 6:10 pm" (one line; the cells beside it already say which account is not read yet), nothing read stays
  "not read yet · 7 as of Tue 6:10 pm", all read stays "5 now". Today F-11 on Accounts says "2 now · 5 as of Tue 6:10 pm", which reads as if both were read.

## The 22 pictures (all opened)

Pass: line (lane "5 waiting now, 1 of 2 read / 1 not read yet"), accounts, needs, reader, reports-reply-times, lost-login, reports, digest, dock, set-aside,
add-account, assistant, palette, reviews (the empty state, as before), reports-backlog-and-reopened, reports-missed-calls, reports-weekly-report, settings x4
(Settings notifications carries ruling 13's words). **Hold: account-detail (A1).** Four not yet taken: line-after-gap, accounts-states, reports-covers, digest-after-gap.

Later pass, not blocking: upper-case "AM/PM" in the tables and Settings (D6), the palette's "3180 min", the crimson failure marks on the reader and lost-login timelines.

## To sign

Builder: L1, A1 (retake account-detail), ruling 17 on the Accounts label. I rerun the same scenes on the next tip and sign, with the four pictures when they exist.

## Addendum 2026-12-21 (Chief of Staff's 1280 request): new defect T1 — the title bar overflows from 1280 up to about 1410

Rendered the tip's title bar (four pills, the Needs you badge, light) at 1279, 1280, 1300, 1340, 1400 in the gap scene (mix form) and the failure-rows scene.
**The counts stay whole** ("1 reading · 3 not reading", 134 px; "4 not reading") **but the bar does not fit**: from 1280 the full sentence ("Oldest Tue 6:10 pm · 1 reading · 3 not reading") is flex-shrink 0, so the bar's content is wider than the window and the window buttons are pushed off screen.

| Width | Gap scene: content width | Close button | Failure rows: content width |
|---|---|---|---|
| 1279 | 1279 (fits) | 1233–1279, visible | 1279 (fits) |
| 1280 | 1389 | 1343–1389, **off screen** | 1367 |
| 1300 | 1396 | 1350–1396, **off screen** | 1373 |
| 1340 | 1408 | 1362–1408, **off screen** | 1386 |
| 1400 | 1427 | 1381–1427, **off screen** | 1405 |

So Minimise, Maximise and Close are unreachable on a 1280 or 1366 wide screen, the common laptop widths, and the pills are squeezed ("All locations 2·" clipped). 1440 fits (that is why 1440 and 1100 both looked right). Real location names will be longer than the drawn ones, so the real threshold is higher still.

Fix (Builder's choice, either is drawn): (a) the date part is shown only from 1440 up (media query 1440, not 1280), or (b) the span may shrink: the date part truncates first with an ellipsis, the counts never shrink, and the bar never exceeds the window. (b) is right, since a width threshold only moves the problem. Ruling 18 is amended: "the date may go, the counts may not, and the bar must always fit the window at any width from 1100 up." Sign-off waits on this.
