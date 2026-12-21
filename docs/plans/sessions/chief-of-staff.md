# UM · Chief of Staff — session log

Newest entry on top. Each entry: what, shas, what is needed from the owner, any owner's-PC line written out in
full. Committed on `dev` after every entry; chat is a copy. The last entry before a hand-over is the hand-over
(state, hashes, open items, what a successor would get wrong untold). This file has one writer: this session.

## 2026-12-21 (small hours) — Phase 1 merged to dev 5976d65, two green gate runs; Phase 3 closed by QA, waits on Q24

- R20: Design signed all of Phase 1 at fdac6c5 (61bb7e1, rulings 19–21: the name yields between 1400 and 1520), carrying to
  b746ba3 (37c513c) after D10 (a partly recorded day read as "the app did not run"), ruling 22 (dimming by ink, never opacity;
  axe 64 → 0) and QA-R20-14 (a failed main-frame load taken for a loaded page: isRealLoad = the load did not fail since it
  began AND the document is not chrome-error:). QA signed at b746ba3 (Group 4: node 555/555, full run 43/2/0, both red tests
  green); Librarian carried (88f9913, 2ba0241); mine carried. Merge tip cd1db1c (QA's four UNKNOWN tests, three clock-proof help
  sentences). Merged to dev as 5976d65 (no conflicts, 88 files) — the only merge of the day, by me. Machine held; QA's two gate
  runs on 5976d65 both green (Group 5, 0d4e4ff: 555/555, 43 passed / 2 skipped, 767 s each). Hold lifted. Release Ops woken with
  the evidence for 6.4.0; the release word is the owner's, typed there.
- Deferred, on the board and Design's list: N1 (status dot apart from the counts at 1280–1365), QA-R20-17 (22-account strip
  stacks at 1280), two Librarian nits (a hand-off comment in tokens.css; "After 5 minutes" as a literal), QA-R20-8.
- R4: Builder's fix tip 24e9222 (look-back two rounds then strictly newer, the cursor's microseconds kept — a second cause of
  the re-reads; quiet rounds silent; 429 in Design's P3-7 words and not contact; QA's R4-B2 in npm test; suspended hourly;
  N3 (b); Retry-After a floor). My re-read clean, Librarian carried, QA closed every finding (accc74d: batch day 5,521, spread
  4,429, quiet day 29 lines, suspended 0/h). QA's tests-only branch um-qa-r4b merges with the sync line. Waits on Q24.
- Lessons today (Librarian): every breakpoint is a width to render on both sides; a test computes its weekday from the seeded
  clock. Owner open: Q24, Q21; the live-marks question after Q24.
## 2026-12-21 (night) — R20 at ab00772, one item from Design's sign-off; R4 QA results and four rulings

- R20: Design's rerun on 1c8b3a2 (2f267ca) left L1, A1, ruling 17; my 1280 render request found T1 (829b153): the title
  bar overflowed the window at 1280-1410 px and pushed the window buttons off screen — the flex-shrink I could not prove
  from code. Builder 5eafea5 (L1 min-height lanes, ruling 17, A1 the account page no longer flashes "Choose an account")
  and ab00772 (T1: date and counts in a grid whose minimum is the counts, right group shrinks 8:1; product name hidden
  below 1400 px, accepted as ruling 19). Design on ab00772 (36daa01): all PASS in 42 title-bar renders at seven widths,
  22 pictures good; T2 blocks (ruling 20: the date ellipsises through its time, "Oldest Tue 6:1…" — whole or hidden,
  name threshold measured) and with it Design signs all of Phase 1. T2 with Builder; QA rerun smoke on ab00772 running,
  walks on the T2 tip; four picture seeds asked of QA. My sign-off carries to ab00772 (two media queries named).
- Lesson (Librarian): every breakpoint the code adds is a width to render on both sides, plus 1280 and 1366; a diff reader
  names each new media query. My miss as much as the Librarian's: I saw the 1279 block and only asked for one render.
- R4: QA's A/B/C on 2695d3c (98904c4): safety half sound, mechanics work, NOT gate-ready. QA-R4-1 BLOCKS (the 2-minute
  overlap re-reads every mark within two minutes of the newest on every round: 17,086 reads/day with three 30-mark
  batches vs 4,561 without); QA-R4-3 a log line per round; QA-R4-4 a refused check worded as unreachable; QA-R4-5 the
  client guard untested. Ruled: QA-R4-2 the plan's figure restated to the design floor, cadence unchanged; QA-R4-8 (a
  suspended workspace polls every minute, 7,200 reads/day) into 3b; QA-R4-9 a release note (update a workspace's PCs
  together); N3 option (b), the 6-hour full read alone with the future-stamp guard (Researcher 4ab4f4a, 3cf50e4: 2,086 vs
  2,152 reads/day real pattern, 2,523 vs 5,721 relaunch-heavy). Design P3-7 (4bcd492): the refused-check words; a
  refusal is not contact. All with Builder for one Phase 3 commit after T2.
- For the owner after Q24 (HIGH, not yet asked): live marks carry the customer's number and never expire in the cloud
  until put back; only put-backs are tidied. Open: Q24, Q21.
## 2026-12-21 (evening) — R20 second round read: my sign-off at 1c8b3a2

- Builder 636dfb0 + 1c8b3a2 (typecheck 0, node 552/552, 22 pictures retaken): C1 lane as-of/opened counts and dates on
  laneStats from the uncut lists, Accounts label from line.asOfTotal; C3 asOfWaiting excludes signed-out; C4 a sign-in page
  ends the page episode (onRead + armPage) and pageFailed skips signed-out; C5 help; C6 salon wording; ruling 12 as
  notReading() in read-state.ts; ruling 13 readersStopped(events, 3, {now, minMs}) spans N from the first failure after the
  last good read, channel "Not reading" neutral until declared, Settings wording; ruling 14 label in the gutter; ruling 15
  no number under a minute; ruling 16 two-line lane; S1 as lead/tail with the date hidden under 1280 px. Read every line.
- Signed by me at 1c8b3a2. One unprovable from code: the 1280 breakpoint — Design asked to render it once. Merge to dev
  waits on Design's rerun and QA's rerun (incl. the C4 walk), then two green runs.
## 2026-12-21 (later) — R20 re-read at 2549fd0: not signed; second fix round

- Core (read-state, page-health, snapshot, events, history, response-times, support-report) read myself: matches the
  rulings; tri-state direction never counts as a reply; carried-verdict limit cannot fire for a WhatsApp chat whose
  direction the store said (awaiting derives from direction, whatsapp-store-bridge.js:710). No blocking defect.
- app/ui/tests/help read by a subagent with the project rules; I verified each FIX in the branch before passing it on:
  C1 lane as-of/not-known counts from cut lists; C2 partial-read lane says nobody waiting; C3 signed-out as-of leak and
  screen-side sums in Accounts; C4 sign-in page vs page episode (two alerts); C5 three help pages; C6 salon wording in
  preview-state. Log hygiene, colour, truncation, read-only scripts, invented data: clean.
- Design's rerun (c3d706a) arrived with it: six open (S1 at 1100, S4 lowercase, rulings 12-15). All to Builder as one
  second round; Design rules the partial-lane words; QA re-pins its break test. Pictures: 17 pass, 5 held, 4 not taken.
- QA interim on Phase 3: A and B done (rules:test 41/41), one read-budget finding coming (batches re-read every round);
  C running on 3d15ba9, not 2695d3c; only the two changed cells to rerun there.
## 2026-12-21 — Phase 3a+3b built; my re-read; Q24 asked; Phase 1 fix round queued with Builder

- Builder (after the owner cleared its worktree prompt): um-phase3-sync frozen at 3d15ba9 — b21d38a SY10/SY11, 98c2b95 R4;
  typecheck 0, node 413/413, rules:test 41/41, break-on-purpose on both 3a fixes, the writtenAt rule, the changed-since read
  and the back-off doubling. Sync screen not built; Q24 asks the owner to approve Design's drawing (a157907). Nothing deployed.
- My re-read (rules, index, main.ts, workspace.ts, rules.spec, sync.spec): config write needs an admin with no account
  list (rules + client + tick + pushNow, four guards); writtenAt must equal request.time or be absent; changed-since on
  server writtenAt with a 2-min overlap, full read on first round / 6 h / FAILED_PRECONDITION fallback; one project-wide
  back-off reset by a successful read only; logs carry counts and Firestore's status word only. No blocking defect. Notes
  N1-N4 sent to Builder; N3 (full read per launch vs intermittent use) to Researcher for numbers.
- Design 0a3276a: both of Builder's sync answers fit the drawing; SHARED_LIMITED reworded (to Builder).
- Order ruled: Phase 1 fix round first (final list in Builder's queue), then the SHARED_LIMITED commit; sync screen only
  after Q24. QA assigned r4-acceptance A/B/C on 3d15ba9 in a throwaway worktree alongside the Phase 1 rerun.
## 2026-12-20 (evening) — R20 screens ready at afefe9f; rulings routed; help pictures blocked in QA's seed

- Builder: all screen groups built on um-phase1-honesty at afefe9f, typecheck 0, node 541/541, smoke not run (QA's), dark
  not checked. Design's e12da97 rulings ("Not read yet", help:shots via the real path) had not reached it (queued while it
  built); events.ts:110-119 still says "Page did not load" for a loaded page. Told Builder to apply them in one small
  commit before cutting um-phase3-sync (Q19 go stands), and to name the tip to QA and me.
- Rulings: LC6 flat 90 s after resume accepted by me (no screen shows it; QA checks). The 24 h carried-verdict limit and
  the Reports rule (pre-6.4 day = Recorded; arrows need the same number of recorded days) go to Design: words a person reads.
- help:shots fails in tests/smoke.spec.ts (QA's file): a seeded snapshot reads "Reading now" until a read lands. QA fixes
  the seed on the branch, Builder retakes the pictures before the gate. QA then runs the full A-E on the final tip; Design
  signs off the screens and help text on it; then my diff read, merge to dev, two green runs.
- Roadmap (E2) and the board row are mine, at merge time.
## 2026-12-20 (later) — Builder resumed on the owner's word; Phase 1 group 1 built; QA tests it in its own worktree

- Owner typed in Builder's chat; Builder merged dev into `um-phase1-honesty` and built group 1 (first screen after
  a gap) at b5e308c: typecheck 0, node 507/507 (493 before), 3 new tests red on purpose and restored. Not
  "screens ready"; groups 2+ follow in QA's order. Phase 3 branch waits for that.
- Ruling on where QA runs: the R1 precedent (Builder's worktree, Builder held) does not fit a Builder mid-build, and
  the shared checkout stays on `dev` so docs commits keep landing there. QA checks the frozen tip in its own
  throwaway worktree (`git worktree add --detach .claude/worktrees/um-qa-p1 b5e308c`, removed after). Machine not
  held: durations, not timings.
- Design asked to rule on Builder's caveat (a loaded-but-unread page still says "Page did not load, N min") and to
  read Builder's departures for any word or picture they change. Owner: nothing needed; Q21 still open.
## 2026-11-09 — Playbook adopted; board and session logs created

- Owner: "Yes, adopt it" (the Session Family Playbook, with the eight changes for this project listed in the
  roster section of AGENTS.md). Board at `docs/plans/BOARD.md`; one log per session here; the register stays
  the Librarian's. Re-briefing the seven existing sessions with the full rules rather than restarting them.
- State inherited: `dev` 22 docs commits + 77ce76b ahead of `main` (50f8605 = origin). Builder's branch
  `um-builder-read-cap` @ 301dd06 holds the signed drawing and failing-first tests. Q1–Q11 open on the board.
## 2026-11-29 — The owner's two problems become R8, R9, R10 and Q12; Researcher assigned

- Discussion with the owner, one question at a time: managers reply from the same branch account (phone or
  app) and their PCs show replied while the owner's PC shows pending, persistently; the owner has all twelve
  accounts signed in, managers only theirs. Reports after days off show unrecorded days as 0%.
- Owner 2026-11-29: "yes, put Researcher on it, i want the application refined, tested, and seamless."
  Researcher briefed: stale/failed reads per account from app.log and the snapshot code path (R8), plus R4
  (marks-sync 429), read-only, one note under docs/research/. R9 (reports gaps, back-fill of reply times),
  R10 (chart labels) and Q12 (each PC honest vs owner as source of truth) added to the board.
- Nothing landed on dev between 2026-11-09 and today; dev is 27 commits ahead of main (50f8605).
## 2026-11-29 (later) — Intermittent use is the principle; R12, R13 added; Researcher's R8/R4 facts in

- Researcher (2c24228): the owner's app ran ~75 min in 14 days; within a run reads are healthy and the
  pages current; the marks sync lists the whole collection every 2 min from every PC and has pushed once in
  its life (1,053 × list 429 against the 50,000 reads/day free quota). Owner: no PC is on all day, and the
  app is to be designed around intermittent use (Q14). R9 becomes central (back-fill); R12 startup honesty
  and R13 the sticky verdict added. Q13 (privacy widening for R11) still open.
## 2026-12-07 — wacrm and the Cloud API route: R14 researched before Q16; R11 paused

- The owner asked how github.com/ArnasDon/wacrm could be incorporated (a web-fetch read: MIT, Next.js +
  Supabase, official WhatsApp Cloud API, sends, hosted database, affiliate-linked paid hosting). My first
  answer — different product class, close with a note — was too quick: the owner pointed out it would solve
  the sync problem outright (one always-on server by webhook), which is true. Owner: "research first",
  leaning to replacing the whole WhatsApp module with it. R14 and Q16 on the board; R11 paused; Researcher
  briefed for the migration-and-cost analysis with sources and dates.
## 2026-12-08 — Owner shutting down; where to resume

- R1 (read cap) is on `um-builder-read-cap` @ 06ab317, worktree `.claude/worktrees/um-builder-read-cap`, tree clean,
  typecheck 0, node --test 413/413. Sign-offs: Design signed at 06ab317 (a4d3086), Librarian "applied, with one fact
  added" (3c0200f; lesson df07014), Chief of Staff diff read done, merge-tree clean against dev. **Open:** QA's two smoke
  runs on 06ab317 — run 1 was in progress when the owner shut down; both runs must be re-done from the start. Then
  merge into dev, add the sha to roadmap §5.10, QA lands its F5 smoke test on dev, R18 goes to Release Ops.
- Plan v1 (19bf8f0) waits on the owner's approval (R16); Q21 (start with Windows) open; Q15's port lines wait for an
  evening the owner chooses. Researcher, Design, Builder, Librarian idle; Release Ops and Hotfix need waking under the
  playbook when R18 starts.
