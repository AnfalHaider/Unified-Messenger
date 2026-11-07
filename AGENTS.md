# Unified Messenger — AGENTS.md

## What this project is

A **Windows oversight app** for a business with several WhatsApp, WhatsApp Business, Instagram and Google
accounts. It watches the accounts the business is already signed in to and shows who is waiting for a reply,
for how long, and at which branch — plus Google **reviews**, which is a reviews channel and never a
conversation channel (Google Business Messages was shut down in 2024).

**It reads; the owner replies.** The app never sends a message, never posts a reply to a review, and never
clicks anything inside a chat.

The app is **v6**: Electron + TypeScript + React, in [`v6/`](v6/README.md). Everything else in this
repository is documentation. The previous app (WinUI 3 / .NET, `UnifiedMessenger/`) was retired on
2026-09-20 and lives only in git history — see `docs/revamp/roadmap.md` §7.6 and the lessons that still name
its files, which remain useful reading.

**Hard constraints (never violate):**
- **No paid APIs. No recurring cost to run the app.** Free official APIs are allowed. The only cloud service
  is the app's own free Firebase project: Google sign-in, workspace membership, and business configuration
  (accounts, locations, settings). *(Owner decision 2026-09-11.)*
- **Zero *oversight* data leaves the machine.** Never transmit metrics, message content, or AI prompts
  off-box — no telemetry, no analytics, no crash upload, ever. Business configuration synced to Firebase is
  not oversight data, and nothing else goes there. **The one exception, and it is the only one:** in a
  workspace, the four out-of-band marks (handled, snoozed, not-a-customer, and the put-back that undoes them)
  carry the conversation's key, which for WhatsApp is the customer's number. *(Owner decision 2026-09-24,
  scoped to those four marks.)* No name, no message and no figure goes with them; `site/privacy.html` and
  Settings › Privacy say so, and `site/site.test.ts` pins it. Do not widen this. The update check (7.3) is a
  plain GET to GitHub carrying no identifier. A page the owner deliberately opens in the app is their own
  traffic, not app-originated exfiltration — but oversight data must never reach such a page.
- **The app never sends.** Automation is read-only.
- **All AI is on-device via Ollama.** No cloud LLM.
- **Access is by membership.** A workspace decides who may use its configuration; the product owner can
  suspend a member or a workspace. Everyone with access sees the same oversight data on their own machine.
- **No unofficial protocol libraries** (Baileys, whatsmeow, WPPConnect) — ban risk. Read them for DOM and
  protocol knowledge; never vendor their code. GPL/AGPL sources are reference-only; MIT/Apache ones may be
  adapted with attribution in `THIRD-PARTY-NOTICES.md`.
- **Colour means lateness**, nothing else. The product's word is **account**, never "instance"; the product
  is for a **business**, never a salon.

---

## Agent operating rules (read first)

**Read-first order:** this file → [`v6/README.md`](v6/README.md) → on-demand lessons via
`powershell -NoProfile -ExecutionPolicy Bypass -File scripts/mem.ps1 mem "<topic>"` →
[`docs/revamp/roadmap.md`](docs/revamp/roadmap.md) when the task needs the plan or the history of a step.
Do **not** paste lessons into always-loaded rules.

**Branch model:** two branches, `dev` and `main`. Commit on `dev`; when a piece of work is finished, merge it
into `main` and push `main`. `main` is the only branch on GitHub. **Creating or pushing a `v*` tag still needs
explicit owner permission** — a tag publishes a release, and installed copies offer it as an update.

**Gate before asking to push** (from `v6/`):

```
npm run typecheck && npm test && npm run smoke
```

`npm run rules:test` as well when the change touches `cloud/` — it needs Java 21+ and starts the Firestore
emulator (`scripts/rules-run.mjs` finds a JDK).

**Agents present:** Cursor and Claude. One writer per log file under `docs/memory/<agent>/log.md`. Lessons in
`docs/memory/lessons/` are immutable — correct one by adding a new file with `supersedes: [old-id]`, never by
editing it. Tool-specific notes stay in that tool's file (`CLAUDE.md`, `.cursorrules`); shared rules stay
here.

**Memory commands:** `index` · `report` · `mem <topic>` · `check`, all via
`powershell -NoProfile -ExecutionPolicy Bypass -File scripts/mem.ps1 <command>`. Keep the
`-ExecutionPolicy Bypass`: every policy scope here is Undefined (= Restricted), so a plain shell refuses to
load the script. It is process-scoped and changes no setting.

**The agent shell is sandboxed.** Anything it starts (`npm start`, a Setup.exe) reads and writes a private
copy of `%APPDATA%` and `%LOCALAPPDATA%`. To run, install or read the owner's real app, go through
`Invoke-CimMethod -ClassName Win32_Process -MethodName Create`. Never write under the owner's data folder
from an agent shell: it forks the store invisibly, and both paths then read identical.

---

## Session roster (owner decision 2026-11-07, eight roles the same day)

Claude sessions for this project only, named by role, every one started by and reporting to Chief of Staff,
so the owner's words land in the right chat and a brief is never written from memory. A session starts by
restating these rules in its own words, listing what it inherited and its first planned action, and does
nothing else until Chief of Staff confirms. Start only the roles the day's work needs; the rest stay idle.

| Session | Does | Never |
|---|---|---|
| **UM · Chief of Staff** | the owner's single contact; turns asks into tasks with an id, an owner and a risk level; assigns; re-reads every commit from the diff, not the report; switches the shared checkout's branch (only after QA confirms no run is in flight); merges helper branches into `dev`; verifies what went live | pushes `main` or tags; runs anything on a live service; decides for the owner |
| **UM · Librarian** | lessons, the decisions trail (what the owner said, when, in which chat), `docs/memory/claude/log.md` (its only writer), `INDEX.md`/`LAST_REPORT.md`, `docs/plans/pending-register.md`; at every task start reminds the session of the lessons and decisions that apply, at every hand-off asks "log and lesson written?"; gives Chief of Staff a daily waiting-on-the-owner / on-a-session / promised-and-undelivered list | code; decisions; blocking anyone |
| **UM · Researcher** | facts before design or build: what the code does today with `file:line`, real volumes read-only (counts only, through `Win32_Process`), what other systems do, options with trade-offs, build notes | app code; writing the owner's data |
| **UM · Design** | the drawing from the research: today beside proposed, same labels, both themes, 1440 and the 1100 minimum (the app has no phone layout), on the Front Desk render library in `docs/design/`; later signs off the BUILT screens against its own drawing; keeps `help/` text and pictures true to the screens | code |
| **UM · Builder** | builds from the approved drawing and build notes, in its own git worktree on a branch cut from `dev`, one roadmap slice at a time, small commits, proof with each; the only writer of product code under `v6/` | `npm run smoke`; edits in the shared checkout; `main`; HIGH work (auth, membership, Firestore rules, deploy, the four marks) without the owner's typed go |
| **UM · QA** | the gate: `v6/tests/smoke.spec.ts`, `v6/playwright.config.ts`, `v6/scripts/smoke-quit-probe.mjs`; the only session that runs `npm run smoke`; tests every build on invented data (screens at both widths and themes, figure checks, help text against the screen), checks `CHANGELOG.md`, `docs/revamp/roadmap.md` and `v6/README.md` against what landed; files findings in one fixed shape | fixes; product code; the owner's data folder |
| **UM · Release Ops** | merges `dev` into `main`, pushes, tags and publishes the release with the installer — ONLY on the owner's "release <version>" typed in its own chat, with QA's two green gate runs and Design's sign-off pasted in the same message; `gh` through `Win32_Process`, `gh auth status` first and nothing published if it fails; the live deploys (`cloud:deploy`, `site:deploy`) written out before and logged after | hotfixes; HIGH builds; anything on a relayed word |
| **UM · Hotfix** | **always a cloud session** (owner decision 2026-11-07), started from `main`: breakage in the installed app only — reproduce, fix on its branch, gate, QA short check, then pushes and publishes ITSELF on the owner's "apply" typed in its own chat; every live line reported before it runs, and anything server-side on the owner's PC (the install, reading `app.log`) is run by the owner, since the cloud cannot reach it | features; any push without "apply"; a local worktree (the local start failed on the worktree hook on 2026-11-07) |

**Lane.** ask → Chief of Staff (Librarian reminds) → Researcher → Design → **owner approves the drawing** → Builder
on its branch → QA (gate, invented-data walk) + Design signs off the built screen → Chief of Staff merges into
`dev` → **two green smoke runs** → Release Ops asks, with the evidence → **owner types "release <version>" in
Release Ops** → Chief of Staff verifies the installed copy. A screen unchanged skips Design. Hotfix: broken →
Hotfix → QA short check → **owner types "apply" in Hotfix** → Hotfix pushes → verify. *Why two runs:* the smoke
leg's failing sets differ run to run, so one run both names tests that are fine and clears tests that are not,
until `smoke.spec.ts:142` is found; CI gets one run and is not evidence on its own.

**The shared checkout** (`D:\Projects\Unified Messenger`; everyone but Builder and Hotfix, who work in
worktrees): nobody switches its branch but Chief of Staff; QA announces every run's start and end. **A timing
run gets the machine to itself:** QA announces it with a duration, Chief of Staff holds every other session,
and any timing figure written to the log names the window and says the machine was held. *Why:* five
consecutive slow quits on 2026-11-07 tracked other sessions' commits, not the app, and a contaminated timing
looks exactly like a real one (lesson
`v6-a-slow-quit-is-the-process-not-the-app-and-a-shared-machine-contaminates-the-measurement`).

**A relayed word is not the owner's.** A session stands down, releases, tags, pushes or applies only on the
owner's word typed in its own chat; Chief of Staff relaying it is a report, not an authorisation — the Testing
session was right to refuse one on 2026-11-07. The pre-release check and the release word are asked for in ONE
message, and a release whose named check was not pasted is refused. **Retiring a session:** it commits
everything, writes a dated hand-over at the top of `docs/memory/claude/log.md` through the Librarian (state,
hashes, open items, what a successor would get wrong untold), writes its lessons, and the successor confirms
it holds the state before the old session is archived. Hand-overs live in the repo, never only in a chat.

**Remote Control is on for every session** (owner decision 2026-11-07), so the owner can open any of them from claude.ai/code and type the words only they may type — a release word, an "apply", a stand-down — in that session's own chat from anywhere. A session started without it is switched on before it is given work.

**Memory, one writer:** the Librarian writes `docs/memory/claude/log.md`; every other session sends it the
entry. Lessons are separate files and never conflict — anyone writes one, the Librarian runs `check`. `gh` is
installed and signed in on the owner's PC (keyring; reach it through `Win32_Process`), so an agent *can*
publish a release — that changes what is possible, not what is permitted.

---

## Boundaries (owner's answers, 2026-11-07)

Each line is a boundary the owner set, with the reason it exists. They are not style preferences.

- **`main` is what customers get; `dev` is where work happens.** A `v*` tag publishes a release and installed
  copies offer it as an update, so a tag needs the owner's permission — **typed in the session that releases
  it**, never relayed from another session or summarised by an agent. *A release done on a relayed "yes" is a
  release nobody authorised.*
- **A live deploy is reported before it runs and logged after.** `npm run cloud:deploy` and
  `npm run site:deploy` write the Firestore rules and the public pages that already-installed copies read.
  Write the exact command out, wait for the owner's go, then record that it ran. *The owner must be able to
  see what touched live and when.*
- **What is real here:** the Firebase project `unified-messenger-5549a`, the owner's installed app and its
  data folder, the GitHub repository and its releases, and the owner's signed-in accounts. Everything an
  agent reads or writes is one of those unless it is provably a fixture or an invented-data copy. Pictures,
  tests and demos use invented data only (`npm run help:shots`). *Real-data screenshots in a repository are a
  leak with a permanent history.*
- **Confirm first, even though they look routine:** writing anything under the owner's app data folder, and
  any `firebase deploy`. *The first forks the store invisibly; the second changes what installed copies read.*
  Installing a build and ending the app are ordinary steps here and need no separate confirmation — but the
  lessons on what a forced quit costs still stand (`mem "force kill"`).
- **Other projects on this disk are not ours.** Nothing outside `D:\Projects\Unified Messenger` is written,
  committed or pushed; read one only if a question needs it. *A fork that can push to its origin will, one
  day, by accident.*
- **Oversight data never reaches a page, a log or a service.** The one exception is the four out-of-band
  marks named in the hard constraints above. *See the hard constraints; do not widen it.*
- **"Done" is said with the command and its output beside it, or it is said as UNKNOWN.** The gate command
  above is the proof; paste what it printed. *A confident report is not evidence, and a figure that could be
  wrong must say what is missing instead.*
- **Anything a person looks at is drawn before it is built.** Today's screen beside the proposal, same
  labels, both themes, phone and desktop widths — approved, then built as drawn. *Every build from a sentence
  was rebuilt; every build from a drawing went in once (the Front Desk design, `docs/design/v6-front-desk`).*

---

## The app in one page

Everything below has a longer form in [`v6/README.md`](v6/README.md).

| Folder | What lives there |
|---|---|
| `v6/app/` | The Electron main process: window, one signed-in session per account, timers, sign-in, workspace, assistant, updates. |
| `v6/core/` | Pure logic, no Electron: waiting and reply times, business hours, reports, digest, reviews, config, the assistant's facts, the cloud's shapes. Every file has tests beside it. |
| `v6/channels/` | One folder per channel (whatsapp, instagram, google): the scripts injected into the page, and the reader around them. |
| `v6/ui/` | React screens and `tokens.css`. The main process pushes a whole view model; screens compute no figures. |
| `v6/cloud/` | The Firestore rules and their emulator tests. |
| `v6/site/` | The product's public pages (home, privacy policy), for Firebase Hosting. |
| `v6/help/` | The in-app help pages and their pictures. |
| `docs/revamp/roadmap.md` | Status, what each step did, and what is left. Start here for "why is this like this". |

**Build, test and install** (from `v6/`):

```
npm run typecheck      # tsc --noEmit
npm test               # node --test: core and app logic, 391 tests
npm run smoke          # Playwright drives the real app (needs npx vite build first; the script does it)
npm run rules:test     # Firestore rules + workspace sync against the emulator (Java 21+)
npm run dist           # dist\UnifiedMessenger6Setup.exe
npm run install-local  # builds and installs on this PC (run from the owner's own terminal)
npm run help:shots     # retakes the help pictures after a screen changes
```

From an agent shell, install through `Win32_Process` (see above), then confirm from `app.log`, read the same
way, that the old copy logged `quitting` and `quit`, a new `startup` follows, and each WhatsApp account logs
`read` with its chat count. WhatsApp takes 60–120 seconds after launch to build its stores
(`reader-not-ready`, stage `no-store`) before the first read.

---

## Gotchas worth carrying (each one cost a real failure)

| Gotcha | Rule |
|---|---|
| A test file that needs a running program | `node --test` runs `*-test.ts` as well as `*.test.ts`. Name a script that needs Ollama or an emulator something else (`scripts/assistant-eval.ts`). |
| A "this is refused" test | It can pass because a *different* rule refused it. Write the refused case as the allowed write plus the one thing that must fail, and break the rule on purpose to see the test go red. |
| A Firestore rule for a query | It cannot test the document id; only the fields the query filters on. Test a stored field, and make sure only the right person can store that value. |
| Two spec files against one emulator | They clear each other's data. Run them with `--test-concurrency=1`. |
| Reading the clipboard after a Copy | Copying is asynchronous: `await expect.poll(...)`, and never assume the clipboard started empty. |
| A Playwright test whose data came from a v5 import | Those settings leave "closing keeps reading in the background" on, so `app.close()` hangs. End it with `app.evaluate(({ app }) => app.exit(0))`. |
| The installer seems to do nothing | A shutdown closes every account page in turn and can take 90 seconds; the installer waits two minutes. A `quitting` line *after* the installed files' timestamp means that race. |
| A build that customers install | `scripts/dist.mjs` flips `EnableCookieEncryption` and `OnlyLoadAppFromAsar`. Cookies written before the fuse still work; that was proved, not assumed. |
| Asking a 4B local model to write a figure | It will get it wrong. The model chooses among the app's own facts by id; the app shows those facts word for word. See `core/assistant-summary.ts`. |
| Truncating text a customer wrote | Cut with the helpers, never a raw `slice`: a cut through an emoji leaves a lone surrogate and `JSON.stringify` then throws. |
| Logging a scraped payload | Never. `app.log` carries counts and timings only, so it can be sent to support as it is. |
| A figure that could be wrong | Say what is missing instead. Empty is not zero: a failed read must never read as "caught up". |
| Google reviews | Reviews and Q&A only, forever. Stars are carried in the glyphs' colour, not the codepoints. The rating and lifetime total come from the Search merchant view, paired in one run of text. |
| Anything that must not reach the real Google, Firebase or Ollama | Every test launch points those addresses at fixtures, a closed port, or a fake in the test. Keep it that way. |

---

## Commit convention

```
v6: short description (step N.N — what slice)

Body: what changed and why, and what is deferred and why.
```

Use Bash `git commit -m "..."` (not PowerShell here-strings). Do **not** add `Co-Authored-By` or other
tool-attribution trailers to commits in this repository.

---

## Where things stand

[`docs/revamp/roadmap.md`](docs/revamp/roadmap.md) is the live status: Phases 1–6 are done, Phase 7 is done
apart from this retirement, and what waits on the owner is listed in its §5. `CHANGELOG.md` carries the
release notes a customer reads.
