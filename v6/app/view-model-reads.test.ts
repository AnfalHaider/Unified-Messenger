// What the line says when this PC has not read an account on this run (Phase 1, honesty on screen). The scene is the
// drawing's: it is Friday 12:32 pm, this PC last read on Tuesday at 6:10 pm and was started two minutes ago. Invented data.
// Unknown is unknown: nothing is counted as current until a read has landed on this run, an old figure is dimmed under
// its date and never coloured, and "Nobody is waiting" / "All caught up" are said only about accounts that were read.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseConfig, type Config } from '../core/config.ts';
import { emptyResponseTimes } from '../core/response-times.ts';
import type { Snapshots } from '../core/snapshot.ts';
import type { ChatEntry } from '../core/chat-entry.ts';
import { newPageHealth, pageHealthConfig, pageStatus } from '../core/page-health.ts';
import { buildUiState, waitingQueue, type Context, type ReadFacts } from './view-model.ts';

process.env.TZ = 'America/New_York';

const MIN = 60_000, HOUR = 60 * MIN, DAY = 24 * HOUR;
const local = (y: number, m: number, d: number, h = 0, min = 0) => new Date(y, m - 1, d, h, min).getTime();
const NOW = local(2026, 12, 11, 12, 32); // Friday, inside opening hours
const TUE = local(2026, 12, 8, 18, 10);
const STARTED = NOW - 2 * MIN;
const CFG = pageHealthConfig();

const config: Config = parseConfig({
  accounts: [
    { id: 'f11', name: 'F-11 WhatsApp', channel: 'whatsapp', location: 'F-11', professional: true },
    { id: 'dha', name: 'DHA-2 WhatsApp', channel: 'whatsapp', location: 'DHA-2', professional: true },
  ],
  locations: [{ name: 'F-11' }, { name: 'DHA-2' }],
}).config;

const chat = (key: string, o: Partial<ChatEntry> = {}): ChatEntry => ({
  conversationKey: key, customerName: `Customer ${key}`, unread: 1, lastActivity: NOW - 20 * MIN, preview: 'hello, are you open today?', awaiting: true,
  lastMessageFromMe: false, contactPhone: '', hasLastMessage: true, lastMessageType: 'chat', lastCallOutcome: '', ...o,
});
const chats = (prefix: string, n: number, o: Partial<ChatEntry> = {}) => Array.from({ length: n }, (_, i) => chat(`${prefix}${i}@c.us`, o));

const facts = (o: Partial<ReadFacts> = {}): ReadFacts => ({
  startedAt: STARTED, beforeStart: TUE, firstReadAt: null, page: pageStatus(newPageHealth(), CFG, NOW), notReadySince: null,
  failAfterMs: CFG.failAfterMs, notReadyKind: null, loading: null, ...o,
});
const ctx = (reads: Record<string, ReadFacts>, o: Partial<Context> = {}): Context => ({
  now: NOW, route: 'line', visible: null, signedOut: new Set(), asleep: new Set(), modules: [], reads, ...o,
});
import { replyNote as replyNoteRaw } from './view-model.ts';
const replyNoteForTest = (x: { replies: number; before: number }) => replyNoteRaw(x.replies, x.before);
const build = (s: Snapshots, c: Context) => buildUiState(config, s, emptyResponseTimes(), {}, c);

/** F-11 read just now on this run; DHA-2 last read on Tuesday and not yet read on this run. */
const gap = (): [Snapshots, Context] => [
  { f11: { capturedAt: NOW - 20_000, chats: chats('a', 3) }, dha: { capturedAt: TUE, chats: chats('b', 12, { lastActivity: TUE - 30 * MIN }) } },
  ctx({ f11: facts({ firstReadAt: NOW - 20_000 }), dha: facts() }),
];

test('an account not read on this run is "as of", dimmed, never coloured, and counted nowhere', () => {
  const [s, c] = gap();
  const state = build(s, c);
  assert.equal(state.accountReads.f11.current, true);
  assert.equal(state.accountReads.dha.current, false);
  assert.equal(state.accountReads.dha.label, 'Reading now');
  assert.equal(state.accountReads.dha.asOf, 'As of Tue 6:10 pm');
  assert.equal(state.lines.All.total, 3, 'the 12 from Tuesday are not counted');
  assert.equal(state.lines.All.asOfTotal, 12);
  for (const r of state.lines.All.asOfRows) {
    assert.equal(r.tone, 'neutral', 'an old figure is never coloured late');
    assert.equal(r.asOf, 'As of Tue 6:10 pm');
    assert.equal(r.fill, 0);
  }
  assert.equal(state.queueTotal, 3);
  // The 3 are a floor while DHA-2 has not been read: the tile, the title and the pill all say so, in the drawing's words.
  assert.deepEqual([state.figures[0].value, state.figures[0].unit, state.figures[0].note], ['3+', 'so far', 'WhatsApp not read yet']);
  assert.equal(state.lines.All.title, 'At least 3 customers are waiting');
  assert.deepEqual([state.lines.All.countText, state.lines['F-11'].countText, state.lines['DHA-2'].countText], ['3+', '3', '—']);
});

test('nothing alerts on an account that has not been read on this run', () => {
  const [s] = gap();
  const rows = waitingQueue(config, s, {}, NOW, new Set(), new Set(['dha']));
  assert.equal(rows.filter((r) => r.accountId === 'dha').length, 0);
  assert.equal(rows.length, 3);
});

test('the title bar names the oldest read in the filter and how many are still reading; it follows the filter (A7)', () => {
  const [s, c] = gap();
  const all = build(s, c).lines;
  assert.equal(all.All.fresh.text, 'Oldest read Tue 6:10 pm · 1 reading now');
  assert.equal(all.All.fresh.ring, true);
  assert.equal(all['F-11'].fresh.text, 'Read 20 s ago', 'filtered to the account that was read, it is current');
  assert.equal(all['F-11'].fresh.ring, false);
  assert.equal(all['DHA-2'].fresh.text, 'Oldest read Tue 6:10 pm · 1 reading now', 'filtered to the stale one, it names it');
});

test('nothing read yet this run: "Reading now", never "Nobody is waiting" (board 9, state one)', () => {
  const s: Snapshots = { f11: { capturedAt: TUE, chats: [] }, dha: { capturedAt: TUE, chats: [] } };
  const state = build(s, ctx({ f11: facts(), dha: facts() }));
  assert.equal(state.lines.All.title, 'Reading now');
  assert.equal(state.lines.All.caught, null);
  assert.equal(state.lines.All.fresh.text, 'Oldest read Tue 6:10 pm · 2 reading now');
  assert.equal(state.figures.find((f) => f.label === 'Caught up')!.value, '—', 'no figure is better than 100');
});

test('every account read and the queue empty is "caught up", naming when (board 9, state two)', () => {
  const s: Snapshots = { f11: { capturedAt: NOW - 30_000, chats: [] }, dha: { capturedAt: NOW - 50_000, chats: [] } };
  const state = build(s, ctx({ f11: facts({ firstReadAt: NOW - 30_000 }), dha: facts({ firstReadAt: NOW - 50_000 }) }));
  assert.equal(state.lines.All.title, 'Nobody is waiting');
  assert.deepEqual(state.lines.All.caught, { title: 'All caught up', note: 'All 2 accounts were read at 12:31 pm.' });
  assert.equal(state.lines.All.fresh.text, 'Read 50 s ago');
});

test('some accounts not read: "Nobody is waiting in the accounts being read", "Not all caught up" (board 9, state three)', () => {
  const s: Snapshots = { f11: { capturedAt: NOW - 30_000, chats: [] }, dha: { capturedAt: TUE, chats: chats('b', 5) } };
  const state = build(s, ctx({ f11: facts({ firstReadAt: NOW - 30_000 }), dha: facts() }));
  assert.equal(state.lines.All.title, 'Nobody is waiting in the accounts being read');
  assert.equal(state.lines.All.caught?.title, 'Not all caught up');
  assert.match(state.lines.All.caught!.note, /1 account is not being read, so nothing is counted for it\./);
});

test('a location view equals its pill, and the filter runs before the cut of 60 (A2, A3)', () => {
  const s: Snapshots = {
    f11: { capturedAt: NOW - 10_000, chats: chats('a', 384) },
    dha: { capturedAt: NOW - 10_000, chats: chats('b', 12, { lastActivity: NOW - 3 * MIN }) },
  };
  const state = build(s, ctx({ f11: facts({ firstReadAt: NOW - 10_000 }), dha: facts({ firstReadAt: NOW - 10_000 }) }));
  const all = state.lines.All;
  assert.equal(all.total, 396);
  assert.equal(all.title, '396 customers are waiting');
  assert.equal(all.rows.length, 60);
  assert.equal(all.cut, 'Showing the longest 60 of 396. Choose a location above to see all of its own.');
  const dha = state.lines['DHA-2'];
  assert.equal(dha.total, 12, 'DHA-2 holds exactly 12, none of which is among the longest 60 of all');
  assert.equal(dha.rows.length, 12, 'and every one of them is drawn');
  assert.equal(dha.cut, null);
  assert.equal(state.queueByLocation['DHA-2'], 12, 'the pill says the same number');
  assert.equal(state.lines['F-11'].cut, 'Showing the longest 60 of 384.', 'a location view does not point at itself');
});

test('a count that is only part says "at least", has no "caught up", and withholds the percentage (A16)', () => {
  const s: Snapshots = { f11: { capturedAt: NOW - 5_000, chats: chats('a', 6) }, dha: { capturedAt: NOW - 5_000, chats: [] } };
  const state = build(s, ctx({ f11: facts({ firstReadAt: NOW - 5_000, loading: 'store-filling' }), dha: facts({ firstReadAt: NOW - 5_000 }) }));
  const all = state.lines.All;
  assert.equal(all.title, 'At least 6 customers are waiting');
  assert.equal(all.partial, true);
  assert.equal(all.fresh.text, 'First figures · WhatsApp still loading');
  assert.equal(all.fresh.ring, true);
  assert.equal(state.accountReads.f11.label, 'First figures, loading');
  const waiting = state.figures.find((f) => f.label === 'Waiting now')!;
  assert.deepEqual([waiting.value, waiting.unit, waiting.note], ['6+', 'so far', 'WhatsApp still loading']);
  const caught = state.figures.find((f) => f.label === 'Caught up')!;
  assert.deepEqual([caught.value, caught.note], ['—', 'Counted once WhatsApp has settled']);
  // Everywhere the loading account is counted, nothing says nobody is waiting; the other location, complete and empty, may.
  assert.doesNotMatch(JSON.stringify([state.lines.All, state.lines['F-11']]), /Nobody is waiting|All caught up/);
  assert.equal(state.lines['DHA-2'].title, 'Nobody is waiting', 'a location whose every account was read in full may say so');
});

test('first figures with nobody counted yet never read as "Nobody is waiting"', () => {
  const s: Snapshots = { f11: { capturedAt: NOW - 5_000, chats: [] }, dha: { capturedAt: NOW - 5_000, chats: [] } };
  const state = build(s, ctx({ f11: facts({ firstReadAt: NOW - 5_000, loading: 'saved-list' }), dha: facts({ firstReadAt: NOW - 5_000 }) }));
  assert.equal(state.lines.All.title, 'Nobody counted yet');
  assert.equal(state.lines.All.caught, null);
});

test('chats that did not say who wrote last: the reader works, a note says how many are not counted, and the count is "at least"', () => {
  const unknown = chats('u', 12, { lastMessageFromMe: null, awaiting: false, unread: 0 });
  const s: Snapshots = { f11: { capturedAt: NOW - 5_000, chats: [...chats('a', 5), ...unknown, ...chats('k', 697, { awaiting: false, unread: 0 })] }, dha: { capturedAt: NOW - 5_000, chats: [] } };
  const state = build(s, ctx({ f11: facts({ firstReadAt: NOW - 5_000 }), dha: facts({ firstReadAt: NOW - 5_000 }) }));
  const r = state.accountReads.f11;
  assert.equal(r.phase, 'current', 'under half: the reader is working');
  assert.equal(r.note, '12 of 714 chats are not counted yet: WhatsApp has not said who wrote last.');
  assert.equal(state.lines.All.title, 'At least 5 customers are waiting');
  assert.equal(state.lines.All.notCounted, 12);
});

test('one chat of one unknown is a note, never "Nobody is waiting"', () => {
  const s: Snapshots = { f11: { capturedAt: NOW - 5_000, chats: [chat('x@c.us', { lastMessageFromMe: null, awaiting: false, unread: 0 })] }, dha: { capturedAt: NOW - 5_000, chats: [] } };
  const state = build(s, ctx({ f11: facts({ firstReadAt: NOW - 5_000 }), dha: facts({ firstReadAt: NOW - 5_000 }) }));
  assert.equal(state.accountReads.f11.phase, 'current');
  assert.equal(state.accountReads.f11.note, '1 of 1 chats are not counted yet: WhatsApp has not said who wrote last.');
  assert.notEqual(state.lines.All.title, 'Nobody is waiting');
});

test('with no facts from main (a preview), an account that has a snapshot is current and nothing is dimmed', () => {
  const [s] = gap();
  const state = buildUiState(config, s, emptyResponseTimes(), {}, { now: NOW, route: 'line', visible: null, signedOut: new Set(), asleep: new Set(), modules: [] });
  assert.equal(state.accountReads.dha.current, true);
  assert.equal(state.lines.All.asOfTotal, 0);
  assert.equal(state.lines.All.total, 15);
});

test('a page that did not load is shown with the ladder, and its old figures stay dimmed', () => {
  const [s] = gap();
  const h = newPageHealth();
  h.episode = { kind: 'load', since: NOW - 3 * MIN, attempts: 1, nextReloadAt: NOW + MIN, declared: false, loaded: false, code: -105, reason: null };
  const state = build(s, ctx({ f11: facts({ firstReadAt: NOW - 20_000 }), dha: facts({ page: pageStatus(h, CFG, NOW) }) }));
  assert.equal(state.accountReads.dha.label, 'Page did not load, 3 min');
  assert.equal(state.accountReads.dha.warn, false);
  assert.equal(state.accountReads.dha.ring, true);
  assert.equal(state.lines.All.asOfTotal, 12);
});

test('a store not ready for N minutes is "Reader stopped" and warns; the account page names the cause', () => {
  const s: Snapshots = { f11: { capturedAt: NOW - 20_000, chats: chats('a', 3) }, dha: { capturedAt: TUE, chats: chats('b', 2) } };
  const state = build(s, ctx({ f11: facts({ firstReadAt: NOW - 20_000 }), dha: facts({ notReadySince: NOW - 6 * MIN, notReadyKind: 'store' }) }, { route: 'account-detail', visible: 'dha' }));
  assert.equal(state.accountReads.dha.label, 'Reader stopped');
  assert.equal(state.accountReads.dha.warn, true);
  const line = state.detail!.health[1];
  assert.equal(line.title, 'Reader stopped');
  assert.equal(line.tone, 'late');
  assert.equal(state.detail!.figures[0].tone, 'neutral', 'the figure on the page is as-of and not coloured');
});

test('an Instagram thread opened on the phone is listed apart, dated by its last sighting, counted and coloured nowhere (B8)', () => {
  const carried = (key: string, from: number): ChatEntry => chat(key, { awaiting: true, lastMessageFromMe: false, unread: 0, lastActivity: TUE - 30 * MIN, carriedFrom: from });
  const s: Snapshots = {
    f11: { capturedAt: NOW - 10_000, chats: [chat('a@c.us')] },
    dha: { capturedAt: NOW - 10_000, chats: [carried('ig1', TUE), carried('ig2', TUE), carried('ig3', NOW - 2 * HOUR)] },
  };
  const state = build(s, ctx({ f11: facts({ firstReadAt: NOW - 10_000 }), dha: facts({ firstReadAt: NOW - 10_000 }) }));
  const all = state.lines.All;
  assert.equal(all.total, 2, 'the counted line: one waiting plus the carry still inside the limit');
  assert.equal(all.openedTotal, 2);
  for (const r of all.openedRows) {
    assert.equal(r.opened, true);
    assert.equal(r.tone, 'neutral', 'never coloured');
    assert.equal(r.status, 'Answered on the phone? Not known since Tue 6:10 pm.');
  }
  assert.equal(state.lines['DHA-2'].openedTotal, 2, 'the group follows the location filter');
  assert.equal(state.lines['F-11'].openedTotal, 0);
  assert.equal(all.caught, null, 'something is counted, so there is no caught-up state to say');
});

test('every account read, nobody counted, but a thread was opened on the phone: not "All caught up"', () => {
  const s: Snapshots = {
    f11: { capturedAt: NOW - 10_000, chats: [] },
    dha: { capturedAt: NOW - 10_000, chats: [chat('ig1', { awaiting: true, lastMessageFromMe: false, unread: 0, lastActivity: TUE - 30 * MIN, carriedFrom: TUE })] },
  };
  const state = build(s, ctx({ f11: facts({ firstReadAt: NOW - 10_000 }), dha: facts({ firstReadAt: NOW - 10_000 }) }));
  assert.equal(state.lines.All.title, 'Nobody is waiting');
  assert.equal(state.lines.All.caught?.title, 'Not all caught up');
  assert.match(state.lines.All.caught!.note, /1 Instagram thread was opened on the phone\. Whether it was answered is not known\./);
});

// ---- Reports after a gap (B13–B16)

import type { DayRecord, History } from '../core/history.ts';
const dayRec = (daysAgo: number, watched: number | undefined, o: Partial<DayRecord> = {}): DayRecord => ({
  day: `2026-12-${String(11 - daysAgo).padStart(2, '0')}`, customersWrote: 10, wroteByHour: Array(24).fill(0), replies: 0, medianReplyMinutes: null,
  repliesWithinTarget: 0, targetMinutes: 15, waitingOverADay: null, waitingOverADayAtFirstRead: null, reopened: 0, missedCalls: 0,
  ...(watched === undefined ? {} : { watchedMinutes: watched }), ...o,
} as DayRecord);
const reportsState = (history: History, times = emptyResponseTimes()) => {
  const s: Snapshots = { f11: { capturedAt: NOW - 10_000, chats: [] }, dha: { capturedAt: NOW - 10_000, chats: [] } };
  const c = ctx({ f11: facts({ firstReadAt: NOW - 10_000 }), dha: facts({ firstReadAt: NOW - 10_000 }) }, { route: 'reports', history });
  return buildUiState(config, s, times, {}, c).reports!;
};
const hist = (days: DayRecord[]): History => ({ f11: { watchStart: NOW - 30 * DAY, days, seen: {} } });

test('B13–B14: the seven days after a gap say which were recorded, and the sentence agrees with the chart', () => {
  // Fri 11 is today; Thu 10 and Wed 9 not recorded; Tue 8 recorded; Mon 7 partly (35 min); Sun 6 and Sat 5 recorded.
  const view = reportsState(hist([dayRec(6, 300), dayRec(5, 300), dayRec(4, 35), dayRec(3, 300), dayRec(0, 20)]));
  const week = view.ranges.week;
  assert.deepEqual(week.dayStates.map((d) => d.state), ['recorded', 'recorded', 'partly', 'recorded', 'none', 'none', 'partly']);
  assert.equal(week.coverageLead, 'Recorded 3 of 7 days');
  assert.match(week.coverageFull, /^Recorded 3 of 7 days on this PC: Sat, Sun, Tue\. Partly: Mon 35 min, Fri 20 min\. Not recorded: Wed, Thu\. All 2 accounts, opening hours /);
  assert.match(week.summary, /Of the 3 recorded days/);
  assert.match(week.summary, /Wednesday and Thursday were not recorded, and Monday and Friday only in part, so this is not the whole week\./);
  assert.equal(week.report.daysRecorded, 3);
  assert.deepEqual(week.dayStates.filter((d) => d.state === 'recorded').length, week.report.coverage.recorded.length, 'sentence and chart count the same days');
});

test('B15: no arrow without equal coverage, and the sentence says how many days the earlier range had', () => {
  const prev = [7, 8, 9, 10, 11].map((n) => { const d = new Date(2026, 11, 11 - n); return dayRec(0, 300, { day: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`, customersWrote: 20 }); });
  const view = reportsState(hist([dayRec(6, 300), dayRec(5, 300), dayRec(3, 300), ...prev]));
  const customers = view.ranges.week.facts.find((f) => f.label === 'Customers who wrote')!;
  assert.equal(customers.note, 'Not comparable with last week: it recorded 5 of 7 days, this week 3.');
  assert.equal(view.ranges.week.notComparable, 'Not comparable with last week: it recorded 5 of 7 days, this week 3.');
  const same = reportsState(hist([dayRec(6, 300), dayRec(5, 300), dayRec(3, 300), dayRec(0, 300), ...prev.slice(0, 4)]));
  assert.equal(same.ranges.week.notComparable, null, 'with four recorded days either side, the comparison is allowed');
});

test('B16: Reply times says it counts opening hours, leaves out closing messages, and names the replies measured before 6.4', () => {
  const times = emptyResponseTimes();
  (times.samples.f11 ??= []).push({ answeredAt: local(2026, 12, 5, 13), minutes: 40 }, { answeredAt: local(2026, 12, 5, 14), minutes: 5 });
  const view = reportsState(hist([dayRec(6, 300), dayRec(5, 300), dayRec(3, 300)]), times);
  const text = view.ranges.week.replyCoverage;
  assert.match(text, /Timed in opening hours \(.+\), closing messages such as “ok thanks” not counted\./);
  assert.match(text, /2 replies on Sat were measured before 6\.4 by the old rule \(wall-clock minutes, closers counted\), kept and not in Today\./);
  const today = view.ranges.today.report.totals;
  assert.equal(today.replies, 0, 'and none of them is in Today');
});

// ---- The morning digest after a gap (B18, A13)

const digestState = (s: Snapshots, c: Context, history: History) => buildUiState(config, s, emptyResponseTimes(), {}, { ...c, route: 'digest', history }).digest!;

test('B18: the digest is titled with its age, dates its owed list, and does not know who wrote since', () => {
  const [s, c] = gap();
  const d = digestState(s, c, hist([dayRec(6, 300), dayRec(5, 300), dayRec(3, 300)]));
  assert.match(d.title, /^Good afternoon: the app has not read WhatsApp since Tuesday$/);
  assert.equal(d.stale?.asOf, 'Tue 6:10 pm');
  assert.match(d.summary, /^These customers were waiting at Tue 6:10 pm, the last time this PC read WhatsApp\. They may have been answered since/);
  assert.ok(d.owed.length > 0 && d.owed.every((o) => o.asOf), 'every owed row is from the earlier read, and is dimmed');
  assert.equal(d.sinceKnown, false);
  assert.doesNotMatch(d.title + d.summary, /still owed a reply|Answer the/, 'it never says they are still owed');
});

test('B18: the last recorded days carry their breaks, and yesterday is not reported as 0% when nobody watched it', () => {
  const [s, c] = gap();
  const d = digestState(s, c, hist([dayRec(6, 300), dayRec(5, 300), dayRec(3, 300)]));
  assert.equal(d.recentLabel, 'The last recorded days');
  assert.equal(d.recentNote, 'Wednesday and Thursday were not recorded: the app did not run.');
  assert.ok(d.yesterday.every((y) => y.trend.length === 14 && y.trend.slice(-2).every((v) => v === null)), 'the trend keeps its gaps as nulls');
});

test('once every account has been read on this run the digest is about now again, and says who wrote since', () => {
  const s: Snapshots = { f11: { capturedAt: NOW - 10_000, chats: chats('a', 2, { lastActivity: local(2026, 12, 10, 20) }) }, dha: { capturedAt: NOW - 10_000, chats: [] } };
  const c = ctx({ f11: facts({ firstReadAt: NOW - 10_000 }), dha: facts({ firstReadAt: NOW - 10_000 }) });
  const d = digestState(s, c, hist([dayRec(1, 300), dayRec(2, 300)]));
  assert.equal(d.stale, null);
  assert.equal(d.sinceKnown, true);
  assert.equal(d.recentLabel, 'Yesterday, by location');
  assert.ok(d.owed.every((o) => !o.asOf));
});

import { supportCoverage } from './view-model.ts';
test('B17: the support report and Reports say the same about the days', () => {
  const history = hist([dayRec(6, 300), dayRec(5, 300), dayRec(4, 35), dayRec(3, 300), dayRec(0, 20)]);
  const lines = supportCoverage(config, history, emptyResponseTimes(), { f11: { capturedAt: TUE, chats: [] }, dha: { capturedAt: NOW - 10_000, chats: [] } }, new Set(['dha']), NOW);
  assert.equal(lines[0], 'Days: recorded 3 (Sat, Sun, Tue) · partly 2 (Mon 35 min, Fri 20 min) · not recorded 2 (Wed, Thu)');
  assert.equal(lines[1], 'Accounts: 2 have a reader, of 2 · 1 read since this start · 0 have no reader yet');
  assert.match(lines[2], /^Oldest read: Tue 18:10 \(F-11 WhatsApp\) · newest: Fri 12:31$/);
  assert.match(lines[3], /^Counted: opening hours .* · closing messages excluded · Instagram reply times not measured$/);
  const reports = reportsState(history);
  assert.equal(reports.ranges.week.report.coverage.recorded.length, 3, 'the same three recorded days as the sentence on Reports');
});

test('B28: a digest taken from first figures never states a count without "at least", and does not know who wrote since', () => {
  const s: Snapshots = { f11: { capturedAt: NOW - 10_000, chats: chats('a', 3, { lastActivity: local(2026, 12, 10, 20) }) }, dha: { capturedAt: NOW - 10_000, chats: [] } };
  const c = ctx({ f11: facts({ firstReadAt: NOW - 10_000, loading: 'store-filling' }), dha: facts({ firstReadAt: NOW - 10_000 }) });
  const d = digestState(s, c, hist([dayRec(1, 300)]));
  assert.match(d.title, /^Good afternoon\. At least 3 customers are still owed a reply\.$/);
  assert.equal(d.sinceKnown, false);
  assert.match(d.summary, /will go up/);
  assert.doesNotMatch(d.title, /^Good afternoon\. 3 /);
});

test('a page that has loaded but has not been read is "Not read yet", never "Page did not load"; at N it is Reader stopped', () => {
  const [s] = gap();
  const at = (minutes: number) => {
    const h = newPageHealth();
    h.episode = { kind: 'load', since: NOW - minutes * MIN, attempts: 1, nextReloadAt: null, declared: minutes >= 5, loaded: true, code: -105, reason: null };
    return build(s, ctx({ f11: facts({ firstReadAt: NOW - 20_000 }), dha: facts({ page: pageStatus(h, CFG, NOW) }) })).accountReads.dha;
  };
  const counting = at(3);
  assert.equal(counting.label, 'Not read yet, 3 min');
  assert.match(counting.detail, /^The page has loaded, and the app has not had a read from it yet\. The app asks again at every read, once a minute at the default\. After 5 minutes without one this counts as a failure, and you are told\.$/);
  assert.equal(counting.warn, false);
  const failed = at(6);
  assert.equal(failed.label, 'Reader stopped');
  assert.match(failed.detail, /^Its page loaded but has not been read for 6 minutes, so its customers are not being counted\./);
  assert.equal(failed.warn, true);
});

test('Design ruling 6: the arrow carries its basis, and a day from before 6.4 is marked in the panel', () => {
  const prev = [7, 8, 9, 10].map((n) => { const d = new Date(2026, 11, 11 - n); return dayRec(0, 300, { day: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}` }); });
  const view = reportsState(hist([dayRec(6, 300), dayRec(5, 300), dayRec(3, 300), dayRec(0, 300), ...prev]));
  const customers = view.ranges.week.facts.find((f) => f.label === 'Customers who wrote')!;
  assert.match(customers.note, /, 4 recorded days each$/);
  assert.doesNotMatch(view.ranges.week.summary, /null|undefined/, 'a missing figure is left out of the sentence, never printed');
  assert.match(view.ranges.week.summary, /(^| )(Median first reply|Lowest|Of the)/);
  const old = reportsState(hist([dayRec(6, undefined), dayRec(5, 300)]));
  const labels = old.ranges.week.dayStates.map((d) => d.label);
  assert.ok(labels.includes('Recorded · before 6.4') && labels.includes('Recorded'), 'only the day with no watched time is marked');
});

test('at volume the lanes and the channel split say the whole queue, never the 60 drawn rows (QA-R20-5)', () => {
  const s: Snapshots = {
    f11: { capturedAt: NOW - 10_000, chats: chats('a', 384) },
    dha: { capturedAt: NOW - 10_000, chats: chats('b', 12, { lastActivity: NOW - 3 * MIN }) },
  };
  const state = build(s, ctx({ f11: facts({ firstReadAt: NOW - 10_000 }), dha: facts({ firstReadAt: NOW - 10_000 }) }));
  const all = state.lines.All;
  assert.equal(all.rows.length, 60);
  assert.deepEqual(all.channelCounts.map((c) => [c.channel, c.count]), [['whatsapp', 396]]);
  assert.equal(all.laneStats['F-11'].total, 384);
  assert.equal(all.laneStats['DHA-2'].total, 12, 'DHA-2 has none among the longest 60 and is still not "nobody waiting"');
  assert.equal(all.laneStats['DHA-2'].current, 1);
  assert.equal(all.laneStats['F-11'].late, state.lines['F-11'].late);
});

test('a lane is "not read yet" from the view model\'s current count, and nothing read with an empty old queue has no chart to draw (QA-R20-3)', () => {
  const s: Snapshots = { f11: { capturedAt: NOW - 5_000, chats: chats('a', 2) }, dha: { capturedAt: TUE, chats: [] } };
  const state = build(s, ctx({ f11: facts({ firstReadAt: NOW - 5_000 }), dha: facts() }));
  assert.equal(state.lines.All.laneStats['DHA-2'].accounts, 1);
  assert.equal(state.lines.All.laneStats['DHA-2'].current, 0, 'no read from this run');
  assert.equal(state.lines.All.laneStats['F-11'].current, 1);
  const none = build({ f11: { capturedAt: TUE, chats: [] }, dha: { capturedAt: TUE, chats: [] } }, ctx({ f11: facts(), dha: facts() }));
  assert.equal(none.lines.All.current, 0);
  assert.equal(none.lines.All.asOfTotal, 0);
  assert.equal(none.lines.All.lastReadWhen, 'Tue 6:10 pm');
});

test('the Median first reply note says how its replies were timed: before 6.4, a mix, or in opening hours (ruling 10)', () => {
  const old = (replies: number, before: number) => ({ replies, before });
  assert.equal(replyNoteForTest(old(5, 5)), '5 replies measured before 6.4');
  assert.equal(replyNoteForTest(old(5, 2)), '5 replies, 2 of them measured before 6.4');
  assert.equal(replyNoteForTest(old(5, 0)), '5 replies measured in opening hours');
  assert.equal(replyNoteForTest(old(1, 1)), '1 reply measured before 6.4');
});

test('a lane counts its older readings and its dates from the whole list, not the 60 drawn, and a signed-out account is in neither (C1, C3)', () => {
  const s: Snapshots = { f11: { capturedAt: NOW - 20_000, chats: chats('a', 3) }, dha: { capturedAt: TUE, chats: chats('b', 80, { lastActivity: TUE - 30 * MIN }) } };
  const state = build(s, ctx({ f11: facts({ firstReadAt: NOW - 20_000 }), dha: facts() }));
  assert.equal(state.lines.All.asOfRows.length, 60);
  assert.equal(state.lines.All.asOfTotal, 80);
  assert.equal(state.lines.All.laneStats['DHA-2'].asOf, 80, 'the lane says 80, not the 60 drawn');
  assert.deepEqual(state.lines.All.laneStats['DHA-2'].asOfWhen, ['Tue 6:10 pm']);
  assert.equal(state.lines['DHA-2'].asOfTotal, 80, 'and the Accounts label reads the same figure');
  const signedOut = build(s, ctx({ f11: facts({ firstReadAt: NOW - 20_000 }), dha: facts() }, { signedOut: new Set(['dha']) }));
  assert.equal(signedOut.accounts.find((a) => a.id === 'dha')!.asOfWaiting, null, 'a signed-out account carries no old figure');
  assert.equal(signedOut.lines.All.asOfTotal, 0);
});

test('one clock: a reader that has only just started failing is "Not reading" in ink and not in Needs you; after N minutes it is told (Design ruling 13)', () => {
  const mod = { id: 'whatsapp', name: 'WhatsApp', ok: 0, failed: 2, lastOkAt: null, lastError: 'scan returned nothing usable' };
  const snaps: Snapshots = { f11: { capturedAt: TUE, chats: [] }, dha: { capturedAt: TUE, chats: [] } };
  const at = (minutes: number) => build(snaps, ctx({
    f11: facts({ notReadySince: NOW - minutes * MIN, notReadyKind: 'page' }), dha: facts({ notReadySince: NOW - minutes * MIN, notReadyKind: 'page' }),
  }, { modules: [mod] })).modules[0];
  assert.deepEqual([at(2).status, at(2).tone], ['Not reading', 'neutral'], 'a fact, not an alarm: Needs you lists only late and due');
  assert.deepEqual([at(6).status, at(6).tone], ['Not reading', 'late'], 'after N minutes it is told');
});

test('D10: the digest tells a day the app did not run from a day it ran for only part of, and "0 min" is "under 1 min"', () => {
  const [s, c] = gap();
  // Tue 8 recorded; Wed 9 watched for 20 minutes only; Thu 10 not at all.
  const d = digestState(s, c, hist([dayRec(6, 300), dayRec(5, 300), dayRec(3, 300), dayRec(2, 20)]));
  assert.equal(d.recentNote, 'Thursday was not recorded: the app did not run. Wednesday was recorded only in part.');
  const none = digestState(s, c, hist([dayRec(6, 300), dayRec(5, 300), dayRec(3, 300)]));
  assert.equal(none.recentNote, 'Wednesday and Thursday were not recorded: the app did not run.', 'days nobody watched read as before');
  const under = digestState(s, c, hist([dayRec(6, 300), dayRec(5, 300), dayRec(3, 300), dayRec(2, 0)]));
  assert.equal(under.recentNote, 'Thursday was not recorded: the app did not run. Wednesday was recorded only in part.');
  const week = reportsState(hist([dayRec(6, 300), dayRec(5, 300), dayRec(4, 0), dayRec(3, 300)])).ranges.week;
  assert.ok(!/\b0 min\b/.test(week.coverageFull + week.dayStates.map((x) => x.label).join(' ')), 'never "0 min"');
  assert.match(week.coverageFull, /Mon under 1 min/);
});

test('the digest title names the date when the last read is a week or more back, and the weekday only within the week', () => {
  const [s, c] = gap();
  const within = digestState(s, c, hist([dayRec(6, 300), dayRec(5, 300), dayRec(3, 300)]));
  assert.match(within.title, /since Tuesday$/);
  // The same gap with the earlier read eight days back: a bare weekday would name the wrong one.
  const old = { ...s, dha: { ...s.dha, capturedAt: TUE - 7 * DAY } };
  const d = digestState(old, c, hist([dayRec(6, 300), dayRec(5, 300), dayRec(3, 300)]));
  assert.match(d.title, /since Tue 1 Dec$/);
});
