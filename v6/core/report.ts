// The Reports screen's figures for a range of whole local days ending today. Reply measures come from the measured
// first replies (response-times samples), judged against each account's current target, as the line does;
// traffic, reopened chats, missed calls and the morning backlog come from the day records (history).
//
// Nothing is guessed: a figure with nothing behind it is null, and the report says from when it has been recording.
import { dayKey, RECORDED_DAY_MINUTES, type DayRecord, type History } from './history.ts';
import { startOfDay } from './days.ts';
import { honestPercent } from './percent.ts';
import type { ResponseTimes } from './response-times.ts';

export interface ReportAccount { id: string; name: string; location: string; targetMinutes: number; channel?: string }

/** The minutes a day was watched, the way the screens say them: a day watched for less than a minute is "under 1 min", never "0 min" (Design ruling 15). */
export const watchedText = (minutes: number): string => (minutes < 1 ? 'under 1 min' : `${minutes} min`);

/** A day as this PC saw it: watched for an hour or more of opening hours, less than that, or not at all (the app did not run). */
export type DayState = 'recorded' | 'partly' | 'none';

export interface ReportTotals {
  customersWrote: number;
  replies: number;
  withinTarget: number;
  medianMinutes: number | null;
  onTimePercent: number | null;
  reopened: number;
  missedCalls: number;
  /** Customers waiting over a day at the latest recorded morning in the range. */
  waitingOverADay: number | null;
}

export interface ReportDay {
  day: string;
  state: DayState;
  /** Opening-hours minutes watched that day, the most any account in scope was; null when no record, or a record from before 6.4 that does not say. */
  watchedMinutes: number | null;
  customersWrote: number;
  replies: number;
  onTimePercent: number | null;
  waitingOverADay: number | null;
  reopened: number;
  missedCalls: number;
}

export interface Report {
  /** True when anything at all was recorded or measured in the range. */
  hasData: boolean;
  /** When the earliest of these accounts began recording, and how many of the range's days that covers. */
  recordingSince: number | null;
  /** The earliest reply measured in this range. Reply times imported from v5 can reach back before recordingSince. */
  repliesSince: number | null;
  /** Days of the range recorded in full (an hour or more of opening hours watched). */
  daysRecorded: number;
  coverage: {
    span: number;
    recorded: string[];
    partly: { day: string; minutes: number | null }[];
    notRecorded: string[];
    /** Recorded days in the range just before, for "Not comparable with last week: recorded 5 of 7 days". */
    previousRecorded: number;
    /** Arrows between this range and the one before only when both were recorded for the same number of days. */
    comparable: boolean;
    /** Replies measured before 6.4 by the old rule (wall-clock minutes, closers counted), by day: kept, labelled, never recomputed. */
    measuredBefore64: { day: string; replies: number }[];
  };
  totals: ReportTotals;
  /** The same figures for the equal range just before this one. */
  previous: ReportTotals;
  days: ReportDay[];
  byLocation: { name: string; replies: number; onTimePercent: number | null; medianMinutes: number | null; daily: (number | null)[]; missedCalls: number; missedDaily: number[] }[];
  byAccount: { id: string; name: string; measured: boolean; replies: number; medianMinutes: number | null; onTimePercent: number | null; p90Minutes: number | null }[];
  /** First replies by how long they took; a band holds replies up to and including its upper minute. */
  bands: [string, number][];
  /** Customers who wrote per hour, averaged per weekday over the recorded days. Monday first, 24 hours each. */
  busy: number[][];
}

export const REPLY_BANDS: readonly [string, number][] = [
  ['0–5', 5], ['5–10', 10], ['10–15', 15], ['15–30', 30], ['30–60', 60], ['1–2 h', 120], ['2 h +', Infinity],
];

const NO_LOCATION = 'No location';

const percentile = (sorted: number[], fraction: number) =>
  sorted.length ? sorted[Math.min(sorted.length - 1, Math.max(0, Math.ceil(fraction * sorted.length) - 1))] : null;

/** The state of one day across the accounts in scope: the most any of them watched. A record from before 6.4 does not say how
 *  long, and is counted as recorded because it cannot be told apart from a full day. */
function dayStateOf(records: DayRecord[]): { state: DayState; minutes: number | null } {
  if (!records.length) return { state: 'none', minutes: null };
  if (records.some((r) => r.watchedMinutes === undefined)) return { state: 'recorded', minutes: null };
  const minutes = Math.round(Math.max(...records.map((r) => r.watchedMinutes ?? 0)));
  return { state: minutes >= RECORDED_DAY_MINUTES ? 'recorded' : 'partly', minutes };
}

export function buildReport(history: History, times: ResponseTimes, accounts: ReportAccount[], days: number, now: number): Report {
  const span = Math.max(1, Math.round(days));
  const keys = Array.from({ length: span }, (_, i) => dayKey(startOfDay(now, span - 1 - i)));
  const previousKeys = Array.from({ length: span }, (_, i) => dayKey(startOfDay(now, 2 * span - 1 - i)));

  /** Every measured reply of these accounts, with its day and whether it met that account's target. */
  const replies = accounts.flatMap((a) => (times.samples[a.id] ?? []).map((s) => ({
    account: a, day: dayKey(s.answeredAt), answeredAt: s.answeredAt, minutes: s.minutes, within: s.minutes <= a.targetMinutes, inHours: s.inHours === true,
  })));
  const records = accounts.flatMap((a) => (history[a.id]?.days ?? []).map((d) => ({ account: a, record: d })));

  // A day with replies measured but no day record (reply times imported from v5) was watched, by the only evidence there is:
  // it is recorded, with no minutes to show.
  const stateOn = (key: string) => {
    const state = dayStateOf(records.filter((r) => r.record.day === key).map((r) => r.record));
    return state.state === 'none' && replies.some((r) => r.day === key) ? { state: 'recorded' as DayState, minutes: null } : state;
  };
  // A figure is about the days this PC watched. A day it watched only in part is shown but not counted, except when the
  // range is that one day (Today): there the figure is today's so far, and says so.
  const counted = (range: string[]) => new Set(range.filter((k) => { const st = stateOn(k).state; return st === 'recorded' || (range.length === 1 && st === 'partly'); }));
  const inCounted = counted(keys), previousCounted = counted(previousKeys);
  // Today never mixes in replies measured before 6.4: they were timed by another rule.
  const usable = (r: (typeof replies)[number]) => span > 1 || r.inHours;

  const replyFigures = (list: typeof replies) => {
    const sorted = list.map((r) => r.minutes).sort((x, y) => x - y);
    const within = list.filter((r) => r.within).length;
    return { replies: list.length, withinTarget: within, medianMinutes: percentile(sorted, 0.5), p90Minutes: percentile(sorted, 0.9), onTimePercent: list.length ? honestPercent(within, list.length) : null };
  };
  const backlogOn = (key: string) => {
    const mornings = records.filter((r) => r.record.day === key && r.record.waitingOverADayAtFirstRead !== null);
    return mornings.length ? mornings.reduce((n, r) => n + (r.record.waitingOverADayAtFirstRead ?? 0), 0) : null;
  };
  const totalsFor = (range: string[], among: Set<string>): ReportTotals => {
    const recs = records.filter((r) => among.has(r.record.day)).map((r) => r.record);
    const { replies: count, withinTarget, medianMinutes, onTimePercent } = replyFigures(replies.filter((r) => among.has(r.day) && usable(r)));
    const latestMorning = [...range].reverse().filter((k) => among.has(k)).map(backlogOn).find((v) => v !== null) ?? null;
    return {
      customersWrote: recs.reduce((n, d) => n + d.customersWrote, 0), replies: count, withinTarget, medianMinutes, onTimePercent,
      reopened: recs.reduce((n, d) => n + d.reopened, 0), missedCalls: recs.reduce((n, d) => n + d.missedCalls, 0),
      waitingOverADay: latestMorning,
    };
  };

  const locations = [...new Set(accounts.map((a) => a.location || NO_LOCATION))];
  const inRange = new Set(keys);
  const rangeAll = replies.filter((r) => inRange.has(r.day));
  const rangeReplies = rangeAll.filter((r) => inCounted.has(r.day) && usable(r));

  // Busy hours: sum each counted day's hours onto its weekday, then divide by how many of that weekday were counted.
  const busy = Array.from({ length: 7 }, () => Array(24).fill(0) as number[]);
  const weekdayDays = Array(7).fill(0) as number[];
  for (const key of keys) {
    if (!inCounted.has(key)) continue;
    const recs = records.filter((r) => r.record.day === key);
    if (!recs.length) continue;
    const [y, m, d] = key.split('-').map(Number);
    const weekday = (new Date(y, m - 1, d).getDay() + 6) % 7;
    weekdayDays[weekday]++;
    for (const { record } of recs) record.wroteByHour?.forEach((n, h) => { busy[weekday][h] += n; });
  }
  busy.forEach((row, w) => { if (weekdayDays[w]) row.forEach((n, h) => { row[h] = Math.round((n / weekdayDays[w]) * 10) / 10; }); });

  const starts = accounts.map((a) => history[a.id]?.watchStart).filter((t): t is number => typeof t === 'number');
  const recordingSince = starts.length ? Math.min(...starts) : null;

  const states = keys.map((key) => ({ key, ...stateOn(key) }));
  const recorded = states.filter((d) => d.state === 'recorded').map((d) => d.key);
  const previousRecorded = previousKeys.filter((k) => stateOn(k).state === 'recorded').length;
  const measuredBefore64 = keys
    .map((day) => ({ day, replies: replies.filter((r) => r.day === day && !r.inHours).length }))
    .filter((d) => d.replies > 0);

  return {
    hasData: rangeAll.length > 0 || records.some((r) => inRange.has(r.record.day)),
    recordingSince,
    repliesSince: rangeAll.length ? Math.min(...rangeAll.map((r) => r.answeredAt)) : null,
    daysRecorded: recorded.length,
    coverage: {
      span, recorded,
      partly: states.filter((d) => d.state === 'partly').map((d) => ({ day: d.key, minutes: d.minutes })),
      notRecorded: states.filter((d) => d.state === 'none').map((d) => d.key),
      previousRecorded, comparable: recorded.length > 0 && recorded.length === previousRecorded, measuredBefore64,
    },
    totals: totalsFor(keys, inCounted),
    previous: totalsFor(previousKeys, previousCounted),
    days: states.map(({ key, state, minutes }) => {
      const recs = records.filter((r) => r.record.day === key).map((r) => r.record);
      // A day this PC did not watch has no figure: never a 0% and never a 0 minutes. A day it watched in part shows its own.
      const figures = replyFigures(state === 'none' ? [] : rangeAll.filter((r) => r.day === key && usable(r)));
      return {
        day: key, state, watchedMinutes: minutes, customersWrote: recs.reduce((n, d) => n + d.customersWrote, 0), replies: figures.replies,
        onTimePercent: figures.onTimePercent, waitingOverADay: backlogOn(key),
        reopened: recs.reduce((n, d) => n + d.reopened, 0), missedCalls: recs.reduce((n, d) => n + d.missedCalls, 0),
      };
    }),
    byLocation: locations.map((name) => {
      const here = rangeReplies.filter((r) => (r.account.location || NO_LOCATION) === name);
      const { replies: count, onTimePercent, medianMinutes } = replyFigures(here);
      const missedDaily = keys.map((key) => records
        .filter((r) => r.record.day === key && (r.account.location || NO_LOCATION) === name)
        .reduce((n, r) => n + r.record.missedCalls, 0));
      return {
        name, replies: count, onTimePercent, medianMinutes, daily: keys.map((key) => (stateOn(key).state === 'none' ? null : replyFigures(rangeAll.filter((r) => r.day === key && usable(r) && (r.account.location || NO_LOCATION) === name)).onTimePercent)),
        missedCalls: missedDaily.reduce((a, b) => a + b, 0), missedDaily,
      };
    }),
    byAccount: accounts
      .map((a) => ({ id: a.id, name: a.name, measured: a.channel !== 'instagram', ...replyFigures(rangeReplies.filter((r) => r.account.id === a.id)) }))
      .map(({ withinTarget: _w, ...rest }) => rest)
      .sort((x, y) => y.replies - x.replies),
    bands: REPLY_BANDS.map(([label, upper], i) => [label, rangeReplies.filter((r) => r.minutes <= upper && (i === 0 || r.minutes > REPLY_BANDS[i - 1][1])).length]),
    busy,
  };
}

// ---- weeks and export ----------------------------------------------------------------------------------------

/** Monday of the week `at` falls in, as a start-of-day time. */
const mondayOf = (at: number) => startOfDay(at, (new Date(at).getDay() + 6) % 7);

/**
 * A time on the last day of a Monday-to-Sunday week, to pass to buildReport as `now` with 7 days. "This week" ends
 * today, so far; "last week" ends on the Sunday before this week's Monday. Noon, so a clock change cannot move it
 * into a neighbouring day.
 */
export function weekEnding(now: number, which: 'this' | 'last'): number {
  if (which === 'this') return now;
  const sunday = startOfDay(mondayOf(now), 1);
  return sunday + 12 * 3_600_000;
}

/** The hour on Monday from which last week's report is saved. */
export const WEEKLY_SAVE_HOUR = 10;

/** The Monday key of last week when its report is due and has not been saved yet, else null. Due from Monday
 *  10 am through the rest of the week, so a PC switched off on Monday still saves it when it next runs. */
export function weeklyDue(now: number, lastSavedWeek: string | null): string | null {
  const at = new Date(now);
  if (at.getDay() === 1 && at.getHours() < WEEKLY_SAVE_HOUR) return null;
  const week = dayKey(mondayOf(startOfDay(mondayOf(now), 1)));
  return week === lastSavedWeek ? null : week;
}

const CSV_HEADER = ['Date', 'Account', 'Location', 'Customers who wrote', 'First replies', 'Within target',
  'Median first reply (min)', 'Reopened', 'Missed calls', 'Waiting over a day at first read', 'Day', 'Minutes watched'];

const csvCell = (v: string | number | null) => {
  const text = v === null ? '' : String(v);
  return /[",\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
};

/** Figures only, never a customer: one row per account per recorded day in the range, oldest first. */
export function reportCsv(history: History, accounts: ReportAccount[], days: number, now: number): string {
  const span = Math.max(1, Math.round(days));
  const keys = new Set(Array.from({ length: span }, (_, i) => dayKey(startOfDay(now, i))));
  const rows = accounts.flatMap((a) => (history[a.id]?.days ?? []).filter((d) => keys.has(d.day)).map((d) => ({ a, d })))
    .sort((x, y) => x.d.day.localeCompare(y.d.day) || x.a.name.localeCompare(y.a.name));
  const lines = [CSV_HEADER, ...rows.map(({ a, d }) => [d.day, a.name, a.location, d.customersWrote, d.replies, d.repliesWithinTarget,
    d.medianReplyMinutes, d.reopened, d.missedCalls, d.waitingOverADayAtFirstRead, dayStateOf([d]).state === 'recorded' ? 'Recorded' : 'Partly recorded', d.watchedMinutes === undefined ? null : Math.round(d.watchedMinutes)])];
  return lines.map((cells) => cells.map(csvCell).join(',')).join('\r\n') + '\r\n';
}
