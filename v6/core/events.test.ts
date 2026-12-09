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
