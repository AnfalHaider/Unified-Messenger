# Phase 1, honesty on screen: the app says what it saw, and when

Design for improvement plan v1, Phase 1 (approved by the owner 2026-12-09, "Yes, approve it"). Drawn 2026-12-09
before anything is built; nothing in `v6/` changes until the owner approves these boards. Built on the Front Desk
render library (`../v6-front-desk/lib.js`, `charts.js`, `app.css`, `more.css`), same labels as the app as built in
`v6/ui` today (where the library and the built app differ, the built one wins: Find and Help in the title bar,
Reviews, Reports and Assistant in the rail), invented customers, the owner's own account and location names.

**Help wording** for the pages Phase 1 touches is in `help-wording.md`, with the pictures to retake.

**Open `index.html` through any static server** (not Vite), or look at `shots/`: every board in light and dark, at
1440 × 900 (the size the app opens at) and 1100 × 700 (the smallest the window goes; there is no phone layout).
File names are `<board>-<today|proposed[-variant]>-<width>-<theme>.jpg`. Fifteen boards, 140 pictures.

**The scene on every board:** Friday 12:32 pm. This PC last read on Tuesday at 6:10 pm and was started two
minutes ago; the Instagram accounts have already landed and WhatsApp is still building its chats. Opening hours
11 am to 9 pm, target 15 minutes. The last seven days as this PC saw them: Sat and Sun and Tue recorded, Mon
partly (35 min), Wed and Thu not recorded, Fri partly (30 min so far). That is the owner's real pattern (the audit
found 40 of 79 days with no record), drawn with invented customers.

## The rule behind every board

**Unknown is unknown, and it is drawn in ink, never in a lateness colour.** Colour still means lateness and
nothing else, so every mark added here is words plus a sign: the ring (not verified yet), the dashed outline
(as of an earlier read), the dotted outline (answer not known), the hatch (partly recorded), the dimmed column
(not recorded). A count that is only part of the answer carries a "+" ("3+") or "at least". No figure is ever
shown as current before the read that would make it current has landed.

Two owner decisions are honoured and not widened: **Q12**, the "last read" lines are this PC's own observation and
say so wherever another PC could differ; **Q13**, nothing here implies two PCs agree. **Q21** (start with
Windows) is open: every board is true whether the app runs all day or three hours a week.

## The boards

| # | Board | Plan items | What changes |
|---|---|---|---|
| 1 | The line after a gap | SN1, SN2, R12 | Title bar names the oldest read and how many accounts are still reading; a strip says each account's last read and whether its read has landed; headline says "At least 3"; old rows dimmed under "As of Tue 6:10 pm" and not counted; Today tiles are today's or "None yet". |
| 1b | First figures, store still loading (third frame of board 1) | live evidence 61b60d4 | A landed read that is partial: "At least 6", "6+", "First figures, loading", never "caught up". |
| 2 | Accounts after a gap | SN1, R12 | Each cell has its own last read; a ring and "Reading now" until it lands, then "Read just now. Before that: Tue 6:10 pm". |
| 3 | Four ways of not reading | RD6, RD8, LC4 | Signed out, not ready, reader stopped, page did not load: four wordings, four next steps. |
| 4 | One account, not ready yet | RD6 | The cause, the normal wait, when it turns into a failure, what this PC last saw. |
| 5 | Needs you | RD6, RD8 | A **Readers** heading with the two new failures; the badge counts them. |
| 6 | The verdict's age | RD1, SN4, R13 | Instagram threads opened on the phone are listed apart, not counted, not coloured. |
| 7 | A location's view | SN5 | The filter runs before the cut; Men DHA-2 says 12, matching its pill. |
| 8 | All locations at volume | SN5 | "396 customers are waiting"; "Showing the longest 60 of 396". |
| 9 | "All caught up" | SN3 | Three states: not read yet, caught up (every account read), and not all caught up. |
| 10 | Reports after a gap | FG1–FG4, FG7 | Three day states; "Recorded 3 of 7 days"; "of the 3 recorded days"; no arrow when coverage differs. |
| 11 | Reply times | FG5, FG6 | Opening-hours subtitle made true; closing messages not counted; Instagram "Not measured". |
| 12 | What this PC covers | FG14 | One coverage sentence on Reports and in the support report, in the same words; the panel behind "What this covers". |
| 13 | The morning digest | SN7 | Titled with its age; owed list dimmed and dated; "who wrote since: not known yet"; last recorded days with breaks. |
| 14 | Chart labels | R10 | End labels spaced with leaders; the "Target 15 min" label moved into a gutter, not on the last bar (pictures `chart-labels-*`). |
| 15 | The title bar at 1100 | R5 | One row at both widths: the name drops to the mark, everything else stays. |

## The words

One word per thing, the same on every screen, in the support report and in what the assistant is given.

| Thing | Words |
|---|---|
| Account's read is under way | **Reading now** (ring). Detail: "Last read Tue 6:10 pm." |
| Account's first read landed | **Read just now**; "Before that: Tue 6:10 pm." |
| Figure from an earlier read | "waiting, **as of Tue 6:10 pm**", dimmed. Never coloured late. |
| Line's freshness | "**Oldest read** Tue 6:10 pm · 3 reading now" (ring); "Read 20 s ago" (green dot) once every account in scope is current. It follows the location filter. |
| A count that is only part | "**3+**", "At least 3 customers are waiting", "so far". |
| Signed out | **Sign in needed** ("The page is asking for a login…"). |
| "From me" unknown (RD6) | Shown as **Not ready**, never as replied. |
| Replies measured before 6.4 | "**41 replies on Sat were measured before 6.4** by the old rule (wall-clock minutes, closers counted), kept and not in Today." |
| Signed in, store not built | **Not ready, 3 min** ("…WhatsApp has not built its chats yet. The app asks again at every read, once a minute at the default. After 5 minutes this counts as a failure, and you are told."). |
| Not ready for 5 minutes | **Reader stopped** ("…signed in but not ready for 6 minutes, so its customers are not being counted"). |
| Page never loaded | **Page did not load** ("This PC could not reach WhatsApp. Is it online? The app tries again after 15 seconds, then a minute, then every five minutes. After 5 minutes it counts as a failure."). |
| Instagram thread opened since | **Answered on the phone? Not known since Tue 6:10 pm.** Group: "Opened on the phone. Answered? Not known". Wait column: "Opened". |
| Nothing read yet | "**Reading now**", "Nothing is counted as current until each account's first read lands". Never "Nobody is waiting". |
| Every account read, queue empty | "Nobody is waiting" · "All caught up" · "All 5 accounts were read at 12:34 pm". |
| Some accounts not read | "Nobody is waiting **in the accounts being read**" · "**Not all caught up**". |
| A day the app watched ≥ 1 h of opening hours | **Recorded** |
| A day it watched less | **Partly recorded** ("35 min"): hatched, shows its figure, not counted. |
| A day it did not run | **Not recorded**: dimmed, no figure. |
| Days counted | "**Recorded 3 of 7 days**" · "of the 3 recorded days" · "Not comparable with last week: recorded 5 of 7 days". |
| The cut | "Showing the longest 60 of 396. Choose a location above to see all of its own." |
| Reply timing | "counted in opening hours" · "Closing messages such as 'ok thanks' are not counted" · Instagram: "**Not measured**". |

## Decisions I drew on (defaults sent to Chief of Staff 2026-12-09; a "no" changes words or one board, not the round)

1. **A day is "recorded" at ≥ 1 hour of opening hours watched.** Three states, not two. Builder needs a watched-minutes
   count per day.
2. **N = 5 minutes** (five read cycles at the default 60 s). A signed-in page not ready for 5 minutes is a failure
   and fires the existing reader-stopped alert once; not 30. A page that fails to load is reloaded at 15 s, 1 min and
   5 min and is a failure after 5. **After waking from sleep, reads and alerts wait until the store reports ready**
   (the RD6 tri-state carries that), at least 60 s and at most 90 s, and the not-ready clock starts only after the wait.
   The words ("Waking up · reading in a minute", not drawn) must stay true if the store takes two.
3. **"Behind" is more than 10 minutes, or twice the read interval if that is larger,** since this PC read an account while the app runs (ten missed reads is a stall,
   not jitter), and **always after a gap, with the age shown from the first second.** The line's freshness is the oldest
   in scope and names the stale ones. *Settled: 10 minutes, not three read intervals; see Decided below.*
4. **After a gap, old rows stay visible, dimmed**, with no lateness colour, and the headline never says "All caught up".
5. Three extras: the digest (board 13), period-over-period arrows only at equal coverage (board 10), and R5 (board 15).
6. **FG5/FG6 apply to new samples only** (opening-hours timing, closing messages excluded). Samples recorded before the
   change are kept, labelled "measured before 6.4" in the coverage sentence, left out of Today, and **never recomputed**
   (boards 11 and 12 draw it: "41 replies on Sat were measured before 6.4").
7. **From me is yes / no / unknown (RD6).** Unknown is shown as **Not ready**, never as replied.

### Decided with Chief of Staff, 2026-12-09 (Builder's list proposed otherwise; the owner approves with the drawing)

- **"Behind" is 10 minutes while running (twice the read interval if that is larger; ruled 2026-12-20)**, not three read intervals: a read a few minutes late is jitter, and 3 minutes
  would flag a healthy WhatsApp reader that takes two minutes to read. The pictures carry no number: they say
  "Reading now" and "Oldest read Tue 6:10 pm".
- **After waking from sleep:** reads and alerts wait until the store reports ready, **60 s at least and 90 s at most**
  before the 5-minute not-ready clock may start. "Reading in a minute" must stay true if the store takes two.

## First figures, store still loading (live evidence, Researcher 61b60d4, 2026-12-09; drawn as the third frame of board 1)

On the owner's PC after a 9-day gap, the first WhatsApp reads came from the saved-list fallback and showed 6, 3 and 15
awaiting where the store bridge showed 174, 127 and 115 minutes later, and the bridge's chat count grew from 35 to 1,000
between minutes 7 and 13. "Reading now" covers the minutes before any figure; this state covers the figures that look
current and are not. **A read is *complete* only when it came from the store and the store has stopped growing** (Builder
chooses the signal; the screen needs one boolean). Anything else is **first figures**.

A WhatsApp account therefore has three states after a start: **Reading now** (nothing landed; the dimmed old figure) ·
**First figures, loading** (landed, partial: every count carries "+", nothing is "caught up") · **Read just now** (complete).

| Where | Words |
|---|---|
| Strip chip and Accounts cell | **First figures, loading** (ring, ink) · "Counts will go up." On Accounts: "WhatsApp is still building its chats on this PC, so this count will go up. It is shown with a + until the store has settled." |
| Line headline | "**At least 6 customers are waiting**" · "6 are past your 15-minute target so far. WhatsApp is still loading its chats on this PC, so this count will go up. The first minutes of a WhatsApp read often hold a fraction of the full count." |
| Tiles | "6+ so far · WhatsApp still loading"; Caught up "—", "Counted once WhatsApp has settled". |
| Queue | header "6 so far · WhatsApp still loading"; a group line **WhatsApp is still loading** · "More customers may appear here as its chats arrive. They are counted when they do." |
| Title bar | "**First figures · WhatsApp still loading**" (ring); becomes "Read 20 s ago" (green dot) only when every account in view is complete. Location counts carry "+" ("3+"). |
| Health line (account page), store filling | **Reading, still loading**: "WhatsApp has handed over 35 chats so far. Figures are shown as at least until it settles, usually within ten minutes of the app starting." |
| Health line, saved-list fallback | **Reading from the saved list**: "WhatsApp's live store was not available, so these figures come from a saved list that can be incomplete. They are shown as at least." Always first figures, however long it lasts. |
| Morning digest | Never states a count taken from first figures without "at least"; "who wrote since: not known yet" until the store has settled. |
| Needs you / alerts | None. Loading is not a failure; the not-ready clock (N = 5 min) is a different state and starts only after the wake wait. |
| Support report, `app.log` | The account line says `first figures` (counts only) until complete, and `from the saved list` for a fallback read. |

## Rulings, 2026-12-20 (Chief of Staff's questions for Builder's not-ready words)

1. **The not-ready detail says "asks again at every read, once a minute at the default"**, not "every 15 seconds". Confirmed and
   corrected: 15 seconds is the first step of the *reload* ladder (page did not load, page stopped), not how often a signed-in
   page that is not ready is asked again. A not-ready page is simply read at the next read, and the words follow the
   **Read each account every** setting. Boards 3 and 4, the README and the help wording are corrected to match (the
   pictures were retaken). Also corrected while there: "The app tries again every minute" for a page that did not load
   became "after 15 seconds, then a minute, then every five minutes", the ladder as ruled, and Needs you says "keeps
   trying every five minutes".
2. **The direction-unknown threshold is half, with a floor of ten chats.** A store counts as *not ready* (RD6) only
   when **at least half** of the chats it has handed over have unknown direction **and** it has handed over at least
   ten. Below that it is a healthy reader with a few message-less chats: the state stays **Reader working** and a
   note says "12 of 714 chats are not counted yet" (see the rows below). The ten-chat floor keeps a new account with
   three chats and two unknown from reading as a broken reader; such an account shows the note only. The words always
   carry both numbers ("612 of 714"), so a reader can see how near half it is. Builder's half is accepted; the floor is
   Design's addition.

## Rulings, 2026-12-20 (second): a page that has loaded but has not been read yet; Builder's departures at b5e308c

3. **A page that has loaded but has no good read yet says "Not read yet, N min", not "Page did not load".** "Page did not
   load" is true only while the page itself has not loaded. Once it has loaded and been signed in, the state is one of:
   **Not ready** (the reader asked and the store has not built its chats, the words in ruling 1) or **Not read yet** (no
   read has completed yet): "The page has loaded, and the app has not had a read from it yet. It reads again at every
   read, once a minute at the default. After 5 minutes without one this counts as a failure, and you are told." Ring,
   ink, no lateness colour. The "N min" is the episode's count and does not restart when the page loads (the episode ends
   on the first good read, QA-R20-1). At N the failure is **Reader stopped** with "Its page loaded but has not been read
   for 6 minutes, so its customers are not being counted." If Builder cannot tell "not ready" from "not read yet", the
   Not ready words cover both (they are true of both); the only wrong word is "did not load".
4. **Builder's departures, none changes a picture; one changes a README sentence.**
   - *First figures = the saved list, or a store read until two consecutive store reads hand over the same chat count*:
     no change. It is the one boolean the screen needs, and the third frame of board 1 and its words stand. The "usually
     within ten minutes" help line stays a typical, not a promise.
   - *"Behind" is 10 minutes, or twice the read interval if larger*: changes one sentence only (rule 3 above and the
     Decided bullet now say "more than 10 minutes, or twice the read interval if that is larger"). The pictures carry no
     number and are unchanged; at the default 60 s setting the two rules agree.
   - *No facts from main (previews, older tests): a snapshot counts as read*: no change to any word. One consequence for
     the pictures: a preview that takes that path never dims or says "as of", so the gap-week `help:shots` seed has to
     reach the real path (facts from main), or the retaken pictures will show nothing of the gap.
   - Builder's other note, the title bar: the drawn words are **"Oldest read Tue 6:10 pm · 2 not reading"**. If the build
     says "reading now" the sign-off will ask for the drawn words.

## Rulings, 2026-12-20 (third): Builder's two questions at afefe9f

5. **A carried, unseen waiting verdict: 24 hours stands.** It keeps the time of its evidence ("as of Tue 6:10 pm") and is
   counted as it was for those 24 hours of wall-clock time since the evidence, not opening hours: it is "a day" in the words,
   and a business that closes overnight still has a verdict that is a day old the next morning. Past 24 hours the row
   becomes **Answered on the phone? Not known**, listed apart under that heading, with the evidence time kept
   ("last seen waiting Tue 6:10 pm"), and counted nowhere: not in the waiting figure, not in the line's count, not in
   "All caught up" (which stays unsaid while any such row exists). Neither number is a limit the owner sets.
6. **Reports: both stand as built, with one added word in the panel.**
   - A day recorded before 6.4 has no watched minutes and **counts as Recorded**: yes, because it has measured replies and
     we have no evidence against it. The panel behind "What this covers" marks it **Recorded · before 6.4** (watched
     time not known) so the day is never claimed to have the 1-hour proof the new days carry. Figures and the arrow
     do not mark it.
   - The comparison arrow shows only when both periods have the **same number** of recorded days, as built. That is
     what the drawing said ("no arrow when coverage differs", "Not comparable with last week: recorded 5 of 7 days"); I did
     not mean same weekdays. Reason: the figures are per recorded day ("of the 3 recorded days"), and requiring the same weekdays
     would hide the arrow in almost every week with a gap. The sentence beside the arrow carries the basis ("3 recorded
     days each"), so the reader can see what was compared. If the owner wants the stricter rule it is a new decision.

## Rulings, 2026-12-20 (fourth): QA's A–E on 07f79a3 (r20-qa-results-2026-12-20.md, Group 2)

7. **QA-R20-10 — one word for an account whose page cannot be read: it is never "Reading now".** "Reading now" is for an
   account whose first read is in flight and has not failed. The moment the reader reports that the page cannot be read
   (not signed in to a readable page, `about:blank`, Instagram's page unreadable), the account is in a *failure episode*
   and carries ruling 3's words: **"Not read yet, N min"** (ring, ink) until N = 5 minutes, then **"Reader stopped"**
   ("Its page cannot be read, so its customers are not being counted. This is not zero."). Everywhere the same:
   - the strip and the title bar count it under **"not reading"**, never under "reading now" ("Oldest read Tue 6:10 pm ·
     2 reading now · 1 not reading");
   - the line's lane for it says "not read yet" (QA-R20-3), and the headline is "Nobody is waiting in the accounts being
     read" while another account is read;
   - the Accounts summary counts it as "1 not reading", not "1 reading now";
   - the card on Accounts says **Reader stopped** (replacing today's "Reader not working"), with "Not read yet, N min" before N;
   - the Instagram strip text "not read yet" stays as the caption, it is true.
   The colour of today's failure marker is not decided here (the crimson ring stays on the deferred list).
8. **QA-R20-4 — two words, both drawn.** (a) The strip chip's label after a read lands is **"Read just now"** (drawn,
   `chipx`, board 2), then "Read 20 s ago", "Read 3 min ago" in the same place, in the line's own wording. The Accounts
   *cell* keeps **"Reading"** with the green dot and the detail "Read just now. Before that: Tue 6:10 pm." (drawn too; the
   cell is the steady-state label, the chip is the freshness). If Builder wants one word, it is the chip's. (b) The
   headlines "**Nothing is being read**" (every account stopped or not ready, nothing landed) and "**Nobody counted yet**"
   are accepted: they are true, and "Reading now" would claim a read is in flight when none is. They join the table of
   words above; the first needs its sentence ("No account is being read right now. Nothing is counted."), the second
   keeps "Nobody is counted yet. WhatsApp and Instagram not read yet." as built. Title bar "N not reading" is the drawn word.
9. **QA-R20-3 (blocks) — as drawn, no change to the drawing.** A lane says "not read yet" for any location whose accounts
   have no read from this run, taken from the view model's current count, never from the dimmed rows. With nothing read at
   all and an empty old queue the screen is the sentence and the "Why it takes a minute or two" card (board 9, state one),
   with **no chart**. Empty is not zero. (D4 and QA-R20-5 are the same family: totals from the view model, not the 60 kept rows.)
10. **QA-R20-12 — the tile must not claim opening hours for pre-6.4 replies.** All counted replies pre-6.4: "N replies
    measured before 6.4"; a mix: "N replies, M of them measured before 6.4"; only when every counted reply carries the
    opening-hours mark: "N replies measured in opening hours". The panel's sentence is right as built.
11. **QA-R20-13 — digest times are "9:11 pm", lower case, like every other time on the screen** (the drawn board 13 says
    "since Thu 9:11 pm"); no tab characters in the text. "Yesterday, by location" with a recorded yesterday shows those
    first replies, as drawn; QA's seed has none, so it stays UNKNOWN on screen until a seed puts replies there.

## Rulings, 2026-12-21: the sign-off of 2549fd0 (signoff-2549fd0.md)

12. **One counting rule for a failure episode (settles an ambiguity in ruling 7).** "Reading now" is only a first read in flight with
    no failure. From its first minute an account that is *Not read yet*, *Not ready* or *Page did not load* counts as **not reading**
    in the title bar and in the Accounts summary: a fact, not an alarm. No colour, and nothing in Needs you until N = 5 minutes, when it
    becomes a failure and a Needs you row. (The Reader-health words stay "Not read yet, N min" until then.) My earlier sentence that
    "not reading" is for accounts that need the owner is withdrawn: Needs you is that.
13. **One clock for "told".** The owner is told at N = 5 minutes of one episode, and the screens, Settings and the help all say 5 minutes. The older
    "after three failed reads in a row" wording goes: Settings › Notifications reads "After 5 minutes without a good read, once until it reads again". If the
    old count-based trigger can fire before N, it must not.
14. **"Target 15 min" is Phase 1's.** On the Reply times chart the label goes in the gutter above the plot (or at the top of the line), clear of every bar value; the
    rule is the one the chart-labels board already draws, "no label sits on data".
15. **Under a minute, "Not read yet"** carries no number; from the first full minute "Not read yet, 1 min".

16. **A lane when only some of its location's accounts have been read this run (Chief of Staff's question, 2026-12-21).** The lane never says "nobody waiting" about the whole location. Whenever the location's read count is less than its account count (laneStats `current` < `accounts`), the lane carries both facts, the figure for what was read and what was not:
    - nothing read: "not read yet" (as built, with " · 5 as of Tue 6:10 pm" when an old snapshot exists);
    - some read, nobody waiting in them: **"nobody waiting in 1 of 2 read"**, then on the next line **"1 not read yet"**, with **" · 5 as of Tue 6:10 pm"** appended when the unread account has an old snapshot, and nothing more when it has none;
    - some read, some waiting: **"3 waiting now, 1 of 2 read"** and the same second line, the figure carrying "+" in the pill and tile as for any part count.
    All read: as built ("nobody waiting" / "N waiting"). The words reuse the lane's two-line label, so no width changes.

17. **The Accounts location label takes the lane's words (Builder's question, 2026-12-21).** A location never claims more than the line does: partly read is "2 now, 1 of 2 read · 5 as of Tue 6:10 pm" on one line (the cells beside it already say which account is not read yet); nothing read stays "not read yet · 7 as of Tue 6:10 pm"; all read stays "5 now".
18. **S1 at 1279 px and narrower: the date may go, the counts may not (accepted departure).** "1 reading · 3 not reading" whole at 1100; the freshness date is in the headline. **Amended 2026-12-21 (T1):** and the bar must fit the window at every width from 1100 up, with the window buttons reachable; the date part truncates first, the counts never shrink. A width threshold alone is not enough (1280 to about 1410 overflowed on 1c8b3a2).

19. **The product name may hide below 1400 px (accepted, 2026-12-21).** The mark stays; the window title and taskbar carry the name. The name's threshold must sit where the whole date and the name fit together, so the date is never cut because the name came back.
20. **A figure in the title bar is whole or absent (T2, 2026-12-21).** The date part ("Oldest Tue 6:10 pm") is never truncated through its time; if it does not fit it goes, with its "·", and the counts stand alone.

21. **Between 1400 and 1520 px the product name yields, not the date (2026-12-21).** The date is an oversight fact; the name is carried by the window title, the taskbar and About. At the drawing's 1440 the bar shows the date and the counts, with the mark and no name; the name returns at 1520 where the date still fits. The 1440 pictures are retaken to match.

22. **Dimming is by ink, never by opacity (QA-R20-15 / B23, 2026-12-21).** Opacity on text multiplies the ink with the ground and no step of it holds 4.5:1 (as-of rows at .62 measured 2.59 to 3.63:1, the dashed token at .85 measured 4.11:1). A dimmed thing (the line's as-of rows, "opened on the phone" rows, the dashed lane token, the digest's owed list as of an earlier read, a not-recorded day) now uses two existing ink steps: **--asof-ink = --ink-2** (light #4F5650, dark #A6ADA7) for the name, weight 500, and **--asof-ink-2 = --ink-3** (light #5F6660, dark #89918A) for the rest, with no opacity on anything that holds text. The dashed lane token is filled with the card surface so its initials never sit on the hatch (ink-3 on a hatch streak is only 4.05 to 4.39:1). Buttons inside a dimmed row stay at full strength. Dimming stays readable as dimming because the name steps from ink (16:1) to ink-2 (7:1) and drops to weight 500, the lateness bar and colour are gone, the group border is dashed and its heading says "As of". Exact declarations: `dimming-tokens.css` beside this README. Disabled controls and the decorative page mock are exempt (WCAG 1.4.3 exempts inactive controls). Verified on the built screens in a scratch copy of 664c8b0 with that file appended: axe color-contrast 64 failing nodes with the current CSS (it reproduces QA's) and 0 with the file, light and dark, on the line after a gap, the digest, the coverage panel, caught-up 3, Accounts and the verdict.

## Words for LC3, LC4 and RD6 (asked by QA 2026-12-09; boards 3 to 5 draw the first two lines, the rest are words only)

**N and the backoff.** N = 5 minutes, one constant, and a failure is declared when the episode has lasted *at least* N
(exactly N is a failure). A page that did not load, or crashed, is reopened after 15 s, then 1 min, then every 5 min
(the ceiling); never two reloads inside one interval; a good load resets the ladder and the clock; a sleeping account
has no timers; quitting cancels them. "Not ready" (signed in, store not built) is not on the ladder: it is the same N,
counted in read cycles, started after the wake wait. **Crash reasons (Chief of Staff's ruling, 2026-12-09, Builder's view):**
every `render-process-gone` reason reloads with the backoff, except `clean-exit` (neither a failure nor a reload) and
`integrity-failure`, which is **not reloaded and is a failure at once**: reloading a page that failed its check can loop and
tells nobody anything.

| Where | Words |
|---|---|
| Accounts, a page that did not load, counting | **Page did not load, 3 min**, ring, ink. "This PC could not reach WhatsApp. Is it online? The app tries again after 15 seconds, then a minute, then every five minutes. After 5 minutes it counts as a failure." |
| Accounts, the failure (load) | **Page did not load, 6 min**, warn tone. "This PC could not reach WhatsApp for 6 minutes, so its customers are not being counted. The app keeps trying every 5 minutes." |
| Accounts, the failure (not ready) | **Reader stopped**, warn tone (drawn). The cause is in the detail. Rule: the state names what is broken: the page when the page is, the reader when the page is fine. |
| Needs you, Readers | "**<account>: page did not load**" / "**<account>: reader stopped**" with the detail above and, for a load failure, "Last read Fri 12:21 pm." (drawn). One item per episode, and it clears on the first good read. |
| Reading record, a load failure | **Page did not load** (×N: "Page did not load, 3 times"), tone due. "This PC could not reach the page. The app will try again in 15 seconds." |
| Reading record, the failure | **Page did not load for 5 minutes**, tone late. "Counted as a failure. The app keeps trying every 5 minutes, and its customers are not being counted." |
| Reading record, a retry | **Page reloaded by the app**, tone due. "The page had not loaded, or had stopped, so the app opened it again (try 2; the next is in 1 minute)." Different from today's "Page reloaded", whose "the app did not ask it to" stays true of a page that reloaded itself. |
| Reading record, a crash, reopened | **Page stopped and reopened**, tone due. "The page stopped running, and the app opened it again." Today's "…and was opened again" is only ever true on this line. |
| Reading record, a crash, not reopened | **Page stopped**, tone late. "The page stopped running and has not been opened again. The app will try in 15 seconds." After N: "…Counted as a failure." |
| Reading record, health line and Needs you, `integrity-failure` | **Page failed its check**, tone late, a failure at once with no counting and no retry: "The page's content failed its check and was not reloaded. Open the page to see what it shows." Button **Open page**. Clears on the first good read. |
| Health line, direction unknown (RD6), **half or more** | **Not ready: who wrote last is not known yet**, never "Reader working". "WhatsApp has not said who wrote last in 612 of 714 chats, so they are not counted as waiting or as answered." The state on Accounts reads **Not ready, 2 min**, ring, like an unbuilt store, and it is the same N: after 5 minutes it is **Reader stopped**. |
| Health line, direction unknown, **under half** | The reader stays **Reader working**, and a note line (ink, not a fault) follows: "**12 of 714 chats are not counted yet:** WhatsApp has not said who wrote last." The Accounts state does not change and no clock starts. |
| *What this replaces* | QA's red baseline proved the store bridge sets `fromMe = unread === 0` when direction is null, so today a cold store reads "Nobody is waiting". The words in the two rows around this one are what replace that. |
| Figures, a chat whose direction is unknown | Counted as neither waiting nor replied. The count carries "+" ("5+ waiting", "At least 5 customers are waiting") and the sentence says why: "**12 chats are not counted yet:** WhatsApp has not said who wrote last." The account detail's Chats read tile note reads "12 not counted yet". It never reads "caught up" while the number is above zero. |
| Support report | `12 chats direction unknown` on the account's line, counts only. |

## Not on a screen, and must carry the same marks (non-visual surfaces)

A mark that reaches the screen and not these still lets the app say "nobody" on a figure it never measured.
- **The assistant's facts** (`app/assistant.ts`, `core/assistant-facts`): "nobody is waiting" is withheld for accounts not read this run; a fact built from an old snapshot carries "as of Tue 6:10 pm".
- **The support report** (`core/support-report.ts`): the Coverage section on board 12, and "last read Tue 18:10 (not yet read this run)" per account instead of "last read just now".
- **`app.log`**: counts and timings only, as ever; the `read` line gains the account's read age and `not-ready` minutes, no figures from a page.
- **An old `snapshot.json`** loads as *unknown*, never as a number or as "caught up". Same rule as the read cap.
- **The morning digest** and the **weekly report** use the same recorded/partly/not recorded days.
- **Export** (Reports › Export) carries the coverage line.

## What the build would touch

`core/freshness.ts` (stale threshold, oldest-in-scope), `app/view-model.ts` (`health()` wordings, `queueFor` order:
filter before cut and count from the unsliced queue, the not-yet-read state, the verdict-age group, the scope-following
freshness), `core/snapshot.ts` (carry the read time per account; verdict age on a carried "waiting"), `core/report.ts`
and `core/days.ts` (day states; "recorded" by watched minutes; coverage), `core/digest.ts`, `app/main.ts` (not-ready
timer → failure; alert; support report; `app.log`), `ui/screens/work.tsx`, `accounts.tsx`, `reports.tsx`, `overlays.tsx`,
`ui/parts.tsx` (the ring and dashed token), `ui/charts` (gap-aware lines and bars, spaced labels), `ui/tokens.css`
(no new colour), and the title bar (R5). **Help:** `help/line.md`, `accounts.md`, `account-detail.md`, `lost-login.md`,
`reports.md`, with pictures retaken from invented data that includes a gap. **Tests first, from QA:** the five
figure cases (a failed read is not "caught up"; a branch view equals its pill; "recorded N of 7" counts days with a
record; a gap day is never 0%; an old snapshot is unknown).

## Not drawn, on purpose

A phone layout; the "Waking up" state; the Settings row for "start with Windows" (Q21 is the owner's, open); anything
that implies two PCs share a reading (Q13); Google reviews (a reviews channel, unchanged by this phase).
