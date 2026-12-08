# R1 acceptance — the WhatsApp read cap says so (roadmap §5.10)

Written by UM · QA on 2026-11-29, before Builder's code, from the signed drawing at `um-builder-read-cap`
@ 301dd06 (`docs/design/v6-read-cap/README.md`, its word table and the eight boards under `shots/`) and
Design's help lines (in the repository since e08ee87: `docs/design/v6-read-cap-help/help-wording.md`). Owner approved the drawing on
2026-11-29 ("Yes, build it", in the Chief of Staff chat; board Q1). This is the list Builder builds towards and
the list QA runs on Builder's branch before anything reaches `dev`. Every check gets PASS, FAIL or UNKNOWN,
with the evidence beside it; a FAIL becomes a numbered finding in the shape at the end.

**Invented data for every check.** One business, two locations, the drawing's own figures:

| Account | Channel / page | Location | Snapshot |
|---|---|---|---|
| F-11 WhatsApp | whatsapp, `about:blank` | F-11 | `capped: { limit: 1000, held: 1412 }`, 8 chats awaiting |
| DHA-2 WhatsApp | whatsapp, `about:blank` | DHA-2 | `capped: null` (read reached the end), 3 chats awaiting |

`settings.readLimits.whatsappChats = 1000`; `closeToBackground: false`, `morningDigest: false`. The expected
words below assume these figures; a check whose figures differ compares its own arithmetic (held − limit =
the "oldest" count). The bridge never runs on `about:blank`, so every on-screen check reads the cap from the
snapshot, which is why A7 (the snapshot keeps the cap) is a precondition for all of section B.

**Widths and themes.** Every section-B check runs at 1440 × 900 and 1100 × 700, light and dark (four cells),
and is compared with `shots/<board>-proposed-<width>-<theme>.jpg` as retaken after the `dev` merge (the README
says the line boards at 301dd06 still show two old sample strings).

---

## A. Figures and words — `node --test`, written first (aa54dd2)

The tests exist on the branch before the code; the check is that they are unchanged in meaning and green.

| ID | Check | Where | Expected | Result | Evidence |
|---|---|---|---|---|---|
| A1 | Exactly at the limit is not capped (1,000 of 1,000; 999); 1,001 is | `core/read-cap.test.ts` | `readCap(1000,1000) === null`, `readCap(1000,1001)` is `{limit:1000, held:1001}` | — | |
| A2 | Held 1,800 at 1,000: one step up does NOT take all in; the sentence names 2,000 | `core/read-cap.test.ts` | "…its inbox holds 1,800 chats; 2,000 would take all of them in." | — | |
| A3 | Capped at the 2,000 maximum, and over 2,000 at any limit: no step offered | `core/read-cap.test.ts` | "…more than the 2,000 a read can take. Its 300 oldest conversations stay out at any setting." | — | |
| A4 | Fallback: `held: null` → "at least 1,000", never a total; Settings sentence says size not known | `core/read-cap.test.ts` | `capFigure` = "at least 1,000"; "…how many more its inbox holds is not known." | — | |
| A5 | A failed read says nothing about the cap, neither way | `channels/reader.test.ts` (and `core/events.test.ts`) | no `capped` on a failed `ReadResult`; the record line carries no cap words | — | |
| A6 | Old snapshot (no `capped` field) is `unknown`, not "not capped"; `capped: null` is `full` | `core/snapshot.test.ts`, `core/read-cap.test.ts` | `capState(old) === 'unknown'` | — | |
| A7 | The snapshot keeps `capped` across a write and a read back, so the figure survives a restart | `core/snapshot.test.ts` | round-trip equal | — | |
| A8 | Reading-record grouping: the cap joins the outcome-and-stage key; a capped run is "N good reads, all stopped at the limit", an uncapped run "N good reads"; never "each" | `core/events.test.ts` | the two titles; `grep -c "each stopped" core/` = 0 | — | |
| A9 | The store bridge keeps `held` and `limit` in `diag` before the cut; the fallback reads `max + 1` rows and reports "more" without a total | `channels/reader.test.ts` | per the two page-script cases in aa54dd2 | — | |
| A10 | `STEPS` is `[100, 250, 500, 1000, 1500, 2000]` and the Settings stepper offers the same six | `core/read-cap.test.ts`; `ui/screens/settings.tsx` | equal lists | — | |
| A11 | Thousands separators: every figure on screen is "1,000", "1,412"; the log and the support report stay bare (`1000`, `1412`) | by reading `core/read-cap.ts` output in A2–A4; E1; F1 | as stated | — | |

## B. The six boards — on screen, invented data, four cells each

| ID | Board / place | Expected words (F-11 WhatsApp, limit 1,000, held 1,412) | Result | Evidence |
|---|---|---|---|---|
| B1 | **The line**, headline | the headline gains "**F-11 WhatsApp** is read up to 1,000 chats, so its 412 oldest conversations are not on this line." | — | |
| B2 | **The line**, title-bar filter | filtered to DHA-2 the sentence is absent; filtered to F-11 or to the whole business it is present | — | |
| B3 | **Needs you**, third heading | heading **Read limit**; "F-11 WhatsApp: read stopped at 1,000. Its inbox holds 1,412. The 412 oldest conversations are not counted anywhere until the limit is raised."; button **Settings** opens Settings › Reading | — | |
| B4 | **Needs you**, badge and filter | the title-bar badge count includes the Read limit item; the item stays whatever location the title bar is filtered to | — | |
| B5 | **Accounts**, F-11 cell | "8 waiting" then "Read stopped at 1,000 chats. The 412 oldest conversations are not counted."; state stays **Reading**; dot stays green | — | |
| B6 | **Accounts**, DHA-2 cell | "3 waiting" and no mark | — | |
| B7 | **One account**, Chats read, 1440 | "1,000 · of 1,412 in the last read · Stopped at the limit set in Settings" | — | |
| B8 | **One account**, Chats read, 1100 | first line "1,000 of 1,412" with no orphan word on a line of its own; second "in the last read · stopped at the limit set in Settings". *Design ruled 2026-12-08 (QA-R1-1): the drawing stands; the tile's unit is "of 1,412", its note "in the last read · stopped at the limit set in Settings"; fallback "at least" / "in the last read; the saved list holds more". The same text is checked at 1440 (B7) and in both themes.* | **FAIL @1578cd8**; re-check on the next tip | `docs/plans/r1-qa-results-2026-12-08.md` |
| B9 | **One account**, Is it being read?, Reader working | begins "1,000 chats in the last read, the most one read takes · read " | — | |
| B10 | **One account**, fourth line | **Read stopped at its limit**: "The inbox holds 1,412 chats; the read took the newest 1,000. The 412 oldest are not counted: not waiting, not backlog, not in reports. Raise *Chats each WhatsApp read takes in* under Settings › Look and reading." *(Design ruled 2026-12-08, QA-R1-4: the section's name is "Look and reading"; the screen string changes, the help stays. At 1578cd8 the screen still said "Settings › Reading".)* | NOTE @1578cd8; re-check on the next tip | |
| B11 | **One account**, DHA-2 | three health lines, no fourth; Chats read as today | — | |
| B12 | **Reading record**, capped group | "N good reads, all stopped at the limit" with detail "The last saw 1,000 of 1,412 chats read, 8 waiting."; an uncapped group "N good reads"; a record with no grouping says "the last stopped at the limit"; the word "each" appears nowhere | — | |
| B13 | **Settings › Reading**, the row, case A (1,412) | one line: "**F-11 WhatsApp** reached this limit on its last read: its inbox holds 1,412 chats, so one step up would take all of them in." | — | |
| B14 | **Settings › Reading**, case B (held 1,800) | "…its inbox holds 1,800 chats; 2,000 would take all of them in." (reseed the snapshot) | — | |
| B15 | **Settings › Reading**, case C (held 2,300 at 2,000; and at 1,000) | "…its inbox holds 2,300 chats, more than the 2,000 a read can take. Its 300 oldest conversations stay out at any setting." | — | |
| B16 | **Settings › Reading**, fallback (`held: null`) | "F-11 WhatsApp reached this limit on its last read; how many more its inbox holds is not known." | — | |
| B17 | **Settings › Reading**, no account capped | the row reads as today, no extra line | — | |
| B18 | Fallback wording everywhere (`held: null`) | every "of 1,412" reads "at least 1,000"; "The inbox holds 1,412 chats" reads "The saved list holds more than this"; no total anywhere. The Chats read tile on the fallback: "at least" / "in the last read; the saved list holds more" (Design, 2026-12-08) | PASS @1578cd8 except the tile's unit words (accepted deviation, being re-worded) | |
| B19 | Old snapshot (no `capped` field) | no mark on any of the six boards; nothing says "not capped" either; the Chats read figure is as today | — | |
| B20 | Restart | after quit and relaunch on the same folder, B1, B3, B5, B7, B10, B13 read the same before any new read | — | |
| B21 | Colour | nothing new is coloured in any cell: the mark is ink and the three-dot sign; the Accounts dot stays green; `grep` of the new CSS for a colour token = 0 | — | |
| B22 | 1100 minimum | the bold account name never wraps where the mark names it; no cell overflows or clips at 1100 × 700 | — | |
| B23 | Not drawn, not built | Reports and the morning digest carry no new sentence (R7 is deferred) | — | |
| B24 | WCAG 2.1 AA | the suite's a11y test (`tests/smoke.spec.ts`, "every main screen and a dialog pass the WCAG 2.1 AA checks") stays green with a capped account seeded, light and dark, including the new Needs you heading and the fourth health line | — | |

## C. The log, the support report, and what never leaves the machine

| ID | Check | Expected | Result | Evidence |
|---|---|---|---|---|
| C1 | `app.log` `read` line | `chats: 1000, awaiting: 145, limit: 1000, held: 1412` — numbers only; `held: null` on the fallback | — | |
| C2 | `app.log` carries nothing new but counts | `grep` of the run's log for every seeded customer name and number = 0 hits | — | |
| C3 | Support report, per account | `1000 of 1412 chats, 145 waiting · stopped at the limit`; fallback "at least 1000"; uncapped account as today | — | |
| C4 | Nothing about the cap goes to Firebase | the workspace sync (`core/workspace-sync.ts`) carries no cap field; `readLimits` stays per-PC as today | — | |

## D. Help — five pages against the screen (Design's exact lines)

| ID | Page | Expected | Result | Evidence |
|---|---|---|---|---|
| D1 | `help/accounts.md` | under "The grid", after **Reading**: the **Read stopped at 1,000 chats** bullet, Design's words | — | |
| D2 | `help/account-detail.md` | first bullet gains "1,000 of 1,412" / "at least 1,000"; third bullet gains the **Read stopped at its limit** fourth line, "a note, not a fault" | — | |
| D3 | `help/settings.md` | the **Chats each WhatsApp read takes in** bullet replaced with Design's: by case, "one step up" or "2,000", over 2,000 stays out, saved list not counted, kept on this PC | — | |
| D4 | `help/line.md` | the headline paragraph and the **Needs you** bullet gaining **Read limit** and "whatever location the title bar is filtered to" | — | |
| D5 | `help/lost-login.md` | the **Good reads** bullet: the example "16 good reads" and "32 good reads, all stopped at the limit" (the help-pictures seed's counts, 814455e; if the shoot's own passes change the picture's figures, the help takes the picture's figure and Builder says so), the detail, "never shown as one that stopped" | — | |
| D6 | Words kept out of help | `grep -i "cap\b\|capped\|truncat\|instance" help/*.md` = 0 new hits (the screen and the help both say "read stopped at its limit") | — | |
| D7 | Pictures | `npm run help:shots` retakes `accounts`, `account-detail`, `settings-look-and-reading`, `needs`, `lost-login` from invented data with one capped WhatsApp account; each shows the mark; no real name or number | — | |
| D8 | Help test | the suite's help test still finds every page and loads every picture | — | |

## E. Docs against what landed

| ID | Check | Expected | Result | Evidence |
|---|---|---|---|---|
| E1 | `CHANGELOG.md` | a customer-readable entry under the next version: what the mark says and where; no "cap" jargon | — | |
| E2 | `docs/revamp/roadmap.md` | §5.10 closed with the sha; §6 first bullet no longer says "does not yet say so (5.10)" | — | |
| E3 | `v6/README.md` | unchanged unless a sentence there became false | — | |
| E4 | Board | R1 row carries QA's result and the shas | — | |

## F. The gate, on Builder's branch, before merge

| ID | Check | Expected | Result | Evidence |
|---|---|---|---|---|
| F1 | `npm run typecheck` | exit 0 | — | |
| F2 | `npm test` | all pass; the count is stated (expected above 391 by Builder's new cases), not assumed | — | |
| F3 | `npm run smoke`, run 1 | summary pasted whole, "N failed" read above "N passed" | — | |
| F4 | `npm run smoke`, run 2 | same; both green clears; otherwise the failing sets are named and compared with {:142} {} {:549,:2095} {:618,:2095} | — | |
| F5 | QA's own smoke test for this slice (written by QA from the built code, in `tests/smoke.spec.ts`) | seeds the table above and walks B1, B3, B5, B7, B10, B12, B13, B19, B20, C1, C2 in one test, the way the break test walks "says so everywhere"; the machine is not held, so no time is quoted | — | |

**Where the runs execute** (Chief of Staff's ruling, 2026-11-29): inside Builder's worktree
`.claude/worktrees/um-builder-read-cap`, with Builder held idle for the duration; QA announces start and end as
usual. The shared checkout stays on `dev` so the docs work there is not moved. `vite build` writes `dist-ui`
into the worktree, which is Builder's to clean or keep, and the run report says so. The three gate files are
read from the worktree's copy of the branch; it carries 77ce76b (verified 2026-11-29: the branch at 0e67f9a
has 77ce76b as an ancestor, `UM_SMOKE_KEEP_ON_FAIL` at `tests/smoke.spec.ts:180`, `timeout: 180_000` at
`playwright.config.ts:11`, and the probe script present). Re-verify before run 1.

---

## The findings shape (for every FAIL)

```
QA-R1-<n> · <BLOCKS | FIX BEFORE MERGE | NOTE> · <check id: board, width, theme>
Checked:  <what, and how: the test or the click path, the data used>
Expected: <the drawing's exact words or the exact figure>
Saw:      <the exact words or figure on screen, or UNKNOWN and what is missing>
Evidence: <command and its output | shot path | file:line>
Fix is:   Builder's | Design's (drawing wrong, build right) | docs (which file) | nobody's (noted only)
```

BLOCKS: a figure wrong; a figure shown where it could be wrong without saying what is missing (a total on the
fallback, a mark on an old snapshot, "not capped" guessed); oversight data in a log, report or sync; colour
on the mark; a gate leg red twice. FIX BEFORE MERGE: words differ from the signed drawing; a width or theme
breaks; help disagrees with the screen; a doc made false. NOTE: true and worth knowing.

A check QA could not run is UNKNOWN with the reason, never PASS. The live "1,000 of 1,412" on the owner's PC
is Researcher's to read from `app.log` (counts only, `Win32_Process`) after a release; it is not on this list.
