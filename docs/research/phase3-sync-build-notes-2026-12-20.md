# Phase 3 build notes — 3a (SY10, SY11) and 3b (R4: marks sync and the workspace check)

Researcher, 2026-12-20, for Builder on `um-phase3-sync` (Q19, the owner's HIGH go "Yes, go", 2026-12-20). **Read-only
notes, no code.** Every `file:line` below is from `dev` at `51c7f53`, opened and read by me today
(`v6/app/workspace.ts` whole, `v6/core/workspace-sync.ts`, `v6/core/mark-sync.ts`, `v6/cloud/firestore.rules`,
`v6/cloud/firestore.indexes.json`, the head of `v6/cloud/sync.spec.ts`, the wiring in `v6/app/main.ts`). Nothing was
run against Firestore; what I know of Firestore's own behaviour that is not in the repository is marked
**[UNVERIFIED]** and has a live check beside it. Earlier notes this builds on: audit `app-audit-2026-12-08.md` §4
(SY1–SY23) and §13 (the 9 Dec launch), `stale-reads-and-marks-sync-2026-11-29.md` Part B (options B.4),
`intermittent-use-2026-11-29.md` §3 (the budget).

Rule used for the tests below, from AGENTS.md: a "refused" case is **the allowed write plus the one thing that must
fail**, and the rule is broken on purpose once to see the test go red.

---

## Phase 3a

### SY10 — a limited-access admin's partial setup wipes other PCs' accounts

**The exact path (every hop read):**

1. A member is an admin **and** holds only some accounts. Nothing forbids it: the invite form offers Role and
   accounts together (`ui/screens/settings.tsx:489`), "Make admin" is offered on any member row (`:519`,
   `workspace.ts:403-410` `setRole`), and the rules check neither (`firestore.rules:76-95` create, `:97-106` update).
2. On that PC `kept.accounts` is the allowed list (`workspace.ts:149-154`). Every pull applies
   `setupFor(readSetup(doc.fields), kept.accounts)` (`:526`; `core/workspace-sync.ts:42-48`), so the PC's config
   holds only their accounts and the branches of those accounts.
3. `workspace.readOnly` is false for an admin (`workspace.ts:110`), so every shared edit is allowed on that PC
   (`main.ts:1148, 1215, 1300, 1314, 1325` refuse only on `readOnly`). Any edit — a saved reply, the reply target,
   a holiday, a rename — makes `setupKey(this.h.local())` differ from `kept.appliedKey`.
4. `tick` (`workspace.ts:503`) calls `pushNow`. `h.local()` is `sharedSetup(config)` (`main.ts:214`): the **filtered**
   accounts and locations. `pushNow` writes `{ ...setup, updatedBy }` to `config/main` with the `updateTime`
   precondition and **no field mask** (`:549-553`), so the whole document is replaced by the partial list.
5. The rule accepts it: only key names, list sizes, `updatedBy` and `updatedAt` are checked
   (`firestore.rules:130-138`).
6. Every other PC pulls at its next check, runs `applySetup`: `removed = accounts in synced and not in the setup`
   (`core/workspace-sync.ts:74`), and `applyFromWorkspace` calls `forgetHere(id)` for each (`main.ts:1359-1363`),
   which wipes that account's login partition. Each needs a fresh WhatsApp/Instagram sign-in.

**Not reachable:** a plain member (`pushNow` returns unless `role === 'admin'`, `:544`; the rules refuse the write).

**Smallest change that closes it — two lines, both needed (rule for the server, code so a build that has not
updated stops trying):**

- **Rule** (`firestore.rules:132`): add `&& myAccounts(wid) == null` to the `config/main` write condition, so only an
  admin who sees the whole business writes the shared setup. `me(wid)` is already fetched by `isAdmin`; no new read.
- **Code**, `workspace.ts`: `pushNow` returns at once when `this.kept.accounts !== null && this.kept.accounts !== undefined`;
  and `readOnly` (`:110`) is true for such an admin, so the UI refuses the edit with a sentence
  (the wording is Design's: it is not the "ask an admin" sentence, because they are one).

Without the code half, a released copy older than the fix would keep sending a write the rule now refuses, once a
minute for ever (`:570` retry), each attempt costing the rule's `get` reads. Without the rule half, a copy that
has not updated still wipes.

**Related, not in 3a, for Chief to put to the owner:** the cleaner invariant is "an admin sees the whole business"
(rule: a member document with `role == 'admin'` must have no `accounts`, on create at `:76-95` and update at
`:97-106`, and `accounts` may not be set on an admin). That also closes the same admin's ability to invite or promote
others with wider access than their own, which no rule checks today. It is a product decision (HIGH), and existing
data may already hold a limited admin (Firestore not read), so it cannot replace the rule above.

**`rules:test` case (in `cloud/rules.spec.ts`):** seed workspace `w1` with an admin `ADMIN` (no `accounts`) and a
second admin `LIMITED` whose member document carries `accounts: ['a1']`.
- Allowed: `ADMIN` writes `config/main` with a valid setup (accounts list, locations, settings, `updatedBy`,
  `updatedAt: serverTimestamp()`). `assertSucceeds`.
- Must fail: `LIMITED` writes **the identical payload**. `assertFails`. The two differ in one thing only, the
  `accounts` field of the member document, so the failure cannot come from another rule.
- Read still allowed: `LIMITED` reads `config/main`. `assertSucceeds`.
- Break the rule on purpose: delete `&& myAccounts(wid) == null`, the `LIMITED` case must go red; restore it.

**`sync.spec.ts` case (the wipe itself, end to end):** workspace with accounts `a1`, `a2`; PC `owner` (whole business);
PC `limited` joined as an admin with `accounts: ['a1']`. On `limited`: change `settings.slaMinutes`, `tick()`, then
await the pull. Assert: (a) `limited.ws.readOnly === true`; (b) `config/main` read back with rules disabled still
lists `a1` and `a2` and the old `slaMinutes`; (c) `owner.ws.pull()` leaves `owner.config.accounts` at `a1`, `a2` and
`owner.removed` empty. Before the fix this fails at (b) and (c). (`pc()` at `sync.spec.ts:48-72` already takes
`config` and `user`; the invitation with accounts is exercised at `:343`.)

### SY11 — a pull marks an unsent admin edit as synced

**The exact path:**

1. An admin edits the shared setup on a PC; `setupKey(local) !== kept.appliedKey`.
2. `tick` runs `pushNow` (`workspace.ts:503`), which fails (offline, 429): it sets `retryAt = now + 60 s`, logs
   `workspace-push-failed`, and tells the person the change "is kept on this PC and sent when the connection is
   back" (`:567-572`). The promise is that the next tick pushes it, which holds **only while `appliedKey` still
   differs from the local key**.
3. Any later successful pull (the 6-hourly check, a startup, the Settings "sync now": `checkNow` → `pullNow`,
   `:158`) ends with `this.kept.appliedKey = setupKey(this.h.local())` (`:531`) **whether or not it applied
   anything**. If the workspace's document is unchanged (`doc.updateTime === kept.appliedUpdateTime`, `:523`),
   nothing was applied and the local edit is still only local — and now `appliedKey` equals it, so `tick`'s test at
   `:503` is false for ever. The edit is never sent; the screen's promise is false.
4. If the workspace's document *did* change, `apply` replaces this PC's shared setup with the workspace's
   (workspace wins, `core/workspace-sync.ts:64-70`) and the unsent edit is silently overwritten. The 409 path tells
   the person (`:563-566`); this path does not.

**Smallest change:** in `pullNow`, move the `appliedKey` assignment **inside** the apply branch (after `h.apply`), and
leave it untouched when nothing was applied — except when it is still empty (a first pull on a workspace with no
config document yet), so a brand-new setup can still go up:

```
let applied = false;
if (doc && doc.updateTime !== kept.appliedUpdateTime) { …existing apply…; applied = true; }
if (applied || !kept.appliedKey) kept.appliedKey = setupKey(this.h.local());
```

Optional, one more line, same function: if `applied` and the key before the apply differed from `appliedKey` (an
unsent edit was just overwritten), set the same note the 409 path sets (`:566`).

**`sync.spec.ts` case:** needs a token that can be switched off, so extend `pc()` with `o.down` (a mutable flag the
`token` function reads: `async () => down.value ? null : token(...)`; `call()` throws `not signed in` at
`workspace.ts:594`, which is a failed push and a failed pull). Sequence: `a` creates the workspace; `b` checks.
`down = true`; `a` changes `slaMinutes` to 25; `a.ws.tick()`: the push fails. `down = false`;
`await a.ws.pull()` (the remote is unchanged: no apply). Advance the injected `now` by 61 s
(`pc(…, { now })`), `a.ws.tick()`, `await a.ws.pull()` to wait for the push. Assert: `b.ws.pull()` leaves
`b.config.settings.slaMinutes === 25`. Before the fix `b` stays at the old value (the edit never left `a`). Second
assertion for the optional line: with a remote change *and* an unsent edit, `a.ws.state.note` is set.

---

## Phase 3b — R4: the shape to build

### 3b.1 What is wrong, restated in the code's terms

| Where | What |
|---|---|
| `workspace.ts:55, 502` | A marks round every 2 minutes from every PC that is open. |
| `:219-238`, `:221` → `:606-610` | Full access: `list` of the whole marks collection, `pageSize=300`, **no `nextPageToken`**, so marks past 300 are never read; one document read charged per mark per round. |
| `:223-227`, `:241-253` | Limited member: `runQuery` `accountId IN [≤30]`, which has no 300 limit. |
| `:608` | `list` drops Firestore's status word. `get` (`:601`) too. `query` and `queryIn` and `commit` keep it — **but see 3b.4**. |
| `:188-192` | The round **reads first**, so a failed read means nothing is pushed either (SY2). |
| `:158` | Every workspace check also runs a full marks round, so a startup that runs three checks runs three full lists. |
| `:498-504`, `:500` | A failed check does not advance `kept.syncedAt` (only `pullNow` does, `:521`), so the tick retries it **every 60 s** for as long as it fails. |
| `:203` | `marks-pushed` is the only success line; a quiet success logs nothing. |

Observed on 9 Dec (audit §13, counted from `app.log` through Win32_Process): `query 429` ×18 and `list 429` ×8 in 15.8 minutes, and **over the whole 108-minute launch 112 × `query 429` and 54 × `list 429`, every one refused, none succeeded** (§5 below).

### 3b.2 The changed-since query — field, index, per-member scope

**The cursor field cannot be `at`.** A mark's `at` is the moment the person pressed the button on that PC's clock
(`core/mark-sync.ts:20-22`), and a PC that was offline pushes a mark made days ago. A query `at > lastSync` would
never see it. It must be a **server-written timestamp**.

- **New field `writtenAt`** on every mark document, set by the server in the same commit:
  `updateTransforms: [now('writtenAt')]` next to the existing `update` at `workspace.ts:199-202` (the `now()` helper
  is at `:638`, already used for `createdAt`, `lastSeen`, `invitedAt`). No extra write.
- **Cursor** = the largest `writtenAt` this PC has *read* (never a time taken after its own commit, so its own writes
  come back once as no-ops), kept in `workspace.json` (`Kept.marksCursor`, `workspace.ts:42`). Query
  `writtenAt > cursor − 2 minutes` and de-duplicate by `markId` on the client. The 2-minute overlap covers a
  transform timestamp that is earlier than the moment the write becomes visible **[UNVERIFIED]**; the re-read cost is
  the handful of marks written in that window.
- **Documents without `writtenAt`** (every mark written so far, and any written by an older copy of the app) are
  invisible to that query. They are picked up by the **full read**: no cursor yet (first launch of the new build, an
  `accessChanged` reset at `workspace.ts:152-153`), at startup, and at the 6-hourly check (`PULL_EVERY_MS`, `:51`).
  So an older copy's mark reaches a new copy within 6 hours at worst; no data migration is needed.
- **Keep a local copy of the workspace's marks** (`remoteMarks`, by `markId`, in `workspace.json` or a file beside it;
  at most M × ~100 bytes). Each round: merge the changed-since results into the copy, then call
  **`mergeMarks` unchanged with the whole copy as `remote`**. This is the part that keeps `core/mark-sync.ts`
  (`:93-153`) as it is: its put-back loop (`:139-149`) and its "this is the mark I sent" test (`:118`) need to see
  every mark, and with a changed-only `remote` a put-back would be pushed again every round. A full read replaces
  the copy wholesale, which is also when `staleCleared` (`:165`, `workspace.ts:210`) may run, since it needs the whole
  set; the deleted-on-server marks drop out of the copy then.
- **A press while a read is refused now goes up** (SY2): with a copy, `mergeMarks` can run against it, so a press is
  pushed whenever a write is allowed, even if the read failed. A successful `marks-pushed` during a read 429 is also
  the one observation that would show the read quota is spent while the write quota is not (3b.9).

**Queries, by member (the rule at `firestore.rules:150-151` stays as it is, `canSee` on the stored `accountId`):**

| Member | Query | Index |
|---|---|---|
| Whole business (`visible === null`) | `runQuery` on `marks`, `where writtenAt > T`, `orderBy writtenAt` | single-field, automatic |
| Limited (`visible` is a list) | `runQuery`, `where accountId IN [≤30 ids] AND writtenAt > T`, per chunk of 30 as `readMarks` already chunks (`:224-227`) | **composite `(accountId ASC, writtenAt ASC)` on collection `marks`** |

**The index is a deploy and the emulator will not catch its absence.** `firestore.indexes.json`'s own header says the
emulator does not enforce indexes (that is how the live service refused the group query while the tests passed).
Add to `"indexes"`: `{ "collectionGroup": "marks", "queryScope": "COLLECTION", "fields": [{ "fieldPath": "accountId", "order": "ASCENDING" }, { "fieldPath": "writtenAt", "order": "ASCENDING" }] }`.
`npm run cloud:deploy` (`package.json:24`) deploys rules and indexes together; an index takes minutes to build.
Builder's client must treat `FAILED_PRECONDITION` on this query as "fall back to the full read, and log the word"
(not as a refusal to back off from). Acceptance is one live call from the owner's PC after the deploy, not a test.

**Rules change (additive, so older copies keep working):** in the marks create/update rule (`:152-158`) add
`'writtenAt'` to `hasOnly` and `&& (!('writtenAt' in request.resource.data) || request.resource.data.writtenAt == request.time)`
(the pattern at `:61`). Optional, same edit, closes SY6: `&& request.resource.data.at <= request.time.toMillis() + 300000`
(a mark may not be dated more than five minutes ahead) **[UNVERIFIED: confirm the `toMillis()` form against the
emulator]**.

### 3b.3 Paging beyond 300

`list` (`:606-610`) loops on `nextPageToken` (pass `pageToken`), adds the documents of each page, and stops at a
hard cap of pages (say 50, 15,000 marks) with a logged `marks-list-capped` rather than an unbounded loop. Needed
only on the **full read**, which is now rare. `list` is also used for members and invites (`:430, 435`) and the owner
console (`:452, 455`); the same loop is right for them. `queryIn`/`runQuery` has no page limit of its own.

### 3b.4 Back-off on 429 that keeps Firestore's status word

- **The word.** v6.3.0's `query` already appends `body.error?.status` (`:619-622`, confirmed in the tag), yet the
  9 Dec log reads `query 429` with nothing after it. For `runQuery`, Firestore's REST error body is an **array**
  (`[ { "error": { "code": 429, … "status": "RESOURCE_EXHAUSTED" } } ]`) **[UNVERIFIED, from the REST reference as I
  remember it]**, so `body.error?.status` is undefined and the word is dropped exactly where it is wanted. Fix at
  the three places that read it (`:249`, `:620`, and `commit` `:628` which reads a single object): read
  `Array.isArray(body) ? body[0]?.error : body.error`. Give `list` (`:608`) and `get` (`:601`) the same: today they
  carry the status number only. The word is Firestore's own and safe for `app.log` (the code comment at `:616-618`
  says so). With the word, the log can finally say `RESOURCE_EXHAUSTED` (quota) against a different 429.
- **One back-off for the project, not one per call.** Quota is the project's; a 429 on any call means every other
  call will be refused too. A single `pausedUntil` in `Workspace`, set by any 429 or 5xx from any of: marks round,
  check, push, check-in. While it is in the future, `tick` starts none of them (`:498-504`); an explicit action by the
  person (a press, "sync now") may make one attempt.
- **Shape:** delay = `min(cap, base × 2^(n−1))` with ±20 % jitter, `n` = consecutive refusals, reset to 0 by any
  success. Base 2 minutes (the marks cadence), cap 30 minutes (so a suspension or a removal is still noticed within
  half an hour of the quota coming back). Honour a `retryDelay` if the error body carries one **[UNVERIFIED]**. The
  jitter matters at the reset: four PCs that all wait for the same instant would refuse each other again.
  **Offline (`fetch failed`) is not a refusal**: it costs nothing, so it keeps the 2-minute cadence and does not
  double.
- **The workspace check** (`:122-165`, `:500`): replace the fixed `retryAt = now + 60_000` with the same back-off,
  and make `check()` (`:120`) return the in-flight or queued check instead of queueing another. 9 Dec's launch
  logged three `query 429` within 11 s (at 6, 7 and 11 s), so three checks ran at start. `workspace.check()` has
  three call sites: `main.ts:195` (the cloud phase becomes signed-in), `:1417` (`workspace-sync` from the screen) and
  `:1423` (startup); which three ran is not in the log. Each would also have run a full marks round on success
  (`workspace.ts:158`): three full lists at one launch.
- **A refused check must not be a failed check for the person.** `unreachable()` (`:257-267`) says "could not be
  reached" for a quota refusal; with the word available it can say what happened, wording for Design.

### 3b.5 The counted success line

`marks-synced`, one line per **round that did something or every 30 minutes otherwise**, counts only (the log rule in
AGENTS.md): `{ event: 'marks-synced', mode: 'full' | 'changed', docs, applied, pushed, pages, ms }` where `docs` is the
number of documents Firestore returned (what is charged), `applied` the marks that changed on this PC, `pushed` the
marks sent. A round with `docs > 0` or `pushed > 0` or `mode === 'full'` logs at once; quiet rounds roll into a
`marks-heartbeat` line every 30 minutes: `{ rounds, docs, queries, writes, refused }` since the last one, `refused`
being the 429s. The heartbeat is the line that makes this PC's own Firestore reads countable per hour from its own
`app.log`, which is what 3b.9 needs. Add `reads` (documents) and `refused` to `workspace-found` too if cheap.

### 3b.6 The budget, restated for this shape

Per day, project-wide, free plan: **50,000 reads, 20,000 writes** (Google's pages, read 2026-11-29; reset around
midnight Pacific, 08:00Z in December). Assumptions, all unknown until Firestore is read: **M** marks in the
collection, **C** = 100 marks changed per day across the workspace (presses and put-backs), four PCs (the owner's with
all accounts, three managers' with about two accounts each, as in the earlier notes), a managers' share of marks
about M/3. "Left open" = 720 rounds a day; "intermittent" = 75 minutes = 37 rounds (Q14). Full reads F: left open
1 (startup) + 4 (6-hourly) = 5; intermittent 1.

**Today (full list every round, one read per mark):**

| M | 4 PCs intermittent: 148 × M | the 9 Dec shape: 3 left open + 1 intermittent: 2,197 × M |
|---|---|---|
| 50 | 7,400 | 109,850 |
| 150 | 22,200 | 329,550 |
| 300 | 44,400 | 659,100 |

Arithmetic on the 9 Dec fact: quota already gone 5.7 hours after the reset, from PCs that were open (171 rounds each
by then): three PCs → 513 rounds, so M ≥ 98; four PCs → 684 rounds, so M ≥ 74. A collection of about 100 marks,
listed by managers' PCs left open, is enough. (An inference: no manager's log read, Firestore not read.)

**Proposed (changed-since + copy; full read at startup and 6-hourly; checks deduped):** per PC per day
`rounds × 1` (a minimum charge per query; limited members: `× the number of accounts` if each `IN` value is billed as
its own query, **[UNVERIFIED]**, taken as the worst case) `+ 1.2 × C` (each change downloaded once, with the overlap
and the echo of its own writes) `+ F × M_visible`, plus about 150 for checks, members lists and the owner console.

| M (M_visible per manager = M/3) | Owner left open | Manager left open (2 accounts) | All 4 left open | 1 intermittent + 3 left open | All 4 intermittent |
|---|---|---|---|---|---|
| 50 | 720+120+250+150 = 1,240 | 1,440+120+85+150 = 1,795 | 6,625 | 5,742 | ≈ 1,440 |
| 150 | 720+120+750+150 = 1,740 | 1,440+120+250+150 = 1,960 | 7,620 | 6,337 | ≈ 1,640 |
| 300 | 720+120+1,500+150 = 2,490 | 1,440+120+500+150 = 2,210 | 9,120 | 7,237 | ≈ 1,940 |

(Fourth column: the owner intermittent, 37+120+M+150, and three managers left open. Last column: the owner as above
and each manager 74+120+M/3+150.) **Worst case about 9,100 reads a day, 18 % of the free 50,000, with every PC left
open and 300 marks**, against 44,400 to 659,100 for the same marks today. The break-even M for "all four left open"
(6,120 + 10 × M = 50,000) is about 4,400 marks. If the full-read cadence were lowered to every 2 hours
(older copies' marks arrive faster), the left-open owner at M = 300 costs 720+120+13×300+150 = 4,890 and the all-open
total stays under 20,000.

**Writes:** a press is one write (+ one on put-back) and one delete when a cleared mark ages out
(`workspace.ts:210-213`, ≤ 100 per full read); `writtenAt` is a field transform in the same write. 100 changes a
day → about 200 writes, 100 deletes, plus 1 check-in write per PC per day: **about 300 of 20,000**. R11's later
traffic (a conversation per account) will add to this; the same `writtenAt` cursor serves it.

### 3b.7 What the screen needs

**One field**: `marksSyncedAt` on the member state (`WorkspaceState`, `workspace.ts:36-38`): the time of the last marks
round that completed without error (read, merge and any push), in milliseconds; 0 = not yet on this PC. Set at the end
of `marksNow` (`:205-207`), kept in `workspace.json` so a restart shows the true last success. The Settings›Workspace
card (and wherever Design wants it) says "Marks shared at 14:32", and, when it is older than a few minutes while the
app is open, "Marks not shared since …". The same field, compared with now, is the whole "is this PC in step" answer.
A **second, optional** field `marksRefused: boolean` (true while the latest attempt was a 429) lets the line say
"the workspace's daily limit is used up; it resumes by itself" instead of a bare time; Design's call. The setup's own
`syncedAt` (`:42`) is already shown and is not this.

### 3b.8 Order of release, and what the emulator cannot prove

1. `cloud:deploy` the **index** and the additive **rules** first (owner's go, reported before and logged after; the
   deploy is one command for both). Older copies keep working: they write no `writtenAt`, which the rule allows, and
   read as before.
2. Release the client. 3. A live check from the owner's PC through Win32_Process: `marks-synced` appears with
   `mode: 'full'` once at start and `mode: 'changed'` after; no `FAILED_PRECONDITION`.
3. The 3a rule (`myAccounts(wid) == null` on config writes) ships in the same deploy; its client half ships with the
   client.

The emulator proves the rules (`rules:test`) and the client logic against the fake; it cannot prove the composite
index, a real 429, Firestore's timestamp ordering or its billing. The tests Builder can write: (a) a mark from PC `a`
reaches `b` through changed-since only (no full read) — count the documents the fake returned; (b) a mark with an old
`at` written late arrives; (c) a limited member's query returns only their accounts and the refused case is the
allowed query plus an `accountId` they may not see; (d) a put-back of an **unchanged** mark is pushed once, not every
round; (e) the 429 test: a fake that returns 429 with `RESOURCE_EXHAUSTED` — the delay doubles with jitter, resets on
success, and a press still pushes; (f) three `check()` calls at once run one; (g) `list` with 700 marks returns 700;
(h) the 3a cases above.

### 3b.9 Not in scope but adjacent (for Chief's list)

SY5 (a press during a push is lost or reversed) and SY7 (a PC away over 30 days, or one that lost `workspace.json`,
can undo a put-back) are not closed by this shape; SY7 is helped by the full read at launch. SY3's second half
(marks never expire) is not touched. SY19 (marks pushed for accounts outside the workspace) is HIGH and separate.

---

## The live question — whose PCs spend the project's quota

**What is known (from the log and the code, not from Firestore):** on 9 Dec every Firestore call from the owner's PC
was refused from second 6 of the launch, a PC that had not run for nine days, and **kept being refused for the whole
108 minutes** (§5). Both call shapes were refused (`query` and `list`), reads only (the app never reached a write).
The 429 body's status word is missing from the log (3b.4), so the log alone cannot say `RESOURCE_EXHAUSTED`. If the
cause is the daily quota, the reset (about 08:00Z) had passed 5.7 hours before the launch and the day's 50,000 reads
were already gone — spent by other PCs; the owner's was off. That is an inference.

**What would show it, for the owner (one line per source):**

1. **The Firebase console's usage graph** (project `unified-messenger-5549a` → Build → Firestore Database → *Usage*
   tab): reads per day for the last 30 days against the 50,000 line, and today by hour. Look at 9 Dec: if reads reach
   50,000 (the line) before 13:44Z (18:44 Pakistan), the quota was spent by others; if they are far below it, the
   refusal is not the daily quota and the whole 3b budget changes. Only the owner can open it.
2. **Whose PCs were awake**, without the console: the app's own Settings › Workspace people list shows each member's
   *last seen* (a PC's check-in is written at most once a day, `workspace.ts:577-586`). A manager's PC left open
   checks in every day it runs; the owner can read, per person, whether they were seen on 9 Dec (and on the days
   in the graph that spiked).
3. **Each PC's own count from now on** — the `marks-heartbeat` line (3b.5) puts `docs` and `refused` per 30 minutes in
   that PC's `app.log`. A manager's own log is read only with that manager's consent (Q20); the lighter way is the
   in-app "Save a copy" support report, which carries counts only and which the manager sends themselves.
4. **A write that succeeds while reads are refused** shows the read quota alone is spent: the SY2 fix makes a press
   push even when the read fails, so a `marks-pushed` line beside a `list 429` is that evidence.

---

## 5. The later window of the 9 Dec launch (the open follow-up from Chief of Staff)

Counted from `app.log` through Win32_Process (`later1209.ps1`, scratchpad), ids first 8 characters, 30-minute buckets
from the 13:43:46Z startup. **The launch ran 108 minutes (to 15:31:53Z) and ended with no `quitting` or `quit`
line**: the next line is a new `startup`, so it was killed, crashed or powered off (the 31 % no-quit shape of the
audit).

- **The bridge counts settle.** 6c604e13: 35→1000 chats in the first 30 minutes, awaiting 6…174 then **109–110 for
  the next 78 minutes**; held 1142→1148. b87bf7cd: awaiting 125 flat from 30 min on, held 2389→2396. de1b5592:
  chats 39→916 then 916→919, awaiting 113 flat. The 33 at 15 minutes (audit §13) was a warm-up value, not a
  state: it ended at 113.
- **de1b5592 does not reach the cap again today**: 919 at the end, rising one or two chats at a time, never
  capped, no `limit`/`held` on any of its reads. Why its history shows 17 % capped reads and now 914–919 is still
  unexplained (counts only); a smaller store now, or a different setting then, cannot be told apart from this.
- **The 429s continued for the whole launch, without one success**: `marks-sync-failed` `list 429` 15, 15, 15, 9 per
  30-minute bucket (every 2-minute round, 54 in all); `workspace-check-failed` `query 429` 32, 30, 30, 20 (one a
  minute, 112 in all). **Every attempt was refused for 108 minutes of the Pakistan evening** (13:44–15:32Z = 18:44–
  20:32), i.e. the project was refusing reads from 5.7 to 7.5 hours after a midnight-Pacific reset.
- 19 alerts in the launch (7, 3, 5, 4 per bucket); 8 `read-failed` all in the first 4 minutes, none after.

---

## Questions and decisions, for Chief of Staff

1. **Invariant "an admin sees the whole business"** (3a, related): rule on member documents, HIGH, owner's call.
2. **Full-read cadence** for older copies' marks: 6 hours as written, or 2 hours (3b.6 prices both).
3. **Back-off cap** 30 minutes (3b.4): a suspension or removal can take that long to reach a PC that is being refused.
4. **Wording** for the limited-admin refusal, the refused-by-quota line and `marksSyncedAt` is Design's.
5. The `at`-ahead bound (SY6) rides in the same rules edit if wanted; it is optional.

## What this does not cover, and what I could not verify

Nothing here ran against Firestore. **[UNVERIFIED]** items: the `runQuery` error body being an array; that the
composite index is required and sufficient for `IN` + range and how `IN` is billed per value; transform-timestamp
ordering (the 2-minute overlap); the `toMillis()` rules form; that a `retryDelay` is ever returned. Real unknowns: the
mark count M and the changes per day C (the budget is a table in M for that reason); whether a limited admin exists
today; the contents of the console's usage graph. No manager's PC or log was read.

---

## Addendum (QA's acceptance list, 220068a): the index, and the cursor against clock skew

### A.1 The composite index for a limited member, and why its deploy is its own step

- **What `v6/cloud/firestore.indexes.json` must carry.** Its `"indexes"` array is empty today (`:3`); it holds only the
  two collection-group overrides for `members.email` and `invites.email` (`:4-25`). Add one entry to `"indexes"`:

  ```
  { "collectionGroup": "marks", "queryScope": "COLLECTION",
    "fields": [ { "fieldPath": "accountId", "order": "ASCENDING" },
                { "fieldPath": "writtenAt", "order": "ASCENDING" } ] }
  ```
  Equality or `IN` field first, the range field last **[UNVERIFIED: Firestore's rule for `IN` + range on another
  field, from the documentation as I remember it; the console reports the exact index it wants if this is wrong]**.
  The query it serves is `readMarks`' limited-member branch (`workspace.ts:223-227`), `accountId IN [≤30] AND
  writtenAt > T`. The whole-business query (`writtenAt > T` alone, `:221`) needs only the automatic single-field index
  and no entry. Note this is `writtenAt`, not `at` (A.2): an index on `at` would serve the wrong cursor.
- **The emulator enforces no indexes.** The file's own header says so (`firestore.indexes.json:2`), and two lessons
  record what that cost: `docs/memory/lessons/v6-group-query-needs-an-index-the-emulator-never-asks-for.md` (the live
  service refused the members group query with `400 FAILED_PRECONDITION` while every test passed) and
  `v6-rules-tested-on-the-emulator-are-not-rules-deployed.md`. So `rules:test` and `sync.spec` can be green and the
  query still fail live for every restricted member. The client must therefore treat `FAILED_PRECONDITION` on this
  query as "read everything instead and log the word" (it is not a back-off case), and the acceptance for the index
  is a live call, not a test.
- **Its deploy is a separate `cloud:deploy`, with the owner's go.** `npm run cloud:deploy` is
  `firebase deploy --only firestore --project unified-messenger-5549a` (`package.json:24`), which sends rules **and**
  indexes together. The index alone is `firebase deploy --only firestore:indexes --project unified-messenger-5549a`
  (not an npm script today). AGENTS.md: the command is written out, the owner's go is waited for, the run is logged
  after. Order: **index first, alone**, because an index builds asynchronously (minutes, longer with more documents)
  and a query that arrives before it is `READY` fails; check the console's Firestore › Indexes tab for it enabled;
  then the additive rules (`writtenAt` optional, the 3a `myAccounts(wid) == null` on config writes); then the client
  release. Older copies are unaffected by the index and by the additive rules.

### A.2 The cursor and the PCs' clocks — which fits this codebase

**Where `at` is set today (all on the PC's own `Date.now()`):**

| Mark | Where `at` comes from |
|---|---|
| Handled | `main.ts:892` `markHandled(overrides, id, key, chat.lastActivity, Date.now())`; stored by `core/awaiting-overrides.ts:20` |
| Snoozed | `main.ts:898` `snooze(…, Date.now())` (`awaiting-overrides.ts:23`) |
| Not a customer | `main.ts:1127` `markNotCustomer(overrides, accountId, key, Date.now())` (`awaiting-overrides.ts:26`) |
| Put-back | `core/mark-sync.ts:147-148`: `cleared` with `at: Math.max(now, at + 1)`, where `now` is the workspace's clock, `workspace.ts:101, 194` |
| Carried to Firestore | `mark-sync.ts:47-52` (`shared`), written by `workspace.ts:199-202`; no `at` at all on a v5-imported mark (`mark-sync.ts:44-45`: it loses to anything dated) |

**What `at` is used for, and what it must keep doing:** it decides **which press wins** (`mark-sync.ts:111, 115, 132-133`)
and when a put-back ages out (`staleCleared`, `:165-166`, 30 days). That is the mark's own moment, chosen on purpose
(`:20-22`), and a skewed PC clock already decides ties wrongly, which the code accepts (`mark-sync.ts:89-91`; SY6 in
the audit). **That stays on `at`.** The question here is only the **cursor**: which documents a PC has not yet seen.

**Verdict: the cursor is a server timestamp, queried on that field; an overlap window rides on top of it as a margin,
and cannot replace it.**

- **Why an overlap on `at` alone cannot work.** A window of N minutes on `at` assumes `at` is close to the time the
  document became visible. Neither holds: an offline press is written days after its `at`
  (`workspace.ts:176-177`: a mark held here "goes with the next round that succeeds"), and a PC whose clock is one hour
  behind writes marks that are "an hour old" the moment they exist. Any N small enough to be cheap loses them; any N
  large enough to keep them is a full read.
- **Why the server timestamp fits this codebase.** The mechanism is already in use and tested: the field transform
  `now(fieldPath)` = `{ fieldPath, setToServerValue: 'REQUEST_TIME' }` (`workspace.ts:638`; `serverTimestamp()` is the
  Web SDK's name for the same thing), used at `:303` (`createdAt`), `:305` (`joinedAt`, `lastSeen`), `:308`/`:552`
  (`updatedAt`), `:359` (`invitedAt`), `:582` (`lastSeen`), each paired with a rule `field == request.time`
  (`firestore.rules:61, 80-81, 100, 123, 138`). A mark write gains `updateTransforms: [now('writtenAt')]` at
  `workspace.ts:199-202` and the rule gains the same shape. The cursor is then the server's clock for every PC, so no
  PC's skew changes which documents come back.
- **The overlap still earns its place, smaller, on `writtenAt`.** A request's server time can precede the moment the
  write is visible to a reader **[UNVERIFIED]**; reading `writtenAt > cursor − 2 minutes` and de-duplicating by
  `markId` costs only the few marks written in those two minutes and closes that gap.
- **Precision.** `fromFs` turns a timestamp into milliseconds with `Date.parse` (`core/workspace-sync.ts:114`),
  dropping Firestore's microseconds. Keep the cursor as the ISO string the document returned (`Kept.marksCursor`),
  or floor it; a cursor that is slightly low only re-reads a document the de-duplication discards, one that is
  slightly high could lose one.
- **The `at` clamp is separate and optional** (SY6): `at <= request.time + 5 minutes` in the same rules edit stops a
  far-future `at` from making a conversation unmarkable from correct PCs; it does not change the cursor.

**A test that pins it** (`sync.spec.ts`, with `pc(…, { now })`, `:48`): PC `a` has its clock set a day behind and
presses a mark; PC `b`, clock correct, runs a changed-since round with a cursor taken after `a`'s `at` and gets it
(a naive `at > cursor` returns nothing, which is the red case); and an offline press made three days before it is
written is still delivered.
