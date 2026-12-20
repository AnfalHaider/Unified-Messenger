// Reports read the day records and the measured replies. Pinned to New York, like history.test.ts, so day keys
// are exercised in a zone with clock changes rather than passing vacuously at UTC+5.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { dayKey, type DayRecord, type History } from './history.ts';
import { buildReport, REPLY_BANDS, reportCsv, weekEnding, weeklyDue, type ReportAccount } from './report.ts';
import { emptyResponseTimes, type ResponseTimes } from './response-times.ts';

process.env.TZ = 'America/New_York';

const MIN = 60_000, HOUR = 60 * MIN;
const local = (y: number, m: number, d: number, h = 12) => new Date(y, m - 1, d, h).getTime();
const NOW = local(2026, 9, 14, 15); // a Monday

const accounts: ReportAccount[] = [
  { id: 'wa-f', name: 'F WhatsApp', location: 'F', targetMinutes: 15 },
  { id: 'ig-f', name: 'F Instagram', location: 'F', targetMinutes: 15 },
  { id: 'wa-d', name: 'D WhatsApp', location: 'D', targetMinutes: 30 },
];

const day = (at: number, o: Partial<DayRecord> = {}): DayRecord => ({
  day: dayKey(at), customersWrote: 0, wroteByHour: Array(24).fill(0), replies: 0, medianReplyMinutes: null,
  repliesWithinTarget: 0, targetMinutes: 15, waitingOverADayAtFirstRead: null, reopened: 0, missedCalls: 0, ...o,
});
const account = (days: DayRecord[], watchStart = local(2026, 8, 1)) => ({ watchStart, days, seen: {} });
const reply = (times: ResponseTimes, id: string, at: number, minutes: number) => ((times.samples[id] ??= []).push({ answeredAt: at, minutes }));

test('the zone really is applied', () => {
  assert.equal(new Date(NOW).getTimezoneOffset(), 240);
});

test('nothing recorded says so, instead of reporting zeroes as a quiet week', () => {
  const r = buildReport({}, emptyResponseTimes(), accounts, 7, NOW);
  assert.equal(r.hasData, false);
  assert.equal(r.totals.onTimePercent, null);
  assert.equal(r.totals.medianMinutes, null);
  assert.equal(r.days.length, 7);
});

test('a range covers whole local days ending today, oldest first', () => {
  const r = buildReport({}, emptyResponseTimes(), accounts, 7, NOW);
  assert.deepEqual([r.days[0].day, r.days[6].day], ['2026-09-08', '2026-09-14']);
  assert.deepEqual(buildReport({}, emptyResponseTimes(), accounts, 1, NOW).days.map((d) => d.day), ['2026-09-14']);
});

test('reply figures come from the replies measured in the range, each against its own account\'s target', () => {
  const times = emptyResponseTimes();
  reply(times, 'wa-f', NOW - HOUR, 10);        // within 15
  reply(times, 'ig-f', NOW - 2 * HOUR, 20);    // past 15
  reply(times, 'wa-d', NOW - 3 * HOUR, 20);    // within 30
  reply(times, 'wa-d', local(2026, 9, 1), 5);  // before the range
  const r = buildReport({}, times, accounts, 7, NOW);
  assert.deepEqual([r.totals.replies, r.totals.withinTarget, r.totals.medianMinutes, r.totals.onTimePercent], [3, 2, 20, 67]);
  assert.equal(r.hasData, true);
});

test('customers, reopened and missed calls add up across accounts and days; the backlog is the latest morning\'s', () => {
  const history: History = {
    'wa-f': account([day(local(2026, 9, 13), { customersWrote: 5, reopened: 1, missedCalls: 2, waitingOverADayAtFirstRead: 9 }), day(NOW, { customersWrote: 3, waitingOverADayAtFirstRead: 7 })]),
    'wa-d': account([day(NOW, { customersWrote: 2, reopened: 2, waitingOverADayAtFirstRead: 4 })]),
    'gone': account([day(NOW, { customersWrote: 100 })]),
  };
  const r = buildReport(history, emptyResponseTimes(), accounts, 7, NOW);
  assert.deepEqual([r.totals.customersWrote, r.totals.reopened, r.totals.missedCalls, r.totals.waitingOverADay], [10, 3, 2, 11]);
  assert.deepEqual(r.days.map((d) => d.waitingOverADay).slice(-2), [9, 11]);
  assert.equal(r.days[0].waitingOverADay, null, 'a day with no morning read is a gap');
});

test('the previous period is the same length just before, for "up" or "down" notes', () => {
  const times = emptyResponseTimes();
  reply(times, 'wa-f', local(2026, 9, 3), 30);
  reply(times, 'wa-f', local(2026, 9, 12), 5);
  const history: History = { 'wa-f': account([day(local(2026, 9, 3), { customersWrote: 4 }), day(local(2026, 9, 12), { customersWrote: 6 })]) };
  const r = buildReport(history, times, accounts, 7, NOW);
  assert.deepEqual([r.totals.customersWrote, r.totals.onTimePercent], [6, 100]);
  assert.deepEqual([r.previous.customersWrote, r.previous.onTimePercent], [4, 0]);
});

test('by location, on time per day with gaps where nothing was answered', () => {
  const times = emptyResponseTimes();
  reply(times, 'wa-f', NOW - HOUR, 10);
  reply(times, 'ig-f', NOW - HOUR, 40);
  reply(times, 'wa-d', local(2026, 9, 13), 10);
  const r = buildReport({}, times, accounts, 7, NOW);
  const f = r.byLocation.find((l) => l.name === 'F')!;
  assert.deepEqual([f.replies, f.onTimePercent, f.daily.at(-1), f.daily.at(-2)], [2, 50, 50, null]);
  assert.deepEqual(r.byLocation.map((l) => l.name), ['F', 'D']);
});

test('by account, the busiest first, with the slowest one in ten', () => {
  const times = emptyResponseTimes();
  for (const m of [1, 2, 3, 4, 5, 6, 7, 8, 9, 50]) reply(times, 'wa-d', NOW - HOUR, m);
  reply(times, 'ig-f', NOW - HOUR, 12);
  const r = buildReport({}, times, accounts, 7, NOW);
  assert.deepEqual(r.byAccount.map((a) => [a.id, a.replies, a.medianMinutes, a.p90Minutes]), [['wa-d', 10, 5, 9], ['ig-f', 1, 12, 12], ['wa-f', 0, null, null]]);
});

test('replies fall into the time bands, the last band open-ended', () => {
  const times = emptyResponseTimes();
  for (const m of [0.5, 5, 7, 14.9, 16, 45, 90, 500]) reply(times, 'wa-f', NOW - HOUR, m);
  const r = buildReport({}, times, accounts, 7, NOW);
  assert.deepEqual(r.bands.map(([, n]) => n), [2, 1, 1, 1, 1, 1, 1]);
  assert.equal(r.bands.length, REPLY_BANDS.length);
});

test('busy hours average each weekday over the recorded days, Monday first', () => {
  const byHour = (h: number, n: number) => Array.from({ length: 24 }, (_, i) => (i === h ? n : 0));
  const history: History = {
    'wa-f': account([day(local(2026, 9, 7), { wroteByHour: byHour(13, 4) }), day(NOW, { wroteByHour: byHour(13, 2) })]),
    'wa-d': account([day(NOW, { wroteByHour: byHour(13, 4) })]),
  };
  const r = buildReport(history, emptyResponseTimes(), accounts, 30, NOW);
  // Two Mondays recorded: (4 + (2 + 4)) / 2.
  assert.equal(r.busy[0][13], 5);
  assert.equal(r.busy[6][13], 0);
});

test('the report says from when it knows, so a short history is not read as a full range', () => {
  const history: History = { 'wa-f': account([day(NOW)], local(2026, 9, 12, 9)) };
  const r = buildReport(history, emptyResponseTimes(), accounts, 30, NOW);
  assert.equal(r.recordingSince, local(2026, 9, 12, 9));
  assert.equal(r.daysRecorded, 1, 'one day has a record, not the three calendar days since recording began');
});

test('missed calls per location, day by day', () => {
  const history: History = {
    'wa-f': account([day(local(2026, 9, 13), { missedCalls: 2 }), day(NOW, { missedCalls: 1 })]),
    'ig-f': account([day(NOW, { missedCalls: 1 })]),
    'wa-d': account([day(NOW, { missedCalls: 4 })]),
  };
  const r = buildReport(history, emptyResponseTimes(), accounts, 7, NOW);
  const f = r.byLocation.find((l) => l.name === 'F')!;
  assert.deepEqual([f.missedCalls, f.missedDaily.slice(-2)], [4, [2, 2]]);
  assert.equal(r.byLocation.find((l) => l.name === 'D')!.missedCalls, 4);
});

test('a week runs Monday to Sunday: this week ends today, last week ends on the Sunday before', () => {
  // NOW is Monday 14 September.
  assert.equal(dayKey(weekEnding(NOW, 'this')), '2026-09-14');
  assert.equal(dayKey(weekEnding(NOW, 'last')), '2026-09-13');
  const sunday = local(2026, 9, 20, 18);
  assert.equal(dayKey(weekEnding(sunday, 'this')), '2026-09-20');
  assert.equal(dayKey(weekEnding(sunday, 'last')), '2026-09-13');
  assert.equal(buildReport({}, emptyResponseTimes(), accounts, 7, weekEnding(NOW, 'last')).days[0].day, '2026-09-07');
});

test('last week\'s PDF is due from Monday 10 am, once per week, and never before', () => {
  assert.equal(weeklyDue(local(2026, 9, 14, 9), null), null);
  assert.equal(weeklyDue(local(2026, 9, 14, 10), null), '2026-09-07');
  assert.equal(weeklyDue(local(2026, 9, 16, 15), null), '2026-09-07', 'a PC off on Monday saves it on Wednesday');
  assert.equal(weeklyDue(local(2026, 9, 16, 15), '2026-09-07'), null);
  assert.equal(weeklyDue(local(2026, 9, 21, 11), '2026-09-07'), '2026-09-14');
});

test('the CSV has one row per account per recorded day, figures only, safely quoted', () => {
  const quoted: ReportAccount[] = [{ id: 'wa-f', name: 'Front desk, "main"', location: 'F', targetMinutes: 15 }, accounts[2]];
  const history: History = {
    'wa-f': account([day(local(2026, 9, 6), { customersWrote: 9 }), day(local(2026, 9, 13), { customersWrote: 5, replies: 4, repliesWithinTarget: 3, medianReplyMinutes: 12.5, reopened: 1, missedCalls: 2, waitingOverADayAtFirstRead: 3 })]),
    'wa-d': account([day(NOW, { customersWrote: 2 })]),
  };
  const lines = reportCsv(history, quoted, 7, NOW).trimEnd().split('\r\n');
  assert.equal(lines[0], 'Date,Account,Location,Customers who wrote,First replies,Within target,Median first reply (min),Reopened,Missed calls,Waiting over a day at first read,Day,Minutes watched');
  assert.deepEqual(lines.slice(1), [
    '2026-09-13,"Front desk, ""main""",F,5,4,3,12.5,1,2,3,Recorded,',
    '2026-09-14,D WhatsApp,D,2,0,0,,0,0,,Recorded,',
  ]);
});

test('reply times can reach back before the day records begin, and the report says from when each does', () => {
  const history: History = { 'wa-f': account([day(NOW)], local(2026, 9, 13, 9)) };
  const times = emptyResponseTimes();
  reply(times, 'wa-f', local(2026, 9, 9), 12);   // imported from before recording began
  reply(times, 'wa-d', local(2026, 8, 1), 12);   // outside the range: not what this range covers
  const r = buildReport(history, times, accounts, 7, NOW);
  assert.equal(r.recordingSince, local(2026, 9, 13, 9));
  assert.equal(r.repliesSince, local(2026, 9, 9));
});

// ---- Phase 1 (FG1-FG7): which days this PC watched, and what a report may say about the rest

const ago = (n: number, h = 12) => local(2026, 9, 14 - n, h);
const watched = (n: number, minutes: number, o: Partial<DayRecord> = {}) => day(ago(n), { watchedMinutes: minutes, customersWrote: 10, ...o });
/** The README's week: -1, -2, -3 recorded; -4, -5, -7 absent; -6 partly (35 min). */
const gapWeek = (): History => ({ 'wa-f': account([watched(1, 300), watched(2, 240), watched(3, 61), watched(6, 35)]) });

test('A4: a day is recorded at an hour of opening hours watched (exactly 60 is, 59 is not), partly below, not recorded with no record', () => {
  const r = buildReport(gapWeek(), emptyResponseTimes(), accounts, 7, NOW);
  const byDay = Object.fromEntries(r.days.map((d) => [d.day, d.state]));
  assert.deepEqual(byDay, { '2026-09-08': 'partly', '2026-09-09': 'none', '2026-09-10': 'none', '2026-09-11': 'recorded', '2026-09-12': 'recorded', '2026-09-13': 'recorded', '2026-09-14': 'none' });
  assert.equal(r.daysRecorded, 3);
  assert.deepEqual(r.coverage.partly, [{ day: '2026-09-08', minutes: 35 }]);
  assert.deepEqual(r.coverage.notRecorded, ['2026-09-09', '2026-09-10', '2026-09-14']);
  const edge = buildReport({ 'wa-f': account([watched(1, 60), watched(2, 59)]) }, emptyResponseTimes(), accounts, 7, NOW);
  assert.deepEqual(edge.days.slice(4, 6).map((d) => d.state), ['partly', 'recorded']);
});

test('A4: a day nobody watched has no figure, never a 0%', () => {
  const times = emptyResponseTimes();
  reply(times, 'wa-f', ago(1), 10);
  const r = buildReport(gapWeek(), times, accounts, 7, NOW);
  const gap = r.days.find((d) => d.day === '2026-09-10')!;
  assert.deepEqual([gap.state, gap.onTimePercent, gap.replies, gap.customersWrote], ['none', null, 0, 0]);
});

test('A9: the figures cover the recorded days only; a partly recorded day shows its figure and is not counted', () => {
  const times = emptyResponseTimes();
  reply(times, 'wa-f', ago(1), 10);   // recorded, within
  reply(times, 'wa-f', ago(2), 40);   // recorded, late
  reply(times, 'wa-f', ago(6), 5);    // partly recorded: not counted
  const r = buildReport(gapWeek(), times, accounts, 7, NOW);
  assert.deepEqual([r.totals.replies, r.totals.onTimePercent], [2, 50]);
  assert.equal(r.totals.customersWrote, 30, 'three recorded days of 10, not the partly one');
  assert.equal(r.days.find((d) => d.day === '2026-09-08')!.replies, 1, 'but the partly day still shows what it measured');
});

test('A10: arrows only when this and the earlier range were recorded for the same number of days', () => {
  const unequal = buildReport({ 'wa-f': account([watched(1, 300), watched(2, 300), watched(3, 300), ...[8, 9, 10, 11, 12].map((n) => watched(n, 300))]) }, emptyResponseTimes(), accounts, 7, NOW);
  assert.deepEqual([unequal.daysRecorded, unequal.coverage.previousRecorded, unequal.coverage.comparable], [3, 5, false]);
  const equal = buildReport({ 'wa-f': account([watched(1, 300), watched(2, 300), watched(8, 300), watched(9, 300)]) }, emptyResponseTimes(), accounts, 7, NOW);
  assert.deepEqual([equal.daysRecorded, equal.coverage.previousRecorded, equal.coverage.comparable], [2, 2, true]);
  const none = buildReport({}, emptyResponseTimes(), accounts, 7, NOW);
  assert.equal(none.coverage.comparable, false, 'nothing recorded is not comparable with nothing');
});

test('A11/FG5: Today counts today so far, even when partly recorded, and never a reply measured before 6.4', () => {
  const history: History = { 'wa-f': account([watched(0, 20, { customersWrote: 4 })]) };
  const times = emptyResponseTimes();
  (times.samples['wa-f'] ??= []).push({ answeredAt: NOW - HOUR, minutes: 8, inHours: true }, { answeredAt: NOW - 2 * HOUR, minutes: 99 });
  const today = buildReport(history, times, accounts, 1, NOW);
  assert.deepEqual([today.totals.customersWrote, today.totals.replies, today.totals.medianMinutes], [4, 1, 8]);
  const week = buildReport({ 'wa-f': account([watched(0, 300, { customersWrote: 4 })]) }, times, accounts, 7, NOW);
  assert.equal(week.totals.replies, 2, 'the seven days keep the old measurement, labelled');
  assert.deepEqual(week.coverage.measuredBefore64, [{ day: '2026-09-14', replies: 1 }]);
});

test('A12/FG6: an Instagram account is not measured, and says so rather than showing 0 replies', () => {
  const ig: ReportAccount[] = [...accounts, { id: 'ig-x', name: 'X Instagram', location: 'F', targetMinutes: 15, channel: 'instagram' }];
  const r = buildReport(gapWeek(), emptyResponseTimes(), ig, 7, NOW);
  assert.equal(r.byAccount.find((a) => a.id === 'ig-x')!.measured, false);
  assert.equal(r.byAccount.find((a) => a.id === 'wa-f')!.measured, true);
});

test('a record written before 6.4 does not say how long it watched: counted as recorded, with no minutes to show', () => {
  const r = buildReport({ 'wa-f': account([day(ago(1))]) }, emptyResponseTimes(), accounts, 7, NOW);
  const d = r.days.find((x) => x.day === '2026-09-13')!;
  assert.deepEqual([d.state, d.watchedMinutes], ['recorded', null]);
});

test('the CSV says which rows are partly recorded days and how many minutes were watched, so a figure is never read as a full day', () => {
  const history: History = { 'wa-f': account([watched(1, 300), watched(2, 35)]) };
  const lines = reportCsv(history, accounts, 7, NOW).trimEnd().split('\r\n').slice(1);
  assert.deepEqual(lines.map((l) => l.split(',').slice(-2).join(',')), ['Partly recorded,35', 'Recorded,300']);
});
