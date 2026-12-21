# UM · Librarian — session log

Newest entry on top. Each entry: what, shas, what is needed from the owner, any owner's-PC line written out in
full. Committed on `dev` after every entry; chat is a copy. The last entry before a hand-over is the hand-over
(state, hashes, open items, what a successor would get wrong untold). This file has one writer: this session.

## 2026-12-21 (after the answers, later) — the stream lesson superseded with a documented cost and Design's correction

- Chief of Staff pointed at the cost written in `docs/plans/sessions/chief-of-staff.md` (rulings e12da97 sent while Builder built afefe9f; one more commit e2ba0ed and one
  more Design rerun cf130ac; the second time one consolidated list went in once, 2549fd0 to 1c8b3a2). I read the entry and the five commits, and Design's `signoff-1c8b3a2.md`.
  Design added that T2 came from its own recommended fix (T1's ellipsis) and could not have been seen from the T1 render. Lessons are immutable, so
  `v6-rulings-go-as-one-list-after-the-tip-and-a-recommended-fix-is-looked-at-where-it-first-bites` supersedes the 281871a version, keeps Builder's picture-retake
  cost as Builder's account, and adds the rule that a recommended fix is looked at where it first bites. CHECK OK.
- Chief of Staff's note that five lesson files were untracked had crossed my commit: they are tracked in 281871a (`git ls-files` finds all five).

## 2026-12-21 (after the answers) — Phase 1 "log and lesson written?" answered; eight lessons written

- Builder, QA and Design answered; each has its log written. Lessons written from what they named and the files they pointed at (all CHECK OK; none carries a
  claim I could not read in a commit, a log or a results file, and where the only source is a session's own account the lesson says so):
  1. `v6-after-a-failed-load-getURL-still-names-the-address-asked-so-a-chrome-error-guard-never-trips` (QA-R20-14; cb10b3c, f7cad19; QA's probe and Builder's event order)
  2. `v6-a-help-picture-seed-makes-its-state-by-the-mechanism-that-really-makes-it` (f7cad19; the earlier stand-ins are QA's account only)
  3. `v6-a-fixture-that-keys-a-field-differently-from-the-real-page-reads-as-the-default-case` (a213712; the `$r:` prefix; I kept QA's "failed twice" as QA's account)
  4. `v6-a-test-that-counts-log-lines-fails-when-the-code-gets-quieter-assert-recovery-from-the-services-own-record` (922e31f on `um-qa-r4b`, not on `dev`)
  5. `v6-a-help-sentence-never-quotes-a-time-or-a-state-that-a-clock-seeded-picture-can-change` (Design, 37c513c, cd1db1c)
  6. `v6-a-state-the-drawing-separates-is-merged-by-the-code-until-a-seed-holds-both` (D10; dd01183, 995e066)
  7. `v6-text-is-dimmed-by-ink-never-by-opacity-and-a-contrast-fix-is-proved-by-a-control-run` (ruling 22; ba8590f, 2385860; Builder's note on opacity and Design's control run folded into one)
  8. `v6-rulings-for-a-screen-every-picture-carries-go-to-the-builder-as-one-list-and-pictures-are-retaken-once-after-the-last` (the stream: T1 undone by T2, pictures retaken at least four times; Builder's untimed estimate of about two runs saved is stated as an estimate; S1 and D-S1 cost not claimed)
- Builder corrected my Phase 3 lesson: 83141ba holds six fixes, not two, and whether Builder had read the build notes' "Precision" line first is not in the files. Lessons are
  immutable, so I wrote `v6-a-service-timestamp-used-as-a-query-edge-is-kept-as-the-string-the-service-gave` with `supersedes:` the earlier one (b2fdf66); `mem.ps1 check` confirms the target exists.
- I did not write Design's "title-bar rounds" lesson: Design said the breakpoint lesson covers it. The QA "seeds before code" order and the real-clock literal were already written.
- `smoke.spec.ts:142`: QA says nothing new; it did not show in four consecutive green runs of 43 (absence of evidence, not an explanation) and QA has not looked into it yet.

## 2026-12-21 (late night) — Phase 1 merged and gated; one lesson written, one candidate held; the question sent

- Chief of Staff released the hold: Phase 1 is on `dev` as `5976d65`, QA's two gate runs are green (`0d4e4ff`). Register R20 says so, and that it now waits
  on Release Ops and the owner's typed word.
- Lesson written: `v6-a-timestamp-from-the-service-is-sent-back-as-the-service-gave-it-never-through-a-date`. Evidence read from the files: Builder's QA-R4-1 entry
  on `um-phase3-sync` (83141ba), `workspace.ts` lines 372 and 855 there, the build-notes "Precision" line, `fake-firestore.ts:48`. The 17,086 to 5,521 figure is
  from two fixes in one commit, and the lesson says so. CHECK OK.
- Candidate held, no lesson written: "Builder built through queued rulings; one consolidated list beats a stream" (Chief of Staff's observation). The files
  show five fix rounds on the Phase 1 title bar (S1, D-S1, T1, T2, the name's threshold moving from 1400 to 1520) but nothing that states the cost of the
  stream, and I will not write the cost from memory. Asked Builder for it.
- Asked Builder, QA and Design "log and lesson written?" for Phase 1.

## 2026-12-21 (night, final) — R20 sign-off carries to the merge tip cd1db1c

- Read `git diff b746ba3 cd1db1c`: five files, none under `app/`, `core/`, `channels/`, `ui/` or `cloud/` (the product did not move): three help
  sentences (`line.md`, `accounts.md`, `digest.md`), QA's `smoke.spec.ts` (+86, tests only) and Builder's log. The help sentences quote no clock time
  ("with the time of the earlier read", "each 'as of' its last read"), and DHA-2 reads **Page did not load, 3 min**, which is what the
  `accounts-states` picture shows; the other figures in them ("12 waiting now, 1 of 2 read", "1 not read yet", "3 now, 1 of 2 read") match the pictures I opened.
  The new smoke test seeds its days from `Date.now()` (no weekday literal, so the real-clock lesson holds) and serves its page from `127.0.0.1`.
  Carries. I did not run typecheck, node or smoke (555/555 is Chief of Staff's relay).
- Register updated on the R20 row.

## 2026-12-21 (night, last) — R20 sign-off carries from 2549fd0 to b746ba3

- Read `git diff 2549fd0 b746ba3` (the app, core and ui parts in full; 26 files, 442 insertions; the 56-file total is mostly pictures and QA's smoke
  tests). Against the lessons:
  - **Empty is not zero, the `isRealLoad` path:** `isRealLoad(failedSinceStart, documentProtocol)` is false when the load said it failed, when the
    document is `chrome-error:`, and when the document cannot be asked (`null`). So a page that could not be shown is never counted as a good load, and a
    real page whose protocol could not be read is not injected until the next load: it fails toward "not read", never toward "caught up". The unit test
    names all five cases (`page-health.test.ts`). `did-fail-load` ignores code -3 (aborted) and subframes; the flag is cleared on `did-start-loading`
    and the document is asked as well, so either event order is covered. A sign-in page now ends a page episode, so one cause is one alert.
  - **Logs, counts only:** no new log line or field; `page-load-failed` still carries Chromium's code and the first 80 characters of its own
    error name, not customer text.
  - **Cuts with the helpers:** no new `slice` or cut on a customer's text. The lane's counts and dates now come from the whole list (`laneStats.asOf`,
    `asOfWhen`, `opened`, `openedWhen`), the rows are the only part cut at 60.
  - **A figure that could be wrong says what is missing:** a signed-out account carries no old figure (`asOfWaiting` is null for it); a partly read lane
    says "3 waiting now, 1 of 2 read" and "not read yet" on its own line, never "nobody waiting"; "0 min" is "under 1 min" through one helper
    (`watchedText`); `readersStopped` is told only after N minutes from the first failure, so three quick failures are a fact in ink, not an alarm. The
    `cov.partly[0].minutes ?? 0` in the Today sentence cannot turn an unknown into "under 1 min": `report.ts:90-92` gives a `partly` day a number only.
  - **D10 wording:** "Thursday was not recorded: the app did not run. Wednesday was recorded only in part." Days nobody watched and days watched in part
    are said apart, and "Yesterday" says which of the two when it is the last day (`fortnight.days.at(-1)` is yesterday, `view-model.ts:1328`).
  - **Dimming by ink:** every opacity that dimmed a row, token, owed row or not-recorded day is gone from the rules (`.row.asof`, `.row.opened`,
    `.tok.asof`, `.asof-row td`, `.days7 .none`); the two ink steps already in the palette (`--ink-2`, `--ink-3`) carry it, no new colour and no
    lateness colour. The only `opacity` left in `tokens.css` is the disabled button and the older phone mock, neither a state of data.
  - **Breakpoints (my standing check):** the diff adds `max-width: 1519px` (hides the name) and a second `max-width: 1279px` rule (hides the date).
    Design's `signoff-1c8b3a2.md:105` records both sides of each rendered (1279, 1280, 1519, 1520 among 10 widths, light and dark, 60 renders, 0
    failures), and `37c513c` carries it.
  - **Pictures:** I opened the four new ones (`line-after-gap`, `digest-after-gap`, `accounts-states`, `reports-covers`): invented names ("Sample Customer H",
    "North branch", "DHA-2"), no real figure. The preview sample "Price for keratin treatment?" became "Do you have a slot on Friday?", which keeps the
    business-not-salon rule. Applied; carried.
- Not breaches, two nits for Builder at the next touch of the file: `tokens.css` keeps Design's hand-off paragraph ("Append to v6/ui/tokens.css … or fold
  the declarations …") as a comment above the ink block, which now describes a step already done; and `settings.tsx` writes "After 5 minutes" as a literal
  where the screens elsewhere read N from the page-health config (N is 5 in the product; only a test run changes it).
- I did not run typecheck, node tests or smoke; 555 and 43/2/0 are QA's. Still to read when named: the merge tip's tests-only merge and three help-text edits.
- Register updated on the R20 row.

## 2026-12-21 (night, later) — R4 sign-off carries from 2695d3c to the fix tip 24e9222

- Read `git diff 2695d3c 24e9222` (three commits: QA's tests, the fixes for QA-R4-1/-3/-4/-5/-8 and N3, QA's three budget asserts restated). The app change is
  in `workspace.ts` only, plus one help line. Against the lessons: logs: the only log changes are the heartbeat from half-hourly to hourly and the quiet
  `marks-synced` line no longer written for a round that only read (counts, no new field, no key or name); the refusal wording (screen text) now says
  "told this PC to slow down" for a 429 and not "could not be reached", and a refusal no longer counts as contact; `Retry-After` is read as a number of
  seconds, capped at an hour; a stamp from the future counts as a full read due. "Could be wrong says so": the status keeps `syncedAt` as the last round
  that completed without error; the strictly-newer query with a short look-back after each cursor move leaves a write that becomes visible late to the
  6-hour full read. `cloud/` untouched, so the rules and the privacy line are as signed. The new smoke test and fakes use `UM_FIRESTORE` pointed at a
  local fake and invented keys. Applied; carried. I did not run typecheck, node or rules:test; the figures (436 node, 41 rules) are Chief of Staff's relay of Builder's.
- Register updated on the R4 row.

## 2026-12-21 (night) — Lesson: a test writes the day it expects from the clock it seeded

- Chief of Staff relayed QA's rerun on ab00772 (37 passed, 1 skipped, 1 failed): QA's own Reports test expected "Sat." as yesterday's weekday and
  failed on Monday 2026-12-21. No lesson on real-clock dates existed (searched `mem.ps1 mem` and grepped the lessons). Written:
  `v6-a-test-writes-the-day-it-expects-from-the-clock-it-seeded-never-as-a-literal`. Evidence read from the files: the literal at line 300 of
  `smoke.spec.ts` on `um-phase1-honesty` and `um-qa-accept2`; no other weekday literal on `dev`. CHECK OK after I added the triggers and files lines I
  had left out of the first draft.
- Register: one more standing check for QA.

## 2026-12-21 (later) — Lesson: every breakpoint the code adds is a width to render on both sides

- Written at Chief of Staff's request: `v6-every-breakpoint-the-code-adds-is-a-width-to-render-on-both-sides`. Evidence checked
  against the files, not the message: Design's addendum in `signoff-1c8b3a2.md` (829b153), the media query at
  `1c8b3a2:v6/ui/tokens.css` line 550, ruling 18 as amended in the drawing's README. `mem.ps1 check`: CHECK OK.
- Register: a "Standing checks" section adds the line to Design's, QA's and the diff readers' lists.
- My own part, said plainly: in the R20 sign-off earlier today I read the `@media (max-width: 1279px)` block in the `tokens.css` diff and signed
  the lessons line without naming it to Design. There was no lesson for it then and my line covers lessons, but a named query would have put 1280
  on Design's list a pass sooner. From now on I name each new or moved media query in a sign-off.

## 2026-12-21 — Lessons sign-offs: R20 Phase 1 at 2549fd0 (applied), R4 Phase 3a+3b at 2695d3c (applied; inside the marks exception)

**R20, `um-phase1-honesty` at `2549fd0`: applied.** Read from the branch's diff against `dev` (81 files), not from Builder's log.
- *Empty is not zero:* `core/read-state.ts`, the line's `countText` is "—" before any read and "N+" while any account is unread or loading (`view-model.ts`, the title block); "All caught up" only when every account was read and nothing was opened on the phone; calls with unknown direction are in neither figure (`core/calls.ts`). The WhatsApp bridge no longer turns a cold store's missing last message into "we replied" (`whatsapp-store-bridge.js`, `whatsapp-idb.js`; direction null, awaiting only when unread above zero).
- *Every surface that says "nobody":* the assistant says "at least" and gives a dated fact per account not read this run, and drops "nobody is waiting" for a location holding such an account (`core/assistant-summary.ts`); the support report carries the coverage, "first figures", "direction unknown" and the previous read; the reader-stopped alert body says which failure (`core/alerts.ts`). This is the R1 miss, not repeated.
- *Count before the cut, scope before the count:* `counted` is built from the unsliced queue and the location's accounts, `total` and the headline come from it, and only `rows` is cut at 60 (`view-model.ts`, `waitingQueue`).
- *Retry keyed on attempts, sign-in page left alone:* `core/page-health.ts` chooses each wait by reloads made this episode, never the last success; `main.ts` `SIGN_IN_PAGE` skips a reload and logs host and path only (`pageOf` drops the query).
- *Counts and timings only in app.log:* `page-failure`, `page-reload`, `page-reload-skipped`, `resume` carry ids, kinds, minutes, attempt numbers, Electron's reason word and host plus path; nothing a customer wrote.
- *Cutting text:* every `.slice` added to app, core, channels and ui is on an array, a date key or the app's own sentence; none is on customer text.
- *Colour means lateness:* the new states are ink (ring, dashed or dotted outline, dimmer ink) in `tokens.css`; the reading record and the Accounts failure state use the lateness tones the drawing's word table assigns them (`README.md` rows at lines 241 to 249). Not a breach, but Design's drawing sets those tones, so it is Design's to confirm that a failure tone is lateness.
- *Fixtures:* the bridge is run for real in a vm against an invented store (`store-bridge.test.ts`), the lesson's own remedy; QA's smoke seeds take the real read path.
- *Pictures:* `line.jpg`, `accounts.jpg` and `reports-reply-times.jpg` opened: invented names and branches only ("Sample Customer D", "Main branch"). I did not open the other 21.
- *Not applied or open, none a lesson breach:* four new pictures the help wording asked for are not built, and the help text does not point at them; the "Target 15 min" label sits on the 15 to 30 bar's figure in the reply-times picture; dark theme and the title bar at 1100 with three pills are unchecked by Builder; QA's and Design's reruns are still to come. I did not run typecheck, tests or smoke; the proof is Builder's log (548 of 548) and QA's.

**R4, `um-phase3-sync` at `2695d3c` (3d15ba9 plus Chief of Staff's re-read fixes): applied; inside the marks exception.**
- *A poll that lists the whole collection (my own lesson 5281263):* applied. A round asks for the marks written since the cursor less two minutes, falls back to a full read on FAILED_PRECONDITION, reads everything once per run and every 6 hours, pages to 50 pages of 300, backs off once for the whole project (2 minutes, doubling, 30 minutes at most, jitter), keeps Firestore's own status word (`failure()` in `workspace.ts`), and logs a counted `marks-synced` line and a half-hourly `marks-heartbeat`. The cursor is the server's time (`writtenAt`), not a mark's, and is compared as instants in `2695d3c`.
- *Rules tests (gotchas):* SY10 is written as the allowed admin write plus the one difference (`rules.spec.ts`), and the `writtenAt` rule as an allowed server stamp plus one backdated stamp that must fail; Builder says each rule was broken on purpose and each test went red. The composite index is not enforced by the emulator; the file says so and the code falls back. I did not run `rules:test`: Builder's log says 41 of 41.
- *Logs, counts and status words only:* `marks-synced` (mode, docs, applied, pushed, pages, ms), `marks-heartbeat` (counts), `workspace-backoff` (status, refusals, seconds), `marks-list-capped`, `marks-query-fallback` (the constant word). No key, name or message is logged.
- *Privacy, against the exception and Q13:* each PC now keeps the workspace's marks it may see (account id, key, kind, moments) in its own `workspace.json` (`kept.remoteMarks`), which the app already did in effect through `pushedMarks` and the merged overrides; nothing new leaves the PC. It is dropped on removal (`dropKept`), on `forget()`, and when access changes. The one new thing that travels is `writtenAt`, the server's write time on each mark document: one more moment, no name, message or figure, so it stays inside the four marks' own fields and does not touch the Q13 widening, which is R11's and is not used here. It is still a new field on the shared document, so I record it and have asked that the wording name it. `site/privacy.html` and `site/site.test.ts` are unchanged on the branch, and still true.
- *Two things for Chief of Staff:* put-back marks are now cleaned up only on a full read (launch and every 6 hours), so an undone mark's document, which carries the customer's number, lives in Firestore hours longer than before; and the deploy (the index alone first, then the rules) is the owner's go, written out before and logged after.

Register (`3a59f26`): Q19 "Yes, go" (2026-12-20), Q23 "Yes, approve it" (2026-12-20) in the decisions trail; Q24 and the deploy waiting on the owner; R20 and R4 lines; the privacy rewording line (Settings › Privacy and `site/privacy.html` reworded with R11's release, `site/site.test.ts` re-pinned before it).

## 2026-12-09 (evening) — Release Ops' G3 hand-off: R18 closed on the register

- Asked "log and lesson written?" by Release Ops at the v6.3.0 hand-off; answered yes after reading `f50dae0`, the
  lesson body (cost, evidence, rule; both links resolve) and `mem.ps1 check` (CHECK OK).
- Register: R18 closed with `b25df00`, `3f9ea17`, `f50dae0`; R6 narrowed to the Inno log path, which stays UNKNOWN until
  the next install's report says `inno.log: present`; R2/R3 reworded (`:142` still unexplained; two green runs stay the bar).
- Next: Builder's R20 hand-over: ask "log and lesson written?", then sign the lessons-applied line against its final tip.

## 2026-12-09 (later) — Q22 recorded, R20 lessons sent to Builder, 6.3.0 on the register

- Decisions trail: "Yes, build it", 2026-12-09, the Phase 1 drawing (board Q22, row R20, `361cb6b`), relayed by Chief of
  Staff; I have not read that chat. Register committed, then the Q21 row's column count fixed in a second commit.
- Register: R18 now reads published (`main` `b25df00`, tag `v6.3.0`, Release Ops' `173cfdd`), installed on the owner's PC,
  closing when Researcher confirms the live read lines; R20 is the Phase 1 build; R15 and F5 closed earlier in the day.
  Q21 carries Chief of Staff's fact that the app had not run on the owner's PC from 29 Nov to the 6.3.0 install.
- Sent UM · Builder, at its task start, ten lessons (the seven sent to Design plus the gate, fixture-shape and
  failed-read-attempt lessons; each body read) tied to the R20 items, with Q12, Q14, Q22 and Q13 as context.
- Next: ask Builder "log and lesson written?" at hand-over and sign the lessons-applied line against its final tip.

## 2026-12-09 — R16 approval recorded, register refreshed, Phase 1 lessons sent to Design

- Decisions trail: "Yes, approve it", 2026-12-09, improvement plan v1 (board R16, `b54a421`), typed in the Chief of Staff
  chat and relayed; I have not read that chat. Register committed as `2b3ea36` (pathspec; the working tree's
  `v6/tests/smoke.spec.ts` is QA's F5 and was left alone).
- Register now: R1 closed with evidence (merge `acc4d3f`, sign-off `3c0200f`, lesson `df07014`); R16 closed; the Builder
  usage-limit risk closed; R18 is in flight with Release Ops (`9589a8c`, nothing released; the owner's "release v6.3.0"
  is not yet asked for); F5 is QA's smoke test for the read-cap slice, uncommitted in the shared checkout; Q21 and the
  Phase 1 drawing approval added to what waits on the owner; the lockfile-version alignment (Phase 4) added as promised.
- Sent UM · Design, at its task start, seven lessons (each body read) with where each bites in Phase 1, plus Q12 and
  Q14 verbatim and Q13 as context. No answer yet.
- Next: ask Design "log and lesson written?" at its hand-over; sign the lessons-applied line against the built Phase 1
  screens; the daily waiting-on list goes to Chief of Staff whenever something changes hands.

## 2026-12-08 (later) — R1 lessons sign-off closed: applied, with one fact added in the slice

- Final tip `06ab317` on `um-builder-read-cap`, read in the diff against `1578cd8` (I ran no tests; Builder's log pastes
  typecheck 0 and `npm test` 413/413, QA's two runs on the tip are the last gate). The miss is closed: `capFact` in
  `core/read-cap.ts`, one fact per capped account in `core/assistant-summary.ts` under its location, and every
  "nobody"/zero fact withheld while any account is capped, with three tests (a capped account gets a fact and its
  location is never told "nobody is waiting"; no zero fact while any is capped; an unknown cap adds none). `line.jpg` is
  in and Design signed. Builder noted the one thing left undecided: the withholding is global, not per location.
- "Log and lesson written?" sent to Builder. Its slice log is the top of `docs/plans/sessions/builder.md`.

## 2026-12-08 — Re-brief, R1 lessons check, register audit, digest, three lessons

- Woken by Chief of Staff (the 9 Nov re-brief was cut by the usage limit); start ritual run, rules restated in one
  paragraph, no second confirmation. Four docs commits and three lesson files, each its own commit, none pushed.
- R1 sign-off sent to Chief of Staff against `1578cd8` on `um-builder-read-cap` (read-only; I ran no tests): nine
  lessons applied, one gap (`line.jpg`, which Design has since ruled joins the set), one miss (the assistant's facts in
  `core/assistant-summary.ts` do not name a capped account while saying "nobody is waiting"; Chief of Staff rules
  whether it is added in R1 or becomes its own row).
- `434bd91`: the register audited against the board: every line a board row or question, three owner questions that
  sit in logs with no board question listed for Chief of Staff, the owner's answers of 29 Nov and 7-8 Dec in a
  decisions trail with their words and dates, and the closed lines with evidence.
- `b1455ac`: the digest entry for 29 Nov to 8 Dec in `docs/memory/claude/log.md`. `mem.ps1 check` before it: CHECK OK.
- Lessons: `5281263` (the whole-collection poll and the free quota, R4), `02ffbe6` (a figure in a help picture must
  survive the shoot), `acd993e` (re-read and diff a shared file before committing it; the duplicate R8 rows). The third
  rests on the duplicate rows in git; the sweep-in commit Chief of Staff described is not in the repository as far as I
  could find, and the lesson says so. `check` after them: CHECK OK, 122 lessons.
- Open for me: ask "log and lesson written?" of Builder at the R1 hand-off; send each working session the lessons and
  decisions that apply at its next task start. Nothing needed from the owner.
- What a successor would get wrong untold: the register is now an index into the board (no line without a row or a
  question); the owner's words in it were typed in the Chief of Staff chat and relayed, never read by this session.

## 2026-11-07 — Register, hand-overs, lessons

- b6151a0 register rewritten; Review's hand-over logged. b104950, d5bb48b (owner words as relayed; the
  superseding lesson v6-the-quit-helper-has-57-call-sites-across-37-tests), 9a5753d, fb60f89 (§5.11). 119
  lessons, CHECK OK. Owns `docs/plans/pending-register.md` and `docs/memory/claude/log.md` (digest).
