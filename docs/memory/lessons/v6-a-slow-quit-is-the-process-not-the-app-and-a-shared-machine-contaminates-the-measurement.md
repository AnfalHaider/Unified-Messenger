---
id: v6-a-slow-quit-is-the-process-not-the-app-and-a-shared-machine-contaminates-the-measurement
date: 2026-11-07
agent: claude
title: The app's shutdown finishes in under 50ms even when the quit takes 137 seconds; the wait is the OS process, and the slow cases tracked other sessions working on the same PC
triggers: [slow quit, quit takes minutes, waitForEvent close, process will not exit, husk, shutdown, smoke timing, flaky timing, machine load, shared machine, several sessions, measurement contaminated, app.quit, will-quit]
files: [v6/app/main.ts, v6/tests/smoke.spec.ts, v6/playwright.config.ts]
cost: Nearly handed another session an app bug that does not exist, and published a "7% of quits exceed 30s" figure that was a property of this loaded PC, not of the app.
evidence: 2026-11-07, 16 rounds, one account on about:blank, app.log timestamps. Every round: quitting->pages-closed 4-12ms, pages-closed->will-quit 6-27ms, will-quit->quit 0-1ms (code 0). Time from the last log line to the process going away: 1,159ms to 136,886ms. The five slow rounds (23-137s) are contiguous, 14:26-14:31 UTC, bracketing commits 52637c0 (14:25:23) and b8632bb (14:29:59) from other sessions on this PC; the rounds before and after were 1.2-11.5s and 5.4-18.3s.
status: live
---

A quit that takes 137 seconds looks like the app being slow to shut down. It is not. Split by `app.log`'s own `t` timestamps, the app's whole shutdown — stop reading, flush each session, close every page, destroy the tray and the window, `app.quit()` — finishes in **under 50 milliseconds in every round**, the 137-second one included, and Electron fires `quit` with code 0 at the end of it. The entire remaining wait is between that event and the OS process actually disappearing.

So `pages-closed` with an empty `stuck` list and a single-digit `ms` is the app saying it did its job. Do not read a long wall-clock quit as a shutdown defect without splitting it: the interval that matters is *after* the last log line, and nothing in this repository's code runs there.

**The second half is the harder lesson.** The five slow rounds were not scattered through the batch — they were consecutive, inside one five-minute window, and that window is when three other agent sessions were working in the same checkout on the same PC, two of them committing inside it. Rounds before and after were an order of magnitude faster. A figure derived from that batch ("about 7% of quits exceed 30 seconds", and from it a prediction of roughly four failures per suite run) describes a loaded machine, not the app, and it was stated before the breakdown existed to contradict it.

The rule that follows: **a timing measurement taken while other sessions work on the same machine is not evidence about this program.** Say what else was running, or take the measurement when nothing else is. The danger is not that the numbers are noisy — it is that they are plausible, and they arrive with enough precision to be quoted. Here they nearly became a bug report handed to the session that owns `v6/app/`, for code that was idle the whole time.

The test fix those numbers were used to justify is still right, for a reason the confound does not touch: process exit *can* exceed 30 seconds on a machine under load, CI runners included, so `waitForEvent`'s 30-second default was the wrong bound whatever causes the delay. A conclusion can survive the collapse of the argument that was offered for it — but only if someone goes back and checks, rather than leaving the broken argument in place because the answer still looks right.
