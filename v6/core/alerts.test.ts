import { test } from 'node:test';
import assert from 'node:assert/strict';
import { alertsDue, pruneNotified, readingIds, type AlertInput, type Notified, type WaitingRow } from './alerts.ts';
import { defaultSettings, parseConfig } from './config.ts';

const MIN = 60_000;
const NOW = new Date(2026, 7, 11, 14, 0).getTime();

const row = (key: string, waited: number, o: Partial<WaitingRow> = {}): WaitingRow => ({
  accountId: 'acct', accountName: 'Front desk', key, customer: `Customer ${key}`,
  waited, targetMinutes: 15, lastActivity: NOW - waited * MIN, open: true, ...o,
});
const input = (rows: WaitingRow[], o: Partial<AlertInput> = {}): AlertInput =>
  ({ rows, signedOut: [], signedIn: [], settings: defaultSettings(), now: NOW, ...o });
const kinds = (list: { kind: string }[]) => list.map((a) => a.kind);

test('a missed call not returned is announced once, half an hour after the call, and never replayed later', () => {
  const notified: Notified = {};
  const call = (minutesAgo: number) => [{ accountId: 'acct', accountName: 'Front desk', key: 'k', customer: 'Sample Caller', at: NOW - minutesAgo * MIN }];
  assert.deepEqual(alertsDue(input([], { calls: call(20) }), notified), []);
  const [alert] = alertsDue(input([], { calls: call(30) }), notified);
  assert.equal(alert.kind, 'call-not-returned');
  assert.match(alert.title, /Sample Caller called 30 minutes ago/);
  assert.deepEqual([alert.accountId, alert.key], ['acct', 'k']);
  assert.deepEqual(alertsDue(input([], { calls: call(30) }), notified), []);
  assert.deepEqual(alertsDue(input([], { calls: call(200) }), {}), [], 'an old call is not announced on opening');
  const off = parseConfig({ settings: { alerts: { callNotReturned: false } } }).config.settings;
  assert.deepEqual(alertsDue(input([], { calls: call(31), settings: off }), {}), []);
});

test('a chat two minutes from its target alerts once, and not again on the next pass', () => {
  const notified: Notified = {};
  assert.deepEqual(kinds(alertsDue(input([row('a', 13)]), notified)), ['near-target']);
  assert.deepEqual(alertsDue(input([row('a', 14, { lastActivity: NOW - 13 * MIN })]), notified), []);
});

test('outside the window there is nothing to say: too early, or already past', () => {
  assert.deepEqual(alertsDue(input([row('early', 12), row('late', 15)]), {}), []);
});

test('a new message from the same customer starts a new wait, which can alert again', () => {
  const notified: Notified = {};
  alertsDue(input([row('a', 13)]), notified);
  assert.equal(alertsDue(input([row('a', 13, { lastActivity: NOW - 2 * MIN })]), notified).length, 1);
});

test('a closed location does not alert, and the location\'s own target is used', () => {
  assert.deepEqual(alertsDue(input([row('closed', 13, { open: false })]), {}), []);
  assert.deepEqual(kinds(alertsDue(input([row('slow', 28, { targetMinutes: 30 })]), {})), ['near-target']);
});

test('an hour\'s wait alerts once per customer, only as it crosses the hour', () => {
  const notified: Notified = {};
  assert.deepEqual(kinds(alertsDue(input([row('a', 60)]), notified)), ['waited-hour']);
  assert.deepEqual(alertsDue(input([row('a', 61, { lastActivity: NOW - 60 * MIN })]), notified), []);
  // Opening the app on a long backlog does not replay every hour that already passed.
  assert.deepEqual(alertsDue(input([row('old', 300)]), {}), []);
});

test('a signed-out account alerts once, and again only after it signed back in', () => {
  const notified: Notified = {};
  const out = [{ id: 'acct', name: 'Front desk' }];
  assert.deepEqual(kinds(alertsDue(input([], { signedOut: out }), notified)), ['signed-out']);
  assert.deepEqual(alertsDue(input([], { signedOut: out }), notified), []);
  alertsDue(input([], { signedIn: ['acct'] }), notified);
  assert.equal(alertsDue(input([], { signedOut: out }), notified).length, 1);
});

test('a restart does not repeat a sign-in alert: not yet read is not the same as signed back in', () => {
  const notified: Notified = {};
  const out = [{ id: 'acct', name: 'Front desk' }];
  alertsDue(input([], { signedOut: out }), notified);
  // The app has just started: nothing is known to be signed out or signed in yet.
  alertsDue(input([]), notified);
  assert.deepEqual(alertsDue(input([], { signedOut: out }), notified), []);
});

test('quiet hours and switched-off alerts stay silent, and do not use up the alert', () => {
  const quiet = parseConfig({ settings: { quietHours: { enabled: true, startHour: 13, endHour: 15 } } }).config.settings;
  const notified: Notified = {};
  assert.deepEqual(alertsDue(input([row('a', 13)], { settings: quiet }), notified), []);
  assert.equal(alertsDue(input([row('a', 13)]), notified).length, 1);

  const off = parseConfig({ settings: { alerts: { nearTarget: false, waitedHour: false, signedOut: false } } }).config.settings;
  assert.deepEqual(alertsDue(input([row('b', 13), row('c', 60)], { settings: off, signedOut: [{ id: 'x', name: 'X' }] }), {}), []);
});

test('many at once become one alert that counts them, and each is still remembered', () => {
  const notified: Notified = {};
  const rows = [row('a', 13), row('b', 13.5), row('c', 14), row('d', 14.5)];
  const shown = alertsDue(input(rows), notified);
  assert.equal(shown.length, 1);
  assert.equal(shown[0].kind, 'near-target');
  assert.match(shown[0].title, /^4 customers/);
  assert.equal(shown[0].accountId, null, 'a summary opens the line, not one chat');
  assert.deepEqual(alertsDue(input(rows), notified), []);
});

test('an alert names the customer and account, never the message', () => {
  const [alert] = alertsDue(input([row('a', 13, { customer: 'Sample Customer' })]), {});
  assert.match(`${alert.title} ${alert.body}`, /Sample Customer/);
  assert.match(alert.body, /Front desk/);
  assert.equal(alert.accountId, 'acct');
  assert.equal(alert.key, 'a');
});

test('remembered chat alerts are forgotten after two days', () => {
  const notified: Notified = { old: NOW - 3 * 24 * 60 * MIN, recent: NOW - MIN };
  pruneNotified(notified, NOW);
  assert.deepEqual(Object.keys(notified), ['recent']);
});

test('a reader that has stopped is announced once, and again only after it reads and fails afresh', () => {
  const notified: Notified = {};
  const stopped = [{ id: 'acct', name: 'DHA-2 WhatsApp' }];
  const [alert] = alertsDue(input([], { stopped }), notified);
  assert.equal(alert.kind, 'reader-stopped');
  assert.match(alert.title, /DHA-2 WhatsApp is not being read/);
  assert.equal(alert.key, null, 'there is no chat to open: this is about the account');
  assert.deepEqual(alertsDue(input([], { stopped }), notified), [], 'still stopped is not news');
  // Reading again clears it, the way signing back in clears the sign-in alert.
  assert.deepEqual(alertsDue(input([], { reading: ['acct'] }), notified), []);
  assert.equal(kinds(alertsDue(input([], { stopped }), notified))[0], 'reader-stopped', 'it can stop again');
  const off = parseConfig({ settings: { alerts: { readerStopped: false } } }).config.settings;
  assert.deepEqual(alertsDue(input([], { stopped, settings: off }), {}), []);
});

test('an unhappy review is announced once, however Google rewords its age', () => {
  const notified: Notified = {};
  const unhappy = (minutes: number) => [{ accountId: 'g1', accountName: 'DHA-2 on Google', reviewer: 'A Reviewer', stars: 1, minutes }];
  const [alert] = alertsDue(input([], { unhappy: unhappy(12) }), notified);
  assert.equal(alert.kind, 'unhappy-review');
  assert.match(alert.title, /A Reviewer left a one-star review/);
  assert.match(alert.body, /DHA-2 on Google/);
  assert.match(alert.body, /12 min ago/);
  // The same review at the next read, with Google's wording moved on: not announced again.
  assert.deepEqual(alertsDue(input([], { unhappy: unhappy(47) }), notified), []);
  const off = parseConfig({ settings: { alerts: { unhappyReview: false } } }).config.settings;
  assert.deepEqual(alertsDue(input([], { unhappy: unhappy(5), settings: off }), {}), []);
});

test('four accounts that stopped reading are one alert, not four', () => {
  const stopped = ['a', 'b', 'c', 'd'].map((id) => ({ id, name: `Account ${id}` }));
  const shown = alertsDue(input([], { stopped }), {});
  assert.equal(shown.length, 1);
  assert.match(shown[0].title, /4 accounts are not being read/);
});

// ---- LC3 and LC4 (Phase 1): a page that did not load, or kept stopping, is announced once

test('a page failure says what it was, and is announced once per episode, never once per tick', () => {
  const notified: Notified = {};
  const stopped = [{ id: 'acct', name: 'F-11 WhatsApp', body: 'This PC could not reach the page for 5 minutes. Its customers are not being counted.' }];
  const [alert] = alertsDue(input([], { stopped }), notified);
  assert.equal(alert.kind, 'reader-stopped');
  assert.match(alert.title, /F-11 WhatsApp is not being read/);
  assert.equal(alert.body, stopped[0].body, 'its own words, not the three-failed-reads sentence');
  // The next ticks, with the account that read earlier in the run filtered the way main must filter it.
  const reading = readingIds(['acct'], new Set(), stopped);
  assert.deepEqual(reading, [], 'a stopped account is not "reading again", or it would be re-armed every tick');
  for (let tick = 0; tick < 5; tick++) assert.deepEqual(alertsDue(input([], { stopped, reading }), notified), [], 'not news');
  // A good read ends the episode; the next failure is news again.
  assert.deepEqual(readingIds(['acct'], new Set(), []), ['acct']);
  assert.deepEqual(alertsDue(input([], { reading: ['acct'] }), notified), []);
  assert.equal(alertsDue(input([], { stopped, reading }), notified).length, 1, 'a new episode alerts again');
});

test('the re-arming list leaves out accounts that are signed out as well as stopped', () => {
  assert.deepEqual(readingIds(['a', 'b', 'c'], new Set(['b']), [{ id: 'c' }]), ['a']);
});
