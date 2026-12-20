# Test design — three tiers, with a live tier on the owner's installation (R17)

Written by UM · QA on 2026-12-08. **Designed, not run.** Nothing in this document has touched the owner's
installation, and nothing in it is built: the harness it describes is a proposal until Chief of Staff and the
owner read it. Owner's words: "design tests accordingly" (2026-12-08, R17); and, for the third tier, Q18: "you
can use my local installation to test since it have whatsapp logged in, so the tests are realistic." The
guardrails below are Q18's recommendation, which the owner accepted as written.

Read with: `docs/plans/BOARD.md` (R1, R4, R8, R9, R11, R12, R13, R17; Q15, Q18), `docs/plans/r1-acceptance.md`
(the model of an acceptance list), the research notes in `docs/research/` (the facts the expectations come
from), and the lessons `tooling-cdp-verify-probe-target`, `v6-smoke-tests-run-the-built-screens`,
`v6-a-slow-quit-is-the-process-not-the-app-and-a-shared-machine-contaminates-the-measurement`.

---

## 1. The point of three tiers

A test answers one question about one thing. Each tier below is the cheapest place a class of question can be
answered honestly, and each is **blind** to something the next one sees. The failure this design prevents is
a green tier being read as proof of what it cannot see: the 2026-11 smoke runs were green on invented data
while the owner's PC showed chats pending that a manager's PC showed replied (R8).

| Tier | What runs | Data | Runs where, how often | Gate? |
|---|---|---|---|---|
| **1 · Node** | `npm test` — the logic in `v6/core/` and the pure parts of `app/` and `channels/` | Invented, in the test | Anywhere, seconds, every commit | Yes |
| **2 · Smoke** | `npm run smoke` — Playwright drives the real Electron app | Invented: seeded data folders, fixture pages, fakes for Google, Firebase, Ollama | The shared checkout or a worktree, about 4 minutes, two green runs per change | Yes |
| **3 · Live** | A QA harness reads the owner's running app through its debugging port | The owner's real accounts, **read-only, counts and states only** | The owner's PC, after opening hours, on request, never in CI | **No.** Evidence for rows that name it; never a release gate |

---

## 2. What each tier proves and cannot

### Tier 1 — Node (`node --test`, `*.test.ts` beside the code)

- **Proves:** a rule is right for the inputs the test gives it. Reply-need verdicts, the waiting predicate,
  the sticky-verdict rule, freshness wording, the read cap's cases (`core/read-cap.test.ts`), report arithmetic,
  business hours, back-fill arithmetic over message lists, the marks merge rule ("latest observation wins" as a
  property: commutative, associative, idempotent, only ever raises `at`), a sync planner's read and write counts
  per cycle against the free-plan budget.
- **Cannot prove:** that the page ever hands the rule those inputs; that a screen draws what the view model says;
  that anything survives a restart; timing; WhatsApp's real store.
- **Rule for new rows:** the figure's words and arithmetic live in one core module with its test written first
  (as `core/read-cap.ts` did), so a screen can never compute its own figure.

### Tier 2 — Smoke (Playwright on invented data)

- **Proves:** the integration works end to end on data we control: the screen says what the view model says, at
  1440 and 1100, light and dark; a restart keeps what it should; marks and settings persist; the gate and the
  workspace flow work against fakes; WCAG; the help pages and their pictures; a failing reader costs only its own
  figures. Two data folders against one fake Firestore reproduce a two-PC disagreement and its convergence.
- **Cannot prove:** that the **real** WhatsApp store gives the reader what the fixture gives it (the store bridge
  never runs on `about:blank`; `tests/fixtures/whatsapp-saved-list.html` exercises only the saved-list fallback);
  anything about **real volumes** (an inbox of 1,412 chats, 40 chats' message history); a real **gap in time**
  (days off, a Monday-morning first read); Firebase's real quota and its `429`s; machine load; WhatsApp changing
  its DOM next week.
- **Known weakness:** the suite's failing sets differ run to run on a loaded machine (`smoke.spec.ts` :142, :549,
  :618, :2095 so far), so two green runs clear a change and a single red run names nothing until it repeats.
- **Calibration rule:** invented seeds take their **shape and size from tier 3's counts**, never from its data.
  That is why the help-pictures seed gives the record 16 and 32 events: the record keeps 60.

### Tier 3 — Live (the owner's installation, read-only)

- **Proves:** what the real page holds and the app does with it, as numbers: how many chats the store holds
  against the cap; how old the newest message is against `capturedAt`; how many messages a chat still holds
  (the depth R9's back-fill depends on); how long after a real restart each account reaches its first good read;
  what the shell says about freshness before and after that read; whether the live app's counts agree with its
  own `app.log` and `snapshot.json`.
- **Cannot prove:** anything about **another PC** (R8's disagreement and R11's convergence need a second real
  member; one live PC cannot show them); Firestore's real daily quota (only the Firebase console has it);
  behaviour across the **days** between runs; anything at 1100 px (the harness must not resize the owner's
  window); Google Reviews (signed out, Q7); Instagram's wire format beyond what its page returns today; the
  fallback reader's path (it cannot be forced on a healthy page).
- **Not a timing run.** A live restart on a 12-account PC is slow because of the machine, not the app (lesson
  `v6-a-slow-quit-is-the-process-not-the-app-…`). Any figure from it names its window and says whether the
  machine was held; startup-to-first-read seconds are reported as observations, never as a target.

---

## 3. Which board rows each tier covers

`✓` = the tier carries the acceptance; `~` = partial, says what is left; `—` = cannot.

| Row | Tier 1 (node) | Tier 2 (smoke) | Tier 3 (live) | Still UNKNOWN after all three |
|---|---|---|---|---|
| **R1** read cap | ✓ `read-cap.test.ts` and four more files (aa54dd2); the fallback and failed-read cases | ✓ `docs/plans/r1-acceptance.md` §B–F: six boards, both widths and themes, restart, old snapshot, a11y, help | ~ live `held` and `limit` from the store against the `read` log line: the owner's inbox at the 1,000 cap is the real case | The fallback reader on a real page; the exact "1,000 of 1,412" on the owner's PC until it is installed |
| **R4** marks sync `list 429` | ✓ the sync planner: reads per listing and per cycle are bounded; backoff after a `429`; changes-only publishing counts | ~ `fakeFirestore` returning `429` and slow lists: the app backs off, says so, does not hammer; a member's marks arrive after recovery | ~ **log counts** (not CDP): `marks-pushed` and `marks-sync-failed` per day, last error, from `app.log`, before and after the fix | Firestore's real quota use (owner's eyes on the Firebase usage page) |
| **R8** two PCs disagree | ✓ "page behind" vs "reader failed" classification once the log carries newest-message age; sticky rule inputs | ✓ two data folders, one fake Firestore: same conversation, two PCs, same verdict after convergence, with source and age shown | ~ the A.5 check: newest `lastActivity` against `capturedAt` per account, as numbers; page-behind frequency over several runs | The real manager's PC; a phone reply not appearing (needs a real phone) |
| **R9** reports after days off | ✓ back-fill over synthetic message lists (gaps, midnight, hours, a reply, no reply); "recorded N of 7 days" | ✓ seeded `history.json` with missing days: Reports says "recorded 4 of 7 days", never 0% for an unrecorded day; a fixture page serving the `__umChatMessages` shape | ✓ **depth census** (Q15's measurement, repeatable): per chat, messages held and age of the oldest, as a distribution | Back-fill on a gap of several real days (a live run only sees today's gap) |
| **R11** convergence | ✓ the merge rule as properties; "may only raise `at`" | ✓ plus `npm run rules:test` against the Firestore emulator for the rules; two folders for the flow | ~ write/read **counts** per day from the log on one PC | Two or more real PCs converging; the real write budget over a week. HIGH: owner's typed go first |
| **R12** startup honesty | ✓ freshness wording and thresholds per account | ✓ seed a 24-hour-old snapshot: first screen names each account's last read and shows no figure as current until the first read lands | ✓ after a real restart: the shell's wording before the first read (booleans on fixed phrases), seconds to first good read per account | A gap of days, on a PC that was off |
| **R13** sticky verdict | ✓ re-derivation with the prior `capturedAt` passed in; the verdict's age | ✓ a stale pending in the seed against a fixture page with a different verdict: after the first read it is the page's | ✓ count of chats the snapshot holds as waiting against the number the page's own verdict gives on the first read: two numbers, no keys | Instagram: its page cannot resolve who wrote last, so no tier can |

---

## 4. The live tier's mechanics

### 4.1 Route and who does what

1. **Start (the owner's line, written out in full first).** The app cannot take the flag while a copy runs: the
   second launch hands over to the first and exits (`app/main.ts` single-instance lock). So: the running copy is
   ended the ordinary way (`UnifiedMessenger6.exe --quit`, the route the installer uses; the shutdown can take up
   to 90 seconds and is never forced), and then the installed app is started with
   `--remote-debugging-port=9222`. The exact lines are written out for the owner by QA in the live-run request
   (section 7) and run by the owner. Chromium binds the port to `127.0.0.1` only.
2. **Window.** Only **outside opening hours** (11:00 to 21:00 local, Q15). The harness reads the local clock and
   refuses inside the window.
3. **Connect.** From the agent shell, `chromium.connectOverCDP('http://127.0.0.1:9222')` (Playwright's
   `chromium`, not `_electron`: there is no `ElectronApplication`, so no `app.evaluate`, no `BrowserWindow`, no
   resizing or main-process access). **Step 0** is a bare `GET /json/version` that prints nothing but "reachable"
   and the Electron version: it settles whether the agent shell's sandbox can reach loopback at all. If it
   cannot, the same harness file runs through `Win32_Process` on the owner's PC (the route Researcher used for
   the read-only counts). **UNKNOWN until step 0 runs.**
4. **Stop (the owner's line).** After the run, the owner ends the flagged copy with `--quit` and starts the app
   again normally, so **the port is closed**. While it is open, any local process can drive the owner's
   signed-in WhatsApp; the run is therefore as short as the checks allow, and this is said to the owner in the
   request, not buried here.

What the running app does by itself during this (its first read after the restart, its writes to `snapshot.json`,
`history.json` and `app.log`) is **ordinary operation**, the same as the owner opening it. The harness writes
nothing; it never touches the owner's data folder.

### 4.2 Which pages, which evaluates

`browser.contexts()[0].pages()` lists the shell window and one page per awake account. Pages are classified by
**hostname only** (`file:` for the shell, `web.whatsapp.com`, `www.instagram.com`, Google): never print a URL, an
Instagram thread id sits in its path.

Every page call goes through one function, `probe(name, page)`, which runs a **fixed source string from a
reviewed registry** (`v6/scripts/live/probes.mjs`, proposed) and nothing else. No free-form `evaluate`. The
registry is the whole of what the live tier can ask:

| Probe | Page | Returns (schema, nothing else) |
|---|---|---|
| `identity` | any | `{ kind: 'shell' | 'whatsapp' | 'instagram' | 'google' | 'other', signedIn: boolean | null }` |
| `store-counts` | WhatsApp | `{ bridge: 'present' | 'absent', held: int, limit: int, returned: int }` — calls only the entry point **the app itself installed** (`__umWhatsAppScan` or `__umStartStoreScan`), as `channels/whatsapp/index.ts` does, and reduces the result **inside the page** to four numbers. It never injects the bridge or any script of its own that reads the store. |
| `newest-age` | WhatsApp | `{ minutes: int }` — age of the newest message the page holds, computed in-page |
| `depth-census` | WhatsApp | `{ chats: int, histogram: int[≤24] }` — messages held per chat, bucketed (Q15's measurement; `__umChatMessages`, one call per chat, 30 s limit each, ≤ 1 call a second) |
| `waiting-count` | WhatsApp | `{ awaiting: int }` — the page's own verdict count, for R13 |
| `shell-says` | shell | `{ [phrase-id]: boolean }` for a fixed list of phrase ids (`last-read-ago`, `read-limit-headline`, `behind`, …), each tested in-page with `includes`, **never returned as text** |
| `shell-badge` | shell | `{ needs: int }` |

Everything the app's own files and log can say is read by a separate **log reader** script
(`Win32_Process`, read-only, as Researcher's `reads-and-marks.ps1`): counts of event types per day, the `limit`,
`held` and `chats` numbers on `read` lines, `startup` to first `read` seconds per account, and, for R8, the
per-account maximum `lastActivity` against `capturedAt` from `snapshot.json` as two numbers. Names, keys and
previews are never selected.

### 4.3 The scrubber — nothing leaves a probe unfiltered

Each probe declares its output schema. `liveEval` rejects, and **fails the run**, on any result that is not:
a finite non-negative integer within the probe's declared range, a boolean, `null`, an array of such numbers
(≤ 100 long), or a string that equals one of the probe's **declared enum values**. A free string, a longer
array, an object with an undeclared key, an error message containing page text, is dropped unread, not logged,
and the run stops (§4.6). Console output of the pages is never read; `page.on('console')` is never attached.

Forbidden outright, enforced by the harness exposing no way to do them: `page.screenshot`, `page.content`,
`innerText` or `textContent` returned to Node, `page.goto`, `page.reload`, any click, key or type, `page.route`,
`page.setViewportSize`, any Network, Storage, Fetch, Emulation, Input or DOM-dump CDP domain, cookie or storage
access, `browser.close()` (it would end the owner's app; the harness only disconnects).

### 4.4 Matching a page to its account without reading who it is

Three WhatsApp pages are indistinguishable by URL, and the lesson `tooling-cdp-verify-probe-target` is exactly
about trusting a probe that landed on the wrong one. The harness never reads a phone number or a name to
tell them apart. It pairs each page with an account by the **numbers the app itself logged for that account**:
the page's `held` and `limit` against the account's last `read` line. A pairing is accepted only when exactly
one account fits; two accounts with the same counts mark both pages **ambiguous**, and every check that needs
the pairing reports UNKNOWN for them. A wrong pairing is worse than none. (The owner's three WhatsApp accounts
read 1,000, 553 and 363 chats on 2026-11-07, which separates them today.)

### 4.5 What is written down, and where

- **Before a run:** the *live-run request* (§7) — the list of checks, each with its **expectation written
  beforehand** and the hash of `probes.mjs`, committed on `dev` so the expectation cannot move after the answer.
- **During:** the harness's scrubbed output goes to QA's scratchpad only, never the repository, and carries no
  string that did not come from an enum.
- **After:** a *live-run report* committed to `docs/plans/live-runs/<date>.md`: per check, expectation,
  observation (numbers or states), PASS / FAIL / UNKNOWN; the window; whether the machine was held; the
  targets matched, ambiguous and unmatched; which stop condition, if any, ended it. Then the QA log entry and the
  board line. **No screenshot of real data enters the repository, ever;** a live run takes none.

### 4.6 Stop conditions (any one ends the run at once)

1. The local time is inside opening hours, before or during the run.
2. Step 0 cannot reach the port, or the port answers on an address other than loopback.
3. The scrubber rejects anything. The raw result is discarded unread and the incident is a **BLOCKS** finding
   against the probe, not against the app.
4. The number of page targets differs from what the app's log says is awake, or any target is unclassified.
5. A page shows a QR code, a sign-in screen or an unsupported-browser notice: that account becomes UNKNOWN, and
   the harness does **not** retry (it must never prompt a sign-out).
6. Any probe takes longer than 30 seconds (the app's own limit per page call, `PAGE_ANSWER_MS`).
7. The app's own reads begin failing during the run (`read-failed` in the log): the harness is making the owner's
   app worse, which is the one thing it must not do.
8. More than 200 probe calls in a run, or more than one in flight.
9. The owner says stop, in any session; Chief of Staff relays it and the harness disconnects within one probe.

### 4.7 Rehearsal first, on invented data

The harness is built and **rehearsed against an invented-data copy** of the app, launched by QA in the agent
shell with the same flag on another port and a throwaway `UM_DATA`, before it is ever pointed at the owner's PC.
The rehearsal must show, with the checks written as refused cases (the gotcha in AGENTS.md: a "refused" test can
pass because a different rule refused it):

- a deliberately **leaking probe** (returns an account name from an invented chat) is stopped by the scrubber and
  the run ends: break the scrubber on purpose and see that test go red;
- a probe that tries `screenshot`, `goto`, a click or a write has no way to be called;
- two invented pages with identical counts are reported **ambiguous**, not paired;
- a QR page becomes UNKNOWN and is not retried;
- the clock guard refuses at 11:00 to 21:00 local (the clock is injected, as everywhere in `core/`).

What the rehearsal **cannot** show is the real store bridge: `store-counts` against the real page is first run
on **one account, one probe, three numbers**, then widened. Until then it is UNKNOWN whether the app's installed
entry point is still on the window object after the app's own first read; the probe reports `bridge: 'absent'`
rather than injecting anything.

---

## 5. Pre-registration, and how a live result is reported without the data

For every live check the request fixes, **before** the run:

```
LIVE-<row>-<n> · tier 3 · <account class: WhatsApp #1/#2/#3 by pairing, or shell, or log>
Question:     <one sentence>
Probe:        <registry name, or log-reader field>
Expectation:  <a number, a range or a state, with the reason it is expected>
PASS if:      <the exact comparison>
FAIL if:      <the exact comparison>
UNKNOWN if:   <what would make it unanswerable: ambiguous pairing, bridge absent, signed out>
```

The report repeats each block with `Observed:` and the result. Observed values are numbers, booleans or enum
words, so the report can be read aloud to support, as `app.log` can. Two examples written now:

```
LIVE-R1-1 · WhatsApp (the account whose last read line says limit 1000)
Question:     Does the store hold more chats than the read limit, by the amount the app logged?
Probe:        store-counts + log reader (last `read` line's `held`)
Expectation:  held within 5 of the logged held (new chats arrive between the read and the probe)
PASS if:      |held_live − held_log| ≤ 5 and returned = min(held_live, limit)
FAIL if:      the difference is larger, or returned > limit
UNKNOWN if:   bridge absent, or the pairing is ambiguous

LIVE-R12-1 · shell, after the real restart, before the first read lands
Question:     Does the first screen say when each account was last read, and show nothing as current?
Probe:        shell-says (phrase ids last-read-ago, read-limit-headline) polled once a second for the first 30 s
Expectation:  last-read-ago is true for every account before its first good read
PASS if:      true for all accounts at every poll before that account's first read
FAIL if:      false for any account at any poll before its first read
UNKNOWN if:   the shell is not yet drawn (no `identity` answer)
```

---

## 6. The fixed shape for every tier (one findings format)

Tier 1 and 2 findings use the shape in `docs/plans/r1-acceptance.md`; tier 3 uses the block in §5 with
`Observed:` and the result. A single `PASS / FAIL / UNKNOWN` per check, evidence beside it. **UNKNOWN is a
result, not a gap:** a check that could not be run says why and is carried to the next run, never rounded to
PASS. A tier-1 or tier-2 PASS is never reported as covering a row its table cell marks `~` or `—`.

---

## 7. How a live run is asked for

A live run is an owner's-PC action, so it follows the owner's-PC rule in AGENTS.md: **written out before it
runs, logged after.** The request is one message to Chief of Staff, for the owner:

1. The checks (§5 blocks), each with its expectation, and the row each serves.
2. The hash of the harness and probe registry, and the git commit they are on.
3. The owner's two lines (end the app with `--quit`; start it with `--remote-debugging-port=9222`) and the
   third that closes the port afterward, in full.
4. The window ("after 21:00, about 20 minutes") and the statement that the port is open to local processes
   while it lasts.
5. What the app does by itself meanwhile (§4.1).

The owner's yes, relayed with its exact words and date, covers **that run**. A later run is asked for again.
The Researcher's earlier "yes, once" for the depth census (Q15) does not extend to this.

---

## 8. What the plan costs, and the order I would build it

| Step | What | Where | Needs |
|---|---|---|---|
| 1 | Finish R1's checks and two smoke runs | Builder's worktree, Builder held | Chief of Staff's hold word |
| 2 | The harness (`v6/scripts/live/`: `liveEval`, scrubber, clock guard, matcher, probe registry) with its rehearsal suite, a script, **not** named `*.test.ts` or `*-test.ts` (`node --test` would run it) | QA, shared checkout, `dev` | Chief of Staff reads the registry and the scrubber before anything runs live |
| 3 | The rehearsal against an invented-data copy, refused cases first | QA, agent shell | none |
| 4 | Tier-3 expectations for R1 and R12, pre-registered; the first live run on one account, one probe | owner's PC after hours | the owner's yes for that run |
| 5 | Tier 1 and 2 acceptance lists for R4, R9, R12, R13 as their drawings and research land | `docs/plans/` | each row's Design step |

Not proposed: live checks as part of the release gate; live checks in CI; anything that writes, sends, clicks or
resizes on the owner's PC; a second live PC (R8 and R11 stay partly UNKNOWN until one exists).

---

## 9. Open questions for Chief of Staff

1. **Who runs the owner's-PC lines?** AGENTS.md gives Hotfix the owner's-PC lines and Researcher the read-only
   counts. I would write the lines and the harness; the owner runs the start and stop lines; if loopback is
   reachable from the agent shell, QA runs the harness; if not, Researcher runs the same file through
   `Win32_Process`. Say if that cut is wrong.
2. **Reviewing the scrubber.** The one piece whose failure leaks data is `liveEval`'s scrubber. I would want it
   read by Chief of Staff, and ideally by a session that did not write it, before the first live run.
3. **Is the port exposure acceptable?** It is how Q15's route worked; this document only says so plainly.

**Answered by Chief of Staff, 2026-12-08** (after 39ef70a):
1. Hotfix owns the owner's-PC lines (the `--quit` and the flagged start), each written out first; the owner runs
   them; Researcher's lines from 2026-11-29 are the text. QA writes the harness and the lines it needs, and does
   not run anything on the owner's PC.
2. Chief of Staff reads the scrubber and the probe registry before any live probe runs; QA sends the paths when
   they exist.
3. Port 9222 on loopback for a short window is accepted (the owner approved the route in Q15 and Q18), with the
   port off straight after. Whether the agent shell reaches loopback is step 0 and stays UNKNOWN until it runs.

---

## 10. Phase 1: acceptance checks for LC3, LC4 and RD6, written before the code

Asked for by Chief of Staff on 2026-12-09 (improvement plan v1 §4, Phase 1 change 2). Builder builds these two
groups only after this section, so every check below is written to **fail on today's code** where it can, and QA
runs the seeds once on the unchanged app first and records what they show (red is the finding; a seed that is
already green says the seed is wrong, not the app). Nothing here is built; every claim about what the app does
today cites `file:line` from the 2026-12-09 tree and is marked UNKNOWN where only a run can say.

IDs are `P1-<row>-<n>`. Tier 1 is `node --test` on pure logic, tier 2 is the smoke suite on invented data. A live
probe (tier 3) is named only where it adds something the other two cannot.

### 10.1 What the code does today (so the checks have something to be red against)

- A page that crashes: `render-process-gone` records `page-gone` and logs, and nothing else (`app/main.ts:356-359`).
  The timeline then says "Page closed itself — the page stopped running **and was opened again**"
  (`core/events.ts`, the `page-gone` line), which is false: the only `reload()` is the owner's. (LC3)
- A page that fails to load: `did-fail-load` on the main frame logs `page-load-failed` and nothing else
  (`app/main.ts:360-362`). The error page has no bridge, so the next scan answers "bridge absent" and the read is
  recorded as `not-ready` (`channels/whatsapp/index.ts` parse; `app/main.ts:493-496`), which `readersStopped`
  does not count (it needs three `failed` reads, `core/events.ts:132-140`): no alert, ever. (LC4)
- Direction unknown: the store bridge sets `fromMe = unread === 0` when the last message's direction is null
  (`channels/whatsapp/whatsapp-store-bridge.js`, the `fromMeOf` caller), the TypeScript side coerces the row with
  `lastMessageFromMe === true` (`core/chat-entry.ts:70`), and `observe()` treats `fromMe` as "replied"
  (`core/response-times.ts:26-38`). (RD6)

### 10.2 The numbers the checks need from Design and Builder

| What | Why the checks need it | Proposed so the tests can be written |
|---|---|---|
| **N**, the failure window (proposed 5 min) | tier 1 tests the boundary at the real N; tier 2 cannot wait 5 minutes | one named constant in a pure module (e.g. `core/page-health.ts`), and a test knob `UM_PAGE_FAIL_MS` that shortens it for a launch, like the existing `UM_*` knobs. The default stays N; the knob is read in one place |
| **The backoff** | tier 1 pins the schedule; tier 2 asserts only its shape | a pure function of the attempt count (a growing interval with a ceiling). The checks fix *properties*, not the numbers: increasing, capped, one reload per interval, reset by a good load |
| **Which `render-process-gone` reasons reload** | the node test lists them | stated by Builder; QA's tier 1 test has one case per Electron reason (`crashed`, `oom`, `killed`, `abnormal-exit`, `launch-failed`, `integrity-failure`, `clean-exit`) |
| **The words** (timeline lines, the failure's alert, the health line when direction is unknown) | tier 2 reads the screen | Design's, from the drawing; the checks below say "Design's words" where they are not fixed yet and are completed from the drawing, as `r1-acceptance.md` was |
| **How "direction unknown" travels** | tier 1 needs a name for the third state | `lastMessageFromMe: boolean \| null` (the same shape `hasLastMessage` already has, `core/chat-entry.ts:14`), `null` meaning unknown, never `false` |

### 10.3 LC4 — a page that failed to load becomes a failure, and is reloaded

**Tier 1 — `core/page-health.test.ts` (name proposed), a pure state machine with an injected clock**

| ID | Check | Expected |
|---|---|---|
| P1-LC4-1 | First main-frame load failure at t0 | a reload is scheduled at the first backoff; no failure and no alert yet |
| P1-LC4-2 | The next failures | each wait is longer than the last until the ceiling, then constant; never two reloads inside one interval |
| P1-LC4-3 | The boundary | still failing at N − 1 s: not a failure; at N: a failure, once. The test says which side exactly N is on and Builder's constant agrees |
| P1-LC4-4 | An alert per episode | one alert when the failure is declared, none on later retries of the same episode; a good load ends the episode and a *new* failure alerts again (the rule `readersStopped`'s caller already keeps) |
| P1-LC4-5 | Recovery | a good load at any time resets the backoff and the clock; "failed" clears; no alert after recovery |
| P1-LC4-6 | A redirect's aborted load is not a failure | error code −3 (`ERR_ABORTED`, a client-side redirect — `app/main.ts:511` already says it is expected) never starts a clock |
| P1-LC4-7 | A failing sub-frame is not a failing page | `isMainFrame: false` changes nothing (today's handler already ignores it; this pins it) |
| P1-LC4-8 | A sleeping account has no timers | sleep cancels the pending reload; wake starts a fresh episode |
| P1-LC4-9 | Quitting cancels everything | after `quitting` no reload is issued (a reload during a 90-second shutdown would be a regression of the quit work) |
| P1-LC4-10 | The failure reaches the same place a failed reader does | the account counts in what `readersStopped` feeds (or its replacement), so the existing alert, the title-bar "Needs you" item and the Accounts state say so; not-ready on a *loaded* page (RD8) stays a separate path and is not changed by this group |

**Tier 2 — smoke, on invented data (two accounts: F-11 WhatsApp, DHA-2 WhatsApp)**

How each page is seeded:

- *A page that fails to load:* the account's `url` is `http://127.0.0.1:<port>/`, where `<port>` is a free port the
  test found by listening and closing, so the connection is refused (`ERR_CONNECTION_REFUSED`, no network, no
  real site). The existing `open()` already points the cloud at `127.0.0.1:9` the same way.
- *A page that then comes back:* the test starts its own `http.createServer` on that same port later and serves the
  fixture's one page. Nothing about the owner's sign-ins or real WhatsApp is involved.
- *The shortened window:* `UM_PAGE_FAIL_MS` (4–6 s) in the launch env, so a whole episode fits in one test.

| ID | Check | Expected |
|---|---|---|
| P1-LC4-11 | Refused at launch | `app.log` shows `page-load-failed` for that account, then a reload at a growing gap (read the timestamps from the log, as `alertLines` reads alerts) |
| P1-LC4-12 | The window passes | after `UM_PAGE_FAIL_MS` the account is a failure (Design's words on Accounts and in the reading record) and exactly one `alert` line names it; DHA-2 beside it is unaffected |
| P1-LC4-13 | It comes back | with the test's server listening, the next reload loads, the failure clears, the account reads, and no second alert fires |
| P1-LC4-14 | Today's behaviour, recorded first | run P1-LC4-11–13 on the unchanged app before Builder starts: expected red (no reload, no alert). What the app does on the Chromium error page with the injection (`inject-failed`, or `bridge-absent`) is **UNKNOWN** until that run; the result goes in the log and in this table |

### 10.4 LC3 — a crashed page is reloaded with backoff, and the timeline tells the truth

**Tier 1 — the same state machine**

| ID | Check | Expected |
|---|---|---|
| P1-LC3-1 | One case per `render-process-gone` reason | the ones Builder lists reload at the first backoff; the rest do what Builder says (written down, not inferred); `clean-exit` is the one most likely to be "no reload", so the test names it |
| P1-LC3-2 | A crash loop | repeated crashes grow the backoff and never reload twice inside one interval; with no good read for N the account is a failure with one alert (the same episode rule as P1-LC4-4) |
| P1-LC3-3 | A good read after a reload ends the episode | the clock resets; later crashes start a fresh episode |
| P1-LC3-4 | The timeline is true | `core/events.test.ts`: a `page-gone` with no reload after it says the page stopped and has **not** been opened again; a `page-gone` followed by the reload event says it was. The sentence at `core/events.ts` (`page-gone`) no longer claims "was opened again" on its own |
| P1-LC3-5 | Counts only | the log lines carry the reason, an attempt number and gaps, never a URL or a page's text (the existing rule for `app.log`, pinned for the new lines) |

**Tier 2 — smoke**

- *A page that crashes:* the account's `url` is a fixture page served from a file (distinct query per account, so
  the test can tell them apart). The test crashes that page's renderer from outside the app:
  `app.evaluate(({ webContents }) => webContents.getAllWebContents().find((w) => w.getURL().includes('acct=f11'))?.forcefullyCrashRenderer())`.
  `getAllWebContents` reaches the account's `WebContentsView`, which lives in the main process and is not
  otherwise reachable from a test.
- *A crash loop:* the test repeats that call each time the page is back, `k` times, inside the shortened window.

| ID | Check | Expected |
|---|---|---|
| P1-LC3-6 | One crash | `app.log` shows `page-gone` (the handler ran), then a reload; the fixture page is alive again (its title or a counter the fixture keeps changes); the reading record says what happened in the words of P1-LC3-4 |
| P1-LC3-7 | A loop | after the window, the account is a failure with one alert; DHA-2 is untouched; the app is still responsive (the window's own screen answers) |
| P1-LC3-8 | What reason Electron reports | **UNKNOWN until run**: the test asserts that the handler ran, not the reason string. Which reason `forcefullyCrashRenderer` produces on this Electron is recorded when the seed first runs; the per-reason rules stay in tier 1 |

### 10.5 RD6 — unknown direction is never "we replied"

**Tier 1 — the reader, then the figures**

| ID | Check | Expected |
|---|---|---|
| P1-RD6-1 | `parse` carries three states | a WhatsApp row with `lastMessageFromMe: true`, `false` and `null` gives entries with exactly those values; `null` is not coerced to `false` (the line that does it today is `core/chat-entry.ts:70`); an old snapshot that has booleans still loads |
| P1-RD6-2 | `observe()` on an unknown read changes nothing | direction `null`: no sample is written, `pending[chat]` is neither created nor deleted; `true` writes the sample and clears `pending`; `false` sets `pending` (all three in one test, the first two of which would fail on today's code) |
| P1-RD6-3 | A known waiting chat survives an unknown read | `recordRead` with the chat waiting in the previous snapshot and the new row unknown keeps it waiting at its previous time; it does not drop off the line; it is not a "new conversation" when the direction becomes known (`recordCustomers`, `core/customers.ts:96` must not read `null` as replied) |
| P1-RD6-4 | A chat never seen before and unknown | counted as neither waiting nor replied; the figures say how many are not read yet (Design's words), so the line's number is not silently low (empty is not zero) |
| P1-RD6-5 | The other consumers of "from me" | `core/history.ts:89-95` (reopened, replies), `core/calls.ts:27,45` (missed, returned): `null` is not a reply, not a return of a call and not a reopen; each has one case |
| P1-RD6-6 | The bridge says how many were unknown | `diag.unknownDirection` (a count) is carried from the page and into the `read` line of `app.log` as a number, so the size of the problem is visible for the first time (the audit marks its frequency UNKNOWN because the log cannot show it) |
| P1-RD6-7 | The bridge script itself | the page script returns `lastMessageFromMe: null` when `chat.msgs.last()` is absent, instead of `unread === 0`. This is page JavaScript; QA can test it in `node:vm` only if a stub store of under about 60 lines is enough to get past the bridge's store discovery. **Builder says whether that is feasible**; if not, P1-RD6-7 is UNKNOWN in tier 1 and rests on P1-RD6-8 and the live probe below |

**Tier 2 — smoke, a launch window that fits in a test**

The seed is a fixture page that poses as the bridge, in the style of `tests/fixtures/whatsapp-saved-list.html`: it
sets `window.__umStoreBridge = true` (so the real bridge returns at once, `whatsapp-store-bridge.js` guard) and
defines `window.__umStartStoreScan` and `window.__umGetStoreScanResult` itself, answering with chosen rows. After a
few seconds of its own timer it answers with the same chats with their directions known. That is the 60–120 s of a
real launch, in about 5 s, on invented chats only.

| ID | Check | Expected |
|---|---|---|
| P1-RD6-8 | Inside the window | with `snapshot.json` already holding one chat as waiting for 40 minutes, and the fixture answering that chat's direction as unknown: after the first read the chat is **still on the line** with its 40 minutes; it is not in the replies of Reports or the account's figures; the account's health line says the reader is not ready / direction not known yet (Design's words) rather than "Reader working" |
| P1-RD6-9 | The window ends | when the fixture answers with known directions, the chat that was in fact answered becomes a reply (one sample, with its real gap), the one that was not stays waiting, and the health line returns to "Reader working" without a restart |
| P1-RD6-10 | A chat first seen in the window | a chat that appears only in the unknown answer is not counted as replied and is counted in the figures' "not read yet" (P1-RD6-4) |
| P1-RD6-11 | `about:blank` still means "not ready" | an account on `about:blank` (bridge absent) keeps the previous verdict and reads as not ready; it is not a failure before N (RD8's boundary, separate from this group) |
| P1-RD6-12 | Today's behaviour, recorded first | the seed of P1-RD6-8 run on the unchanged app: expected red (the chat drops off the line as "replied"). Recorded in the log before Builder starts |

**Tier 3 — live, one probe, counts only (under Q18's guardrails; designed here, not built)**

| ID | Probe | Returns | Expected |
|---|---|---|---|
| LIVE-RD6-1 | after the flagged start, the first read of each WhatsApp account, through the app's own `app.log` line (read by Researcher via `Win32_Process`) once P1-RD6-6 exists | `unknown: n` per account, for the first reads after launch | pre-registered: no expectation is stated, because the audit says the frequency is not known. The result *is* the finding: "N of M chats were unknown in the first read" |

### 10.6 What this section cannot prove

- The N and the backoff numbers are Design's and Builder's; a test pins what they chose and the properties around
  it, and cannot say N is a good number.
- A real WhatsApp page that fails or crashes in the field (a real offline PC, a real out-of-memory) is not
  produced here. The seeds produce the same Electron events (`did-fail-load`, `render-process-gone`) on invented
  pages, which is what the code reacts to; whether WhatsApp's own page reacts differently stays UNKNOWN.
- The 60–120 s of a real launch is compressed to seconds by a fixture, so the length of the real window is not
  measured by any test; only the live probe's `unknown` count after a real launch says how common it is.
- None of the above is run or built. The seeds are designed; the first runs are on the unchanged app.

### 10.7 Open for Design and Builder before the checks are final

1. N and the backoff schedule (Design); the words for the failure, the retry line and the "direction not known yet"
   health line (Design).
2. The list of `render-process-gone` reasons that reload (Builder).
3. Whether `UM_PAGE_FAIL_MS` is acceptable as a knob, or the window should live in a setting (Builder, with Chief of Staff).
4. Whether the store bridge can be run in `node:vm` with a small stub (Builder) — decides P1-RD6-7.
5. What "not read yet" looks like in the figures (Design) — decides P1-RD6-4 and P1-RD6-10's wording.

### 10.8 Red runs on today's code (dev at 2726b68, 2026-12-09, one run)

Seeds: `docs/plans/p1-red-seeds/p1-red.spec.ts.txt` (a `.txt` on purpose: renamed to `tests/p1-red.spec.ts` for the run
and removed after, because a red spec in `tests/` would fail the gate) and `v6/tests/fixtures/whatsapp-stub-store.html`.
Three Playwright-Electron launches, invented data, 1 worker, the machine not held (so no timing is claimed beyond "the
window was about 30–45 s"). Command: `P1_SEEDS=<dir> npx playwright test tests/p1-red.spec.ts --workers=1`. Result:
`3 failed`, each on the assertion it was written to fail on, and the observations the checks had marked UNKNOWN:

| Seed | What the unchanged app did (OBS lines) | Verdict |
|---|---|---|
| **P1-LC4-11 / -12 / -14** (url = a refused loopback port, `readEverySeconds` 15, 45 s) | `page-load-failed` **1** line in 45 s (no reload); reading record `awake, not-ready, not-ready, not-ready`; `reader-not-ready` **3**; `inject-failed` 0; `read-failed` 0; `alert` **0** | RED as predicted. **Resolves the UNKNOWN in 10.3:** the error page takes the injection without an exception, the scan answers "bridge absent", and the account reads as *not ready*, never as a failure. The reading record never says the page did not load |
| **P1-LC3-6 / -8** (fixture page, `forcefullyCrashRenderer()` from `app.evaluate`, 30 s) | the call ran; `page-gone` **1** line with `reason: "crashed"`; the page was still crashed 30 s later (`isCrashed: true`); reading record `awake, page-gone`, no read after it; `alert` 0 | RED as predicted. **Resolves the UNKNOWN in 10.4:** `forcefullyCrashRenderer` reports `crashed`, one of the reasons Builder will reload. Today's timeline therefore says "…and was opened again" about a page that stays dead |
| **P1-RD6-8 / -9 / -12** (stub store: the **real** bridge reads a stub `window.require`; one customer chat, last message 40 min old and from the customer, `unreadCount` 0, `msgs.last()` empty for the first 10 s of the page's life; `snapshot.json` already holds that chat as waiting) | first read: 1 chat, **awaiting 0**; heading inside the window **"Nobody is waiting"**; after the store filled (second read) **"1 customer is waiting"** | RED on -8 as predicted (the chat leaves the line while the store is cold), green on the -9 control (it comes back), which is also the "reappears later, counted as a new conversation" path of the audit row. No `times.json` was written, so the sample/new-conversation half of RD6 is not shown by this seed (a second chat with a later answer is needed; see below) |

**A change to the RD6 seed, learned from the run.** 10.5 proposed a fixture that *poses as the bridge*. That would have
tested only the TypeScript side, because the bug is in the bridge script itself (`fromMe = unread === 0`, whatsapp-store-bridge.js).
The run used a stub `window.require` with the module map and two collections, so the **real bridge runs**, and that is
what went red. Builder says the same stub (about 35 lines in `node:vm`) works for a node test, so P1-RD6-7 becomes
a node test and is no longer UNKNOWN. The stub is deliberately the only way the bridge's own direction logic is exercised
by any test; it does not prove WhatsApp's real store behaves like it (10.6 stands).

**Not yet seeded:** P1-RD6-10 (a chat first seen inside the window) and the half of RD6 that writes samples: a second
stub chat whose direction becomes known as *answered* after the window, with a pending entry for it in `times.json`,
to see whether one sample is written with the real gap. Added when Builder's build exists, because it needs the
tri-state to be red against anything but today's coerced `false`.

### 10.9 Answers received (Chief of Staff, Design 21a86a4, Builder 751971a) and what they change

Proposed until the board says the drawing is approved; the checks use these values and say so.

- **N = 5 min, one constant; a failure is declared when the episode has lasted at least N** (exactly N is a failure,
  so P1-LC4-3 is "N − 1 s: not a failure; N: a failure"). **Backoff 15 s, 1 min, then every 5 min** (ceiling), no two
  reloads inside one interval, a good load resets ladder and clock, sleep has no timers, quit cancels them. "Not ready"
  (signed in, store not built) is not on the ladder: the same N in read cycles, started after the wake wait
  (60 s at least, 90 s at most, until ready) — RD8, kept out of this group, but the smoke needs one check that the two
  do not blur (P1-LC4-15 below).
- **Reload reasons (Builder):** `crashed`, `oom`, `killed`, `abnormal-exit`, `launch-failed` reload; `clean-exit`
  does not; `integrity-failure` does not reload and is a failure at once (reason logged). P1-LC3-1 has these seven
  cases with those verdicts; Design's "all reload except clean-exit" differed on `integrity-failure`; **ruled by Chief of Staff 2026-12-09: Builder's** (no reload, a failure at once, health line "the page's content failed its check; not reloaded"), so P1-LC3-10 expects exactly that and Design carries it in the README.
- **`UM_PAGE_FAIL_MS`** (Chief of Staff: accepted, default N, one place, never set by the app, ignored below 1,000).
  Builder: it also scales the backoff (gaps are fractions of N), so a 4–6 s run has the shape of a 5-minute one.
  The tier-1 checks pin the properties at the real N and at a scaled N; the smoke seeds set 5000.
- **The tri-state** `lastMessageFromMe: boolean | null`; extra readers Builder found: `core/snapshot.ts:69`, `:77`
  (the sticky carry already fires for `!null`), `:92`; `core/calls.ts:27` needs `=== false`; `core/history.ts:89` must not
  count null as "customer wrote". The saved-list fallback has the same bug (`whatsapp-idb.js`). Added to P1-RD6-5 as
  cases (calls: null is not a missed call; history: null is not an inbound). Instagram stays a literal `false`
  (RD2, Phase 5), so a test pins that Phase 1 does not change Instagram.
- **`unknownDirection`:** a number in the bridge's and the fallback's diag and on the WhatsApp `read` line of
  `app.log`; `0` = measured, none unknown; absent = older build; never on Instagram's line. P1-RD6-6 pins all three.
- **Words (Design, proposed):** Accounts: "Page did not load, 3 min" counting, "Page did not load, 6 min" as a failure,
  "Reader stopped" for a not-ready failure; Needs you "<account>: page did not load" / "<account>: reader stopped",
  one item per episode, cleared by the first good read; reading record "Page did not load" (×N "Page did not load,
  3 times"), the failure "Page did not load for 5 minutes", retry "Page reloaded by the app" ("try 2; the next is in
  1 minute"); crash reopened "Page stopped and reopened", not reopened "Page stopped"; health line while direction
  is unknown "Not ready: who wrote last is not known yet", never "Reader working". Unknown-direction chats are neither
  waiting nor replied; the count carries a "+" ("5+ waiting", "At least 5 customers are waiting"); the screen says
  "12 chats are not counted yet: WhatsApp has not said who wrote last."; never "caught up" while that number is above
  zero; the account detail tile note "12 not counted yet"; the support report line "12 chats direction unknown".
  The smoke checks use these strings and are re-pinned when the drawing is approved.

New checks from these answers:

| ID | Check | Expected |
|---|---|---|
| P1-LC4-15 | Page failure and reader failure do not blur | an account whose page did not load says "Page did not load…" and never "Reader stopped"; an account on `about:blank` or a signed-in page with no store says "Reader stopped" only after its own window and never "Page did not load" (Design's rule: the state names what is broken) |
| P1-LC3-9 | A crash loop cannot reset itself | a page that loads and crashes again repeatedly keeps its backoff and clock until a good *read* (Builder's rule); tier 1 |
| P1-LC3-10 | `integrity-failure` | a failure at once, one alert, no reload, reason in the log |
| P1-LC4-16 | A load episode ends on a read, not a load (ruled 2026-12-09) | tier 1: a load failure, then a good load, then no read: the episode is still open, the failure is declared at N, and one alert is given; a good read then ends it. Smoke: a page that loads fixture content with no chats (never reads) stays "counting" and announces once at the shortened N |
| P1-RD6-13 | The wording | with direction unknown the line says "At least N customers are waiting" or the "+" form, the screen says "N chats are not counted yet…", the health line says "Not ready: who wrote last is not known yet", and none of "caught up", "Nobody is waiting" or "Reader working" appears while N > 0 (today's seed shows "Nobody is waiting") |
| P1-RD6-14 | Instagram unchanged | an Instagram account's rows keep `lastMessageFromMe: false` and no `unknownDirection` on its read line |

### 10.10 Design's rulings of 2026-12-20 (README, 002e39f) and what they change

1. **Not ready asks again at every read** ("once a minute at the default", following the *Read each account every*
   setting), never "every 15 seconds". The 15 s is the first step of the *reload* ladder only. P1-LC4-12/15 and the
   not-ready words are checked against that sentence; "15 seconds" must not appear in a not-ready detail.
2. **Direction unknown is *not ready* only at half or more of the chats handed over, with at least ten handed over.**
   Under that the state stays *Reader working* with the note "12 of 714 chats are not counted yet"; no clock starts below
   the line, and the N = 5 min clock starts only for the at-or-above state. Both numbers always appear in the words.
   This **supersedes** the single-chat expectation of P1-RD6-8/-13 (one chat of one unknown is below the ten-chat floor:
   it is the note, not the not-ready state). The seed's fixture takes `?n=<chats>&u=<unknown>`
   (`v6/tests/fixtures/whatsapp-stub-store.html`, committed 4cc9af6; defaults unchanged, so the red run stands).

| ID | Check | Expected |
|---|---|---|
| P1-RD6-15 | The boundaries, node | the pure rule (Builder's function): 5 of 10 (exactly half, at the floor) is not ready; 4 of 10 is the note only; 9 handed over with 9 unknown is the note only (below the floor); 10 of 10 is not ready; 0 unknown is neither; 714 handed over: 357 (exactly half) is not ready, 356 is the note; the rule uses the count the page handed over, after the cut |
| P1-RD6-16 | Both numbers in the words, node and smoke | the note and the not-ready detail carry unknown and handed-over together ("12 of 714", "612 of 714"); never one alone |
| P1-RD6-17 | The smoke seed, one case each side of the threshold and one under ten (stub store, `UM_PAGE_FAIL_MS` shortened) | **above:** `?n=12&u=8` with the store never filling: the Accounts state reads "Not ready, 2 min", the health line "Not ready: who wrote last is not known yet" with "WhatsApp has not said who wrote last in 8 of 12 chats, so they are not counted as waiting or as answered.", and after N it reads "Reader stopped" with one alert. **below:** `?n=12&u=4`: stays "Reader working" with "4 of 12 chats are not counted yet: WhatsApp has not said who wrote last.", no state change and no clock, still so after N, no alert. **under ten:** `?n=9&u=9`: the same note ("9 of 9 chats are not counted yet…"), "Reader working", no clock. **exactly half:** `?n=10&u=5` is the above case (not ready). Both numbers appear in every case |
| P1-RD6-18 | The stub store, one chat | `?n=1` (today's seed) reads *Reader working* plus "1 of 1 chats are not counted yet", and the line is not "Nobody is waiting" (unknown is neither waiting nor replied, with the "+") |

**Also from the README:** the first-figures state (a one-boolean *complete* rule) is covered in `r20-acceptance.md`
(A15, A16, B25 to B28).

| ID | Check (words as ruled, Design 002e39f) | Expected |
|---|---|---|
| P1-RD6-19 | The direction-unknown words, exact | at or above: "Not ready: who wrote last is not known yet. WhatsApp has not said who wrote last in 612 of 714 chats, so they are not counted as waiting or as answered." and Accounts "Not ready, 2 min", then "Reader stopped" at 5 minutes; below: "Reader working" plus "12 of 714 chats are not counted yet: WhatsApp has not said who wrote last."; the Chats read tile note "12 not counted yet"; the support report line "12 chats direction unknown" |
| P1-LC4-17 | The retry words, exact | not ready: "The app asks again at every read, once a minute at the default" (and follows *Read each account every*: with the setting at 120 s it says so, or says "every read" without a figure; never "15 seconds"); a page that did not load: "tries again after 15 seconds, then a minute, then every five minutes"; Needs you, load failure: "keeps trying every five minutes"; boards 3 and 4 were retaken by Design, so the shots are the reference |
