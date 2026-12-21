# Phase 3, the sync line (QA's R4-C3)

Drawn by UM · Design, 2026-12-20, from Chief of Staff's request. Docs only. **Not yet approved by the owner.** Nothing
under `v6/` is touched. Invented data throughout (workspace "Riverside Trading", three locations, no real names).

Open `index.html` (serve `docs/design` statically; it loads the Front Desk library and the Phase 1 shell). Pictures are
in `shots/`: 12 frames, light and dark, 1440 × 900 and 1100 × 700 (24 files).

## What is drawn

| Board | Frames |
|---|---|
| **1. Settings › Workspace** | today · proposed (healthy) · proposed, the service refuses · proposed, this PC cannot reach the workspace |
| **2. Needs you after fifteen minutes** | today (nothing needs you) · proposed (the refusal, count 1) |

Scene: Friday 18 Dec, 2:12 pm. The marks sync last succeeded at **2:01 pm**, has been refused since **2:02 pm**, and the
next try is **2:14 pm**. Three marks made since then are waiting to be sent.

## Where it sits, and why

- **Settings › Workspace, in the "Your workspace" panel, as its own row above the existing setup row.** This is where
  the app already says "Setup in step with the workspace, last checked …", and where an admin goes to ask whether their
  PC is connected. Today that is the *only* sync line, and it reports the six-hourly setup check, so during a marks
  outage it still reads "in step". The new row is the answer to the question the owner is really asking.
- **Needs you, after fifteen minutes of continuous failure, under its own "Workspace" heading**, same words, button
  **Open Settings**, title-bar count 1. Clears on the first successful sync. Fifteen minutes is Design's proposal
  (a refusal is usually a blip and nothing is lost, so the first minutes stay quiet); the owner or QA may move it.
- **Not on the Accounts screen.** I looked for the "workspace line" you named: Accounts has none, and its freshness
  chip and health strip are about the *readers* (is each account being read). Putting a sync fault there would mix
  two different things and spend colour on something that does not make a customer late. **Not in the title bar**
  for the same reason. If the owner wants it on Accounts too, that is one more row of the same words; ask and I draw it.
- **Only when this PC is in a workspace** (phase "member"). With no workspace there is nothing to sync and the row is
  absent, never "up to date".

## The words (exact, for Builder, QA and the help page)

| State | Title (bold) | Detail line |
|---|---|---|
| Healthy | **Last sync succeeded at 2:11 pm** | "Handled, snoozed and not-a-customer marks reach the other PCs in your workspace at each sync." |
| Refused (the 429 path) | **Sync refused since 2:02 pm · trying again at 2:14 pm** | "The workspace's service told this PC to slow down. Last sync succeeded at 2:01 pm. Marks you make now stay on this PC (3 waiting to be sent) and go when it works." |
| Cannot reach | **Can't reach the workspace since 2:02 pm · trying again at 2:14 pm** | "This PC could not reach the workspace. Is it online? Last sync succeeded at 2:01 pm. Marks you make now stay on this PC (3 waiting to be sent) and go when it works." |
| Never succeeded since the app started *(words only, not drawn)* | **No sync yet since the app started** · ring | "Trying now." (then one of the two failure forms after the first failed try) |
| Setup row (kept, reworded only for the time) | **Setup is in step with the workspace** | "Last checked today, 8:04 am, and again every 6 hours." |
| Needs you, after 15 min | **Sync refused since 2:02 pm** (or **Can't reach the workspace since 2:02 pm**) | the same detail as above |

Rules the words follow:

1. **The time is the last *successful* sync, never the last attempt.** It is the whole point of the line (SY4). A
   failing sync still says when it last worked; it never says "up to date" or "just now".
2. **A refusal and a network fault have different words** (R4-C4). A quota refusal never says "check your internet";
   a network fault never says "slow down".
3. **"Trying again at 2:14 pm" is the app's real next attempt** (the back-off schedule), not a guess. If the schedule
   has no fixed time (for example it retries when a mark is made), the line reads "trying again soon" instead of a time.
4. **Counts, never contents.** "3 waiting to be sent" is a number of marks. No key, number, name or customer appears
   on this screen or in this line, nor goes to `app.log` for it (R4-C6).
5. **Colour:** the dot is the readers' healthy green when it works and the existing amber ("due" tone) when it fails.
   Never red: a late sync is not a late customer. The words carry the state too (the dot is never the only signal), so
   it reads in both themes and for anyone who cannot tell the colours apart. The healthy line is `role="status"`; the
   failing lines are `role="alert"` (R4-C8 seeds both).
6. **Nothing implies the marks reached anyone** while it is failing (Q13): the detail says they stay on this PC.
7. **No new colour, no new control.** "Sync now" is the existing button; the drawing assumes it also retries the marks
   sync. If it does not (it only checks the setup today), Builder says so in one line and the button's label stays honest.

## Questions the drawing leaves for Builder (answers change words, not layout)

- **Does the app know the three numbers?** the time of the last success (per PC, kept across a restart or reset to
  "No sync yet since the app started"), the next attempt time, and the count of marks waiting. The drawing needs all three.
- **Quit and restart in an outage:** the line should show the last success from before the restart if it is kept, else
  the "No sync yet since the app started" form. It must never show the app's start time as a sync.
- **A suspended workspace** keeps today's words ("The workspace is suspended, so its setup is not read…") and shows no
  sync row.
- **A person who is signed out of Google** sees today's "Looking for your workspace…" and no sync row.

## For QA (R4-C3, C4, C8)

C3: the Healthy, Refused and Cannot-reach frames are the three states to seed; the shown time must be the last
successful sync, and recovery must replace the failing form with the healthy one at the new time. C4: the two failure
frames carry the two causes' words. C8: seed a failing and a recovered line for the accessibility test, light and dark.
The Needs you frame is a fourth state (a fault older than fifteen minutes) to seed.

## Files

`index.html`, `sync.css` (three small rules), `boards-sync.js` (the two boards, built on the Phase 1 shell in
`../v6-phase1-honesty/boards-core.js`), `shots/`.

## Ruling P3-7 — the Workspace panel when the membership check is REFUSED (2026-12-21, Chief of Staff's request, QA-R4-4)

Today the panel says "The workspace could not be reached. The setup on this PC is used until it can." for a quota refusal (HTTP 429 /
RESOURCE_EXHAUSTED) as for a dead connection (`workspace.ts:258`, `:265`). Same distinction as the sync line (rule 2): a refusal never reads as a
connection fault, and a connection fault never says "slow down". Independent of Q24.

| Case | Words (exact) |
|---|---|
| Refused, a workspace is kept here (the member panel's line, replaces `:265`) | **The workspace's service told this PC to slow down, so it could not check your membership just now. The setup on this PC is used, and the app asks again at its next check.** |
| Refused, no workspace kept (the panel's error, replaces `:258`) | **The workspace's service told this PC to slow down. Try again in a few minutes.** |
| Cannot reach, kept (unchanged) | The workspace could not be reached. The setup on this PC is used until it can. |
| Cannot reach, not kept (unchanged) | The workspace could not be reached. Check the connection and try again. |

Notes for Builder:
- Only a 429 / RESOURCE_EXHAUSTED takes the refused words. Any other failure keeps today's words; a 403 or a "not a member" answer is a different
  state (membership), not this one.
- "Asks again at its next check" is true only of the 6-hourly check and the app's own retry; if the build adds a fixed retry time, say "asks again at 2:14 pm"
  as the sync line does, never a guess.
- **A refused check is not contact.** It must not advance `lastContactAt`, or a removed person could stay on the setup by being refused. The
  week-without-contact rule (`RECONNECT_AFTER_MS`) is unchanged, and its reconnect message wins over these words once the week has passed.
- Tone: amber text weight as the other panel notices, no colour beyond; no number, name or key appears. Both themes, no layout change (one line, wraps).
- Help text (`help/` workspace page) gets the same distinction in one sentence when this is built.
