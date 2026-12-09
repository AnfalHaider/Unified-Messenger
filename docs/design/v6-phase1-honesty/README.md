# Phase 1, honesty on screen: the app says what it saw, and when

Design for improvement plan v1, Phase 1 (approved by the owner 2026-12-09, "Yes, approve it"). Drawn 2026-12-09
before anything is built; nothing in `v6/` changes until the owner approves these boards. Built on the Front Desk
render library (`../v6-front-desk/lib.js`, `charts.js`, `app.css`, `more.css`), same labels as the app as built in
`v6/ui` today (where the library and the built app differ, the built one wins: Find and Help in the title bar,
Reviews, Reports and Assistant in the rail), invented customers, the owner's own account and location names.

**Open `index.html` through any static server** (not Vite), or look at `shots/`: every board in light and dark, at
1440 × 900 (the size the app opens at) and 1100 × 700 (the smallest the window goes; there is no phone layout).
File names are `<board>-<today|proposed[-variant]>-<width>-<theme>.jpg`. Fifteen boards, 136 pictures.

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
| 14 | Chart labels | R10 | End labels spaced with leaders; "Target 15 min" in a gutter, not on the last bar. |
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
| Signed in, store not built | **Not ready, 3 min** ("…WhatsApp has not built its chats yet. The app asks again every 15 seconds. After 5 minutes this counts as a failure, and you are told."). |
| Not ready for 5 minutes | **Reader stopped** ("…signed in but not ready for 6 minutes, so its customers are not being counted"). |
| Page never loaded | **Page did not load** ("This PC could not reach WhatsApp. Is it online? The app tries again every minute, and after 5 minutes it counts as a failure."). |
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
   (the RD6 tri-state carries that), never less than 60 s, and the not-ready clock starts only after the wait.
   The words ("Waking up · reading in a minute", not drawn) must stay true if the store takes two.
3. **"Behind" is more than 10 minutes** since this PC read an account while the app runs (ten missed reads is a stall,
   not jitter), and **always after a gap, with the age shown from the first second.** The line's freshness is the oldest
   in scope and names the stale ones. *Builder's list proposes three read intervals (3 minutes) here; see Open below.*
4. **After a gap, old rows stay visible, dimmed**, with no lateness colour, and the headline never says "All caught up".
5. Three extras: the digest (board 13), period-over-period arrows only at equal coverage (board 10), and R5 (board 15).
6. **FG5/FG6 apply to new samples only** (opening-hours timing, closing messages excluded). Samples recorded before the
   change are kept, labelled "measured before 6.4" in the coverage sentence, left out of Today, and **never recomputed**
   (boards 11 and 12 draw it: "41 replies on Sat were measured before 6.4").
7. **From me is yes / no / unknown (RD6).** Unknown is shown as **Not ready**, never as replied.

### Open between Chief of Staff's two messages (the owner settles it with the drawing)

- **"Behind" threshold:** 10 minutes (drawn, my view: a read that is a few minutes late is jitter, and 3 minutes would
  flag a healthy WhatsApp reader that takes two to read) against three read intervals (Builder; follows the setting).
  The pictures carry no number either way: they say "Reading now" and "Oldest read Tue 6:10 pm".
- **After waking:** hold until the store is ready with a 60 s floor (drawn) against a flat 90 s hold (Builder). My view:
  "until ready, 60 s at least, 90 s at most before the 5-minute clock may start" satisfies both.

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
