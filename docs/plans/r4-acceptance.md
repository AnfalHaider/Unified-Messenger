# R4 acceptance: the marks sync rebuilt, plus SY10 and SY11 (improvement plan Phase 3a and 3b)

Written by UM · QA on 2026-12-20, before Builder cuts `um-phase3-sync`, from the plan (§4 Phase 3), the audit rows
SY1 to SY4, SY10, SY11, SY13 and SY21, Researcher's Part B (`docs/research/stale-reads-and-marks-sync-2026-11-29.md`,
options B.4) and the code as it stands on `dev` at 51c7f53 (`app/workspace.ts`, `core/mark-sync.ts`,
`cloud/firestore.rules`, `cloud/rules.spec.ts`, `cloud/sync.spec.ts`). **HIGH:** the owner's go is Q19, typed in the Chief
of Staff chat 2026-12-20 ("Yes, go"), for 3a and 3b. Researcher's build notes
(`phase3-sync-build-notes-2026-12-20.md`) have not landed; **every field, constant and log-line name below is a
placeholder in `⟨angle brackets⟩` and is filled from the notes**, the way `r1-acceptance.md` took Builder's names. A
check states the behaviour and the figure, never the mechanism; where the audit left something UNKNOWN it says so.

Every check gets PASS, FAIL, UNKNOWN or NOT RUN with the evidence beside it. The findings shape is at the end.

**What the emulator cannot prove, up front** (the repository has been bitten by it once: `cloud/firestore.indexes.json`
records "the rules tests passed while the live service refused the same query"). The Firestore emulator does not
enforce composite indexes and does not bill reads. So: (1) any new query shape has a static check that its index is
declared (A14) and a live check that the real service accepts it (D2); (2) the read budget is **counted** by a fake in
node (A11), and confirmed only by the console's own figure and the app's counted log (D3, D4).

## Invented data (one set)

One workspace `w1`, five invented people, four accounts, all invented:

| Who | Role | Accounts | Used for |
|---|---|---|---|
| OWNER | admin | all (field absent) | the all-access admin: the whole-collection reader and the setup's only legitimate writer |
| LIMITED-ADMIN | admin | `['a1']` | SY10: must not be able to write the setup |
| STAFF | member | `['a1']` | the member scope on the marks query |
| STAFF-2 | member | `['a2']` | proves two limited members do not see each other's marks |
| STRANGER | none | none | refused throughout |

Accounts `a1` (F-11 WhatsApp), `a2` (DHA-2 WhatsApp), `a3` (F-11 Instagram), `a4` (Clifton WhatsApp). Marks: M ∈ {0, 5,
305, 1,000} invented chats spread over the accounts (the 305 and 1,000 cases are the paging cases, A6); every key is an
invented number, never a real customer. Time is the Workspace class's injected `now`, so a day is simulated, not waited.

---

## A. Node: the merge, the back-off, the counting, the paging

Run as `node --test` on `core/` and on `app/workspace.ts` with an **injected `fetch` and clock** (a fault-injecting
fake that answers per request: pages, 429, 401, 403, 500, network failure, and counts documents returned), plus the
emulator-backed `cloud/sync.spec.ts` for the checks marked (E). Written first, red on `dev` where noted.

| ID | Check | Expected | Today (`dev`) | Result | Evidence |
|---|---|---|---|---|---|
| R4-A1 | The merge rules are unchanged | every existing `core/mark-sync.test.ts` case passes unmodified: the newest press wins, a put-back (`cleared`) beats an older mark, a limited member's marks stay inside their accounts | green | — | |
| R4-A2 | **Changed-since** | a round asks for marks newer than this PC's cursor, not the whole collection; with 0 changed marks the round reads ≤ 1 document (Firestore's minimum charge per query); the cursor is stored on this PC and survives a restart | red: lists everything (`workspace.ts:222-231`, `list` at `:606-610`) | — | |
| R4-A3 | The cursor moves only on a whole successful round | a round that read and then failed to apply or push leaves the cursor where it was; the next round sees the same marks again; nothing is skipped | n/a | — | |
| R4-A4 | **Clock skew cannot lose a mark** | a mark written by a PC whose clock is 1 h behind (its `at` older than every other PC's cursor) still reaches the other PCs within one cycle. If the cursor is a client time, the design must carry an overlap window or use the server's own time; this check fails a naive `at > cursor` | n/a (new risk of option B.4-2) | — | |
| R4-A5 | A server-side deletion is not resurrected | after `staleCleared` tidies a put-back, no PC pushes it back from its own `pushedMarks`; a mark deleted on the server is not seen by a changed-since read, and stays on a PC only until its own expiry (the trade-off Researcher named) | n/a | — | |
| R4-A6 | **Paging past 300** | with M = 305 and M = 1,000 the PC reads all of them, in pages, following `nextPageToken` until it is absent; the 301st and the 1,000th mark both arrive; a server that returns the same token for ever stops at a bound with a logged reason, never loops | red: `pageSize=300`, no token read (SY3) | — | |
| R4-A7 | **A 429 keeps the status word** | a 429 from the list or the query carries `429` and Firestore's `RESOURCE_EXHAUSTED` into the logged `marks-sync-failed` error (the `list` path drops it today; `query` and `commit` keep it); a network failure still reads as `fetch failed` and is never labelled 429 | red for `list` | — | |
| R4-A8 | **The next try is later after a 429** | the gap before the next round grows on each consecutive 429, up to a ceiling ⟨Builder's⟩, never shorter than the plain cadence; a `Retry-After` the service sends is honoured as a minimum if present; the first success returns the cadence to normal; asserted as properties (increasing, capped, reset), with the numbers pinned once Builder states them | red: every 2 min regardless (`workspace.ts:55, 502`) | — | |
| R4-A9 | A press during a back-off is kept, not lost | a Handled pressed while backing off is stored locally, no request is sent until the back-off ends, then it is pushed in one round; the screen's "kept on this PC" state stays true | n/a | — | |
| R4-A10 | **A success logs a counted line** | a successful round that changed something logs ⟨`marks-synced`⟩ with numbers only (read, pushed, applied, cursor age); a quiet success logs at most one line an hour, so a day is at most 24 lines per PC, not 720; no account id beyond what `app.log` already carries, never a key, name or number | red: only failures and pushes log (B.1) | — | |
| R4-A11 | **The read budget, counted** | a fake counts documents returned. Four PCs open for a simulated full day (720 rounds each) with M = 100 marks and a handful of changes: total reads ≤ 4,000 (plan §4: 2,000 to 4,000 for four PCs). The same fake on `dev` returns the baseline `720 × M × P`-order figure, recorded first as the red | red (about 288,000 by the audit's formula; the figure is recorded, not assumed) | — | |
| R4-A12 | **A failed read never blocks the push** (SY2) | with every read answering 500 or 429, a locally pressed mark is still pushed; the push carries only what this PC changed; `pushedMarks` records only what was sent; nothing is merged from a read that did not happen | red: `readMarks` throws before the push (`workspace.ts:192-207`) | — | |
| R4-A13 | A failed push loses nothing | a push that fails (network, 429, 500) leaves the mark held and sent on the next successful round; sent once, not twice | n/a | — | |
| R4-A14 | **The index is declared** (static) | every query shape the build issues has its composite or single-field index in `cloud/firestore.indexes.json`, read by a test that parses the query the code builds and the indexes file; the limited member's `accountId IN` plus a range on `at` needs one. *This is the emulator's blind spot, so it is a static check, not a run.* | n/a | — | |
| R4-A15 | The workspace check's own 429 | a `query 429` on the membership check carries the status word, backs off the same way, and does **not** turn the PC "unreachable" or lock it; the reconnect clock (seven days) is not advanced by a 429, nor reset (SY13, plan 3b: "the workspace check's own 429 path handled the same way") | red: any non-OK reads as unreachable | — | |
| R4-A16 | A suspended workspace does not poll for ever | a suspended workspace's checks follow the same back-off and `syncedAt` rules; no round per minute (SY15; the plan's 3b budget assumes it. If Builder leaves it, this check is NOTE and the reason is named) | red: a full check each minute | — | |
| R4-A17 | Two PCs converge (E) | in `sync.spec.ts`: Handled on PC A reaches PC B in one round of B; a put-back reaches it too; a limited member's PC never receives another account's mark (extends the 6.7 tests) | green today | — | |

## B. `rules:test` (the emulator): the safety rules and the member scope

`npm run rules:test` runs `cloud/rules.spec.ts` and `cloud/sync.spec.ts` against the Firestore emulator (Java 21+).
**Each new case is the allowed write plus the one thing that must fail, and is broken on purpose once to see it go red**
(AGENTS.md gotcha; the result is written next to the case).

| ID | Check | The allowed half | The refused half (the only difference) | Result | Evidence |
|---|---|---|---|---|---|
| R4-B1 | **SY10: a limited-access admin cannot write the setup** | OWNER (admin, no `accounts` field) writes `config/main` with a valid `accounts`/`locations`/`settings`/`updatedAt`/`updatedBy` document: succeeds | the same document written by LIMITED-ADMIN (admin whose member entry has `accounts: ['a1']`): refused | — | |
| R4-B2 | The same, from the client | `sync.spec.ts` (E): LIMITED-ADMIN's PC, after a local edit, sends **no** commit (the fake counts zero writes to `config/main`) and shows a note; OWNER's PC edit is sent as before. The rule is the backstop, the client is the first line | — | — | |
| R4-B3 | **SY11: a pull cannot mark an unsent edit as synced** (E, not a rules case: no rule can see this) | admin edits the setup while the push is failing; a pull then succeeds; the next tick still pushes the edit, the "kept on this PC and sent when the connection is back" message stays true until it has been sent, and `appliedKey` is set only when the setup was applied or sent | the same sequence on `dev` loses the edit (red first: record it) | — | |
| R4-B4 | **The member scope on the marks query** | STAFF's changed-since query `accountId IN ['a1'] AND at > t` succeeds and returns only `a1` marks | the same query without the `accountId` filter (a bare `at > t` listing) is refused for STAFF, because the rules judge each document; and STAFF-2's `['a2']` query never returns `a1` marks | — | |
| R4-B5 | The whole-collection reader | OWNER (all-access) reads changed-since marks across all accounts | STAFF with the same bare query: refused (as today for a listing) | — | |
| R4-B6 | A mark's shape is unchanged | a mark with the five known fields (and any new field Builder adds, named in the rules' `hasOnly`) is stored | a mark with an extra field (`customer`, `preview`) is refused, as today (`rules.spec.ts:265-303`) | — | |
| R4-B7 | A new server-time field, if Builder adds one | the field is accepted only as the server's time (`== request.time`) | a client-supplied value is refused | — | |
| R4-B8 | SY21 (optional, if Builder takes it) | STAFF updates a mark for `a1` | STAFF overwrites an existing mark on `a2` by id: refused (`firestore.rules:152-160`) | — | |
| R4-B9 | Break-on-purpose record | for B1, B4, B6 and B7, the rule is weakened once, the case is seen to fail, the rule is restored; the three outputs are pasted | — | — | |

## C. Smoke (Playwright-Electron): a fake Firestore that fails, and the screen's line

**Today's `fakeCloud()` in `tests/smoke.spec.ts` answers only the sign-in endpoints; no smoke test has a Firestore
that answers at all** (`UM_FIRESTORE` points at a closed port), and the audit names the gap: the fake never fails.
QA writes a **fake Firestore** beside it: `get` and `list` and `runQuery` and `commit` for one invented workspace, pages,
a switch that answers 429 `RESOURCE_EXHAUSTED` for the next *n* requests then succeeds, a count of documents returned,
and the request log. The app is started on a seeded member (`workspace.json` kept state of a member of `w1`, read-only
seeds; every URL points at the fake; nothing reaches Google or Firebase).

| ID | Check | Expected | Result | Evidence |
|---|---|---|---|---|
| R4-C1 | 429 then success, end to end | the fake answers 429 for the first *n* marks requests then 200; `app.log` shows `marks-sync-failed` with `429` and `RESOURCE_EXHAUSTED`, the gaps between the failed requests (read from the fake's request log) grow, then a ⟨`marks-synced`⟩ line, and no further failures | — | |
| R4-C2 | A press during the outage | Handled pressed while the fake answers 429: the chat leaves the line at once and stays off it; after the fake recovers, the fake has received exactly one write for that mark | — | |
| R4-C3 | **The screen says when the last sync succeeded** | Settings (and wherever Design puts it) carries a line ⟨Design's words⟩: during the outage it says the last success was before it, with the time, never "up to date"; after recovery it says the time of the success; the shown time is the last *successful* sync, not the last attempt (the audit's SY4: today Settings shows only the six-hourly setup time). **The line is not in any approved drawing yet; it is drawn first (Anything a person looks at is drawn before it is built) and this check waits for that drawing** | — | |
| R4-C4 | The status word on screen is honest | a 429 never reads as "unreachable" or "check your internet"; a network failure never reads as a quota fault | — | |
| R4-C5 | Reads counted in the app's own log | over a launch with the fake holding 305 marks, `app.log` carries a counted line whose numbers add up to what the fake returned (read count, pages), numbers only | — | |
| R4-C6 | Nothing leaves | `grep` of `app.log` for every seeded key and number = 0; the fake received only the fields a mark has | — | |
| R4-C7 | The gate | the R4 smoke tests pass twice on the final tip, with the rest of the suite (the two-green-runs rule) | — | |
| R4-C8 | Accessibility | if the screen gains a line, the suite's a11y test seeds it (a failing sync and a recovered one), light and dark | — | |

## D. Live tier (the owner's installation; Q18's guardrails; counts and states only; designed here, not run)

Everything here is under the live guardrails (`test-design-2026-12-08.md` §4 to §7; the owner's Q18): read-only, counts
and states, never a name, number or message; nothing written under the owner's data folder; every line written out before
it runs and logged after; Hotfix owns the owner's-PC lines and the owner runs them; Chief of Staff reads the scrubber and
registry first. **QA presses nothing and sends nothing**: a mark pressed on the owner's PC is a write of a customer's
conversation key to the real Firestore, which is the owner's to do in their ordinary work, never a test action. So the live
checks are *observations of the owner's own work*, pre-registered, read afterwards.

| ID | Pre-registered expectation | How it is read (counts only) | Result |
|---|---|---|---|
| R4-D1 | After the owner's own Handled, `app.log` shows ⟨`marks-pushed`⟩ and a ⟨`marks-synced`⟩ on the other PC within one cycle (the cadence Builder states) | the log lines of the owner's PC and of one manager's PC (with that manager's consent, Q20), by `Win32_Process`, timestamps and counts only; the press itself is the app's existing counts-only line | UNKNOWN until run |
| R4-D2 | The changed-since query is **accepted by the real service**: no `FAILED_PRECONDITION` (a missing index), no 400, on a limited member's PC and on the owner's PC | `marks-sync-failed` lines by status word for one day; requires the indexes to be deployed, which is `npm run cloud:deploy` and **a separate go, written out before and logged after** (AGENTS.md) | UNKNOWN until run |
| R4-D3 | A full day with zero `marks-sync-failed` carrying 429 on every PC that ran it | a count of lines per PC per day | UNKNOWN until run |
| R4-D4 | The day's Firestore reads, from the project's own usage figure, are within the plan's 2,000 to 4,000 for four PCs and far under today's roughly 209,000 on the owner's PC alone | the **owner** reads the console usage figure and tells Chief of Staff the number; QA never opens the console and never holds a credential | UNKNOWN until run |
| R4-D5 | Marks 301 and beyond arrive: a workspace with more than 300 marks, after the build, on an all-access PC and a limited PC, lists the same set | counts of marks per account on each PC from the app's counted line; UNKNOWN whether M exceeds 300 today (audit SY3), and this check records the real M for the first time | UNKNOWN until run |

**Order of the live work:** after the build is merged to `dev`, released, and the indexes are deployed (each its own go);
none of it runs before, and none of it is a precondition for the node, rules and smoke tiers above.

## E. Docs against what landed

| ID | Check | Expected | Result |
|---|---|---|---|
| R4-E1 | `site/privacy.html`, Settings › Privacy and `site/site.test.ts` | unchanged by 3b (the four marks only; this phase widens nothing). A changed line here is a FAIL: R11 is the next phase's widening, not this one's | — |
| R4-E2 | `CHANGELOG.md` | a customer-readable entry: marks reach other PCs reliably and the app says when it last synced | — |
| R4-E3 | `docs/revamp/roadmap.md`, `v6/README.md`, `AGENTS.md` | rows closed with the sha; no sentence made false (the AGENTS.md hard constraints are untouched) | — |
| R4-E4 | Board | R4 row carries QA's results, shas, the red baselines and the owner's go (Q19) | — |

## F. The gate, on Builder's branch `um-phase3-sync`, before merge

`npm run typecheck`; `npm test` (count stated, not assumed); `npm run rules:test` (**required**: the change touches
`cloud/`), with its output pasted; `npm run smoke` twice (the two-green-runs rule), summaries pasted whole. The runs
execute in Builder's worktree with Builder held idle, QA announcing start and end; the shared checkout stays on `dev`.

---

## The findings shape (for every FAIL)

```
QA-R4-<n> · <BLOCKS | FIX BEFORE MERGE | NOTE> · <check id>
Checked:  <what, and how>
Expected: <the figure or words>
Saw:      <what, or UNKNOWN and what is missing>
Evidence: <command and output | file:line>
Fix is:   Builder's | Design's | docs (which file) | nobody's
```

BLOCKS: a mark lost or resurrected; a mark outside a member's accounts read or written; a limited admin's setup
write accepted; an unsent edit lost; the read budget exceeded; any oversight data beyond the four marks leaving the PC;
a rule weakened and not caught by a test; a gate leg red twice. FIX BEFORE MERGE: a status word dropped; back-off
absent or not growing; a counted line missing or too frequent; an index missing; words differ from the drawing; a doc
made false. NOTE: true and worth knowing. A check QA could not run is UNKNOWN with the reason, never PASS.
