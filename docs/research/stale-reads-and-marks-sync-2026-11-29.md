# Stale reads between PCs, and the marks sync's `list 429` (R8 and R4)

UM · Researcher, 2026-11-29, on the owner's typed word relayed by Chief of Staff the same day. Facts and options
only; nothing here proposes a fix. Every figure from the owner's PC was read **read-only**, counts and
timestamps only, through `Win32_Process` (scripts `reads-and-marks.ps1`, `runs.ps1` in the Researcher's
scratchpad); nothing was written under the owner's data folder. Accounts are named by the first eight characters
of their id. Times are the owner's clock (Pakistan Standard Time, UTC+5) with UTC beside them where it matters.
Code references are to `v6/` on `dev` at 3372cbf.

---

## Part A — the owner sees chats pending that a manager's PC shows as replied (R8)

### A.1 What the owner described

The owner's PC has all twelve accounts signed in; each manager's PC has only its branch's accounts. The owner sees
about ten chats pending on a branch account while the manager's PC shows all replied — replies made from the same
account, from the branch phone or in the app — and the disagreement lasts, not for minutes. One manager once saw a
reply sent from the phone not appear in the application at all.

### A.2 What the owner's `app.log` says (last 14 days, and today)

**The app on the owner's PC has barely run.** `app.log` holds 61,986 lines from 2026-09-12 to 16:47 today.

| Run | Started (local) | Ended | How it ended | Length |
|---|---|---|---|---|
| — | 2026-11-07 19:41 `quit` | 2026-11-25 16:12 | not running for 18 days | — |
| 1 | 2026-11-25 16:12:21 | 16:32:01 | clean: `quitting`, `will-quit`, `quit` | 20 min |
| 2 | 2026-11-28 15:18:37 | 15:38:00 | **no quit line**: the last line is a `read-empty`, then silence for 24.6 h | 20 min |
| 3 | 2026-11-29 16:13:51 | still running at 16:47 | — | 33 min so far |

Three startups, one quit, in 14 days. Run 2 ended without the app logging its shutdown, which means the process
was ended from outside (task ended, PC off or asleep) or stopped on its own; the log cannot say which.

**Inside a run the reads are healthy.** Per account, last 14 days (today in brackets):

| Account | Channel | Good reads | `read-failed` | 30 s timeouts | `reader-not-ready` (stage) | `read-empty` | `signed-out` | Last good read | Last read: chats / awaiting | Reads at the cap (1,000) |
|---|---|---|---|---|---|---|---|---|---|---|
| 6c604e13 | WhatsApp | 67 [30] | 1 [1] | 1 | 3 (2 bridge-absent, 1 no-store) | 0 | 0 | 16:44:28 | 961 / 155 | 0 |
| b87bf7cd | WhatsApp | 66 [30] | 0 | 0 | 4 (1 bridge-absent, 3 no-store) | 0 | 0 | 16:44:43 | **1,000** / 130 | **62 [30]** |
| de1b5592 | WhatsApp | 67 [30] | 0 | 0 | 4 (2 bridge-absent, 2 no-store) | 0 | 0 | 16:44:38 | 782 / 111 | 0 |
| 0b0defc9 | Instagram | 23 [23] | 0 | 0 | 1 (reader-absent) | **44** | 1 [1] | 16:44:13 | 15 / 5 | — |
| 4830a9b6 | Instagram | 23 [23] | 0 | 0 | 0 | **46** | 0 | 16:44:23 | 15 / 5 | — |
| a36f02d7 | Instagram | 64 [30] | 0 | 0 | 6 (5 unsynced, 1 reader-absent) | 0 | 0 | 16:44:58 | 15 / 14 | — |
| 1e3697ce, efd5aa0b, f13adf59 | Google | 0 | — | — | — | — | — | never | — | — |

- Every WhatsApp and Instagram account's last good read was within a minute of the newest log line. No account
  is hours behind the others **while the app runs**. Reads come every 60 s (`settings.readEverySeconds = 60`).
- The only `read-failed` in 14 days is one 30-second timeout (`the page did not answer within 30 s`) on
  6c604e13 at 16:14:29 today, in the first minute after launch.
- Every `reader-not-ready` and the one `read-failed` that followed a good read came in the first 90 seconds of a
  launch (the three WhatsApp pages at 16:14:33–16:14:52 today, stage `bridge-absent`): the page rebuilding its
  stores, as the README says it does for 60–120 s. No account went `signed-out` or `not-ready` after a good read
  later in a run.
- The gaps between good reads are the gaps between runs (70.8 h from 2026-11-25 16:31 to 2026-11-28 15:19; 24.6 h
  from 2026-11-28 15:38 to 2026-11-29 16:15) and nothing else; within a run the longest gap is one minute.
- **b87bf7cd returns exactly 1,000 chats on 62 of its 66 reads**: it is the capped account of roadmap §5.10 / R1,
  still capped. A cap hides the oldest chats; it cannot add a pending one.
- Two Instagram accounts returned **empty 44 and 46 times** in the runs of 2026-11-25 and 2026-11-28, with their
  only good reads today. Not the owner's question, but an empty read leaves the previous snapshot on screen (A.3).

**The pages were current at the moment of this read.** `snapshot.json` (what the screen shows), per account,
timestamps only:

| Account | Captured | Chats | Newest message the page held | Flagged awaiting |
|---|---|---|---|---|
| 6c604e13 | 16:44:28 | 961 | 16:41:59 (2.5 min before capture) | 155 |
| b87bf7cd | 16:44:43 | 1,000 | 16:43:38 (1 min) | 130 |
| de1b5592 | 16:44:38 | 782 | 16:37:19 (7 min) | 111 |
| a36f02d7 | 16:44:58 | 15 | 15:49:27 (55 min) | 14 |

During opening hours a WhatsApp inbox of 800–1,000 chats whose newest message is minutes old is a page that is
receiving messages. This says nothing about the moment the owner saw the disagreement; it says the check is cheap
and tells the two cases apart (A.5).

### A.3 Where a failed read leaves the previous figures on screen, and how old they may get

- **The snapshot is replaced only by a non-empty read.** `app/main.ts:435-440`: `readAccount` asks the page,
  parses, and calls `recordRead` only when `entries.length` is non-zero. The three other outcomes — `signed-out`
  (`:478-483`), `reader-not-ready` (`:487-491`), `read-empty` (`:492-494`) — and the `catch` for a thrown read or a
  30 s timeout (`:495-500`; `PAGE_ANSWER_MS = 30_000` at `:394`) write the account's record and the log and
  **return without touching `snapshots`**. `core/snapshot.ts:55-60` (`recordRead`) is the only writer.
- **The snapshot survives a restart.** `main.ts:142-161` loads `snapshot.json` at startup and passes it through
  `distrustColdScan` (`core/snapshot.ts:76-79`), so the screen opens on the last run's figures. Run 3 opened at
  16:13:51 today on figures captured 2026-11-28 15:38 — 24.6 hours old — until the first good reads at 16:15.
- **How old before the screen says so: 30 minutes.** `core/freshness.ts:5` (`STALE_AFTER_MS = 30 * 60_000`);
  `describeFreshness` (`:9-16`) returns "Updated N ago — press Read now for current numbers" with `isStale` from
  then on. Under 30 minutes it reads "Updated N minutes ago" with no warning.
- **Per account**, the staleness is said on the account's own screen: `app/view-model.ts:603-604` (the capture
  time and its freshness), `:609` ("Chats read · N in the last read · Updated …"), and the health line at
  `:618-629`: stale → "Reads are behind … the reader may have stopped working"; otherwise "Reader working".
- **On the line, staleness is the newest capture across all accounts.** `view-model.ts:350` calls
  `describeFreshness(lastCaptured(snapshots), now)`; `core/snapshot.ts` `lastCaptured` returns the maximum
  `capturedAt`. One account whose reads have stopped is not visible on the line's own freshness while any other
  account is still being read; only its own screen says so. A reader that has *never* worked is named in the
  `strip` (`view-model.ts:379-381`), which (Builder's note, 2026-11-07) no screen draws.
- **A chat once flagged waiting stays flagged for up to seven days unless a read shows our reply.**
  `core/snapshot.ts:66-73` (`keepAwaitingUntilReplied`, `STICKY_MAX_AGE_MS = 7 days` at `:11`): a chat the prior
  snapshot held as awaiting, that the new read shows as not awaiting **without** `lastMessageFromMe`, is carried
  as awaiting. Opening a chat clears its unread marker; only a read that sees our message last clears "waiting".
  This is correct for "read is not replied"; it also means the owner's PC inherits its own old verdicts.
- **What decides "waiting" on a WhatsApp read**: `channels/whatsapp/whatsapp-store-bridge.js:700-705` — the
  direction of the last message (`fromMeOf`, `:529-540`, from `message.id.fromMe`); when the direction is unknown,
  "unread = 0" stands in for "from me". A reply sent from the phone is `fromMe` on every linked device once the page
  has received it. The bridge's own header says what happens before that: it "LAGS in a throttled background
  webview — a reply sent from the phone can take a while to land" (`:9`). `main.ts:343` opens every page with
  `backgroundThrottling: false`; the lag the header describes is WhatsApp's own sync to a linked device, not
  Electron's throttling.

### A.4 Why two PCs reading the same account can disagree (what the code allows)

Both PCs run the same rule over the same WhatsApp account, so a lasting disagreement needs one of these:

1. **One PC's page is behind.** WhatsApp Web is a linked device; after days offline (the owner's PC ran 20 minutes
   on the 25th, 20 on the 28th) it catches up when it reconnects, and the bridge reads the in-memory store as it
   stands. A read of a page that has not yet received the branch phone's replies is a *good* read: it logs `read`
   with a normal chat count, replaces the snapshot, and the replied chats are still "waiting". The manager's PC,
   open all day on the same account, holds the replies. The manager's own report — a reply sent from the phone
   did not show in the application — is this case seen directly: the docked page *is* WhatsApp Web.
2. **The owner's PC inherits its old verdicts** (A.3, `keepAwaitingUntilReplied`) for up to seven days, so a chat
   flagged waiting on the 25th stays flagged until a read on the owner's PC sees our reply as the last message.
   With case 1 in play, that read is late.
3. **A manager's mark did not reach the owner's PC.** A chat dealt with away from the chat (called back, snoozed,
   not a customer) is cleared on the other PCs only by the marks sync of Part B, which failed 1,087 times
   (1,053 of them `list 429`). On a day the sync is failing, the owner's PC shows as pending what the manager's PC
   has marked. Replying *in* the chat does not depend on the sync (`core/mark-sync.ts:3-5`).

Two differences run the other way (the owner would see **fewer**, not more) and are listed so nobody chases them
for this complaint: the read cap (b87bf7cd is cut at 1,000 on the owner's PC; a manager's PC with the default 500
or its own value is cut differently — `settings.readLimits` is per PC, `core/workspace-sync.ts:12-17` does not
share it), and the assistant's cached "closed" verdicts (`core/snapshot.ts:87-93`; `assistant.enabled` is `true`
on the owner's PC and off by default elsewhere — roadmap §5.4). `filterClosedConversations`, `backlogAfterDays`,
`slaMinutes` and the not-a-customer rules **are** shared (`app/main.ts:259`), so they do not differ.

### A.5 Can the log tell "the page was behind" from "the reader failed on a current page"? **No.**

A read of a page that is behind logs `read` with `chats`, `awaiting`, `skipped`, `awaitingInferred`
(`main.ts:469`) — nothing about how recent the newest message is. A read that failed logs `read-failed`,
`reader-not-ready` or `read-empty`. The first case is indistinguishable in the log from a good read, and that is
the case the owner is describing. The bridge records the newest activity per chat (`lastActivity`), and the
snapshot keeps it, but no line carries it.

**The single check that tells them apart, with no code:** on the owner's PC, at the moment of a disagreement, read
`snapshot.json` for that account and compare the newest `lastActivity` among its chats with `capturedAt` (the
table in A.2 is exactly this, run today: 1–7 minutes for the three WhatsApp accounts). During opening hours, a
newest message **hours** old on an inbox of hundreds of chats means the page is behind; minutes old means the page
is current and the pending chats are what the page genuinely holds — then case 3 (marks) or a real unanswered
chat is left. The same check by eye: open that account's page in the app and compare the time on the top chat
with the branch phone.

If the owner wants the app to say it, the cheapest truthful figure is the age of the newest message on the `read`
log line and the account's health line (a timing, which `app.log` already carries), drawn before it is built.
That is an option for Design, not a proposal here.

---

## Part B — R4: `marks-sync-failed` 1,087 against `marks-pushed` 1, last error `list 429`

### B.1 The code path (file:line)

| Step | Where |
|---|---|
| The 5-second timer calls `workspace.tick()` | `app/main.ts:1413` |
| Every 2 minutes the tick calls `shareMarks()` | `app/workspace.ts:55` (`MARKS_EVERY_MS = 2 * 60_000`), `:502` |
| `shareMarks` → `serial` → `marksSafely`: one `try`, and on any throw `log({ event: 'marks-sync-failed', error })` | `:175-183` |
| `marksNow`: nothing unless `member` and `active`; **first** `readMarks` | `:188-192` |
| `readMarks`: a member who sees the whole business (`visible === null`, the owner) calls `list('workspaces/<wid>/marks')`; a member limited to some accounts calls `queryIn` (`runQuery`, `accountId IN`, 30 per query) | `:222-231` |
| `list`: `GET …/documents/<rel>?pageSize=300`; on `!res.ok` throws `new Error('list <status>')` — **the status word from Firestore's body is dropped** here, while `query` (`:619-622`) and `commit` (`:628-629`) append it (`RESOURCE_EXHAUSTED`, `FAILED_PRECONDITION`, …). No `nextPageToken` is read anywhere in the file: a collection past 300 marks is read 300 deep | `:606-610` |
| Then `mergeMarks` (the newer press wins; a put-back is a `cleared` mark) → `commit` in batches of 300 → `log({ event: 'marks-pushed', marks })` **only when something was pushed** → `applyMarks` → `staleCleared` deletes | `:193-211`; `core/mark-sync.ts:90-` |
| The same round also runs at every workspace check (startup, and every 6 h with the setup pull) | `:158` |
| The marks rule: a member may read a mark whose `accountId` they can see | `cloud/firestore.rules:150-151` |

**What a 429 does to it.** `list` throws on the first step of the round. Nothing is merged, nothing pushed,
nothing applied, no deletion; the round is logged as `marks-sync-failed error="list 429"` and **nothing is retried
until the next 2-minute tick**, which tries the same listing again. There is no back-off, no change of cadence on
a 429, and no distinction between "quota for the day is gone" and "slow down". A mark pressed on this PC is kept
locally and goes with the next round that succeeds (`:176-177`).

**A round that succeeds with nothing to push logs nothing.** Only `marks-pushed` (`:203`) and `marks-sync-failed`
(`:182`) are logged, so the log shows failures and pushes, never a quiet success. "No failures since 2026-11-07"
(B.2) is therefore not evidence the sync is working; it is evidence the listing did not fail in the ~75 minutes
the app has run since.

### B.2 What the owner's `app.log` says (since 2026-09-24)

- `marks-sync-failed`: **1,087** in all. By error string: **`list 429` 1,053** (first 2026-09-29 20:10:24 local
  / 15:10:24Z, last 2026-11-07 19:39:50 local / 14:39:50Z); **`fetch failed` 34** (no network: first
  2026-09-24 17:38, last 2026-11-03 21:00).
- `marks-pushed`: **once**, 2026-09-24 13:40:46 local / 08:40:46Z, `marks: 1`. Nothing this PC has marked since
  has left it, or nothing was marked — the log cannot tell which (B.1).
- `workspace-found` 6 times in 14 days, no `workspace-check-failed`: the workspace itself is reached.
- **Zero `marks-sync-failed` in the last 14 days.** The app ran about 75 minutes in that time (A.2).

Per local day, `list 429` (with `fetch failed` beside it where it occurred):

| Day | `list 429` | Day | `list 429` |
|---|---|---|---|
| 09-24 | 0 (2 fetch failed) | 10-18 | 134 |
| 09-25 | 0 (4 fetch failed) | 10-19 | 190 (3 fetch failed) |
| 09-27 | 0 (17 fetch failed) | 10-21 | 76 (3 fetch failed) |
| 09-29 | 15 | 10-23 | 41 |
| 10-10 | 72 (2 fetch failed) | 10-25 | 45 |
| 10-11 | 148 (1 fetch failed) | 10-26 | 26 |
| 10-12 | 4 | 11-03 | 48 (2 fetch failed) |
| 10-14 | 6 | 11-07 | 93 |
| 10-15 | 88 | | |
| 10-16 | 67 | | |

At one round every 2 minutes, 190 failures is about 6.3 hours of every round failing; 720 would be a whole day.
The pattern — none for days, then a block of consecutive failures ending with the day — is the shape of a daily
quota exhausted part-way through the owner's day, not of an intermittent fault.

### B.3 Which Firestore limit a `list` hits

From Google's own pages, read 2026-11-29 (`firebase.google.com/docs/firestore/quotas`, `/docs/firestore/pricing`,
`/pricing`):

- Free quota, one database per project: **50,000 document reads per day**, 20,000 writes, 20,000 deletes,
  1 GiB stored. "Quotas are applied daily and reset around midnight Pacific time" — **12:00 or 13:00 Pakistan
  time**, which is the middle of the owner's working day.
- **A listing is charged one document read per document returned**, and "there is a minimum charge of one
  document read for each query that you perform, even if the query returns no results". A paged listing is
  charged per request.
- The pages do **not** state which HTTP status an exhausted daily quota returns. Google APIs return HTTP 429 with
  the status word `RESOURCE_EXHAUSTED` for an exhausted quota, and the same 429 for a rate limit; the app's `list`
  error drops that word (B.1), so the log alone cannot say which. The daily-block shape in B.2 fits the quota.

**The arithmetic.** The quota is **per project**, so every PC in the workspace draws on the same 50,000. Each PC
lists the marks collection 720 times a day while the app runs (every 2 minutes), and every listing costs as many
reads as there are marks (at least one). With *M* marks in the collection and *P* PCs running all day:
reads/day ≈ 720 × M × P. Four PCs and 18 marks is 51,840; one PC and 70 marks is 50,400. The workspace's mark
count is in Firestore, which this note did not read; whatever it is, a listing of the **whole** collection every
two minutes from every PC is what spends the quota, and the marks that change in a day are a handful. The owner's
PC alone cannot have produced the blocks in B.2 — it ran at most a few hours on those days — so the managers'
PCs' `runQuery` rounds (charged the same way) are spending it too.

Writes are not the problem: one push in two months.

### B.4 Options, with trade-offs (facts only; the owner decides the lane)

1. **Read less often.** `MARKS_EVERY_MS` from 2 min to, say, 10–15 min: reads fall 5–7×. Trade-off: a mark made on
   one PC takes up to that long to reach another; the comment at `workspace.ts:53-54` chose 2 minutes so two
   people do not both ring the same customer. One constant, LOW area; still the four marks (HIGH by the board's rule).
2. **Read only what changed.** Query marks with `at > <this PC's last successful sync>` instead of listing all:
   reads per round fall to the number of marks that changed (minimum one). Trade-offs: a `cleared` put-back
   must still arrive (it carries its own `at`, so it does); deletions by `staleCleared` would not be seen by a
   changed-since query, so a mark deleted on the server stays on a PC until its own expiry; the member-limited
   `runQuery` would then combine `IN` with a range and may need a composite index (`cloud/` change, `rules:test`).
3. **Both of the above.** Cuts the cost two ways; same trade-offs.
4. **Back off on 429.** On a `list 429`, skip rounds for a growing interval. Stops the log filling (93–190 lines a
   day) and stops spending nothing on failures; it does not recover the day's quota and does not make the marks
   arrive sooner.
5. **Carry Firestore's status word on the `list` error, as `query` and `commit` already do** (`:608` → the
   `:619-622` shape), and **log a counted success** now and then (for example one `marks-synced` line per hour with
   `marks: N`, counts only). Log-only; makes B.1's blind spot visible. Does not change behaviour.
6. **Read the page token.** Honour `nextPageToken` on `list` so a collection past 300 marks is read whole. Not
   what the 429 is about, and it increases reads; a correctness gap worth knowing.
7. **A real-time listener** (Firestore's `listen` channel or the Web SDK) instead of polling: reads are charged
   per changed document, not per poll. Trade-offs: the REST `listen` stream is awkward from Electron's main
   process; the Web SDK is a new dependency in `app/`; `cloud/sync.spec.ts` would need a listening fake.

Any of 1–4 and 7 changes how the four marks move between PCs and is HIGH by the board's rule; 5 and 6 are log and
read-path changes but in the same file. Anything a person sees is drawn first.

---

## What this note did not do, and what would settle it

- It did not read Firestore (the mark count, which PCs are listing, the quota graph in the Firebase console);
  the console's Usage tab shows reads per day against the 50,000 line and would confirm B.3 in one look.
- It did not read any manager's `app.log`: their rounds use `runQuery`, and their `read` lines are the other half
  of the disagreement in Part A. The same read-only script, run on a manager's PC, would give it.
- It did not catch a disagreement in the act. The A.5 check at that moment (newest message age against capture
  age, per account, on the owner's PC) is what decides case 1 against cases 2–3.
