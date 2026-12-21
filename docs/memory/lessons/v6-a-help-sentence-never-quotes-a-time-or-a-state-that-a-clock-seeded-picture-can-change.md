---
id: v6-a-help-sentence-never-quotes-a-time-or-a-state-that-a-clock-seeded-picture-can-change
date: 2026-12-21
agent: claude
title: Three help sentences quoted "Fri 6:34 am" and "DHA-2 Not read yet, 3 min"; the next retake of the pictures said 6:55 and "Page did not load", so the sentences were wrong
triggers: [help sentence, help picture, clock time, Fri 6:34 am, retake, seed, clock-seeded, Not read yet, Page did not load, help-wording, line.md, accounts.md, digest.md]
files: [v6/help/line.md, v6/help/accounts.md, v6/help/digest.md, docs/design/v6-phase1-honesty/help-wording.md]
cost: Three of the four new Phase 1 help sentences were wrong the moment the pictures were retaken (a time that moved and a state word that changed); Design wrote the correction (37c513c) and Builder pasted it (cd1db1c, the merge tip), one more round before the merge.
evidence: `docs/design/v6-phase1-honesty/help-wording.md`, last section, "Correction on b746ba3 (Design's own error, 2026-12-21)": "The pictures are seeded off the clock, so each retake moves the 'Fri 6:34 am' to a new time, and the retaken accounts-states shows DHA-2 as Page did not load, 3 min (my sentence said Not read yet, 3 min). A help sentence must not quote a time that the next retake changes." The corrected sentences are in `v6/help/line.md`, `accounts.md` and `digest.md` on `dev` (5976d65).
status: live
---

A picture seeded from the clock shows a different time every time it is shot, and a seed built to a mechanism shows the
state that mechanism makes. A sentence written beside a picture that quotes either goes stale with the next retake.

- **Say "the time of the earlier read", not the time.** Name figures that the seed holds fixed ("12 waiting now, 1 of 2
  read"), not figures it takes from the clock.
- **Write the state word from the picture, not from the drawing.** The drawing said what a state should be called; the
  retaken picture is what the app says. Open the picture and copy the word.
- **Write the sentence after the picture is final, or leave it free of what a retake changes.** Where a sentence must
  quote the picture, put the retake and the sentence in one commit.

Related: [[v6-a-figure-in-a-help-picture-must-come-from-data-that-survives-the-shoot]];
[[v6-a-help-picture-seed-makes-its-state-by-the-mechanism-that-really-makes-it]].
