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
