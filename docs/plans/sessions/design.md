# UM · Design — session log

Newest entry on top. Each entry: what, shas, what is needed from the owner, any owner's-PC line written out in
full. Committed on `dev` after every entry; chat is a copy. The last entry before a hand-over is the hand-over
(state, hashes, open items, what a successor would get wrong untold). This file has one writer: this session.

## 2026-12-08 — R1 sign-off at 1578cd8 (signed; 1100 and dark UNKNOWN)

- Read only committed files (`git show 1578cd8:<path>`), not the held worktree: the words in `core/read-cap.ts`,
  `core/events.ts`, `app/view-model.ts`, the five help pages and the six help pictures, against the drawing's
  word table (README at 7a3cd37). No drift rejected.
- Signed for 1440 light: Accounts cell, account figures and health line, Settings sentence, Needs you under
  "Read limit", the reading record "16 good reads" then "32 good reads, all stopped at the limit", and the scope
  rule (headline follows the title-bar filter, Needs you does not; pinned by a test).
- Ruling: `line.jpg` joins the set (six pictures), because `help/line.md` now describes the headline sentence and
  the committed old picture does not show it. Builder commits the retaken one.
- Re-wording sent to Builder: the fallback tile's unit becomes "in the last read; the saved list holds more".
- UNKNOWN: the built screens at 1100x700 and in dark. Asked QA for the account-detail, Needs you and Settings
  screens at 1100, light and dark, from the same help-shots seed; I rule on those six files. I did not start the
  app or a preview while QA held the machine.
- Noted, no action: the Settings stepper reads "1000 chats" as the app always has; my drawing drew "1,000 chats"
  for today as well. The drawing was wrong about today; the build is right.
- Needed from the owner: nothing. The R1 row stays open until the 1100 and dark files are ruled on.

## 2026-11-29 — Woken for the R1 sign-off; help wording in the repo; fallback words checked

- Start ritual under the playbook (the 9 Nov re-brief was cut by the usage limit): `AGENTS.md` roster on dev,
  the board (my rows R5, R7, R10, and R1's sign-off; Q1 approved by the owner 2026-11-29, "Yes, build it"),
  this log. No lesson is named on my rows.
- e08ee87: the help wording moved from the shared notes folder to `docs/design/v6-read-cap-help/help-wording.md`
  on dev (the drawing is on `um-builder-read-cap` until merged; the file moves beside it afterwards). One change
  from the draft: `help/lost-login.md` quotes "16 good reads" and "32 good reads, all stopped at the limit", to
  match QA's help-pictures seed (814455e; the record keeps the newest 60 events, so 104 and 214 cannot be shot).
- Builder's five help pages on the branch (99cd66b) match my draft word for word; only that line changes.
- The fallback ("at least") sentences the Builder derived in `core/read-cap.ts` (headline, Accounts cell, Needs
  you detail, health line, the tile's "at least, in the last read"): mine in substance. One word changes, in the
  health line: "The older chats are not counted" becomes "The older conversations are not counted", so all four
  name what is left out the same way. Sent to Builder; I do not write under `v6/`.
- One undrawn case found in `core/events.ts`: a single capped read is titled "Good read", with the cap only in
  its detail. Word given to Builder: "Good read, stopped at the limit". Same row, no new board.
- Not done yet: the R1 sign-off itself (built screens against the drawing at 1440 and 1100, light and dark, and
  the five retaken pictures). Waiting for Chief of Staff to say the build and the pictures are ready.
- Needed from the owner: nothing.

## 2026-11-08 — Read-cap walk signed; help wording drafted; salon sweep done

- Walk of all 48 boards: approvable with four wording fixes and the Settings edge-case words (applied by
  Builder, 0b6fdab; signed). 1100 title-bar wrap is pre-existing in library and app (R5).
- Help wording note for five pages: side-session-notes/design-read-cap-help-wording-2026-11-07.md.
- df7a985 and b253350: 17 salon-flavoured sample strings reworded across the Front Desk render library.
