// What happened on each account's reads, so the app can say what led up to a lost login or a broken reader instead
// of guessing. Counts and outcomes only: never a customer name, a number or message text — this is the same rule as
// `app.log`, because these lines are shown on screen and could be read out to support.
import { durationText } from './duration.ts';
import { capReadWords, type ReadCap } from './read-cap.ts';

export type Outcome = 'read' | 'empty' | 'not-ready' | 'signed-out' | 'signed-in' | 'failed' | 'awake' | 'asleep' | 'reload' | 'page-gone'
  | 'load-failed' | 'reloaded' | 'page-failure';

export interface ReadEvent {
  account: string;
  channel: string;
  at: number;
  outcome: Outcome;
  /** Chats the read saw, and how many of them were waiting. Null for anything that was not a read. */
  chats: number | null;
  waiting: number | null;
  /** Where the reader stopped, in the reader's own words: 'no-store', 'bridge-absent', 'empty'. */
  stage: string | null;
  /** Whether a good read stopped at the owner's limit (core/read-cap.ts). Absent when the page said nothing. */
  capped?: ReadCap | null;
  /** For the page lines (core/page-health.ts, LC3 and LC4), numbers and names only: which reload this was, the wait
   *  before the next (null when none is planned), how many minutes a failure had lasted, Electron's reason for a
   *  stopped page, and what kind of episode it was. Never a URL or anything a page said. */
  attempt?: number;
  nextInMs?: number | null;
  minutes?: number;
  reason?: string | null;
  kind?: 'load' | 'crash' | 'integrity';
  /** For a declared load failure: the page had loaded by then and had not been read. "Page did not load" is true only while it has not. */
  loaded?: boolean;
}

export type Events = Record<string, ReadEvent[]>;

/** Per account. Enough to show what led up to a sign-out an hour ago, small enough to keep in one file. */
export const KEEP_EVENTS = 60;

export interface TimelineItem {
  /** When, or null for a line about the present ("Still signed out"). */
  at: number | null;
  tone: 'ok' | 'due' | 'late' | 'neutral';
  title: string;
  detail: string;
}

/** Adds one event, keeping the newest `KEEP_EVENTS` per account. Consecutive identical outcomes are kept: the
 *  timeline collapses them when it draws, which is where the collapsing can be read. */
export function recordEvent(events: Events, event: ReadEvent, keep = KEEP_EVENTS) {
  const list = (events[event.account] ??= []);
  list.push(event);
  if (list.length > keep) list.splice(0, list.length - keep);
}

export const eventsFor = (events: Events, account: string): ReadEvent[] => events[account] ?? [];

/** Whether the run of events at the end is a sign-out, and when it began. */
export function signedOutSince(events: Events, account: string): number | null {
  const list = eventsFor(events, account);
  let since: number | null = null;
  for (let i = list.length - 1; i >= 0; i--) {
    const e = list[i];
    if (e.outcome === 'signed-out') since = e.at;
    else if (e.outcome === 'awake' || e.outcome === 'asleep' || e.outcome === 'reload') continue;
    else break;
  }
  return since;
}

const plural = (n: number, one: string) => `${n} ${one}${n === 1 ? '' : 's'}`;
const minutesText = durationText;

function readDetail(e: ReadEvent): string {
  // A read that stopped at the limit says what the inbox held ("1,000 of 1,412 chats read"), or "at least" when the
  // fallback reader could not count it; a read that reached the end is never shown as one that stopped.
  const chats = e.capped ? capReadWords(e.capped) : e.chats === null ? 'The page answered' : `${plural(e.chats, 'chat')} read`;
  return e.waiting === null ? `${chats}.` : `${chats}, ${e.waiting} waiting.`;
}
const sentence = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** A wait the way a person says it: "15 seconds", "1 minute", "5 minutes". */
function waitIn(ms: number): string {
  if (ms < 60_000) { const s = Math.max(1, Math.round(ms / 1000)); return `${s} ${s === 1 ? 'second' : 'seconds'}`; }
  const m = Math.round(ms / 60_000);
  return `${m} ${m === 1 ? 'minute' : 'minutes'}`;
}
/** " The app will try again in 15 seconds." when a reload is planned, and nothing when it is not. */
const retryIn = (e: ReadEvent, again: string) => (e.nextInMs ? ` The app will try ${again ? `${again} ` : ''}in ${waitIn(e.nextInMs)}.` : '');

const STOPPED: Record<string, string> = {
  'no-store': 'The page was signed in, but its own data had not been built yet.',
  'bridge-absent': 'The page had not finished loading its own code.',
  empty: 'The page answered with nothing at all.',
};

/** One event as a line. `count` is how many identical reads it stands for. */
function line(e: ReadEvent, count: number): TimelineItem {
  switch (e.outcome) {
    // A capped read is a good read (tone ok). A run of them is its own group, so the title can say so of all of them.
    case 'read': return count > 1
      ? { at: e.at, tone: 'ok', title: e.capped ? `${count} good reads, all stopped at the limit` : `${count} good reads`, detail: `The last saw ${readDetail(e).toLowerCase()}` }
      : { at: e.at, tone: 'ok', title: e.capped ? 'Good read, stopped at the limit' : 'Good read', detail: sentence(readDetail(e)) };
    case 'signed-out': return { at: e.at, tone: 'late', title: 'Sign-in screen', detail: 'The login screen replaced the page. Marked as needing a sign-in, and its figures are hidden rather than counted as zero.' };
    case 'signed-in': return { at: e.at, tone: 'ok', title: 'Signed in again', detail: 'The page is being read again.' };
    case 'not-ready': return { at: e.at, tone: 'due', title: count > 1 ? `Not ready, ${count} times` : 'Reader not ready', detail: e.stage ? STOPPED[e.stage] ?? `The reader stopped at ${e.stage}.` : 'The reader was not ready yet.' };
    case 'empty': return { at: e.at, tone: 'due', title: count > 1 ? `Nothing came back, ${count} times` : 'Nothing came back', detail: 'The page answered, but with no chats. Its figures are hidden rather than counted as zero.' };
    case 'failed': return { at: e.at, tone: 'late', title: count > 1 ? `${count} reads did not finish` : 'A read did not finish', detail: e.stage ?? 'The page did not answer in time. The other accounts were read as usual.' };
    case 'reload': return { at: e.at, tone: 'due', title: 'Page reloaded', detail: 'The page loaded itself again. The app did not ask it to.' };
    // The page lines are Design's words (docs/design/v6-phase1-honesty). "Page reloaded" above is only ever a page that
    // reloaded itself; what the app does is "Page reloaded by the app", so the two never say the same thing.
    case 'load-failed': return {
      at: e.at, tone: 'due', title: count > 1 ? `Page did not load, ${count} times` : 'Page did not load',
      detail: `This PC could not reach the page.${retryIn(e, 'again')}`,
    };
    case 'reloaded': return {
      at: e.at, tone: 'due', title: 'Page reloaded by the app',
      detail: `The page had not loaded, or had stopped, so the app opened it again (try ${e.attempt ?? 1}${e.nextInMs ? `; the next is in ${waitIn(e.nextInMs)}` : ''}).`,
    };
    case 'page-failure': if (e.kind === 'load' && e.loaded) return { at: e.at, tone: 'late', title: 'Reader stopped', detail: `The page loaded but was not read for ${e.minutes ?? 5} minutes. Counted as a failure, and its customers are not being counted.` };
      return e.kind === 'crash'
      ? { at: e.at, tone: 'late', title: 'Page stopped', detail: 'The page stopped running and has not been opened again. Counted as a failure.' }
      : { at: e.at, tone: 'late', title: `Page did not load for ${e.minutes ?? 5} minutes`, detail: 'Counted as a failure. The app keeps trying every 5 minutes, and its customers are not being counted.' };
    case 'page-gone': return e.kind === 'integrity' || e.reason === 'integrity-failure'
      ? { at: e.at, tone: 'late', title: 'Page failed its check', detail: 'The page’s content failed its check and was not reloaded. Open the page to see what it shows.' }
      : { at: e.at, tone: 'late', title: 'Page stopped', detail: `The page stopped running and has not been opened again.${retryIn(e, '')}` };
    case 'awake': return { at: e.at, tone: 'neutral', title: 'Page opened', detail: 'The account’s page was opened so it could be read.' };
    default: return { at: e.at, tone: 'neutral', title: 'Page put to sleep', detail: 'Nobody had looked at it for a while, so it was closed to save memory.' };
  }
}

/** Runs of the same outcome become one line, so a quiet hour does not push the interesting minute off the screen. */
function collapse(list: ReadEvent[]): TimelineItem[] {
  const items: TimelineItem[] = [];
  for (let i = 0; i < list.length;) {
    // A page that stopped and was then reopened by the app is one line, and only this line says "and reopened": a page
    // that stopped with no reopening after it says it has not been opened again (it used to claim it had been).
    const gone = list[i];
    if (gone.outcome === 'page-gone' && gone.kind !== 'integrity' && gone.reason !== 'integrity-failure' && list[i + 1]?.outcome === 'reloaded') {
      items.push({ at: list[i + 1].at, tone: 'due', title: 'Page stopped and reopened', detail: 'The page stopped running, and the app opened it again.' });
      i += 2;
      continue;
    }
    let n = 1;
    // Capped and uncapped reads never share a group, so "all stopped at the limit" is true by construction.
    while (i + n < list.length && list[i + n].outcome === list[i].outcome && list[i + n].stage === list[i].stage && !list[i + n].capped === !list[i].capped) n++;
    items.push(line(list[i + n - 1], n));
    i += n;
  }
  return items;
}

/** What led up to this account's lost login: the reads before it, the sign-out itself, and how long since. When the
 *  account is signed in, the last few events, so the screen still says something true. */
export function lostLoginTimeline(events: Events, account: string, now: number, lines = 5): TimelineItem[] {
  const list = eventsFor(events, account);
  if (!list.length) return [];
  const since = signedOutSince(events, account);
  const cut = since === null ? list.length : list.findIndex((e) => e.at === since && e.outcome === 'signed-out') + 1;
  const items = collapse(list.slice(0, cut)).slice(-lines);
  if (since !== null) {
    items.push({
      at: null, tone: 'neutral', title: `Still signed out, ${minutesText(Math.max(0, Math.round((now - since) / 60_000)))}`,
      detail: 'Customers who wrote since then are not being counted. Signing in again picks them up.',
    });
  }
  return items;
}

/** What happened to a channel's reader across every account on it: one page changing shape breaks them all at once,
 *  so it is told as one story rather than per account. */
/**
 * Accounts whose last `runs` reads all failed: a reader that has stopped working, rather than one bad pass.
 * A warm-up ('not-ready') is not a failure, and an account with fewer than `runs` reads on record has not
 * failed often enough to say. Used for the alert, so it answers with ids and the caller names them.
 */
export function readersStopped(events: Events, runs = 3, since?: { now: number; minMs: number }): string[] {
  const stopped: string[] = [];
  for (const [account, list] of Object.entries(events)) {
    const reads = list.filter((e) => e.outcome === 'read' || e.outcome === 'empty' || e.outcome === 'failed');
    const last = reads.slice(-runs);
    if (last.length !== runs || !last.every((e) => e.outcome === 'failed')) continue;
    // One clock for "told" (Design ruling 13): the run of failures must also have lasted N minutes, counted from the first failure
    // after the last good read. Three failures a minute apart are three minutes, which is not yet a failure.
    if (since) {
      let first = reads.length - 1;
      while (first > 0 && reads[first - 1].outcome === 'failed') first--;
      if (since.now - reads[first].at < since.minMs) continue;
    }
    stopped.push(account);
  }
  return stopped;
}

export function readerTimeline(events: Events, accounts: string[], now: number, lines = 6): TimelineItem[] {
  const all = accounts.flatMap((id) => eventsFor(events, id)).sort((a, b) => a.at - b.at);
  if (!all.length) return [];
  const items: TimelineItem[] = [];
  const bad = all.filter((e) => e.outcome === 'not-ready' || e.outcome === 'empty' || e.outcome === 'failed' || e.outcome === 'page-failure');
  const firstBad = bad[0];
  if (firstBad && accounts.length > 1) {
    const alsoFailed = new Set(bad.filter((e) => e.at >= firstBad.at).map((e) => e.account));
    if (alsoFailed.size > 1) {
      items.push({
        at: firstBad.at, tone: 'late', title: `${alsoFailed.size} accounts stopped reading`,
        detail: 'Every account on this channel, so it is reported once, as the reader, not as one account.',
      });
    }
  }
  const tail = collapse(all.slice(-40)).slice(-(lines - items.length));
  items.push(...tail);
  const last = all[all.length - 1];
  const quiet = Math.round((now - last.at) / 60_000);
  if (quiet >= 5) items.push({ at: null, tone: 'due', title: `Nothing read for ${minutesText(quiet)}`, detail: 'Reading is tried again every minute.' });
  return items;
}
