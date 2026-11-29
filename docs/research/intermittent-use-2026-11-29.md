# Intermittent use: what the pages can tell us after days off, and what a workspace can afford (R9, R12, R13, R11)

UM · Researcher, 2026-11-29, on the owner's typed decisions relayed by Chief of Staff the same day ("Yes, latest
observation wins" — R11; "the app should be designed around intermittent use" — Q14). Facts and options; no design,
no fix. Code read on `dev` at 05141cd. No owner data was read for this note; the figures it uses from the owner's PC
are the ones already in `stale-reads-and-marks-sync-2026-11-29.md` (read-only, counts only, 2026-11-29). No
manager's `app.log` was read (the owner has not said it may be).

---

## 1. R9 — what the pages still hold after N days off, and which report figures can be back-filled honestly

### 1.1 What each reader can see of message history

**WhatsApp, store bridge** (`channels/whatsapp/whatsapp-store-bridge.js`, the reader in use):

- The scan reads **one message per chat**: `lastMessageOf(chat)` (`:459-481`) takes `chat.lastMessage` or
  `chat.msgs.last()` or the last model in `msgs`. From it the chat row gets `lastMessageFromMe` (`fromMeOf`,
  `:529-540`, from `message.id.fromMe`), `lastActivity` (`chat.t`, else the last message's `t`, `:671-675`,
  seconds), the type, the preview, and `awaiting = !fromMe && !isRevoked(last)` (`:700-705`). Nothing older than
  the last message reaches `index.ts`, the snapshot, or any figure.
- **The whole loaded history of a chat is reachable** through a second script already on the page:
  `channels/whatsapp/whatsapp-messages.js:18-39`, `window.__umChatMessages(key, max)`, returns
  `{ fromMe, text, t }` for the newest `max` messages WhatsApp Web holds in `chat.msgs` (`getModelsArray()`), oldest
  first. Today it is called only for Suggest a reply (`app/main.ts:1256`, `max = 400`, one chat, the one the owner
  opened). Direction and timestamp come with every message, which is exactly what a first-reply time needs.
- **How many messages back is WhatsApp's decision, not the app's.** `chat.msgs` is "populated lazily as WhatsApp
  syncs" (`store-bridge.js:39`): a chat the page has never opened holds what WhatsApp preloaded for the list
  (recent messages; the number is not measured anywhere in this repository), an opened chat holds what was scrolled.
  WhatsApp Web (a linked device) keeps its own history on the PC across sessions; after days off it catches up from
  the phone when it reconnects, and the catch-up takes time (the lag in `stale-reads…` A.3). The depth per chat
  on the owner's PC has **not been measured**; measuring it is one read-only page call per chat, counting messages
  and the age of the oldest — counts and timestamps only — and would decide how many days back a back-fill reaches.
- **Cost of reading history:** one `pageAnswer` per chat (`main.ts:396`, 30 s limit each, one at a time), so
  reading 400 messages from each of ~1,000 chats is ~1,000 page calls on a first read; the scan today is one call
  per account. Only chats whose `lastActivity` falls inside the gap need it.

**WhatsApp, fallback reader** (`channels/whatsapp/whatsapp-idb.js`): reads WhatsApp Web's own IndexedDB `chat`
store (`getAll`, `:69`), never the `message` store ("a long cursor aborts the read transaction mid-scan", `:7`),
and message bodies there are encrypted at rest (`:5`). It yields the last message's direction per chat (`:97`) and
nothing further back. **No back-fill is possible from the fallback.**

**Instagram** (`channels/instagram/instagram-adapter.js`): reads Instagram's own prefetched thread records on the
feed — `last_activity_timestamp_ms` and the client's unread resolver (`:391-405`); **no message, no direction**
(`index.ts:66` sets `lastMessageFromMe: false` for every thread). "Awaiting" is "not yet opened", a lower bound,
and the reader never opens a thread because opening one sends a Seen (`:133-140`). **Nothing about an Instagram
thread's past can be back-filled**; not even "a customer wrote on day D", because the last activity may be ours.

### 1.2 What each report figure is computed from today (file:line)

| Figure | Source | Where |
|---|---|---|
| **Answered on time** (%), **median first reply**, p90, bands, per account, per location, per day | `times.samples` — first-reply samples made **forward in time** by `observe` (`core/response-times.ts:26-49`): a chat first seen waiting records its `lastActivity` as the inbound time (`:48`); the next read that sees `fromMe` makes one sample `lastActivity − inbound` (`:36-44`), only if the inbound was after `watchStart` and the gap ≤ 7 days (`MAX_CREDIBLE_MS`, `:9`). | `core/report.ts:70-78`, `:79-85`; the line's figures `response-times.ts:62-82` |
| **Customers who wrote** (and the busy-hours grid) | `history[account].days[].customersWrote` — written on each read by `recordHistory`: a chat whose last message is not ours, counted once per day by its `lastActivity`, **only for today and yesterday** (`firstTime`, `core/history.ts:77-84`: `key < yesterday → null`), and only after `watchStart`. | `history.ts:95-101`; `report.ts:90-96`, `:103-114` |
| **Reopened** | Same record: a chat that is awaiting now, whose prior-snapshot entry was ours, with newer activity (`history.ts:102-105`). Needs a prior snapshot from before the customer wrote again. | `report.ts:96` |
| **Missed calls** | Same record, from the last message's type/outcome on the read (`history.ts:98`). | `report.ts:96` |
| **Waiting over a day** ("at first read") | `waitingOverADayAtFirstRead`, set once per day at the day's first read from the live queue (`history.ts:92`); the report takes the latest recorded morning in the range (`report.ts:80-83`). | `report.ts:88`, `:132` |
| The daily points of the 7-day chart on the line | `dailyResponse` (`response-times.ts:86-104`): a day with no sample has `count: 0` and `percentWithin: 0` — the 0 is a placeholder the chart is meant to dim (`:87-88`); `report.ts` gives `null` for the same case (`replyFigures`, `:75`). The "0% answered, Mon–Wed flat" the owner saw is this placeholder drawn as a figure. | |
| "Recording since", "N of 7 days" | `recordingSince` = earliest `watchStart`; `daysRecorded` counts range days **since watchStart**, not days with a record (`report.ts:121-125`): a day the app never ran counts as recorded. | |

**What a gap does to each.** During days with no read, `observe` sees nothing: a customer who wrote and was
answered inside the gap leaves **no sample** (never seen waiting); one seen waiting before the gap and answered
inside it gives a correct sample on the first read after (the reply's `lastActivity`), provided the reply is
still the chat's last message. `recordHistory` after a 3-day gap credits "wrote" only to chats whose last activity
is today or yesterday (`:81`), and only by their **last** activity: a customer who wrote twice in the gap counts
once, on the later day; the earlier days get no record. "Waiting over a day" for a gap day is never set. So the
report's gap days show: no record (`customersWrote` 0, `waitingOverADay` null, `onTimePercent` null), and the
chart's 0%.

### 1.3 Which figures a first read after N days can back-fill honestly

With `__umChatMessages`-shaped data (direction + timestamp per message) for every chat whose `lastActivity`
falls in the gap, for as far back as the page holds messages:

| Figure | Back-fill from messages | Honest? |
|---|---|---|
| First-reply samples (answered on time, median, bands, per day) | Yes: each run of customer messages followed by our message is one sample, `t(our first reply) − t(first unanswered customer message)`, dated by the reply. This is the same definition `observe` applies forward, computed from the record instead of from two sightings. | **Yes**, where the messages are loaded. Where the oldest loaded message is still a customer's, the run before it is unknown and must not be sampled. Needs a mark on the sample ("from history") only if the owner wants to see the difference. |
| Customers who wrote, by day and hour | Yes: inbound messages by day. | **Yes** for days the loaded history covers in full; a day whose start lies before the oldest loaded message is **partial**, and must be shown as partial or not at all. |
| Reopened | Yes: an inbound message after our reply in the same chat. | Yes, same coverage caveat. |
| Missed calls | Partly: call-log messages carry an outcome (`store-bridge.js:516`), as the scan already reads for the last message. | Yes where loaded. |
| Waiting over a day at the day's first read | No. It is the state of the whole inbox at one past moment; messages tell what happened, not what was pending at 11:00 on Tuesday. The board's note is right: not to be invented. | **No.** |
| Reply figures for Instagram | No message history at all. | **No.** |
| Anything from the fallback reader | No message store. | **No.** |

Two facts that bound it: `response-times.ts:9` discards a gap over 7 days as "answered out of band"; and
`watchStart` (`:31`) excludes everything before the account came under observation, which for a back-fill means
"before the earliest message the page holds", not "before the app was installed". Which of those an honest
back-fill keeps is a decision, not a fact.

---

## 2. R12 and R13 — re-deriving every conversation's state from the page after a gap

### 2.1 What the view model already carries per account (file:line)

- `capturedAt` of the account's snapshot and its freshness text (`app/view-model.ts:603-604`), the "Chats read ·
  N · Updated …" figure (`:609`) and the health line (`:613`, `:618-629`, stale after 30 min per
  `core/freshness.ts:5`).
- The line's one freshness is `lastCaptured(snapshots)` — the newest account's (`view-model.ts:350`).
- Each account's reading record: `events` (`core/events.ts:8-18`, 60 per account, `main.ts:420-426` writes one
  per outcome), drawn as a timeline on the account's reader/lost-login screen.
- `lastRead[id] = { chats, awaiting, at }` (`main.ts:265`, set at `:466`) is used for the support report and the
  signed-in / reading lists (`:911`, `:920`); it is **not** in the view model, and it is in memory only (empty after
  a restart until the first read). The snapshot's `capturedAt` is the one per-account "last read" that survives a
  restart.
- `signedOut` and `asleep` per account (`:686`); `strip` for a reader that never worked (`:379-381`, drawn by no
  screen).

### 2.2 What the first read after a gap would need to re-derive state from the page

**WhatsApp already re-derives it.** The bridge decides `awaiting` from the last message's direction
(`store-bridge.js:703-705`); the sticky rule `keepAwaitingUntilReplied` (`core/snapshot.ts:66-73`) carries a prior
"waiting" only when the new read says *not awaiting* **and** *not from me*. On the store bridge that combination
occurs only when the last message is **revoked** (`:705`), so for WhatsApp the 7-day carry almost never engages,
and the first read after a gap takes the page's own verdict. The stale pendings on WhatsApp after a gap therefore
come from the page being **behind** on its sync (`stale-reads…` A.4 case 1), not from the sticky verdict. What
would make a read say so: the newest `lastActivity` the page holds against the capture time, which the snapshot
already contains and no line or screen shows (A.5).

**Instagram is what the sticky rule is for.** `lastMessageFromMe` is always `false` (`instagram/index.ts:66`) and
`awaiting` is "unopened", so opening a thread on the phone makes the next read say *not awaiting, not from me*,
and the carry keeps it waiting for up to 7 days (`STICKY_MAX_AGE_MS`, `snapshot.ts:11`). That is the designed
answer to "opened is not replied" for a channel that cannot see direction; after a gap it means a thread the
manager opened **and answered** five days ago is still shown waiting on a PC that last saw it unanswered. Nothing
on the Instagram page can resolve it without opening the thread.

**What the carry would need to be honest about its age.** The prior snapshot's `capturedAt`
(`snapshot.ts:14`) is available where the carry is decided (`recordRead`, `:55-60`) but not passed to
`keepAwaitingUntilReplied` (`:66`), which tests the chat's `lastActivity` age (`:71`), not how long ago the
verdict was formed. A carried verdict has no field saying it was carried: `ChatEntry` (`core/chat-entry.ts:5-17`)
holds `awaiting` as a plain boolean. Showing "the verdict's age" needs that fact to exist first.

**On launch.** `main.ts:142-161` loads the last snapshot and `distrustColdScan` withdraws `hasLastMessage` claims
when most chats have none (`snapshot.ts:76-79`); nothing withdraws `awaiting`. The first screen is the old snapshot
with freshness text (stale after 30 min). The gate (`main.ts:638-680`) decides when pages open; WhatsApp needs
60–120 s to build its stores (README); the first `read` lands after that.

---

## 3. R11 — the write and read budget on the free plan, and the rules

Figures from Google's pages read 2026-11-29 (`stale-reads…` B.3): **50,000 document reads, 20,000 writes,
20,000 deletes per day, per project** (all PCs together), reset around midnight Pacific (midday in Pakistan); a
query is charged one read per document returned, minimum one; a paged listing is charged per request.

### 3.1 Volumes to reason with (the owner's PC, 2026-11-29, counts only)

- Readable accounts: 3 WhatsApp (961, 1,000 capped, 782 chats), 3 Instagram (15 threads each); ≈ **2,790
  conversations** across the business. Google is reviews, not conversations.
- Awaiting at the last read: 155 + 130 + 111 + (5 + 5 + 14) ≈ **420**.
- Reads every 60 s while the app runs (`settings.readEverySeconds = 60`); ~75 min/day/PC on average per Q14 ⇒
  **~75 read passes per PC per day**, each pass reading every account that PC has.
- Four PCs (the owner's, with all accounts; three managers', one branch each). A branch's conversations are read
  by two PCs (owner + that manager).
- How many conversations change state per day is **not in anything read for this note**: `history` has
  `customersWrote` per day, but the app ran so little in the last fortnight that no day is complete. The
  arithmetic below uses a range, 300–900 state changes a day across the business, and is to be replaced by a count
  when a full day is recorded.

### 3.2 Writes

A "change" is a conversation moving between waiting / replied / none (or its `at` moving). Only the PC that
observes it writes; latest observation wins (`at` from the page, not the write time, as `mark-sync.ts` already
does for marks).

| Case | Writes per day (project) |
|---|---|
| Steady state, each change written once by one PC | 300–900 |
| Each change observed by **both** PCs that read that account and written by both (no read-before-write) | 600–1,800 |
| **First read after a gap, naive**: every conversation on the page differs from *this PC's* last observation, so all are published | up to 2,790 per PC per launch; 4 PCs opening once a day ≈ 11,000 — over half the day's 20,000 before any real change |
| First read after a gap, compared against what the **workspace** holds (read first, write only what is newer) | only genuinely newer observations: 300–900 plus whatever the gap accumulated once |

Fact to carry: **"only changes" has to mean changed against the workspace's record, not against this PC's own
last read**, or every launch republishes the inbox. Batched commits (`workspace.ts:195-199`, 300 per commit)
reduce requests, not the per-document write count.

Deletes: conversations do not need deleting; a cap on documents per account (the read cap is 1,000 chats) bounds
the collection at ≈ 2,800 documents.

### 3.3 Reads, three ways

| Approach | Charged | Per day, 4 PCs, 75 passes each |
|---|---|---|
| **Full list every pass** (today's marks pattern, `workspace.ts:606`) | one read per conversation per pass | owner's PC alone: 75 × 2,790 ≈ **209,000**. Four times the free day on one PC; a manager's branch (≈1,000) × 75 ≈ 75,000. Not viable. |
| **Changed-since query** (`where at > <last sync>` per account; a manager adds `accountId in [...]`) | min 1 read per query + one per changed document | queries: 75 passes × accounts (6 owner, ~2 per manager) ≈ 75 × 12 = 900 minimum reads; changed docs: each PC downloads each change once ≈ 300–900 per PC that sees the account ≈ 1,000–3,000. **≈ 2,000–4,000 reads/day.** First read after a gap also fetches what accumulated: ≤ 2,790 once per PC. |
| **Listener** (`onSnapshot` via the Web SDK, or the REST `Listen` stream) | initial result set once per connection, then one read per changed document; a listener idle more than ~30 min is re-charged as a new query when it reconnects (as remembered from Firestore's pricing page; **not re-read today**) | with 75-minute sessions, each launch is a new connection: initial set ≈ the account's conversations (owner ≈ 2,790, manager ≈ 1,000) per launch ≈ **5,800 per day for 4 launches**, plus changes. More than changed-since, because the initial set is the whole collection, not what changed; cheaper only if PCs stayed on. |

So for intermittent use the changed-since query is the cheapest read path; the listener's advantage (live push)
is worth little when the app is open 75 minutes and reads every 60 s anyway. Either keeps the project well inside
50,000 reads with the marks sync fixed as well; the marks listing as it stands (B.3 of the earlier note) is the
larger spender until it changes.

### 3.4 Indexes

`accountId in [...]` combined with `at > since` is an inequality on a different field from the equality/IN filter:
Firestore needs a **composite index (accountId, at)** for it; the free plan allows 200 composite indexes. The
owner's PC (no account restriction) can query `at > since` on the collection alone, single-field index, automatic.
The same need appears for the marks path if option 2 of the earlier note is taken.

### 3.5 What the rules would have to say (shape, from the marks rule it would mirror)

`cloud/firestore.rules:150-163` is the template: read allowed when `isMember(wid) && active(wid) &&
canSee(wid, resource.data.accountId)` (`:151`); create/update with `keys().hasOnly([...])`, typed fields, and
`canSee(wid, request.resource.data.accountId)` (`:152-158`); matched on the stored `accountId`, never the document
id (`:146-149`), so a restricted member must query by their accounts, because a listing that would return one
document they may not see refuses the whole read (the comment at `:147-149`, and the reason `readMarks` branches
at `workspace.ts:224-229`).

For a `conversations` collection the fields would be the observation and nothing else: `accountId`, `key` (the
conversation key — the customer's number for WhatsApp, which is the privacy consequence Q13 asks), `state`
(waiting / replied / none), `at` (the observation's moment from the page), `by` (which member's PC observed it —
`uid()`), and no name, no message, no count. The write rule would also have to say the writer may **only raise
`at`** (`request.resource.data.at > resource.data.at` on update), or a slow PC's older observation overwrites a
newer one; the marks path leaves that to `mergeMarks` on the client. `cloud/sync.spec.ts` and `rules.spec.ts`
run against the emulator (`npm run rules:test`, Java 21+), with the refused case written as "the allowed write plus
the one thing that must fail" (AGENTS.md gotcha).

### 3.6 The constraint this touches

The hard constraint in AGENTS.md names **four marks** as the only oversight data that leaves a PC, and
`site/privacy.html` says so (`site/site.test.ts` pins the wording). A conversation's key, state and time
travelling between members' PCs is the widening Q13 puts to the owner; the rules and the privacy page would be
written before any code (board, R11). This note states the budget; it does not design the collection.

---

## What this note did not do

- Did not measure how many messages `chat.msgs` holds per chat on the owner's PC (one read-only page call per chat
  would; not done without the owner's word, since it drives the page).
- Did not count state changes per day: no complete recorded day exists in the last fortnight.
- Did not re-read Firestore's listener pricing today; the 30-minute rule is from memory and marked so.
- Did not read any manager's `app.log` (not permitted yet).
