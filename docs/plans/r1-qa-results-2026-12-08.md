# R1 — QA's results on `um-builder-read-cap` @ 1578cd8 (2026-12-08)

UM · QA, against `docs/plans/r1-acceptance.md`. Builder's worktree (`.claude/worktrees/um-builder-read-cap`), tree
clean, tip 1578cd8 at the start, the middle and the end; it carries 77ce76b, e1a2224, f02db50 and 814455e. Invented
data only. **No timing is quoted: the machine was not held** (other sessions' processes were running). Screens were
walked by a Playwright script that launches the branch's own app on invented data (kept in QA's scratchpad, not in
the repository); the same six boards were opened in light and dark at 1440 × 900 and 1100 × 700.

## Verdict

**Not clear yet — one FIX BEFORE MERGE on a built screen (QA-R1-1), one on a doc (QA-R1-2); nothing BLOCKS.**
Both smoke runs are green; the figures, the words and the help match the signed drawing everywhere except the
1100-wide "Chats read" tile.

| Gate | Result | Evidence |
|---|---|---|
| F1 `npm run typecheck` | PASS | `tsc --noEmit`, exit 0 |
| F2 `npm test` | PASS | `tests 410 · pass 410 · fail 0 · skipped 0` (was 391 on dev: 19 new) |
| F3 `npm run smoke`, run 1 | PASS | Playwright prints no "failed" line: `1 skipped`, `36 passed (3.6m)`, exit 0; :2095 passed |
| F4 `npm run smoke`, run 2 | PASS | `1 skipped`, `36 passed (3.7m)`, exit 0; :2095 passed |
| F5 QA's own smoke test | PREPARED, NOT IN THE REPO | needs a home — see "Open for Chief of Staff" |

Both runs wrote `v6/dist-ui` in Builder's worktree (git-ignored); Builder's to keep or clean. Green twice clears
the leg, and :2095 has now passed in both runs (its own confirmation, as Chief of Staff ruled). :142 passed in both.

## Per check

| ID | Result | Evidence |
|---|---|---|
| A1–A4, A6, A10 | PASS | `core/read-cap.test.ts` read in full: 1,000 of 1,000 and 999 are not capped, 1,001 is; held 1,800 names 2,000; 2,300 at 2,000 and at 1,000 stays out "at any setting"; `held: null` says "at least 1,000" and "is not known"; `STEPS` is `[100,250,500,1000,1500,2000]`; old snapshot `unknown`, `capped: null` `full` |
| A5, A7, A8, A9 | PASS | named tests green in the 410 (`reader.test.ts`: bridge keeps held/limit, page that said nothing carries no cap, failed read says nothing; `snapshot.test.ts` keeps cap and loads old as unknown; `events.test.ts` groups capped runs, fallback says at least); `grep -rc "each stopped" core app ui` = 0 |
| A11 | PASS | screens show "1,000", "1,412"; log and support report bare (C1, C3) |
| B1 | PASS | line headline "F-11 WhatsApp is read up to 1,000 chats, so its 412 oldest conversations are not on this line." — 1440 and 1100, both themes (shots below) |
| B2 | PASS | filtered to DHA-2 absent; F-11 and All present |
| B3, B4 | PASS | heading **Read limit**; item words exact; button **Settings**; the item stays under the DHA-2 filter; badge counts it ("Needs you 1") |
| B5, B6 | PASS | F-11 "8 waiting" + "Read stopped at 1,000 chats. The 412 oldest conversations are not counted."; DHA-2 "3 waiting", no mark |
| B7 | PASS | 1440: "**1,000** of 1,412 in the last read" / "Stopped at the limit set in Settings" — same layout as the drawing |
| **B8** | **FAIL** | **QA-R1-1** |
| B9, B10 | PASS | "1,000 chats in the last read, the most one read takes · updated …"; fourth line **Read stopped at its limit**, words exact |
| B11 | PASS | DHA-2 detail: three health lines, no fourth, no "of 1,412" |
| B12 | PASS | record: "16 good reads" and "32 good reads, all stopped at the limit", detail "The last saw 1,000 of 1,412 chats read, 8 waiting."; "each" appears nowhere |
| B13–B15 | PASS | all three Settings cases exact (1,412 → "one step up"; 1,800 → "2,000 would take all of them in"; 2,300 → "more than the 2,000 a read can take. Its 300 oldest conversations stay out at any setting." at 2,000 and at 1,000) |
| B16 | PASS | fallback Settings sentence "…how many more its inbox holds is not known." |
| B17 | PASS | no account capped: no extra Settings line, no mark on any board |
| B18 | PASS, with a NOTE | no total anywhere on the fallback (`1,412` absent from every board); headline, Accounts cell and fourth line say "saved list holds more than this/the 1,000 the read took". The detail tile reads **1,000** / "at least, in the last read" — the accepted fallback-tile deviation; Design's re-wording is pending (QA-R1-3) |
| B19 | PASS | old snapshot: no mark, no "not capped", on any board |
| B20 | PASS | quit and relaunch on the same folder: Accounts cell and detail read the same before any read (the screens read the snapshot) |
| B21 | PASS | `ui/tokens.css` untouched; the only colour added is the neutral `var(--ink-2)` on the three-dot sign; nothing new is coloured in any screenshot; Accounts dot stays green |
| B22 | PASS | the bold account name sits on one line (`<b>` with `white-space: nowrap`, measured one line high) in Settings and on the line at 1100; no clip or overflow in any 1100 cell. The only 1100 difference is B8 |
| B23 | PASS | `core/digest.ts`, `core/reports.ts`, `ui/screens/reports.tsx` untouched by the branch |
| B24 | PASS | the suite's a11y test does **not** seed a capped account, so it alone would not have covered the new elements; QA ran the same axe rules (`wcag2a/2aa/21a/21aa`, legacy mode) on the capped data across six boards × four cells: **0 violations in all 24** |
| C1 | PASS by code, UNKNOWN as observed | `main.ts` writes `limit` and `held` as numbers on the `read` line only when capped (`held: null` for the fallback); the smoke fixtures have no chat store, so no capped `read` line could be produced here. The live line is Researcher's to read after release |
| C2 | PASS | `app.log` of a seeded run: no `Sample Customer`, no `@c.us` (this run had no reads, so it proves the new code writes nothing else, not a read's log) |
| C3 | PASS | `support-report.ts` prints `1000 of 1412 chats, 145 waiting · stopped at the limit`, fallback `at least 1000 chats`, uncapped as today, no separators (the test asserts it). The report is built from the in-memory last read, so after a restart and before the first read it shows no figures at all (as today) |
| C4 | PASS | the branch touches no `core/*sync*`, `cloud/` or workspace file; `readLimits` and `capped` appear in none of them |
| D1–D5 | PASS | each of Design's seven blocks is a verbatim substring of its help page (normalised whitespace); D5 reads "16 good reads" / "32 good reads, all stopped at the limit" |
| D6 | PASS | no new hit for `cap`, `capped`, `truncat`, `instance` in the added help lines |
| D7 | PASS | `lost-login.jpg` shows 16 good reads, 32 stopped at the limit, "1,000 of 1,412 chats read, 8 waiting"; `accounts.jpg` shows "Read stopped at 1,000 chats. The 412 oldest conversations are not counted."; invented names only. `line.jpg` is not in the five: Design has ruled it joins the set and Builder retakes it after the hold |
| D8 | PASS | the help test is in the suite and passed twice |
| E1 | NOTE | `CHANGELOG.md` is unchanged on the branch. The roster gives the entry to Release Ops at the version bump |
| E2 | **FAIL** | **QA-R1-2** |
| E3 | PASS | `v6/README.md` unchanged and no sentence in it became false |
| E4 | after merge | the R1 row gets this result and the shas |

## Findings

```
QA-R1-1 · FIX BEFORE MERGE · B8: One account, "Chats read" tile, 1100, light and dark
Checked:  account detail for F-11 WhatsApp (capped 1,000 of 1,412) at 1100 × 700, both themes, against
          docs/design/v6-read-cap/shots/account-proposed-1100-light.jpg
Expected: first line "1,000 of 1,412"; second line "in the last read · stopped at the limit set in Settings"
Saw:      "1,000 of 1,412 in the last" / "read" alone on a line / "Stopped at the limit set in Settings"
          (the 1440 tile matches its drawing: the 1100 drawing breaks the lines differently)
Evidence: scratchpad r1-out2/s1__account-detail__1100-light.png and ...1100-dark.png beside the drawing;
          text read from the page: "Chats read 1,000of 1,412 in the last read Stopped at the limit set in Settings"
Fix is:   Builder's, if Design says the 1100 drawing stands (the figure and the label on separate lines at that
          width, so "read" is not orphaned); Design's, if Design prefers the build's wrap and redraws the 1100 board
```

```
QA-R1-2 · FIX BEFORE MERGE · E2: docs/revamp/roadmap.md
Checked:  grep of the branch for "5.10" and "does not yet say so"
Expected: §6's first bullet no longer says a read that stopped at N "does not yet say so (5.10)"; §5.10 closed
          with the sha
Saw:      docs/revamp/roadmap.md:376 still says it, unchanged; §5.10 is not closed
Evidence: grep -n "does not yet say so" docs/revamp/roadmap.md
Fix is:   docs — Builder rewrites the sentence on the branch; Chief of Staff adds the §5.10 sha after the merge
```

```
QA-R1-3 · NOTE · B18: fallback tile wording (accepted deviation, recorded so it is not lost)
Saw:      on the saved-list fallback the "Chats read" tile reads "1,000" with "at least, in the last read"
Fix is:   Design's re-wording of the tile's unit, already going to Builder after the runs
```

```
QA-R1-4 · NOTE · B10 / D1: two names for one place
Saw:      the fourth health line says "under Settings › Reading" (the drawing's own words); help/accounts.md,
          in Design's words, says "Settings › Look and reading"; the Settings navigation item is "Look and
          reading" and "Reading" is a heading inside it. Both lead to the same row.
Fix is:   Design's to rule (one name on screen and in help); nobody's if left
```

```
QA-R1-5 · NOTE · A10: Settings stepper options are a second copy of STEPS
Saw:      ui/screens/settings.tsx:88 lists [100, 250, 500, 1000, 1500, 2000] as a literal; core/read-cap.ts holds
          STEPS. Equal today; nothing makes them stay equal.
Fix is:   Builder's, optional (import STEPS)
```

```
QA-R1-6 · NOTE · Settings stepper reads "1000 chats", no separator
Saw:      the stepper value reads "1000 chats", the new sentence beside it "1,412 chats"
Fix is:   nobody's (pre-existing format; Chief of Staff said note it, do not fail it)
```

## For Design (the six built pictures, 1100 × 700, from invented data)

Not in the repository. Light and dark; the account-detail and Needs you files are from the walk at 1100, Settings
is scrolled to the **Chats each WhatsApp read takes in** row so the new sentence is in the picture (it is below the
fold at 1100 × 700).

- `scratchpad/r1-design/design__account-detail__1100-light.png`, `...-dark.png`
- `scratchpad/r1-design/design__needs__1100-light.png`, `...-dark.png`
- `scratchpad/r1-design/design__settings__1100-light.png`, `...-dark.png`

(full path prefix: `C:\Users\anfal\AppData\Local\Temp\claude\25cc166ec3435359\7143c156-b184-4346-9e06-1e049593790d\scratchpad\`.)
What they show: I compared the 1100 dark Needs you board and the 1100 light Settings board side by side with
their drawings (words and layout agree; the build's Settings page also carries the Appearance section the
drawing predates); the light Needs you and dark Settings/account-detail cells were read from the page text and
screenshots, not laid over the drawing, so Design's own look at them is the sign-off. The account-detail tile is
QA-R1-1. The full walk's 24 boards (six boards × four cells) are in `scratchpad/r1-out2/`, named
`s1__<board>__<width>-<theme>.png`.

## Gap in the suite, for Phase 4

The suite's own a11y test ("every main screen and a dialog pass the WCAG 2.1 AA checks") seeds no capped account,
so it does not cover any element a cap adds (the Needs you **Read limit** heading, the fourth health line, the
Accounts cell mark, the Settings sentence, the grouped record line). QA covered B24 here with the same axe rules
on a script of its own (`wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, legacy mode; six boards × four cells, 0
violations); that script is not in the repository. A state the suite does not seed is a state it does not check:
the fix is to seed the capped account (and the old-snapshot and fallback variants) in the a11y test itself.
Chief of Staff, 2026-12-08: noted for Phase 4.

## Open for Chief of Staff

1. **F5 (QA's smoke test for this slice) is written but not in any repository.** It is in the scratchpad
   (`f5-test.ts.txt`) and is the walk above as a Playwright test: it seeds the table, walks B1–B5, B7, B9, B10,
   B12, B13, B19, B20 and C2, and has not been run as a spec. It belongs in `tests/smoke.spec.ts`, which is a gate
   file (QA's), but the screens it checks exist only on Builder's branch. Suggest: QA lands it on `dev` right
   after the merge, runs it once alone, then the two green runs include it. Or, if you want it on the branch
   first, say so and QA commits it there while Builder stays held.
2. **C1 cannot be seen in a smoke run** (no chat store in the fixtures), so the first observed `limit` / `held`
   figures come from the owner's installed copy after a release, read by Researcher.
3. Nothing needed from the owner.

---

# Re-check on 06ab317 (2026-12-09)

Builder's post-hold tip: `06ab317` on `um-builder-read-cap`, worktree clean before, between and after the runs.
Since 1578cd8: the tile wording per Design at every width, "Settings › Look and reading" on screen, the assistant's
facts per capped account, the `STEPS` import, the roadmap sentence, and two retaken help pictures (`line.jpg`,
`account-detail.jpg`). The first smoke attempt was cut off by a shutdown (`13 passed, 21 did not run`) and is not
counted; run 1 below is the restart. Machine not held: durations, not timings.

| Gate | Result | Evidence |
|---|---|---|
| `npm run typecheck` | PASS | `tsc --noEmit`, exit 0 |
| `npm test` | PASS | `tests 413 · pass 413 · fail 0 · skipped 0` (410 at 1578cd8: 3 new, all in the assistant's facts) |
| `npm run smoke`, run 1 | PASS | `1 skipped`, `36 passed (3.4m)`, exit 0, no "failed" line |
| `npm run smoke`, run 2 | PASS | `1 skipped`, `36 passed (3.1m)`, exit 0, no "failed" line |

| ID | Result | Evidence |
|---|---|---|
| B8 (QA-R1-1) | **PASS** | measured and photographed at 1440 and 1100, light and dark: the tile reads **1,000** `of 1,412` on its first line, then "in the last read · stopped at the limit set in Settings", which wraps after "…at the" at 1100 as the drawing's does; no orphan word. Fallback: **1,000** `at least`, "in the last read; the saved list holds more" (Design's wording) |
| B10 (QA-R1-4) | **PASS** | fourth line ends "under Settings › Look and reading."; help unchanged, so screen and help now agree |
| B18 | **PASS** | the fallback tile is now in Design's words; no total anywhere on the fallback boards |
| B1–B7, B9, B12, B13, B16, B22 | PASS | the capped and fallback walk re-run on 06ab317: 25 of 25 checks, four cells for the capped data |
| E2 (QA-R1-2) | **PASS** | `docs/revamp/roadmap.md` §5 item 10 now says the change is built in R1 with "merge sha to be added by Chief of Staff", and §6's first bullet says a read that stopped at N "says so wherever the figures are". The sha is Chief of Staff's after the merge |
| A10 (QA-R1-5) | PASS | `ui/screens/settings.tsx` imports `STEPS`; the stepper has no second copy |
| D (`line.jpg`, `account-detail.jpg`) | PASS | `line.jpg`: the headline names the account in bold and the count of oldest conversations; `account-detail.jpg`: "1,000 of 1,412", the note, and the fourth line "…under Settings › Look and reading."; invented names only. `line.md` already points at `shot:line`, so the sixth picture is used |
| Assistant's facts (new in this tip, not on QA's list) | PASS by node tests, UNKNOWN end to end | `core/assistant-summary.test.ts` (3 new tests): a capped account gets its own fact ("…so its 412 oldest conversations are not counted."), its location is never told "nobody is waiting", and while any account is capped no "nobody" or zero fact is made about an unseen inbox; positive counts are still said; an unknown cap adds nothing. `app/main.ts` passes the whole UI state into `buildFacts`, so `readCaps` reaches it. What QA did not do: ask the on-device model a question and read its answer (no Ollama in the run) |

New notes, none blocking:

```
QA-R1-7 · NOTE · roadmap.md §5 item 10 still names "Settings › Reading" in its prose, where the screen now says
          "Look and reading". Builder's to tidy with the sha edit, or leave.
QA-R1-8 · NOTE · help/shots/account-detail.jpg: in the invented chart the "Target 15 min" label overlaps the
          "16" and "14" bar labels. Pre-existing chart layout with this seed, not from R1; Design's to see.
```

**Verdict: CLEAR for merge on QA's list.** Both findings are closed (QA-R1-1 and QA-R1-2), the gate is green twice on
06ab317 (:2095 and :142 passed in both runs), and the six 1100 pictures were signed by Design earlier. Still open and
not QA's to close: the merge sha in the roadmap (Chief of Staff), the `CHANGELOG.md` entry (Release Ops at the version
bump), and F5, which lands on `dev` after the merge and runs once alone before R18's two green runs.

---

# R18's two green runs, on `dev` (2026-12-09)

After the merge of R1 (acc4d3f, merge of 06ab317) and QA's F5 (fecbb25). Tip at the start of run A: `fecbb25`; at the
end of run B: `b25df00`, which differs from `fecbb25` by docs commits only (`git diff --stat fecbb25..HEAD -- v6` is
empty), so the app and the tests the runs saw are the same. The shared checkout also carried two uncommitted files
that are not QA's and do not touch the app (`docs/plans/pending-register.md` during the runs, an untracked
`docs/design/v6-phase1-honesty/`). **The machine was not held and other sessions were working**: durations below are
load, not figures about the app.

| Check | Result | Evidence |
|---|---|---|
| F5 alone, on `dev` | PASS | `npx playwright test … -g "a read that stopped at its limit says so on every board"`: `1 passed (44.1s)`. It also went red with a wrong seeded figure (held 1,500 against the 412 the screens say) and was restored, so it can fail |
| `npm run typecheck` on `dev` | PASS | exit 0 |
| `npm test` on `dev` | PASS | `tests 413 · pass 413 · fail 0` |
| `npm run smoke`, run A | **PASS** | `1 skipped`, `37 passed (13.1m)`, exit 0, no "failed" line |
| `npm run smoke`, run B | **PASS** | `1 skipped`, `37 passed (9.4m)`, exit 0, no "failed" line |

37 passed is the 36 of the branch plus F5. :142 and :2095 are in the 37 and passed in both runs (a failing test would
have printed a "failed" line). The one skipped test is "help screenshots", skipped unless `UM_HELP_SHOTS` is set.
Two green runs clear the change under the standing rule (AGENTS.md; lesson on the :142 relaunch race).

## What this evidence does not say

```
QA-R1-9 · NOTE · assistant facts: node tests only, no model asked
Checked:  core/assistant-summary.test.ts (three tests, in the 413) and the wiring (app/main.ts passes the whole UI
          state to buildFacts, so readCaps reaches it)
Not done: no question was put to the on-device model and no answer read; the run had no Ollama. Chief of Staff
          (2026-12-09): not needed for this release, the three node tests stand
Fix is:   nobody's (said so here, so it is not read as checked)
```

```
QA-R1-10 · NOTE · the live read line
Not seen: the `read` line in app.log carrying `limit` and `held` as numbers. The smoke fixtures have no chat store,
          so no capped read can be made here; it is read from the owner's installed copy after a release, by
          Researcher, counts only. C1 stays "PASS by code, UNKNOWN as observed" until then
Fix is:   nobody's
```

```
QA-R1-11 · NOTE · the first run on the branch was slower than the second; the two dev runs were slower than both
Saw:      branch: 3.4m and 3.1m; dev: 13.1m and 9.4m, with other sessions' work on the machine
Fix is:   nobody's. A slow run is not a finding about the app (lesson on shared-machine timing); no figure from
          these runs belongs in any log as a timing
```

**Open findings from R1: none.** QA-R1-7 was fixed in Chief of Staff's roadmap commit (fd44a97); QA-R1-8 (the chart label
overlap in a help picture) is R10's. The CHANGELOG entry is in 9589a8c (Release Ops).
