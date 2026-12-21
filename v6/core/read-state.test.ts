// What this PC knows about each account's reading (Phase 1). The scene is the drawing's: Friday 12:32 pm, this PC last
// read on Tuesday at 6:10 pm and was started two minutes ago. Unknown is unknown: nothing is current until a read has
// landed on this run, and a state that needs the owner never reads as fine.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  accountRead, agoText, BEHIND_MINUTES, directionNote, directionNotReady, loadStep, needsOwner, notReading, readWords, scopeFreshness, whenText,
  type AccountReadInput, type LoadState, type ReadWordsOptions,
} from './read-state.ts';
import { newPageHealth, onLoadFailed, onRenderGone, pageHealthConfig, pageStatus } from './page-health.ts';

process.env.TZ = 'America/New_York';

const MIN = 60_000, HOUR = 60 * MIN, DAY = 24 * HOUR;
const local = (y: number, m: number, d: number, h = 0, min = 0) => new Date(y, m - 1, d, h, min).getTime();
const NOW = local(2026, 12, 11, 12, 32); // Friday
const TUE = local(2026, 12, 8, 18, 10);
const STARTED = NOW - 2 * MIN;
const CFG = pageHealthConfig();
const OK = pageStatus(newPageHealth(), CFG, NOW);

const input = (o: Partial<AccountReadInput> = {}): AccountReadInput => ({
  now: NOW, startedAt: STARTED, capturedAt: TUE, beforeStart: TUE, firstReadAt: null, signedOut: false, page: OK,
  notReadySince: null, failAfterMs: CFG.failAfterMs, ...o,
});

test('after a gap, an account whose read has not landed is "reading now", not current, with its old capture as its time', () => {
  const r = accountRead(input());
  assert.equal(r.phase, 'reading-now');
  assert.equal(r.current, false);
  assert.equal(r.lastRead, TUE, 'the figures are as of Tuesday 6:10 pm');
});

test('an account that has never been read is "reading now" with no time, never current', () => {
  const r = accountRead(input({ capturedAt: null, beforeStart: null }));
  assert.equal(r.phase, 'reading-now');
  assert.equal(r.lastRead, null);
  assert.equal(r.current, false);
});

test('a read that landed on this run is current, and remembers "before that" for a few minutes after a gap', () => {
  const landed = NOW - 20_000;
  const r = accountRead(input({ capturedAt: landed, firstReadAt: landed }));
  assert.equal(r.phase, 'current');
  assert.equal(r.current, true);
  assert.equal(r.beforeThat, TUE);
  // Ten minutes on, the first read is no longer news.
  assert.equal(accountRead(input({ now: NOW + 11 * MIN, capturedAt: NOW + 10 * MIN, firstReadAt: landed })).beforeThat, null);
  // A restart minutes after the last read is not a gap, so there is no "before that".
  assert.equal(accountRead(input({ capturedAt: landed, firstReadAt: landed, beforeStart: NOW - 5 * MIN })).beforeThat, null);
});

test('more than ten minutes since the last read, while the app runs, is behind and not current', () => {
  const running = { startedAt: NOW - 30 * MIN, firstReadAt: NOW - 29 * MIN }; // the app has been up for half an hour
  const r = accountRead(input({ ...running, capturedAt: NOW - (BEHIND_MINUTES + 1) * MIN }));
  assert.equal(r.phase, 'behind');
  assert.equal(r.current, false);
  assert.equal(accountRead(input({ ...running, capturedAt: NOW - BEHIND_MINUTES * MIN })).phase, 'current', 'exactly ten is still fine');
});

test('a signed-out account says so before anything else, and needs the owner', () => {
  const r = accountRead(input({ signedOut: true, capturedAt: NOW - 5_000, firstReadAt: STARTED }));
  assert.equal(r.phase, 'signed-out');
  assert.equal(needsOwner(r), true);
});

test('a page that did not load is counting, then a failure at N, and names its kind and its minutes', () => {
  const h = newPageHealth();
  onLoadFailed(h, CFG, NOW - 3 * MIN, -105, true);
  const counting = accountRead(input({ page: pageStatus(h, CFG, NOW) }));
  assert.deepEqual([counting.phase, counting.pageKind, counting.minutes], ['page-counting', 'load', 3]);
  assert.equal(needsOwner(counting), false, 'the app is still working on it');
  const failed = accountRead(input({ now: NOW + 3 * MIN, page: pageStatus(h, CFG, NOW + 3 * MIN) }));
  assert.deepEqual([failed.phase, failed.pageKind, failed.minutes], ['page-failed', 'load', 6]);
  assert.equal(needsOwner(failed), true);
});

test('a page that failed its check is a failure at once and says which kind', () => {
  const h = newPageHealth();
  onRenderGone(h, CFG, NOW - 1000, 'integrity-failure');
  const r = accountRead(input({ page: pageStatus(h, CFG, NOW) }));
  assert.deepEqual([r.phase, r.pageKind], ['page-failed', 'integrity']);
});

test('a signed-in page whose store is not ready counts towards N, and is a reader that stopped at N', () => {
  const counting = accountRead(input({ notReadySince: NOW - 3 * MIN }));
  assert.deepEqual([counting.phase, counting.minutes], ['not-ready', 3]);
  const stopped = accountRead(input({ notReadySince: NOW - 6 * MIN }));
  assert.deepEqual([stopped.phase, stopped.minutes], ['reader-stopped', 6]);
  assert.equal(needsOwner(stopped), true);
  assert.equal(accountRead(input({ notReadySince: NOW - CFG.failAfterMs })).phase, 'reader-stopped', 'exactly N is a failure');
});

test('the page and the reader are told apart: a page problem wins over a not-ready store, and each names what is broken', () => {
  const h = newPageHealth();
  onLoadFailed(h, CFG, NOW - MIN, -105, true);
  assert.equal(accountRead(input({ page: pageStatus(h, CFG, NOW), notReadySince: NOW - 2 * MIN })).phase, 'page-counting');
  assert.equal(accountRead(input({ notReadySince: NOW - 2 * MIN })).phase, 'not-ready');
});

test('moments are said the way the owner says them', () => {
  assert.equal(whenText(NOW - 20 * MIN, NOW), '12:12 pm', 'today: the clock');
  assert.equal(whenText(TUE, NOW), 'Tue 6:10 pm', 'this week: the day and the clock');
  assert.equal(whenText(NOW - 10 * DAY, NOW), '1 Dec, 12:32 pm', 'before that: the date');
  assert.equal(agoText(NOW - 3_000, NOW), 'just now');
  assert.equal(agoText(NOW - 20_000, NOW), '20 s ago');
  assert.equal(agoText(NOW - 4 * MIN, NOW), '4 min ago');
});

// The title bar: the OLDEST read in scope, with how many are still being read, never the newest.
test('the line’s freshness is the oldest read in scope and says how many are not current yet', () => {
  const stale = accountRead(input());
  const fresh = accountRead(input({ capturedAt: NOW - 20_000, firstReadAt: NOW - 20_000 }));
  const f = scopeFreshness([stale, stale, stale, fresh, fresh], NOW);
  assert.equal(f.text, 'Oldest read Tue 6:10 pm · 3 reading now');
  assert.equal(f.allCurrent, false);
  assert.deepEqual([f.current, f.total, f.oldest], [2, 5, TUE]);
});

test('"Read 20 s ago" comes back only when every account in scope is current', () => {
  const a = accountRead(input({ capturedAt: NOW - 20_000, firstReadAt: NOW - 20_000 }));
  const b = accountRead(input({ capturedAt: NOW - 5_000, firstReadAt: NOW - 5_000 }));
  const f = scopeFreshness([a, b], NOW);
  assert.equal(f.text, 'Read 20 s ago', 'the oldest of them');
  assert.equal(f.allCurrent, true);
});

test('accounts that need the owner are counted as not reading, and a mix says both', () => {
  const out = accountRead(input({ signedOut: true }));
  const reading = accountRead(input());
  assert.equal(scopeFreshness([out, out], NOW).text, 'Oldest read Tue 6:10 pm · 2 not reading');
  assert.equal(scopeFreshness([out, reading, reading], NOW).text, 'Oldest Tue 6:10 pm · 2 reading · 1 not reading', 'the mix is the one form that drops "read" and "now", so it fits (Design S1)');
  assert.ok(scopeFreshness([out, reading, reading], NOW).text.length < 50);
});

test('nothing read yet, and nothing to read, are each said and never "just now"', () => {
  const never = accountRead(input({ capturedAt: null, beforeStart: null }));
  assert.equal(scopeFreshness([never, never], NOW).text, 'Nothing read yet · 2 reading now');
  assert.equal(scopeFreshness([], NOW).text, 'Nothing is being read');
  assert.equal(scopeFreshness([], NOW).allCurrent, false);
});

// ---- direction unknown: one decision, QA's boundaries --------------------------------------------------------

test('direction unknown is not ready at half with a floor of ten chats, and a note below that', () => {
  const cases: [number, number, boolean][] = [
    [5, 10, true], [4, 10, false], [9, 9, false], [10, 10, true], [357, 714, true], [356, 714, false], [1, 1, false], [0, 714, false], [0, 0, false],
  ];
  for (const [u, n, not] of cases) assert.equal(directionNotReady(u, n), not, `${u} of ${n}`);
});

test('the note carries both numbers and is absent when every chat said', () => {
  assert.equal(directionNote(12, 714), '12 of 714 chats are not counted yet: WhatsApp has not said who wrote last.');
  assert.equal(directionNote(1, 1), '1 of 1 chats are not counted yet: WhatsApp has not said who wrote last.');
  assert.equal(directionNote(0, 714), null);
});

// ---- first figures: one boolean ---------------------------------------------------------------------------------

test('a read is complete only from the store, once two store reads agree on the chat count', () => {
  let s = loadStep(undefined, { fromStore: true, chats: 35 });
  assert.equal(s.settled, false, 'the first store read after a start is never complete');
  s = loadStep(s, { fromStore: true, chats: 400 });
  assert.equal(s.settled, false, 'the store grew, so it is still loading');
  s = loadStep(s, { fromStore: true, chats: 1000 });
  assert.equal(s.settled, false);
  s = loadStep(s, { fromStore: true, chats: 1000 });
  assert.equal(s.settled, true, 'two reads of 1000 in a row: it has stopped growing');
  s = loadStep(s, { fromStore: true, chats: 1002 });
  assert.equal(s.settled, true, 'a complete read stays complete when a customer writes a new chat');
});

test('the saved list is first figures however long it lasts, and takes the settled mark away', () => {
  let s: LoadState | undefined;
  for (let i = 0; i < 20; i++) s = loadStep(s, { fromStore: false, chats: 60 });
  assert.equal(s?.settled, false, 'twenty identical saved-list reads are still first figures');
  const done = loadStep(loadStep(undefined, { fromStore: true, chats: 50 }), { fromStore: true, chats: 50 });
  assert.equal(done.settled, true);
  const after = loadStep(done, { fromStore: false, chats: 50 });
  assert.equal(after.settled, false, 'falling back to the saved list is not complete');
  assert.equal(loadStep(after, { fromStore: true, chats: 50 }).settled, false, 'and the store must prove itself again');
});

// ---- the words ----------------------------------------------------------------------------------------------------

const words = (o: Partial<AccountReadInput>, w: Partial<ReadWordsOptions> = {}) =>
  readWords(accountRead(input(o)), { now: NOW, channel: 'WhatsApp', asleep: false, readEverySeconds: 60, failMinutes: 5, ...w });

test('reading now: ring, the old read named, nothing counted as current', () => {
  const w = words({});
  assert.equal(w.label, 'Reading now');
  assert.equal(w.ring, true);
  assert.equal(w.warn, false);
  assert.equal(w.asOf, 'As of Tue 6:10 pm');
  assert.match(w.detail, /^Last read Tue 6:10 pm\./);
  assert.equal(words({ capturedAt: null, beforeStart: null }).detail, 'Nothing is counted as current until this account’s first read lands.');
});

test('a read that landed says so, and after a gap names the one before it', () => {
  const landed = NOW - 3_000;
  const w = words({ capturedAt: landed, firstReadAt: landed });
  assert.equal(w.label, 'Reading');
  assert.equal(w.detail, 'Read just now. Before that: Tue 6:10 pm.');
  assert.equal(w.asOf, null);
  assert.equal(words({ capturedAt: landed, firstReadAt: landed }, { asleep: true }).label, 'Asleep');
});

test('not ready follows the read setting, not fifteen seconds, and counts both ways', () => {
  const since = NOW - 3 * MIN;
  const w = words({ capturedAt: NOW - MIN, firstReadAt: NOW - MIN, notReadySince: since }, { notReady: { kind: 'store', unknown: 0, handedOver: 0 } });
  assert.equal(w.label, 'Not ready, 3 min');
  assert.match(w.detail, /has not built its chats yet\. The app asks again at every read, once a minute at the default\. After 5 minutes this counts as a failure, and you are told\./);
  assert.equal(w.ring, true);
  assert.match(words({ notReadySince: since }, { readEverySeconds: 15, notReady: { kind: 'store', unknown: 0, handedOver: 0 } }).detail, /at every read, every 15 seconds, as set under Settings/);
  const d = words({ notReadySince: NOW - 2 * MIN }, { notReady: { kind: 'direction', unknown: 612, handedOver: 714 } });
  assert.equal(d.label, 'Not ready, 2 min');
  assert.match(d.detail, /^Not ready: who wrote last is not known yet\. WhatsApp has not said who wrote last in 612 of 714 chats, so they are not counted as waiting or as answered\./);
});

test('after N minutes not ready is a failure named for what is broken, in the warn tone', () => {
  const w = words({ notReadySince: NOW - 6 * MIN }, { notReady: { kind: 'store', unknown: 0, handedOver: 0 } });
  assert.equal(w.label, 'Reader stopped');
  assert.equal(w.warn, true);
  assert.match(w.detail, /signed in but not ready for 6 minutes, so its customers are not being counted/);
  const d = words({ notReadySince: NOW - 6 * MIN }, { notReady: { kind: 'direction', unknown: 612, handedOver: 714 } });
  assert.match(d.detail, /has not said who wrote last in 612 of 714 chats for 6 minutes/);
});

test('a page that did not load: the ladder in words while counting, a failure in the warn tone after N', () => {
  const at = NOW - 3 * MIN;
  const h = newPageHealth();
  onLoadFailed(h, CFG, at, -105, true);
  const counting = readWords(accountRead(input({ page: pageStatus(h, CFG, NOW) })), { now: NOW, channel: 'WhatsApp', asleep: false, readEverySeconds: 60, failMinutes: 5 });
  assert.equal(counting.label, 'Page did not load, 3 min');
  assert.equal(counting.warn, false);
  assert.match(counting.detail, /The app tries again after 15 seconds, then a minute, then every five minutes\. After 5 minutes it counts as a failure\./);
  const failed = readWords(accountRead(input({ page: pageStatus(h, CFG, NOW + 4 * MIN) , now: NOW + 4 * MIN })), { now: NOW + 4 * MIN, channel: 'WhatsApp', asleep: false, readEverySeconds: 60, failMinutes: 5 });
  assert.equal(failed.label, 'Page did not load, 7 min');
  assert.equal(failed.warn, true);
  assert.match(failed.detail, /could not reach WhatsApp for 7 minutes, so its customers are not being counted\. The app keeps trying every 5 minutes\. Last read Tue 6:10 pm\./);
});

test('a page that failed its check is a failure at once, with no counting', () => {
  const h = newPageHealth();
  onRenderGone(h, CFG, NOW - 1000, 'integrity-failure');
  const w = readWords(accountRead(input({ page: pageStatus(h, CFG, NOW) })), { now: NOW, channel: 'WhatsApp', asleep: false, readEverySeconds: 60, failMinutes: 5 });
  assert.equal(w.label, 'Page failed its check');
  assert.equal(w.warn, true);
});

test('first figures say the counts will go up, in a ring, for a filling store and for the saved list', () => {
  const landed = NOW - 3_000;
  const filling = words({ capturedAt: landed, firstReadAt: landed }, { loading: 'store-filling' });
  assert.equal(filling.label, 'First figures, loading');
  assert.equal(filling.ring, true);
  assert.equal(filling.warn, false);
  assert.match(filling.detail, /^Counts will go up\. WhatsApp is still building its chats on this PC/);
  assert.match(words({ capturedAt: landed, firstReadAt: landed }, { loading: 'saved-list' }).detail, /saved list that can be incomplete\. They are shown as at least\./);
});

test('signed out says what is wrong and asks for a sign-in, in the warn tone', () => {
  const w = words({ signedOut: true });
  assert.equal(w.label, 'Sign in needed');
  assert.equal(w.warn, true);
});

// ---- LC6: the wait after waking from sleep

import { WAKE_MAX_MS, WAKE_MIN_MS, wakeSettled } from './read-state.ts';
test('LC6: the not-ready clock starts after 60 s if the store says ready and never later than 90 s; without a wake it starts at once', () => {
  assert.equal(wakeSettled(null, 1_000, false), true, 'no sleep, no wait');
  const woke = 10_000;
  assert.equal(wakeSettled(woke, woke + 30_000, true), false, 'inside the first minute, even when ready');
  assert.equal(wakeSettled(woke, woke + WAKE_MIN_MS, true), true, 'a minute on, ready');
  assert.equal(wakeSettled(woke, woke + WAKE_MIN_MS, false), false, 'a minute on, still not ready: wait');
  assert.equal(wakeSettled(woke, woke + WAKE_MAX_MS - 1, false), false);
  assert.equal(wakeSettled(woke, woke + WAKE_MAX_MS, false), true, 'at the longest, the wait ends whatever the store says');
});

test('a page that cannot be read is a failure episode: "Not read yet, N min", then "Reader stopped", and it is never "reading now" (Design, ruling 7)', () => {
  const words = (minutes: number) => {
    const r = accountRead(input({ notReadySince: NOW - minutes * 60_000, notReadyKind: 'page' }));
    return { r, w: readWords(r, { now: NOW, channel: 'Instagram', asleep: false, readEverySeconds: 60, failMinutes: 5, notReady: { kind: 'page', unknown: 0, handedOver: 0 } }) };
  };
  const early = words(3);
  assert.equal(early.r.phase, 'not-ready');
  assert.equal(early.w.label, 'Not read yet, 3 min');
  assert.equal(early.w.ring, true);
  assert.equal(early.w.warn, false);
  assert.equal(early.r.unreadable, true);
  const late = words(6);
  assert.equal(late.w.label, 'Reader stopped');
  assert.match(late.w.detail, /^Its page cannot be read, so its customers are not being counted\. This is not zero\./);
  // The title bar counts it under "not reading", together with a reader that is simply starting.
  const starting = accountRead(input({ capturedAt: null, beforeStart: null }));
  assert.equal(scopeFreshness([early.r, starting], NOW).text, 'Oldest Tue 6:10 pm · 1 reading · 1 not reading');
  // A store that is not ready yet is still "not ready", not "not read yet".
  const store = accountRead(input({ notReadySince: NOW - 3 * 60_000, notReadyKind: 'store' }));
  assert.equal(store.unreadable, false);
});

test('every failure episode counts as not reading from its first minute, and under a minute it carries no number (Design rulings 12, 15)', () => {
  const store = accountRead(input({ notReadySince: NOW - 20_000, notReadyKind: 'store' }));
  assert.equal(store.phase, 'not-ready');
  assert.equal(notReading(store), true, 'Not ready counts as not reading at once');
  const page = accountRead(input({ page: { state: 'counting', kind: 'load', minutes: 0, loaded: false, reloadAt: null } as never }));
  assert.equal(page.phase, 'page-counting');
  assert.equal(notReading(page), true, 'Page did not load counts as not reading at once');
  const starting = accountRead(input({ capturedAt: null, beforeStart: null }));
  assert.equal(notReading(starting), false, 'a first read in flight with no failure is reading now');
  assert.equal(scopeFreshness([store, starting], NOW).tail, '1 reading · 1 not reading');
  const wordsAt = (r: ReturnType<typeof accountRead>, notReadyKind: 'store' | 'page') => readWords(r, { now: NOW, channel: 'Instagram', asleep: false, readEverySeconds: 60, failMinutes: 5, notReady: { kind: notReadyKind, unknown: 0, handedOver: 0 } });
  assert.equal(wordsAt(store, 'store').label, 'Not ready', 'no "0 min"');
  assert.equal(wordsAt(accountRead(input({ notReadySince: NOW - 20_000, notReadyKind: 'page' })), 'page').label, 'Not read yet');
  assert.equal(wordsAt(accountRead(input({ notReadySince: NOW - 60_000, notReadyKind: 'page' })), 'page').label, 'Not read yet, 1 min');
});
