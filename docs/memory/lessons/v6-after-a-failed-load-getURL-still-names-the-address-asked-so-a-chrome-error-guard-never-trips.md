---
id: v6-after-a-failed-load-getURL-still-names-the-address-asked-so-a-chrome-error-guard-never-trips
date: 2026-12-21
agent: claude
title: After a failed main-frame load Electron's getURL() still returns the address that was attempted, so a startsWith('chrome-error:') guard never matched and an unreachable page was shown as "The page has loaded"
triggers: [getURL, chrome-error, did-finish-load, did-fail-load, error page, page did not load, onLoaded, isRealLoad, location.protocol, ERR_EMPTY_RESPONSE, unit fixture, QA-R20-14, Page did not load]
files: [v6/app/main.ts, v6/core/page-health.ts, v6/core/read-state.ts, v6/tests/smoke.spec.ts]
cost: An owner whose PC was offline would have been told "The page has loaded, and the app has not had a read from it yet" from the first second, then "Reader stopped: its page loaded but has not been read", never "Page did not load. Is it online?". The unit tests passed the whole time. It was found by QA's second pass (QA-R20-14, a BLOCKS finding) on ab00772, after Design's four states had been built and signed on screens that never reached this path.
evidence: QA's results (`docs/plans/r20-qa-results-2026-12-20.md`, QA-R20-14) probed `getURL()` after two real failed loads and got the attempted addresses back (`http://127.0.0.1:56307/` for a dropped connection, `http://127.0.0.1:9/` for a refused port); "the unit tests set `loaded: false` by hand (view-model-reads.test.ts:191), so they pass". The smoke test `a page that cannot be reached says "Page did not load", never "The page has loaded"` (QA's f7cad19, a TCP server that takes the connection and drops it) was red on ab00772. Builder's probe of the order in `docs/plans/sessions/builder.md` (2026-12-21, QA-R20-14): did-start-loading, did-fail-load (-324 ERR_EMPTY_RESPONSE, main frame), did-finish-load, with `getURL()` unchanged and `location.protocol` "chrome-error:". Fix cb10b3c: `isRealLoad(failedSinceStart, documentProtocol)` in `core/page-health.ts`, used in `app/main.ts`.
status: live
---

Chromium shows its own error page after a failed load, and that page "finishes loading" too. The guard the app had,
`getURL().startsWith('chrome-error:')`, assumed the URL would say so. It does not: the URL is the one that was asked for.
So the error page's finish counted as a good load, and the page episode said the page was there.

- **Ask the load, then ask the document.** A failure is the main-frame `did-fail-load` that happened since this load began
  (not code -3, aborted, and not a subframe); the document is what `location.protocol` says. Use both, because the event
  order differs and a flag cleared at `did-start-loading` can be cleared by the error page's own start. A document that
  cannot be asked is not counted as loaded (empty is not a good result).
- **A guard on a value the framework no longer returns passes silently.** The check was never red, so nothing said it was
  dead. When a guard depends on what a framework call returns after a failure, probe the real call once and write the
  result down beside the guard.
- **A state a unit test sets by hand proves the words, not the path that reaches them.** The words for "Page did not
  load" were right and tested; the code that selected them was never reached. Drive one real failure end to end (a server
  that takes the connection and drops it) before a state that only a failure produces is called built.
- **Drive more than one kind of failure.** QA's probe covered a dropped connection and a refused port, and both returned
  the attempted address.

Related: [[v6-a-failed-read-must-record-its-attempt]]; and a state that a screen shows only after a failure needs a seed
that really makes it ([[v6-a-help-picture-seed-makes-its-state-by-the-mechanism-that-really-makes-it]]).
