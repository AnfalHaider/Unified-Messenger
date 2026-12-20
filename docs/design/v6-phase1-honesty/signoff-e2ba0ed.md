# Design sign-off, Phase 1 build, tip e2ba0ed (2026-12-20): PARTIAL, not signed

Method: the tip's own `buildUiState` fed an invented scene (the drawing's Friday 12:32 pm, last read Tue 6:10 pm, started two
minutes ago), rendered by the tip's own UI through a Vite dev server run from a copy of the tip in Design's scratchpad
(nothing in the repository or in Builder's worktree was touched). Seen: the line, Accounts, Needs you and an account page in
the gap, first-figures and all-read scenes, 1440 and 1100, light and dark (not every frame at every size and theme; the ones
below are the ones opened). **Not yet looked at, so not signed: Reports and Reply times, the digest, chart labels (R10), the
verdict-age group (board 6), the coverage panel, the support report, "All caught up" in its three states, and the 1100
title-bar R5 row beyond what is listed.** The branch has since moved to 405d9da; this note is about e2ba0ed.

Matches the drawing: the account strip and its three account states, "Not ready, 3 min" and its detail, "Not read yet, 3 min"
(ruling 3, word for word), "Page did not load, 3 min" with the ladder, "Reading now", "Sign in needed", the as-of rows under their
own heading and dimmed, "At least 2 customers are waiting" with "so far" tiles, first figures with every count carrying "+",
the dashed outline for as-of customers, no lateness colour on any as-of figure, Needs you listing only the sign-in (a
three-minute load is not yet a failure). Both themes legible; no clipping except as listed.

## Fix before sign-off (words and one clip, none changes the design)

| # | Where | Built | Required |
|---|---|---|---|
| S1 | Title bar, 1440 and 1100, a mix of both clauses | "Oldest read Tue 6:10 pm · 3 reading now, 1 not…" (ellipsis; the owner-needs count is the part that is cut) | Nothing truncated at 1440 or 1100 with three location pills and both clauses. A form that fits: "Oldest Tue 6:10 pm · 3 reading · 1 not reading" (the long form stays where it fits). Builder may choose another that fits. |
| S2 | Line headline, a floor note naming two channels | "WhatsApp and Instagram has not been read yet on this run." | "…have not been read yet…" (agree with the subject: one channel "has", two "have") |
| S3 | Accounts subline, count of one | "1 need signing in" | "1 needs signing in" (drawn so; "2 need" stays) |
| S4 | Account page subtitle and the Waiting now tile | "…not ready, 3 min. as of tue 6:10 pm" and "as of tue 6:10 pm" | "Tue" capitalised; subtitle reads "· as of Tue 6:10 pm", no full stop mid-line |
| S5 | Answered on time / First reply tiles, nothing measured | "— yet" / "No replies measured yet" | The drawn "None yet" / "No reply measured today" (these two figures are today's; "yet" after a bare dash does not read) |

## Help text against the screens (afefe9f)

- H1: `help/account-detail.md` says the first line can read **Not ready yet, 3 min**; the screen says **Not ready, 3 min**. The error
  is Design's (it was in help-wording.md); the screen is right. Help says "Not ready, 3 min". help-wording.md corrected.
- H2: the same page says **Chats read** shows "—" with "Not read since Tue 6:10 pm"; the screen shows the last read's figure
  ("5 in the last read", "As of Tue 6:10 pm"). The screen stands (it is honest: the figure carries its date); the help says
  so: "Before the account has been read since the app started, Waiting now and Chats read show the last read's figures with
  'As of Tue 6:10 pm'."
- Everything else in the help diff reads true against the screens I opened (Not ready, Not read yet, Page did not load ladder,
  Reader stopped, Sign in needed, the title-bar sentence, As-of groups). The Reports, digest and reader-history help sentences
  wait for those screens.
- No "stale", "cap" or "instance" and no lateness colour on an unknown thing in the screens I opened.

## Builder's question

"Not reading" for reading-now accounts too? **No.** "Reading now" stays for accounts awaiting a first read; "not reading" is for
accounts that need the owner (signed out, failed, behind). The mix form is new (the drawing shows one clause at a time), so
S1 is the only consequence.

Pictures (help) are not signed; they come after QA's seed is fixed.
