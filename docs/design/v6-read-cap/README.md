# The WhatsApp read cap: a read that stops at its limit says so

Design for roadmap §5 item 10 (the WhatsApp read cap). Drawn 2026-11-07 before anything is built; nothing in
`v6/` changes until the owner approves these boards. The boards are built on the Front Desk render library
(`../v6-front-desk/lib.js`, `app.css`, `more.css`), same labels as the app, same invented customers, the
owner's own account and location names.

**Open `index.html` through any static server** (not Vite, for the same reason as the Front Desk renders), or
look at `shots/`: every board in light and dark, at 1440 × 900 (the size the app opens at) and 1100 × 700 (the
smallest the window goes; `main.ts` sets `minWidth: 1100, minHeight: 700`, and the app has no phone layout).
File names are `<board>-<today|proposed>-<width>-<theme>.jpg`.

## The fact

Each WhatsApp read takes in at most `settings.readLimits.whatsappChats` chats (Settings › Reading › "Chats each
WhatsApp read takes in"; 100 to 2,000; the owner's PC has 1,000). The store bridge sorts the inbox newest first
and cuts it at that number. An account whose inbox holds more is read only as far as the limit: its oldest
conversations are not waiting, not backlog, and not in any report. Today the app shows "1,000 chats" either
way, which breaks the rule that a figure that could be wrong says what is missing.

On the owner's PC today (counts only, from `app.log`): three WhatsApp accounts return 1,000, 553 and 363 on
every pass. The one at exactly the cap is the one being cut.

## What the reader already knows

The store bridge counts the whole inbox before it cuts (`whatsapp-store-bridge.js`: `scanDiag.chats` is every
model, `conversations.length` is every customer conversation, and the cut is a `slice` just before it returns).
So the page can say "1,000 of 1,412" exactly; it just throws the second number away. The saved-list fallback
(`whatsapp-idb.js`) reads at most 1,000 rows from IndexedDB whatever the setting says, so it can only say "at
least this many". Neither number reaches `index.ts`, the main process, the view model or the screen.

## The proposal, in the app's own words

The mark is words and a three-dot sign in ink. Colour means lateness and nothing else, so nothing here is
coloured: the reader is working, the account is signed in, the dot on the Accounts grid stays green.

| Where | Today | Proposed |
|---|---|---|
| **The line**, headline | "…with a median first reply of 11 minutes." | …adds: "**F-11 WhatsApp** is read up to 1,000 chats, so its 412 oldest conversations are not on this line." The sentence follows the title-bar filter: absent when filtered to another location. |
| **Needs you** | Sign in again · Readers | A third heading, **Read limit**: "F-11 WhatsApp: read stopped at 1,000. Its inbox holds 1,412. The 412 oldest conversations are not counted anywhere until the limit is raised." Button **Settings**. Counts in the title-bar badge. The item does not follow the title-bar filter, as the sign-ins do not. |
| **Accounts**, the cell | "8 waiting" | "8 waiting" and, under it, "Read stopped at 1,000 chats. The 412 oldest conversations are not counted." State stays **Reading**. |
| **One account**, Chats read | "1,000 · in the last read · read 20 s ago" | "1,000 · of 1,412 in the last read · Stopped at the limit set in Settings". At 1100 the tile's first line is "1,000 of 1,412" and its second "in the last read · stopped at the limit set in Settings". |
| **One account**, Is it being read? | Reader working: "1000 chats in the last read · read 20 s ago" | Reader working: "1,000 chats in the last read, the most one read takes · read 20 s ago", then a fourth line, **Read stopped at its limit**: "The inbox holds 1,412 chats; the read took the newest 1,000. The 412 oldest are not counted: not waiting, not backlog, not in reports. Raise *Chats each WhatsApp read takes in* under Settings › Reading." |
| **Reading record** | "318 good reads · The last saw 1000 chats read, 8 waiting." | The collapse groups capped reads on their own (the cap joins the outcome-and-stage key in `core/events.ts`), so a capped group is titled "214 good reads, all stopped at the limit" (true by construction) with the detail "The last saw 1,000 of 1,412 chats read, 8 waiting."; an uncapped group keeps "104 good reads"; "the last stopped at the limit" is used only for a record with no such grouping. Never "each". |
| **Settings › Reading**, the row | the description as today | …adds, only while an account is capped, one sentence per capped account on its own line, by case. Inbox no larger than the next step: "**F-11 WhatsApp** reached this limit on its last read: its inbox holds 1,412 chats, so one step up would take all of them in." Inbox larger than the next step but within 2,000: "…its inbox holds 1,800 chats; 2,000 would take all of them in." Inbox over 2,000, or capped at the 2,000 maximum: "…its inbox holds 2,300 chats, more than the 2,000 a read can take. Its 300 oldest conversations stay out at any setting." (no step suggested). Fallback, size unknown: "F-11 WhatsApp reached this limit on its last read; how many more its inbox holds is not known." |
| **app.log**, the `read` line | `chats: 1000, awaiting: 145` | `chats: 1000, awaiting: 145, limit: 1000, held: 1412` (counts only, as ever) |
| **Support report**, per account | `1000 chats, 145 waiting` | `1000 of 1412 chats, 145 waiting · stopped at the limit` |

Wherever the mark names an account, the bold account name does not wrap.

When the fallback reader is in use the inbox size is unknown: every "of 1,412" becomes "at least 1,000", and
"The inbox holds 1,412 chats" becomes "The saved list holds more than this". Empty is not zero, and unknown
is not a number.

Not drawn, on purpose: **Reports** and the **morning digest**. The cut takes the oldest conversations, so what
it can shorten is the backlog figure, not today's. Both screens already name the accounts they cover; if the
owner wants a footnote there ("F-11 WhatsApp is read up to 1,000 chats"), it will be drawn before it is built.

## Raising the cap to 1,500 for one pass

No code. Settings › Reading › "Chats each WhatsApp read takes in" is a stepper over 100, 250, 500, 1000,
1500, 2000 (`ui/screens/settings.tsx`), and 1,500 is one press of **+** from 1,000. The setting is kept on
this PC only (it is not part of the workspace's shared setup), so it changes nothing for other members. The
next read uses it; the `read` line in `app.log` shows the new count a minute later. Changing the *default*
instead (`WHATSAPP_CHATS_DEFAULT = 500` in `core/config.ts`) is one line, and would reach only PCs that never
chose a value.

## What the build would touch

Reader: `channels/whatsapp/whatsapp-store-bridge.js` (keep `held` and `limit` in `diag` before the cut),
`channels/whatsapp/whatsapp-idb.js` (read `max + 1` rows so the fallback obeys the setting and can say
"more"), `channels/whatsapp/index.ts` and `channels/types.ts` (carry `capped: { limit, held }` in the read
result).

**Why the fallback reads the setting rather than keeping its hard 1,000** (settled with Chief of Staff,
2026-11-07). The 1,000 at `whatsapp-idb.js:69` exists only to keep the read one short `getAll` rather than a
cursor over the store, which the file's own header says aborts the transaction mid-scan. `getAll(null, max +
1)` is still one bounded call, and `max` is never above 2,000, so the reason for the bound is untouched.
Leaving it at 1,000 would mean the owner's 1,500 setting does nothing on the day WhatsApp breaks the bridge and
the fallback is carrying the figures, and the app would show "1,000 of at least 1,000" beside a setting that
says 1,500: a figure that quietly disagrees with its own setting. The extra row is what lets the fallback say
anything at all: when it comes back, the saved list holds more than the limit and the rest cannot be counted
without the cursor that must not run, so the mark reads "at least 1,500" and "the saved list holds more than
this", never a made-up total; when it does not come back, the read reached the end and no mark is shown. The
store bridge knows the exact total and says "1,000 of 1,412".

**Old snapshots** (agreed with Chief of Staff, 2026-11-07). A `snapshot.json` written before this build has no
cap field. It loads as *unknown*, never as "not capped": the screens draw no mark until the next read says one
way or the other. `core/snapshot.test.ts` gets a case that loads an old-shape snapshot and proves nothing is
shown and nothing is guessed.

**Figure cases to write as tests before the code** (from QA; it checks each by hand and as `node --test`):
1. An inbox holding exactly the limit is not capped: 1,000 of 1,000 shows no mark.
2. Held 1,800 at limit 1,000: capped, and one step up (1,500) does *not* take all of them in.
3. Capped at the maximum, 2,000: there is no higher step to offer.
4. The fallback reader says "at least N" and never a total.
5. A failed read says nothing about the cap, neither way.

Cases 2 and 3 are the second and third Settings sentences in the table above (Design's words, 2026-11-07).

**Scope** (Design's decision, 2026-11-07): the line's headline sentence follows the title bar's location filter and
is absent when filtered to another location; the Needs you item does not follow it, as the sign-ins do not.

**Main:** `app/main.ts` (the `read` log line, the reading record, `lastRead`, the support report),
`core/read-cap.ts` (the cap and its words, one place for every surface; its test exists first),
`core/events.ts` (the record and its lines), `core/snapshot.ts` (the snapshot keeps the cap, so the figure is
right after a restart), `core/support-report.ts`. **Screen:** `app/view-model.ts` (the headline sentence, the
account's figures and health lines, the Needs you item, the Settings sentence), `ui/screens/work.tsx`,
`ui/screens/accounts.tsx`, `ui/screens/overlays.tsx`, `ui/screens/settings.tsx`. **Help** (Design's exact
lines are in the shared notes, `design-read-cap-help-wording-2026-11-07.md`; the help says "read stopped at
its limit", never "cap"): `help/accounts.md`, `help/account-detail.md`, `help/settings.md`, and, added on
Design's walk and approved 2026-11-07, `help/line.md` (the headline sentence, and the Needs you bullet gaining
**Read limit**) and `help/lost-login.md` (the Good reads bullet gaining the capped group); pictures retaken with
`npm run help:shots` at 1440 from invented data that gives one WhatsApp account an inbox larger than its limit.
**Tests** beside each core file, and `channels/reader.test.ts` for the two page scripts (written first, commit
aa54dd2). **These boards:** Design changed two sample strings in `docs/design/v6-front-desk/lib.js` on dev
(df7a985, salon wording out); the line boards here show the old strings and are retaken after `dev` is merged,
once the owner has approved.
