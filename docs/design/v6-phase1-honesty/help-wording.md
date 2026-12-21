# Phase 1: help wording

Design's text for the help pages Phase 1 touches, written beside the drawing (approved by the owner 2026-12-09, "Yes,
build it", Q22) before the build lands, as for R1. Builder (R20) pastes these into `v6/help/`; Design checks the
pages and the retaken pictures against the built screens at sign-off. The help says "not counted yet", "as of", "not
recorded" and "Reading now", never "stale", "cap" or "instance". Where a line below replaces one in the current
page, the current line is quoted so nothing is replaced by guess.

Every sentence is true of the build as drawn; if the build differs, the build's words win and this file is corrected
the same day.

## `line.md`: The line

**Replace the paragraph under "The headline"** (keep the read-limit paragraph after it):

> How many customers are waiting, how many are past your target, and how many will pass it in the next five
> minutes. Below it, today's measured replies: the share answered within target and the median first reply.
>
> **After the app has been off,** the first screen does not pretend. Each account says when it was last read and
> whether it is **Reading now**; the headline says "At least 3 customers are waiting" until every account has been
> read; and customers from an earlier read are shown dimmed, under **As of Tue 6:10 pm**, and are not counted. A
> figure is counted as current only after the read that would make it current has landed.

**Replace the sentence under "The six figures"** ("When a location is chosen…") **with:**

> When a location is chosen in the title bar, the first three count that location only; the last three are always
> the whole business, and say so. A figure that is only part of the answer carries a **+**, as in "3+", and the
> tile says what is missing. **Answered on time** and **First reply** are today's: they read "None yet" until a
> reply has been measured today.

**Replace "Caught up" in the list with:**

> - **Caught up**: of the chats active today, the share that have an answer at all. It shows "—" until every account
>   has been read.

**Add to "The chart", after the ring-colour bullet:**

> - A **dashed** circle is a customer as of an earlier read, not counted until that account has been read again.
>   A **dotted** circle is an Instagram thread that was waiting and has since been opened on the phone: the app
>   cannot see whether it was answered, so it is listed apart and is not coloured late.

**Add a section after "The list: Longest wait first":**

> ## As of an earlier read, and answered on the phone?
>
> Two groups sit under the list, never mixed into the count above them:
>
> - **As of Tue 6:10 pm**: customers from this PC's last read, shown while that account is **Reading now**. They
>   turn into normal rows, or disappear, as soon as the account's read lands.
> - **Opened on the phone. Answered? Not known**: Instagram does not show who wrote last. A thread that was waiting
>   and has been opened since is listed here with the date the app last knew. Reply from the phone, or press
>   **Handled**, and it leaves the group.

**Replace the sentence "Rows that are not selected say how late they are…" with:**

> Rows that are not selected say how late they are: "On time", "Due in 3 min", or "2 h past target". A dimmed row
> says "at Tue 6:10 pm" instead: it is as that read left it.

**Add under "The headline", the empty case:**

> When nobody is waiting, the line says **All caught up** only when every account was read. Before the first
> read it says **Reading now**; when some accounts are not being read it says **Nobody is waiting in the accounts
> being read** and **Not all caught up**, and names the accounts that are not. An empty list is never taken to
> mean nobody is waiting.

**Replace the "Needs you, and the search" first bullet with:**

> - **Needs you** in the title bar lists accounts that need signing in again, **Readers** that are not working, and,
>   under **Read limit**, any WhatsApp account whose last read stopped at the limit, with how many chats its inbox
>   holds. A reader appears here when its page did not load, stopped, or has been signed in but not ready for five
>   minutes: each in its own words ("page did not load", "reader stopped") with how long it has been going on. Each
>   has a button to fix it: **Sign in**, **Open page**, the reader's history, or **Settings**. The list shows every
>   account whatever location the title bar is filtered to.

**Add a section "The title bar" before "Keys":**

> ## The title bar
>
> Beside the location buttons, the title bar says how fresh the figures are. **Read 20 s ago** with a green dot means
> every account in view has been read in the last few minutes. **Oldest read Tue 6:10 pm · 3 reading now** with a
> ring means at least one account has not been read since then, and the screen below it is partly as of that time.
> The oldest account decides, and it follows the location you chose. This is what **this PC** last saw: another PC
> may have read an account more recently.
> The numbers on the location buttons say **3+** when an account in that location has not been read yet.

**Pictures to retake:** `line.jpg` (normal day, no gap, new title bar), and **new** `line-after-gap.jpg` (the gap
state: strip of per-account reads, dimmed "As of" rows, "At least 3 customers are waiting"), referenced as
`![The line after the app has been off](shot:line-after-gap)` under "The headline". `needs.jpg` retaken with a
Readers heading holding one stopped reader and one page that did not load.

## `accounts.md`: Accounts

**Replace the "Reading" bullet and add four, in this order** (keep the others as they are):

> - **Reading**: signed in and read every minute. The number is how many are waiting.
> - **Reading now**: the app has just started and this account has not been read yet. The number shown is **as of**
>   the last read, dimmed, and is counted as current when this read lands.
> - **Not ready, 3 min**: the page is signed in, but WhatsApp has not built its chats on this PC yet. That usually
>   takes one to two minutes after the app starts. The app asks again at every read, once a minute at the default; after 5 minutes it counts as
>   a failure and **Reader stopped** appears, with an alert in Needs you.
> - **Reader stopped**: the page has been signed in but not ready for five minutes, so its customers are not being
>   counted. Press **Open page** to see what it shows.
> - **Page did not load, 3 min**: this PC could not reach the page. Is it online? The app tries again after 15
>   seconds, a minute, then every five minutes; after 5 minutes it counts as a failure and the state reads **Page
>   did not load, 6 min**, with an alert.

**Replace the "Sign in needed" bullet:**

> - **Sign in needed**: the page is asking for a login, so its customers are not being counted. Press **Sign in**.
>   A signed-out account is reported before a page that is not ready, and that before a reader that failed, so the
>   one cause you can fix first is the one you see.

**Add under "The grid", after the bullets:**

> Each location's label says how many are waiting now and how many are as of an earlier read: "2 now · 5 as of Tue
> 6:10 pm". The line under the **Accounts** title counts the accounts in each state.

**Replace the "Channel readers" paragraph:**

> At the bottom, one line per channel says whether its reader is working: **Healthy**, **Reading now** just after the
> app starts, **Not reading** when no account on the channel is being read, or **1 stopped**. Click one for its
> [history](help:reader).

**Pictures to retake:** `accounts.jpg` (normal day; the new state names appear only when a state applies), and
**new** `accounts-states.jpg` showing all four ("Not ready, 3 min", "Sign in needed", "Reader stopped", "Page did
not load, 3 min") as in board 3, referenced under the grid bullets.

## `account-detail.md`: One account's figures

**Replace "The figures" bullet:**

> - **The figures**: waiting now, the median first reply, the share within target, and how many chats the last read
>   saw. When the read stopped at the limit the figure says so: "1,000 of 1,412", with the inbox size beside it, or
>   "at least 1,000" when the app is reading WhatsApp's saved list and cannot count the inbox. Before the account
>   has been read since the app started, **Waiting now** is dimmed and says "as of Tue 6:10 pm", and **Chats read**
>   shows "—" with "Not read since Tue 6:10 pm".

**Replace "First reply, last 7 days":**

> - **First reply, last 7 days**: the median reply per day, against your target. A day this PC did not watch is
>   labelled **Not recorded** and has no figure; a day it watched for less than an hour is hatched and labelled with
>   its minutes ("35 min"). Neither is drawn as zero.

**Add to "Is it being read?" after the Read-stopped sentence:**

> The first line can also read **Not ready, 3 min** (the page is signed in, but WhatsApp has not built its chats),
> **Not ready: who wrote last is not known yet** (WhatsApp has not said who wrote last in 612 of 714 chats, so they are not
> counted as waiting or as answered; this appears when half or more are unknown), a note **12 of 714 chats are not counted yet** (a few
> chats with no message: the reader is working), or **Last read on this PC: Tue 6:10 pm**. A reader that cannot say who wrote
> last is never shown as "Reader working".

**Pictures to retake:** `account-detail.jpg`, from an account that has not been read since the app started
(board 4's state), so the ring, the dimmed figure and the Not recorded days are all visible.

## `lost-login.md`: Reading record

**Replace the "Page reloaded or Page closed itself" bullet with:**

> - **Page reloaded** (the page restarted by itself), **Page reloaded by the app** (it had not loaded or had
>   stopped, so the app opened it again, with the next try's wait), **Page stopped and reopened**, **Page stopped**
>   (it stopped running and has not been opened again; the app will try in 15 seconds), **Page did not load**
>   (this PC could not reach the page; "3 times" when it repeats), **Page did not load for 5 minutes** and **Page
>   stopped for 5 minutes** (each counted as a failure), and **Page failed its check** (the page's content failed
>   its check and was not reloaded; press **Open page** to see what it shows).

**Replace "Reader not ready":**

> - **Reader not ready**: the page was open but its data was not built yet, usually just after it loads. If it lasts
>   five minutes it becomes a failure. **Not ready: who wrote last is not known yet** is the same state seen from the
>   chats: WhatsApp has not said, so they are not counted as waiting or as answered.

**Add a line after "Still signed out":**

> - **Waking up**: after the PC wakes from sleep, reads and alerts wait until WhatsApp has rebuilt its chats, at
>   least a minute and at most a minute and a half, so a normal wake is never reported as a failure.

**Pictures to retake:** `lost-login.jpg` with one "Page did not load, 3 times" group and one "Page reloaded by the
app" line.

## `reports.md`: Reports

**Replace the line "Reports start from the day the app began recording…" with:**

> Reports count only days this PC watched. A day it watched for at least an hour of opening hours is **Recorded**;
> a shorter one is **Partly recorded** (hatched, with its figure and its minutes, and not counted as recorded); a day
> the app was off is **Not recorded** (dimmed, with no figure). The sentence under the report tabs says which
> days, accounts and settings the figures cover: "Recorded 3 of 7 days on this PC: Sat, Sun, Tue. Partly: Mon 35
> min, Fri 30 min. Not recorded: Wed, Thu." **What this covers** opens the full list. These are this PC's own
> observations; another PC may have seen other days.

**Replace the Overview bullets:**

> - **Answered on time**: of the replies measured on the recorded days, the share within your target. The headline
>   says "of the 3 recorded days".
> - **Median first reply** and how many replies were measured, in opening hours.
> - **Customers who wrote**, **Waiting over a day**, **Reopened** (wrote again after an answer), **Missed calls**. A
>   week-on-week arrow appears only when both weeks have the same coverage; otherwise the tile says "Not
>   comparable with last week: recorded 5 of 7 days".
> - **Days recorded**: "3 of 7", and how many more were partly recorded.
> - **Answered on time, by location, day by day**, against a 90% goal. A gap is a day this PC did not record, not
>   a day at 0%. A * marks a partly recorded day.
> - **When customers write**: the busiest hours of each weekday, darker is busier.

**Replace the Reply times paragraph:**

> How long first replies took, grouped by speed, and each account's median and slowest. Replies are timed in
> opening hours only, and a closing message such as "ok thanks" is not counted as a reply. **Instagram replies are
> not measured:** Instagram does not show who wrote last, so its rows say "Not measured". Replies measured before
> version 6.4 were timed in plain minutes with closing messages counted; they are kept, labelled "measured before
> 6.4", and are not in Today.

**Add after the Reply times picture:**

> ## What this covers
>
> The panel behind **What this covers** lists the seven days and their state, the accounts that have a reader and
> those that do not, the settings the figures used (opening hours, reply target) and what is not measured. The
> same sentence is at the top of the support report.

**Pictures to retake:** `reports.jpg` (a week with a gap, board 10's state, coverage line shown),
`reports-reply-times.jpg` (board 11's state), and **new** `reports-covers.jpg` (board 12's panel).

## `digest.md`: Morning digest

**Add as the first bullet under "What it shows":**

> - **Its age.** After the app has been off, the title says which accounts have not been read since when ("the app
>   has not read WhatsApp since Tuesday"). The still-owed list is dimmed and dated **as of Tue 6:10 pm**; **who wrote
>   since** says "not known yet" until WhatsApp has been read.

**Replace the "Yesterday, by location" bullet:**

> - **Yesterday, by location**: the share answered on time, the last 14 days as a small line, and the median reply.
>   When yesterday was not recorded the panel says so and shows **the last recorded days** instead; a line breaks
>   where days were not recorded, it does not fall to zero.

**Pictures to retake:** `digest.jpg` (a normal morning); a second, **new** `digest-after-gap.jpg` (board 13's state)
only if Builder's seed makes it cheap.

## `reader.md`: Channel readers

**Add under "What to do":**

> - A reader that shows **Not reading** may have an account whose page did not load or has not been ready for five
>   minutes: the account's own state on [Accounts](help:accounts) says which. A page that failed its check is not
>   reloaded by the app: open the page to see what it shows.

No picture change.

## `start.md`: the title bar bullet

**Replace the title bar bullet (line 18):**

> - The title bar picks a **location**, says when the figures were last read (and which account is oldest), and
>   opens [Needs you](help:line) and the search, `Ctrl K`.

## `settings.md`

No change in this phase. Nothing in Settings is added or renamed; **Start with Windows** is Q21 and the owner's.

## The invented data the retaken pictures need

`npm run help:shots` seeds one gap, the same pattern as the drawing: Sat and Sun recorded, Mon 35 min, Tue recorded,
Wed and Thu not recorded, Fri 30 min; one WhatsApp account not ready for 3 minutes; one Instagram account read just
now; one account whose page did not load. Customers and numbers are invented (no real name, no real business).
The pictures taken from a normal day are the ones that need none of it.

## What Design will check at sign-off

Each retaken picture against its board in this folder, same width (1440 for help; the boards also at 1100); every
sentence above against the screen it describes; that no line in `help/` still says "Reads are behind" or "Updated
just now" for a state that now has other words; and that no help page contains "stale", "cap", "instance" or a
lateness colour on an unknown thing.

## Added 2026-12-09: first figures, store still loading

Live evidence (Researcher 61b60d4): after a long gap, WhatsApp's first reads came from the saved list or a store still
filling, and showed a fraction of the real counts. Same rule as above, words for the help. Drawn as the third frame
of board 1 (`line-gap-proposed-loading-*`).

**`line.md`, add to "After the app has been off" in the headline section:**

> A WhatsApp read that has landed can still be partial: in the first minutes WhatsApp hands over its chats a batch
> at a time, and when its live store is not available the app reads a saved list. The line then says **First figures,
> loading**, shows every count with a **+** ("At least 6 customers are waiting"), and never says **All caught up**.
> It turns into a normal figure when WhatsApp has settled, usually within ten minutes of the app starting.

**`accounts.md`, add after "Reading now":**

> - **First figures, loading**: this account has been read, but WhatsApp is still building its chats on this PC, so
>   the count is partial and will go up. It is shown with a **+** until the store has settled.

**`account-detail.md`, add to "Is it being read?":**

> The first line can also read **Reading, still loading** (WhatsApp has handed over 35 chats so far; figures are
> shown as at least until it settles) or **Reading from the saved list** (WhatsApp's live store was not available,
> so these figures come from a saved list that can be incomplete).

**Pictures:** `line-after-gap.jpg` shows this state if Builder's seed allows (board 1, third frame); otherwise only the
words ship in the help.


## The four new pictures: sentence and place for each (Design, 2026-12-21, tip ca4ae7b)

Image lines use the help pages' own form, `![alt](shot:name)`. Builder puts each in as given; the sentence follows the picture.

**1. `line-after-gap` → `line.md`, after the paragraph that ends "…usually within ten minutes of starting." (the partial WhatsApp read paragraph, lines 16 to 20).**
`![The line after the app has been off](shot:line-after-gap)`
> Here the app has been off since Friday morning and WhatsApp is still loading. The headline says **At least 15 customers are waiting**, each lane says how much of its location has been read ("12 waiting now, 1 of 2 read", "1 not read yet", "2 as of Fri 6:34 am"), and **DHA-2**, which has not been read at all, says **not read yet** and never "nobody waiting". Dashed circles are customers as of the earlier read.

**2. `accounts-states` → `accounts.md`, after the paragraph that begins "Each location's label says how many are waiting now…" (line 28).**
`![Accounts after a gap, with several states](shot:accounts-states)`
> One location can be partly read: **Main branch** says "3 now, 1 of 2 read · 2 as of Fri 6:34 am" because its Instagram reader stopped, **North branch** is **Not ready, 3 min** beside an account that needs signing in, and **DHA-2** is **Not read yet, 3 min** with "— not read yet" where a count would be, never a 0. The summary counts the three accounts that are not being read; the title bar counts the account that needs signing in as well, so it says 4.

**3. `reports-covers` → `reports.md`, at the end of the section "What this covers" (after the paragraph on line 31).**
`![Reports after a gap: what the seven days cover](shot:reports-covers)`
> Each of the seven days is in one state: **Recorded**, partly recorded (a hatch, with the minutes watched, shown but not counted) or **Not recorded**. Here three days were recorded, Friday and Monday only in part, and Saturday and Sunday not at all, so the headline says "no replies measured yet" and **Answered on time** shows "—", not 0%.

**4. `digest-after-gap` → `digest.md`, after the bullet list under "What it shows" (after "Yesterday, by location", line 14) and before "Go to the line".**
`![The digest after a gap](shot:digest-after-gap)`
> After a gap the digest says so. The title names what was not read and since when, the customers owed a reply are dated and dimmed ("as of Fri 6:34 am"), **Who wrote since** says "not known yet" until those accounts are read, and **The last recorded days** says which days were not recorded and which only in part. An account that needs signing in is named, with **See what to do**.
>
> **Only with finding D10 fixed** (below): that last sentence is true only once the panel says "Saturday and Sunday were not recorded: the app did not run. Friday was recorded only in part." Until then the picture and this sentence say Friday was not recorded, which the Reports page contradicts (Friday has 25 minutes).

### Correction on b746ba3 (Design's own error, 2026-12-21): three of the four sentences name a clock time or a state the retaken pictures do not show

The pictures are seeded off the clock, so each retake moves the "Fri 6:34 am" to a new time, and the retaken accounts-states shows DHA-2 as **Page did not load, 3 min** (my sentence said **Not read yet, 3 min**). A help sentence must not quote a time that the next retake changes. Replace the three sentences with these (the placements stand, and no picture is retaken for it):

- `line.md` (line-after-gap): "Here the app has been off since Friday morning and WhatsApp is still loading. The headline says **At least 15 customers are waiting**, each lane says how much of its location has been read ("12 waiting now, 1 of 2 read", "1 not read yet") and, for customers counted from the earlier read, the time of that read, and **DHA-2**, which has not been read at all, says **not read yet** and never "nobody waiting". Dashed circles are customers as of the earlier read."
- `accounts.md` (accounts-states): "One location can be partly read: **Main branch** says "3 now, 1 of 2 read" with the time of the earlier read, because its Instagram reader stopped, **North branch** is **Not ready, 3 min** beside an account that needs signing in, and **DHA-2** is **Page did not load, 3 min** with "— not read yet" where a count would be, never a 0. The summary counts the three accounts that are not being read; the title bar counts the account that needs signing in as well, so it says 4."
- `digest.md` (digest-after-gap): "After a gap the digest says so. The title names what was not read and since when, the customers owed a reply are dated and dimmed (each "as of" its last read), **Who wrote since** says "not known yet" until those accounts are read, and **The last recorded days** says which days were not recorded and which only in part. An account that needs signing in is named, with **See what to do**." (Drop the sentence about finding D10: it is fixed.)
- `reports.md` (reports-covers) stands as written.
