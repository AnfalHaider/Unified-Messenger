---
id: v6-a-figure-in-a-help-picture-must-come-from-data-that-survives-the-shoot
date: 2026-12-08
agent: claude
title: A figure drawn in a help picture must be one the seed can still hold after the shoot's own passes, and every picture is opened before it is committed
triggers: [help pictures, help:shots, help screenshots, seed, KEEP_EVENTS, 60 events, reading record, 104, 214, 16 and 32, shoot, race, Choose an account, drawing figures, acceptance checks, lost-login, account-detail]
files: [v6/tests/smoke.spec.ts, v6/scripts/help-shots.mjs, v6/core/events.ts, docs/plans/r1-acceptance.md, docs/design/v6-read-cap-help/help-wording.md]
cost: The read-cap drawing and its help wording quoted a reading record of "104 good reads" then "214 good reads, all stopped at the limit". The record keeps 60 events (KEEP_EVENTS), so no seed could ever shoot those figures; the help wording and the acceptance check (D5) had to be rewritten to 16 and 32 once QA's seed was built. A first set of pictures was discarded whole because one of them captured "Choose an account" instead of the account's figures. Both were found before anything shipped.
evidence: 2026-11-29 QA log - "Counts are 16/32, not the drawing's 104/214: KEEP_EVENTS is 60 and the shoot's own passes push more, so a bigger seed would be cut and the uncapped run lost" (commits f02db50, 814455e). Design log 2026-11-29 (e08ee87) moved the help wording into the repository with "16 good reads" and "32 good reads, all stopped at the limit". QA 2026-12-08 (d14828e) corrected docs/plans/r1-acceptance.md D5 to expect the seed's 16 and 32. Builder log 2026-11-29 (later) - the second shoot "captured 'Choose an account' for account-detail.jpg (the shoot raced the detail screen; it finished in 4.6 s against 10 s), so the whole set was discarded"; and commit 786780e - the Reader working line counted the seeded snapshot's chats, not the limit, which only the first pictures showed.
status: live
---

**What happened.** The help pictures are taken by a Playwright run on invented data (`v6-help-pictures-come-from-invented-data`).
For the read cap, the drawing was made from numbers that read well on a board, and those numbers were then
written into the help wording and into QA's acceptance checks before anyone asked whether the shoot could
produce them. It could not. The reading record keeps the newest 60 events per account, and the shoot's own reads
add more before it photographs, so a seed of 104 plus 214 events is cut to 60 and the earlier run is the part that
disappears. QA seeded 16 and 32, which fit; the wording and the checks followed.

**Two further ways a picture goes wrong, both seen in the same slice.**

- **A figure the screen does not take from the seed.** The "Reader working" line printed the seeded snapshot's
  chat count (998), not the limit it was meant to show; only looking at the first pictures revealed it (`786780e`).
  A picture is evidence of the screen, so a number in it is checked against where the screen gets that number.
- **A shoot that races.** One retake photographed the account detail before the screen had drawn ("Choose an
  account"), finishing in 4.6 seconds against a 10-second allowance. Nothing failed; the file was simply wrong.

**The rule.**

1. Before a drawing or a help page quotes a figure that a picture will show, ask where the seed gets it and
   whether the shoot's own passes, the keep-limits (`KEEP_EVENTS` is 60) and the screen's own rounding leave it
   standing. Put the surviving figure in the drawing, not the one that reads well.
2. Acceptance checks that cite a figure cite the seed's, with the seed's commit beside them.
3. Open every picture before committing the set, and discard the whole set if one is wrong; a set that "ran
   without errors" is not a set that shows what it should.
4. The shoot is Builder's (`npm run help:shots`), the seed is QA's, the words are Design's: a change to the seed
   goes through QA, and Design hears of it before signing the picture that quotes it.
