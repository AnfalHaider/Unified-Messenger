# Changelog

All notable changes to Unified Messenger. Newest first.

Release notes and installers for each version are on the
[Releases page](https://github.com/AnfalHaider/Unified-Messenger/releases).

## Next (6.4.0, not yet released)

- **After the app has been off, it no longer pretends.** Each account says when it was last read and whether it is **Reading now**.
  Customers from an earlier read are shown dimmed, under **As of Tue 6:10 pm**, and are not counted. The headline says "At least 3
  customers are waiting" until every account has been read, and **All caught up** is said only when every account was.
- **WhatsApp still loading says so.** In the first minutes WhatsApp hands over its chats a batch at a time. The line says **First
  figures, loading** and shows every count with a **+** until it has settled.
- **A page that did not load, or a reader that is not ready, is named and timed.** **Page did not load, 3 min**, **Not ready, 3 min** and
  **Reader stopped** each say what is wrong and what the app does next, and a failure appears under **Readers** in Needs you. After the PC
  wakes from sleep the app waits up to a minute and a half before calling anything a failure.
- **Instagram threads opened on the phone are not guessed at.** Instagram does not show who wrote last. A thread that was waiting and has
  been opened since is listed apart as **Answered on the phone? Not known**, and after a day it is counted nowhere.
- **Reports count only days the app watched.** A day is **Recorded** (an hour or more of opening hours watched), **Partly recorded** (shown
  hatched, not counted) or **Not recorded** (dimmed, no figure, never 0%). The sentence under the tabs says which days, accounts and
  hours the figures cover, and a week-on-week arrow appears only when both weeks were recorded for the same number of days.
- **Reply times are counted in opening hours, and "ok thanks" is not a reply.** Instagram says **Not measured**. Replies measured before
  this version keep their old figure, are labelled "measured before 6.4", and are never in Today.
- **The morning digest says how old it is**: "the app has not read WhatsApp since Tuesday", the owed list dated, and "who wrote since: not
  known yet" until WhatsApp has been read.
- **Charts and the title bar.** End labels on the lines are spaced apart with leaders, the target label sits beside the bars, and the
  title bar stays on one row at the smallest window.
- **Support report, export and assistant say the same.** The support report has a Coverage section and "last read Tue 18:10 (not yet read
  this run)"; the CSV export marks partly recorded days; the weekly report names the days it covers; the assistant never says "nobody"
  about an account that has not been read.

## v6.3.0

- **A WhatsApp account that was read only to its limit now says so.** Each read takes in the newest chats, up to
  the number set in Settings. When an inbox holds more, the oldest conversations were never counted, yet the app
  showed "1,000 chats" as if that were everything. Now it says "1,000 of 1,412", and how many of the oldest
  conversations are not counted: on the line's headline, under **Read limit** in **Needs you**, on the Accounts
  grid, on the account's own page, in Settings and in the reading record.
- **It is a note, not a fault.** The account stays **Reading**, nothing turns a colour, and nobody is shown as
  late because of it. Colour still means lateness and nothing else.
- **Settings tells you what would help.** The row under **Chats each WhatsApp read takes in** names the account,
  how many chats its inbox holds, and the setting that would take them all in: one step up, or 2,000. An inbox
  larger than 2,000 says how many conversations stay out at any setting.
- **The assistant no longer says "nobody is waiting" about an inbox it did not see whole.** For a location with
  an account read only to its limit, it says which account was cut and how many conversations are left out, and
  leaves out the "nobody", "none" and "0 customers" statements it could not know. Everything it counted is
  still said.
- **When the app reads WhatsApp's saved list**, which cannot count the inbox, it says "at least 1,000" instead
  of a total it does not have, and that saved-list read now follows the limit in Settings. It used to stop at
  1,000 whatever you set.
- **The support report and the reading record carry the same figures**, so what you send to support says
  "1000 of 1412 chats, stopped at the limit" rather than a number that looks complete. Help pages and pictures
  show it too.

## v6.2.1

- **The bar above a docked page now reaches the end of the window.** It stopped part of the way across, with
  bare background behind the rest of it.
- **The page itself now fills the space it is given**, and follows it when the window is resized or the app is
  zoomed. On some PCs it was drawn over the panels beside it, or stopped short of the edge.
- **A narrow window no longer pushes the page off the edge.** The account's name in the bar gives way first;
  the buttons stay.

## v6.2.0

- **A conversation you have dealt with is dealt with on every PC.** **Handled**, **Snooze** and **Not a
  customer** — and putting any of them back — now reach the other PCs in your workspace within a couple of
  minutes. Call a customer back at the front desk, and the PC in the office stops showing them waiting; two
  people no longer ring the same person twice.
- **Only the mark travels.** The app sends which conversation was marked, which kind of mark, and when the
  button was pressed. No name, no message, no figure — and nothing at all if this PC is in no workspace. A
  mark can only be read by the members of your workspace who have been given that account, and undoing a mark
  removes it everywhere. Settings › Privacy and the privacy policy both say so.
- **The newer press wins.** If two PCs mark the same conversation, the one pressed last is the one that
  stands, and putting a mark back always reaches the other PCs rather than being handed straight back.

## v6.1.3

- **Room for a docked page.** **Full width** in the bar above a page folds away the line and the customer
  panel, so the page has the whole window; **Show the line** brings them back. Each account remembers which
  you chose while the app is open.
- **A page the app does not read opens full width already** — a Custom URL you keep here, Meta Business Suite,
  anything that is not a conversation channel. The line is a queue of conversations and the customer panel is
  about one of them, so neither had anything to say about a page that is neither.


## v6.1.2

- **You can make the window see-through**, in Settings › Look and reading: from solid to 40% see-through, in
  steps. It takes the whole window, the account pages with it, and changes as you pick it. The figures get
  harder to read the further you go, so it stops well before invisible.
- **Changing what a member can see is usable again.** The picker was squeezed into one narrow column, and
  every tick was saved to the workspace on its own, which made the screen crawl. It now opens in a row of
  its own with room to read, and saves once when you press Save.


## v6.1.1

- **Invitations save again.** An invitation that named the accounts was being refused by the database, which
  had not been told that an invitation may carry them. Nothing was wrong with what you typed. Fixed on the
  database side, so it works on the copy you already have.
- **A line for them with the invitation.** Write a sentence when you invite someone — who they are, which
  desk, anything they should know — and they see it on the screen that offers them Join. The app still sends
  no email.
- When the workspace refuses a change, the app says so instead of telling you to check your connection.


## v6.1.0

Unified Messenger now asks who you are before it opens, and an invitation says which accounts that person may
see.

- **Sign in before anything loads.** On a new PC the app opens on the sign-in screen and stays there: it reads
  nothing, opens no account page and shows no figures until the Google address you signed in with has been
  invited to a workspace. If it has not, the app says so and names the address, in case it was the wrong
  Google account. Nothing already on the PC is touched while it waits.
- **An invitation names the accounts.** When you invite someone you choose the whole business, or tick the
  accounts they may see — branch by branch, so ticking a branch ticks its accounts. Their PC only ever
  receives those, so it never signs in to the rest. Change it later beside their name; what they lose is
  wiped from their PC at its next check, login and all.
- **Joining is where you meet it.** An invited person sees what they were invited to, and Join, on the first
  screen — no hunting through Settings.
- A PC that has been removed from a workspace still sees why, and what was wiped, before anything else.


## v6.0.2

A fix for workspaces, two more things the app can tell you about, and the last screens that were showing
invented numbers.

- **Workspaces work again.** A PC asks which workspace it belongs to by looking for your address across every
  workspace at once, and the database was refusing that question, so the app could not tell you which workspace
  you were in. Nothing was lost while it could not: your accounts, history and settings are kept on the PC, and
  the setup it already had stayed in use. Reading, reports, alerts and the assistant were never affected.
- **How far back a WhatsApp read looks is yours to set**, in Settings › Look and reading: from 100 chats to
  2,000, starting at 500. Higher sees older conversations and costs a little more time on every pass.
  Instagram has no such setting, because its page holds only the top threads of Primary.
- **Two more notifications**, both on: *an account has stopped being read*, after three failed reads in a row,
  said once until it reads again; and *a one- or two-star review arrives*, within an hour of it appearing.
- **Save a report for support**, from Channel readers. It holds the version, what each account and reader is
  doing, and the app's own log — counts and timings, and the names you gave your own accounts. No customer
  names or numbers, no messages, no reviews, no logins, so you can send it without reading it first.
- **Settings › Privacy now measures your PC** instead of showing example sizes: what each thing takes up, and
  where it is managed. Anything it could not measure says so rather than showing nothing.
- **The notes in the update drawer are whole sentences again**, instead of stopping at the end of a line.
- Every screen now draws your own figures. Nothing in the app says “Sample figures” any more.

## v6.0.0

> **What you will notice:** the app is new. Everything it recorded comes across on the first launch, and each
> account signs in once more on this PC.

**Unified Messenger 6.** The app has been rebuilt. It does the same job — watching the accounts you are already
signed in to and showing who is waiting for a reply — on a new engine, with screens built around the question
a business actually asks in the morning.

- **The line.** Every unanswered conversation across every account in one list, longest wait first, with the
  reply target you set and a warning before it runs out. Colour means lateness, nothing else.
- **Your accounts, side by side.** Each one stays signed in in its own window. The app reads; it never sends a
  message, replies to a review, or clicks anything in a chat.
- **Reports** for today, the last 7 days and the last 30: reply times, backlog and reopened conversations,
  missed calls, busy hours, each exportable.
- **Google reviews**: the rating, the lifetime total, and which reviews still have no reply.
- **An assistant on this PC**, off until you switch it on. It answers from the app's own figures and can draft a
  reply for you to send yourself. Nothing it reads or writes leaves the machine.
- **A workspace, if you want one.** Sign in with Google to share the setup — accounts, locations, opening hours,
  targets, saved replies — between your own PCs. Customers, messages, figures and logins never leave the PC.
- **Updates**: the app checks for a newer version, downloads it when you ask, and installs it when you say.

**Moving from version 5.** On the first launch everything comes across: accounts, locations, opening hours,
targets, the waiting times and reply times already recorded, and the chats you had handled or snoozed. The
logins cannot come with them, because the new engine keeps each signed-in account differently: WhatsApp is
scanned once more from the phone (Linked devices), Instagram and Google are signed in on their pages. A screen
on that first launch says so and lists the accounts. Version 5 stays installed until you remove it, and nothing
in it is changed.

## v5.1.0

> **What you will notice:** open an Instagram account once and its waiting customers gain message text —
> so you can tell the one about to miss a flight from the one saying thank you.

**Message previews, from the inbox you opened (Increment 136).**

B2a established that `/direct/inbox/` renders the list without opening a conversation. This takes the
narrow version of what that unlocked.

- **Only the account you click.** The harvest runs after the click-through has already navigated that
  account to Direct — never on a background cycle, never for an account you are not opening. The passive
  feed read stays passive for everything else, so "we only read what the client already fetched" remains
  true of every account except the one you just asked to see.
- **It reads the rendered list, not a store field.** The feed's prefetch carries no snippet at all, and
  whether the inbox route adds one has never been measured — whereas the list visibly shows the preview on
  screen. Each row is an anchor to its own thread, and reading that anchor's href is not clicking it.
- **It merges, never replaces.** The feed read stays authoritative for who is waiting and how long; this
  adds only the text. Rebuilding from the DOM would trade a structured read for a scraped one and lose the
  unread state the resolver gives.
- **The coverage chip corrects itself per account.** An account whose Direct list has been read stops
  saying "No message text", because labelling it that while its rows visibly carry message text is the
  stale disclosure that teaches people to ignore every other one. It only ever upgrades.

A timestamp is not mistaken for a preview: Instagram renders the message and the age as separate runs, so
a naive read puts "· 5h" in the queue as if the customer had said it.

**Still no thread opened, and still no receipt fired on one.** The unobserved question is unchanged — does
merely landing on the inbox mark anything as seen — and it is unchanged because this adds no navigation you
did not already cause by clicking.

2204 tests green.

## v5.0.1

> **What you will notice:** clicking an Instagram customer whose name has an emoji now works, and the
> Add-account cards no longer cut their descriptions off mid-word.

**Two defects in v5.0.0, both found by using it (Increment 135).**

- **The search typed the customer's name verbatim, emoji and all.** Instagram display names routinely carry
  them — `MahnoorKhan🦋` is real, from your own inbox — and Instagram's own search finds nothing when they
  are included. The query is now stripped to letters, digits and separators, which is what a person would
  type. Non-Latin scripts are kept: your customers are named in three, and `سیدہ رضا راشدی` survives intact.
- **The readback demanded a matching row and failed sixteen times.** Whether Instagram finds that customer
  is Instagram's answer, not ours — a name may be unsearchable, or the thread may have moved to Requests.
  It now proves what the operation actually promises: you are on the Direct list, no conversation has been
  opened, and the list is filtered. If nothing matches, Instagram says so on screen, which is honest and
  actionable. The old version reported failure for a navigation that had worked and left you on a page it
  had itself just loaded.
- **The Add-account cards clipped their descriptions.** A GridView sizes every cell from the first item,
  and WhatsApp's description is two lines while *"Opens in its own tab. No oversight metrics — this channel
  is not measured."* is four. The row height is now explicit. Same wrap-versus-clip trap that cut the AI
  briefing and the About page, arriving through a different control.

Confirmed working on the installed build in the same pass: every KPI now states its coverage
(*"WhatsApp only · 1 signed out"*), the Overview carries its own coverage notice, and the public-activity
card survives a restart.

2198 tests green.

## v5.0.0

> **What you will notice:** clicking an Instagram customer takes you to that conversation in Direct,
> filtered and ready — without opening it. And the Add-account picker shows every channel side by side.

**Instagram click-through, and the last render deviation (Increment 134).**

- **Clicking an Instagram row now navigates to Direct and filters to that conversation — and stops.** It
  never clicks the thread. **That is the entire design:** opening an Instagram thread marks it read and
  fires a "Seen" to the customer, which cannot be withdrawn and destroys the very signal this app measures.
  The app takes you to the doorstep and lets you decide to step through it.
- **Typing into the search box is not the banned interaction.** The prohibition is on synthesising input
  into a message composer or clicking send; a search field sends nothing and is invisible to the customer.
  The two are kept apart by tests: this script may not reference a composer, a send call, a key event, or
  a click, and a thread URL may appear only as something to detect and back out of.
- **Instagram gets its own readback, asserting the opposite of WhatsApp's.** WhatsApp's proves a
  conversation is open; Instagram's proves one is **not**. Running WhatsApp's against Instagram would hunt
  for an open conversation, never find one, and report every successful focus as a failure.
- **If it finds itself inside a thread, it backs out to the list.** Leaving you in a conversation you did
  not choose is the outcome this path exists to avoid.
- **The Add-account picker is a card grid**, the last outstanding deviation from the renders. Every
  channel's description is visible at once, so the choice is made by comparing what each one gives you
  rather than by selecting a name and then reading a line about what you just picked. Nine channels look
  equivalent in a dropdown; only two produce full oversight, and that difference is the whole decision.

Two guards caught their own author again: the 4-pixel grid rejected a card padding of 6, and an existing
test asserting *"this script never navigates"* correctly failed once the focus path landed. That claim was
**narrowed to what still holds** rather than deleted — the one permitted destination is the inbox list.

2196 tests green.

## v4.99.99

> **What you will notice:** each dashboard KPI now says what it covers, and the Overview admits which
> channels it cannot show without you having to open the queue to find out.

**Closing the gaps between the shipped shell and the renders (Increment 133).**

A walk of the installed build against the published mockup found four deviations. Three are fixed here.

- **KPI figures asserted numbers without saying what they covered.** The account cards' chips say what an
  *account* can supply; a KPI is an aggregate, and the answer differs per figure — "Response time" is
  WhatsApp-only on a dashboard where Instagram contributes to "Backlog". Each tile now carries its own
  coverage line, kept separate from the hint above it: a hint is advice, this is the boundary of the claim
  the number makes. It stays empty when the figure genuinely covers everything.
- **The Overview had no coverage notice.** It rendered only under Needs-reply, so an owner who never left
  the Overview — which is where the app opens — saw the KPI band and the account cards with nothing
  anywhere saying a whole channel was missing from them.
- **The public-activity card vanished after every restart.** The counts live in memory, so it was absent
  until the background monitor's next pass — up to ninety seconds reading as a missing feature rather than
  as data not yet read. The dashboard now asks for one read when it finds no data, once per session.
  Persisting three integers that expire the moment you open Instagram would have been the wrong trade.

**Not fixed, and named rather than quietly dropped:** the Add-account picker is still a dropdown where the
render drew a card grid. The channel descriptions are present and correct; only the layout differs.

A signed-out account is named on a KPI **only where it could have contributed**. Naming a signed-out
Google account beside a WhatsApp-only figure would send the owner to fix something that would not change
the number.

2189 tests green.

## v4.99.98

> **What you will notice:** the notification panel's status line no longer collides with its own title.

**One layout defect, found by looking (Increment 132).**

The hub status line added in v4.99.95 was placed in the header row with , which
laid it *on top of* the header rather than under it — so "1 account is signed out and cannot raise alerts"
collided with the **Notifications** title. It now has its own grid row.

Visible immediately on the installed build and invisible to all 2181 tests, because nothing measures
overlap. Found while positioning the window for the accessibility listening session.

2181 tests green.

## v4.99.97

> **What you will notice:** nothing, unless you use a screen reader — in which case the Reviews queue
> becomes usable for the first time.

**Review rows had no accessible name (Increment 131).**

Found by scanning code-built buttons for missing names *before* asking the owner to sit through a Narrator
session, rather than spending their time discovering it.

Every review row is a `Button` whose content is a panel, so it carried no name of its own: Narrator
announced **"button"** for each one, with no way to tell a one-star complaint from a five-star thank-you.
The identical defect was fixed for the needs-a-reply rows in an earlier release and never applied here.

A row now announces *"1 star from Sana Tariq at Depilex DHA-2, 2 days ago. Waited 40 minutes past my
appointment. Activate to open and reply."*

**Rating first, deliberately.** It decides whether the row needs opening at all, and it is the one fact
assistive technology cannot recover on its own — Google carries the rating in the star glyphs' **colour**
rather than their codepoints, so all five stars are the same character. A reader walking the visual tree
sees five identical glyphs on a one-star review.

The name also says what activating the row does. A row that names its content but not its action leaves a
keyboard user guessing whether Enter opens it, dismisses it, or replies.

[docs/accessibility-listening-session.md](docs/accessibility-listening-session.md) is rewritten for this
build, with a fifth pass covering the six surfaces added since it was last revised.

2181 tests green.

## v4.99.96

> **What you will notice:** "All caught up" now says when a signed-out account is not included, and the
> account drill-down no longer offers to "Open WhatsApp" for an Instagram account.

**The all-clear, and the account drill-down (mockup §14 and §10) (Increment 130).**

Last of the systematic pass.

- **"All caught up" is the most consequential sentence in the product** — it is the one you act on by
  closing the app and going home. An empty queue over a set that includes an account nothing is reading
  is the most expensive false calm available, and it read exactly like a genuine all-clear. It now adds
  *"1 signed-out account is not included — nothing has been read from it."* Appended, not substituted:
  the claim about the accounts that **are** being read is still true and still worth stating. A true
  all-clear with nothing signed out stays short and unhedged — an owner who cannot trust the good news
  stops reading the line at all.
- **The drill-down's button said "Open WhatsApp" for every account.** Correct while WhatsApp was the only
  channel with a drill-down; a lie the moment Instagram earned one. It now names the account's own channel.
- **The drill-down states its limits above the figures, not below them.** A caveat under a list is read
  after the reader has already drawn a conclusion from it. A signed-out account's dialog now says plainly
  that the figures below are not measurements.

**§08 personal overview needed no change** — it already consumes connection status, and it is deliberately
not an oversight surface.

2173 tests green.

## v4.99.95

> **What you will notice:** the notification hub says when quiet hours are holding your alerts, and
> Ctrl+K shows which accounts are signed out and which have people waiting.

**Notification hub and command palette (mockup §07 and §12) (Increment 129).**

Two surfaces where an account's state was invisible.

- **An empty hub meant two different things** — *nothing happened* and *we are not telling you* — and
  rendered the same either way. Quiet hours lived only in Settings, so an owner who turned it on weeks ago
  and then had a silent evening had no way, from the hub, to tell a calm night from a suppressed one. It
  now says *"Quiet hours until 8am — alerts are held, not lost"*, and names accounts that are signed out
  and therefore cannot raise an alert at all: their silence is not evidence of anything.
- **The palette listed every account identically** — channel and workspace, nothing about whether the app
  can see it. Ctrl+K is a jump list read at speed, and a row that looks like its neighbours reads as being
  in the same state as its neighbours. Rows now carry a waiting count, and a signed-out account says so.

Signed-out **replaces** the waiting count rather than joining it: there is no honest waiting figure for an
account nothing has read, and a number beside "signed out" would answer *does this need me?* with
something meaningless.

Both lines stay silent when there is nothing to disclose. A notice that appears every day stops being
read, and then the one that matters is invisible too.

The design-scale guard caught a 6px margin in the new hub line and sent it back to the 4px grid.

2168 tests green.

## v4.99.94

> **What you will notice:** open any account and a line under the client tells you whether the app is
> actually reading it, what it last read, and when.

**The read strip (mockup §09) (Increment 128).**

*"Is this account being read?"* had no answer anywhere in the app. You could sit and watch a client for a
minute with no way to tell whether the app was reading it, had stopped, or had never started — and every
failure this stream has fixed (a signed-out account, a broken selector, a scan that never ran) is
invisible from inside the client it affects.

Five states, reported worst-first because each earlier one makes the later ones meaningless:

- **Not signed in** — nothing is being read; sign in here.
- **Last read failed** — the figures are out of date.
- **Never read** — nothing yet; picked up automatically once the page has loaded.
- **Reading** — *"42 conversations, 5 waiting, last read 3 min ago."*
- **Nothing reads this channel yet** — for a channel with no scraper, stated without implying a fault.

Google Business gets **no strip at all**: a reviews tab is not failing to be read, and "not measured"
under it would read as a fault where there is none.

On Instagram the line adds **"Message text is never copied out of this client."** That sentence sits
inside a window showing a customer's messages, which is exactly where an owner wonders what the app is
taking — so it answers beside the evidence rather than in a settings page nobody opens.

It sits *under* the client, never over it, so it cannot cover a customer's message. It does not
live-update: a sentence that rewrites itself while being read is worse than one a cycle old, and every
state it reports changes on the order of minutes.

2156 tests green.

## v4.99.93

> **What you will notice:** Analytics now says when a signed-out account is missing from its charts, and
> the leaderboard names the accounts it could not rank instead of leaving them out silently.

**Analytics honesty (mockup §04) (Increment 127).**

First of the systematic pass through the remaining design sections.

- **The scope line knew about unmeasurable channels and not about signed-out accounts.** A WhatsApp
  account sitting on its QR screen is in the measurable channel set, so it counted as covered while
  supplying no messages — *"Covers all 8 accounts"* printed over a chart built from seven. It now reads
  *"Covers 7 of 8 accounts — 1 signed out."* An account that is both unmeasurable and signed out is
  counted once, under the channel reason, because signing in would not make it measurable.
- **The leaderboard names what it could not rank**, in three distinct groups, because they need different
  responses: *signed out* (sign in), *on a channel with no reply times* (nothing to do — Instagram will
  never rank here), and *without enough measured replies yet* (wait). Collapsing them into "3 accounts not
  ranked" would be true and useless.

An unranked account was previously invisible, and invisible reads as absent rather than unmeasured — a
branch missing from a leaderboard looks like a branch that does not exist.

Both fixes land in one place each, so the screen and the exported report cannot drift apart.

2142 tests green.

## v4.99.92

> **What you will notice:** your Instagram accounts now have cards in the account list, like your WhatsApp
> ones. Their waiting customers were already in the needs-a-reply queue — the accounts themselves were
> missing from the list above it.

**Instagram accounts appear in the account list (Increment 126).**

Found by installing v4.99.91 and checking the store on disk against what was on screen. The Instagram data
was there — `15 chats / 15 awaiting` and `15 chats / 4 awaiting` — and reaching the queue, but no card.

The account cards are built from the thread registry, which only the WhatsApp ingress pipeline writes.
Instagram reads its own store and writes only the chat snapshot, so it produced no group, no entity and
therefore no card. **An account contributing to the queue while missing from the list above it is worse
than either failure alone**, because the two figures cannot be reconciled by eye and there is no way to
tell which one is wrong.

The rollup now emits an entity for any account with chat-snapshot data and no threads. Under location
grouping it joins the existing location rather than creating a second row with the same name.

Three things it deliberately does not do:

- **No synthetic threads.** Seeding the registry would invent message history that was never read, in a
  store other surfaces treat as real.
- **No card for an account with no snapshot either.** Nothing has been read, and a zeroed card would say
  nobody is waiting on a channel the app cannot see.
- **No sparkline of zeroes.** Seven zeroes read as seven quiet days; an empty trend renders nothing, which
  is what "no history was read" should look like.

A location that mixes a channel with reply times and one without stops claiming its response timing is
measured across everything it now contains.

2136 tests green.

## v4.99.91

> **What you will notice:** a new card on the dashboard showing comments, likes and follow requests
> waiting on Instagram. Comments are the ones that matter — an unanswered comment sits in public.

**Instagram's second surface: public activity (Phase 5 — A13b) (Increment 125).**

The Instagram badge is not one number. `activity_badge_counts` breaks it into **comments**, **likes** and
**relationships**, and nothing in the product has ever surfaced any of them. Measured live on the owner's
two accounts: 4 / 5 / 1 and 5 / 9 / 8.

Comments are the find. An unanswered comment under a post is a customer waiting **in public**, where every
other customer can see it go unanswered — arguably worse than a missed DM, and it costs one field read on
a page already loaded.

- **A separate card, not a stat on the account card.** These are a different kind of fact: an aggregate
  that clears when you open Instagram's notifications, whether or not you replied. Folding it into the
  needs-a-reply queue would let a number that resets on a glance contaminate one that must not.
- **The wording is the feature.** It reads "new comments", never "comments need a reply" — the count is
  *unseen activity*, so it under-reports after a glance and is not a to-do list. The card also says
  Instagram does not tell the app who commented or on which post, so nobody goes looking for a drill-down
  that cannot exist.
- **Only comments get a colour.** A like needs nothing from anyone; showing three warning-coloured figures
  would make the one that matters invisible.
- **Nothing read means no card, not a card of zeroes.** Zero means "we looked and there is no new
  activity"; an unread account means nothing is known. The card also stays hidden when every count is
  zero, because a permanent 0 · 0 · 0 is furniture.
- **Stored in memory only.** The value is meaningless the moment you look at Instagram, so a figure
  restored from disk on next launch would be a claim about a state that has already gone.

2127 tests green.

## v4.99.90

> **What you will notice:** your busiest Instagram account is back. v4.99.89 was hiding it.

**A correction to the release before this one (Increment 124).**

v4.99.89 added a guard that cross-checks Instagram's per-thread unread read against the client's own tab
badge. The guard was justified by an observation that was **wrong**, and shipped with a bug that made it
worse than the thing it was written to prevent.

- **The observation was a misread.** An account reporting 15 of 15 threads unread was taken to be
  mid-sync, because a probe of "the other account" showed 2. Both probes had hit the same account. The 15
  were real.
- **The bug: the badge form.** Instagram writes **`(9+)`** once the count passes nine. The digits-only
  pattern could not parse that, read the badge as **zero**, and discarded every thread on
  `depilex_f11_islamabad` — the busiest account in the workspace, and precisely the one the guard's own
  documentation warned must never be dropped. On the installed build it logged
  *"Discarded an Instagram read: 15 thread(s) … against the client's own badge of 0."*

A capped badge is a lower bound, so it can never contradict a per-thread count and now never rejects one.

**The guard is kept, with its justification rewritten.** No live desync has been demonstrated, so it earns
its place as a cheap consistency check rather than as a fix for a known defect: it fires only when the
client's own *uncapped* aggregate directly contradicts the per-thread read — a real contradiction worth
refusing to publish.

Found the same way the last two were: by installing the build, watching the log, and checking a claim
instead of assuming it. The check that caught it was reading the account's own title, which is the same
independent-readback idea the guard itself is built on.

2119 tests green.

## v4.99.89

> **What you will notice:** the greeting no longer says every account is connected when one is signed out,
> and Instagram no longer briefly reports everyone as waiting just after the app starts.

**Two defects found by installing v4.99.88 and looking at it (Increment 123).**

> ⚠️ **The second item below is retracted — see v4.99.90.** The Instagram "unsynced window" it
> describes did not exist: the 15-of-15 read was correct, and the probe that appeared to contradict it had
> hit the same account twice. The guard it introduced also shipped a bug that hid a busy account.

Both were invisible to a green suite, and both were in code the previous two increments had claimed to fix.

- **"8 professional accounts connected."** — on a machine where one of the eight was sitting on a WhatsApp
  QR screen. The first sentence on the first screen, asserting the one thing the app had just established
  was false. v4.99.85 said it had stopped the header claiming this; it had qualified the hero's all-clear
  and left the greeting alone. It now reads "7 accounts reading · 1 signed out."
- **Instagram briefly reported every thread as waiting.** Sixty-five seconds after launch, the Relay
  resolver returned unread for **all 15** fetched threads on an account whose own tab title read
  `(2) Instagram`; a later pass on the same account read 2. Read state had not synced, and nothing in the
  record said so — the may-be-invalid flag was false and no resolver error was set, so the store looked
  settled while reporting the opposite of the truth. A scan landing in that window would have put thirteen
  people in the needs-a-reply queue who were not waiting, and fired a threshold toast about them.

The fix is a cross-check against the client's own badge, which is an independent readback of the same
fact. A read whose unread count **exceeds** the badge is discarded and the previous snapshot left in
place — stale by one cycle beats thirteen invented waiting customers. Exceeds, not differs: the badge
counts every unread thread while the reader sees the top 15 of Primary, so a busy account legitimately
reports 15 against a badge of 20, and requiring equality would discard exactly the accounts that need
watching most.

Discarding is deliberately **not** recorded as a read failure. Nothing is broken, and telling the owner to
click Re-sync would only race the same window again.

**What was verified working on the installed build**, against the owner's live accounts: the sign-in gate
correctly reports a real signed-out WhatsApp account as "Signed out — tap to reconnect", and the Instagram
adapter reads 15 conversations per account with an unread count matching the client's badge exactly (2 and
2), agreeing with an independent read of the same store.

2116 tests green.

## v4.99.88

> **What you will notice:** your Instagram DMs now appear in the needs-a-reply queue — who is waiting and
> for how long, on the dashboard, alongside WhatsApp. What they said still lives in Instagram.

**Instagram is a measured channel (Phase 5 — A13) (Increment 122).**

Instagram carries the same LightSpeed store as Messenger, and on the feed it is empty — which is why this
channel was written off as countable-only. That conclusion did not follow. Instagram prefetches the DM
mailbox into its **Relay** store to draw its own Messages badge, so the thread list is already in memory
before the app looks. Reading what the client already fetched tells the customer nothing.

- **Who is waiting, and for how long** — name, `@handle`, exact timestamp and unread state, for the top 15
  Primary conversations, with no navigation and no thread opened.
- **`marked_as_unread` is not the unread state.** It is the manual "Mark as unread" flag, and it read
  `false` on all 15 threads of an account whose own badge said 6. A reader trusting it would report every
  account permanently caught up. The real signal is a Relay resolver, and it matched both accounts' badges
  exactly (1/1 and 6/6).
- **No message text, said plainly.** The feed's prefetch carries thread metadata only. The card and the
  queue's branch header now say "No message text" rather than rendering a blank preview, which reads as a
  read that failed.
- **The thread-open prohibition stays.** A first draft of the capabilities relaxed it, reasoning that the
  list needs no thread opened — true of the list, false of everything else. Reading a message body still
  fires a read receipt at a real customer. The classification was what was wrong, not the safety flag.
- **A fifth coverage level.** "Counts only" would have rendered Instagram as a bare number and hidden a
  list the app actually has. `NoMessageText` is the narrower, truer statement, and "counts only" now means
  what its name says.

Known limits, all on screen rather than papered over: **Primary folder, top 15** (General and Requests are
never fetched, and the app can see that more exist without being able to read them), and **unread is a
lower bound on awaiting** — a chat you opened and did not answer reads as handled.

2105 tests green.

## v4.99.87

> **What you will notice:** nothing, on purpose. This release changes where the app's colours come from,
> not what they look like.

**Design-system consolidation (Increment 121).**

Changing how the app looks was taking a search rather than an edit, and the previous increment proved it:
a new chip reached for a Windows system brush and only a test caught it.

- **The Windows system fill palette is banned, not rationed.** It went 69 → 10 references at v4.99.36 and
  stuck there for three releases for a stated reason: there was no audited token to move an *attention*
  or *neutral* background onto. Adding `UmStatusInfoWash` and `UmStatusNeutralWash` removed that reason,
  the last ten references moved, and the ceiling changed from "10 or fewer" to **zero**.
- **The washes are contrast-measured for the first time.** They shipped for three releases with no test,
  on the reasoning that a background is measured by whatever is drawn on it — true, and nothing was
  measuring that either. Each status colour is now checked against its own wash, in both themes, at the
  4.5:1 bar. That is the pairing a chip actually renders.
- **A brush key that does not exist now fails the build.** Keys are raw strings at every call site, and a
  typo does not throw — the lookup misses and the element silently keeps the wrong theme's colour, visible
  only to someone running the theme the author was not in. Same class of failure as the private lookups
  that kept reintroducing white-in-dark surfaces through v4.99.61–63.
- **A brush defined in one theme only fails the build**, for the same reason.
- **The private-lookup regression is now guarded.** `Application.Current.Resources` resolves the
  app-default theme rather than the element's, and this app themes the window root — so it reads Light
  even in dark mode. `ThemeBrushResolver` is the one way in, and a test says so.
- **[docs/design/design-system.md](docs/design/design-system.md)** — one page answering "if I want to
  change how the app looks, what do I edit?", with the component inventory and the guards.

Two corrections recorded there. `KpiStatCard` is **not** an orphan — `AnalyticsPage` instantiates three
of them. `MessageVolumeLineChart` is: declared, instantiated nowhere, superseded by `AreaLineChartView`.
Left in place rather than deleted, because removing a control is its own decision.

The numeric scale needed no work — `DesignScaleTests` already parses `Tokens.xaml` and asserts `UmScale`
matches it, so that half was never at risk.

2096 tests green.

## v4.99.86

> **What you will notice:** an account that cannot show you everything now says so on the account itself,
> not only in a notice further down the page.

**The visual pass on the shell (Increment 120).**

The coverage classification shipped in v4.99.81 and only ever appeared as one sentence under the queue.
An owner reading a card had no way to tell "6 waiting, and that is all of them" from "6 waiting, of an
unknown total" — the two look identical, and only one is safe to act on.

- **A coverage chip on the account card**, beside the name: *Counts only*, *Not measured*, *Reviews only*.
  It appears only where something is genuinely missing — a badge on every card is decoration, and the eye
  stops reading one that is always there.
- **Never on a location card.** A location rolling up WhatsApp, Instagram and Google has no single
  coverage level, and stamping one on it would describe some of its accounts and misdescribe the rest.
  Location-level gaps stay with the notice, which can say "and 2 others" honestly.
- **The queue's branch header carries the same words**, so a branch whose rows are incomplete says so
  where its rows are.
- **The vocabulary lives in one place** (`ChannelCoverage`), because the card, the branch header and the
  leaderboard all need it. Three surfaces inventing three phrasings is how "not shown", "unavailable" and
  "no data" came to mean one thing in different places, each reading as a different problem.
- **A sign-in line in Settings → Data and privacy.** The two health lines there answer "can the reader
  still find things on the page"; neither can answer "is anyone signed into that page". A signed-out
  account reports *perfect* selector health, because nothing is failing — it simply is not being read.

The status-palette ratchet caught the first version of the chip reaching for a Windows system fill brush
and sent it to the app's own audited tokens instead. It then caught the *comment* explaining that, since
it counts raw text occurrences — recorded in the code so the next person does not rediscover it.

2086 tests green.

## v4.99.85

> **What you will notice:** an account you are not signed into no longer shows figures. It used to show
> zeroes, which looked exactly like a quiet account.

**The sign-in gate (Phase 4 — A12) (Increment 119).**

Sign-in state was already tracked and almost nothing consulted it. The background alert monitor skipped
accounts that were not connected; `OversightSnapshotReader` — the actual scan, and the path manual
Re-sync takes — did not check at all. So a signed-out account was scraped, found nothing, and reported
as caught up. That is the same false calm `AccountReadHealth` exists to prevent, arriving through a door
it does not watch: the read *succeeded*, so nothing warned.

- **Sign-in detection was inverted.** `evaluateConnection` tested "signed in?" before "signed out?", and
  WhatsApp's profile counted being on `web.whatsapp.com` as proof of a session — so an account parked on
  the QR screen reported **"Connected · Signed in"**, and the QR check below it never ran. Logged-out is
  now evaluated first, because the two states are not symmetric: sign-in markup is specific (a QR canvas,
  a password field) while signed-in markup is generic, and a login page carries plenty of it.
- **No platform treats its own host as proof of a session.** A URL says which client is loaded, never
  whether anyone is signed into it. The one exception points the safe way: Google redirects an
  unauthenticated session to `accounts.google.com`, so landing there is a positive logged-*out* signal.
- **Real profiles for Instagram, Messenger and Google Business.** All three previously fell through to
  `generic`, whose logged-in test is `main, nav, header` — markup most login pages also carry. WhatsApp
  Business now shares WhatsApp's anchors outright rather than falling through.
- **`SignInGate`** is the single answer to "may this account be scraped?" and "may its figures be shown?".
  Both questions live on one type so they cannot silently diverge — gating the scan but not the display
  would leave the last figures read before the session expired on screen, ageing silently, which is worse
  than showing nothing because a stale figure still reads as a measurement.
- **The card shows no figures at all** for a signed-out account — not zeroes, not stale numbers — with a
  sentence saying why and a button that opens the client. `OversightEntityHealth.IsSignedOut` is kept
  separate from `IsStale` (which not-connected already sets) because the two demand opposite treatments:
  stale means "these numbers are old", signed out means "there are no numbers".
- **The all-clear is qualified.** "No customers are waiting" now adds "1 signed-out account is not
  included" when applicable. It is the sentence the owner acts on by closing the app.

Two existing tests pinned the defect rather than the behaviour — one required `web.whatsapp.com` to
appear in the script, the other asserted the Google profile was *absent*. Both are inverted, with the
reasoning kept so neither is restored by someone reading the old test as intent. 2077 tests green.

## v4.99.82

> **What you will notice:** the "1 Messenger account not shown here" line added in the last release now
> actually appears. It did not before.

**Six fixes found by checking the last eight releases against the running app (Increment 116).**

The first one is the reason the rest were looked for.

- **The channel-coverage notice never rendered.** It was computed from a list of accounts the caller had
  already filtered down to the ones the queue *can* show — so every channel it exists to name had been
  removed before it ran. It was fully unit-tested, green, published and installed, and drew nothing.
  Caught by opening the app and looking. A source guard now fails the build if that wiring returns.
- **A diagnostic read could freeze an account's syncing, permanently.** The new scraper-health check ran
  while still holding that account's refresh lock, and script execution has no time limit — so a page
  that stopped responding would have stopped that account syncing for as long as the app stayed open.
  The lock is now released first, and the check gives up after ten seconds.
- **Clicking a waiting customer could report failure on a conversation that opened fine.** The new
  arrival check looked for a narrower message box than the one the app has always looked for. Restored.
- **…and could have reported success when nothing opened**, because one of the things it accepted as a
  message box also matches the sidebar search field. Now every candidate is anchored inside an open
  conversation.
- **Opening archived conversations could flip the panel open and shut.** It clicked before checking, so a
  slow first open was undone by the retry. It now looks before it clicks.
- **One account still loading hid the status of all the others.** With several accounts there is nearly
  always one waking up, so a genuine warning on another could have stayed hidden indefinitely.

2053 tests green.

## v4.99.81

> **What you will notice:** if you have a Messenger or Instagram account connected, the "needs a reply"
> list now tells you it cannot show waiting customers from those channels. Before, they were simply
> missing and nothing said so.

**Per-channel honesty in the needs-a-reply queue (Phase 4, A8 · Increment 115).**

The queue already gathers waiting customers across every account — that part was built long ago. What it
never did was admit what it leaves out. It is built from the WhatsApp reader, so an owner with a Messenger
account connected has been reading a cross-account list of who is waiting that silently omits an entire
channel their customers message them on.

It now says so, in one line, and only when there is something to say:

> *1 Messenger account not shown here — nothing reads that channel yet.*

**Google Business is deliberately not mentioned.** It has no conversations to miss — Google shut its
message channel down in 2024 — so listing it as a gap would be true-sounding and wrong, and would train
you to ignore the line on the days it matters.

Three situations that used to look identical are now distinguished: a channel shown in full, a channel
that could be counted but not listed, and a channel nothing reads yet. The middle one has been documented
in the code since it was written and never had anywhere to appear; it does now, waiting for the first
channel that reaches it.

2048 tests green.

## v4.99.80

> **What you will notice:** when you click a waiting customer from the dashboard and the app says it took
> you there, it now checks that it actually did. Before, it reported success as soon as it had clicked —
> whether or not the conversation opened.

**Navigation that proves it arrived (Phase 3, A7 · Increment 114).**

Every navigation the app performs is now declared in one place, with three things stated rather than
assumed: what proves it got there, whether it changes anything the customer can see, and how long it is
allowed to keep trying.

- **The check now decides.** Opening a conversation was already being verified — but *after* the answer
  had been given, purely to write a log line. The click path reports success whether or not the chat
  opened: it finds a matching row, clicks it, and says yes. If WhatsApp ever changes how its rows respond,
  that click does nothing and still reports success, and you get scrolled to a conversation that is not
  on screen. The message box, which exists only while a chat is open, now has to be there before the app
  will claim it worked.
- **Opening a conversation is treated as something you asked for**, never something a background check
  does on its own — because opening one marks it read, and on some channels tells the customer you looked.
- **Archived conversations** are now a first-class named view with the same verification.

**The archived check was measured, not assumed, and the obvious answers were both wrong.** The chat count
does not change when the panel opens (the main list stays underneath it), and the Back button that
appears is generic. Neither would have worked. The panel has its own marker, and that is what is used.

2036 tests green.

## v4.99.79

> **What you will notice:** nothing changes on screen. Google Business now works the same way WhatsApp
> does — if Google changes how it shows your review count, the fix can reach you as a small update rather
> than a new version of the app.

**Google Business on the selector manifest (Phase 2, A6 · Increment 113).**

The second channel, and the one that could have shown the design was WhatsApp-shaped. It had two things
WhatsApp did not:

- **Google's pages carry none of the app's own code**, so the helper WhatsApp uses to find things does not
  exist there. The settings reach a Google page ahead of its scripts instead, read by a two-line helper —
  the same "settings first, built-in second" arrangement without needing a shared runtime.
- **Google's fragile knowledge is not element locations at all**, it is the *text patterns* that pull a
  lifetime review count off the page. Those are what actually change: the same profile that showed
  `4.6 (991)` last week now shows `994 Google reviews`. Both layouts are carried, ordered, and are now
  fixable as data.

**One planned change was deliberately dropped.** The plan said to move the star-rating colours into the
settings file. Reading the shipped code showed it already compares each star to the *first* star's own
colour rather than to a fixed gold — so it survives a Google restyle on its own. Moving those colours into
a file would have swapped something that cannot go stale for two fixed values that can. A test records why
not, so nobody re-adds it.

Verified against all three live profiles: 4.6/994, 4.7/434, 4.6/249, parsed entirely from the settings
file.

2022 tests green.

## v4.99.78

> **What you will notice:** nothing today, and that is the point. If WhatsApp changes its website, the fix
> can now reach you as a small update the app picks up on its own — without you installing a new version
> and without waiting for one to be built.

**A selector fix ships without a new binary (Phase 2, A5 · Increment 112).**

The app already checks GitHub for new releases. It now also looks for a small `selectors-<platform>.json`
file on that same release, and installs it if it passes every check. It is found during the check that was
already happening, so it costs no extra request, and it is applied **before** the version comparison —
otherwise a selector fix could only arrive alongside a new version, which would defeat the whole purpose.

Because this lets a file from outside the build change what the scrapers read, the guards are the
substance of the release:

- **A host allowlist, not just HTTPS.** The installer download only checks that a URL uses HTTPS. That is
  looser than it should be, and this new path deliberately does not copy it — a test asserts the
  difference so it cannot quietly be levelled down.
- **Validated before it touches the disk**, by the same parser the app uses at startup, plus size and
  shape limits and an outright refusal of anything containing markup or a `javascript:` scheme. A
  half-finished download or a file meant for another channel never gets written.
- **A hard read limit enforced on the download itself**, not just on what the server claims the size is.
- **Nothing is sent.** One plain request, no data attached — no account names, no counts, nothing derived
  from your conversations. Documented in `docs/egress-inventory.md`.
- **No new trust.** The same release already provides the installer, so anyone able to publish a bad
  settings file there could publish a bad program instead, which is worse. And it only runs if you have
  automatic updates on.

Even in the worst case, a bad file cannot stop the app reading: it falls back to the settings built into
the program, and then to the ones written into the code itself.

2009 tests green.

## v4.99.77

> **What you will notice:** a new line in **Settings → Data**, under the WhatsApp reader, telling you
> whether the app can still find what it needs on WhatsApp's page. Most of the time it will say everything
> was found on the first try. If WhatsApp changes its site, this is where you will see it — before the
> numbers go wrong, not after.

**The scraper now says when it breaks (Phase 2, A4 · Increment 111).**

The failure this is designed against: WhatsApp ships a markup change, every customer breaks the same day,
and the vendor finds out from support tickets. Each scan now reports which page elements it found and how
far down its fallback list it had to go, and that escalates through three states —
**working** → **degraded** → **broken**.

Three findings shaped it, and each would otherwise have made the warning cry wolf:

- **Readiness cannot be used to suppress a miss.** The readiness elements *are* the chat list, so a break
  in those makes the page report "not ready" as well. Gating on it would mean the single most important
  failure could never be reported. The only honest discriminator is time, so an element must go unfound
  for **10 consecutive checks** — roughly 4 to 15 minutes, well past the cold-start window where a healthy
  account genuinely shows an empty chat list.
- **Two whole classes of element legitimately never match.** Anything inside a conversation (nothing is
  open, and the app must not open one to check) and deliberately dormant fallbacks. 28 of 50 are now
  marked optional and never escalate; the 22 that remain are exactly those whose absence means the chat
  list cannot be read.
- **Degraded is not failed.** The line says "Still reading correctly" — a fallback is a warning about the
  future, not a claim that today's numbers are wrong.

Nothing leaves the machine: this goes to your screen and `app.log`, never to us.

**Also fixed:** the chat-list watcher could give up permanently if it started during the window where
WhatsApp shows a loaded page with no chats yet — after which unread badges stopped updating for the rest
of the session. It now waits for the list to appear.

1970 tests green.

## v4.99.76

> **What you will notice:** still nothing directly — but the app's entire knowledge of *where things are
> on WhatsApp's page* now lives in a data file instead of being scattered through its program code. When
> WhatsApp next changes its website, that becomes a small fix rather than a new release for everyone.

**WhatsApp migrated onto the selector manifest (Phase 2, A3 · Increment 110).**

57 selector call sites across `whatsapp-adapter.js`, `adapter-core.js`, `ConversationFocusHelper.cs` and
`OversightSnapshotReader.cs` now resolve through the manifest. 50 named anchors.

- **Behaviour-identical by construction.** Where a call site used a comma-joined selector, that exact
  string is the manifest's *first* candidate. A comma-joined `querySelector` returns the first match in
  **document** order, which is not the same node as first-candidate-in-list order — so keeping it verbatim
  is what stops the migration quietly changing which element a preview is read from.
- **Union semantics preserved where they matter.** The unread-badge count sums across three different
  badge markups. First-match there would not fail visibly; it would silently undercount unread chats,
  which is the metric the product exists to report. The manifest marks that anchor `match: "union"`.
- **One selector deliberately dropped:** `div._ak8k span`, the sixth and last fallback in the row-subtitle
  list, anchored on a hashed build-artifact class from a WhatsApp build that no longer exists. It was
  unreachable behind five stable candidates. Pulling it out of a concatenated string is exactly what the
  manifest is for.

**A syntax check on every injected script**, after a real escape: the migration left an unbalanced brace
in `whatsapp-adapter.js`, so the whole 76 KB file threw on load and every WhatsApp global vanished — with
the full suite green, published and installed. It went green because every other JS test here asserts on
the script's *text*, which a broken file passes just as happily as a working one. `node --check` now runs
over all five scripts as part of the suite, and the guard was verified by deliberately breaking a file.

**Verified live** in the published binary against three real accounts: 64 conversations, 100% title,
preview, key and timestamp coverage, every anchor matching its **first** candidate, and no call site
falling back to its built-in selector.

1946 tests green.

## v4.99.75

> **What you will notice:** nothing yet. This is groundwork for something you will notice a lot the first
> time WhatsApp changes its website: today that silently breaks the reading of your chats until a new
> version of the app is installed. This release moves the app's knowledge of *where things are on the page*
> out of the program and into a data file that can be updated on its own.

**Selector manifest — schema and loader (Phase 2, A2 · Increment 109).**

The scrapers' knowledge of a client's page structure moves out of hardcoded JavaScript and into a
versioned manifest at `Assets/Config/selectors/<platform>.json`. WhatsApp's is the first, built from the
live measurements in `docs/scraper-inventory/whatsapp.md`.

- **Ordered fallbacks, and the runtime records which one hit.** Each anchor is a list of selectors tried
  best-first. Index 0 is healthy; a rising index is the earliest possible warning that a client redesign
  is coming, and it arrives before anything breaks. The comma-joined selector lists the scrapers used
  before match, but can never say *which* member matched — that signal is the point of the change.
- **The load degrades, but never dies.** Order is: an updatable override in user data, then the
  compiled-in default embedded in the binary, then the selector hardcoded at the JS call site. An override
  that is malformed, aimed at another platform, written for a schema this build does not know, or that
  contains an anchor with no candidates is **ignored with a logged warning** — never thrown. A file that
  arrives from outside the build must not be able to stop the scraper.
- **The default is an embedded resource, not a file on disk**, so it survives a partial install, a locked
  file and a corrupted copy.
- **Positive readiness.** The manifest declares which anchors must all resolve before a count is
  trustworthy. WhatsApp Web serves a fully-loaded document with an *empty* chat list during a cold sync —
  measured at 64 rows, then 0, then 66, with `readyState: "complete"` throughout — so "zero chats" and
  "not ready yet" are otherwise indistinguishable.
- **The delivered-vs-read tick is pinned as a colour, not a name.** Both states are titled
  `wds-ic-read`; only the computed fill differs. A test fails the build if that anchor is ever
  "simplified" into reading the icon name — the same defect that once labelled five unanswered one-star
  Google reviews "Positive".

One call site is migrated as proof the path works end to end; the rest of the WhatsApp scraper follows in
the next increment. 19 new tests, 1936 green.

## v4.99.74

> **What you will notice:** the **Add account** picker now offers **every channel** — Telegram, Instagram
> and Meta Business Suite have been added to WhatsApp, WhatsApp Business, Google Business, Messenger,
> Discord and Custom URL.
>
> Three channels were being withheld because they have no scraper yet, so they produce no oversight
> metrics. That made sense when this was one owner's personal tool and that owner did not use them. It is
> the wrong call for software other businesses run: an embed-only tab is still a real feature — one window
> instead of five — and hiding a channel decides on your behalf that something you use is not worth showing
> you.
>
> Nothing about this makes the picker less honest. Every entry has always stated what it does, and the
> unmeasured ones say **"No oversight metrics"** in the line under the platform name. That is the control,
> and it is enforced by tests in both directions.

### Changed

- The Add-account and Edit-account pickers list all nine registered platforms instead of six.

### Internal

- `HiddenFromPicker` and its filter are deleted rather than emptied. `GetSelectablePlatforms` also drops
  the `AppSettings` parameter it never read — its own note said to remove it the next time the method
  changed, and this was that time.
- The picker test now derives its expectation from `PlatformDefinition.All`, so a newly registered platform
  is offered without anyone remembering the test exists, and names all nine explicitly so "every platform"
  cannot quietly become true by the registry shrinking.
- New `EverySelectablePlatformCanBeOpened`: an offered platform must carry a start URL, or the account
  would open blank. Custom URL is the deliberate exception.
- Suite 1916 -> 1917.

## v4.99.73

> **What you will notice:** Analytics and the business report now say **which accounts their figures are
> actually about**.
>
> Every number on the Analytics page comes from WhatsApp. If you have Google Business accounts connected —
> and you have three — the page drew its charts from five of your eight accounts while the donut underneath
> said "share of message volume across your accounts". Nothing on screen said otherwise. The page now
> carries one line under the title: *"Covers 5 of 8 accounts — 3 Google Business not measured here."* It is
> worked out from the accounts in front of it, so it stays true as that changes.
>
> The same sentence now goes into the business report, under the heading, so a report you save or send
> still says what it covers once it is away from the screen that explained it. The per-account table gained
> a **Channel** column — a dash in the reply-time column now reads as *this channel is not measured*
> rather than as something broken.

### Fixed

- Analytics claimed a scope it did not have. The figures cover WhatsApp accounts only; the page now says so.
- The business report and its Markdown export carried no scope statement at all.
- The report's per-account table gave no way to tell a not-measurable account from a broken one.

### Internal

- One `ChannelScope` helper feeds both the screen and the export, so the two cannot drift apart — the
  failure mode behind two different figures both labelled "SLA met" on one page.
- `PlatformDescriptionTests` enforced only one direction: it failed when an unmeasured channel forgot to
  say so, but nothing failed when a measured channel kept claiming it produced no metrics. Both directions
  are now pinned.
- Suite 1905 -> 1916.


## v4.99.72

> **This release closes a full audit — 13 increments since v4.99.59.** The headline for anyone updating:
> **dark theme is fixed**, reports and analytics can now be **filtered by branch**, and every figure the
> dashboard shows has been **checked against the underlying data for the first time**.
>
> **What you will notice**
>
> - **Dark theme works properly.** Panels are distinguishable again — the elevation between a card and the
>   background was below the threshold at which a layer reads as raised at all. The AI insight on every
>   account card was white text on a white bar. The whole Reviews page rendered as blank white tiles. Every
>   dialog opened in light theme over the dark app.
> - **A hidden button is visible.** Eight icons shipped with an empty glyph — present, clickable, invisible.
>   One of them was the per-account details button, so the drill-down behind it could not be found by
>   looking. Another was the mark-done control on every waiting conversation.
> - **Following a link no longer strands an account.** A help link, or a `google.com` link a customer sent,
>   replaced the scraped WhatsApp session with no way back — and oversight for that account stopped until
>   you found right-click → Refresh WebView.
> - **Filter reports and analytics by branch.** The selected branch scopes every figure, chart and insight,
>   and is written into the `.md` and `.csv` exports so a saved report always says which branch it covers.
> - **Numbers say what they mean.** The report no longer calls reply speed "healthy" using only the
>   conversations that got answered while others wait. A day with no data no longer looks like a day with a
>   zero. The SLA tile now shows how many replies it was computed from.
>
> **What was checked and found correct:** reply-time medians and SLA percentages, sample counts, the
> live/backlog split, and the awaiting count of 298 raw down to 108 shown — that reduction is the
> closed-conversation filter excluding system messages, protocol noise and answered calls, exactly as
> designed. Full record in `docs/audit-2026-08/05-data-validation.md`.
>
> **Still open, and honest about it:** no screen reader has ever been run against this app; nothing inside
> the embedded WhatsApp view has been visually inspected; and display scaling, right-to-left text and
> high-contrast mode remain untested. These are listed in `docs/audit-2026-08/04-roadmap.md`.

---

**Switching branch on Analytics hung the app.** Introduced by v4.99.71 and reported immediately.
`BranchBox_SelectionChanged` called `Refresh()`, and `Refresh()` called `PopulateBranchBox()`, which clears
and rebuilds `BranchBox.Items` — so the app was rebuilding a `ComboBox` from inside its own
`SelectionChanged` handler. The `_suppressRangeChange` guard does not help: `Items.Clear()` re-enters
WinUI's selection machinery whatever the handler does with the event.

The account list cannot change while the page is on screen, so the box is now populated once on navigation,
exactly as `RangeBox` always was. `ReportsPage` already did this correctly — only Analytics had the cascade.

**Every displayed figure was recomputed from the live store and checked.** The first time any figure in this
product has been verified against its data; `remaining-work.md` §0.4 had conceded that none ever had. Full
record in `docs/audit-2026-08/05-data-validation.md`.

Everything checked was **correct**: reply-time medians and SLA percentages for both Today and the week,
sample counts, the live/backlog/total split, and both thresholds read back from `settings.json`.

Two things worth recording from it:

- **An apparent contradiction that was not one.** The dashboard read `SLA met 0%` while Analytics read
  `SLA Met 83%`. Both were right — the dashboard was scoped to **Today**, which held one reply that took 31
  minutes, and Analytics to the **week**, which held 30. Recomputed both ways; both matched exactly.
- **A near-miss.** The 7-day median first computed as 1.64 against a screen reading `1 min`, which looked
  like a rounding fault. It was not: `ResponseTimeTracker.Percentile` uses the **nearest-rank** method
  (1.45), and the check had used mean-of-middles. Both are valid medians. A figure that disagrees with a
  hand calculation is not yet a bug — the definition has to be checked first.

**The one real finding: the SLA tile did not disclose its denominator.** `SLA met 0%` computed from a single
reply looked pixel-for-pixel identical to 0% from two hundred, and the dashboard defaults its window to
Today. The response-time tile beside it already said `median · N replies`; the SLA tile said only what the
target was. It now reads `N replies · target 15 min`.

Also validated: the awaiting count of **298 raw → 108 shown** is correct and attributable. Overrides are
empty, so the whole reduction is the closed-conversation classifier — WhatsApp system messages, protocol
noise and answered calls — while the media types it must keep (`image`, `ptt`, `video`, `sticker`) are kept.

Tests 1905.


## v4.99.71

**Reports and Analytics can be filtered by branch.**

Most of the groundwork already existed and had never been wired up: `MessengerInstance.BranchKey` is a real
field editable via right-click → **Set location**, `BranchWorkspaceHelper.ResolveBranchKey` falls back to the
display name so every account resolves to a branch even unset, and
`BranchWorkspaceHelper.FilterByBranchKey` **existed with no caller anywhere in the app**. `GatherInputs`
already accepted an arbitrary subset, so no report-engine change was needed.

Three things that make it a filter rather than a decoration:

- **The scope reaches the exports.** The selected branch is folded into `ReportInputs.PeriodLabel`, which is
  what `BusinessReport` writes as `"# Business report — {PeriodLabel}"`. A single-branch report saved to a
  file that does not name the branch stops being a report and becomes a wrong document the moment it leaves
  the app. The report header now reads *"Aug 22 – Aug 29, 2026 · DHA-2"*.
- **Both `.md` and `.csv` exports respect it.** Both previously used `_services.Registry.Instances` directly
  — the CSV would have written the whole business to a file while the screen showed one branch. Every
  consumer on both pages now goes through a single `ScopedInstances()`.
- **`ActivityPatternsPanel` is scoped too.** It resolves its own accounts from the registry and has its own
  selector, so without a `BranchScope` it would have kept showing the whole business underneath a page
  filtered to one branch — two figures for the same thing in one viewport, the defect class the previous
  four increments existed to remove.

The control hides itself when there is only one branch: a filter whose only option is what is already on
screen is furniture, and it invites the reader to believe a scoping is happening that is not.

Analytics gets the same filter as Reports deliberately. Filtering one screen and not the other is how two
surfaces start disagreeing about one business.

**`FilterByBranchKey` had no coverage at all**, having had no callers. Six cases added. The one that matters
is *a key matching nothing returns nothing* — a filter that fell open on an unrecognised branch would put the
whole business on screen under one branch's name and export it that way.

Tests 1899 → 1905.


## v4.99.70

**The corner-radius scale was enforced in XAML only, and the code side had drifted to eleven values.**
`DesignScaleTests.EveryCornerRadiusComesFromTheScale` scanned `.xaml` and nothing else. Every XAML radius
conformed; in C#, `new CornerRadius(N)` was unchecked and had reached
`0, 2, 4, 5, 6, 8, 10, 12, 14, 15, 999`.

The test's own docstring says radii *"had reached six distinct values across the app — cards rendered at 8,
10, 12 and 14 — which is not a system, it is an accumulation"*. The cleanup behind that sentence, and the
test written to hold it, both covered XAML — so the code side kept accumulating and ended up **worse than
the number that triggered the original work**.

**This is the second defect from that exact gap in this one file.** `NoLiteralFontSizeInCode` exists because
of the first: *"`DesignScaleTests` read .xaml only, so every literal in `CommandCenterPanel.xaml.cs` and
friends was invisible to it"* — eleven text sizes against seven. The lesson was applied to font size and not
to radius.

The scan now covers `.cs`. Snapped: `4 → 6`, `5 → 6`, `10 → 12` (×3), `14 → 12`, `15 → 12`, and a
`WorkspaceSidebar` fallback of `4` corrected to `6` to match the token it falls back from.

**The scale grew by one tier, deliberately.** `TheScaleStaysSmallEnoughToBeAScale` asserted ≤3 and failed —
which is exactly what it is for. The fix was not to raise the number quietly: `UmCornerRadiusXsValue = 2` has
been in `Tokens.xaml` the whole time for chips and small markers, so the fourth tier already existed and the
list had never seen it. `0` (square) and `999` (pill) are allowed but **excluded from the tier count**, so
the number cannot creep while looking like a system.

**"1 replies."** `CommandCenterPanel.xaml.cs:2156` had no singular branch. Seen on the dashboard because
reply history restarted on 2026-08-28 and there was exactly one sample. Swept the other 32 count-plus-plural
strings: all either have a singular branch or are genuinely plural. One real instance.

Also lands the Phase B/C/D audit deliverables in `docs/audit-2026-08/`.

Tests 1899.


## v4.99.69

**Captions dimmed to 0.55 were below AA in light theme** — 3.84:1, measured by compositing the foreground
over the surface at the alpha the app actually renders. On dark the same dimming is 6.09:1 and fine.

The app had **no foreground token of any kind**. `Tokens.xaml` declared surfaces, status colours, opacities,
font sizes and icon sizes, and nothing for text — which is why 88 sites reached for `Opacity` to make text
quieter: there was nothing else to reach for. `UmTextTertiaryColor` / `UmTextTertiaryBrush` now exist per
theme, chosen to pass AA on the **worst** surface of each: light `#5B6773` is 5.20:1 on the sunken surface,
dark `#8A97A6` is 5.92:1 on the raised one.

Four caption sites moved to it — three in Settings, one in the notification feed's group header. The 0.55
uses that remain are `FontIcon` glyphs, which are non-text and clear 1.4.11's 3:1 bar at 3.84.

`StatusContrastTests.TertiaryTextIsReadableOnEverySurfaceOfItsOwnTheme` asserts the new token on all three
surfaces per theme — possible only now that the value is a token rather than an element property, since an
`Opacity` is applied at the element and no contrast test can see it. The raw-`Opacity` ratchet drops 88 → 84.

Tests 1897 → 1899.


## v4.99.68

**A third status palette, and the dead code holding it up — both deleted.** The palette existed in three
places. Two are kept in lockstep by `StatusContrastTests.TheCodePaletteMatchesTokensXamlExactly`.
`Services/UmSemanticColors.cs` was a third that nothing checked, and it was already incoherent — a mix of
light-theme values, dark-theme values, and values from neither:

| Const | Value | What that value actually is |
|---|---|---|
| `StatusSuccess` | `#22C55E` | the **dark** theme's success |
| `StatusWarning` | `#F59E0B` | the **dark** theme's warning |
| `StatusDanger` | `#DC2626` | the **light** theme's danger (since v4.99.60, `#C81E1E`) |
| `StatusNeutral` | `#64748B` | **neither** theme |
| `StatusMuted` | `#94A3B8` | the dark **Neutral**, not Muted |

A `const string` cannot be theme-aware, so it was unfixable in place — which is the argument for deleting it
rather than correcting it.

Its only consumer was `Services/UnifiedMessengerDashboardPresentationHelper.cs`, whose only consumers were
its own two test files. **No application code called either.** Its surface (`FormatRevenue`,
`ClientSentimentLabel`) describes a product this app is not. Verified across `*.cs`, `*.xaml`,
`Assets/Scripts` and `Assets/Config` before deleting, not just the C# sources.

Four files removed; the two doc references now point at `UmSemanticBrushes`.

Tests 1902 → 1897 (the seven tests that existed only to exercise the deleted helper).


## v4.99.67

**Three pairs of figures that contradicted each other on screen, and text that could never wrap.**
All four were seen on screen before being fixed.

**The notification badge and the notification panel counted different things under one label.** The
sidebar badge is `NotificationHub.TotalUnreadCount` — unread *messages* summed across unmuted accounts.
The panel lists *alerts the hub has raised*. Both were right; together they read as one quantity
disagreeing with itself: **"Notification Hub 21"** in the rail beside **"No notifications yet."** in the
panel. Not a counting bug, so neither number changed — the empty state now names what the badge counts
instead of denying it: *"Nothing needs your attention here. The 21 on the sidebar are unread messages, not
alerts."*

**"Reply speed is healthy" was computed over the survivors.** The median first-reply time only includes
conversations that *got* a reply; the ones still waiting have no first-response time and are absent by
construction. So the report printed *"Reply speed is healthy — median 1 min across 29 replies"* six rows
below *"103 customers waiting on a reply right now"*, and meant both. Where more customers are waiting than
were answered, the verdict is now withheld and the population named: *"Reply speed looks good for the 29
that were answered … but 103 customers are still waiting and are not in that figure."* The healthy verdict
is not removed, only withheld where the answered set is too small a slice of the week to carry it.

**A day with no data was drawn as a day with a zero.** In the 7-day reply-time chart, a day with no
measured replies contributed an *empty* column — pixel-for-pixel what a zero-height bar looks like. Reply
history restarted on 2026-08-28, so six of seven days had no data and the chart read as a catastrophe. Those
days now carry an explicit "–" and a tooltip saying *unmeasured, not zero*, and the heading states coverage:
*"Median first reply · 1 of the last 7 days measured"*.

**Wrapping text in a horizontal `StackPanel` can never wrap.** That panel measures its children with
*infinite* available width, so `TextWrapping` has nothing to act on — the text overflows and is clipped by
the parent. The dashboard's AI shift briefing was cut mid-word with no ellipsis, and a sweep found the same
shape in the Activity insights and all three About-page feature rows. All converted to a `Grid` with
`Auto` + `*` columns. The one legitimate use is kept: the triage toast's container is
`HorizontalAlignment="Left"` and must hug its content, so its text got a `MaxWidth` instead.

Tests 1900 → 1902 (two survivorship cases).


## v4.99.66

**A link followed from a scraped account replaced the session, with no way back.**
`HandleNewWindowRequested` hopped the current frame for any **allow-listed** host. The allowlist is built
from every platform's whole *registrable domain* plus the OAuth hosts, so from WhatsApp Web it spans all of
`whatsapp.com` **and `google.com`**. Meanwhile `MainWindow` collapses the back/forward controls whenever
`IsPlatformModuleEnabled` is true — which is true for exactly the WhatsApp family, the accounts that carry
oversight. A help link, or a `google.com` link a customer sent, therefore replaced the scraped page with no
way back, and oversight for that account stopped until the owner found right-click → Refresh WebView.

The routing decision is now `ResolveNewWindowAction`, extracted from the event handler as a pure function
because it previously needed a live `CoreWebView2` — which is why it had no coverage at all:

| Case | Action |
|---|---|
| `blob:` / `data:` | hand back to WebView2 (downloads — unchanged) |
| Same **host** as the current page | replace the frame |
| An OAuth host | replace the frame |
| Otherwise, user-initiated, safe scheme | open in the owner's browser |
| Anything else | block, with a log line |

**Same host, not same site.** Same registrable domain would keep `faq.whatsapp.com` in-frame, which is the
exact case that stranded the owner. This handler only sees deliberate new-window intents — a redirect is a
navigation and goes through `HandleNavigationStarting` — so "the site opened its own page in a new tab" is
the only case where replacing the frame is right.

**OAuth hosts still replace the frame.** Handing a sign-in popup to the default browser would land the
session cookie in the owner's own browser rather than this WebView2 profile, so the sign-in it was serving
could never complete.

The regression test proves the defect rather than only the fix: it asserts the four stranding URIs *are*
allow-listed — which is what made the old rule navigate in-frame — alongside the new routing.

**The live reproduction was blocked, not skipped.** WebView2 renders in separate processes that the
screenshot filter masks, so the account's page came back as a blank frame and no link could be clicked.
The mechanism is instead proven deterministically by the extracted function and its 14 cases.

Tests 1882 → 1900.


## v4.99.65

**Eight `FontIcon`s shipped with an empty `Glyph`, from the initial commit onward.** A `FontIcon` whose
`Glyph` is a zero-length string draws nothing, while the control around it stays present, laid out,
focusable and clickable. The failure is invisible to a reader, invisible to the test suite, and invisible
on screen — the only symptom is a control nobody can find.

**What it cost.** The dashboard's per-account details button — tooltip *"Account details — reply speed,
backlog, and who's waiting"* — was a 12-pixel sliver of pure button padding. The per-account L1 drill-down
behind it shipped in v4.53.0 and has been unfindable by sight ever since; it was reached here only by
computing where the button had to be from the layout and clicking that spot. `AccountDetailDialog` then
opened correctly and rendered correctly, so nothing was wrong with it but the way in.

The same defect blanked the **mark-done split button** on every awaiting row, which in *compact* density has
no text label either — so the one control that closes an awaiting conversation had no visible presence at
all. `AGENTS.md` records that control as existing "so a surface can't ship without it".

All eight, with what each should have been (taken from the comment already beside it, or from the enclosing
method's own docstring):

| Where | Glyph |
|---|---|
| `CommandCenterPanel` scope chip | `\uE711` Cancel |
| `CommandCenterPanel` unread line | `\uE7BA` Warning |
| `CommandCenterPanel` headline | `\uE7BA` Warning |
| `CommandCenterPanel` account details | `\uE9D2` BarChart |
| `AwaitingChatActions` "Mark as done" | `\uE73E` CheckMark |
| `AwaitingChatActions` Done split button | `\uE73E` CheckMark |
| `ChangeIconDialog` import | `\uE896` Download |
| `ChangeIconDialog` upload | `\uE898` Upload |

Codepoints were chosen from those this app already renders successfully rather than picked from a chart.

**Written as `"\uXXXX"`, never as an inline character.** All eight blanks were in the inline form; the 26
glyphs already using the escape form were all intact. A private-use codepoint pasted into source is one
encoding round-trip from vanishing, and it vanishes silently. The codebase is now 34 escaped and 10 inline.

`DesignScaleTests.NoFontIconShipsWithAnEmptyGlyph` fails the build on the next one.

Verified on screen: the details icon renders beside each account's open-count pill, and clicking it opens
the account detail dialog. The remaining six are covered by the new test but have not been seen rendered.

Tests 1881 → 1882.


## v4.99.64

**Every dialog rendered light in dark theme.** A `ContentDialog` is hosted in a popup **outside** the window
root's visual subtree, so it does not inherit the theme this app applies to that root. It falls back to the
*application* theme, which this app never sets and which therefore reads Light. Observed on
`ChangeIconDialog`: a white panel with dark text over a dark app, its helper line invisible entirely.

Fixed in `DialogHost.ShowManagedAsync` / `ShowIfFreeAsync` — the one place every dialog passes through —
rather than per dialog, because **five of the app's dialogs have never been opened by anyone** and a
per-dialog fix would have missed exactly those.

**Two test defects found while verifying, both pre-existing and both invisible on a green suite.**

`BackfillDedupeStoreTests.TryAcceptForDayAsync_SuppressesSameConversationOnSameDay` used
`DateTimeOffset.UtcNow` and added two hours, asserting both land on the same day. The store keys the
**local** day (the v4.99.50 fix, so it agrees with the analytics bucket), so that holds only when `UtcNow` is
more than two hours from local midnight. It went red at 22:00 local on this machine and would have gone green
again at midnight — red for two hours of every day, here and on CI alike, which reads as flake rather than as
a broken test. Confirmed pre-existing by stashing all local work and reproducing it at `e5033ae`.

Its sibling `AllowsSameConversationOnDifferentDay` had the opposite defect: fixed dates of 2026-06-10/11,
which by 2026-08-28 were 79 days old. `PruneStaleEntries` drops anything older than 45 days on every save, so
both entries were discarded, both calls trivially returned true, and **the test passed without exercising
day-keying at all** — it would have passed with dedupe removed entirely. Both now use 09:00 on a recent local
day: recent enough to survive the prune, and far enough from midnight that adding two hours cannot cross it.

Verified on screen: the Change-icon dialog renders dark, and its helper text — previously invisible — reads.

Tests 1881.


## v4.99.63

**Eight files had each rolled their own brush resolver, every one bypassing `ThemeBrushResolver`.** That is
the systemic cause of the white-in-dark surfaces, and why the two previous fixes kept leaving instances
behind — they were fixing call sites while the pattern kept reappearing somewhere new.

`KpiStatCard`, `MiniSparkline`, `AccountDetailDialog`, `ChangeIconDialog`, `WeeklyReportDialog`,
`AnalyticsPage`, `ReportsPage`, `WorkspaceSidebar` and `ShellChromeCoordinator` each had a private
`Application.Current.Resources.TryGetValue(key, …)` helper. All now route through `ThemeBrushResolver`. Added
a no-element overload for the genuinely static builders — `WeeklyReportDialog.Populate` is shared between the
dialog and the Reports page — which resolves against the window root, whose `ActualTheme` is the applied one.

`WorkspaceSidebar` was the widest of them: it resolves `TextFillColorSecondary`,
`CardBackgroundFillColorDefault`, `LayerFillColorDefault` and `UmBrandTeal`, all themed, for the left rail.

**A second, different bug in the same tiles.** `KpiStatCard` resolved its brushes once **in its
constructor** — before the control is in the visual tree, so `ActualTheme` is still `Default`. This app
applies its theme on the window root rather than at application level, so the fallback
(`Application.Current.RequestedTheme`) reads `Light` even in dark mode, and light surfaces were baked in
permanently: a pale grey card carrying white text, on the Analytics page's four headline metrics. Brushes are
now applied on `ActualThemeChanged` and `Loaded` as well. Every other imperative control escaped this only
because it rebuilds its content after being parented; this one builds once and afterwards only updates text.

The `SystemFillColor*` ratchet earned its keep here: the first version of this fix duplicated a brush
reference and the build failed on the count.

Verified on screen in dark theme: the four Analytics KPI tiles render dark with visible edges and readable
values, and "Caught up by thread" now agrees with the dashboard's caught-up figure.

Tests 1881.


## v4.99.62

**The Reviews page was unusable in dark theme: six blank white tiles, white cards, invisible text.** Reported
by the owner with a screenshot while the previous fix was being verified, which is the only reason it was
found — nobody had opened that page in dark.

v4.99.61 fixed this one key at a time, which was treating the symptom. The real rule is broader: **any key
declared inside a `ThemeDictionary` is unsafe through `Application.Current.Resources`**, because that
resolves the app-default theme rather than the element's — and that includes the app's own tokens.
`Tokens.xaml` declares `UmSurfaceBrush`, `UmHairlineBrush`, `UmAccentWashBrush` and the rest inside
`<ResourceDictionary.ThemeDictionaries>`. XAML consumers were always fine, because `{ThemeResource ...}`
resolves per element. Imperative callers were not, and `ReviewDesk` is built imperatively — so it drew white
cards and white filter pills, with text that had *correctly* resolved to white sitting on top of them.

`ThemeBrushResolver` now looks a key up in the theme dictionary matching the element's own `ActualTheme`,
searching the application dictionary and everything merged into it, before falling back to the flat lookup.
That covers every themed token at once instead of key by key.

High contrast is deliberately exempt: `ThemeService` installs `HighContrast.xaml` as a merged dictionary and
it wins the ordinary lookup precisely because it is merged last. Reaching past it into a Light/Default theme
dictionary would repaint high-contrast surfaces with ordinary colours — the one case where the flat lookup
was already doing the right thing.

Verified on screen, dark theme: the six review KPI tiles read, the filter pills read, and review cards show
author, branch, stars, body and the reply action.

Tests 1881, unchanged — no test could have caught this, and none added: the defect lives in WinUI resource
resolution at runtime, which the suite does not host. It is recorded in docs/audit-2026-08/ as the clearest
argument in this audit for rendering the UI rather than reasoning about it.


## v4.99.61

**The AI insight was white text on a white bar, in dark theme, on every account card.** Seen on screen, not
inferred: three account cards each showing a blank white strip with only the amber "AI" badge visible — on
the dashboard's headline feature, in the theme the owner uses.

`ThemeBrushResolver` exists precisely to stop this. It resolves the Fluent neutral TEXT brushes from the
element's own `ActualTheme`, because `Application.Current.Resources` returns the app-default theme instead.
Its docstring then exempted control fills — "where theme-invariance makes it safe". That was wrong.
`ControlSolidFillColorDefault` is `#FFFFFF` on light and a dark grey on dark. `BuildInsightStrip` paired it
with `TextFillColorPrimaryBrush`, which *was* resolved correctly, so in dark theme the text came back white
and the background came back white. The `Card*` helpers were added when the same thing hit the Needs-reply
rows; the control fills were missed. They now route through the same themed surfaces, which fixes all four
call sites rather than the one that was noticed.

**Panels could not be told apart, which is a separate defect and the one the owner actually reported.** Every
separation mechanism measured far below the 3:1 that WCAG 1.4.11 asks of a boundary:

    surface fill vs sunken              dark 1.048   light 1.112
    UmHairlineBrush                     dark 1.22    light 1.24
    WinUI CardStrokeColorDefault (19x)  dark 1.15    light 1.14
    shadow                              none         none

Light gets away with less: a white card on a grey canvas is a familiar figure-ground cue and the eye
discriminates lightness far better in bright ranges. A dark theme has neither advantage and cannot cast a
shadow — there is nothing darker than near-black to cast it — which is why dark systems raise a surface by
lightening it. This app did not, so every panel sat at the same apparent depth.

  - dark `UmSurfaceColor` `#17191D` -> `#20242B` (vs canvas 1.09 -> 1.23)
  - dark hairline `#262A31` -> `#464D5A` (1.22 -> 1.83), strong `#343943` -> `#515967` (2.21)
  - light hairline `#E4E7EC` -> `#C4CBD4` (1.24 -> 1.64), strong `#D3D8E0` -> `#A6AFBC` (2.22)
  - 19 card edges migrated off `CardStrokeColorDefaultBrush` (1.15:1, the weakest edge available and the
    most used) onto `UmHairlineBrush`, including CommandCenterPanel, KpiStatCard, ActivityPatternsPanel and
    NotificationFeedPanel — the panels in question. Strengthening the token alone would have reached none
    of them.

Every dark status colour still clears AA on the lighter surface; worst is Muted at 5.23:1. The bar for a
card edge is pinned at 1.5 rather than 3.0 deliberately — 3:1 on every card edge is a wireframe, not a
dashboard, and the fill difference carries part of the load.

Verified on screen: fresh dark launch, all three insight strips readable, card edges visible.

Tests 1878 -> 1881.


## v4.99.60

**The contrast check measured surfaces the app does not ship.** `WcagContrast` held every status colour
against `#2D2D30` and `#1E1E1E` — WinUI defaults the app replaced with its own tokens long ago. It ships
`#17191D` / `#121418` / `#0E0F12` on dark, and on light only `#FFFFFF` was ever measured, never the sunken
`#F1F3F6`. So the suite measured the right foregrounds against backgrounds that are never drawn.

Two real failures were hiding there. `UmStatusMutedColor` (`#6B7684`) measured **4.15:1** and
`UmStatusDangerColor` (`#DC2626`) **4.34:1** on the light sunken surface — below AA **at full opacity**,
before any dimming. Both are drawn as text, not only as dots: `ReviewDesk.UrgencyBrush` hands Muted to a
`TextBlock.Foreground` for an unrated review. Now `#626D7A` (4.74:1) and `#C81E1E` (5.16:1).

The surfaces are now read from `Tokens.xaml` like the colours already were, and every status colour is
asserted against **all three** surfaces of its own theme rather than one representative. `Composite` /
`RatioAtOpacity` were added so a dimmed pairing can be measured at all, and a ratchet caps raw `Opacity`
dimming at its current 88 XAML sites.

**What this did not find, recorded because a lot was written assuming otherwise:** dimming ordinary body
text is fine. WinUI's primary foreground at 0.65 — 42 of the 88 sites — is 7.95:1 on the dark surface and
5.10:1 on the light sunken one. No XAML element pairs a status `Foreground` with an `Opacity` at all. The
0.55 token *is* below AA on light text (3.84:1) and is tracked separately.

Tests 1865 → 1878.


## v4.99.59

**A green local suite was not the gate, and CI said so.** `StartupWarmCount` was written taking the
app-settings singleton as an optional default. The shell layer is barred from reaching for that singleton —
it takes its collaborators through `ApplicationServices` — and CI enforces the rule in a step called
"Enforce shell DI gate". Locally, 1863 tests passed. The v4.99.58 build and the merge to `main` both failed
on a check nothing local ran, after `Build`, `Test with coverage` and the coverage threshold had all passed.

The parameter is now required, which is what it should have been: every caller already had the settings to
hand, and the fallback existed only to save typing.

The durable half of the fix is `ShellLayerDiTests`, which runs the same rule in the suite, so the two
cannot diverge again — plus a second test asserting the list here still matches the list in the workflow,
in both directions, so a local run cannot quietly become weaker than the gate it stands in for. It earned
itself immediately: the gate is a plain substring match over each file's whole text, so the *comment*
explaining the fix tripped it exactly as the call had, and the test caught that before the push rather than
after.

## v4.99.58

**"Import icon from account" could fail five different ways and say nothing.** Every failure path returned
the same result and wrote nothing anywhere, so a script that never ran, a page that was not loaded, a photo
that was not on screen, a canvas the browser refused to read, and a malformed image were all one silent
non-event. Tuning that against a live account is listed as blocked on having one — but knowing *which*
stage failed is not blocked on anything, and without it the tuning has nowhere to start. The commonest
outcome, polling out with no photo on screen, now says so plainly rather than reading as a dead button.
Lengths and exception types only: a data URL *is* the photo, and `app.log` is the file support asks the
owner to send.

**The Google review scrape now says why it stopped paginating.** Coverage was never at risk — "reached the
last page" is only recorded when Google itself says there is no next page — but a traversal that stopped
because the advance script threw was indistinguishable from one that ran out of pages. Pagination is capped
at one page because walking every page over-counted by two to three times, and re-enabling it needs exactly
that distinction. Failing to reach the reviews page at all is also logged, instead of leaving the Reviews
card reporting nothing read yet — indistinguishable from a slow first pass, which is precisely the ambiguity
that once hid the background refresh never arming.

**A race introduced by the previous release's own fix.** The test that pins the shipping user-data path
cleared the suite-wide redirect to assert against it and restored it afterwards. xUnit runs test *classes*
in parallel, so anything resolving a store path inside that window got the developer's real user-data root
back — and `TriagePersistenceServiceTests` failed on the next run. The path is now exposed as its own
member so the assertion needs no global mutation at all.

## v4.99.57

**Work accounts now open by themselves at startup.** Every professional account is brought up in the
background as soon as the shell appears, so its page loads, its adapter injects, and the oversight scan
starts without anyone opening it. Previously only the last-opened account came up, and every other
account's numbers stayed frozen until the owner clicked into it — which is slower than letting the app do
it, and easy to forget entirely.

Sequential and behind the shell, never awaited by startup: bringing up six WebViews takes time, and
blocking startup on it would trade one wait for a worse one. The window is live and usable while the
accounts fill in behind it. Personal accounts still wait until opened — they produce no oversight metrics,
and leaving them out keeps the count inside the six-session cap so nothing evicts anything else.

**A Settings control that could not do anything.** "Startup warm mode" — now **"Which accounts open at
startup"** — was read only after `EnableLazyWebViewLoading` had already forced the lazy path, and that
toggle is on by default. So the owner could select "Warm all (loads every account)" and nothing whatsoever
would change. The two settings now divide the job honestly: the dropdown decides *whether* accounts open at
startup (Every account · Work accounts · None), and the toggle — now **"Start work accounts only"** —
decides *which*. Both descriptions were rewritten to say what actually happens.

Measured on the installed build with the owner's eight accounts: `Bringing up 6 account(s) in the
background (mode VisibleOnly)` → `Background warm finished: 5 brought up, 0 failed, 6 session(s) live`, five
seconds after the shell appeared, six WebViews created where the previous release created one.

## v4.99.56

**The startup warm warmed nothing, so background scanning never started.**

`ShellController` called `WarmAllSessionsAsync(instances, visibleInstanceId: null)`, and with the shipping
defaults (`EnableLazyWebViewLoading` on) that lands in the lazy branch, which brings up the named account
and returns. Named account null, so: nothing. It was passed null because nothing recorded which account
had been open — `LastVisitedSection` stores a *section*, and `SelectInstanceAsync` persisted nothing at all.

The cost was not a slower start, it was no data. An account only reports `Connected` once its page has
loaded and the handshake has run, and the background monitor skips every account that has not — so the
25–90 second oversight scan never started for anything. Metrics accrued only for accounts the owner opened
by hand, which on this machine was three of eight. First-response time is sampled by seeing a chat waiting
at one scan and answered at a later one, so scanning only on a manual visit misses the fast replies
entirely and keeps the slow ones: the median it reports is biased by how often someone clicked.

`LastVisitedInstanceId` now records the last account opened — not cleared when the owner moves to a
section, because it records the last account, not the last thing on screen — and the warm brings it up.
It warms without switching to it: the old branch also made the account visible, which is wrong at startup,
where the shell then navigates to the owner's last section and the account would flash up and vanish.

The progress readout announced the full account count in every mode, so the default configuration said
"starting 8 accounts" and started none. It now counts what the mode will actually bring up.

**A race the fix immediately exposed.** With a session finally being created during startup,
`BroadcastAdapterSettingsCoreAsync` threw `Collection was modified; enumeration operation may not execute`
— it iterates the live session map and awaits inside the loop, and an await releases the UI thread. It had
been safe only because nothing else was ever creating a session while it ran. The failure lands on a task
nobody awaits, so it never crashed and never surfaced; the accounts after the first simply never received
the setting. The sibling `AllActiveWebViews` was the same defect waiting for a caller, and is materialised
too.

## v4.99.55

**The test suite was writing into live oversight data, and that is why reply time never measured anything.**

The suite exercises the real singletons — `OversightChatSnapshotService.Instance`,
`ResponseTimeTracker.Instance`, `ContactHistoryStore.Instance`, `MessageAnalyticsService.Instance` — and
every one of them resolves its file path from `ApplicationPaths.UserDataRoot`. So a test calling
`svc.Update(...)` wrote fabricated chats straight into `%LOCALAPPDATA%\UnifiedMessenger`. The real store on
this machine had the test account id `inst-1` filed alongside the owner's eight real accounts.

The junk rows were the harmless half. That same `Update` reaches `ResponseTimeTracker.Observe`, which
stamps a per-account **watch start** the first time it sees an account and thereafter measures only replies
to messages that arrived *after* it. Every run of the suite pushed that stamp to "now" for every account it
touched, disqualifying every conversation already in flight. That is why the store could hold 761 KB of
scraped snapshot and 218 KB of contact history and still contain **zero** reply-time samples — the
measurement was being reset faster than it could ever accrue, and "median reply time" and "SLA met" were
computed and displayed from the result.

`AppLogger.SuppressWritesForTests` had fixed exactly this disease for `app.log` and stopped there.
Redirecting `UserDataRoot` for the test assembly covers every store at once, including ones not written
yet, rather than adding a flag each new store has to remember.

Proven rather than asserted: a full suite run with the four store files' timestamps captured either side
reports all four `UNCHANGED`, and `TestIsolationTests` fails the build if that stops being true.

## v4.99.54

Two log lines that stopped short of saying what happened. Both were found by reading `app.log` from
a real launch of the installed build, which is where most of this work-stream's findings came from.

**The log never said whether local AI came up.** Warmup logged each failed health probe and then nothing,
so a log ending in three "health probe failed" lines left the reader — usually support, holding a log the
owner sent — unable to tell whether Ollama started on the next attempt or never started at all, and
therefore whether the insight text on screen is the model's or the heuristic's. The attempts were the
working; the answer was missing. It now says which.

**"ApplyInitialLaunchTheme skipped"** read like the owner's Light/Dark choice had been dropped. It had not:
WinUI rejects `Application.RequestedTheme` in this configuration every time, and the preference is applied
to the window's own content a moment later, which is what actually paints. The line now says so, so the
next person to read it does not go looking for a theme defect that is not there.

## v4.99.53

Housekeeping and documentation, plus two documents the repository did not have.

**358 regenerable cache files are no longer tracked.** `graphify-out` has been in `.gitignore` for a while,
but gitignore does not untrack what is already in the index. `git rm -r --cached` only — every file is
still on disk, and no history was touched. This does not shrink the repository; the ~112 MiB already in
history needs a rewrite, which is the owner's call and is written up rather than done.

**`.cursorrules` stopped describing a different product.** It was 30 lines about the v1 idea — "multiple
instances of web-based social media platforms" whose "defining feature is a unified native Notification
Tab" — and it used *instances*, the word the product deliberately stopped using and that the build now
fails over. It is a summary pointing at `AGENTS.md` now, and it says what it used to claim so the
correction is not silent.

**`docs/egress-inventory.md`** — the privacy invariant demonstrated instead of asserted. Every outbound
socket the app can open, what rides on it, the command that re-derives each row, and an explicit list of
what it does *not* demonstrate (it is a static read of the tree, not a packet capture).

**`docs/owner-decisions.md`** — the four decisions that are not engineering's to make, each with options,
consequences and a recommendation. The SLA target is the one that matters: it is 15 minutes, the measured
median is hours, so every location reads as failing and the dashboard shows SLA met 0%. That is the most
alarming figure on the screen and the one least connected to reality, and it costs no engineering time to
fix — only a number.

**`AGENTS.md` corrections.** It claimed every file under `Services/` sits in the flat
`UnifiedMessenger.Services` namespace "so a file can be moved between module folders with zero code
changes". Measured: true for six folders, false for four (`Ai`, `Adapters`, `Backfill`, `Shell`). Also
seven new gotchas from this work-stream, and a test count that was 115 out of date.

## v4.99.52

**Flipping a Settings toggle could close the app.** Writing the settings file let an `IOException` out, and
around thirty of the Settings handlers are `async void` event handlers with no `try` of their own. An
exception from an `async void` handler reaches the app's unhandled-exception hook, which deliberately
leaves it unhandled so genuinely unrecoverable faults end the process — so a toggle flipped while
antivirus, a backup tool or a full disk was holding the settings file simply closed the app. None of those
is the owner's fault and none of them is unrecoverable. The file itself was inconsistent about this: the
toggle immediately below "run in background on close" already caught, which is how the gap stayed hidden.

The same write is also made fire-and-forget in two places, where the failure was not fatal but was
completely silent — the preference did not persist and nothing anywhere said so.

Fixing it at the thirty call sites would have left the thirty-first to be written without the guard, so it
is fixed once in the settings service. It now absorbs a write failure, keeps the reason, logs it, and
raises it once so the shell can tell the owner their change is active but will not survive a restart.
Absorbing without reporting would have swapped a crash for a lie. A fault inside the caller is deliberately
still allowed through — turning the settings service into a catch-all would hide real bugs behind "your
settings could not be saved".

**Stale-adapter recovery could also take the app down.** It runs from a background timer against a WebView
that may have been reaped or navigated away in the meantime — a race whose whole point is that recovery is
best-effort — and it was the one `TryEnqueue(async …)` in the app with no `catch`.

## v4.99.51

Two things the app already knew and did not say on the screen the owner actually reads.

**"Click Re-sync" was the advice given to an owner with no internet.** When an account's numbers went cold
the card said "out of date — click Re-sync", and so did its tooltip and its accessible name. Re-sync
reloads the account's page, which cannot succeed without a connection — so the single instruction offered
was the one thing that could not work, and it read as though the staleness were something the owner had
neglected to do. The join that tells "not loaded yet" apart from "no internet" was already being made
correctly in `app.log`; it had never reached the UI. Both dashboard sites and both Activity-patterns empty
states now say what is actually happening, and that it will pick up on its own.

**An account on the fallback reader now says so on its own card.** When the store bridge stops resolving
the app falls soft to the IndexedDB scan, so metrics keep flowing and nothing looks wrong. That reader
cannot read WhatsApp's call outcome, so an answered inbound call stays counted as missed. Settings has
named the live reader since v4.99.47, but Settings is not where anyone looks; the card now carries a
"reduced detail" line whose tooltip says exactly which figure to distrust.

*Not verified:* neither of these has been seen rendered. Screen access was requested during this work and
declined, so both are confirmed by unit tests and by the source guards that keep new surfaces from
shipping the advice without the check — not by looking at them.

## v4.99.50

Two places that mixed the UTC calendar day with the local one. A date is not a point in time, and
`DateTimeOffset.Date` reads it in whatever offset the value happens to carry — zero, for anything derived
from `UtcNow`. Comparing that against a date derived with `ToLocalTime()` compares two different calendars,
and they disagree for as many hours a day as the zone is from Greenwich: at the owner's UTC+5, the first
five hours of every local day.

**Startup backfill counted some days twice and others not at all.** The gate that allows one row per
conversation per day keyed on the UTC day; accepting a row is what records it into the analytics daily
bucket, which keys on the local day. A conversation active at 02:00 and again at 20:00 local straddles the
UTC boundary, so both rows were accepted and that local day was counted twice. One active at 20:00 and
again at 02:00 the next morning shares a UTC day, so the second row was dropped and the new local day
recorded nothing for it. Nothing on screen showed either — it just moved messages-per-day and the activity
chart a row at a time. The dedupe file now carries a format version, so keys written under the old shape
are discarded on first load rather than sitting there matching nothing.

**"Messaged today" was said about people who messaged yesterday.** The ask-for-a-review panel's date label
made the same mistake, and it reversed sign either side of Greenwich. This is the one surface whose whole
job is deciding whether to contact a real person, so a wrong statement on it costs more than a wrong pixel.

Both fixes are pinned by tests that were first confirmed to fail against the old arithmetic — including
against a western zone, which needed the label to take its zone as a parameter, the same reason
`LocalDayBoundary` already does. A machine at UTC+5 cannot exercise a western offset otherwise.

## v4.99.49

Found by reading `app.log` on a real launch rather than by reading code — the pattern the previous audit
established, applied to the lines nobody had questioned.

**Three log lines that existed to explain a skip explained nothing.** Every launch wrote `Theme:
ApplyInitialLaunchTheme skipped:` and `HighContrastChanged subscription skipped:` with nothing after the
colon. The messages really are empty — WinRT raises these through an error object with no description — so
the HRESULT was the only identifying detail, and it was the one thing not being logged.

**With the HRESULT visible, the app turned out never to notice High Contrast at all.** The registration
failed with `0x80070490` twice per launch, the second time long after the window existed — which disproves
the comment sitting next to it, blaming the absence of a window. `Windows.UI.ViewManagement` events want a
CoreWindow, which an unpackaged desktop app never has, so that subscription fails now and will keep
failing. An owner switching High Contrast on while the app was open saw nothing change until they
restarted it, and the only trace was an INF line stating the opposite of what was happening.

High-contrast re-evaluation now rides on `UISettings.ColorValuesChanged`, which does reach this process,
and that subscription is no longer dropped when the owner pins Light or Dark — high contrast is an
accessibility setting, not a preference, and has to win over both. The failed registration is now reported
once, at warning level, naming the fallback.

*Not verified:* that a live High Contrast toggle repaints the app. Confirming it means changing the
machine's system accessibility settings, which was out of scope. What is confirmed from the log is that the
fallback subscription attaches without error where the old one raised `0x80070490` every time.

## v4.99.48

Two failure paths that had never been looked at: one could stop the app opening, the other could destroy
the owner's reply-time history — both silently.

**A locked statistics file could stop the app from starting.** `ShellController.InitializeAsync` opened
with eleven unguarded store loads. Several of those stores caught malformed JSON and nothing else, so a
file an antivirus or backup tool held open for a moment threw straight through startup and into
`App.LaunchAsync`, which shows "could not start" and exits. The account registry has had retry-and-recover
for exactly this case for a long time; the history and cache stores never got it. Each of the five is now
routed through `CorruptFileRecovery`, and the shell absorbs any load failure regardless — so the twelfth
store added to that list inherits the guarantee instead of reintroducing the bug.

**Two stores reset themselves without keeping the bytes.** `ResponseTimeTracker` and `ContactHistoryStore`
logged the corruption and returned empty, and the next debounced save then wrote that emptiness over the
unreadable file. `response-times.json` is the only source of median reply time, SLA met % and the
response-time trend, so losing it silently reset the owner's whole history and the dashboard carried on
showing the new numbers as though nothing had happened. Both now preserve the file first.
`BackfillDedupeStore` gained the handler it never had, and now writes through a temp file like every other
store rather than truncating the live one.

**Failures reach the log, and stop reaching the owner as file paths.** Around twenty dialogs — every
account operation, every backup / restore / import / export, the AI status lines, and the app's own
"could not start" — showed a raw exception message and wrote nothing to `app.log`. The owner saw a path
from inside `%LOCALAPPDATA%`; the one file support asks them to send said nothing at all. `UserFacingError`
now logs the exception in full and returns a line with absolute paths redacted and no bare type names. It
deliberately does not paraphrase: .NET's own sentences are accurate, and inventing a friendlier cause would
be guessing.

## v4.99.47

The rest of the audit's backlog, plus a stack of documentation that had stopped being true.

**Two features that never worked at all now do.** Desktop notifications and the taskbar badge both fail on
this app's shipping configuration, and both said so only in a log line the shipping build never wrote.
Toasts now fall back to the classic Windows notifier; the badge now uses the taskbar overlay, whose COM
call had been asking Windows for the wrong interface since the feature was written. Settings shows the
state of the notification channel instead of offering five controls that govern nothing.

**Failures you could not see, you now can.** 94 error paths reported themselves only to a debugger. All of
them now write to `app.log` — and doing that immediately exposed three more defects nobody knew about,
including one introduced by the notification fix earlier in the same release. Two of those paths were
about to write customer names into the log; they now record only the size of what they could not read.

**"Instance" is gone from the screen.** About fifty labels, dialog titles, menu items and screen-reader
announcements called an account an "instance". They all say account now.

**Numbers that quietly redefined themselves.** Opening a past date range overwrote *today's* entry in the
KPI history. Sparklines drew readings weeks apart as if they were consecutive days. "Answered today" read
zero whenever a date filter was applied. The weekly report printed one figure under two different names,
and an all-time busiest day inside a report about a single week.

**Empty screens now say what is actually true.** Reports told brand-new installs that their activity
"looks steady"; Analytics showed a row of zeros. Both now explain that nothing is connected and offer to
fix it — as does the Reviews page, which previously told you what to do and gave you no way to do it.

**Accessibility.** Dialog tab order was decided by an internal hash and changed between runs. The
archived-accounts list read out four identical buttons with no way to tell which account they belonged to.
Sidebar groups never announced whether they were open or closed. Two charts were silent. Rising and
falling figures were distinguished only by colour. All fixed.

**Also:** restoring a backup no longer captures stale data or reports a locked file as corrupt; saving a
report or exporting data now tells you when it fails instead of doing nothing; the dashboard no longer
prints internal operation names or raw error text; five-star ratings are reserved for 5.0; and the
developer's own folder path no longer travels inside crash reports.

## v4.99.46

Seven defects from a full-product audit, four of them confirmed against the installed build rather than
inferred from reading code. Full findings in `docs/audit/AUDIT-2026-08-26.md`.

**Desktop notifications now work.** They never had. Registering the Windows App SDK notification channel
fails on this app's shipping configuration (unpackaged plus self-contained), because it needs a COM server
that lives in a runtime package a self-contained build does not carry. Every toast surface in the product
was therefore inert — awaiting-reply threshold alerts, the unhappy-review toast, background message alerts
— while Settings offered five controls that governed nothing. The app now claims a shell identity, the
installer stamps it on the Start Menu shortcut, and toasts fall back to the classic shell notifier when the
newer channel is unavailable. On that fallback a click does not open the app, and Settings says so.

**The app no longer closes when Windows changes theme.** `UISettings.ColorValuesChanged` is raised on a
background thread, and the theme handler touched the window from it — which terminated the process. System
is the default theme preference, so a laptop switching to dark at sunset was enough to trigger it.

**Restoring a backup is no longer silently undone.** The restore replaced the files on disk, but every
store was still live in memory holding the old state, and closing the app wrote that back over everything
restored. Restore now suppresses that write and closes the app itself.

**Closing the window can no longer hang the app.** Shutdown blocked the UI thread on work that needed the
UI thread. The process stayed alive holding the single-instance lock, after which every relaunch exited
instantly with no window — "the app won't open any more".

**One customer conversation was dropped from every scan.** Message-preview truncation could cut an emoji in
half, which made that conversation unreadable to the parser, and it was discarded silently. Measured on
real data: one row in every 894, the same one each time.

**Two numbers that contradicted themselves.**
- The Reviews page showed the loaded reply queue's length under "Unanswered" — at most eight — while the
  sidebar badge showed the real figure. Both now show the real count, and anything computed over the
  loaded sample says so.
- Analytics rendered two different percentages side by side, both labelled "SLA met". The donut is
  apportioned by caught-up state, not reply timing, and now says so; its centre also stops rounding 99.6%
  up to "100%" above a visible "behind" slice.

**Also:** the README's description of what local AI prompts contain was wrong (triage does send the
customer name and up to 800 characters of the message — to your own machine, never off it), it pointed at
an installer path that does not exist, and it referred to a licence file that was never published.

## v4.99.45

Four fixes from a review of the Review Desk code. All four were wrong figures or wrong wording rather than
crashes, and all four only appear when a check *partly* fails — which on a real machine is the ordinary
case, not a rare one.

**A first run that couldn't reach Google would have announced all your old bad reviews.** The app is meant
to look at your existing reviews once, quietly, and only tell you about ones that arrive afterwards. But a
first check that failed completely — which is what normally happens in the two minutes after opening, while
the Google pages are still loading — counted as that quiet first look. The next check, the first that
actually worked, would then have treated every unanswered one-star you already had as brand new. It now
waits for a check that genuinely read something.

**A day where only some salons could be read no longer counts.** Reading your rating fails for individual
locations fairly often. When it did, that day was recorded using only the salons that answered — so a day
with one of three would show 435 reviews against yesterday's 1,671, and the trend would report "up 0.1"
with nothing having moved, then "+1,236 new reviews" once the other two came back. Incomplete days are now
skipped entirely. The trade: if one salon stays unreadable, the business-wide trend stays blank rather than
wrong.

**Review requests named WhatsApp instead of your salon.** The message drafted for a customer read "would
you mind leaving Depilex DHA-2 WhatsApp a review on Google". Now it just says the salon.

**Filtering to "Unhappy" and clearing them no longer says "Nothing waiting for a reply."** It says how many
are still waiting under the other filters.

## v4.99.44

**The sidebar now works properly with a screen reader.** Every row in the left rail — Dashboard, Analytics,
Reviews, Reports and each of your accounts — was being described as an anonymous group with nothing to
press. Pressing Enter on one always worked, but assistive software had no way to know that, and could not
activate a row on its own. Found while driving the app the way those tools do: the only way to open the
Reviews page was to work out where it was on screen and click the spot. Every row is now described as a
button and can be activated directly. Nothing looks any different.

## v4.99.43

**The summary line above your reviews was making things up.** With the AI model installed, it took a
correct sentence — *"Two of the 3 waiting reviews with text mention good results, all at Google Depilex
DHA-2"* — and displayed *"Two positive waiter experiences were mentioned in the last three Google reviews
about our product, Depladuril HA-2, praising its effectiveness."* It misread "waiting" as "waiter",
invented a product name, and invented what the reviews praised. The line is now written by the app itself
and shown exactly as calculated. It no longer needs AI at all.

**Replies to star-only reviews were describing feedback nobody gave.** A two-star rating with no written
review was being answered with "thank you for your feedback regarding our products and service
experience". There was no feedback and there are no products. Ratings without words now get a short,
fixed reply — an apology for a low rating, thanks for a high one — written instantly and without AI.

Both were only visible once the AI model was actually downloaded, which is why they follow v4.99.42 so
closely. Everything the app calculates itself was unaffected.

## v4.99.42

**Unanswered reviews now show on the sidebar, like unread messages do.** Google Depilex DHA-2 shows 6,
Men DHA-2 shows 3, F-11 shows nothing because it has nothing waiting. A branch the app couldn't read is
left alone rather than cleared to zero — an empty badge should mean "nothing waiting", not "nobody
checked".

**You get told when an unhappy review lands.** One notification for a new one- or two-star review, naming
the customer and the branch. Several at once make one notification, not several. It stays quiet during
your quiet hours, and raises them properly afterwards rather than treating them as already seen.

**It won't announce your existing reviews on the day you install it.** The first time the app looks at a
salon's reviews it records them silently. Only reviews that arrive *after* that are worth interrupting you
for.

**Your salon can be told what its reviews keep saying.** One line above the queue — *"Two of the waiting
reviews mention waiting time, all at F-11"*. The counting is done by the app, not the AI; where local AI is
switched on it only rephrases the sentence more naturally. It works with AI switched off.

**Replies can be drafted for you, and you always send them.** A draft appears in the review, editable, and
goes to your clipboard with Google's reply box opened — you read it and press send. Drafts that promise a
refund, a discount or a free treatment are thrown away rather than shown, because pre-written wording
arrives looking approved and a promise is easy to skim past.

**Customers who thanked you can be asked for a review.** Recent WhatsApp conversations that ended with a
thank you, drafted for WhatsApp, sent by you. Anyone still waiting on a reply is never asked, "ok" doesn't
count as being pleased, and nobody is ever asked twice.

## v4.99.41

**Every review was being shown as five stars, including the angry ones.** This is the one to read. Google
draws all five stars with the same symbol and colours them in — gold for earned, grey for not — and the app
was counting the symbols instead of the colours, so everything came back as five. Checked against DHA-2's
live page: **five unanswered one-star reviews and a two-star** were sitting in your list labelled "★5 ·
Positive", ranked politely below the compliments. *"Very unprofessional staff and poor service"* was filed
as a five-star review. It now reads the colours, and the unhappy customers come first.

**The Reviews page is now a desk you work through.** One list across all three salons, worst first: an
unhappy review from three weeks ago sits above a compliment from this morning, whichever branch each came
from. Arrow keys move, Enter opens the review in Google, Home and End jump. A one-star review gets its own
red band at the top of the page with an **Open it** button, because that is not something to find by
scrolling.

**The page tells you what it hasn't read.** Your rating, review totals and reply rate sit at the top —
4.6 across 1,671 reviews — with the coverage stated plainly: *"covers the 150 most recent of 1,671"*, never
"all". Where a figure isn't knowable yet, the tile says so rather than showing a number.

**Your rating no longer disappears every time you open the app.** Nothing about reviews was kept between
sessions, so every launch started blank until a fresh check ran. Readings are now saved daily, and the
figures are there the moment the window opens.

**Trends start building from today.** Reviews gained, quiet branches, and rating movement all need a second
day of readings before they can say anything, so they tell you how many days they have rather than
pretending. From tomorrow they fill in on their own.

**Star-only reviews say so.** A review with a rating and no words was showing Google's internal placeholder
text as though the customer had written it.

## v4.99.40

**Your review figures were going stale in the background without saying so.** The app is supposed to
re-read your Google reviews every half hour on its own. It was doing the rounds on schedule and coming
back with nothing every time — for over an hour straight in testing — because an account's browser
session goes to sleep when you are not looking at it, and a sleeping session cannot be read. The card
kept showing whatever it last managed to read, with no indication that the number had stopped moving.
It now wakes the account first. A full round of all three salons finished in **23 seconds** with every
figure read, where before it spent six minutes and read nothing.

**And it no longer waits a minute to discover there is nothing there.** A sleeping account was polled for
a full sixty seconds before being given up on — twice per account, once for reviews and once for the
rating. Six minutes of waiting, three times an hour, for nothing. It now asks the page one question and
moves on immediately if there is no answer.

**Reviews are no longer re-read six times over on startup.** Opening the app scraped every Google account
roughly six times in the first two minutes, because the reviews card is rebuilt whenever the dashboard
redraws and each rebuild started a fresh read. That is now once. A read you ask for with **Re-sync** is
never held back — the limit applies only to the automatic ones — and an account that failed is retried in
under a minute rather than waiting the full interval.

This is your own Google account being loaded repeatedly by software; keeping it to what is actually
needed matters beyond tidiness.

## v4.99.39

**Your star rating was wrong for two of your three salons.** DHA-2 showed 4.7 when Google says 4.6 — that
4.7 is the Men branch's rating, picked up off the same page. Men showed 3.0 when Google says 4.7; that one
came from a single customer's review. The app was reading the first star rating it found anywhere on the
page rather than the one belonging to the business it was looking at. All three now read exactly what
Google shows: F-11 4.6, Men 4.7, DHA-2 4.6.

**Two of your three salons had no review count at all.** Google writes the number two different ways —
"435 Google reviews" for Men, but a bare "(991)" and "(244)" for DHA-2 and F-11, where the words "Google
reviews" appear nowhere. Only the first form was ever recognised, so the other two profiles reported no
lifetime total. Nothing on screen said so; the figure was simply absent.

**The reply rate now says what it is a rate of.** Google shows 50 reviews per page, so "88% replied" was
88% of the most recent 50 — but on a profile with 991 reviews it read as though it covered all of them.
It now reads "88% replied of the 50 most recent", and says "of all reviews" only when every review was
actually counted. A number that covers a twentieth of your history should not look like a verdict on all
of it.

**Reviews are read in the background, and now really are.** The background pass — and the awaiting-reply
alerts — only started if the app happened to open on the Dashboard. Open it on a WhatsApp account instead,
which is what it does when that was the last thing you had open, and neither ran for the whole session.
The Reviews card just kept saying it had not read anything yet, which looks identical to a slow first pass.

**Re-sync no longer breaks itself.** Reading your rating sends the browser to Google's search page for your
business, and the review scrape that ran straight afterwards could not find its way back — so the pass you
asked for was the one that failed to refresh anything. The rating check also no longer takes over whichever
account you happen to be looking at.

**Deliberately still partial: one page of 50.** Walking every page produced counts of 2,000 for a salon
with 991 reviews and 1,200 for one with 435 — pages being counted more than once. That is off by a
factor of two to three, so it is switched off until it can be shown to produce the same total twice in a
row. The app now tells you plainly that it read the 50 most recent rather than quietly implying it read
everything.

## v4.99.38

**The biggest pile in your queue was misfiled work, not junk.** "Uncategorised" was the largest group of
waiting conversations — messages the app could see but could not say anything about. Reading through them,
they were not unclassifiable. They were customers asking ordinary questions in Roman Urdu, people sending
their name to book, attachments, and sign-offs with a typo in them.

**Customers chasing an unanswered message are now flagged as at risk.** This was the costly one. *"Apny koi
reply nhi kiya dubara"* — you didn't reply again — sat under "no topic identified", while the At risk chip
read 1. Somebody who has to chase you is one message from going elsewhere, and that list exists precisely so
they are not the ones who stay buried.

**A name on its own is treated as a booking.** When you ask "what name shall I put it under?" and they reply
"Hira Sabir", that is an appointment being made. About a quarter of the uncategorised pile was exactly this,
while the Bookings count read 3.

**Questions in Roman Urdu are now recognised.** *"AP srves dety ho"*, *"Bramch kb close hgi"*, *"Aap please
mujha actual amount mention kr dain"* — asking what you do, when you close, and what it costs. These are the
messages with money attached, and they were invisible.

**Sign-offs with a typo no longer count as work.** "Ohky", "Okhy", "Ok thankd", "Appreciated" were all
sitting in the queue waiting for a reply that nobody owes.

**Attachments are filed with the photos.** A document arrives showing only its filename, which meant
"Islamabad.pdf" was treated as an unidentifiable message rather than a file somebody sent you.

Uncategorised fell from roughly two in five waiting conversations to about one in five. What is left genuinely
is ambiguous — short replies like "On 7" or "Please" that could mean several things — and the app says so
rather than guessing.

## v4.99.37

**A call you answered is no longer a customer to ring back.** Every entry in a WhatsApp chat that was a
call — not a message — was being counted as a missed call, given a **Call back** button, and added to the
queue. It did not matter how the call actually ended, or even who placed it.

On this workspace that made "Missed calls" the second-largest bucket in the queue, at 86. It is now **36**,
and the total waiting fell from 258 to 206.

Three kinds of entry were wrong:

- **Calls you answered on your phone.** WhatsApp logs these as *"Accepted on another device"*. You had
  already spoken to the customer; the app still asked you to call them back. 24 of these.
- **Calls that connected normally.** 34 of them.
- **Calls you placed.** Ringing a customer back because you rang them is work invented out of nothing.

Genuinely missed calls, and calls that were declined or failed to connect, are still counted — in those
cases the customer did not get what they rang for.

**Where the numbers come from.** WhatsApp records its own verdict on every call, and the app now reads it
rather than assuming. When the verdict cannot be read the call stays counted, because this queue's rule is
that a finished conversation costing you a glance is far better than a live one being dropped.

## v4.99.36

**The app now owns how it looks.** Two of the things that made it feel dated turned out not to be design
choices at all — they were your Windows settings leaking through.

The background tint was your **desktop wallpaper**. The window used a translucent material and the content
area sat directly on it, so whatever colour your wallpaper happened to be washed behind every number on the
dashboard. It looked different on every machine, and it made text contrast unpredictable.

The red on the toggles and the AI button was your **Windows accent colour**. That is why the app felt
permanently agitated: the chrome was painted in the same red the app uses for genuine problems, so real
alerts had nothing left to say. It also meant "selected" and "broken" looked identical.

Both now come from the app: a neutral ground in three levels, and one accent — the app's own blue — for
anything you can click or that is currently chosen. The translucent material stays on the title bar, where
Windows apps actually use it.

**Colour means status again.** Red, amber and green are now reserved for how an account is doing, and
nothing else. Six KPI numbers no longer each pick their own colour; only "Caught up" is coloured, because
it is the one figure that is a verdict.

**Account cards say what they mean.** Instead of an error icon, a large red percentage, and three
differently-coloured pills, each card now shows one plain-language verdict — *"Behind · 13% caught up"* —
and a labelled strip of the numbers underneath:

    REPLY TIME    ANSWERED TODAY    PAST 15M TARGET
    15.7h         4                 112

Nothing was removed; the same figures are there, in a reading order. This is also better for screen
readers than before — the status is now spelled out rather than encoded in an icon shape.

The status stripe down the edge of each card is now a tint rather than a solid bar, so a workspace where
every account is behind no longer opens as a wall of red.

## v4.99.35

**One type scale, one icon scale, one spacing grid — everywhere.** Text across the app was drawn at twelve
different sizes, icons at twelve more, and padding at twenty-nine distinct values that appeared in only
sixty-two places. Nothing looked broken; it looked *slightly* different everywhere, which is the kind of
thing you feel rather than notice.

Text now uses seven steps (11 · 12 · 14 · 16 · 20 · 24 · 32), icons four (12 · 16 · 24 · 40), and every
padding and margin sits on a 4px grid. Nothing below 11px survives — the app previously shipped 9px and
10px text, which is smaller than comfortable on a dashboard read at arm's length.

**The real fix is that it can't drift back.** Roughly half the app draws itself in code rather than markup,
and the design-system tests only ever read the markup. That is how the code-built surfaces came to carry
*more* distinct text sizes than every XAML file combined, in fewer places, with nobody able to see it. They
now draw from the same scale as the markup, the two definitions are checked against each other, and the
tests read both — so a new off-scale number fails the build instead of quietly accumulating.

No feature or number changed. This is purely how things are drawn.

## v4.99.34

**The app can no longer mistake a reading problem for a fresh install.** If Unified Messenger could not
open the file that lists your accounts — because security software was scanning it, or the folder was
briefly unavailable — it treated that as "this person has never used the app". It showed the first-run
welcome screen with a single demo account. Nothing had been lost, but nothing on screen said so, and the
natural reading of that screen is that a business's entire message history is gone. This is the bug behind
"why does my install version not have my data?".

The cause was one line: the check for "is this a first run" could not tell an absent file from an
unreadable one. It now opens the file and reads the actual error, so a missing file, an unparseable file,
and a file it simply could not reach are three different outcomes with three different responses.

**It also cannot lose your accounts that way.** The seeded starter account was one save away from being
written over the real list — renaming an account, adding one, or dragging one to reorder would have
replaced nine accounts with one, permanently and without a prompt. Saving is now refused outright for any
session that never managed to read the list.

**When it does happen, the app says so plainly.** A notice explains that nothing has been lost, names the
exact file so you can see for yourself that it is still there, quotes the underlying error, and offers
"Try again" — which usually works, since these blocks clear within seconds. The sidebar, the dashboard and
the Settings account list all stop claiming you have no accounts.

**Every launch now records which file it read and how many accounts came out of it,** so the next question
like this one is answerable from `app.log` in a single line instead of an evening of guesswork.

Also: an unparseable account file is no longer replaced unless the original bytes were successfully
preserved first, and a file containing a literal `null` is treated as damaged rather than as "no accounts".

## v4.99.33

**You choose where downloads go.** Saving a file now opens Windows' own save dialog, with the filename
already filled in and the file type named in words — "Image", "Voice note", "PDF document" — rather than
as an extension. It remembers the folder you picked, so the next save starts there. Cancelling the dialog
cancels the download rather than saving somewhere you just declined.

Files used to land wherever the built-in browser engine decided, which is a folder you never chose and
cannot easily find.

**Analytics and Reports now say how old their numbers are.** They showed message counts, charts, response
times and a whole written report with no indication of when the data was captured — so figures from a scrape
that failed three hours ago looked exactly like figures from thirty seconds ago. Both pages now carry an
"Updated …" line, and once the data is more than half an hour old it turns amber and tells you to re-sync.

**The account status dot now works in dark mode.** The little coloured dot beside each account in the
sidebar was still using fixed colours chosen for the light theme, so it was the one status signal that
never got the readability fix the rest of the app received. It now uses the proper colour for whichever
theme you are in, and both have been measured against the accessibility standard for non-text indicators.

**Cards, chips and panels now share one set of corner shapes.** Six slightly different roundings had
accumulated — cards at four different radii — which reads as untidy without being obviously wrong. There
are now three: small controls, panels, and cards.

## v4.99.32

Three additions aimed at the actual daily job rather than the numbers describing it.

**Work the queue from the keyboard.** `J` and `K` move (the arrow keys work too), `Enter` opens, `D` marks
done, `S` snoozes, `C` calls back, `R` copies a reply, and `?` shows the list. Sixty conversations at four
clicks each is a morning; the same queue with one hand on the keyboard is minutes.

Nothing fires while you are typing in the search box, and nothing fires when you are holding Ctrl or Alt,
so the shortcuts never eat a Windows or browser command. The selection stops at the ends of the list
rather than looping around, and after you clear a conversation it stays where you were instead of jumping
back to the top.

**Saved replies.** A library of ready answers, filled in with the customer's name and branch and copied to
the clipboard for you to paste and send. Nine are there from the moment you install — price list, opening
times, address, booking confirmation, an apology, a missed-call note, a reply for photos, a jobs answer,
and a holding reply — and every one is yours to edit.

If a customer is not in your contacts, WhatsApp gives their phone number instead of a name; a reply then
opens with "Hi there" rather than "Hi +923105325598".

**The app still never sends anything.** A saved reply goes to your clipboard. You paste it, read it, and
press send yourself.

**Missed calls have their own list.** 81 customers had rung and got nothing back, and until now they sat
in the queue as messages nobody could read, because a call has no text. They are now a filter of their
own, with a **Call back** button on each row that dials through your phone app. Only rows where a real
number is known get the button.

**The reply queue filters by what a row actually is.** At risk · Missed calls · Enquiries · Bookings ·
Photos & voice notes · Job & training · Business outreach. Each chip shows how many it holds before you
click it, and it combines with the branch and waiting-time filters.

## v4.99.31

**Downloads work.** Receiving a file and choosing to save it did nothing at all — no file, no error, nothing
you would ever see. WhatsApp decrypts a received file in the page and then opens it, and the app's own
navigation guard was discarding that as if it were an unwanted pop-up. Downloads now go through the
browser's normal save flow.

**Links open in your default browser.** A link a customer sent you did nothing when clicked. Links that
belong to the site you are monitoring still open in place; anything else — an article, a map pin, an
Instagram post — now opens in your own browser, where it belongs. Email addresses and phone numbers work
the same way.

Only links you actually click are opened. Nothing a page does on its own can open a browser window, and
the app only ever hands over ordinary web links, mail addresses and phone numbers — never anything that
could run a program on your PC.

**The startup error is gone.** Opening the same account twice in quick succession could make the app build
two copies of it, and the second one failed. Beyond the logged error it wasted around a gigabyte of memory
before failing, and it left the account showing "Connection error" for something that had never actually
failed to connect. Opening an account that is already opening now simply waits for it.

**Two windows can no longer collide.** If a second prompt appeared while one was already on screen, the app
threw an error, and in some cases one of the two messages was lost entirely. Prompts now wait their turn
rather than competing, so a notice you need to see is delayed at worst, never dropped.

## v4.99.30

**A quarter of the "customers waiting" were never messages.** Reading WhatsApp's own message type showed
what the queue was really made of. Of 471 conversations the app was reporting as customers waiting:

- **117 were system notices** — "your security code changed", protocol and template notices. Nobody wrote
  them and nobody is waiting on an answer. They are no longer counted.
- **81 were missed calls** appearing as messages with no readable text, so the row told you nothing. A
  customer who called and did not get through is still worth returning, so these are still counted — they
  now say they are calls.

Between them, that took the "message could not be read" count from 33 down to 1. Most of it was never
unreadable; it was mislabelled.

**Conversations whose message no longer exists are no longer counted.** If a customer deleted their
message, or it expired under disappearing messages, there is nothing left to reply to. The app now tells
that apart from a message it simply has not loaded yet — and it never guesses: an uncaptioned photo still
counts, because a photo is very often "can you do this?".

**Filter the reply queue.** Three new filter rows above the Needs-reply list:

- **How long they have waited** — Today, the last 7 days, backlog, or everything. It starts on the same
  window the headline figure uses, so the list and the number above it agree.
- **Which branch** — you could group by branch before, but not filter to one without typing its name.
- **What the customer wants** — At risk, Enquiries, Bookings, Job & training, Business outreach. Every
  chip shows how many conversations it holds before you click it, and chips with nothing in them are not
  shown at all.

"At risk" is the one to watch: complaints, price objections, and customers saying they will go elsewhere.
On real data it finds exactly those and nothing else.

**The metric tiles work from the keyboard now.** They were clickable but not focusable, so the whole
drill-down into the reply queue was mouse-only and invisible to screen readers. They are proper buttons
with full spoken labels ("Backlog: 184. 61 need a reply now. Press to see details."), and tiles with no
drill-down no longer collect a pointless tab stop.

**The dashboard stops saying the same number twice.** The headline figure was repeated in a tile
immediately below it at a smaller size, which read as two different facts. That tile now shows the
backlog instead — the half the headline cannot show. Same for "% caught up", which appeared in both the
hero line and its own tile.

**One tile is allowed to be louder than the others.** All six were drawn at identical size and weight, so
"Busiest window · 7PM" looked exactly as important as the number of customers waiting.

**"By account / By location / Needs reply" was really two different controls.** The first two change how
the view is grouped; the third replaces the view. They are now separate, and the grouping control hides
itself when it does not apply instead of sitting there doing nothing.

**The date box at the top now says "Metrics".** It only ever scoped the metric tiles, but unlabelled next
to Re-sync it looked like it filtered the whole page.

**Per-account cards say "open" rather than "waiting".** The headline counts this week; a card counts that
account's whole history. Two different scopes should not share the same word.

**Shared contacts, and the Report button.** A shared contact card no longer displays a string of internal
digits. The Report button has left the toolbar — the sidebar already has a Reports section, and the
reminder banner offers the report when it is actually worth opening.

## v4.99.29

**"460 customers waiting" is gone, and what replaced it is a number you can act on.** The count was a
pure direction flag: the customer sent the last message and nobody typed since. Measured on real salon
data that read **466 waiting, oldest 82 days** — but only 41 of them had actually asked anything, 82 were
the word "ok" or a relative of it, and 454 had already been read. It was measuring "nobody typed back",
not "somebody is waiting".

The real cost was not the size of the number, it was what it hid. Sitting unanswered in that list: a
customer reporting bruising after a waxing appointment, and another saying *"warna main kahin aur chali
jawon"* — otherwise I'll go elsewhere.

The same data now reads **76 needing a reply**, with 280 older conversations shown separately as backlog
and 104 not counted because the customer's last message only closed the conversation.

- **Conversation closers stop being counted.** "ok", "thanks", "ji", "g", "oky", "ok jazakallah",
  "walaikum us salam", a thumbs-up. English, Roman Urdu and Urdu script in one list, because customers
  mix all three in a single message.
- **Anything that asks something is always kept**, and that check overrides every closing rule — "ok but
  what time" is a question, not an "ok". Anything the app does not recognise, cannot read, or that is
  merely short stays in the count. It only ever removes a conversation on positive evidence that it is
  finished.
- **A greeting nobody answered now counts.** A bare "Hi" or "Salam" is a customer trying to start a
  conversation, not one ending it.
- **The backlog is separated, not hidden.** Conversations older than a week get their own number, so an
  82-day-old complaint stays visible instead of being buried among a week's worth of new messages.
- **Nothing is deleted.** Everything excluded is listed with the reason it was excluded, and the whole
  filter can be switched off in Settings to see the raw count again.
- **When the app cannot read a message, it says so** rather than quietly assuming the conversation is
  finished — a scrape that failed to load message text can no longer look like a quiet morning.
- **Local AI decides only the genuinely ambiguous ones**, on your own machine. With it off, those
  conversations simply stay in the count.

**Shared contacts no longer show as a string of digits.** 22 conversations displayed an internal
identifier like `102074813546715@lid` where the message should be. They now read "Shared a contact", and
still count as needing a reply.

## v4.99.28

**When the internet is down, the app now says so instead of telling you to open an account.** A
conversation scan that could not run reported *"this account's page is not loaded — open the account
once to finish loading."* That advice is right for an account that simply has not been opened yet, and
it is what the message was written for. But a dropped connection produces exactly the same symptom: the
page cannot load, so the scan's watchdog fires and the app fell back to the same sentence. Opening the
account cannot possibly help while the network is down, so the app was sending its owner to do something
futile and implying they had forgotten something.

It now names the real cause — *"there is no internet connection, so this account's page never loaded"* —
and says what happens next. A genuine scraper failure is still reported as one, so an offline machine
never becomes a blanket excuse that hides a real break.

**The sidebar keeps saying why an account is down, and stops promising a reconnect it has given up on.**
Two related mistakes, both found by running the app behind a dead network rather than by reading the
code. First, an account correctly reading "No internet — reconnecting…" reverted to a bare "Connection
error" the moment the first automatic retry fired — reloading cancels the in-flight page load, and the
cancellation reports a different, unrecognised error, so the app lost track of what it already knew.
Second, once the retry schedule ran out after about eight minutes, the row went on saying "reconnecting…"
for something it had stopped doing. Those accounts now read "No internet — tap to retry", which is both
true and something you can act on.

## v4.99.27

**Accounts in the sidebar now tell screen-reader users they can be opened.** Pressing Enter or Space on
an account has always worked, but the row announced only its name and status — nothing to suggest it did
anything at all. The location headings directly above them already said "press to collapse or expand";
the accounts underneath said nothing. They now end with "press to open", after the name, status and
unread count so the useful part is heard first.

Found by walking the keyboard focus order through the whole dashboard, which otherwise came back clean:
51 stops, every one of them named, no dead ends, and an order that follows the screen.

## v4.99.26

**The green, amber and red used for status are now readable in both themes.** They were one set of
colours shared between the light and dark themes, and each of them failed in one of them. In light mode
the green "on time" figure measured 2.28:1 against the card behind it and the amber 2.15:1 — well under
the 4.5:1 minimum for readable text, and worse than the brand-colour problem fixed earlier. In dark mode
it was the red that failed, at 2.84:1.

Each theme now has its own set, measured against the surface it is actually drawn on: 5.02, 5.02 and 4.83
in light; 6.03, 6.39 and 4.96 in dark. One shared set could never have worked — the contrast a colour
needs to be readable on white and the contrast it needs on near-black are mutually exclusive.

**Status is never signalled by colour alone.** Green and red are almost identical in brightness, so in
greyscale — or to the many people with red/green colour blindness — they are the same colour. Every place
the app uses status colour also says it in words or shows a symbol: the account rows spell out "Signed
out", "No internet — reconnecting…" or "Connection error", the trend badges carry an up or down arrow,
and the waiting pill reads "N awaiting" or "caught up". That was already true throughout; it is now
checked automatically so it stays true.

## v4.99.25

**"You're all caught up" now means it.** The dashboard decided you were caught up purely from the number
of customers waiting being zero — and an account the app cannot read reports zero, because there is
nothing to count. So if one branch's WhatsApp failed to load while the others happened to be quiet, you
got a green tick and "You're all caught up" while that branch was not being watched at all. The card just
below it said "couldn't read"; the headline above it never looked.

It now says what it actually knows: "Nothing waiting — but not everything was counted", naming how many
accounts could not be read, and distinguishing those from accounts that simply have not loaded yet. An
account that is merely out of date does not block the message, because that happens routinely and would
make the reassurance useless.

**Caught up on a date range no longer sounds like caught up on everything.** With "Today" selected, a
customer who wrote last week and is still unanswered is deliberately left out of today's count — that part
is intended. But the summary line said "No customers are waiting on a reply", which was not true of them.
It now reads "Caught up on this range" and tells you how many older conversations are still open.

The start-of-shift briefing was making the same claim, so it got the same fix — including what the
on-device AI is told, since it would otherwise write the same false reassurance more fluently.

## v4.99.24

**If your settings ever get reset, the app now tells you.** When Unified Messenger cannot read your saved
settings at startup — a file damaged by a crash, a backup tool, or antivirus holding it open — it falls
back to defaults and carries on. That much already worked, and your old file was already being kept
rather than deleted. What was missing is that nobody told you: your reply-time targets, business hours,
notification choices and AI setting would quietly revert, and the only record was in a log file you have
no reason to read.

You now get a notice at startup explaining what happened, confirming that your accounts and message
history are untouched, pointing out that automatic updates are worth re-checking, and giving you the
exact location of the copy of your previous file — with a button to open the folder it is in.

It does not claim to list which settings changed, because the file could not be read and there is
genuinely no way to know. It does not offer to restore automatically, for the same reason.

**Startup prompts no longer collide.** The setup wizard and the "pin to taskbar" prompt were both started
at the same moment, and Windows allows only one dialog at a time — so on a first run where both were due,
one of them silently never appeared, and the setup wizard was marked as completed anyway. They now run one
after another.

## v4.99.23

**The icon picker can now be used without looking at it.** Choosing an account's icon offered twenty-five
buttons — every social logo, every general icon, and the two import options — that a screen reader
announced simply as "button". There was no way to tell WhatsApp from a shopping cart except by sight.
Each one now says what it is.

**Waiting customers in the account drill-down are named too.** Opening an account's details lists who is
waiting; the button that opens each conversation announced as "button" while the "Mark as done" control
right next to it read out properly. It now reads "Open chat with <customer> in <account>", matching what
the main dashboard already said.

Both were found by opening the dialogs and reading them the way a screen reader does.

## v4.99.22

**Automatic updates now actually work.** They never have. The app checked GitHub at every launch,
downloaded the whole installer when a newer version existed, then refused to install it — and told
nobody. The check it ran required the installer to carry a code signature that nothing in the build
process has ever added, so it rejected every update it was ever offered, deleted the download, and threw
the failure away where no log or message could show it. If you have been wondering why the app never
updated itself, that is why. It now verifies the download against the published checksum instead, which
is a real integrity check on the file you receive.

> **One-time manual install required.** The faulty check lives in the copy of the app you are already
> running, so it will reject this release too — it cannot fix itself remotely. Install this version once
> by hand from the Releases page. After that, updates work on their own.

**Accounts recover on their own after the internet drops.** If a page failed to load — a router
rebooting, a wifi handover, a hotel network — the account simply stayed broken until you noticed and
refreshed it by hand. There was a self-healing mechanism, but it only watched accounts that had already
loaded successfully once, so it could never reach this case. The app now retries a failed account by
itself, five times over about eight minutes, backing off as it goes, and stops trying for problems that
retrying cannot fix.

**Plainer language when the network is the problem.** A dropped connection used to surface as
`HostNameNotResolved` beside an account, and clicking "Check for updates" with no internet produced
`No such host is known. (api.github.com:443)`. Those now say what actually happened. The "no releases
found" message also stopped handing you the developer's to-do list — it previously asked you to publish a
GitHub release and check an environment variable.

**A stalled update download can no longer hang.** If the connection died partway through, the download
would wait on it indefinitely and leave a half-written file behind. It is now bounded, and the partial
file is cleaned up.

Nothing about this release changes what leaves your machine, which remains nothing.

## v4.99.21

**Your daily numbers are now correct on the two days a year the clocks change.** Every date filter in the
app — Today, Last 7 days, the custom date pickers, "this year" — worked out when a day starts by taking
midnight and attaching the time-zone offset that applied *at the moment you happened to be looking*. On an
ordinary day those are the same thing. On the day the clocks go forward, "Today" secretly began an hour
before midnight and swept in the last hour of the previous evening; on the day they go back, the first
hour of the day was left out of today's figures entirely. Since those windows decide the caught-up
percentage, the awaiting counts, SLA met % and everything on the account cards, the numbers were being
measured over a set that quietly disagreed with the day they were labelled with — for one day, before
correcting itself.

Days are now worked out from the time zone properly, including the places where the clocks change at
midnight itself and local midnight either never happens or happens twice.

Nothing changes if you are somewhere that does not observe daylight saving.

Also in this release: the 7-day activity sparkline, the response-time day charts and the analytics
day/hour buckets were all checked across 23- and 25-hour days and found correct — that is now covered by
tests so it stays that way. The end-of-day projection reads up to 2% off on a transition day, which is
recorded and deliberately left alone; it is a forecast, and correcting it would cost more than it is
worth.

## v4.99.20

**Screen readers now announce the account cards themselves.** Each account on the command centre is a
card you can expand to see who is waiting — and that card, the main thing you move to and activate on the
product's busiest screen, announced only "button". It now reads, for example, "Depilex F-11 WhatsApp: 140
customers waiting. Expand to see who is waiting."

The review shortcuts got the same treatment: the "N to reply" button on each Google account now names the
location it belongs to, and each pending review names its reviewer.

## v4.99.19

**An account that simply hasn't opened yet is no longer reported as broken.** To save memory, accounts you
haven't looked at are not loaded in the background. Reading such an account can't work — there is no loaded
page to read — and after v4.99.15 that was being shown as "can't read this account — click Re-sync". Two
things wrong with that: nothing is broken, and Re-sync can't load a page that was deliberately left
unloaded. Those accounts now stay marked as syncing until you open them once, which is what actually
resolves it.

Genuine read failures — where the page *was* available and the read still failed — are unchanged and still
reported.

**Internal:** the fix in v4.99.17 for tests writing fake errors into your log file was incomplete; it
covered one code path and missed several others. It is now handled centrally, and verified: running the
affected test suites adds nothing to the log.

## v4.99.18

**Google Business accounts are no longer treated as if they were broken.** Google is a reviews and Q&A
channel — it has no customer conversations to read, and never will. The app was nonetheless trying to read
conversations from every Google account on every cycle, failing (correctly), and filling the log with
warnings about it. Following v4.99.15, it had also started marking those accounts "can't read this
account — click Re-sync" on the dashboard: three healthy accounts flagged as faulty.

Channels that have no conversation data are now skipped for that read entirely, rather than attempted and
reported as failures. Re-sync also stops telling you a Google account is "still loading", which sent you
to open a tab that could not have changed anything; it now says plainly that the channel has no
conversation metrics.

The practical benefit beyond the false alarm: your log stops filling with routine warnings, so a real one
is visible when it appears.

## v4.99.17

**Internal:** running the test suite no longer writes fake error entries into your log file. Tests that
deliberately simulate a failed save were recording those simulated failures in the same `app.log` the app
uses for real problems, so the log could contain errors that never actually happened.

No change to how the app behaves.

## v4.99.16

**The rest of the app now names its controls for screen readers.** Following v4.99.15, the remaining
pages were checked: the Analytics export button and its date range, the activity-pattern filters, the
reporting-period selector, the command-centre search box, and the dismiss buttons on the weekly-report
reminder and on every notification all announced only "button". They now say what they do.

Two of these were easy to miss: a search box's placeholder text is not read out as its name, and the
notification dismiss button is defined once but appears on every notification — so a single omission was
silent on every row in the list.

## v4.99.15

**Screen readers now name the buttons.** Nine controls on the command centre announced only "button" —
including **Re-sync**, which is the action the app itself tells you to take when something looks wrong.
Each account's "N awaiting" pill also announced the same phrase with no way to tell which branch it
belonged to; it now reads, for example, "Depilex F-11 WhatsApp: 137 customers waiting."

**The chart and icons are readable in dark mode.** The brand blue was the same shade in both themes and,
against a dark card, sat below the minimum contrast for something you are meant to be able to see — which
included the message-volume chart line. It is now lighter in dark mode. The same change improves the
Re-sync button, whose text was also marginally under the threshold on dark.

Light mode is unchanged.

## v4.99.14

**Updating no longer deletes your log file or your settings-recovery file.** Every update was clearing
`app.log` — the only record of anything going wrong — and any `settings.json.corrupt-….bak` left behind
when a data file could not be read. Since updates install themselves by default, that happened without you
choosing it, and it meant updating to fix a problem destroyed the evidence of the problem. The v4.99.4
notes tell you to look for that `.bak` file to get your settings back; it will now still be there.

**Uninstalling can now erase your data if you want it to.** Uninstalling removed the program but left
everything else — on the machine this was tested on, 7.2 GB, including your message history and signed-in
accounts. That remains the default, because it means reinstalling picks up exactly where you left off. But
it is now an explicit choice on the uninstall screen rather than something that just happens quietly.

**A first launch no longer says "Welcome back".** On a fresh install the dashboard greeted you as a
returning user and reported "1 personal account connected" — while telling you, further down the same
screen, that no accounts were connected. It now welcomes you properly and invites you to add your first
account.

## v4.99.13

**The review reply rate no longer reads "100% replied" above reviews that still need a reply.** With 996
of 1000 reviews answered, the panel rounded to 100% while listing the four outstanding ones directly
beneath. It also reported 0% when a small number had been answered. As everywhere else in the app, 100%
now means none outstanding and 0% means none answered.

A business with no reviews at all still reads 0%, not 100% — there is nothing to have replied to.

## v4.99.12

**The weekly report no longer contradicts itself.** Two percentages in the report were rounded in a way
that could produce nonsense in a single sentence — "996 messages this week — 100% of all customer volume"
while naming that account the busiest of several, and "100% of the 1000 customers who messaged this week
had contacted you before; 3 reached out for the first time." Both now follow the same rule as the rest of
the app: 100% means all, 0% means none.

The week-on-week volume change is untouched and can still exceed 100% — if your messages tripled, "up
200%" is the right answer.

**Your branch names keep their capitalisation.** The report's opening line lower-cased everything it
quoted, so an account called "Depilex DHA-2 WhatsApp" appeared as "depilex dha-2 whatsapp" in the one
sentence most likely to be forwarded to a manager.

## v4.99.11

**WhatsApp's own account no longer sits in your list of waiting customers.** WhatsApp sends occasional
one-way notices from an official account you cannot reply to. That account was being counted as a customer
waiting for an answer — and since replying is impossible, it never went away. On the machine this was found
on it had been "waiting" for 26 days. On a busy branch that is one extra; on a branch that is otherwise
caught up, it is the entire number, and you would go looking for a customer who does not exist.

**Photo messages show as "Photo" instead of a wall of characters.** When a customer's last message was an
image, the preview in your needs-reply list showed the image's raw encoded data —
`/9j/4AAQSkZJRgABAQAAAQABAAD…` — rather than anything readable. Around 3% of previews were affected. They
now read "Photo". Ordinary text is untouched, including messages that happen to start with a slash or the
word "data".

Both corrections also apply to data already saved on your machine, so they take effect as soon as you
update rather than waiting for the next sync.

## v4.99.10

**"SLA met" no longer reads 100% when replies missed the target.** The same rounding problem fixed for the
caught-up percentage in v4.99.9 was also present in your SLA figure — 499 replies inside your target and
one outside is 99.8%, which displayed as **100%**, with the breach still counted in the reply total right
beside it. It also reported 0% when a small number of replies had met the target.

As with caught-up, 100% now means no breaches and 0% means none met, with everything else shown as 1–99%.
The daily SLA trend follows the same rule. All four places in the app that turn a count into a percentage
now share one piece of code, so this cannot drift apart again.

Nothing else in the response-time figures changed: the median, the 90th-percentile, "answered today" and
the week-on-week arrows were all checked and were already correct.

## v4.99.9

**"100% caught up" now means nobody is waiting.** The caught-up percentage was rounded, so an account with
996 of 1000 chats handled — 99.6% — displayed as **100%**, complete with a green tick, directly beside
"4 awaiting" on the same card. Two numbers on one card disagreed, and the reassuring one was the wrong
one. The same rounding also reported 0% for an account that had handled a small number of chats.

100% is now reserved for genuinely nothing outstanding, and 0% for genuinely nothing handled; everything
in between shows 1–99%. The figure can now be up to a point pessimistic, but it will never tell you that
you are finished when you are not. The whole-business percentage follows the same rule: it only reaches
100% when every account has.

**The trend sparkline no longer disagrees with the Analytics chart.** The small 7-day chart on each
account card grouped messages by UTC date, while every other daily figure in the app groups by your local
date. If you are five hours ahead of UTC, everything that arrived between midnight and 5am was counted
against the previous day — so today's bar read low every morning, and the card and the Analytics page
showed different histories for the same account.

## v4.99.8

**An account the app can't read now says so, instead of looking quiet.** Until now, a branch with nothing
to report and a branch the app had stopped being able to read looked exactly the same on the command
centre — both showed "no activity". Those need opposite responses from you: one is good news, the other
means you have lost sight of that branch and customers may be waiting without you knowing.

Cards for an unreadable account now say "can't read this account — click Re-sync", in the same colour used
for anything else needing attention, with the recovery steps in the tooltip. Screen readers announce which
account it refers to. A location made up of several accounts flags if *any* one of them can't be read,
because its totals are then incomplete.

The warning only ever appears after a read has genuinely been attempted and failed — it is never guessed
at from an account simply having no messages, and it clears itself as soon as a read succeeds. An account
that hasn't been read yet, such as just after launch, is not flagged.

## v4.99.7

**One odd conversation can no longer wipe out an account's whole reading.** When the app read your chat
list, a single conversation coming back in an unexpected shape — a date arriving as a number instead of
text, say — threw away *every* conversation in that read, not just the odd one. The account then showed as
having no activity, which for a branch with customers waiting is the worst possible thing to get wrong
quietly. The scraper side already skipped bad conversations one at a time; the app side now does the same,
and notes in the log how many were skipped.

**A change in WhatsApp's data no longer quietly changes what "waiting for a reply" means.** If the
information the app relies on to tell whether you have replied goes missing, it falls back to using unread
badges instead. That fallback is deliberate — it keeps a number on screen rather than showing nothing —
but unread is a weaker signal, because opening a chat on your phone clears it even though nobody replied.
That substitution used to happen invisibly; it is now recorded in the log so it can be spotted and fixed.

## v4.99.6

**When an account can't be read, that now leaves a trace.** Reading an account has two routes: a fast one,
and a fallback used when the fast one fails. The fallback recorded nothing at all — no log entry, no
status — so an account that had stopped reporting entirely produced no evidence anywhere. The fast route
had always recorded its failures; the fallback now does too, including the case where a scan finishes but
finds no conversations, which is what a change on WhatsApp's side looks like.

**Known limitation, worth being clear about:** on screen, an account the app cannot read still looks the
same as an account that is simply quiet — both show "no activity". The numbers themselves are not
affected: an unreadable account is left out of your caught-up percentage rather than counted as perfect,
so it cannot flatter your figures. But if a branch shows "no activity" and you expected traffic, check the
log or click Re-sync. Telling these apart on screen is still to come.

## v4.99.5

**A damaged data file no longer disappears without trace.** The same weakness fixed for the settings file
in v4.99.4 also affected the file holding your marked-handled and snoozed chats, and the one holding your
KPI trend history. If either became unreadable, the app quietly started over with an empty one — nothing
in the log, and the damaged file was not kept, so there was nothing left to recover from. For the
marked-handled file that means every chat you had closed out reappears as waiting for a reply.

Both files are now kept aside as `.corrupt-….bak` next to your data, and the problem is written to the
log. All three data files now behave the same way, through shared code, so they cannot drift apart again.

## v4.99.4

**If your settings file can't be read, that now gets recorded.** When the settings file is damaged — a
half-finished write, a backup tool holding it open — the app falls back to factory defaults and carries
on. That part was working, and the unreadable file was already kept aside as a `.corrupt-….bak` so
nothing was destroyed. What was missing is that the message saying so was written in a way that gets
stripped out of the released build, so it appeared nowhere at all. Testing this on a real settings file
showed local AI switching itself off, "ask before updating" turning itself off, the account memory limit
reverting to unlimited, and one location losing its response-time target and opening hours — all
silently. The reset is now written to the log file, and a file that is locked rather than damaged no
longer stops the app from starting.

**Known limitation:** the app still does not *tell you on screen* when this has happened. If your
settings ever look like they have reset themselves, check the log and look for a
`settings.json.corrupt-….bak` file next to your settings — your previous values are in it. An on-screen
notice is still to come.

## v4.99.3

**An account that has stopped reporting now says so in plain English.** The warning on an out-of-date
account card read "stale — right-click the account → Refresh WebView, then Re-sync". "WebView" is an
internal term, and the line was long enough to be cut off mid-instruction inside the card. It now reads
"out of date — click Re-sync", with the full recovery steps in the tooltip. Screen readers now announce
which account the warning belongs to, which they previously did not.

Third-party notices now list every dependency the app ships, and the developer documentation was
corrected where it disagreed with the code.

## v4.99.2

**The command centre no longer blames the wrong branch for the oldest waiting customer.** The summary
line under the headline showed the longest wait next to an account name — but the name it showed was
whichever account had the *most* customers waiting, not the account the longest wait actually belonged
to. Because the two sit side by side, it read as one statement. On real data it claimed a 75-day-old
customer was at a branch whose own card said its longest wait was 50 days.

The longest wait is now labelled with the account it belongs to, the busiest account is labelled
separately as "furthest behind", and both are measured over the same time window the account cards use —
previously the headline and the cards measured over different windows and could disagree even about the
same account.

**Adding an account now tells you what that channel actually does.** The platform list showed six
channels as if they were equivalent, when only WhatsApp and WhatsApp Business produce oversight metrics
and Google Business produces review metrics. Picking Messenger or Discord created an account that worked
as a browsing tab but never appeared on the dashboard, with nothing explaining why. Each channel now
describes what it delivers before you add it, and channels that are not measured say so plainly. The
Google entry also stopped describing its review scraping as "planned" — that shipped some time ago.

## v4.99.1

**Closing the app no longer loses your work when one file can't be saved.** On shutdown the app saves
seven things: analytics, triage, chat snapshots, response times, contact history, your marked-handled and
snoozed chats, and KPI trends. They were saved as a single all-or-nothing step, so if the very first one
failed — a file locked by a backup tool, a full disk, a permissions problem — every remaining one was
skipped and the app still closed as if nothing had happened.

The visible effect was chats you had already marked handled coming back the next morning, snoozes
expiring early, and gaps in response-time history and trend charts. Because which items survived depended
on which file failed first, it looked like the app was just being flaky rather than a specific bug.

Each item is now saved independently, so one failure can no longer discard the others, and the names of
anything that failed are recorded so the app can tell you your data may be out of date.

## v4.99.0

**Custom URL accounts now load.** A Custom URL account opened to a blank page and stayed there. The
navigation guard kept its per-account list of allowed sites in a lookup that could silently lose its
entry, after which it fell back to the built-in platform list — which contains WhatsApp, Google,
Telegram, Messenger, Discord and Instagram, so every built-in account carried on working and only Custom
URL accounts broke. Each account now carries its own list directly, and the guard also stops logging a
scary "blocked navigation" warning for the blank page every WebView starts on.

**"Mark as done" is now a real button on every waiting customer.** Some customers send the last message
and simply don't need an answer, and there was no visible way to close those — the action existed, but
only behind an unlabelled "…" on the dashboard, and not at all in the per-account view. Every waiting row
now has a **Done** button, with snooze on its dropdown. As before, done isn't permanent: the conversation
comes straight back if that customer sends something new, and snoozes expire on their own.

**The dashboard stopped repeating the other pages.** The overview charts, the activity graph and the
review-health panel each have their own section now, so the dashboard's copies were a second thing to
maintain and a second thing to disagree with the first. The dashboard is what needs attention right now;
underneath it, three cards link to Analytics, Reviews and Reports, each carrying the one number that says
whether it's worth opening.

**The account leaderboard shows a number that means something.** It ranked accounts on a blended score
that subtracted a backlog penalty from the on-time rate — which pushed every account to 0% whenever
on-time was genuinely low, so the whole list read "0%". It now ranks and shows the real **on-time reply
rate**, numbered 1–5, with the backlog beside it instead of buried inside it. It has moved to Analytics,
alongside a new **Messages by Account** ring.

## v4.98.0

**The dashboard gains the overview row from the new design.**

Below your command center there's now:

- **Overview** — message volume across the last 7 days, with the busiest day highlighted.
- **Top Performing Accounts** — your accounts ranked by a score combining how often they reply on time
  with how big their current backlog is. Accounts the app hasn't measured enough replies for are left
  out rather than shown at a flattering 100%.
- **Message distribution by account** — a ring showing which accounts your messages actually come from.

**Response time and SLA met now show how they've changed** versus the previous period, alongside the
existing Messages/day change. A falling response time shows green because that's an improvement — the
arrow direction alone doesn't decide the colour.

Everything already on the dashboard is untouched: the waiting-customers headline, account cards,
needs-reply list, mark-handled and snooze, AI notes, and Re-sync all work exactly as before.

## v4.97.0

**The Analytics page, redesigned.**

Analytics is now a real dashboard instead of a single chart:

- **Four KPI cards** — Messages, Response Time, Replies (15m) and SLA Met — each with its change versus
  the previous period. A drop in response time shows green; a drop in raw message volume shows neutral,
  not alarming red.
- **Messages Over Time** — a bar chart with the busiest day highlighted and labelled.
- **Average Response Time** and **Replies Within 15 Minutes** — trend charts with a shaded fill.
- **SLA Performance** — a ring showing met vs missed, with anything the app genuinely can't time counted
  separately as "no SLA" rather than being quietly scored as a pass or a fail.
- A **period picker** (this week / 30 days / 90 days) and **Export** to CSV.

The existing activity patterns section (hour of day, day of week, month, heat map) is unchanged and still
sits below, so nothing you were using has gone away.

## v4.96.0

**Groundwork for the redesigned dashboard — the charts and the numbers behind them.**

The first step toward the new design: the reusable chart building blocks and, more importantly, the data
shaping they need. No screen looks different yet; this is the foundation the new Dashboard, Analytics and
Reports pages are built on next.

- **Delta badges that mean the right thing.** A "12% vs last week" chip now colours by whether the change
  is *good for that metric*, not by its arrow — response time falling shows green, raw message volume
  falling shows neutral (not alarming red).
- **Honest chart data.** New calculations that were missing: percentages that add up to exactly 100, a
  three-way SLA split that counts un-measurable channels as "no SLA" rather than faking a pass or fail, a
  "top performing accounts" ranking that won't crown an account we haven't synced yet, and per-day
  "replies within 15 minutes" trends.
- **A clearer type scale** so cards read label → value → headline instead of jumping straight from small
  text to one big number.

Everything here is covered by unit tests. The visible redesign lands in the following updates.

## v4.95.0

**A real left navigation: Analytics, Reviews and Reports are now their own sections.**

The sidebar used to list only your accounts. It now has navigable sections above them:

- **Analytics** — message volume and activity patterns (hour of day, day of week, month, heat map,
  week-over-week), previously reachable only by scrolling the dashboard.
- **Reviews** — Google Business review health on its own page, with a proper empty state when no Google
  account is connected.
- **Reports** — the business report as a browsable page rather than a dialog, with the period picker and
  Markdown/CSV export. It renders from the same builder as the dialog, so the two can't disagree.

The app also **reopens on whichever section you were last using** instead of always starting on the
dashboard, and all three sections are reachable from the command palette (`Ctrl+K`).

Your accounts, the scope switch, location groups, right-click menus, badges, and the notification and
settings buttons are all exactly where they were.

*Under the hood: "which screen is showing" used to be three separate true/false flags copied across four
files, including one left over from a feature that had been deleted. It's now a single value, so future
sections are a small change rather than a risky one.*

## v4.94.0

**Merges the API-modernization stream (v4.88–v4.93) with the Phase-5 channel-capability work.**

This is the first release since v4.87.0, so it carries everything from six intermediate versions:

- **Fast WhatsApp reader** — reads WhatsApp Web's live in-memory copy of your chats instead of its
  encrypted saved copy. Message previews for **every** waiting customer (82–88% of all chats, verified
  live) rather than only the ~60 drawn on screen, and a reply you send from your phone clears the
  "waiting" flag without a manual Re-sync. Falls back automatically if WhatsApp changes internally.
- **Faster refresh and honest status** — waiting counts refresh roughly every 25 seconds instead of 90.
  Accounts that aren't healthy show a status chip (*Starting*, *Stale*, *Scan QR*, *Failed*); healthy
  accounts show none, so a badge always means something.
- **Custom URL tabs are a real browser** — editable address bar, and **Save site** to keep the page
  you're on as its own account. Non-web addresses are refused, and typing something that isn't a URL is
  never forwarded to a search engine.
- **Per-channel capabilities** — each channel now declares what it can honestly contribute to oversight,
  so a platform is only measured once it ships the adapter backing that claim. Google is modelled as a
  *reviews* channel (Google Business Messages shut down in 2024), and Meta channels are constrained to
  aggregate-only reads because opening a thread there sends the customer a read receipt.
- **Housekeeping** — ~850 lines of orphaned code removed after a full reference audit; the README is now
  a product README and this changelog holds the version history.

## v4.93.0


**The fast WhatsApp reader now works. It didn't before.**

v4.88.0 introduced a reader that pulls from WhatsApp's live in-memory copy of your chats. Testing it
against real logged-in accounts showed it was **finding the wrong thing** — it located a small
look-alike list of 1–8 items instead of your actual chat list, produced nothing usable, and quietly fell
back to the old reader every single time. The safety net worked exactly as designed (your numbers were
never wrong), but none of the promised benefit was reaching you.

Two causes, both now fixed:

- It was reading WhatsApp's module *index* rather than loading the modules themselves, so it never saw
  the real data.
- It gave up scanning after 12,000 modules; WhatsApp Web ships about 16,400.

Measured on live accounts after the fix:

| | Before | After |
|---|---|---|
| Chats read per account | 0 (fell back) | ~850 |
| Phone numbers resolved | — | ~100% |
| Message previews | ~60 chats (old reader) | 82–88% of all chats |

Preview text fills in over the first minute while an account finishes syncing — names, phone numbers and
waiting-counts are correct immediately.

Also removed a connection-status feature from the reader that never worked and that nothing used.

## v4.92.0


**Dead-code removal. No behaviour changes.**

A reference audit found roughly 850 lines reachable from nothing: a second, divergent copy of the
chat-navigation flow (the live one was elsewhere), a chart helper whose chart had been removed, an
executive-insights builder with no caller, and several helpers kept alive only by their own tests. All of
it is gone, along with four now-pointless test files and two documentation pages that credited deleted
code for features something else provides.

Verified end-to-end: both projects build with zero warnings, 105 targeted tests pass, and the packaged
installer was installed and launched successfully over an existing multi-account profile.

## v4.91.0


**Silent failures are now visible.**

Two blind spots closed:

- **Session status chips on account cards.** An account could previously show "connected" while its
  numbers had quietly stopped refreshing. Accounts that aren't healthy now carry a chip — *Starting*,
  *Stale*, *Scan QR*, or *Failed* — with a tooltip saying what to do about it. Healthy accounts show
  **no** chip, deliberately: a badge on every card is wallpaper, a badge on one card is a signal. A
  location card shows its **worst** account, so a signed-out branch account can't hide behind its
  healthy siblings.
- **Settings → Data now names the live WhatsApp reader.** The fast reader (v4.88.0) falls back to the
  older one on its own, by design — losing previews is better than losing metrics. But a silent fallback
  is an invisible one, so Settings now reports whether it's active, on how many accounts, and when it
  last read successfully. There's also a switch to force the old reader if you're diagnosing something.

## v4.90.0


**Browse and save any site.**

A Custom URL tab already had Back / Forward / Reload / Home, but its address was a read-only label — you
could only ever see the URL the account was created with. Now:

- **The address bar is editable.** Type an address, press Enter, and the tab navigates there.
- **"Save site"** adds the page you're currently on to your sidebar as its own account, named after the
  site, with its own isolated sign-in. It asks first, so you can't add one by accident.

Real service tabs (WhatsApp, Google Business, Telegram, …) intentionally **don't** get this — they stay
pinned to their own site by the navigation guard, so an address bar there would only ever produce a
blocked navigation and a confusing dead end.

Two deliberate refusals, both to keep the app's "nothing leaves your machine" promise honest:

- Typing something that **isn't** a web address is rejected with an explanation. It is *not* forwarded to
  a search engine — that would ship whatever you typed off the machine.
- **Non-web addresses are blocked** (`file:`, `javascript:`, `data:`, `ftp:`, …). These tabs hold live
  signed-in sessions; `file:` would expose your disk to a page and `javascript:` is how script gets
  smuggled into someone else's site.

## v4.89.0


**Faster refresh, and an honest per-account status.**

Two changes that build directly on v4.88.0's in-memory reader:

- **Waiting counts refresh about every 25 seconds** (was 90). The new reader is cheap enough to run that
  often. If any account has fallen back to the older reader, the app keeps the whole cycle on the slower
  cadence rather than hammering the expensive one.
- **Each account shows a status chip** — *Live*, *Starting*, *Stale*, *Scan QR*, or *Failed*. Previously
  an account could show "connected" while its numbers had quietly stopped updating; that now reads
  **Stale**, with a plain-language explanation of what to do about it.

Under the hood, every channel now reports through one normalized event type instead of each part of the
app reaching into each scraper — which is what makes the Telegram, Messenger and Google review channels
straightforward to add later.

## v4.88.0


**Message previews for every chat, and a faster read on replies you sent from your phone.**

The app used to build its oversight numbers from the copy of your chats WhatsApp saves to disk. That copy
has two problems: the message text in it is **encrypted**, and it **lags** — a reply you send from your
phone can take a while to appear. To get preview text at all, the app had to read the chat rows WhatsApp
had drawn on screen (about 60 of them), so any customer further down your list showed a blank preview.

This release reads WhatsApp Web's **live, in-memory copy** of your chats instead — the same data the page
is rendering right now. That copy is already decrypted and always current, so:

- **Every waiting customer shows their actual message**, not just the ones near the top of the list.
- **A reply sent from your phone clears the "waiting" flag quickly**, without a manual Re-sync.
- Re-sync is faster, because it no longer needs to reload each account to harvest previews from the page.

This is additive and reversible. If WhatsApp ever changes its internals, the app **automatically falls
back** to the previous method rather than losing your numbers, and Settings → Data shows whether the new
reader is active. It remains strictly read-only — the app still never sends, replies, or marks anything
read on your account.

*Technique adapted from the open-source `wppconnect/wa-js` and `whatsapp-web.js` projects (both Apache-2.0),
which read the same in-page data. No third-party protocol library is used and nothing leaves your machine.*

## v4.87.0

- **Click-to-focus root cause, found and fixed.** Clicking a waiting customer has been "flaky, works sometimes" since v4.75, and every fix in between (v4.76/v4.78 name-vs-number search term; v4.79 oscillation) was a guess at the wrong layer. v4.84–v4.86 added a breadcrumb trace to app.log instead of guessing again. It settled it in three clicks: focus clicked the **correct** row every time (`want` phone == clicked title, saved *and* unsaved), reported success — and **no conversation opened** (`opened=<no-main-pane>`).
- The cause: **WhatsApp's chat rows don't respond to `element.click()`.** A synthetic click dispatches only a `click` event; the row's React handler wants the full pointer/mouse sequence a real mouse emits. So the code was clicking into the void and declaring victory — for six versions. `umRealClick` now dispatches `pointerdown → mousedown → pointerup → mouseup → click` on the title span (React listens at the document root and routes by target, so firing on the deepest node, not the row, is what reaches the handler). All three focus click-sites (rendered row, verified search result, top result) route through it.
- The search term was never the variable — neither name nor number was ever going to work through a click that did nothing. The verification read-back was hardened too (reports the composer box as well as the header, so a stale header selector can't masquerade as "no chat opened").
- Checks: `node`-run assertions that `umRealClick` fires the exact five-event sequence (and that a plain `.click()`, the old path, would not), plus the adapter script parses clean.

## v4.83.0

- **Review rows parse correctly — built against a live DevTools dump, not guesswork.** v4.82.0 showed the *location* as the reviewer, left the address/stars/age/`more_vert` inline in the text, and rendered the star glyphs as tofu boxes. The dumped card's real shape:
  ```
  0 "Depilex DHA-2 Islamabad"           <- location header: name…
  1 "Jinnah Boulevard, Islamabad"       <- …and address, on EVERY card
  2 "Anjum Afzal"                       <- the reviewer
  3 "×5 5 days ago"               <- stars AND age share ONE line
  4 "I had an excellent experience… More"  <- text, TRUNCATED by Google
  5 "reply"  6 "Reply"  7 "more_vert"
  ```
  The meta line is now the anchor: reviewer = the line directly above it (drops the header at any size), text = everything below. That line is why the old `^…$` age regex matched nothing.
- **Stars come from icon-font glyphs, not text or aria.** The page has *no* rating aria-label (its only ones are "Open review options"/"Review options"). Rating = the leading run of the first codepoint (`U+E838` = Material filled star), so a 3-star reads 3 — counting glyphs would read 5 every time, since all five slots are always rendered.
- **Full text now needs a click:** Google truncates long reviews in the DOM, so `__umGRExpand` clicks the "More" expander once per load, scoped to the cards actually read. If a build ignores the synthetic click the text stays truncated and the `... More` is stripped to an ellipsis.
- Check: `node UnifiedMessenger.Tests/Scripts/check-google-review-parse.js` — extracts the shipped JS out of the C# constant and runs it against the verbatim dumped card plus 1-star / rating-only / expanded / layout-drift cases.

## v4.82.0

- **Click a pending review → scrolls to it and highlights it; rows show the full review text, stars and age.** Google's review manager gives reviews **no individual URL** — they aren't addressable — so "open the exact review" means finding the card on the page: `FocusReviewAsync` navigates to /reviews if needed, re-bumps rows-per-page (a fresh load resets to 10), matches the card by reviewer name with a fall back to the Reply-button ordinal, then `scrollIntoView` + a 5s outline. ~12s retry window, mirroring `ConversationFocusHelper` (cold webview / merchant-view hand-back).
- **Card boundary is now found by action-button count, not character count.** The old climb took the smallest ancestor with 25–700 chars — so a review over 700 chars matched no ancestor and read as *empty*, which is why full text never worked. It now climbs to the largest ancestor still holding only that review's own Reply/Edit button.
- Extraction is best-effort by nature (Google exposes no stable per-review hooks); every field degrades independently and the Reply/Edit counts remain the reliable signal.

## v4.81.0

- **Google star rating + true review total:** each Google Business card now shows its real rating and lifetime review count (e.g. `4.6 ★ · 239 reviews · 100% replied (50 on this page)`). Neither exists on `business.google.com/reviews`; both live on the Search merchant view, so a background scrape (every 6h, on the manual/nav-allowed refresh only) reads the rating from its `Rated 4.6 out of 5,` aria-label and the total from the `239 Google reviews` body text, then navigates back to the reviews page. The replied % stays explicitly labelled as page-scoped rather than implying it covers every review.
  - Parse gotcha worth keeping: that page's `innerText` runs the two together (`"4.6239 Google reviews"`), so a bare `([\d,]+)` before "Google reviews" swallows the rating's decimal digit — it yields **6239**, not 239 (and `4.81,234` → 81234). The regex anchors on the rating to split them.

## v4.80.0

- **Reviews refresh on their own:** `ReviewHealthPanel.RefreshAsync` was only ever called from `RunDashboardResyncAsync`, so a review you'd already replied to kept showing as pending until a manual Re-sync. The panel now refreshes on load and every 5 minutes while the dashboard is open, passively (`window.__umGRAllowNav` blocks navigation on the auto path, so it never steals a visible tab).

## v4.78.0

- **Saved contacts searched by number, not name:** v4.76 started resolving saved names, which made `__umFocusConversation` search by the name — flaky (formatting/status noise) — while unsaved contacts kept searching by number (reliable). Focus now prefers the phone digits as the search term whenever a number is available (`term = phoneDigits.length >= 8 ? phoneDigits : name`); the saved-name row that comes back is verified by `umRowIsTarget`'s name check or the top-result fallback. Name is used only when there's no number. Removed the temporary v4.77.1 nav/focus diagnostic logging.

## v4.77.0

- **Focus falls back to the displayed number:** for an `@lid` chat whose contact-store phone map missed, `ContactPhone` came back empty, so focus had no searchable term and never searched. `__umFocusConversation` now, when `contactPhone` is empty/short and the name is a number (not letters), searches by the digits in `customerName` — the real number WhatsApp shows as the row title. So unsaved `@lid` numbers open again.

## v4.76.0

- **Saved contact names resolved (root fix for both display + focus):** `buildLidPhoneMap` now also builds a name map from the contact store (`name` → `verifiedName` → `pushname` → `shortName`, whichever exists — missing fields just skip, no regression), and the scan uses it so a saved `@lid` contact carries its real name. `OversightThreadEnricher` no longer forces the display to `"+<phone>"` when a real name exists — it prefers the name. Net: the needs-reply list shows "Muzzamil Naaz", and `__umFocusConversation` searches by that name (verified match, no full-number-search loop). Runs per-account, so each account resolves names from its own contact store.

## v4.75.0

- **Saved-contact focus no longer loops:** searching by number returns the contact shown by its **saved name** (no digits in the row), so `umRowIsTarget` never verified and the retry loop kept re-typing/clearing the search. `__umFocusConversation` now, after a precise full-number search (≥10 digits) with no verified row, clicks the **top result** — WhatsApp lists the matching contact/chat above any message-text hits, so it's the target. Fixes the flicker-loop and opens saved contacts. (Resolving the saved name for display + name-based search is the next step.)

## v4.74.0

- **Click-to-focus reaches `@lid` chats (the real fix):** the resolved phone (`ContactPhone`) is now threaded from the needs-reply click through `OpenInstance` → `InstanceNavigationRequest` → `ConversationFocusHelper` → `__umFocusConversation`. Focus previously only had the `@lid` privacy JID (not a real number), so it couldn't search — `term` was empty and it opened the inbox. It now searches WhatsApp by the resolved phone digits and verifies the result row before clicking, so `@lid`-with-a-known-number chats (which is what the real numbers in the list are) open correctly. Nameless `@lid` with no resolved phone remain unfocusable (nothing to search) — but those are dropped from the list entirely (v4.69).

## v4.73.0

- **About logo renders (real fix):** relative `ms-appx` `<Image Source="Assets/…">` doesn't resolve in this unpackaged app (no XAML `<Image>` in the app rendered), so the logo was blank even as a PNG. `AboutPage` now loads `icon-master.png` from its physical path via `ApplicationPaths.TryResolveIconMasterUri()` → `BitmapImage(new Uri(file://…))` in code-behind — the same file-path mechanism that already renders profile avatars and the tray icon.

## v4.72.0

- **About logo renders:** the hero logo was blank — a multi-frame `.ico` doesn't decode in a plain `<Image>` (it only works as the window `ImageIconSource`). Switched to the 1024×1024 RGBA `Assets/Branding/icon-master.png` master (transparent, renders reliably), shown at 112px with no backing tile.
- **Removed the "Free forever" badge** from the About hero (kept "100% local" and "No cloud").

## v4.71.0

- **Parallel Re-sync (Part A):** `RunResyncAsync` reloads + probes accounts through a bounded concurrency window (3 at a time) instead of strictly sequentially. Everything stays on the UI thread (WebView2 is UI-affine) — the awaits interleave, so the browser process runs the per-account scans concurrently and the wall-clock drops roughly by the concurrency factor. The progress bar advances as each account finishes (order-independent) and the ETA benefits from the more linear progress.
- **Background analytics refresh (Part B):** message-count analytics now refresh on their own. `BackfillSyncManager.SchedulePeriodicAnalyticsRefresh` runs *only* the message-aggregate scan (the separate `__umMsgAgg` global — it can't clobber the oversight snapshot scan), throttled to every 8 min per connected WhatsApp account, guarded against overlapping a full backfill or another refresh. Wired into the 90s `OversightAlertMonitor` tick, so the activity graph keeps up with new messages across all chats without a manual Re-sync. The live DOM observer still updates the open chat instantly.

## v4.70.0

- **Reliable click-to-focus (#1):** `ConversationFocusHelper` retry window widened from ~2.5s (5×500ms) to ~11s (16×700ms). A cold/just-switched WhatsApp webview needs several seconds to restore its session and render the chat list before `__umFocusConversation` can find or search for the target; the old window expired first, so the account opened, showed "loading", then gave up. Warm accounts still focus on the first attempt.
- **Live awaiting refresh (#2):** `OversightAlertMonitor` poll interval cut from 3 min to 90s, so the command center reflects new activity on its own (the dashboard already re-renders every 20s) without a manual Re-sync. The scan is a bounded chat-store read, so the cadence stays light.
- **Re-sync ETA (#2):** the progress line now shows an approximate "~time left", computed from elapsed time vs. progress, once past the quick reload phase.
- **Reviews click-through (#3):** already wired — the "N to reply" chip and each pending review row open that account's Google reviews page (`OnOpenReviewsClick` → `OpenInstance`); it benefits from the same wider focus window.
- **About screen redesign (#4):** a hero card with the app logo, name + version, local/no-cloud/free badges and an accent update button, plus "What it does" and checkmarked "Key features" cards. Uses the reliably-decoding `AppIcon.ico`.

## v4.69.0

- **Anonymous `@lid` contacts dropped from oversight:** a `@lid` privacy chat with **no** entry in the lid→phone map **and** no real name (empty, "New message", or a name that's just the `@lid` digits) is skipped in the scan. WhatsApp exposes no way to identify or open these, so they were non-actionable noise showing as fake `+<lid-digits>` numbers. `@lid` chats that resolve to a phone or carry a name are kept — real, reachable customers on WhatsApp's newer addressing.

## v4.68.0

- **No modal error on unfocusable chats:** `ShellNavigationCoordinator` no longer shows the blocking "Could not open conversation" dialog when focus fails. Some chats genuinely can't be auto-located (WhatsApp `@lid` privacy contacts with no name/number), and the account already opens on its inbox — a fine fallback — so interrupting with an error every time was wrong. The `InstanceNavigationFailed` event still fires for any future non-modal listener.

## v4.67.0

- **Self-chat excluded from oversight:** the "Message yourself" chat is keyed by your own number (a plain `@c.us` chat), so it passed the customer filter and could appear as awaiting. The scan now reads this account's own WID from WhatsApp Web's `last-wid-md` localStorage entry (e.g. `923262104455:95@c.us`), strips the device suffix, and skips the chat whose number matches — so your self-chat never counts as a customer awaiting a reply.

## v4.66.0

- **Verified click-to-focus (safety fix):** `__umFocusConversation` no longer clicks the first search result. It only clicks a row it can verify is the target — visible-title **phone digits match** (@c.us) or a **real contact name match** — for both the rendered-row and search paths. A nameless `@lid` privacy id has neither, so it is never searched (searching it matched unrelated message text and once opened the self/Notes chat); focus returns false → the account inbox opens instead of the wrong chat. `@lid` JIDs are treated as non-phone ids, not searchable numbers.

## v4.65.0

- **Deleted (recalled) messages no longer stay "awaiting":** the scan reads `data-icon="recalled"` from the rendered chat-list row / harvested preview, so a customer's deleted last message clears even when WhatsApp's persisted `lastMessage` is absent (throttled background webview). Threads through both the DOM hint (`umBuildDomChatHints`) and the preview harvest into the `lastRevoked` guard.
- **Click-to-focus works for off-screen and unsaved chats:** current WhatsApp Web sidebar rows carry no `data-id`, so `__umFocusConversation` now drives the chat **search box** (`input[aria-label="Search or start a new chat"]`, a React-controlled input) to render the target, then clicks the top result on the focus-helper's retry. Saved on-screen chats still take the fast title path.

## v4.64.0

- **"Needs reply" is direction-based, not unread-based:** the oversight snapshot now reports the same awaiting number the dashboard uses (`OversightSnapshotReader` reads back through `OversightChatSnapshotService.TryGetWindowed`), driven by the last message's `fromMe` direction (+ sticky-awaiting + mark-handled overrides) rather than WhatsApp's unread badge. Unread is per-device read-state, so two linked devices disagreed and a chat read-but-not-replied on the phone wrongly cleared; direction is message content, so installs converge.
- **WhatsApp official/system account (`0@c.us`) excluded:** its one-way notices no longer count as an awaiting customer chat, nor inflate the message analytics.
- **File downloads work like a browser:** a `DownloadStarting` handler + relaxed nav guard (`blob:`/`data:` no longer cancelled) let received WhatsApp media/documents save with WebView2's built-in download UI.
- **"Check for updates" moved to About** (next to the version); the manual install-when-available path is unchanged.
- **Tests always run the Release build:** `Directory.Build.props` defaults the repo to Release, so a bare `dotnet test`/`dotnet build` never produces a stale Debug binary.

## v4.59.0

- **New vs returning customers (Weekly report):** a new insight and at-a-glance line — *"12 new · 34 returning customers this week"* with the returning-customer rate. A local `ContactHistoryStore` records the first and last time each customer contact was seen per account (identity is the phone number when known, so saved/unsaved dedupe to one person; groups/status/broadcast are excluded). It's gated on ≥1 week of history so it doesn't misreport every contact as "new" right after install. Fully local, retention-bounded (180 days).

## v4.58.0

- **Bento dashboard layout (Phase C):** on wide windows (≥1360px) the **Activity patterns** and **Reviews** panels render **side by side** rather than stacked, using the horizontal space instead of a long vertical scroll. Below that width they reflow to a single full-width column, with an animated transition. The command center stays full-width above.
- **Motion & consistency (Phase D):** the bento panels animate on entrance and reflow; KPI tiles and the briefing strip now share the same 10px corner radius as the cards for a consistent card family.
- *Part 2 of the UI/UX modernization in `docs/ux-modernization-plan.md` (Phases C + D). Empty-state sweep, settings/dialog coherence and sidebar density follow.*

## v4.57.0

- **Command-center hero (Phase B):** the command center opens with one large, colour-coded status line — **"You're all caught up"** (green) or **"N customers are waiting for a reply"** (red) with the oldest wait, the account furthest behind, and a **Review now** button. It answers the one question you open the app for in ~5 seconds, instead of a row of equal-weight tiles with nowhere for the eye to land.
- **One banner, not four:** the digest, backlog, weekly-report and define-locations notices used to stack above the accounts. Now **at most one shows** (highest priority first) and the rest fold into a **"+N more"** count — so the accounts aren't pushed below the fold.
- **Dark-mode fix + design tokens (Phase A):** brand colours are now **theme-aware tokens** (`ThemeDictionaries`). Section headers previously used a hard-coded near-black that was nearly invisible on dark Mica — they now lighten correctly. Metric values and section headers also step up in size for a clearer type scale.
- *This is part 1 of the UI/UX modernization in `docs/ux-modernization-plan.md` (Phases A + B). Bento layout, card depth/motion, and the empty-state sweep follow in later releases.*

## v4.56.0

- **One-click local backup & restore (Settings → Data & Privacy):** back up your settings, accounts, message analytics, response-time history, KPI trend, oversight snapshot and custom account icons to a single `.zip` — fully local, nothing leaves the machine. **Restore** replaces the current data and prompts a restart. The WebView2 sign-in sessions (huge, machine-bound) and Ollama models (re-downloadable) are deliberately excluded, and restore is guarded against zip-slip and unrecognised archives.

## v4.55.0

- **Business-hours-aware response times:** set a location's working hours (Settings → Workspaces) or turn on Quiet hours, and the response-time / SLA clock **pauses outside those hours** — a customer who messages at 11 PM and is answered at 9 AM counts as a fast reply, not a 10-hour one. Falls back to raw wall-clock when no hours are configured.
- **AI-narrated report headline:** the Weekly report can open with a one-sentence, encouraging summary phrased by your **local Ollama model** (aggregate facts only — never customer names or message text; 12s timeout, degrades silently to the deterministic summary). Off unless local AI is enabled.
- **Save report as image:** a **Save as image (.png)** button on the Weekly report renders the summary + insights + trend to a shareable PNG. Alongside the existing Save (.md) / Export (.csv).
- **Weekly-report reminder:** a once-a-week, dismissible banner in the command center nudges you to review the business report. Fully local — **no OS scheduled task** (the app already runs continuously in the tray). Toggle in Settings → Notifications; opening the report resets the weekly clock.

## v4.44.0

- **Smarter AI shift briefing (#33/#34/#36):** the briefing now adds an **end-of-day projection** ("on pace for ~N today"), an **anomaly flag** ("busier than usual"), and a **ranking rationale** (the account furthest behind + its caught-up %). Deterministic heuristics with a local-AI swap when Ollama is on.

## v4.43.0

- **AI shift briefing (#25):** a one-line, whole-business "where to focus first" summary under the KPI band — deterministic heuristic always, swapped for a local-AI line when Ollama is on (aggregate counts only; account names but never customer names/text).
- **Week-over-week trend (#37):** the Activity patterns panel now shows this-week-vs-last-week message volume + the busiest weekday, derived from the on-device activity history.

## v4.42.0

- **Google Business review-health (Phase 4):** a new dashboard **Reviews** section scrapes each Google Business account's live reviews page for **reviews awaiting a reply** (the actionable signal) and **reply rate** on the loaded page. Refresh on demand. (Google exposes no aggregate rating/total on the manager reviews page, so those aren't shown.)

## v4.41.0

- **Custom account icons (expanded):** right-click an account → **Change icon** to choose a social-media brand logo (WhatsApp, Telegram, Instagram, Facebook, Messenger, X, TikTok, YouTube, LinkedIn, Discord, Pinterest, Reddit, WeChat, Google), a general icon, **import the account's profile photo**, or **upload an image from your PC**. Reset to initials anytime.

## v4.40.0

- **Command-center redesign:** at-a-glance KPI band (caught up · awaiting · messages/day · busiest window), redesigned account cards (avatar, status %, full-height status rail, awaiting pill, in-card AI strip), info-styled dismissible digest, single-scroll dashboard.
- **Activity patterns graph:** one filterable chart — Hour of day / Day of week / Month — with account + range filters, peak highlight, and a plain-language insight line. Reads an on-device activity-history log (retained ~400 days; fully local).
- **Durable oversight snapshot:** the live dashboard (caught-up %, awaiting list, counts) now persists to disk, loads instantly on launch with an "Updated …" stamp, and re-sync updates incrementally instead of starting blank. Analytics history merges (never wipes/double-counts) on re-sync.
- **Custom account icons:** right-click an account → **Change icon** to pick a social-media brand logo (WhatsApp, Telegram, Instagram, Facebook, Messenger, X, TikTok, YouTube, LinkedIn, Discord, Pinterest, Reddit, WeChat, Google — via a bundled Font Awesome Brands font), a general icon, or **import the account's profile photo** from its live session. Reset to initials anytime. Shows in the sidebar and dashboard cards.
- **Bug fixes:** removed a stray floating `Ctrl+D` tooltip (suppressed auto-generated accelerator tooltips); **fixed account names vanishing** after adding an account (the sidebar reused cached rows whose label references were cleared on rebuild — rows are now recreated so titles/status/badges stay correct); the Change-icon dialog no longer gets occluded by an open account's WebView.

## v4.34.0


- **The real cause of the freezes: a registry semaphore re-entrancy deadlock.** Every instance mutation — Remove, Move up/down, Rename, Set location, Mute, Memory tier — does `await _gate.WaitAsync()` and then looked up the instance via the public `FindById`, which itself did a synchronous `_gate.Wait()` on the **same** non-reentrant `SemaphoreSlim`. Holding the gate and re-acquiring it = instant permanent deadlock that froze the whole app (and was also why the registry tests "hang" per AGENTS.md). Fixed by giving in-gate callers a lock-free `FindByIdNoLock`. A regression test now drives all eight mutators in sequence under a 10s cap. *(v4.33's WebView2-timeout hardening still stands as defense-in-depth, but this deadlock was the freeze.)*

## v4.33.0


- **Instance context-menu freeze fixed (especially "Remove instance").** Removing an instance disposes its WebView2, and the teardown awaited `TrySuspendAsync()` on the UI thread with **no timeout** — on a busy/loading WebView that await could never complete, hanging the UI thread and freezing the *whole* app (so every other context-menu action you tried afterward also looked stuck). Two fixes: (1) disposal now **closes the WebView directly** without the pointless pre-close suspend; (2) **every WebView2 operation now has a 12-second timeout** (`WebViewUiAwaiter`) — a wedged op becomes a recoverable, logged error instead of a permanent freeze. This covers Remove, Refresh WebView, account switching, and the permanent-delete profile wipe. The non-WebView actions (Move, Rename, Mute, Set location, Memory tier) never touched WebView2 — they only appeared stuck because a hung Remove had already frozen the app.

## v4.32.0


- **Removed the dormant OCC / Work Queue subsystem.** Retired as a destination in v4.27.0 and with its SLA logic harvested into the command center in v4.31.0, the kanban/triage/branch-filter subsystem was deleted: **43 files / ~5,400 lines** — the OperationsCommandCenter control + partials, KanbanColumnBoard, WorkQueuePage, the `Occ*` filter/view-mode/state services, presenters, view-models, the branch pill bar, and 8 OCC tests; plus the Work-Queue navigation (ShowWorkQueueAsync, the Ctrl+Shift+Q shortcut, the sidebar Work Queue button, and the OCC command-palette/nav-event handlers). The **shared** SLA/triage engine (`ThreadData`, `BusinessHoursCalculator`, `OperationalThresholds`, `MessageTriageService`, `ThreadRegistryService`) is kept — it feeds the command center's "N late" metric. A few `Occ`-prefixed *utilities* that the live analytics/personal-dashboard depend on (`OccDateRangeFilterHelper`, the `OccQueueFilter`/`OccViewMode` enums) were kept as well. 83 tests green.

## v4.31.0


- **The real business-hours SLA is now on the cards (P1-A).** MASTER-PLAN §8's centerpiece — reply-latency measured within each location's working hours — was computed in the rollup but then thrown away in favour of the unread-based "caught up %". Each card now also shows a **"N late"** sub-metric (next to urgent/dropped): open conversations past their business-hours reply SLA (`ThreadData.IsSlaBreached` + per-location `BusinessHoursCalculator`). It's independent of the caught-up %, so responsiveness — not just unread state — is finally visible, and it shows 0 when there's no thread data.
- **OCC decision (P1-B):** the dormant Operations Command Center stays retired; its valuable SLA logic (which lives in shared services, not the kanban UI) is harvested into the command center rather than deleted. Documented in `docs/remaining-work.md`.

## v4.30.0


- **WCAG 1.4.1 coverage finished (P1-C).** The shape-distinct status glyph (✓/⚠/⨯) was only on comfortable-density cards. It now also appears on **compact cards** (where the % is hidden, so status was previously colour-only) and a warning glyph precedes the count on **Needs-reply rows** — status is never conveyed by colour alone anywhere.
- **Sticky-awaiting safety valve (P1-D).** v4.26's sticky-awaiting could, in theory, keep a chat "awaiting" forever if an outbound reply was never observed (no DOM hint, no persisted last message). A chat can now only be carried as awaiting via inheritance while its last activity is within **7 days**; past that an unconfirmed-clear is allowed through, so it can't get permanently stuck. A genuinely-waiting chat keeps getting fresh awaiting reads and is unaffected. (Regression test added.)

## v4.29.0


- **Workspace sidebar redesign.** A cleaner, more functional account rail (research-backed: clear hierarchy, channel cues, density, collapsible groups):
  - **Collapsible location groups** — each location sub-header (e.g. "DHA-2") now has a **chevron + account count** and can be collapsed/expanded (click or keyboard); collapse state persists across refreshes and only applies in the expanded rail.
  - **Channel-aware row subtitles** — each account's second line now shows its **channel** ("WhatsApp", "Meta Business Suite", "Google Business", "Discord"…) instead of a repeated "Connected · syncing". Real problems still surface ("Signed out — tap to reconnect", "Connection error"); transient connecting/syncing is conveyed by the status dot's colour.
  - **Tighter density** so more accounts fit without scrolling.
  - The full sidebar contract (navigation events, badges, health dots, accessibility, compact icon-rail, context menus) is preserved — purely additive/visual.

## v4.28.1


- **Command center no longer shows "No professional accounts yet" on startup** while WhatsApp's first IndexedDB history scan is still running. It now reads **"Syncing accounts — reading each account's local history…"** when oversight accounts exist but haven't reported data yet, and only says "no accounts" when there genuinely are none.

## v4.28.0


- **New embed channels — Discord, Meta Business Suite, Instagram.** "Add account" now offers these alongside WhatsApp / Google Business / Telegram / Messenger / generic. They were missing, so trying to add (e.g.) a Discord or Meta Business Suite account fell back to **WhatsApp** — the instance then loaded WhatsApp Web. Each new channel is embed-only (own isolated session, branded accent, no oversight scraping yet).
- **Google Business "browser not supported" fixed.** Only Discord previously got a desktop user-agent; every other embed used WebView2's default UA, which Google/Meta reject. All embed channels (Google Business, Meta, Messenger, Telegram, Discord, Instagram, generic) now send a clean desktop **Chrome UA**. WhatsApp keeps its default UA (the scraper depends on it). *Note:* Google's sign-in may still resist embedded browsers (their anti-embedding is aggressive); the UA fix removes the blanket "unsupported browser" block.
- *Heads-up:* instances created before this (named "Meta Business Suite"/"Discord" but stored as WhatsApp) won't auto-correct — remove and re-add them on the proper channel.

## v4.27.1


- **Embed channels no longer clutter the command center.** A *professional* Google Business / Telegram / Messenger / generic instance has no WhatsApp chat store to scan, so it would show in the oversight cards stuck at "syncing…" forever. The command center (and the "Needs reply" list) now include only oversight-capable platforms (WhatsApp family). Embed channels stay fully visible and usable in the sidebar — they just don't appear as oversight cards.

## v4.27.0


- **"Needs reply" — the Work Queue, merged into the Dashboard.** The command-center segmented control gains a third mode (**By account ∣ By location ∣ Needs reply**). "Needs reply" is a single **flat, cross-account list of every customer awaiting a reply, worst-first** (most unread, then longest-waiting), each row a click-through straight to the live chat. It's derived entirely from the same oversight snapshot that powers the per-card accordion — no manual drag-to-status, no drift, and fully consistent with the read-only stance (a row just navigates you to the chat to reply by hand). Respects the date window and compact density.
- **Standalone Work Queue (kanban OCC) retired** as a sidebar destination — its purpose now lives in "Needs reply." The page and OCC code remain intact and dormant (still reachable via Ctrl+Shift+Q / command palette), so the change is reversible. *Why:* a manual kanban duplicated the Dashboard's awaiting data, fought the app's passive/derived philosophy, and sat at the wrong altitude for an owner (a doer's tool, not an overseer's).

## v4.26.1


- **Embed channels now appear in the sidebar.** Adding a Google Business (or Telegram / Messenger / generic URL) account left it addable and visible in the Work Queue but **invisible in the sidebar** — so it could never be opened, and therefore "never loaded." The sidebar was gated on a WhatsApp-only check (`IsPlatformModuleEnabled`) that's really the "participates in WhatsApp scraping pipelines" gate. Split it: WhatsApp-only stays for backfill/adapter/analytics, and a new `IsSidebarVisible` (any addable platform) drives sidebar visibility. Embed channels now show and open normally. (4 regression tests across the embed platforms.)

## v4.26.0


- **Removing an instance no longer crashes** with *"the application called an interface that was marshalled for a different thread."* The teardown touches WebView2 (COM/STA) and UI-coupled services, so it must run on the UI dispatcher thread; it's now pinned there via `UiThreadRunner` (a plain `ConfigureAwait` isn't enough — WinRT awaitables resume on thread-pool threads regardless).
- **Moving an instance up/down no longer hangs the app.** The sidebar menu rebuild used an incremental reconciliation that could re-insert a cached row still parented at another index — WinUI mishandles re-parenting inside the same panel and wedged the layout pass. The rebuild now detaches and re-adds in order (flicker-free at this list size).
- **Opening a chat no longer counts as "replied."** Caught-up % is direction-first now: a chat is "awaiting" when the last message is **not from us**, using WhatsApp's persisted message direction first and the rendered-row direction next; the unread marker (which clears the instant you open a chat) is only a last resort. A new **sticky-awaiting** rule keeps a chat marked awaiting until an outbound reply is actually observed, so opening an off-screen chat can't silently flip it to "caught up." (3 regression tests.)

## v4.25.1


- **Cleaner AI insight strips:** the on-device model's output is now sanitized harder before it reaches a card. Previously a sentence ending in a quote (e.g. `…respond immediately." Next action steps: …`) slipped a verbose run-on and a stray quote into the strip. The sanitizer now cuts at the first sentence/clause boundary (`. ! ? ;`) regardless of a following quote, strips interior quotes, and enforces a hard word/character cap (the small model routinely ignores the prompt's length limit). Three regression tests added.

## v4.25.0


- **WCAG 1.4.1 — non-color status cue:** each command-center card now shows a shape-distinct status glyph (✓ on track / ⚠ needs attention / ⨯ behind) next to the caught-up %, so health is communicated by **shape, not colour alone**. The glyph carries an accessible name and tooltip. Closes the §9 "colour + icon + text (never colour alone)" principle for the L0 cards (comfortable density).

## v4.24.0


- **Shell modernization (closes the v4.24.0 increment of the UI/UX plan):**
  - **Title-bar scope selector:** the account-scope switch (All ∣ Professional ∣ Personal) moved out of the sidebar and into the title bar, per the §9 shell spec. It still appears only when both scopes have accounts, persists across sessions, and re-renders the rail immediately. The scope state stays owned by the sidebar; the title-bar control drives it through a small public API (`WorkspaceSidebar.SetScope` / `ScopeSelectorStateChanged`), so the rail's render logic was not disturbed.
  - **Title-bar AI toggle:** a one-click **AI** toggle in the title bar mirrors `AppSettings.EnableLocalAi` — flip on-device AI insight strips on/off without opening Settings. It stays in sync if the same setting is changed from Settings → AI, and degrades gracefully to heuristics when off or when Ollama is unavailable.
  - **Compact sidebar by default:** fresh installs now open with the 56px icon rail (`SidebarPinnedExpanded` defaults off); the title-bar pin button expands it. **Existing users keep their persisted expanded/compact preference** — the new default only applies to brand-new installs.

## v4.23.0


- **Shell IA foundation:** core state and dialog infrastructure for the oversight-foundation branch:
  - `ShellViewState.WorkQueue` — new enum case; `WorkspaceSidebarHelper`, `WorkspaceSidebarViewModel`, and `MainWindowViewModel` all track work-queue selected state correctly so the sidebar selection ring follows navigation.
  - **SetLocationDialog** — `IsProfessional` accounts can now be grouped under named locations via the context-menu "Set location…" entry; existing locations auto-populate the editable combo.
  - **ConfirmPermanentDeleteDialog** — safety confirmation before permanent instance removal (replaces an inline `ContentDialog` build in `ShellController`).
  - **AutoUpdateDialog** — prompt shown by `GitHubUpdateService` when a newer installer version is detected; user can install now or defer.
  - **PinToTaskbarDialog** — one-time nudge (respects `HasPromptedPinToTaskbar` setting) to pin the app for quick access.
  - **MainWindow event-handler refactor:** all inline lambdas in `AttachShellHandlers` / `DetachShellHandlers` are now named methods so the detach pass actually removes the correct delegate (previously the detach was a no-op because lambda identity doesn't match).
  - **Sidebar drag-reorder removed:** OLE drag-in-ScrollViewer causes a WinUI freeze; the drag loop code and `_isDragging` guard have been removed. The `InstanceReorderRequested` event stub is preserved with `#pragma warning disable CS0067` for future re-wiring.
  - **ScopeFilterCombo compact-mode fix:** the scope filter combo was shown unconditionally in compact sidebar mode; it now follows the same `_isCompact` guard as other labels.

## v4.22.0


- **Command-center visual modernization:** three coordinated improvements to make the dashboard closer to the designed target:
  - **Vertical card layout:** each account card now shows a colored avatar circle (initials + account accent color), a large bold caught-up %, and the sparkline stacked naturally rather than as a fixed-width horizontal row.
  - **Bar-chart sparklines:** the 7-day activity trend is now a bar chart (colored vertical bars, rounded tops) instead of a line polyline — more readable at a glance and color-matched to each account's health status.
  - **Urgent + dropped sub-metrics:** `UrgentCount` and `DroppedCount` were already computed in the oversight engine but never surfaced in the UI. They now appear as compact "N urgent / N dropped" labels under the % when non-zero.
  - **Jump button on the needs-attention banner:** when urgent customers are waiting, the banner now shows a "Jump" button that navigates directly to the most critical account's WebView.
  - **"Define locations" CTA:** when no workspace profiles are configured and the dashboard is in per-account mode, a one-line prompt offers a direct link to the Workspace Management settings section.
  - **Segmented grouping control:** the "By account / By location" toggle switch is replaced by two adjacent toggle buttons that read as a segmented control.
  - **Insight strip dark restyle:** the AI/heuristic insight strip uses a dark neutral surface (consistent regardless of alert severity) with an amber ✦ badge — severity is already communicated through the % color in the card header.

## v4.21.0


- **Telegram + Meta Messenger embed channels (Phase 5 — embed slice):** "Add account" now offers **Telegram** (`web.telegram.org`) and **Messenger** (`messenger.com`) as branded channel options, each loading in its own isolated WebView session with a per-platform accent colour. Same embed-slice model as Google Business (v4.20.0) and generic web page (v4.19.0): the channels are fully usable for manual reading and replying, but **no adapter scraping** yet — conversation metrics (unread/awaiting) are not yet surfaced in oversight. Each will have its own adapter when a live logged-in account is available to tune the DOM reader against. Meta Messenger carries higher maintenance risk (Meta actively fights automation) so the adapter scope is passive read-only only.

## v4.20.0


- **Google Business reviews channel (Phase 4 — embed slice):** "Add account" now offers **Google Business**, a branded channel that loads your Google Business reviews console (`business.google.com`) in its own isolated session — reviews one click away alongside your messaging accounts. **Scope note:** this is the *embed* slice. Automatic review-metric scraping (star rating, % responded, unanswered count surfaced in oversight) is the planned next step — it needs a live, logged-in Google Business account to build and tune the DOM reader against, so it ships separately rather than as unverified code. For now the channel routes to the no-op adapter (no oversight metrics).

## v4.19.0


- **Generic web-page instances (Phase 3):** "Add account" now offers a **Web page** platform — enter any http/https URL and it's monitored in its own isolated WebView tab (own profile/session), just like a messaging account. No adapter scraping and **no oversight metrics** (it routes to the no-op adapter), so it's a lightweight way to keep a dashboard, booking page, or web tool one click away. The plumbing (custom-URL field, no-op adapter, generic chrome CSS) was already present; this registers the `generic` platform so it's selectable and no longer collapses to WhatsApp.

## v4.18.0


- **Command-center filter + density (Phase 3 — scale):** a **filter box** in the command-center toolbar narrows the cards to accounts/locations whose name matches as you type (in By-location view, a location shows if its own name matches — all members — or only the members that match). A **Compact / Comfortable** toggle switches to denser rows (tighter padding, smaller %, sparkline and freshness label hidden) so a multi-location owner with many accounts can see more at once. No data changes — purely how the existing oversight rows are filtered and laid out.

## v4.17.0


- **Local-AI insight strips (Phase 2):** when **Settings → AI** is enabled and the on-device Ollama runtime is reachable, each "needs attention" strip is re-phrased by the local model (`phi3:mini` by default) into a natural one-line assessment + next step, marked with a small **✦ AI** tag. It's **fully on-device** — only aggregate counts (waiting/unread/oldest-wait/caught-up %) are sent to the local model, never customer names or message text. Generation is background, cached per account by a state signature, and serialized so a burst of accounts doesn't hammer the runtime. If AI is off, still loading, or unreachable, the strip shows the instant **heuristic** line from v4.15.0 — so it never blocks or regresses.

## v4.16.0


- **Idle-session reaper (track C — lifecycle/memory hardening):** the WebView concurrency cap was only enforced when a *new* account was opened, so briefly-visited accounts stayed live and held RAM indefinitely. A 1-minute timer now closes any non-visible session that's sat idle past `IdleSessionReapMinutes` (default 20). **Professional accounts are exempt** — they stay live so background oversight keeps reading them — and the **visible** account is never reaped. Closing a session doesn't sign it out (the profile's on-disk data persists); it reloads, still signed in, on next open. Set the minutes to 0 to disable. Complements the existing per-instance LRU cap, memory tiers, low background memory target, and 90s stale-adapter recovery.

## v4.15.0


- **Command center insight strips (track B):** any account that needs attention now shows a one-line, plain-language summary under its health row — e.g. *"Needs attention — 5 customers are waiting on a reply · 3 unread · oldest 2 hrs ago."* The strip is **amber** when the account is still mostly caught up and **red** when it's falling behind; fully caught-up accounts stay quiet (no strip). It's a **deterministic, on-device heuristic** — instant, no cloud, no API, no AI runtime required, so it always works at zero cost. (Optional local-AI enhancement can layer on top later.)

## v4.14.0


- **Command center visual polish (track A):** each account is now a proper **card** (rounded border, surface background) with a **status-colored accent bar**, a **large prominent caught-up %**, a 15px account name, and clearer awaiting labels ("needs reply" for read-but-unanswered chats instead of "0 unread").

## v4.13.2


- **Groups/broadcasts excluded from oversight:** the replied-based "awaiting" introduced in 4.13.1 wrongly counted internal team groups (e.g. "Team Anfal", "Daily Branch Status") and broadcasts as awaiting a reply. Oversight now skips `@g.us` / `@broadcast` / `@newsletter` / status chats — only 1:1 customer conversations count.
- **Clean message previews:** the sidebar preview scrape now targets the message-text span and strips icon-token noise (`ic-imagePhoto`, `wds-ic-readYou`, `ic-push-pin`).
- **Better unsaved-contact names:** broader title extraction (primary cell + title attribute) so unsaved 1:1 chats show their number/name more often instead of "Unsaved contact".

## v4.13.1


- **"Awaiting" now means not-replied, not just unread:** a chat where the **customer had the last word** counts as awaiting even after you open/read it. Derived from the last-message **direction** (the sidebar's sent-tick), falling back to the unread marker only when the chat isn't rendered. Fixes "it says caught up even though I haven't replied."
- **Phone numbers for unsaved contacts:** 1:1 chats with no saved name now show the number from the sidebar (was "Unsaved contact").
- **No more accordion flashing:** the command center skips its card rebuild when nothing changed (render change-detection), so the 20s auto-refresh no longer makes the lists flicker.

## v4.13.0


- **Command center is the home surface (L0):** the Dashboard now *is* the command center (full width), with Personal Overview in a collapsible Expander.
- **Work Queue (L1):** the Operations Command Center moved to a dedicated **Work Queue** page with its own sidebar button (`Ctrl+Shift+Q`), header status, and refresh; its branch-filter / lane-focus / urgent-queue navigation commands route here.
- **Workspace Management in Settings:** a "Workspace management" section with a live summary and an "Open workspace manager" button (still reachable via `Ctrl+K`).
- **Guided cold-start onboarding:** a 4-step first-run wizard (Welcome → Add account → Set locations → Hours/SLA) with per-step skip, then optional follow-up dialogs. Hardened so a wizard hiccup never crashes startup or nags on every launch.

## v4.12.4


- **Sidebar drag-reorder removed:** dragging a row inside the scrolling menu reliably froze the app (a WinUI drag-in-ScrollViewer issue that three targeted fixes couldn't resolve). Drag is disabled (`CanDrag=false`, drop target off). **Reorder accounts via the right-click "Move up / Move down" menu** (added in 4.12.3) — reliable and freeze-free.

## v4.12.3


- **Real drag-freeze cause fixed:** the sidebar navigated to an account on **`PointerPressed`**, so the instant you pressed to start a drag it kicked off a heavy WebView switch on the UI thread → freeze. Navigation now happens on **`Tapped`** (a click without a drag), so dragging no longer triggers a switch.
- **Reliable Move up / Move down:** the account right-click menu gains drag-free reorder via `MoveInstanceAsync`, so repositioning always works regardless of drag.

## v4.12.2


- **Drag-reorder hang fixed:** after the v4.12.1 crash fix, a drag could still freeze the app because frequent connection-status updates (accounts "Connecting…/syncing") called the sidebar's `Refresh` *during the live drag*, restructuring `MenuStack` and removing the dragged row out from under the OLE drag loop. The sidebar now tracks an `_isDragging` flag (set on `DragStarting`, cleared on `DropCompleted` and before the deferred reorder) and **skips the structural rebuild while a drag is in progress** — doing only safe content updates, then restructuring once the drag ends. Context-menu actions verified wired end-to-end.

## v4.12.1


- **Drag-reorder crash fixed:** dragging a sidebar account to reposition it crashed natively because the reorder rebuilt the menu — removing the dragged element — *synchronously inside the drop event*. The reorder is now **deferred to the next dispatcher tick** so the drag-drop operation completes first. Both handlers are also exception-guarded.
- **Same class fixed on the OCC kanban board:** its drag-over accessed `DragUIOverride` without a null check and fired transfer/re-render events synchronously in the drop — now null-guarded, exception-safe, and deferred.

## v4.12.0


- **Shell IA (step 3) — location rail:** right-click a professional account → **"Set location…"** to assign it a location (pick an existing one or type a new name; "Clear" to remove). Accounts sharing a location now appear under a **location sub-header** in the sidebar (single-account locations stay flat so the rail isn't cluttered) — and they already roll up together in the command center's By-location view. New lightweight `UpdateInstanceBranchKeyAsync` (metadata only, no session reload).

## v4.11.1


- **Startup-crash hotfix:** the new scope-switch ComboBox fired its `SelectionChanged` during `InitializeComponent` (from an initial `IsSelected`), which ran the sidebar render before services were ready and crashed startup ("Cannot create instance of type WorkspaceSidebar"). The initial selection is removed and the handler is guarded until the sidebar's first real refresh.

## v4.11.0


- **Shell IA (step 2) — scope switch:** when both Professional and Personal accounts exist, the sidebar shows an **All / Professional / Personal** selector that filters the account list to one scope (persisted). Hidden for single-scope setups so it never hides your only accounts.

## v4.10.0


- **Shell IA (step 1) — scope-grouped sidebar:** the account list now splits into **Professional** and **Personal** sections (when both exist) instead of one flat "Active accounts" list, making the Personal/Professional scope first-class in navigation. A single-scope setup keeps one clean header. Foundation for the location rail and scope switch.

## v4.9.3


- **Audit fixes:** By-location accordions now keep their expanded/collapsed state across the 20s auto-refresh (instance rows already did; locations didn't). The IndexedDB scan is now serialized per instance, so the background monitor and a manual Re-sync can't clobber each other's shared result.

## v4.9.2


- **"Since you were last here" digest (A):** once per session, the command center summarizes what's waiting — *"Since Jun 18, 9:14 AM: 7 new awaiting reply · 21 total across 2 accounts · oldest since…"* — using a persisted last-seen timestamp. (`OversightChatSnapshotService.BuildDigest`.)
- **Hardened chat-store read (B):** the IndexedDB scan watchdog now allows 20s (was 8s) so a busy account's `getAll` over thousands of chats completes instead of timing out into "syncing…".
- **Configurable alert threshold (C):** Workspace management (Ctrl+K) now has an **"Alert when awaiting reply reaches N"** setting (0 = off, default 5); the background monitor reads it each pass.

## v4.9.1


- **Custom date range:** the command-center window selector adds **"Custom range"**, revealing **From/To** calendar pickers. Caught-up % and the awaiting list are then scoped to chats active in that range (To is inclusive through end-of-day). `OversightWindow.Custom` + `windowEndUtc` plumbed through the snapshot queries.
- **More robust message preview:** the awaiting-list glimpse now scrapes the sidebar's secondary cell with broader selectors and falls back to matching by chat **title** when the row `data-id` doesn't line up with the chat id — so previews show for more chats.

## v4.9.0


- **Proactive awaiting-reply alerts:** a background monitor re-reads each connected professional account's unread snapshot every ~3 minutes and raises a **desktop toast** when an account's awaiting-reply count crosses a threshold (default 5) — edge-triggered so it won't spam. This also keeps the command-center numbers fresh between manual re-syncs. (`OversightAlertMonitor` + `OversightSnapshotReader`.)
- **Message glimpse in the awaiting list:** each waiting chat now shows a one-line preview of its last message (scraped from the sidebar, since WhatsApp Web doesn't persist `lastMessage` in the chat store), so you can triage who to answer first without opening each chat.

## v4.8.9


- **Header and awaiting list can no longer disagree:** previously an account whose chat-store read hadn't landed showed thread-based numbers in the header ("21 awaiting reply") while the accordion — driven only by the unread snapshot — was empty. Now an account with no chat data reads **"syncing…"** with a matching empty list, so the headline always reflects the actual waiting customers.

## v4.8.8


- **Click-through focus fixed:** opening a chat from the awaiting list now matches the sidebar row by its **`data-id` (JID)** rather than the visible title — so chats whose internal id never appears in the title text (especially WhatsApp `@lid` privacy ids) focus correctly instead of failing with "could not focus the requested chat".
- **Honest contact labels:** only real phone ids (`@c.us`) render as a `+number`; WhatsApp privacy ids (`@lid`) show "Unsaved contact" instead of a fake 15-digit "number".

## v4.8.7


- **Readable names in the awaiting list:** unsaved WhatsApp contacts (which the chat store titles generically as "New message") now show the **phone number derived from the chat JID** (e.g. "+92332…"), so every waiting customer is identifiable.

## v4.8.6


- **Awaiting-reply list is now an inline accordion** under each account card (not a popup): expand a row to reveal the waiting customers (name + unread, worst-first); click one to open that chat. Header click no longer navigates away, and expanded rows stay open across the auto-refresh.

## v4.8.5


- **"Awaiting reply" is now click-through:** clicking the count opens a flyout listing the actual customers waiting (name + unread count, worst-first), scoped to the date window and aggregated across a location's accounts. Click any entry to jump straight into that WhatsApp conversation. The snapshot now keeps each chat's JID + name for this.

## v4.8.4


- **Exact "N awaiting reply" count** next to each account's caught-up % — the number of chats with unread customer messages (not yet responded to) within the selected date window. Replaces the stale thread-based urgent/dropped columns with the actionable number that matches the metric.

## v4.8.3


- **The date filter now works on the caught-up metric.** The chat-store snapshot keeps each chat's last-activity time, so Today / Last 7 days / All time scope the % to conversations *active in that window* (e.g. "of the chats active today, how many are caught up"). An account with no chats active in the window reads "no activity" rather than a stale number.

## v4.8.2


- **Cleaner command center:** removed the now-inert date-window selector (caught-up % is a live signal, so the window didn't change it) and relabeled the headline to "caught up".
- **Resilient first-load probe:** the IndexedDB scan now self-settles via a watchdog and the Re-sync probe retries, so an account whose WhatsApp Web is still loading no longer shows a hard timeout — it resolves on a later pass.

## v4.8.1


- **Trustworthy on-time = "caught up %":** the command center now derives each account's headline number from **WhatsApp's own unread marker**, read directly from the chat store in local IndexedDB (chats with no unread customer message = caught up). This needs no message history and no fragile name matching, so it reflects reality even when the app's reconstructed thread list is stale — fixing the misleading near-0% readings.
- **Why:** WhatsApp Web (multi-device) keeps only a small recent cache in the `message` store and does not persist per-chat `lastMessage`, but `unreadCount` is reliable for every chat. Reading the `chat` store with a single bounded `getAll` also avoids the long-cursor read-transaction hang that the `message` store caused.
- **Manual "Re-sync history"** button refreshes the snapshot on demand; the regular startup backfill keeps it current. Also fixes a WebView2 plumbing bug (ExecuteScriptAsync does not await promises) that made the IndexedDB read silently return nothing.

## v4.8.0


- **Command center is now the default landing tab**, with auto-refresh (20s) and per-row 7-day activity sparklines.
- **Date-windowed on-time** (Today / Last 7 days / All time, default Today): responsiveness is measured over conversations active in the window — including messages that arrived before the account was connected today — while older open conversations are surfaced as carried backlog ("from history") instead of saturating the number.
- **Per-account location rollup:** By-location groups each account into exactly one location (no more split accounts) and never leaks a raw branch id / instance GUID as a location name.
- **Robust backfill from IndexedDB:** history is read straight from WhatsApp Web's local `model-storage` (stable chat JIDs for every conversation, no DOM walking), replacing the bounded 3-chat DOM scroll. **Reconciliation** migrates legacy title-keyed threads to their stable JID and marks conversations whose last message is from you as **answered**, so on-time reflects what was actually replied. `OversightWindow` + `ReconcileConversationKey` (new unit tests).

## v4.7.0


- **Oversight redesign foundation (master plan Phase 1):** a new **Command center** dashboard tab showing per-account / per-location health (on-time %, urgent, dropped, freshness) sorted worst-first, with a needs-attention banner, By-account↔By-location toggle, and collapsible location accordions revealing member accounts. **Workspace Management** (`Ctrl+K → Manage workspaces`) sets per-location SLA targets + business hours (the SLA clock pauses outside working hours). **Drill-down:** click an account row to open its WhatsApp view. Backed by `OversightRollupBuilder` + `OversightService` (11 new unit tests). See `docs/MASTER-PLAN.md`.

## v4.6.0


- **P1 UX pass (UI/UX audit):** KPI strip now sits **above** the date-range/volume card (work surfaces sooner); the empty volume panel shows a **"Sync message history" CTA** instead of a dead end; the Live/Historical control has an explicit **"View mode"** label; thread cards add **non-color SLA glyphs** (⚠ breached / ⏱ approaching) for WCAG 1.4.1; and the card action reads **"Open chat →"**. All five P1 items shipped and verified.

## v4.5.0


- **SLA metric integrity (UI/UX audit P0-3):** Backfilled/historical threads are no longer counted as SLA breaches — the SLA clock applies only to threads observed live after connect. Added an **at-risk** warning window (≥50% of the threshold) and a **carried-over-from-history** count, so the OCC headline numbers reflect the real live workload instead of reading "all open exceed SLA". Decision recorded: the app stays on WhatsApp Web and **does not use Meta/WhatsApp APIs**.
- **CI asset guard:** the build now fails if runtime assets (`Assets\AppIcon.ico`, branding) are missing from output, preventing the class of bug behind the v4.4.0 tray crash.
- **Empty-state copy:** clearer, directional guidance on the message-volume panel.
- See `docs/ui-ux-research-and-recommendations.md` for the full audit and the sequenced remainder.

## v4.4.0


- **Launch-stability hardening:** fixed three startup/early-runtime crashes — a filter-chip null-reference during OCC XAML load, a taskbar-pin WinRT call that is unavailable in unpackaged builds, and a fatal tray-icon load when bundled assets were missing.
- **Asset packaging fix:** `AppIcon.ico` and brand wordmark images are now copied to the publish/install output (`CopyToOutputDirectory`); the sidebar wordmark and tray icon render correctly.
- **Update integrity:** installer verification now performs full Authenticode policy validation via `WinVerifyTrust` (chain + trust, not signature-presence only), with an optional publisher pin and existing SHA-256 sidecar check.
- **Installer path fix:** `installer.iss` / `installer-arm64.iss` read publish output from `bin\<Platform>\Release\...`, preventing stale XBF/DLL packaging.

## v3.7.0


- **Settings-only Ollama:** Lite installer (~66 MB); no embedded Ollama zip. Runtime downloads on Settings › AI enable with size disclosure and progress UI.
- **Wave 0 UX honesty:** Thread cards show heuristic previews and source badges (Heuristic / AI / Analyzing…) instead of misleading "Awaiting AI" copy.
- **Local Ollama AI:** Settings › AI section (enable toggle, download runtime, endpoint, model picker, test connection, pull progress); optional OCC header chip (AI ready / AI offline).
- **Inference pipeline:** Heuristic-first triage with bounded AI enrichment for top urgent live threads via OllamaSharp (gated until runtime is running).

## v3.4.0


- **WhatsApp startup backfill (P0?P3):** Re-wired `BackfillSyncManager` + `WhatsAppBackfillProvider` after connect; IndexedDB candidate collection with unread/recent/all modes; conversation+day dedupe store; triage enqueue + `RecordBackfillInbound` + thread registry timestamps.
- **P1 metadata:** Message-store daily sent/received aggregates (no decryption); sidebar snapshot ingress.
- **P2 scroll-back:** Open-chat history chunk collection; OCC backfill status caption (`UmBrandTealDarkBrush`).
- **P3 deep backfill (MVP):** Opt-in bounded sidebar walk (max 3 chats); full async automation deferred.
- **Settings:** Startup backfill toggle, mode, max chats, recent window, deep backfill opt-in.

## v3.3.0


- **Phase 10+ audit completion:** Personal Overview binds ViewModel `ObservableCollection`s directly (list virtualization restored); high-contrast theme support via system detection; cross-column kanban drag updates thread status and persists to `triage_v2.json`.
- **OCC UI polish:** Metric cards, thread cards, kanban, message-volume chart, and workspace sidebar token pass (uncommitted polish merged).

## v3.2.1


- **Startup fix:** Adapter script preload before WebView2 COM calls during `WarmAll` startup (cross-thread registration); rebuild installers for installed users.

## v3.2.0


- **Ultimate audit remediation:** Persist triage, thread registry, and kanban display order to `triage_v2.json`; doc reconciliation; OCC keyboard reorder (`Alt+Up/Down`, `Escape`).
- **Dead code removal:** Global hotkey service, legacy multi-platform connection handshake profiles, unused `AwaitingLocalAi` enum.
- **UX & ops:** Command palette thread search, first-run Personal vs Professional onboarding, HTTPS-only WebView navigation, default startup warm mode `VisibleOnly`.
- **Tests:** Triage persistence round-trip + kanban keyboard reorder unit tests.

## v3.1.5


- **UI hyper-loop polish:** Design-token pass across Operations Command Center, Personal Overview, kanban, message-volume chart, metric/thread cards, and workspace sidebar; shared scroll-offset preservation for list refresh stability.
- **Token cleanup:** Command palette modal scrim, notification feed typography, and sidebar compact padding wired to theme tokens.

## v3.1.4


- **Hyper-loop audit fixes:** Stop WhatsApp telemetry from double-counting analytics, ignore orphan branch keys in OCC pills, guard OCC date-range picker races and unload leaks, reuse message-volume chart geometries, and clear telemetry timers on adapter dispose.
- **Tests:** Two regression tests for branch-key collection and telemetry analytics isolation.

## v3.1.3


- **Full branding refresh:** Gradient app icon plus UNIFIED MESSENGER wordmark on About and sidebar; brand blue accent tokens (#1B75BB?#2E3191).
- **Audit fixes:** Removed dead copilot hotkey registration, fixed CI benchmark gate, refreshed UiSmoke OCC probes.

## v3.1.2


- **Updated branding:** Gradient four-bubble app icon applied across shell, tray, toasts, About page, and installers.

## v3.1.1


- **Startup fix:** Light/Dark theme no longer crashes launch when applied before the main window is created.

## v3.1.0


- **Dashboard overhaul:** OCC date-range filtering, message-volume trend chart, deeper WhatsApp telemetry ingress.
- **Sidebar UX:** Compact status labels, WhatsApp-focused instance list, improved truncation and tooltips.
- **Workspace purge:** Removed legacy multi-platform adapters, Ollama/AI stack, and obsolete tests/docs.
- **534** unit tests (x64, Release); trimmed UiSmoke harness (sidebar, OCC, Personal, settings, notifications).
