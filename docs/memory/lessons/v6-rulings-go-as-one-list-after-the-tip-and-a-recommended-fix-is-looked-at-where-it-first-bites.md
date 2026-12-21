---
id: v6-rulings-go-as-one-list-after-the-tip-and-a-recommended-fix-is-looked-at-where-it-first-bites
date: 2026-12-21
agent: claude
title: Phase 1 rulings sent while Builder built reached it after the tip and cost a commit and a Design rerun; a consolidated list went in once; and the title bar's T2 came from a recommended fix nobody looked at where it first bites
supersedes: [v6-rulings-for-a-screen-every-picture-carries-go-to-the-builder-as-one-list-and-pictures-are-retaken-once-after-the-last]
triggers: [rulings, queued rulings, stream, consolidated list, one list, title bar, T1, T2, ellipsis, name threshold, 1400, 1520, help pictures, retake, rework, Phase 1, Design rounds, recommended fix, first width]
files: [v6/ui/tokens.css, v6/ui/App.tsx, docs/plans/sessions/builder.md, docs/plans/sessions/chief-of-staff.md, docs/design/v6-phase1-honesty/signoff-1c8b3a2.md]
cost: (1) Design's e12da97 rulings ("Not read yet", pictures through the real path) were sent while Builder built afefe9f; they reached it after the tip and cost one more commit (e2ba0ed) and one more Design rerun (cf130ac, signoff-e2ba0ed.md) before the same tip could be read (Chief of Staff's log, 2026-12-20 evening). (2) The second time, Design's c3d706a (six items plus rulings 12 to 15) was held and sent as one consolidated list, and that list went in once (2549fd0 to 1c8b3a2). (3) The title bar then took two more rounds: T1 (ab00772) let the date shrink and made the product name give way below 1400, and T2 (fdac6c5) replaced both with whole-or-hidden and a name from 1520; T1's two rules were undone by the next ruling. (4) By Builder's account the help pictures were retaken at least four times at about 5.4 minutes a run with the machine in use (before Chief of Staff said to wait, then ca4ae7b, 995e066, 2385860); Builder's estimate of about two runs saved by one list is untimed. What S1 and D-S1 cost is not in the files and is not claimed.
evidence: Chief of Staff's log, `docs/plans/sessions/chief-of-staff.md`, entries "2026-12-20 (evening) - R20 screens ready at afefe9f; rulings routed" and "2026-12-21 - Phase 3a+3b built"; commits e12da97, afefe9f, e2ba0ed, cf130ac, c3d706a, 2549fd0, 1c8b3a2, ab00772, fdac6c5; Design's `signoff-1c8b3a2.md` (T1's fix: "(b) the span may shrink: the date part truncates first with an ellipsis ... (b) is right"; T2: "When the date part does not fit it ellipsises mid-figure: 'Oldest Tue 6:1...' at 1280"); Builder's log entries "fourth fix round, T1" and "fifth fix round, T2". Design's own account (2026-12-21): T2 could not have been seen from the T1 render, and T1's fix was Design's recommendation.
status: live
---

A part of the screen that every help picture carries (the title bar) is expensive to change twice. Two different things
made it change more than once, and they need different remedies.

- **Rulings that arrive while the builder is building reach it after the tip.** Send a ruling to the builder when the
  builder is between tips, or hold it. The first time, e12da97 crossed afefe9f. The second time the rulings were held and
  went as one list, and that list was built once.
- **One list means the items that depend on each other are marked so**, with the widths and themes each was checked at
  (T1's name threshold and T2's date were one problem seen in two renders).
- **The builder holds the picture retake until the list is closed**, and Chief of Staff says when that is. A retake is
  one run after the last ruling that changes a pixel the pictures carry.
- **A fix the reviewer recommends is looked at where it first bites, before the builder builds it.** T1's fix was Design's
  own: let the date ellipsise. T2 (a time cut through, "6:1...") appeared only once that fix existed, so no earlier render
  could have shown it. When a reviewer recommends a fix for a part that shrinks, the reviewer says what it looks like at
  the first width where it takes effect (here, where the date first gets cut), and the one-line answer goes in the ruling.
- **"Whole or absent" is the test for any figure in a bar that shrinks.** An ellipsis through a time is a wrong time.

Related: [[v6-every-breakpoint-the-code-adds-is-a-width-to-render-on-both-sides]];
[[v6-a-help-sentence-never-quotes-a-time-or-a-state-that-a-clock-seeded-picture-can-change]].
