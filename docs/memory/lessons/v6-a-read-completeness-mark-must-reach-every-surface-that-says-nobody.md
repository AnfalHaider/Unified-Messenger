---
id: v6-a-read-completeness-mark-must-reach-every-surface-that-says-nobody
date: 2026-12-08
agent: claude
title: A mark that says "this read may be incomplete" must reach every sentence built from the same data that says nobody, none, zero or all clear, or it reads as a reassurance beside them
triggers: [read cap, capped read, incomplete read, completeness, nobody is waiting, nobody is past the target, caught up, all clear, zero, assistant facts, assistant-summary, buildFacts, view model, support report, digest, alerts, build list, grep before building, R1, 5.10]
files: [v6/core/assistant-summary.ts, v6/app/view-model.ts, docs/plans/sessions/builder.md]
cost: The first build of the WhatsApp read cap (R1) put the "read stopped at its limit" mark on the screens, the log and the support report. The assistant, which builds its facts from the same view model, kept saying "<location>: nobody is waiting" and "Nobody is past the target" about an inbox read only to 1,000 of 1,412 chats. It was found by the Librarian's lessons check after QA's two runs were already green, and cost a second commit, an extra Design and QA cycle and more tests.
evidence: Builder's message to the Librarian, 2026-12-08, and its log (docs/plans/sessions/builder.md). The miss is the screens commit 99cd66b; the first fix is d6767c8 (one fact per capped account under its location); the complete one is 06c46ae (none of the "nobody"/zero facts made while any account is capped, with a control test). The Librarian found the gap at 1578cd8 by reading v6/core/assistant-summary.ts, which names signed-out accounts but not capped ones, while saying "nobody is waiting" for a location. The same rule was already in gotcha-failed-read-zero-reads-as-caught-up (an AI prompt must name the unmeasured accounts) and had been sent to Builder before the build.
status: live
---

**What happened.** A mark was designed and drawn for the places a person looks at: the line, Needs you, the Accounts
grid, the account's figures, the reading record, Settings. It was built on all of them, tested, drawn in the help
pictures and signed. The assistant was not on the drawing's list because it is a different kind of surface: not a
screen but a set of sentences chosen among and shown word for word. It is built from the same view model, so it
knew nothing about the cap and went on stating, in the app's own voice, that nobody was waiting at a location whose
oldest conversations had not been read.

**Why the checks missed it.** The tests and the pictures prove that the mark appears where it was put. Nothing
proves that it appears where it was not put. A list of surfaces made from the drawing is a list of surfaces someone
already thought of; the surfaces that make a negative claim are found by searching for the claim.

**The rule.** Before building any mark that says "this figure may be incomplete" (a capped read, a failed read, a
signed-out account, an account not seen on this PC, a day not recorded), search the code for every place that says
the opposite and put each in the build list:

- the words **nobody**, **none**, **zero**, **caught up**, **all clear**, **everyone**, **every account is signed in**,
  and their counts-as-zero forms (a `0` that stands for "nothing waiting");
- in the view model, alerts, the digest, reports, the support report, the assistant's facts and the help text;
- and decide for each whether it is withheld, qualified, or left alone with a reason.

When a negative claim is made about a population that was not fully seen, withhold it while the mark applies, and
keep the positive claims that were observed (a count of what was read is still true). R1's final form withholds the
"nobody" and zero facts while any account is capped and says the account's fact beside the location's; Builder
records that this is global, not per location, and that a per-location rule would be a new decision.

**Secondary, not a separate lesson.** Opening every help picture before committing the set found two real defects the
tests had not (the Settings sentence's account name drawn as a block line, and the Reader working line counting the
seeded snapshot's length instead of the limit), and one shoot raced and photographed "Choose an account". That is
`v6-a-figure-in-a-help-picture-must-come-from-data-that-survives-the-shoot`.
