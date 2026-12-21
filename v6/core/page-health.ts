// When an account's page does not load, or stops running, the app reopens it with a growing wait, and after N minutes
// without a good read says so as a failure (Phase 1, LC3 and LC4). Pure: a function of the events it is told about and
// the clock it is handed. It owns no timer and touches no page; main owns one timer per account and asks what is due.
//
// The rules, as drawn (docs/design/v6-phase1-honesty) and ruled with Chief of Staff, 2026-12-09:
//  - N is five minutes, one constant. A failure is declared when the episode has lasted AT LEAST N: exactly N is one.
//  - A page that did not load, or stopped, is reopened after 15 s, then 1 min, then every 5 min (the ceiling). The wait
//    is chosen by how many reloads this episode has made, never by the last success, so a failing page cannot be
//    retried on every tick (lesson v6-a-failed-read-must-record-its-attempt). Never two reloads inside one wait.
//  - Only a good READ ends an episode, load or crash (QA-R20-1): a page that loads and stops again cannot reset itself into
//    a tight loop, and one that loads but never reads stays in its episode. One alert per episode, when the failure is declared.
//  - Reasons: every reason reopens, except `clean-exit` (neither a failure nor a reload: it is what a close we asked for
//    looks like) and `integrity-failure` (a failure at once, never reloaded: reloading a page that failed its check can
//    loop and tells nobody anything).
//  - Error -3 (ERR_ABORTED, a redirect) is not a failure; a sub-frame failing is not the page failing.
//  - A sleeping account has no timers, and quitting cancels everything.

/** N: how long an episode may last before it counts as a failure. */
export const PAGE_FAIL_AFTER_MS = 5 * 60_000;
/** The wait before each reload this episode: the first, the second, then the ceiling for every one after. */
export const PAGE_BACKOFF_MS = [15_000, 60_000, 300_000];

export interface PageHealthConfig { failAfterMs: number; gapsMs: number[] }

/**
 * The real schedule, or one shortened by the test knob `UM_PAGE_FAIL_MS` (read once, here). The knob scales N and every
 * wait by the same factor, so a launch of a few seconds has the shape of the real five minutes. A value that is not a
 * number of at least 1,000 is ignored: the knob can only shorten a test, never switch the rule off.
 */
export function pageHealthConfig(knob?: string | null): PageHealthConfig {
  const asked = knob === undefined || knob === null || knob.trim() === '' ? NaN : Number(knob);
  const failAfterMs = Number.isFinite(asked) && asked >= 1000 ? Math.floor(asked) : PAGE_FAIL_AFTER_MS;
  const scale = failAfterMs / PAGE_FAIL_AFTER_MS;
  return { failAfterMs, gapsMs: PAGE_BACKOFF_MS.map((ms) => Math.max(1, Math.round(ms * scale))) };
}

export type EpisodeKind = 'load' | 'crash' | 'integrity';

export interface Episode {
  kind: EpisodeKind;
  /** When the first failure of this episode happened. The clock for N. */
  since: number;
  /** How many reloads this episode has made so far. Chooses the next wait. */
  attempts: number;
  /** When the next reload is due, or null when none is waiting (just issued, never planned, or integrity). */
  nextReloadAt: number | null;
  /** A failure has been declared, and its alert given, for this episode. */
  declared: boolean;
  /** The page has loaded since the last load failure of this episode: it is there, and has not produced a read yet. The episode still ends only on a read. */
  loaded: boolean;
  /** Chromium's error code for a load failure, or Electron's reason for a stop. Counts and names only. */
  code: number | null;
  reason: string | null;
}

export interface PageHealth { episode: Episode | null; asleep: boolean; quit: boolean }

export const newPageHealth = (): PageHealth => ({ episode: null, asleep: false, quit: false });

/** What one call did, for main to act on and to record. */
export interface Step {
  /** The event changed nothing (a redirect, a sub-frame, a clean exit, an account asleep or quitting). */
  ignored: boolean;
  /** This call declared a failure: log it, record it, and give the one alert. */
  declared: boolean;
  /** This call made a reload due: `inMs` from now it is the attempt-th, and `nextInMs` is the wait after it. */
  scheduled: { attempt: number; inMs: number } | null;
  /** A reload is due now: main reloads the page, and `nextInMs` is the wait that follows if it fails again. */
  reload: { attempt: number; nextInMs: number } | null;
}

const none = (ignored = false): Step => ({ ignored, declared: false, scheduled: null, reload: null });

/** The wait before the reload that follows `attempts` reloads already made. */
const gapAfter = (cfg: PageHealthConfig, attempts: number) => cfg.gapsMs[Math.min(attempts, cfg.gapsMs.length - 1)];

const fresh = (kind: EpisodeKind, at: number): Episode =>
  ({ kind, since: at, attempts: 0, nextReloadAt: null, declared: false, loaded: false, code: null, reason: null });

/** The page's main frame failed to load. Error -3 and sub-frames are not failures. */
export function onLoadFailed(h: PageHealth, cfg: PageHealthConfig, at: number, code: number, isMainFrame: boolean): Step {
  if (!isMainFrame || code === -3 || h.asleep || h.quit) return none(true);
  const e = (h.episode ??= fresh('load', at));
  if (e.kind !== 'integrity') {
    e.code = code;
    e.loaded = false;
    // A reload already waiting is kept: a second failure inside the wait must not add a second reload.
    if (e.nextReloadAt === null) e.nextReloadAt = at + gapAfter(cfg, e.attempts);
  }
  return { ...none(), scheduled: e.nextReloadAt === null ? null : { attempt: e.attempts + 1, inMs: e.nextReloadAt - at } };
}

/** The page's process went away. `reason` is Electron's own word for why. */
export function onRenderGone(h: PageHealth, cfg: PageHealthConfig, at: number, reason: string): Step {
  if (h.asleep || h.quit || reason === 'clean-exit') return none(true);
  const e = (h.episode ??= fresh('crash', at));
  e.reason = reason;
  if (reason === 'integrity-failure') {
    // A failure at once, with no counting and no retry.
    e.kind = 'integrity';
    e.nextReloadAt = null;
    const declared = !e.declared;
    e.declared = true;
    return { ...none(), declared };
  }
  if (e.kind === 'load') e.kind = 'crash';
  if (e.nextReloadAt === null && e.kind !== 'integrity') e.nextReloadAt = at + gapAfter(cfg, e.attempts);
  return { ...none(), scheduled: e.nextReloadAt === null ? null : { attempt: e.attempts + 1, inMs: e.nextReloadAt - at } };
}

/**
 * The page loaded. It ends NOTHING (QA-R20-1, ruled by Chief of Staff 2026-12-09): an episode, load or crash, ends on the
 * first good READ, because Needs you's "page did not load" is drawn to clear then, and a page that loads but never reads
 * must stay in its episode and be announced once. The call is kept so main still says what happened, and a later change
 * of this rule is one line.
 */
/** A good load is not a good read: it does not end the episode or restart its clock, it only changes what the words may say (the page is there). */
export function onLoaded(h: PageHealth) { if (h.episode?.kind === 'load') h.episode.loaded = true; }

/**
 * Whether a "finished loading" event is a real page. Chromium also finishes loading its own error page after a failed load, and
 * `getURL()` then still names the address that was attempted, so the URL cannot tell them apart (QA-R20-14). Two things can: the
 * load itself reported a main-frame failure since this load began (`failedSinceStart`), and the document that is actually there is
 * Chromium's (`documentProtocol` is "chrome-error:"). A page whose document cannot be asked is not counted as loaded.
 */
export function isRealLoad(failedSinceStart: boolean, documentProtocol: string | null): boolean {
  return !failedSinceStart && documentProtocol !== null && documentProtocol !== 'chrome-error:';
}

/** A read produced chats: the page works. Ends any episode, so the next failure starts a new one and may alert again. */
export function onRead(h: PageHealth) {
  h.episode = null;
}

/** Sleeping cancels everything: an account with no page has no timers. Waking starts fresh. */
export function onSleep(h: PageHealth) {
  h.asleep = true;
  h.episode = null;
}
export function onWake(h: PageHealth) {
  h.asleep = false;
  h.episode = null;
}

/** Quitting cancels everything: a reload during a 90-second shutdown would undo the quit work. */
export function onQuit(h: PageHealth) {
  h.quit = true;
  h.episode = null;
}

/** When main should next look: the earliest of the due reload and the moment N runs out. Null when nothing is pending. */
export function nextDueAt(h: PageHealth, cfg: PageHealthConfig): number | null {
  const e = h.episode;
  if (!e || h.asleep || h.quit) return null;
  const times = [e.nextReloadAt, e.declared ? null : e.since + cfg.failAfterMs].filter((t): t is number => t !== null);
  return times.length ? Math.min(...times) : null;
}

/** Called when `nextDueAt` has come. Declares the failure once N has run out, and issues the reload that is due. */
export function tick(h: PageHealth, cfg: PageHealthConfig, at: number): Step {
  const e = h.episode;
  if (!e || h.asleep || h.quit) return none(true);
  const step = none();
  if (!e.declared && at - e.since >= cfg.failAfterMs) {
    e.declared = true;
    step.declared = true;
  }
  if (e.nextReloadAt !== null && at >= e.nextReloadAt && e.kind !== 'integrity') {
    e.attempts += 1;
    e.nextReloadAt = null;
    step.reload = { attempt: e.attempts, nextInMs: gapAfter(cfg, e.attempts) };
  }
  return step;
}

/** What the account's state is now, for the screens: fine, counting towards N, or declared a failure. */
export interface PageStatus {
  state: 'ok' | 'counting' | 'failed';
  kind: EpisodeKind | null;
  /** The page has loaded but has not been read yet (only for a load episode). */
  loaded: boolean;
  /** Whole minutes the episode has lasted, rounded down. */
  minutes: number;
  /** Reloads made so far. */
  attempts: number;
  /** Until the next reload, or null when none is waiting. */
  nextInMs: number | null;
  reason: string | null;
}

export function pageStatus(h: PageHealth, cfg: PageHealthConfig, now: number): PageStatus {
  const e = h.episode;
  if (!e) return { state: 'ok', kind: null, loaded: false, minutes: 0, attempts: 0, nextInMs: null, reason: null };
  return {
    state: e.declared || now - e.since >= cfg.failAfterMs ? 'failed' : 'counting',
    kind: e.kind, loaded: e.loaded, minutes: Math.floor((now - e.since) / 60_000), attempts: e.attempts,
    nextInMs: e.nextReloadAt === null ? null : Math.max(0, e.nextReloadAt - now), reason: e.reason,
  };
}
