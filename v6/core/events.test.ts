import { test } from 'node:test';
import assert from 'node:assert/strict';
import { KEEP_EVENTS, lostLoginTimeline, readersStopped, readerTimeline, recordEvent, signedOutSince, type Events, type Outcome, type ReadEvent } from './events.ts';

const MIN = 60_000;
const NOW = new Date(2026, 8, 14, 23, 30).getTime();

const event = (account: string, at: number, outcome: Outcome, o: Partial<ReadEvent> = {}): ReadEvent =>
  ({ account, channel: 'whatsapp', at, outcome, chats: outcome === 'read' ? 500 : null, waiting: outcome === 'read' ? 6 : null, stage: null, ...o });

const add = (events: Events, ...list: ReadEvent[]) => { for (const e of list) recordEvent(events, e); return events; };

test('only the newest events are kept, per account', () => {
  const events: Events = {};
  for (let i = 0; i < KEEP_EVENTS + 10; i++) add(events, event('wa', NOW - (KEEP_EVENTS + 10 - i) * MIN, 'read'));
  add(events, event('ig', NOW, 'read'));
  assert.equal(events.wa.length, KEEP_EVENTS);
  assert.equal(events.wa[0].at, NOW - KEEP_EVENTS * MIN);
  assert.equal(events.ig.length, 1);
});

test('a sign-out is dated from where the run of sign-outs began, not the latest one', () => {
  const events = add({}, event('wa', NOW - 20 * MIN, 'read'), event('wa', NOW - 10 * MIN, 'signed-out'), event('wa', NOW - MIN, 'signed-out'));
  assert.equal(signedOutSince(events, 'wa'), NOW - 10 * MIN);
  assert.equal(signedOutSince(add({}, event('wa', NOW, 'read')), 'wa'), null);
  assert.equal(signedOutSince({}, 'wa'), null);
});

test('the lost-login timeline shows the reads before it, the sign-out, and how long since', () => {
  const events = add({},
    ...[9, 8, 7, 6, 5].map((m) => event('wa', NOW - m * MIN, 'read')),
    event('wa', NOW - 4 * MIN, 'reload'),
    event('wa', NOW - 3 * MIN, 'signed-out'),
    event('wa', NOW - MIN, 'signed-out'),
  );
  const items = lostLoginTimeline(events, 'wa', NOW);
  assert.deepEqual(items.map((i) => i.title), ['5 good reads', 'Page reloaded', 'Sign-in screen', 'Still signed out, 3 min']);
  assert.equal(items[0].detail, 'The last saw 500 chats read, 6 waiting.');
  assert.equal(items.at(-1)!.at, null);
  assert.deepEqual(items.map((i) => i.tone), ['ok', 'due', 'late', 'neutral']);
});

test('the timeline says the hours when a sign-out is old, and stops at the given number of lines', () => {
  const events = add({}, ...Array.from({ length: 12 }, (_, i) => event('wa', NOW - (30 - i) * MIN, i % 2 ? 'read' : 'empty')), event('wa', NOW - 9 * 60 * MIN + 24 * MIN, 'signed-out'));
  const items = lostLoginTimeline(events, 'wa', NOW, 3);
  assert.equal(items.length, 4, 'three lines plus the one about now');
  assert.match(items.at(-1)!.title, /^Still signed out, 8 h 36 min$/);
});

test('an account that is signed in still gets its last few reads, and an unknown one gets nothing', () => {
  const events = add({}, event('wa', NOW - 2 * MIN, 'read'), event('wa', NOW - MIN, 'not-ready', { stage: 'no-store' }));
  const items = lostLoginTimeline(events, 'wa', NOW);
  assert.deepEqual(items.map((i) => i.title), ['Good read', 'Reader not ready']);
  assert.match(items[1].detail, /had not been built yet/);
  assert.deepEqual(lostLoginTimeline(events, 'nobody', NOW), []);
});

test('the reader timeline reports one cause across accounts, not one per account', () => {
  const events = add({},
    event('a', NOW - 9 * MIN, 'read'), event('b', NOW - 9 * MIN, 'read'),
    event('a', NOW - 8 * MIN, 'empty'), event('b', NOW - 7 * MIN, 'empty'),
    event('a', NOW - MIN, 'empty'), event('b', NOW - MIN, 'empty'),
  );
  const items = readerTimeline(events, ['a', 'b'], NOW);
  assert.equal(items[0].title, '2 accounts stopped reading');
  assert.equal(items[0].at, NOW - 8 * MIN);
  assert.deepEqual(items.slice(1).map((i) => i.title), ['2 good reads', 'Nothing came back, 4 times']);
  assert.equal(items.at(-1)!.at, NOW - MIN, 'the newest event is the last line while reading is still being tried');
});

test('a reader that has not read for a while says so; a healthy one does not', () => {
  const quiet = add({}, event('a', NOW - 40 * MIN, 'read'));
  assert.equal(readerTimeline(quiet, ['a'], NOW).at(-1)!.title, 'Nothing read for 40 min');
  const fine = add({}, event('a', NOW - 30_000, 'read'));
  assert.deepEqual(readerTimeline(fine, ['a'], NOW).map((i) => i.title), ['Good read']);
  assert.deepEqual(readerTimeline({}, ['a'], NOW), []);
});

test('nothing on a timeline can carry a customer name, a number or message text', () => {
  const events = add({}, event('wa', NOW - MIN, 'read', { chats: 500, waiting: 6 }), event('wa', NOW, 'signed-out'));
  const text = JSON.stringify([...lostLoginTimeline(events, 'wa', NOW), ...readerTimeline(events, ['wa'], NOW)]);
  for (const forbidden of ['@c.us', '+92', 'Sara', 'preview']) assert.ok(!text.includes(forbidden));
});

test('a reader that failed three times running is stopped; one bad pass is not', () => {
  const events: Events = {};
  const at = (n: number) => NOW + n * 60_000;
  const put = (account: string, outcome: Outcome, n: number) =>
    recordEvent(events, { account, channel: 'whatsapp', at: at(n), outcome, chats: null, waiting: null, stage: null });
  put('one', 'read', 1); put('one', 'failed', 2); put('one', 'read', 3);
  put('two', 'failed', 1); put('two', 'failed', 2);
  put('three', 'read', 1); put('three', 'failed', 2); put('three', 'failed', 3); put('three', 'failed', 4);
  assert.deepEqual(readersStopped(events), ['three']);
  // A warm-up is not a failure, and must not sit between the failures and hide them.
  put('three', 'not-ready', 5);
  assert.deepEqual(readersStopped(events), ['three'], 'a not-ready read neither saves nor condemns a reader');
  put('three', 'read', 6);
  assert.deepEqual(readersStopped(events), [], 'one good read is enough to say it is reading again');
});

// ---- The read cap (roadmap 5.10). Written before the code, from Design's words in docs/design/v6-read-cap/README.md.

test('a run of capped reads is its own group and says so; an uncapped run keeps its plain title', () => {
  // Only KEEP_EVENTS (60) are kept per account, so the two runs together stay under that.
  const events: Events = {};
  for (let i = 0; i < 20; i++) add(events, event('wa', NOW - (60 - i) * MIN, 'read', { chats: 998, waiting: 7, capped: null }));
  for (let i = 0; i < 30; i++) add(events, event('wa', NOW - (30 - i) * MIN, 'read', { chats: 1000, waiting: 8, capped: { limit: 1000, held: 1412 } }));
  const items = lostLoginTimeline(events, 'wa', NOW, 5);
  const titles = items.map((i) => i.title);
  assert.ok(titles.includes('20 good reads'), titles.join(' | '));
  const capped = items.find((i) => i.title === '30 good reads, all stopped at the limit');
  assert.ok(capped, titles.join(' | '));
  assert.equal(capped!.detail, 'The last saw 1,000 of 1,412 chats read, 8 waiting.');
  assert.equal(capped!.tone, 'ok', 'a capped read is a good read');
});

test('a capped read from the fallback reader says at least, never a total', () => {
  const events = add({}, event('wa', NOW - MIN, 'read', { chats: 1000, waiting: 8, capped: { limit: 1000, held: null } }));
  const [item] = lostLoginTimeline(events, 'wa', NOW, 5);
  assert.equal(item.title, 'Good read, stopped at the limit', 'Design’s word for a single capped read');
  assert.match(item.detail, /at least 1,000/i);
  assert.doesNotMatch(item.detail, /of \d/);
  const [plain] = lostLoginTimeline(add({}, event('wa', NOW - MIN, 'read', { capped: null })), 'wa', NOW, 5);
  assert.equal(plain.title, 'Good read');
});

// QA case 5: a failed read says nothing about the cap, neither way.
test('a read that did not finish says nothing about the cap', () => {
  const events = add({}, event('wa', NOW - MIN, 'failed', { stage: 'the page did not answer in time' }));
  const [item] = lostLoginTimeline(events, 'wa', NOW, 5);
  assert.doesNotMatch(`${item.title} ${item.detail}`, /limit|at least|of \d/);
});

// ---- LC3 and LC4 (Phase 1): the page lines, in Design's words, and a timeline that tells the truth

test('a page that did not load says so, counts the tries, and names the next wait (LC4)', () => {
  const one = add({}, event('wa', NOW - MIN, 'load-failed', { nextInMs: 15_000 }));
  const [a] = lostLoginTimeline(one, 'wa', NOW, 5);
  assert.equal(a.title, 'Page did not load');
  assert.equal(a.detail, 'This PC could not reach the page. The app will try again in 15 seconds.');
  assert.equal(a.tone, 'due');
  const three = add({}, event('wa', NOW - 3 * MIN, 'load-failed', { nextInMs: 15_000 }), event('wa', NOW - 2 * MIN, 'load-failed', { nextInMs: 60_000 }), event('wa', NOW - MIN, 'load-failed', { nextInMs: 300_000 }));
  const [b] = lostLoginTimeline(three, 'wa', NOW, 5);
  assert.equal(b.title, 'Page did not load, 3 times');
  assert.match(b.detail, /The app will try again in 5 minutes\.$/);
});

test('the failure is its own line, in the late tone, and says the customers are not being counted (LC4)', () => {
  const events = add({}, event('wa', NOW - MIN, 'page-failure', { kind: 'load', minutes: 5 }));
  const [item] = lostLoginTimeline(events, 'wa', NOW, 5);
  assert.equal(item.title, 'Page did not load for 5 minutes');
  assert.equal(item.tone, 'late');
  assert.equal(item.detail, 'Counted as a failure. The app keeps trying every 5 minutes, and its customers are not being counted.');
});

test('a retry says it was the app, and which try, so it is never confused with a page that reloaded itself', () => {
  const [retry] = lostLoginTimeline(add({}, event('wa', NOW - MIN, 'reloaded', { attempt: 2, nextInMs: 60_000 })), 'wa', NOW, 5);
  assert.equal(retry.title, 'Page reloaded by the app');
  assert.equal(retry.detail, 'The page had not loaded, or had stopped, so the app opened it again (try 2; the next is in 1 minute).');
  const [own] = lostLoginTimeline(add({}, event('wa', NOW - MIN, 'reload')), 'wa', NOW, 5);
  assert.equal(own.title, 'Page reloaded');
  assert.match(own.detail, /did not ask it to/, 'a page that reloaded itself still says the app did not ask');
});

// P1-LC3-4: the timeline is true. Today's line claimed "and was opened again" about a page that stayed dead.
test('a page that stopped and was NOT reopened never says it was; one that was says so on its own line (LC3)', () => {
  const dead = add({}, event('wa', NOW - MIN, 'page-gone', { reason: 'crashed', nextInMs: 15_000 }));
  const [notReopened] = lostLoginTimeline(dead, 'wa', NOW, 5);
  assert.equal(notReopened.title, 'Page stopped');
  assert.equal(notReopened.tone, 'late');
  assert.equal(notReopened.detail, 'The page stopped running and has not been opened again. The app will try in 15 seconds.');
  assert.doesNotMatch(`${notReopened.title} ${notReopened.detail}`, /and the app opened it again|and was opened again|stopped and reopened/);
  const back = add({}, event('wa', NOW - 2 * MIN, 'page-gone', { reason: 'crashed', nextInMs: 15_000 }), event('wa', NOW - MIN, 'reloaded', { attempt: 1, nextInMs: 60_000 }));
  const items = lostLoginTimeline(back, 'wa', NOW, 5);
  assert.equal(items.length, 1, 'the pair is one line');
  assert.equal(items[0].title, 'Page stopped and reopened');
  assert.equal(items[0].tone, 'due');
  assert.equal(items[0].detail, 'The page stopped running, and the app opened it again.');
});

test('a page that failed its check is a failure at once, was not reloaded, and does not pair with a reload (LC3)', () => {
  const events = add({}, event('wa', NOW - MIN, 'page-gone', { reason: 'integrity-failure', kind: 'integrity' }));
  const [item] = lostLoginTimeline(events, 'wa', NOW, 5);
  assert.equal(item.title, 'Page failed its check');
  assert.equal(item.tone, 'late');
  assert.equal(item.detail, 'The page’s content failed its check and was not reloaded. Open the page to see what it shows.');
});

test('a crash that went on for N minutes is a failure line, and the page lines carry no URL or page text (P1-LC3-5)', () => {
  const events = add({}, event('wa', NOW - MIN, 'page-failure', { kind: 'crash', minutes: 5 }));
  const [item] = lostLoginTimeline(events, 'wa', NOW, 5);
  assert.equal(item.title, 'Page stopped');
  assert.equal(item.detail, 'The page stopped running and has not been opened again. Counted as a failure.');
  const saved = JSON.stringify(add({}, event('wa', NOW, 'load-failed', { nextInMs: 15_000 }), event('wa', NOW, 'page-gone', { reason: 'oom' })));
  assert.doesNotMatch(saved, /https?:|\.com|chrome-error/);
});

test('a page failure counts when several accounts stopped at once, as the channel’s story', () => {
  const events = add({}, event('a', NOW - 5 * MIN, 'page-failure', { kind: 'load', minutes: 5 }), event('b', NOW - 4 * MIN, 'page-failure', { kind: 'load', minutes: 5 }));
  const items = readerTimeline(events, ['a', 'b'], NOW, 6);
  assert.match(items[0].title, /2 accounts stopped reading/);
});

test('a declared failure whose page had loaded says Reader stopped, not Page did not load (Design ruling 2026-12-20)', () => {
  const events = add({}, event('wa', NOW - MIN, 'page-failure', { kind: 'load', minutes: 5, loaded: true }));
  const [item] = lostLoginTimeline(events, 'wa', NOW, 5);
  assert.equal(item.title, 'Reader stopped');
  assert.equal(item.tone, 'late');
  assert.match(item.detail, /^The page loaded but was not read for 5 minutes\./);
});

test('three quick failures are not "told" before N minutes: one clock (Design ruling 13)', () => {
  const events: Events = {};
  const at = (n: number) => NOW + n * 60_000;
  for (const n of [2, 3, 4]) recordEvent(events, { account: 'a', channel: 'instagram', at: at(n), outcome: 'failed', chats: null, waiting: null, stage: null });
  const FIVE = 5 * 60_000;
  assert.deepEqual(readersStopped(events), ['a'], 'the bare count still says three');
  assert.deepEqual(readersStopped(events, 3, { now: at(4), minMs: FIVE }), [], 'three minutes in: not told');
  assert.deepEqual(readersStopped(events, 3, { now: at(6), minMs: FIVE }), [], 'four minutes in: not told');
  assert.deepEqual(readersStopped(events, 3, { now: at(7), minMs: FIVE }), ['a'], 'five minutes after the first failure: told');
});
