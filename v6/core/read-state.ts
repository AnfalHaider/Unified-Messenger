// What this PC knows about each account's reading, in one place (Phase 1, honesty on screen). The Accounts grid, the
// title bar, the line, Needs you and the reader panel all draw from this, so they cannot say different things about
// the same account. Pure: nothing here reads the clock but the `now` it is given.
//
// The rule behind every state is Design's (docs/design/v6-phase1-honesty): UNKNOWN IS UNKNOWN. A figure is "current"
// only once a read has landed on THIS run of the app; until then it is "as of" the capture it came from, never counted
// as now, and never coloured. A signed-out account, a page that did not load, and a store that is not ready each say
// what is wrong and what the app is doing about it. Nothing here is a lateness colour: the tone is only whether the
// state needs the owner (warn) or is the app working on it (ink).
import { dayKey, startOfDay } from './days.ts';
import type { PageStatus } from './page-health.ts';

/** More than this since this PC read an account, while the app is running, is a stall (ten missed reads), not jitter.
 *  Decided with Chief of Staff, 2026-12-09, and drawn: the pictures carry no number. */
export const BEHIND_MINUTES = 10;
/** A read after a gap shows "Before that: Tue 6:10 pm" for this long, and only when the gap was longer than BEHIND. */
export const BEFORE_THAT_MINUTES = 10;

export type ReadPhase =
  | 'signed-out'
  | 'page-failed'      // the page did not load, or kept stopping, for N minutes: a failure, the owner is told
  | 'page-counting'    // the page did not load or stopped, and the app is reopening it
  | 'reader-stopped'   // signed in but not ready for N minutes: a failure, the owner is told
  | 'not-ready'        // signed in, the store has not built its chats (or has not said who wrote last): counting
  | 'reading-now'      // no read has landed on this run yet
  | 'behind'           // reads landed on this run, but none for BEHIND minutes
  | 'current';         // a read landed on this run lately

export interface AccountReadInput {
  now: number;
  /** When this run of the app started. A capture older than this is from an earlier run: history, not current. */
  startedAt: number;
  /** When this PC last captured the account, from the snapshot. Null: never. */
  capturedAt: number | null;
  /** The capture that was already on disk when this run started: what "Before that" refers to. Null: none. */
  beforeStart: number | null;
  /** When this run's first read of the account landed. Null: none yet. */
  firstReadAt: number | null;
  signedOut: boolean;
  page: PageStatus;
  /** Since when a signed-in page has been not ready (or has not said who wrote last), or null when it has not. */
  notReadySince: number | null;
  /** Why: the store has not built its chats, it has not said who wrote last, or the page cannot be read at all (Design, ruling 7). */
  notReadyKind?: 'store' | 'direction' | 'page' | null;
  /** N, from core/page-health.ts (shortened only by the test knob). */
  failAfterMs: number;
  /** Behind means no read for longer than this. Default ten minutes; a slow setting (a read every ten minutes) widens it. */
  behindMs?: number;
}

export interface AccountRead {
  phase: ReadPhase;
  /** Whether the account's figures are this run's reading. False: they are "as of" `lastRead`. */
  current: boolean;
  /** The capture the figures come from, when this PC has one. */
  lastRead: number | null;
  /** Set for a short while after the first read of a run that followed a gap: the capture before that. */
  beforeThat: number | null;
  /** Whole minutes a counting or failed state has lasted. */
  minutes: number;
  /** For a page problem: which kind. */
  pageKind: 'load' | 'crash' | 'integrity' | null;
  /** The page has loaded, and the app has not had a read from it yet. "Page did not load" is true only while it has not loaded. */
  pageLoaded: boolean;
  /** The page cannot be read: a failure episode in its own words, counted under "not reading" (Design, ruling 7). */
  unreadable: boolean;
}

/** Whether a state is a failure (the owner is told) as opposed to the app still working on it. */
export const needsOwner = (r: Pick<AccountRead, 'phase'>) => r.phase === 'signed-out' || r.phase === 'page-failed' || r.phase === 'reader-stopped';

/**
 * "Reading now" is only a first read in flight with no failure (Design ruling 12). From the first minute an account that is Not read
 * yet, Not ready, did not load or stopped counts as not reading: a fact in the title bar and the Accounts summary, not an alarm (no
 * colour, nothing in Needs you until N minutes). A signed-out account is counted apart, as needing a sign-in.
 */
export const notReading = (r: Pick<AccountRead, 'phase' | 'current'>) =>
  !r.current && (needsOwner(r) || r.phase === 'behind' || r.phase === 'not-ready' || r.phase === 'page-counting');

export function accountRead(i: AccountReadInput): AccountRead {
  const base = { lastRead: i.capturedAt, beforeThat: null as number | null, minutes: 0, pageKind: null as AccountRead['pageKind'], pageLoaded: false, unreadable: false };
  const readThisRun = i.capturedAt !== null && i.capturedAt >= i.startedAt;
  if (i.signedOut) return { ...base, phase: 'signed-out', current: false };
  if (i.page.state === 'failed') return { ...base, phase: 'page-failed', current: false, minutes: i.page.minutes, pageKind: i.page.kind, pageLoaded: i.page.loaded };
  if (i.page.state === 'counting') return { ...base, phase: 'page-counting', current: false, minutes: i.page.minutes, pageKind: i.page.kind, pageLoaded: i.page.loaded };
  if (i.notReadySince !== null) {
    const elapsed = i.now - i.notReadySince;
    return { ...base, phase: elapsed >= i.failAfterMs ? 'reader-stopped' : 'not-ready', current: false, minutes: Math.floor(elapsed / 60_000), unreadable: i.notReadyKind === 'page' };
  }
  if (!readThisRun) return { ...base, phase: 'reading-now', current: false };
  const behind = i.now - (i.capturedAt as number) > (i.behindMs ?? BEHIND_MINUTES * 60_000);
  const gap = i.beforeStart !== null && i.firstReadAt !== null ? i.firstReadAt - i.beforeStart : 0;
  const showBefore = i.firstReadAt !== null && i.now - i.firstReadAt < BEFORE_THAT_MINUTES * 60_000 && gap > BEHIND_MINUTES * 60_000;
  return { ...base, phase: behind ? 'behind' : 'current', current: !behind, beforeThat: showBefore ? i.beforeStart : null };
}

/** A store that has handed over fewer chats than this is a new account with a few, not a broken reader (Design, 2026-12-20). */
export const DIRECTION_FLOOR = 10;

/**
 * Whether a read that does not say who wrote last is NOT READY: at least half of the chats handed over have unknown
 * direction, and at least ten were handed over. Below that the reader is working and a note says how many chats are
 * not counted yet. One decision, used by main (the clock), the health line and the figures, so none can differ.
 * Boundaries pinned by QA: 5 of 10 not ready, 4 of 10 note only, 9 of 9 note only, 10 of 10 not ready, 357 of 714 not
 * ready, 356 of 714 note only; one chat of one unknown is a note and never "Nobody is waiting".
 */
export const directionNotReady = (unknown: number, handedOver: number): boolean =>
  handedOver >= DIRECTION_FLOOR && unknown * 2 >= handedOver;

/** "12 of 714 chats are not counted yet: WhatsApp has not said who wrote last." Null when every chat said. */
export const directionNote = (unknown: number, handedOver: number, channel = 'WhatsApp'): string | null =>
  unknown > 0 ? `${unknown} of ${handedOver} chats are not counted yet: ${channel} has not said who wrote last.` : null;

/**
 * Whether a WhatsApp read is first figures or complete. Complete means it came from the store (not the saved list) AND
 * the store has stopped growing: two consecutive store reads with the same chat count. The signal is deliberately
 * simple (live evidence 61b60d4: the store grew from 35 to 1,000 chats in six minutes and the counts with it). A read
 * from the saved list is first figures however long it lasts, and it takes the settled mark away, because the next
 * store read must prove itself again. Once settled, a store read stays settled: a customer's new chat is not "loading".
 */
export interface LoadState { count: number | null; fromStore: boolean; settled: boolean }
export const FIRST_LOAD: LoadState = { count: null, fromStore: false, settled: false };
export function loadStep(prev: LoadState | undefined, read: { fromStore: boolean; chats: number }): LoadState {
  if (!read.fromStore) return { count: read.chats, fromStore: false, settled: false };
  const same = prev?.fromStore === true && prev.count === read.chats;
  return { count: read.chats, fromStore: true, settled: same || (prev?.fromStore === true && prev.settled) };
}

/**
 * After the PC wakes from sleep the page needs a moment: the network returns, the page reconnects, WhatsApp rebuilds its store. A
 * read that finds nothing in that moment is not a failure, so the "not ready" clock (and the alert that follows it) starts only
 * once the wait is over: at least 60 s after the wake, and at most 90 s even if the store never says ready (LC6, drawing decision 2).
 */
export const WAKE_MIN_MS = 60_000;
export const WAKE_MAX_MS = 90_000;
export function wakeSettled(wokeAt: number | null, now: number, storeReady: boolean): boolean {
  if (wokeAt === null) return true;
  const since = now - wokeAt;
  return since >= WAKE_MAX_MS || (storeReady && since >= WAKE_MIN_MS);
}

/** A moment the way the owner says it: "6:10 pm" today, "Tue 6:10 pm" within the week, "8 Dec, 6:10 pm" before. */
export function whenText(at: number, now: number): string {
  const clock = new Date(at).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }).replace(' AM', ' am').replace(' PM', ' pm');
  if (dayKey(at) === dayKey(now)) return clock;
  const days = Math.round((startOfDay(now) - startOfDay(at)) / 86_400_000);
  if (days > 0 && days < 7) return `${new Date(at).toLocaleDateString('en-US', { weekday: 'short' })} ${clock}`;
  return `${new Date(at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}, ${clock}`;
}

/** How long ago, for a read that landed on this run: "just now", "20 s ago", "4 min ago". */
export function agoText(at: number, now: number): string {
  const s = Math.max(0, Math.round((now - at) / 1000));
  if (s < 10) return 'just now';
  if (s < 60) return `${s} s ago`;
  const m = Math.floor(s / 60);
  return m < 60 ? `${m} min ago` : `${Math.floor(m / 60)} h ago`;
}

export interface ScopeFreshness {
  /** What the title bar says. */
  text: string;
  /** The same, in two parts: the date, and the counts. A narrow bar drops the date and keeps the counts, never the other way. */
  lead: string;
  tail: string;
  /** Whether every account in scope has a current read: the dot is green. */
  allCurrent: boolean;
  /** How many accounts in scope are current, and how many are in scope at all. */
  current: number;
  total: number;
  /** The oldest capture among the accounts in scope that this PC has, or null when none has one. */
  oldest: number | null;
}

/**
 * The line's freshness: the OLDEST read among the accounts in scope, with how many are still being read, and never the
 * newest (one dead account sat under a green "Updated just now"). "Read 20 s ago" returns only once every account in
 * scope is current. Accounts that need the owner (signed out, a failure) are counted as not reading.
 */
export function scopeFreshness(reads: (Pick<AccountRead, 'phase' | 'current' | 'lastRead'> & { unreadable?: boolean })[], now: number): ScopeFreshness {
  const total = reads.length;
  const current = reads.filter((r) => r.current).length;
  const captures = reads.map((r) => r.lastRead).filter((t): t is number => t !== null);
  const oldest = captures.length ? Math.min(...captures) : null;
  if (total === 0) return { text: 'Nothing is being read', lead: 'Nothing is being read', tail: '', allCurrent: false, current: 0, total: 0, oldest: null };
  if (current === total) return { text: `Read ${agoText(oldest as number, now)}`, lead: `Read ${agoText(oldest as number, now)}`, tail: '', allCurrent: true, current, total, oldest };
  const pending = total - current;
  const notReadingCount = reads.filter((r) => notReading(r)).length;
  const readingNow = pending - notReadingCount;
  // "3 reading now", "2 not reading", or both when the accounts differ: never one word for accounts in different states.
  // Design S1: one clause says "reading now" or "not reading"; a mix is the one form that must fit beside three location buttons
  // without cutting the owner-needs count, so it drops "read" and "now": "Oldest Tue 6:10 pm · 3 reading · 1 not reading".
  const mix = readingNow > 0 && notReadingCount > 0;
  const tail = mix ? `${readingNow} reading · ${notReadingCount} not reading`
    : readingNow ? `${readingNow} reading now` : `${notReadingCount} not reading`;
  const lead = oldest === null ? 'Nothing read yet' : `${mix ? 'Oldest' : 'Oldest read'} ${whenText(oldest, now)}`;
  return { text: `${lead} · ${tail}`, lead, tail, allCurrent: false, current, total, oldest };
}

// ---- the words ------------------------------------------------------------------------------------------------

/** What an account's reader is doing, in the words of the drawing (docs/design/v6-phase1-honesty). One place, so the
 *  grid, the account page, Needs you and the support report cannot say it two ways. */
export interface ReadWords {
  label: string;
  detail: string;
  /** A ring: the app is working on it. Ink, never a lateness colour. */
  ring: boolean;
  /** The owner needs to do something, or the app has declared a failure. Drawn in the warn tone. */
  warn: boolean;
  /** "As of Tue 6:10 pm" for figures that are not this run's reading, else null. */
  asOf: string | null;
}

export interface ReadWordsOptions {
  now: number;
  /** The channel's name as the owner says it: "WhatsApp". */
  channel: string;
  asleep: boolean;
  /** Settings › Read each account every. The not-ready detail follows it (Design, 2026-12-20). */
  readEverySeconds: number;
  /** N, in minutes, for "after N minutes this counts as a failure". */
  failMinutes: number;
  /** Why the reader is not ready, with the counts, when it is. */
  notReady?: { kind: 'store' | 'direction' | 'page'; unknown: number; handedOver: number } | null;
  /** First figures: a read that landed but may be partial. 'saved-list' lasts however long the fallback is used. */
  loading?: 'store-filling' | 'saved-list' | null;
}

/** "once a minute at the default", or the owner's own setting. */
export const readEveryText = (seconds: number): string =>
  seconds === 60 ? 'once a minute at the default'
    : seconds % 60 === 0 ? `every ${seconds / 60} minutes, as set under Settings` : `every ${seconds} seconds, as set under Settings`;

const minutesText = (n: number) => `${n} min`;

export function readWords(r: AccountRead, o: ReadWordsOptions): ReadWords {
  const last = r.lastRead !== null ? `Last read ${whenText(r.lastRead, o.now)}.` : '';
  const asOf = !r.current && r.lastRead !== null ? `As of ${whenText(r.lastRead, o.now)}` : null;
  const N = o.failMinutes;
  /** Under a minute an episode carries no number ("Not read yet"); from the first full minute, "Not read yet, 1 min" (Design ruling 15). */
  const episode = (word: string, minutes: number) => (minutes < 1 ? word : `${word}, ${minutesText(minutes)}`);
  const ladder = 'The app tries again after 15 seconds, then a minute, then every five minutes.';
  const out = (label: string, detail: string, ring: boolean, warn: boolean): ReadWords => ({ label, detail, ring, warn, asOf });
  switch (r.phase) {
    case 'signed-out':
      return out('Sign in needed', 'The page is asking for a login, so its customers are not being counted.', false, true);
    case 'page-counting':
      if (r.pageKind === 'load' && r.pageLoaded) {
        return out(episode('Not read yet', r.minutes), `The page has loaded, and the app has not had a read from it yet. The app asks again at every read, ${readEveryText(o.readEverySeconds)}. After ${N} minutes without one this counts as a failure, and you are told.`, true, false);
      }
      return r.pageKind === 'crash'
        ? out(episode('Page stopped', r.minutes), `The page stopped running and the app is opening it again. ${ladder} After ${N} minutes it counts as a failure.`, true, false)
        : out(episode('Page did not load', r.minutes), `This PC could not reach ${o.channel}. Is it online? ${ladder} After ${N} minutes it counts as a failure.`, true, false);
    case 'page-failed':
      if (r.pageKind === 'load' && r.pageLoaded) return out('Reader stopped', `Its page loaded but has not been read for ${r.minutes} minutes, so its customers are not being counted. ${last}`.trim(), false, true);
      if (r.pageKind === 'integrity') return out('Page failed its check', 'The page’s content failed its check and was not reloaded. Open the page to see what it shows.', false, true);
      return r.pageKind === 'crash'
        ? out(`Page stopped, ${minutesText(r.minutes)}`, `The page stopped running for ${r.minutes} minutes, so its customers are not being counted. The app keeps trying every ${N} minutes. ${last}`.trim(), false, true)
        : out(`Page did not load, ${minutesText(r.minutes)}`, `This PC could not reach ${o.channel} for ${r.minutes} minutes, so its customers are not being counted. The app keeps trying every ${N} minutes. ${last}`.trim(), false, true);
    case 'not-ready': {
      if (o.notReady?.kind === 'page') {
        return out(episode('Not read yet', r.minutes), `Its page cannot be read yet. The app asks again at every read, ${readEveryText(o.readEverySeconds)}. After ${N} minutes this counts as a failure, and you are told. ${last}`.trim(), true, false);
      }
      const why = o.notReady?.kind === 'direction'
        ? `${o.channel} has not said who wrote last in ${o.notReady.unknown} of ${o.notReady.handedOver} chats, so they are not counted as waiting or as answered.`
        : `${o.channel} is signed in but has not built its chats yet.`;
      return out(episode('Not ready', r.minutes),
        `${o.notReady?.kind === 'direction' ? 'Not ready: who wrote last is not known yet. ' : ''}${why} The app asks again at every read, ${readEveryText(o.readEverySeconds)}. After ${N} minutes this counts as a failure, and you are told. ${last}`.trim(), true, false);
    }
    case 'reader-stopped': {
      if (o.notReady?.kind === 'page') return out('Reader stopped', `Its page cannot be read, so its customers are not being counted. This is not zero. ${last}`.trim(), false, true);
      const why = o.notReady?.kind === 'direction'
        ? `${o.channel} has not said who wrote last in ${o.notReady.unknown} of ${o.notReady.handedOver} chats for ${r.minutes} minutes, so they are not being counted.`
        : `${o.channel} is signed in but not ready for ${r.minutes} minutes, so its customers are not being counted.`;
      return out('Reader stopped', `${why} ${last}`.trim(), false, true);
    }
    case 'reading-now':
      return out('Reading now', r.lastRead !== null
        ? `${last} Counted as current when this read lands.`
        : 'Nothing is counted as current until this account’s first read lands.', true, false);
    case 'behind':
      return out(`Behind, ${Math.max(BEHIND_MINUTES, Math.floor((o.now - (r.lastRead as number)) / 60_000))} min`,
        `${last} No read has landed since, so these figures are old. If this persists, the reader may have stopped working.`, false, false);
    case 'current': {
      if (o.loading === 'saved-list') {
        return out('First figures, loading', `Counts will go up. ${o.channel}’s live store was not available, so these figures come from a saved list that can be incomplete. They are shown as at least.`, true, false);
      }
      if (o.loading === 'store-filling') {
        return out('First figures, loading', `Counts will go up. ${o.channel} is still building its chats on this PC, so this count will go up. It is shown with a + until the store has settled.`, true, false);
      }
      const before = r.beforeThat !== null ? ` Before that: ${whenText(r.beforeThat, o.now)}.` : '';
      return out(o.asleep ? 'Asleep' : 'Reading', `${r.lastRead !== null && o.now - r.lastRead < 10_000 ? 'Read just now.' : `Read ${agoText(r.lastRead as number, o.now)}.`}${before}`, false, false);
    }
  }
}
