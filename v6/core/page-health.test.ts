// A page that does not load, or stops, is reopened with a growing wait and, after N minutes, is a failure (Phase 1,
// LC3 and LC4). The checks are QA's (docs/plans/test-design-2026-12-08.md §10.3 and §10.4): they fix PROPERTIES, not
// just numbers, and run at the real N and at a scaled N, because UM_PAGE_FAIL_MS must give a few-second test the shape
// of the real five minutes. The clock is injected; nothing here waits.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  isRealLoad, newPageHealth, nextDueAt, onLoaded, onLoadFailed, onQuit, onRead, onRenderGone, onSleep, onWake, PAGE_BACKOFF_MS, PAGE_FAIL_AFTER_MS,
  pageHealthConfig, pageStatus, tick, type PageHealth, type PageHealthConfig,
} from './page-health.ts';

const SEC = 1000, MIN = 60 * SEC;
const REAL = pageHealthConfig();
const SCALED = pageHealthConfig('5000');
const T0 = Date.UTC(2026, 11, 9, 12, 0);

/** Fails the page, then lets time pass to every due moment and reloads, failing again each time. Returns the reload
 *  times and how many failures were declared along the way (an episode declares one, however long it lasts). */
function loop(h: PageHealth, cfg: PageHealthConfig, fail: (at: number) => void, until: number) {
  const reloads: number[] = [];
  let declared = 0;
  fail(T0);
  for (let guard = 0; guard < 200; guard++) {
    const due = nextDueAt(h, cfg);
    if (due === null || due > until) break;
    const step = tick(h, cfg, due);
    if (step.declared) declared++;
    if (step.reload) { reloads.push(due); fail(due); }
  }
  return { reloads, declared };
}

for (const [label, cfg] of [['real N', REAL], ['scaled N', SCALED]] as const) {
  const N = cfg.failAfterMs;

  test(`${label}: a failed load is reloaded at the first wait, with no failure yet (P1-LC4-1)`, () => {
    const h = newPageHealth();
    const step = onLoadFailed(h, cfg, T0, -105, true);
    assert.deepEqual(step.scheduled, { attempt: 1, inMs: cfg.gapsMs[0] });
    assert.equal(step.declared, false);
    assert.equal(pageStatus(h, cfg, T0 + 1).state, 'counting');
  });

  test(`${label}: the waits grow to a ceiling and no two reloads fall inside one wait (P1-LC4-2)`, () => {
    const h = newPageHealth();
    const { reloads, declared } = loop(h, cfg, (at) => { onLoadFailed(h, cfg, at, -105, true); }, T0 + 30 * N);
    assert.ok(reloads.length >= 5, 'it keeps trying');
    assert.equal(declared, 1, 'one failure for the whole episode');
    const gaps = reloads.map((t, i) => t - (i === 0 ? T0 : reloads[i - 1]));
    assert.deepEqual(gaps.slice(0, 3), cfg.gapsMs, 'the ladder: first, second, ceiling');
    for (let i = 1; i < gaps.length; i++) assert.ok(gaps[i] >= gaps[i - 1], 'never shorter than the last');
    assert.ok(gaps.slice(3).every((g) => g === cfg.gapsMs[cfg.gapsMs.length - 1]), 'then constant at the ceiling');
  });

  test(`${label}: N minus a second is not a failure; exactly N is, once (P1-LC4-3)`, () => {
    const h = newPageHealth();
    onLoadFailed(h, cfg, T0, -105, true);
    assert.equal(tick(h, cfg, T0 + N - 1).declared, false, 'still counting one millisecond before N');
    assert.equal(pageStatus(h, cfg, T0 + N - 1).state, 'counting');
    assert.equal(tick(h, cfg, T0 + N).declared, true, 'declared at N');
    assert.equal(pageStatus(h, cfg, T0 + N).state, 'failed');
    assert.equal(tick(h, cfg, T0 + N + 1).declared, false, 'declared once');
  });

  test(`${label}: one alert per episode; a good read ends it, and a new failure alerts again (P1-LC4-4, P1-LC4-5)`, () => {
    const h = newPageHealth();
    onLoadFailed(h, cfg, T0, -105, true);
    assert.equal(tick(h, cfg, T0 + N).declared, true);
    onLoadFailed(h, cfg, T0 + N + 1, -105, true); // later failures of the same episode
    assert.equal(tick(h, cfg, T0 + 2 * N).declared, false, 'no second alert for the same episode');
    onRead(h);
    assert.equal(pageStatus(h, cfg, T0 + 2 * N).state, 'ok', 'a good read clears the failure');
    onLoadFailed(h, cfg, T0 + 3 * N, -105, true);
    assert.equal(tick(h, cfg, T0 + 4 * N).declared, true, 'a new episode alerts again');
  });

  test(`${label}: a good read resets the ladder and the clock; a good load alone does not (P1-LC4-5, QA-R20-1)`, () => {
    const h = newPageHealth();
    onLoadFailed(h, cfg, T0, -105, true);
    tick(h, cfg, T0 + cfg.gapsMs[0]); // the first reload is made
    onLoaded(h);
    assert.equal(pageStatus(h, cfg, T0 + cfg.gapsMs[0]).state, 'counting', 'the page loaded, but nothing has been read yet');
    onRead(h);
    assert.equal(pageStatus(h, cfg, T0 + cfg.gapsMs[0]).state, 'ok');
    const again = onLoadFailed(h, cfg, T0 + 10 * N, -105, true);
    assert.deepEqual(again.scheduled, { attempt: 1, inMs: cfg.gapsMs[0] }, 'back to the first wait');
  });

  test(`${label}: a page that loads but never reads stays in its episode and announces once (P1-LC4-16)`, () => {
    const h = newPageHealth();
    onLoadFailed(h, cfg, T0, -105, true);
    tick(h, cfg, T0 + cfg.gapsMs[0]); // reloaded
    onLoaded(h); // it loads, and then nothing is read
    assert.equal(tick(h, cfg, T0 + N).declared, true, 'N runs out from the first failure');
    assert.equal(pageStatus(h, cfg, T0 + N).state, 'failed');
    assert.equal(tick(h, cfg, T0 + 2 * N).declared, false, 'announced once');
    onRead(h);
    assert.equal(pageStatus(h, cfg, T0 + 2 * N).state, 'ok', 'cleared by the first good read');
  });

  test(`${label}: a crash loop cannot reset itself: a good load does not end a crash episode, only a good read does (P1-LC3-9)`, () => {
    const h = newPageHealth();
    onRenderGone(h, cfg, T0, 'crashed');
    tick(h, cfg, T0 + cfg.gapsMs[0]); // reopened
    onLoaded(h); // the page loads...
    assert.equal(pageStatus(h, cfg, T0 + cfg.gapsMs[0]).state, 'counting', '...but the episode goes on');
    const again = onRenderGone(h, cfg, T0 + cfg.gapsMs[0] + 1, 'crashed'); // ...and stops again
    assert.deepEqual(again.scheduled?.attempt, 2);
    assert.equal(again.scheduled?.inMs, cfg.gapsMs[1], 'the wait kept growing');
    assert.equal(tick(h, cfg, T0 + N).declared, true, 'N counts from the first stop, not the last');
    onRead(h);
    assert.equal(pageStatus(h, cfg, T0 + N + 1).state, 'ok', 'a good read ends it');
  });
}

test('a redirect is not a failure, and a failing sub-frame is not the page failing (P1-LC4-6, P1-LC4-7)', () => {
  const h = newPageHealth();
  assert.equal(onLoadFailed(h, REAL, T0, -3, true).ignored, true, 'ERR_ABORTED is a redirect');
  assert.equal(onLoadFailed(h, REAL, T0, -105, false).ignored, true, 'not the main frame');
  assert.equal(h.episode, null, 'no clock was started');
  assert.equal(nextDueAt(h, REAL), null);
});

test('a second failure inside a wait does not add a second reload', () => {
  const h = newPageHealth();
  onLoadFailed(h, REAL, T0, -105, true);
  const due = nextDueAt(h, REAL);
  onLoadFailed(h, REAL, T0 + 2 * SEC, -105, true);
  onLoadFailed(h, REAL, T0 + 5 * SEC, -105, true);
  assert.equal(nextDueAt(h, REAL), due, 'the wait that was planned is the wait that stands');
});

test('a sleeping account has no timers, and waking starts a fresh episode (P1-LC4-8)', () => {
  const h = newPageHealth();
  onLoadFailed(h, REAL, T0, -105, true);
  onSleep(h);
  assert.equal(nextDueAt(h, REAL), null, 'sleep cancels the pending reload');
  assert.equal(onLoadFailed(h, REAL, T0 + SEC, -105, true).ignored, true, 'an asleep account has no page to fail');
  onWake(h);
  assert.equal(h.episode, null, 'wake starts clean');
  assert.deepEqual(onLoadFailed(h, REAL, T0 + MIN, -105, true).scheduled?.attempt, 1);
});

test('quitting cancels everything: no reload is issued during a shutdown (P1-LC4-9)', () => {
  const h = newPageHealth();
  onLoadFailed(h, REAL, T0, -105, true);
  onQuit(h);
  assert.equal(nextDueAt(h, REAL), null);
  assert.equal(tick(h, REAL, T0 + 10 * MIN).reload, null);
  assert.equal(onRenderGone(h, REAL, T0 + 11 * MIN, 'crashed').ignored, true);
});

// P1-LC3-1: one case per Electron reason, with the verdicts Builder named and Chief of Staff ruled (2026-12-09).
for (const [reason, reopens] of [['crashed', true], ['oom', true], ['killed', true], ['abnormal-exit', true], ['launch-failed', true]] as const) {
  test(`render-process-gone "${reason}" reopens the page at the first wait (P1-LC3-1)`, () => {
    const h = newPageHealth();
    const step = onRenderGone(h, REAL, T0, reason);
    assert.equal(step.ignored, false);
    assert.equal(step.declared, false, 'counting, not a failure yet');
    assert.deepEqual(step.scheduled, { attempt: 1, inMs: REAL.gapsMs[0] });
    assert.equal(tick(h, REAL, T0 + REAL.gapsMs[0]).reload?.attempt, 1);
    assert.equal(reopens, true);
  });
}

test('render-process-gone "clean-exit" is neither a failure nor a reload (P1-LC3-1)', () => {
  const h = newPageHealth();
  const step = onRenderGone(h, REAL, T0, 'clean-exit');
  assert.equal(step.ignored, true);
  assert.equal(h.episode, null);
  assert.equal(nextDueAt(h, REAL), null);
});

test('render-process-gone "integrity-failure" is a failure at once, with one alert and no reload (P1-LC3-10)', () => {
  const h = newPageHealth();
  const step = onRenderGone(h, REAL, T0, 'integrity-failure');
  assert.equal(step.declared, true, 'declared immediately, with no counting');
  assert.equal(step.scheduled, null, 'no reload is planned');
  assert.equal(pageStatus(h, REAL, T0).state, 'failed');
  assert.equal(pageStatus(h, REAL, T0).kind, 'integrity');
  assert.equal(pageStatus(h, REAL, T0).reason, 'integrity-failure', 'the reason is kept for the log');
  assert.equal(onRenderGone(h, REAL, T0 + SEC, 'integrity-failure').declared, false, 'one alert');
  assert.equal(tick(h, REAL, T0 + 10 * MIN).reload, null, 'never reloaded, however long it waits');
  assert.equal(nextDueAt(h, REAL), null);
  onRead(h);
  assert.equal(pageStatus(h, REAL, T0 + 11 * MIN).state, 'ok', 'cleared by the first good read');
});

test('a crash loop grows its wait and is one failure with one alert (P1-LC3-2)', () => {
  const h = newPageHealth();
  const until = T0 + 20 * REAL.failAfterMs;
  const { reloads, declared } = loop(h, REAL, (at) => { onRenderGone(h, REAL, at, 'crashed'); }, until);
  assert.ok(reloads.length >= 5, 'it keeps reopening');
  const gaps = reloads.map((t, i) => t - (i === 0 ? T0 : reloads[i - 1]));
  assert.deepEqual(gaps.slice(0, 3), REAL.gapsMs, 'the wait grows to the ceiling');
  assert.equal(declared, 1, 'one failure, one alert, for the whole loop');
  assert.equal(pageStatus(h, REAL, until).state, 'failed');
});

test('UM_PAGE_FAIL_MS shortens N and every wait together, and nothing else can switch the rule off', () => {
  assert.equal(REAL.failAfterMs, PAGE_FAIL_AFTER_MS);
  assert.deepEqual(REAL.gapsMs, PAGE_BACKOFF_MS);
  assert.equal(SCALED.failAfterMs, 5000);
  assert.deepEqual(SCALED.gapsMs, [250, 1000, 5000], 'the same ladder at one sixtieth');
  for (const bad of [undefined, null, '', '   ', 'abc', '999', '0', '-5000', 'NaN']) {
    assert.equal(pageHealthConfig(bad).failAfterMs, PAGE_FAIL_AFTER_MS, `ignored: ${String(bad)}`);
  }
  assert.equal(pageHealthConfig('1000').failAfterMs, 1000, 'the floor is allowed');
});

test('the status says what the screen needs: counting, how long, which try, and when the next is', () => {
  const h = newPageHealth();
  onLoadFailed(h, REAL, T0, -105, true);
  tick(h, REAL, T0 + 15 * SEC); // first reload
  onLoadFailed(h, REAL, T0 + 16 * SEC, -105, true);
  const s = pageStatus(h, REAL, T0 + 3 * MIN + 10 * SEC);
  assert.equal(s.state, 'counting');
  assert.equal(s.kind, 'load');
  assert.equal(s.minutes, 3);
  assert.equal(s.attempts, 1);
  assert.equal(s.nextInMs, 0, 'the second reload is already due');
  assert.equal(pageStatus(h, REAL, T0 + 6 * MIN).state, 'failed');
  assert.equal(pageStatus(h, REAL, T0 + 6 * MIN).minutes, 6);
});

test('a finished load is a real page only when the load did not fail and the document is not Chromium\u2019s own error page (QA-R20-14)', () => {
  assert.equal(isRealLoad(false, 'https:'), true);
  assert.equal(isRealLoad(false, 'http:'), true);
  assert.equal(isRealLoad(true, 'https:'), false, 'the load said it failed');
  assert.equal(isRealLoad(false, 'chrome-error:'), false, 'the document is the error page, whatever getURL() says');
  assert.equal(isRealLoad(false, null), false, 'a document that cannot be asked is not counted as loaded');
  // And what that means for the episode: a failed load that is not taken for a loaded page stays "did not load", at once.
  const h = newPageHealth();
  onLoadFailed(h, REAL, T0, -105, true);
  if (isRealLoad(true, 'chrome-error:')) onLoaded(h);
  const s = pageStatus(h, REAL, T0 + 2 * SEC);
  assert.equal(s.kind, 'load');
  assert.equal(s.loaded, false, 'the page has not loaded');
});
