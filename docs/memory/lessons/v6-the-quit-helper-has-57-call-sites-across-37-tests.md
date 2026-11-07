---
id: v6-the-quit-helper-has-57-call-sites-across-37-tests
date: 2026-11-07
agent: claude
title: The quit helper is called from 57 places in 37 tests, not by 57 tests; the fix and the surviving relaunch race are as before, and two green smoke runs still clear a change
triggers: [smoke, npm run smoke, playwright, flaky, flake, gate red, waitForEvent close, quit, timeout 0, shutdown, test timeout, 180_000, relaunch, single instance lock, requestSingleInstanceLock, 57 tests, call sites, how many tests call quit]
files: [v6/tests/smoke.spec.ts, v6/playwright.config.ts]
cost: Two lessons and a log entry told every later reader that 57 tests end in quit(), which makes the suite look half as large again as it is and turns the "about four failures a run" arithmetic into a claim about tests. The count is call sites. Found by the Review session re-checking the roadmap's numbers, not by anyone who relied on it.
evidence: 2026-11-07. `grep -c "await quit(" v6/tests/smoke.spec.ts` prints 57 (the Librarian re-ran it at dev 411c67d); `npx playwright test --list` at 50f8605 prints "Total: 37 tests in 1 file" (the Review session's output, listing only). Timing evidence unchanged from the lesson this supersedes, same tree: before the fix 7.9m with 1 failed and 8.3m with 4 failed (two of them "waitForEvent: Timeout 30000ms exceeded while waiting for event close" at tests/smoke.spec.ts:43); after it 4.6m with 1 failed and 4.1m with 0 failed (exit 0), no close timeout in either run. Those timings were taken on a shared machine that was not held, so they show the direction of the change, not a figure for the app.
supersedes: [v6-the-quit-wait-is-fixed-and-one-relaunch-race-is-left]
status: live
---

This lesson restates the one it supersedes with a single correction, because a superseded lesson is skipped when
lessons are searched and the rest of it must not vanish with the wrong number.

**The correction.** `quit()` is not "the one helper all 57 ending tests call". It is called at 57 places
(`await quit(` appears 57 times in `tests/smoke.spec.ts`) spread over 37 tests (`npx playwright test --list`:
"Total: 37 tests in 1 file"), so some tests quit more than once: a test that restarts the app to prove a thing
survives a restart quits, relaunches and quits again. Say "57 call sites" or "37 tests"; never "57 tests". The
"about 7% of quits over 30 seconds" arithmetic in the log was withdrawn there as a loaded-machine figure, and its
57 is the call-site count, so it is unaffected by this.

**The fix, in two parts, because one alone does nothing.** Before it, `quit()` did `app.waitForEvent('close')`
with no options, and `waitForEvent` keeps Playwright's own 30-second default rather than inheriting the test
timeout, so a slow but healthy shutdown failed a test that still had a minute in hand. `timeout: 0` on the close
wait hands the limit to the per-test timeout; and the per-test timeout in `playwright.config.ts` went 90s to
180s, because a quit alone can take up to 90 seconds and a test does its work and then quits. Leaving the test
timeout at 90 would only have moved the same failure from a confusing `waitForEvent` timeout to an equally
confusing test timeout.

**What it bought.** No close timeout in two runs, and the suite went from 7.9 to 8.3 minutes down to 4.1 to 4.6.
The missing four minutes were the failures themselves, each paying 30 seconds, so a sudden halving of the runtime
is evidence the fix landed. A slow quit is the operating system not releasing the process, not the app: the app's
own shutdown finishes in under 50 ms, and a shared machine contaminates the measurement (lesson
`v6-a-slow-quit-is-the-process-not-the-app-and-a-shared-machine-contaminates-the-measurement`).

**What survives, as of 2026-11-07.** `tests/smoke.spec.ts:142` ("a chat near its target alerts exactly once,
across passes and a restart") fails about one run in two inside the suite and passed 30 of 30 on its own. It
always fails in its second phase: after the in-test quit and relaunch the window renders and asserts fine, then
`page.waitForTimeout(6_000)` dies with "Target page, context or browser has been closed". Not yet checked:
`app/main.ts:56` exits any copy that cannot take the single-instance lock, so a relaunch overlapping a
predecessor that has not died would exit at once, although that alone does not explain a window that rendered
first. Do not file it under the quit timeout; it is a different fault with a different shape. QA holds it.

Until it is found, **two green runs, not one, clear a change here**: the failing sets across runs are disjoint,
so one run names tests that are fine and clears tests that are not, and CI gets one run.
