---
id: v6-rulings-for-a-screen-every-picture-carries-go-to-the-builder-as-one-list-and-pictures-are-retaken-once-after-the-last
date: 2026-12-21
agent: claude
title: Phase 1's title bar was ruled on in a stream of rounds, each one undoing part of the one before, and every ruling re-shot the help pictures because each of the 26 carries the title bar
triggers: [rulings, queued rulings, stream, consolidated list, title bar, T1, T2, name threshold, 1400, 1520, help pictures, retake, rework, Phase 1, Design rounds]
files: [v6/ui/tokens.css, v6/ui/App.tsx, docs/plans/sessions/builder.md, docs/design/v6-phase1-honesty/signoff-1c8b3a2.md]
cost: By Builder's account in its log and message of 2026-12-21: (1) T1 (ab00772) made the date shrink and the product name give way below 1400; T2 (fdac6c5) replaced both, so the date is whole-or-hidden and the name returns from 1520 (Design's ruling 21 then confirmed that as built); T1's two rules were undone by the next ruling. (2) The help pictures were retaken at least four times at about 5.4 minutes a run with the machine in use: once before Chief of Staff told Builder not to retake yet (the message arrived after the run), then at ca4ae7b, 995e066 (D10) and 2385860 (dimming). Builder estimates one consolidated list would have saved about two of those runs; it did not time them separately. What S1 and D-S1 cost is not in the log and is not claimed here.
evidence: Commit messages and diffs of ab00772 (T1) and fdac6c5 (T2); Design's `signoff-1c8b3a2.md` (the width table, rulings 18 to 21) and `37c513c`; Builder's log, `docs/plans/sessions/builder.md`, entries "fourth fix round, T1" and "fifth fix round, T2"; the picture commits ca4ae7b, 995e066, 2385860 (each re-shot all the pictures that carry the title bar).
status: live
---

A screen that every help picture carries cannot be changed cheaply: each visible change is another set of 26 shots.
Rulings that arrive one at a time, each answering the render of the one before, are not wrong; they are expensive,
because the builder builds each one at once and the next ruling can undo it.

- **For a part of the screen that every picture shows, collect the rulings into one list before the builder starts on
  them**, with the widths and themes each ruling was checked at, and the ones that depend on another marked so (T1's
  name threshold and T2's date).
- **The builder holds the picture retake until the list is closed.** A retake is one run after the last ruling that
  changes a pixel the pictures carry, and Chief of Staff says when the list is closed.
- **A reviewer who finds a second problem in the same part says so in the same round if it can be seen from the same
  render**, as Design's widths table did for 1100 to 1520.

Related: [[v6-every-breakpoint-the-code-adds-is-a-width-to-render-on-both-sides]];
[[v6-a-help-sentence-never-quotes-a-time-or-a-state-that-a-clock-seeded-picture-can-change]].
