---
id: v6-a-state-the-drawing-separates-is-merged-by-the-code-until-a-seed-holds-both
date: 2026-12-21
agent: claude
title: The drawing kept "not recorded" and "recorded only in part" apart; the digest code took every day that was not "recorded" to mean "the app did not run", and it showed only when a seed had a partly recorded day
triggers: [D10, digest, not recorded, recorded only in part, partly, none, state merged, drawn states, view-model, digest-after-gap, last recorded days, seed with both states]
files: [v6/app/view-model.ts, docs/design/v6-phase1-honesty/help-wording.md]
cost: The digest-after-gap picture was held by Design: it said "Friday, Saturday, Sunday were not recorded: the app did not run" while Friday had been watched for 25 minutes. A claim that the app did not run, about a day it ran in part, is a figure that could be wrong stated as a fact. It was found by Design looking at the picture, once QA's seed gave the fortnight a partly recorded Friday.
evidence: Design's log, `docs/plans/sessions/design.md`, entry "Help pictures on ca4ae7b" (dd01183): "Cause: view-model.ts:1327 takes every day that is not 'recorded' (so 'partly' too) as 'not recorded: the app did not run'." Fixed in 995e066 (`namesOf`, `noneDays`, `partDays` in `digestFor`): "Thursday was not recorded: the app did not run. Wednesday was recorded only in part.", with the test `D10` in `v6/app/view-model-reads.test.ts`.
status: live
---

A drawing says what each state is called and when it shows. Code that serves two drawn states from one branch ("anything
that is not X") is correct until a seed has both, because until then the second state never reaches the branch.

- **When a drawing names two states, the first seed holds both.** A day that is recorded, one that is recorded in part
  and one that is not recorded at all, in the one fortnight; a test that feeds each to the screen.
- **Read "anything else" in the code as a promise about every state the drawing names.** A branch written as `!== 'recorded'`
  is a claim about `partly` and `none` together; check it against the drawing's list.
- **A claim of absence ("the app did not run", "nobody") is checked against the weakest state that reaches it.** A day
  watched for a few minutes is not a day nobody watched.
