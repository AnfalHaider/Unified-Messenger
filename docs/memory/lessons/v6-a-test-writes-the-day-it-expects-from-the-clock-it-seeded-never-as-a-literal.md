---
id: v6-a-test-writes-the-day-it-expects-from-the-clock-it-seeded-never-as-a-literal
date: 2026-12-21
agent: claude
title: A smoke test that expected "Sat." as yesterday's weekday passed on Sundays and failed on the Monday it was run
triggers: [smoke test, weekday, Sat, yesterday, today, real clock, hard-coded date, literal, fails on Monday, Recorded 1 of 7 days, seeded now, flake, day of the week]
files: [v6/tests/smoke.spec.ts]
cost: One red test in QA's rerun on ab00772 (37 passed, 1 skipped, 1 failed) on the night of 2026-12-21, a Monday. It was QA's own Reports test, not the product, and it would have been read as a product regression, or as one more unexplained smoke failure on a suite that already has `smoke.spec.ts:142` unexplained, if the cause had not been looked at. QA fixed it in its worktree.
evidence: v6/tests/smoke.spec.ts line 300 on `um-phase1-honesty` and `um-qa-accept2` read `getByText('Recorded 1 of 7 days on this PC: Sat.')`, under the comment "Yesterday was recorded in full". The seed writes yesterday relative to the real clock (`now`), so the page names whatever weekday yesterday really was; the literal named one. 2026-12-21 is a Monday, so yesterday was Sunday. Chief of Staff's relay of QA's rerun, board row R20 (14b964e). A search of `dev`'s smoke.spec.ts for other weekday literals found none; the branches' only one is this line.
status: live
---

The test seeded its data relative to the real clock, and the app wrote the weekday of that data into the page, so the
two moved together every day. The expected text did not: it was typed once, on a day when yesterday was a Saturday.
The test was right on every Sunday and wrong on the other six days. It stayed green through the days it was
written and first run, then failed with nothing in the product changed.

- **A day, a weekday, "today" or "yesterday" in an expected string comes from the same clock the test seeded**, computed
  with the same formatting the screen uses (`toLocaleDateString('en-GB', { weekday: 'short' })` for "Sat"), never
  written as a literal. If the test has no clock of its own, the literal is a promise about the day it runs.
- **A fixed date is fine only when the test fixes the clock** (a seeded `now` the app is told to use, or a fixture whose dates
  are absolute and are meant to read as old). Then say so beside the literal. "Tue 6:10 pm" in a drawing, a help picture
  or a unit test with its own `now` is that case; a smoke test that launches the app on the real clock is not.
- **Read a failure that arrives with no product change on the day it arrives.** A test that fails only on some days
  of the week, or near midnight, has a literal or a real-clock edge in it; check the weekday of the failing run first.
  Do not count it as a smoke flake or as a regression until that is ruled out.
- **Look for the sibling before closing it:** search the spec for other weekday names, month names and dates typed as
  strings. On `dev` there is none today.

Related, same root: a figure or a date shown in a help picture has to come from data that survives the shoot
([[v6-a-figure-in-a-help-picture-must-come-from-data-that-survives-the-shoot]]); and a smoke suite whose failing sets
differ run to run needs each red read for its own cause before it is called a flake
([[v6-the-quit-helper-has-57-call-sites-across-37-tests]]).
