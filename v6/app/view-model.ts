// What the screens draw. The main process computes this from core and pushes it; the renderer only renders,
// which is what keeps every number in one place and the UI free of rules.
//
// Nothing here decides anything on its own: waiting comes from snapshot, grouping from rollup, elapsed time
// from business-hours, freshness from freshness. This file only shapes their answers for the screen.
import type { ModuleHealth } from '../channels/index.ts';
import { elapsedBusinessMinutes, isOpen } from '../core/business-hours.ts';
import { CHANNELS, hoursFor, type Config } from '../core/config.ts';
import { describeFreshness } from '../core/freshness.ts';
import { dailyResponse, responseStats, type ResponseTimes } from '../core/response-times.ts';
import { buildRollup } from '../core/rollup.ts';
import { readableAccounts } from '../core/schedule.ts';
import { DAY_MS, dayKey, startOfDay } from '../core/days.ts';
import { callsIn, type Calls } from '../core/calls.ts';
import { lostLoginTimeline, readerTimeline, signedOutSince, type Events, type TimelineItem } from '../core/events.ts';
import { customerFor, tagsInUse, type Customers } from '../core/customers.ts';
import { durationText } from '../core/duration.ts';
import { ageMinutes, needingReply, spread, type Reviews } from '../core/reviews.ts';
import { keptRows, keptTotal, sizeText, type KeptRow, type KeptSizes } from '../core/kept.ts';
import { admissionSentence, mayRun, type Admission } from '../core/admission.ts';
import { engineSentence, MODELS, offState, suggestModel, type EngineState, type ModelChoice } from '../core/assistant.ts';
import { morningSplit } from '../core/digest.ts';
import type { History } from '../core/history.ts';
import { buildReport, watchedText, weekEnding, type Report } from '../core/report.ts';
import { explain } from '../core/reply-need.ts';
import { awaitingChats, awaitingSplit, isOpenedOnPhone, lastCaptured, notCustomerWhy, openedOnPhone, setAside, type Judge, type Snapshots } from '../core/snapshot.ts';
import { CAP_HEALTH_TITLE, capCell, capFact, capHeadline, capHealthDetail, capNeedsDetail, capNeedsTitle, capSentence, capState, type ReadCap } from '../core/read-cap.ts';
import { accountRead, BEHIND_MINUTES, directionNote, needsOwner, notReading, readWords, scopeFreshness, whenText, type AccountRead, type AccountReadInput, type ReadPhase, type ReadWords } from '../core/read-state.ts';
import type { PageStatus } from '../core/page-health.ts';
import type { Overrides } from '../core/awaiting-overrides.ts';
import type { CloudState } from '../core/cloud-auth.ts';
import type { OwnerView, WorkspaceState } from './workspace.ts';
import type { UpdateState } from '../core/update.ts';

/** How close to the target counts as "due soon". The design's warning window. */
const DUE_SOON_MINUTES = 5;
/** The meter runs to three times the target, so being past it is visible before the number is read. */
const METER_SCALE = 3;

export type Tone = 'ok' | 'due' | 'late' | 'neutral';
/** Every screen in the shell. Main only cares which ones show an account: its page is laid over 'dock'. */
export type Route =
  | 'line' | 'dock' | 'set-aside' | 'digest'
  | 'accounts' | 'account-detail' | 'reader' | 'lost-login'
  | 'reviews' | 'reports' | 'assistant' | 'settings' | 'owner' | 'help';

/** Screens that are about one account, so navigating to them keeps that account in view. */
export const ACCOUNT_ROUTES: readonly Route[] = ['dock', 'account-detail', 'lost-login'];

export interface Figure { label: string; value: string; unit: string; note: string; tone: Tone; trend?: number[] }

/** One range of the Reports screen: the core report plus the sentences and facts drawn from it. */
export interface ReportRange {
  label: string;
  report: Report;
  headline: string;
  summary: string;
  /** Said when the app has recorded fewer days than the range covers, so a short history is not read as a full one. */
  coverage: string | null;
  /** The bold start of the coverage sentence on the Reports bar, "Recorded 3 of 7 days"; the rest follows it. */
  coverageLead: string | null;
  /** The same sentence as the support report carries, one place's words for what this PC covers (FG14). */
  coverageFull: string;
  /** What is timed and what is not, for the Reply times tab. */
  replyCoverage: string;
  /** Replies measured by the pre-6.4 rule in this range, summed here so no screen adds. */
  repliesBefore64: number;
  /** Per day: Recorded, Partly recorded ("35 min") or Not recorded, with a word for the chart's tooltip. */
  dayStates: { state: 'recorded' | 'partly' | 'none'; label: string }[];
  /** Set when this range was not recorded for as many days as the one before: no arrows, and this sentence instead. */
  notComparable: string | null;
  facts: Figure[];
  /** One label per day, blank where the axis would crowd. */
  dayLabels: string[];
}

/** The weekly report document: every sentence computed from the week's figures, none phrased by a model. */
export interface WeeklyDoc {
  which: 'this' | 'last';
  title: string;
  hasData: boolean;
  coverage: string | null;
  lede: string;
  facts: Figure[];
  dayLabels: string[];
  report: Report;
  lookAt: string[];
  wentWell: string[];
}

export interface DigestView {
  hasData: boolean;
  title: string;
  summary: string;
  /** Still waiting from before the location closed (or before midnight), oldest first, at most 12. */
  owed: { accountId: string; accountName: string; key: string; customer: string; preview: string; since: number; asOf: boolean }[];
  /** Set when any account behind the figures has not been read on this run: the digest is about an earlier read, and says when. */
  stale: { asOf: string; what: string; reading: boolean } | null;
  /** False until every account behind the figures has been read on this run (and, for WhatsApp, has settled): "who wrote since" is not known. */
  sinceKnown: boolean;
  /** Heading of the right-hand panel: "Yesterday, by location", or "The last recorded days" when yesterday was not recorded. */
  recentLabel: string;
  /** "Wednesday and Thursday were not recorded: the app did not run.", or null. */
  recentNote: string | null;
  owedTotal: number;
  /** Missed calls from the last two days that nobody has returned. */
  callsNotReturned: number;
  owedLabel: string;
  overnight: number;
  overnightNote: string;
  /** Yesterday per location, with the 14 days before it as a trend of the days that had replies. */
  yesterday: { name: string; replies: number; onTimePercent: number | null; medianMinutes: number | null; trend: (number | null)[]; dayName: string }[];
}

/** A missed call, with who called taken from the snapshot, and whether and how it was returned. */
export interface CallRow {
  accountId: string;
  accountName: string;
  location: string;
  key: string;
  customer: string;
  at: number;
  returnedAt: number | null;
  returnedBy: 'message' | 'call' | null;
}

export interface ReportsView {
  ranges: { today: ReportRange; week: ReportRange; month: ReportRange };
  weekly: { this: WeeklyDoc; last: WeeklyDoc };
  /** The location these reports cover, or null for every location. */
  scope: string | null;
  targetMinutes: number;
  /** Customers waiting over a day now, oldest first. */
  backlog: { accountId: string; accountName: string; key: string; customer: string; preview: string; since: number; waited: number }[];
  /** Missed calls not returned yet, newest first, from the last month. */
  unansweredCalls: CallRow[];
  /** Missed calls in each range, newest first. */
  calls: { today: CallRow[]; week: CallRow[]; month: CallRow[] };
}

export interface QueueRow {
  accountId: string;
  accountName: string;
  location: string;
  channel: string;
  /** The chat's identity within its account. Names repeat; this does not. */
  key: string;
  customer: string;
  preview: string;
  /** Minutes waited inside the location's working hours. */
  waited: number;
  status: string;
  tone: Tone;
  /** 0–100 across the meter, and where the target sits on it. */
  fill: number;
  target: number;
  targetMinutes: number;
  lastActivity: number;
  /** The location is open now, so the wait is growing. */
  open: boolean;
  /**
   * Set when this figure is from an earlier read (the account has not been read on this run, or its reader is not working):
   * "As of Tue 6:10 pm". Such a row is dimmed, never coloured, and counted nowhere. Null for a counted row.
   */
  asOf: string | null;
  /** An Instagram thread that was waiting and has been opened on the phone: "Answered on the phone? Not known since …". Listed apart, counted nowhere, never coloured. */
  opened: boolean;
}

/**
 * What this PC knows about one counted account's reading, in the words every screen uses (core/read-state.ts). `current`
 * is whether its figures are this run's reading; `partial` whether they are first figures (a store still filling, or the
 * saved list), which carry a "+" and are never "caught up".
 */
export interface ReadView extends ReadWords {
  phase: ReadPhase;
  /** The page cannot be read: a failure episode, counted as "not reading" (Design, ruling 7). */
  unreadable: boolean;
  /** Counted as "not reading" in the title bar and the Accounts summary: any failure episode, from its first minute (Design ruling 12). */
  notReading: boolean;
  current: boolean;
  lastRead: number | null;
  partial: boolean;
  /** Chats the last read handed over, and how many of them did not say who wrote last. */
  handedOver: number;
  unknown: number;
  /** "12 of 714 chats are not counted yet: …", or null. Shown beside a working reader; never a state of its own. */
  note: string | null;
}

/** What main knows that the snapshot does not: this run's clock and the per-account episodes. Absent in a preview. */
export interface ReadFacts {
  startedAt: number;
  /** The capture that was on disk when this run started. */
  beforeStart: number | null;
  firstReadAt: number | null;
  page: PageStatus;
  notReadySince: number | null;
  failAfterMs: number;
  /** Why `notReadySince` is set: the store has not built its chats, or it has not said who wrote last (core/read-state.ts). */
  notReadyKind: 'store' | 'direction' | 'page' | null;
  loading: 'store-filling' | 'saved-list' | null;
}

/**
 * The line for one location (or "All"), computed here so a screen never counts a row it was handed and a location's pill
 * is the same number as its headline: the filter runs BEFORE the cut, and every count is of the whole filtered queue.
 */
export interface LineView {
  /** Counted rows, longest first, at most ROW_LIMIT of them. */
  rows: QueueRow[];
  /** Everyone counted in this view, not only the rows drawn. */
  total: number;
  late: number;
  due: number;
  /** Some counted account here is on first figures, or has chats not counted yet: its own figures are only part. */
  partial: boolean;
  /** Every count here is "at least": the figures are partial, or some account here has not been read on this run. */
  atLeast: boolean;
  /** The count the pill and the rail badge show: "3", "3+", or "—" when no account here has a current read. */
  countText: string;
  /** Channels with an account here that is waiting for its first read, for "WhatsApp not read yet". */
  unread: string[];
  /** Why a count here is only a floor, in the drawing's words ("WhatsApp still loading", "WhatsApp not read yet"), or "". */
  floorNote: string;
  /** When the dimmed rows are from: "Tue 6:10 pm", or "earlier reads" when they come from several. Empty without any. */
  asOfWhen: string;
  /** Chats whose direction is not known, summed over the accounts here. */
  notCounted: number;
  /** "Showing the longest 60 of 396. Choose a location above to see all of its own." Null when nothing was cut. */
  cut: string | null;
  /** Rows from accounts that have not been read on this run: dimmed, "as of", counted nowhere. */
  asOfRows: QueueRow[];
  /** Threads opened on the phone since they were last seen waiting: not known to be answered. Neutral, counted nowhere. */
  openedRows: QueueRow[];
  openedTotal: number;
  asOfTotal: number;
  /** How many counted accounts are here, and how many have a current read. */
  accounts: number;
  current: number;
  /** Counted accounts here that are waiting for a first read, as opposed to failed or signed out. */
  reading: number;
  /** The title bar's words: the oldest read in scope, or first figures. `ring` while anything is not current or partial. */
  fresh: { text: string; /** The date and the counts apart: a bar too narrow for both keeps the counts. */ lead: string; tail: string; ring: boolean; allCurrent: boolean };
  /** The headline and the sentence under a caught-up line, in the drawing's words. */
  title: string;
  caught: { title: string; note: string } | null;
  /** "WhatsApp" etc.: the channels on first figures here, for "WhatsApp still loading". */
  loading: string[];
  /** Who is waiting on each channel, of the whole counted queue here, never of the rows drawn (screens compute no figures). */
  channelCounts: { channel: string; name: string; count: number }[];
  /** Per location, of the whole counted queue: how many wait, how many are late, how many accounts and how many of them have a read from this run. */
  laneStats: Record<string, { total: number; late: number; accounts: number; current: number; channels: { channel: string; name: string; count: number }[]; asOf: number; asOfWhen: string[]; opened: number }>;
  /** When the opened-on-the-phone threads were last known waiting ("Tue 6:10 pm"), from all of them, not the 60 drawn; "earlier reads" when they differ. */
  openedWhen: string;
  /** When this PC last read any account here ("Tue 6:10 pm"), or empty when it never has. For the sentence before a first read. */
  lastReadWhen: string;
}

const ROW_LIMIT = 60;

/** A waiting chat that is off the line without a reply, and why. */
export interface SetAsideRow {
  accountId: string;
  accountName: string;
  key: string;
  customer: string;
  preview: string;
  why: 'Handled' | 'Snoozed' | 'Closed by rule' | 'Not a customer';
  /** Only the owner's own marks can be put back from here; a rule is changed in Settings. */
  canPutBack: boolean;
  /** For a closure, the rule's reason; for a mark, what brings it back. */
  next: string;
  /** When a snooze ends. */
  until: number | null;
  /** When it left the line: the mark, or the message that closed it. */
  at: number;
}

/** Enough rows to check the rule's work without drawing hundreds. */
const SET_ASIDE_ROWS = 200;

export interface ReaderHealth { id: string; name: string; tone: Tone; status: string; detail: string }

/** One line of what the reads did, said the way a person would. Drawn by the lost-login and reader screens. */
export interface TimelineRow { at: string; tone: Tone | 'neutral'; title: string; detail: string }

/** One Google profile on the Reviews screen. Counts cover the latest reviews Google shows, and say so. */
export interface ReviewProfileView {
  accountId: string;
  name: string;
  location: string;
  rating: number | null;
  total: number | null;
  /** How many reviews the last read saw, and whether Google has more beyond them. */
  loaded: number;
  more: boolean;
  unanswered: number;
  /** The latest reviews by stars, five down to one. */
  spread: number[];
  /** When the reviews were last read, or null before the first read. */
  readAt: number | null;
  signedOut: boolean;
}

export interface ReviewRow { id: string; accountId: string; location: string; reviewer: string; text: string; stars: number; age: string; replied: boolean }

export interface ReviewsView {
  /** Accounts on the Google channel, whether or not they have been read yet. */
  profiles: ReviewProfileView[];
  /** Unanswered reviews across the profiles in scope, worst first, then oldest. */
  needing: ReviewRow[];
  /** Every review the reads saw, newest first. */
  recent: ReviewRow[];
}

/** One customer's panel: what the app has seen of them, and what the owner wrote about them. */
export interface CustomerCard {
  /** "Seen by the app": only things the reads actually saw, newest first. */
  seen: { label: string; value: string }[];
  note: string;
  tags: string[];
}

/** The docked account's customers, by conversation key: main does not know which chat the screen has open. */
export interface CustomerView {
  accountId: string;
  byKey: Record<string, CustomerCard>;
  /** Tags already used anywhere, offered so the same word is not typed two ways. */
  suggestions: string[];
}

export interface AccountDetail {
  id: string;
  name: string;
  location: string;
  channel: string;
  /** False for a channel with no reader today: the screen says so rather than showing zeroes. */
  reads: boolean;
  signedOut: boolean;
  asleep: boolean;
  capturedAt: number | null;
  /** What this PC knows about this account's reading, in the words every screen uses. Null for a channel with no reader. */
  read: ReadView | null;
  freshness: { text: string; isStale: boolean; hasData: boolean };
  figures: Figure[];
  /** Median first reply per local day, oldest first, with the target to draw against. */
  daily: { label: string; median: number; count: number }[];
  targetMinutes: number;
  /** `icon` only where the mark is not a tone's own: the read-limit line carries the three-dot sign, in ink. */
  health: { tone: Tone; title: string; detail: string; icon?: 'more' | 'clock' }[];
  queue: QueueRow[];
}

/**
 * An account whose last read stopped at the owner's limit (core/read-cap.ts), with every surface's words already
 * made, so the screens compute nothing. `headline` and `settings` follow the account name, which the screen draws
 * in bold and never wraps. `inScope` is whether the title bar's location filter includes it: the headline follows
 * that filter, Needs you and Settings do not.
 */
export interface ReadCapRow {
  accountId: string;
  accountName: string;
  location: string;
  inScope: boolean;
  headline: string;
  settings: string;
  needsTitle: string;
  needsDetail: string;
  /** The assistant's fact for this account (core/read-cap.ts), whole: it names the account itself. */
  fact: string;
}

export interface UiState {
  theme: 'system' | 'light' | 'dark';
  route: Route;
  /** Which account the account screens are about, and whose page may be on screen. */
  visible: string | null;
  meta: string;
  freshness: { text: string; isStale: boolean; hasData: boolean };
  strip: { tone: Tone; text: string } | null;
  figures: Figure[];
  split: { needsReply: number; backlog: number; closedAutomatically: number; unreadable: number };
  queue: QueueRow[];
  queueTotal: number;
  /** Everyone waiting per location name ("No location" for none), counted from the whole queue, not the rows drawn. */
  queueByLocation: Record<string, number>;
  /** The line per location, keyed "All" or the location's name: the filter runs before the cut, and the title bar follows it. */
  lines: Record<string, LineView>;
  /** What this PC knows about each counted account's reading, by account id. */
  accountReads: Record<string, ReadView>;
  setAside: SetAsideRow[];
  setAsideTotal: number;
  /** Built only while Reports is open. */
  reports: ReportsView | null;
  /** Built only while the morning digest is open. */
  digest: DigestView | null;
  locations: { name: string; waiting: number; onTimePercent: number; tone: Tone; accounts: number }[];
  /** Every account. `reads` is whether its channel has a reader; `counted` whether the owner has it counted. */
  accounts: { id: string; name: string; channel: string; location: string; waiting: number | null; asOfWaiting: number | null; signedOut: boolean; asleep: boolean; reads: boolean; counted: boolean; capNote: string | null }[];
  /** Every counted, signed-in account whose last read stopped at the limit. Empty when none did or none is known. */
  readCaps: ReadCapRow[];
  reads: boolean;
  detail: AccountDetail | null;
  /** One line per channel reader, so a channel that stopped working is named instead of averaged away. */
  modules: ReaderHealth[];
  /** The docked customer's panel. Built only while a chat is docked. */
  customer: CustomerView | null;
  /** Built only while Reviews is open. */
  reviews: ReviewsView | null;
  /** What this PC is holding, for Settings › Privacy. Null on every other screen: it is measured from disk. */
  kept: { rows: KeptRow[]; sizes: string[]; total: string } | null;
  /** Whether this copy has been let in at all, and what to say while it has not (core/admission.ts). */
  gate: { phase: Admission['phase']; mayRun: boolean; sentence: string };
  /** The local assistant: its engine's state in a sentence, and the model suggested for this PC. */
  assistant: { state: EngineState; sentence: string; suggested: ModelChoice; memoryGB: number; models: ModelChoice[] };
  /** Signing in to the workspace: unavailable in a build without the project's config, else signed out, waiting or in. */
  cloud: CloudState;
  /** The workspace this PC belongs to, and whether its setup is in step. */
  workspace: WorkspaceState;
  /** The product owner's console: empty and isOwner false for everyone else. */
  owner: OwnerView;
  /** A newer version, if one has been found. Nothing downloads or installs by itself. */
  update: UpdateState;
  /** The version running now. */
  version: string;
  /** True until the "moving from the previous version" screen has been read. */
  upgraded: boolean;
  /** What led up to this account losing its login, and since when. Built only while that screen is open. */
  lostLogin: { since: number | null; items: TimelineRow[] } | null;
  /** What each channel's reader has been doing, across every account on it. Built only while Readers is open. */
  readerStory: Record<string, TimelineRow[]>;
  settings: Config['settings'];
  /** Settings › Opening hours: each location's hours as written (holidays kept apart), and the holidays. */
  openingHours: { locations: { name: string; accounts: number; hours: Config['locations'][number]['hours'] }[]; holidays: Config['holidays'] };
}

export interface Context {
  now: number;
  /** What this PC is holding, measured from disk. Only while Settings is open. */
  kept?: KeptSizes;
  /** The gate's verdict. Absent in a preview, which is not gated. */
  gate?: Admission;
  /** The day records. Only read while Reports is open. */
  history?: History;
  /** Missed calls and whether they were returned. */
  calls?: Calls;
  /** What each account's reads did. Only read while the lost-login or reader screen is open. */
  events?: Events;
  /** Notes, tags and what the reads have seen of each customer. Only read while a chat is docked. */
  customers?: Customers;
  /** Each Google profile's latest reviews, rating and total. Only read while Reviews is open. */
  reviews?: Reviews;
  /** The local assistant's engine, and this PC's memory for suggesting a model. */
  assistant?: EngineState;
  memoryGB?: number;
  /** Who is signed in to the workspace, if anyone. Never the tokens. */
  cloud?: CloudState;
  workspace?: WorkspaceState;
  owner?: OwnerView;
  update?: UpdateState;
  version?: string;
  /** The first launch after everything came across from v5: the upgrade screen, once. */
  upgraded?: boolean;
  /** The location chosen in the title bar, or null for all. Reports and their exports cover only that location. */
  scope?: string | null;
  /**
   * What main knows about each counted account's reading on this run. Absent in a preview and in older tests: then an
   * account with a snapshot is taken as current, because there is no run of its own to compare against.
   */
  reads?: Record<string, ReadFacts>;
  route: Route;
  visible: string | null;
  /** Accounts whose last read found a sign-in screen. Their figures are hidden, never guessed. */
  signedOut: Set<string>;
  /** Accounts with no page open right now. Their numbers are the last ones read, not live. */
  asleep: Set<string>;
  modules: ModuleHealth[];
}

/** The one judge: the owner's marks, the closed-chat setting and the not-a-customer rules. Main uses it too, so
 *  the day records and alerts cannot count a chat the screens leave out. */
export const judgeFor = (config: Config, overrides: Overrides, now: number): Judge =>
  ({ now, overrides, filterClosed: config.settings.filterClosedConversations, notCustomers: config.settings.notCustomers });

// A signed-out account's last snapshot is history, not a live queue: its chats stay off the line and out of
// the counts until it reads again, exactly as its figures are hidden rather than guessed.
const liveIds = (config: Config, signedOut: Set<string>) =>
  readableAccounts(config).map((a) => a.id).filter((id) => !signedOut.has(id));

/**
 * Everyone waiting now, longest first and not cut to what the screen draws: the alerts need the newest too. An account
 * in `notCurrent` (not read on this run, or its reader is not working) is left out: its figures are "as of", not now,
 * so they are counted nowhere and alert nobody.
 */
export function waitingQueue(config: Config, snapshots: Snapshots, overrides: Overrides, now: number, signedOut: Set<string>, notCurrent: ReadonlySet<string> = new Set()): QueueRow[] {
  const judge = judgeFor(config, overrides, now);
  return liveIds(config, signedOut).filter((id) => !notCurrent.has(id)).flatMap((id) => queueFor(config, snapshots, judge, id, now)).sort((x, y) => y.waited - x.waited);
}

const OK_PAGE: PageStatus = { state: 'ok', kind: null, loaded: false, minutes: 0, attempts: 0, nextInMs: null, reason: null };
/** The rule's N, as the owner is told it. The test knob shortens the real clock, never the words. */
const FAIL_MINUTES = 5;

/**
 * What this PC knows about each counted account's reading. With main's facts it is the real thing; without them (a
 * preview, an older test) an account that has a snapshot is taken as current, because there is no run to compare it with.
 */
export function readViews(config: Config, snapshots: Snapshots, ctx: Pick<Context, 'now' | 'signedOut' | 'asleep' | 'reads'>): Record<string, ReadView> {
  const out: Record<string, ReadView> = {};
  for (const a of readableAccounts(config)) {
    const snap = snapshots[a.id];
    const f = ctx.reads?.[a.id];
    const input: AccountReadInput = {
      now: ctx.now, startedAt: f?.startedAt ?? 0, capturedAt: snap?.capturedAt ?? null, beforeStart: f?.beforeStart ?? null,
      firstReadAt: f ? f.firstReadAt : (snap?.capturedAt ?? null), signedOut: ctx.signedOut.has(a.id),
      page: f?.page ?? OK_PAGE, notReadySince: f?.notReadySince ?? null, notReadyKind: f?.notReadyKind ?? null, failAfterMs: f?.failAfterMs ?? FAIL_MINUTES * 60_000,
      // "Behind" is ten minutes without a read; an owner who set a slower read than five minutes is not "behind" between reads.
      behindMs: Math.max(BEHIND_MINUTES * 60_000, 2 * config.settings.readEverySeconds * 1000),
    };
    let r: AccountRead = accountRead(input);
    if (!f && r.phase === 'behind') r = { ...r, phase: 'current', current: true };
    const channel = CHANNELS[a.channel].name;
    const handedOver = snap?.chats.length ?? 0;
    const unknown = snap ? snap.chats.filter((c) => c.lastMessageFromMe === null).length : 0;
    const loading = r.phase === 'current' ? f?.loading ?? null : null;
    const words = readWords(r, {
      now: ctx.now, channel, asleep: ctx.asleep.has(a.id), readEverySeconds: configReadEvery(config), failMinutes: FAIL_MINUTES, loading,
      notReady: f?.notReadyKind ? { kind: f.notReadyKind, unknown, handedOver } : null,
    });
    out[a.id] = {
      ...words, phase: r.phase, unreadable: r.unreadable, notReading: notReading(r), current: r.current, lastRead: r.lastRead, partial: loading !== null, handedOver, unknown,
      // A working reader that was not told who wrote last in some chats says how many are not counted (never a state).
      note: (r.phase === 'current' || r.phase === 'behind') && !f?.notReadyKind ? directionNote(unknown, handedOver, channel) : null,
    };
  }
  return out;
}

const configReadEvery = (config: Config) => config.settings.readEverySeconds;

const plural1 = (n: number, one: string, many = `${one}s`) => `${n.toLocaleString('en-GB')} ${n === 1 ? one : many}`;

/** The line for one location (or "All") from the whole counted queue: the filter runs before the cut. */
function lineView(scopeName: string, ids: string[], reads: Record<string, ReadView>, config: Config, queue: QueueRow[], asOfRows: QueueRow[], openedAll: QueueRow[], now: number): LineView {
  const here = new Set(ids);
  const counted = queue.filter((q) => here.has(q.accountId));
  const views = ids.map((id) => reads[id]).filter((r): r is ReadView => !!r);
  const late = counted.filter((q) => q.tone === 'late').length;
  const due = counted.filter((q) => q.tone === 'due').length;
  const total = counted.length;
  const accounts = views.length;
  const current = views.filter((r) => r.current).length;
  const reading = views.filter((r) => r.phase === 'reading-now').length;
  const notCounted = views.reduce((n, r) => n + r.unknown, 0);
  const loading = [...new Set(ids.filter((id) => reads[id]?.partial).map((id) => CHANNELS[config.accounts.find((a) => a.id === id)!.channel].name))];
  const partial = loading.length > 0 || notCounted > 0;
  // Some account here has no read from this run: whatever is counted is a floor, not the number.
  const atLeast = partial || (current > 0 && current < accounts);
  const unread = [...new Set(ids.filter((id) => reads[id] && !reads[id].current && reads[id].phase !== 'signed-out')
    .map((id) => CHANNELS[config.accounts.find((a) => a.id === id)!.channel].name))];
  const countText = accounts === 0 ? String(total) : current === 0 ? '—' : `${total.toLocaleString('en-GB')}${atLeast ? '+' : ''}`;
  const f = scopeFreshness(views, now);
  const fresh = f.allCurrent && loading.length
    ? { text: `First figures · ${loading.join(' and ')} still loading`, lead: 'First figures', tail: `${loading.join(' and ')} still loading`, ring: true, allCurrent: false }
    : { text: f.text, lead: f.lead, tail: f.tail, ring: !f.allCurrent, allCurrent: f.allCurrent };
  const asOf = asOfRows.filter((q) => here.has(q.accountId));
  const opened = openedAll.filter((q) => here.has(q.accountId));
  const readAt = f.oldest === null ? '' : whenText(f.oldest, now);

  let title: string;
  let caught: LineView['caught'] = null;
  if (current === 0 && accounts > 0) {
    title = reading > 0 ? 'Reading now' : 'Nothing is being read';
  } else if (total > 0) {
    title = atLeast ? `At least ${plural1(total, 'customer is', 'customers are')} waiting` : `${plural1(total, 'customer is', 'customers are')} waiting`;
  } else if (partial) {
    title = 'Nobody counted yet';
  } else if (current === accounts && opened.length > 0) {
    // Every account was read and nobody is counted as waiting, but some threads were opened on the phone: unknown is not caught up.
    title = 'Nobody is waiting';
    caught = { title: 'Not all caught up', note: `${plural1(opened.length, 'Instagram thread')} ${opened.length === 1 ? 'was' : 'were'} opened on the phone. Whether ${opened.length === 1 ? 'it was' : 'they were'} answered is not known.` };
  } else if (current === accounts) {
    title = 'Nobody is waiting';
    caught = { title: 'All caught up', note: `${accounts === 1 ? 'The account was' : `All ${accounts} accounts were`} read at ${readAt}.` };
  } else {
    title = 'Nobody is waiting in the accounts being read';
    caught = { title: 'Not all caught up', note: `${plural1(accounts - current, 'account')} ${accounts - current === 1 ? 'is' : 'are'} not being read, so nothing is counted for ${accounts - current === 1 ? 'it' : 'them'}.` };
  }
  return {
    rows: counted.slice(0, ROW_LIMIT), total, late, due, partial, atLeast, countText, unread, notCounted,
    floorNote: loading.length ? `${loading.join(' and ')} still loading` : unread.length ? `${unread.join(' and ')} not read yet` : '',
    asOfWhen: (() => { const when = [...new Set(asOf.map((q) => (q.asOf ?? '').replace(/^As of /, '')))]; return when.length === 1 ? when[0] : when.length ? 'earlier reads' : ''; })(),
    cut: total > ROW_LIMIT ? `Showing the longest ${ROW_LIMIT} of ${total.toLocaleString('en-GB')}.${scopeName === 'All' ? ' Choose a location above to see all of its own.' : ''}` : null,
    asOfRows: asOf.slice(0, ROW_LIMIT), asOfTotal: asOf.length, openedRows: opened.slice(0, ROW_LIMIT), openedTotal: opened.length, accounts, current, reading, fresh, title, caught, loading,
    channelCounts: channelCountsOf(counted),
    laneStats: laneStatsOf(counted, ids, reads, config, asOf, opened),
    openedWhen: (() => { const when = [...new Set(opened.map((r) => r.status.replace(/^.*not known since /i, '').replace(/\.$/, '')))]; return when.length === 1 ? when[0] : when.length ? 'earlier reads' : ''; })(),
    lastReadWhen: readAt,
  };
}

/** Who waits on each channel, of a whole queue. */
function channelCountsOf(rows: QueueRow[]): LineView['channelCounts'] {
  const counts = new Map<string, number>();
  for (const r of rows) counts.set(r.channel, (counts.get(r.channel) ?? 0) + 1);
  return [...counts].map(([channel, count]) => ({ channel, name: CHANNELS[channel as keyof typeof CHANNELS]?.name ?? channel, count })).sort((a, b) => b.count - a.count);
}

/** Each location's own totals, from the whole counted queue and from which of its accounts were read on this run. */
function laneStatsOf(rows: QueueRow[], ids: string[], reads: Record<string, ReadView>, config: Config, asOfAll: QueueRow[], openedAll: QueueRow[]): LineView['laneStats'] {
  const out: LineView['laneStats'] = {};
  const at = (location: string) => (out[location] ??= { total: 0, late: 0, accounts: 0, current: 0, channels: [], asOf: 0, asOfWhen: [], opened: 0 });
  for (const id of ids) {
    const a = config.accounts.find((x) => x.id === id);
    if (!a || !reads[id]) continue;
    const s = at(a.location || 'No location');
    s.accounts += 1;
    if (reads[id].current) s.current += 1;
  }
  for (const [location, s] of Object.entries(out)) {
    const here = rows.filter((r) => (r.location || 'No location') === location);
    s.total = here.length;
    s.late = here.filter((r) => r.tone === 'late').length;
    s.channels = channelCountsOf(here);
    const old = asOfAll.filter((r) => (r.location || 'No location') === location);
    s.asOf = old.length;
    s.asOfWhen = [...new Set(old.map((r) => (r.asOf ?? '').replace(/^As of /, '')))];
    s.opened = openedAll.filter((r) => (r.location || 'No location') === location).length;
  }
  return out;
}

export function buildUiState(config: Config, snapshots: Snapshots, times: ResponseTimes, overrides: Overrides, ctx: Context): UiState {
  const { now } = ctx;
  const judge = judgeFor(config, overrides, now);
  const readable = readableAccounts(config);
  const ids = readable.map((a) => a.id);
  const live = liveIds(config, ctx.signedOut);
  // What each counted account's reading is (core/read-state.ts). An account that has not been read on this run, or whose
  // reader is not working, is "as of": its figures are drawn dimmed under their date and counted nowhere, so a number
  // from Tuesday never reads as this minute's.
  const reads = readViews(config, snapshots, ctx);
  const notCurrent = new Set(Object.entries(reads).filter(([, r]) => !r.current).map(([id]) => id));
  const counted = live.filter((id) => !notCurrent.has(id));
  const split = awaitingSplit(snapshots, counted, judge, config.settings.backlogAfterDays);
  const stats = responseStats(times, ids, config.settings.slaMinutes, { now });
  const freshness = describeFreshness(lastCaptured(snapshots), now);

  const rollup = buildRollup(
    config.accounts.filter((a) => !notCurrent.has(a.id)).map((a) => ({
      id: a.id, name: a.name, location: a.location, supportsTiming: CHANNELS[a.channel].reads,
      signedOut: ctx.signedOut.has(a.id),
    })),
    snapshots, judge,
    { groupBy: 'location', slaMinutes: config.settings.slaMinutes, locations: locationRules(config) },
  );

  const queue = waitingQueue(config, snapshots, overrides, now, ctx.signedOut, notCurrent);
  const asOfRows = live.filter((id) => notCurrent.has(id) && snapshots[id])
    .flatMap((id) => queueFor(config, snapshots, judge, id, now, snapshots[id].capturedAt)).sort((x, y) => y.waited - x.waited);
  const openedRows = live.flatMap((id) => openedRowsFor(config, snapshots, judge, id, now)).sort((x, y) => y.lastActivity - x.lastActivity);
  const asideRows = setAside(snapshots, live, judge);

  // One line per location, and "All": the filter runs before the cut, and every count is of the whole filtered queue.
  const scopes = ['All', ...new Set([...config.locations.map((l) => l.name), ...readable.map((a) => a.location || 'No location')])];
  const lines = Object.fromEntries(scopes.map((s) => [s, lineView(s, ids.filter((id) => {
    const a = readable.find((x) => x.id === id)!;
    return s === 'All' || (a.location || 'No location') === s;
  }), reads, config, queue, asOfRows, openedRows, now)]));
  const all = lines.All;

  const pastTarget = queue.filter((q) => q.tone === 'late').length;
  const dueSoon = queue.filter((q) => q.tone === 'due').length;
  // The share of active chats that have an answer. Not the same as answering within the target, and not labelled
  // as if it were: a business can be caught up by the evening and still have kept everyone waiting an hour. With no
  // account read on this run, or a count that is only part, there is no figure: empty is not 100.
  const caughtUp: number | null = rollup.entities.length && !all.atLeast
    ? Math.round(rollup.entities.reduce((n, e) => n + e.onTimePercent, 0) / rollup.entities.length)
    : null;
  const plus = all.atLeast ? '+' : '';
  const floorNote = all.floorNote;
  const broken = ctx.modules.filter((m) => m.lastError && m.ok === 0);
  // A read that stopped at the limit is said wherever the figures are, in words from one place (core/read-cap.ts).
  // Only a counted, signed-in account: a signed-out one is already named under Sign in again, and its snapshot is
  // history. An old snapshot with no cap field is unknown and gets no mark.
  const readCaps: ReadCapRow[] = config.accounts.flatMap((a) => {
    const cap = cappedOf(snapshots, a.id);
    if (!cap || !CHANNELS[a.channel].reads || !a.professional || ctx.signedOut.has(a.id)) return [];
    return [{
      accountId: a.id, accountName: a.name, location: a.location, inScope: inScope(a.location, ctx.scope ?? null),
      headline: capHeadline(a.name, cap).slice(a.name.length), settings: capSentence(a.name, cap).slice(a.name.length),
      needsTitle: capNeedsTitle(a.name, cap), needsDetail: capNeedsDetail(cap), fact: capFact(a.name, cap),
    }];
  });

  return {
    theme: config.settings.theme,
    route: ctx.route,
    visible: ctx.visible,
    meta: `${config.locations.length} location${config.locations.length === 1 ? '' : 's'} · ${readable.length} account${readable.length === 1 ? '' : 's'} read${ctx.signedOut.size ? ` · ${ctx.signedOut.size} needs sign-in` : ''}`,
    freshness,
    // A reader that has never worked is said first: it means figures are missing, not that nobody is waiting.
    strip: broken.length
      ? { tone: 'late', text: `The ${broken.map((m) => m.name).join(' and ')} reader stopped working. Those figures are hidden rather than guessed; the other channels are unaffected.` }
      : dueSoon > 0
        ? { tone: 'due', text: `${dueSoon} customer${dueSoon === 1 ? '' : 's'} pass${dueSoon === 1 ? 'es' : ''} the ${config.settings.slaMinutes}-minute target within ${DUE_SOON_MINUTES} minutes.` }
        : ctx.signedOut.size
          ? { tone: 'neutral', text: `${ctx.signedOut.size} account${ctx.signedOut.size === 1 ? '' : 's'} need signing in again. Their figures are hidden rather than guessed.` }
          : null,
    figures: [
      { label: 'Waiting now', value: `${split.needsReply}${plus}`, unit: all.atLeast ? 'so far' : split.needsReply === 1 ? 'customer' : 'customers', note: all.atLeast ? (floorNote || 'Some chats are not counted yet') : split.backlog ? `${split.backlog} more in backlog` : 'Nothing older than the backlog line', tone: pastTarget ? 'late' : split.needsReply ? 'due' : 'ok' },
      { label: 'Past target', value: `${pastTarget}${plus}`, unit: `over ${config.settings.slaMinutes} min`, note: dueSoon ? `${dueSoon} due within ${DUE_SOON_MINUTES} min` : 'None due in the next few minutes', tone: pastTarget ? 'late' : 'ok' },
      caughtUp === null
        ? { label: 'Caught up', value: '—', unit: '%', note: all.loading.length ? `Counted once ${all.loading.join(' and ')} has settled` : 'Counted once every account is read', tone: 'neutral' }
        : { label: 'Caught up', value: String(caughtUp), unit: '%', note: 'Of the chats active today, those with an answer', tone: caughtUp >= 90 ? 'ok' : caughtUp >= 80 ? 'due' : 'late' },
      // Measured replies against the target — never a zero standing in for "nothing measured yet".
      { label: 'Answered on time', value: stats.hasData ? String(stats.slaPercent) : '—', unit: '%',
        note: stats.hasData ? `${stats.sampleCount} replies measured, target 90%` : 'No reply measured today',
        tone: !stats.hasData ? 'neutral' : stats.slaPercent >= 90 ? 'ok' : stats.slaPercent >= 80 ? 'due' : 'late' },
      { label: 'First reply', value: stats.hasData ? stats.medianMinutes.toFixed(0) : '—', unit: 'min median', note: stats.hasData ? `${stats.sampleCount} replies measured` : 'No reply measured today', tone: !stats.hasData ? 'neutral' : stats.medianMinutes <= config.settings.slaMinutes ? 'ok' : 'late' },
    ],
    split,
    queue: all.rows,
    queueTotal: queue.length,
    queueByLocation: queue.reduce<Record<string, number>>((n, q) => { const k = q.location || 'No location'; n[k] = (n[k] ?? 0) + 1; return n; }, {}),
    lines,
    accountReads: reads,
    setAside: asideRows.slice(0, SET_ASIDE_ROWS).map((x) => {
      const account = config.accounts.find((a) => a.id === x.account);
      return {
        accountId: x.account, accountName: account?.name ?? x.account, key: x.chat.conversationKey,
        customer: x.chat.customerName || x.chat.contactPhone || 'Unknown number', preview: x.chat.preview, at: x.at,
        why: x.kind === 'closed' ? 'Closed by rule' : x.kind === 'not-customer' ? 'Not a customer' : x.kind === 'handled' ? 'Handled' : 'Snoozed',
        canPutBack: x.kind === 'handled' || x.kind === 'snoozed' || (x.kind === 'not-customer' && x.marked),
        next: x.kind === 'closed' ? explain(x.verdict.reason)
          : x.kind === 'not-customer' ? (x.marked ? `${x.why}. Never counted until put back` : `${x.why}: change it in Settings › Look and reading`)
          : x.kind === 'handled' ? 'Returns if they write again' : 'Returns when the snooze ends',
        until: x.kind === 'snoozed' && x.override.kind === 'snoozed' ? x.override.until : null,
      };
    }),
    setAsideTotal: asideRows.length,
    // Every configured location, even one whose accounts have not been read on this run: its lane stays, with no figure.
    locations: [
      ...rollup.entities.map((e) => ({
        name: e.name, waiting: e.awaiting, onTimePercent: e.onTimePercent, accounts: e.accountIds.length,
        tone: (e.pastTarget ? 'late' : e.awaiting ? 'due' : 'ok') as Tone,
      })),
      ...config.locations.filter((l) => !rollup.entities.some((e) => e.name === l.name))
        .map((l) => ({ name: l.name, waiting: 0, onTimePercent: 0, accounts: config.accounts.filter((a) => a.location === l.name).length, tone: 'neutral' as Tone })),
    ],
    accounts: config.accounts.map((a) => ({
      id: a.id, name: a.name, channel: a.channel, location: a.location,
      // Only a reading from this run is "waiting now"; an older one is carried as asOfWaiting, with its date in accountReads.
      waiting: CHANNELS[a.channel].reads && a.professional && !notCurrent.has(a.id) ? waitingNow(config, snapshots, judge, a.id).length : null,
      asOfWaiting: CHANNELS[a.channel].reads && a.professional && notCurrent.has(a.id) && !ctx.signedOut.has(a.id) && snapshots[a.id] ? waitingNow(config, snapshots, judge, a.id).length : null,
      reads: CHANNELS[a.channel].reads,
      counted: a.professional,
      signedOut: ctx.signedOut.has(a.id),
      asleep: ctx.asleep.has(a.id),
      capNote: readCaps.some((r) => r.accountId === a.id) ? capCell(cappedOf(snapshots, a.id)!) : null,
    })),
    readCaps,
    reads: ids.length > 0,
    detail: ctx.visible ? detailFor(config, snapshots, times, judge, ctx) : null,
    reports: ctx.route === 'reports' ? reportsFor(config, snapshots, times, judge, ctx, live) : null,
    digest: ctx.route === 'digest' ? digestFor(config, snapshots, times, judge, ctx, live) : null,
    // A reader is "told" once an account on its channel has failed after N minutes; a channel with no account reads has no clock to wait for.
    modules: ctx.modules.map((m) => {
      const mine = config.accounts.filter((a) => (a.channel === m.id || (a.channel === 'whatsappbusiness' && m.id === 'whatsapp')) && CHANNELS[a.channel].reads && a.professional);
      return readerHealth(m, mine.length === 0 || mine.some((a) => reads[a.id] && needsOwner(reads[a.id]) && reads[a.id].phase !== 'signed-out'));
    }),
    customer: ctx.route === 'dock' && ctx.visible ? customerView(config, snapshots, ctx) : null,
    reviews: ctx.route === 'reviews' ? reviewsView(config, ctx) : null,
    // The screen shows what it is given: the rows, each size already in words, and the total.
    kept: ctx.kept ? { rows: keptRows(ctx.kept), sizes: keptRows(ctx.kept).map((r) => sizeText(r.bytes)), total: sizeText(keptTotal(ctx.kept)) } : null,
    assistant: {
      state: ctx.assistant ?? offState(config.settings.assistant.model),
      sentence: engineSentence(ctx.assistant ?? offState(config.settings.assistant.model)),
      suggested: suggestModel(ctx.memoryGB ?? 8), memoryGB: Math.round(ctx.memoryGB ?? 0), models: MODELS,
    },
    cloud: ctx.cloud ?? { phase: 'unavailable' },
    gate: {
      phase: ctx.gate?.phase ?? 'open',
      mayRun: ctx.gate ? mayRun(ctx.gate) : true,
      sentence: ctx.gate ? admissionSentence(ctx.gate, ctx.cloud?.phase === 'signed-in' ? ctx.cloud.email : null) : '',
    },
    workspace: ctx.workspace ?? { phase: 'signed-out' },
    owner: ctx.owner ?? { isOwner: false, workspaces: [] },
    update: ctx.update ?? { phase: 'none' },
    version: ctx.version ?? '',
    upgraded: ctx.upgraded ?? false,
    lostLogin: ctx.route === 'lost-login' && ctx.visible
      ? { since: signedOutSince(ctx.events ?? {}, ctx.visible), items: timelineRows(lostLoginTimeline(ctx.events ?? {}, ctx.visible, ctx.now), ctx.now) }
      : null,
    readerStory: ctx.route === 'reader'
      ? Object.fromEntries(ctx.modules.map((m) => [m.id, timelineRows(readerTimeline(ctx.events ?? {}, config.accounts.filter((a) => a.channel === m.id).map((a) => a.id), ctx.now), ctx.now)]))
      : {},
    settings: config.settings,
    openingHours: {
      locations: config.locations.map((l) => ({ name: l.name, accounts: config.accounts.filter((a) => a.location === l.name).length, hours: l.hours })),
      holidays: config.holidays,
    },
  };
}

/** The Reviews screen, for the location chosen in the title bar. Nothing here is guessed: a profile not read yet
 *  says so, and the counts are of the reviews Google showed, with whether it has more. */
function reviewsView(config: Config, ctx: Context): ReviewsView {
  const store = ctx.reviews ?? {};
  const accounts = config.accounts.filter((a) => a.channel === 'googlebusiness' && inScope(a.location, ctx.scope ?? null));
  const rows = (a: (typeof accounts)[number]) => (store[a.id]?.cards ?? []).map((c, i): ReviewRow => ({
    id: `${a.id}:${i}`, accountId: a.id, location: a.location || a.name, reviewer: c.reviewer, text: c.text, stars: c.stars, age: c.age, replied: c.replied,
  }));
  const profiles = accounts.map((a): ReviewProfileView => {
    const p = store[a.id];
    const cards = p?.cards ?? [];
    return {
      accountId: a.id, name: a.name, location: a.location || a.name, rating: p?.rating ?? null, total: p?.total ?? null,
      loaded: cards.length, more: p?.more ?? false, unanswered: cards.filter((c) => !c.replied).length, spread: spread(cards),
      readAt: p?.capturedAt || null, signedOut: ctx.signedOut.has(a.id),
    };
  });
  const all = accounts.flatMap(rows);
  const byAge = (r: ReviewRow) => ageMinutes(r.age) ?? Number.MAX_SAFE_INTEGER;
  const needing = needingReply(all.map((r) => ({ ...r }))) as ReviewRow[];
  return { profiles, needing, recent: [...all].sort((x, y) => byAge(x) - byAge(y)) };
}

/** The docked account's customers. Every line under "Seen by the app" is something a read saw: nothing is
 *  inferred, and a chat the app has only just met says so rather than showing an empty list. Only chats that are
 *  waiting or that the owner has written about are included: an account has hundreds of quiet ones.
 */
function customerView(config: Config, snapshots: Snapshots, ctx: Context): CustomerView | null {
  const account = config.accounts.find((a) => a.id === ctx.visible);
  if (!account) return null;
  const customers = ctx.customers ?? {};
  const day = (at: number) => new Date(at).toLocaleDateString(undefined, { day: 'numeric', month: 'short' });
  const time = (at: number) => new Date(at).toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });
  const spell = durationText;
  const byKey: Record<string, CustomerCard> = {};
  for (const chat of snapshots[account.id]?.chats ?? []) {
    const record = customerFor(customers, account.id, chat.conversationKey);
    if (!record && !chat.awaiting) continue;
    const seen: { label: string; value: string }[] = [
      { label: 'Now', value: chat.awaiting ? (isOpenedOnPhone(chat, ctx.now) ? 'Answered on the phone? Not known' : `Waiting since ${time(chat.lastActivity)}`) : 'Answered' },
    ];
    for (const a of [...(record?.answers ?? [])].reverse()) seen.push({ label: day(a.at), value: `Answered in ${spell(a.minutes)}` });
    if (!record?.answers.length) seen.push({ label: 'Replies', value: 'None measured yet on this chat' });
    if (record) {
      // The count only exists from the read that first saw them waiting; before that, say when we met them.
      seen.push({
        label: 'First seen',
        value: record.conversations
          ? `${day(record.firstSeen)}, ${record.conversations} time${record.conversations === 1 ? '' : 's'} on the line since`
          : day(record.firstSeen),
      });
    }
    byKey[chat.conversationKey] = { seen, note: record?.note ?? '', tags: record?.tags ?? [] };
  }
  return { accountId: account.id, byKey, suggestions: tagsInUse(customers) };
}

/** The time a line happened, said as a person would: "4:12 pm" today, "Tue, 4:12 pm" before that, "Now" for a line
 *  about the present. */
function timelineRows(items: TimelineItem[], now: number): TimelineRow[] {
  const today = new Date(now).toDateString();
  return items.map((i) => {
    if (i.at === null) return { ...i, at: 'Now' };
    const d = new Date(i.at);
    const time = d.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });
    return { ...i, at: d.toDateString() === today ? time : `${d.toLocaleDateString(undefined, { weekday: 'short' })}, ${time}` };
  });
}

/** A reader that fails sometimes is not the same as one that never works, and neither is one never used. */
function readerHealth(m: ModuleHealth, told: boolean): ReaderHealth {
  if (m.lastError && m.ok === 0) {
    // The fact ("Not reading") is said from the first failed read; the alarm is not. Until the app has declared a failure (one clock, N
    // minutes: Design ruling 13) the tone is ink, so Needs you does not list it.
    return { id: m.id, name: m.name, tone: told ? 'late' : 'neutral', status: 'Not reading', detail: `Nothing has been read. Last problem: ${m.lastError.replace(/\.$/, '')}.` };
  }
  if (m.lastError) {
    return { id: m.id, name: m.name, tone: 'due', status: 'Intermittent', detail: `${m.ok} good read${m.ok === 1 ? '' : 's'}, ${m.failed} failed. Last problem: ${m.lastError?.replace(/\.$/, '')}.` };
  }
  if (m.ok) return { id: m.id, name: m.name, tone: 'ok', status: 'Healthy', detail: `${m.ok} good read${m.ok === 1 ? '' : 's'} since the app started` };
  return { id: m.id, name: m.name, tone: 'neutral', status: 'Idle', detail: 'No read yet' };
}

/**
 * Customers waiting now: awaiting, and not older than the backlog line. Older ones are backlog, counted
 * separately by awaitingSplit with the same cutoff, so "waiting now" means the same thing on every screen.
 */
const waitingNow = (config: Config, snapshots: Snapshots, judge: Judge, accountId: string) => {
  const cutoff = judge.now - Math.max(1, config.settings.backlogAfterDays) * DAY_MS;
  return awaitingChats(snapshots, accountId, judge).filter((chat) => chat.lastActivity >= cutoff);
};

/** An account's reply target: its location's, or the app-wide one. */
export const targetFor = (config: Config, account: { location: string }) =>
  Math.max(1, config.locations.find((l) => l.name === account.location)?.slaMinutes ?? config.settings.slaMinutes);

const locationRules = (config: Config) =>
  Object.fromEntries(config.locations.map((l) => [l.name, { slaMinutes: l.slaMinutes, hours: hoursFor(config, l.name) }]));

/**
 * The queue of one account. With `asOfAt` the rows are from an earlier read: the wait is the wait AS OF that read, the tone
 * is neutral (an old figure is never coloured late: colour means lateness now) and the status says when it is from.
 */
function queueFor(config: Config, snapshots: Snapshots, judge: Judge, accountId: string, now: number, asOfAt: number | null = null): QueueRow[] {
  const account = config.accounts.find((a) => a.id === accountId);
  if (!account) return [];
  const target = targetFor(config, account);
  const upTo = asOfAt ?? now;
  return waitingNow(config, snapshots, judge, account.id).map((chat) => {
    // The clock only runs inside the location's working hours, so a message at closing time is not late by morning.
    const waited = Math.max(0, Math.round(elapsedBusinessMinutes(new Date(Math.min(chat.lastActivity, upTo)), new Date(upTo), hoursFor(config, account.location))));
    const remaining = target - waited;
    const asOf = asOfAt === null ? null : `As of ${whenText(asOfAt, now)}`;
    return {
      accountId: account.id, accountName: account.name, location: account.location, channel: account.channel,
      key: chat.conversationKey,
      customer: chat.customerName || chat.contactPhone || 'Unknown number',
      preview: chat.preview,
      waited,
      status: asOf ?? (remaining < 0 ? 'Past target' : remaining <= DUE_SOON_MINUTES ? `Due in ${remaining} min` : 'On time'),
      tone: (asOf ? 'neutral' : remaining < 0 ? 'late' : remaining <= DUE_SOON_MINUTES ? 'due' : 'ok') as Tone,
      fill: asOf ? 0 : Math.min(100, (waited / (target * METER_SCALE)) * 100),
      target: 100 / METER_SCALE,
      targetMinutes: target,
      lastActivity: chat.lastActivity,
      open: isOpen(hoursFor(config, account.location), now),
      asOf,
      opened: false,
    };
  });
}

/** The threads this account's page opened since they were last seen waiting: dated by that last sighting, never by a wait. */
function openedRowsFor(config: Config, snapshots: Snapshots, judge: Judge, accountId: string, now: number): QueueRow[] {
  const account = config.accounts.find((a) => a.id === accountId);
  if (!account) return [];
  const target = targetFor(config, account);
  return openedOnPhone(snapshots, account.id, judge).map((chat) => ({
    accountId: account.id, accountName: account.name, location: account.location, channel: account.channel,
    key: chat.conversationKey,
    customer: chat.customerName || chat.contactPhone || 'Unknown number',
    preview: chat.preview,
    waited: 0,
    status: `Answered on the phone? Not known since ${whenText(chat.carriedFrom ?? chat.lastActivity, now)}.`,
    tone: 'neutral' as Tone, fill: 0, target: 100 / METER_SCALE, targetMinutes: target, lastActivity: chat.lastActivity,
    open: isOpen(hoursFor(config, account.location), now), asOf: null, opened: true,
  }));
}

function detailFor(config: Config, snapshots: Snapshots, times: ResponseTimes, judge: Judge, ctx: Context): AccountDetail | null {
  const account = config.accounts.find((a) => a.id === ctx.visible);
  if (!account) return null;
  const reads = CHANNELS[account.channel].reads;
  const snap = snapshots[account.id];
  const target = targetFor(config, account);
  const stats = responseStats(times, [account.id], target, { now: ctx.now });
  const read = readViews(config, snapshots, ctx)[account.id] ?? null;
  // Figures from an earlier read are "as of" and neutral: the same rule as the line, so the page and the line agree.
  const asOfAt = read && !read.current && snap ? snap.capturedAt : null;
  const queue = reads ? queueFor(config, snapshots, judge, account.id, ctx.now, asOfAt) : [];
  queue.sort((a, b) => b.waited - a.waited);
  const pastTarget = queue.filter((q) => q.tone === 'late').length;
  const signedOut = ctx.signedOut.has(account.id);
  const cap = signedOut ? null : cappedOf(snapshots, account.id);
  const figure = (v: number) => v.toLocaleString('en-GB');
  const plus = read?.partial || (read?.unknown ?? 0) > 0 ? '+' : '';
  const readFresh = describeFreshness(snap?.capturedAt ?? null, ctx.now);

  return {
    id: account.id, name: account.name, location: account.location, channel: account.channel, reads, signedOut,
    asleep: ctx.asleep.has(account.id),
    capturedAt: snap?.capturedAt ?? null,
    read,
    // A read this run keeps the plain "Updated …"; one that is not current says whose figures these are instead.
    freshness: asOfAt !== null ? { text: `${read!.label} · ${read!.asOf!.replace(/^As of/, 'as of')}`, isStale: true, hasData: true } : readFresh,
    figures: reads ? [
      { label: 'Waiting now', value: `${queue.length}${asOfAt === null ? plus : ''}`, unit: asOfAt !== null ? read!.asOf!.replace(/^As of/, 'as of') : plus ? 'so far' : queue.length === 1 ? 'customer' : 'customers', note: asOfAt !== null ? 'Not counted until this account has been read' : pastTarget ? `${pastTarget} past the ${target}-minute target` : 'None past target', tone: asOfAt !== null ? 'neutral' : pastTarget ? 'late' : queue.length ? 'due' : 'ok' },
      { label: 'First reply', value: stats.hasData ? stats.medianMinutes.toFixed(0) : '—', unit: 'min median', note: stats.hasData ? `${stats.sampleCount} replies measured` : 'No replies measured yet', tone: !stats.hasData ? 'neutral' : stats.medianMinutes <= target ? 'ok' : 'late' },
      { label: 'Within target', value: stats.hasData ? String(stats.slaPercent) : '—', unit: '%', note: `Target is ${target} minutes`, tone: !stats.hasData ? 'neutral' : stats.slaPercent >= 90 ? 'ok' : stats.slaPercent >= 80 ? 'due' : 'late' },
      // A read that stopped at the limit says what the inbox held ("1,000 of 1,412"), or "at least" when the fallback
      // could not count it. One wording at every width (Design's ruling): the figure's unit is short enough never to
      // wrap, and the note carries the rest. The tone stays neutral: the mark is words, not a colour.
      cap
        ? { label: 'Chats read', value: figure(cap.limit), unit: cap.held === null ? 'at least' : `of ${figure(cap.held)}`, note: cap.held === null ? 'in the last read; the saved list holds more' : 'in the last read · stopped at the limit set in Settings', tone: 'neutral' }
        : { label: 'Chats read', value: String(snap?.chats.length ?? 0), unit: 'in the last read',
            note: !snap ? 'Never read' : [asOfAt !== null ? read!.asOf! : readFresh.text, read && read.unknown > 0 ? `${read.unknown} not counted yet` : ''].filter(Boolean).join(' · '), tone: 'neutral' },
    ] : [],
    daily: reads ? dailyResponse(times, [account.id], target, { days: 7, now: ctx.now }).map((d) => ({ label: d.label, median: Math.round(d.medianMinutes), count: d.count })) : [],
    targetMinutes: target,
    health: health(account.channel, reads, signedOut, ctx.asleep.has(account.id), snap?.chats.length ?? 0, snap ? describeFreshness(snap.capturedAt, ctx.now) : null, cap, read),
    queue: queue.slice(0, 40),
  };
}

/** The cap on an account's last read, or null when it reached the end or nothing is known (an old snapshot). */
const cappedOf = (snapshots: Snapshots, id: string): ReadCap | null => (capState(snapshots[id]) === 'capped' ? snapshots[id].capped! : null);

function health(channel: string, reads: boolean, signedOut: boolean, asleep: boolean, chats: number, freshness: { text: string; isStale: boolean } | null, cap: ReadCap | null = null, read: ReadView | null = null) {
  const lines: { tone: Tone; title: string; detail: string; icon?: 'more' | 'clock' }[] = [];
  if (!reads) {
    lines.push({ tone: 'neutral', title: 'No reader for this channel yet', detail: `${CHANNELS[channel as keyof typeof CHANNELS].name} has no oversight reader, so this account shows no figures rather than zeroes.` });
    return lines;
  }
  lines.push(signedOut
    ? { tone: 'late', title: 'Signed out', detail: 'The page is showing a sign-in screen, so nothing can be read. Its figures are hidden rather than guessed.' }
    : { tone: 'ok', title: 'Signed in on this PC', detail: 'The login is kept in this account\'s own session and survives a restart.' });
  // The reader's state, in the words of core/read-state.ts (the same ones the grid and Needs you use). A state the app is
  // working on is neutral with the clock sign (ink); a failure is the warn tone; a state that is fine is ok.
  const own = read && !signedOut && read.phase !== 'current' && read.phase !== 'signed-out';
  if (own && read) {
    lines.push({ tone: read.warn ? 'late' : read.phase === 'behind' ? 'due' : 'neutral', icon: read.warn || read.phase === 'behind' ? undefined : 'clock', title: read.label, detail: read.detail });
  } else if (read?.partial) {
    // First figures: the count is only part, and says so (Design, board 1b).
    lines.push(read.detail.includes('saved list')
      ? { tone: 'neutral', icon: 'clock', title: 'Reading from the saved list', detail: `${CHANNELS[channel as keyof typeof CHANNELS].name}’s live store was not available, so these figures come from a saved list that can be incomplete. They are shown as at least.` }
      : { tone: 'neutral', icon: 'clock', title: 'Reading, still loading', detail: `${CHANNELS[channel as keyof typeof CHANNELS].name} has handed over ${read.handedOver.toLocaleString('en-GB')} chats so far. Figures are shown as at least until it settles, usually within ten minutes of the app starting.` });
  } else {
    lines.push(freshness?.isStale
      ? { tone: 'due', title: 'Reads are behind', detail: `${freshness.text}. If this persists, the reader may have stopped working.` }
      // A capped read took exactly the limit, so the limit is the figure here: "the most one read takes" is its meaning.
      : { tone: freshness ? 'ok' : 'neutral', title: freshness ? 'Reader working' : 'Never read yet', detail: freshness ? `${cap ? cap.limit.toLocaleString('en-GB') : chats} chats in the last read${cap ? ', the most one read takes' : ''} · ${freshness.text.toLowerCase()}` : 'This account has not been read since it was added.' });
  }
  // Not a fault and not a state: some chats have not said who wrote last, so they are not counted yet.
  if (read?.note && !own) { const [title, ...rest] = read.note.split(': '); lines.push({ tone: 'neutral', icon: 'more', title, detail: rest.join(': ') }); }
  // A note, not a fault: the reader is working and nobody here is late, so the mark is the three-dot sign in ink.
  if (cap) lines.push({ tone: 'neutral', icon: 'more', title: CAP_HEALTH_TITLE, detail: capHealthDetail(cap) });
  lines.push(asleep
    ? { tone: 'neutral', title: 'Asleep', detail: 'The page is closed to save memory. Its login is kept, and it wakes when opened.' }
    : { tone: 'ok', title: 'Awake', detail: 'The page stays open so the numbers keep moving.' });
  return lines;
}

// ---- reports -------------------------------------------------------------------------------------------------

const RANGE_LABELS = { today: 'Today', week: 'Last 7 days', month: 'Last 30 days' } as const;

const shortDate = (at: number) => new Date(at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
const dayDate = (key: string) => { const [y, m, d] = key.split('-').map(Number); return new Date(y, m - 1, d).getTime(); };

/** "4 points up", "6% fewer", or nothing to compare with. */
function change(now: number | null, before: number | null, unit: 'points' | 'percent', up: string, down: string): string | null {
  if (now === null || before === null) return null;
  if (unit === 'points') {
    const diff = now - before;
    return diff === 0 ? 'Same as the period before' : `${Math.abs(diff)} point${Math.abs(diff) === 1 ? '' : 's'} ${diff > 0 ? up : down}`;
  }
  if (before === 0) return null;
  const pct = Math.round(((now - before) / before) * 100);
  return pct === 0 ? 'Same as the period before' : `${Math.abs(pct)}% ${pct > 0 ? up : down}`;
}

/** What a report's coverage sentence says about the accounts and opening hours it covers. */
interface CoverageWords { accounts: string; hours: string }

const clockWord = (minutes: number) => {
  const h = Math.floor(minutes / 60) % 24, m = minutes % 60;
  return `${h % 12 === 0 ? 12 : h % 12}${m ? `:${String(m).padStart(2, '0')}` : ''} ${h < 12 ? 'am' : 'pm'}`;
};

/** "11 am to 9 pm" when every location in scope opens and closes alike, "each location's own" when they differ, none when unset. */
function coverageWords(config: Config, accounts: { location: string }[], scope: string | null): CoverageWords {
  const windows = new Set(accounts.map((a) => {
    const hours = hoursFor(config, a.location);
    return hours?.enabled && !hours.week?.length ? `${clockWord(hours.openMinutes)} to ${clockWord(hours.closeMinutes)}` : hours?.enabled ? 'own' : 'none';
  }));
  const only = windows.size === 1 ? [...windows][0] : null;
  const hours = only === 'none' ? 'not set, so every hour counts' : only && only !== 'own' ? only : 'each location’s own';
  const n = accounts.length;
  return { hours, accounts: scope ? `${plainCount(n, 'account')} in ${scope}` : n === 1 ? '1 account' : `All ${n} accounts` };
}

/**
 * What this PC covers, as lines for the support report (FG14): the same days, hours and counts the Reports sentence is built from,
 * counts and the owner's own labels only. Says nothing about any other PC.
 */
export function supportCoverage(config: Config, history: History, times: ResponseTimes, snapshots: Snapshots, readThisRun: ReadonlySet<string>, now: number): string[] {
  const accounts = reportAccounts(config);
  const cov = buildReport(history, times, accounts, 7, now).coverage;
  const day = (k: string) => new Date(dayDate(k)).toLocaleDateString('en-GB', { weekday: 'short' });
  const clock = (at: number) => `${new Date(at).toLocaleDateString('en-GB', { weekday: 'short' })} ${new Date(at).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}`;
  const readers = readableAccounts(config);
  const captured = readers.flatMap((a) => (snapshots[a.id] ? [{ name: a.name, at: snapshots[a.id].capturedAt }] : []));
  const oldest = captured.length ? Math.min(...captured.map((c) => c.at)) : null, newest = captured.length ? Math.max(...captured.map((c) => c.at)) : null;
  const words = coverageWords(config, accounts, null);
  const older = cov.measuredBefore64.reduce((n, d) => n + d.replies, 0);
  const none = config.accounts.length - readers.length;
  return [
    `Days: recorded ${cov.recorded.length} (${cov.recorded.map(day).join(', ') || 'none'}) · partly ${cov.partly.length}${cov.partly.length ? ` (${cov.partly.map((d) => `${day(d.day)}${d.minutes === null ? '' : ` ${d.minutes} min`}`).join(', ')})` : ''} · not recorded ${cov.notRecorded.length}${cov.notRecorded.length ? ` (${cov.notRecorded.map(day).join(', ')})` : ''}`,
    `Accounts: ${readers.length} have a reader, of ${config.accounts.length} · ${readers.filter((a) => readThisRun.has(a.id)).length} read since this start · ${none} have no reader yet`,
    oldest === null ? 'Oldest read: none yet' : `Oldest read: ${clock(oldest)} (${captured.filter((c) => c.at === oldest).map((c) => c.name).join(', ')}) · newest: ${clock(newest!)}`,
    `Counted: opening hours ${words.hours} · closing messages excluded · Instagram reply times not measured`,
    ...(older ? [`Before 6.4: ${older} replies (${cov.measuredBefore64.map((d) => day(d.day)).join(', ')}) measured by the old rule · kept, labelled, not in Today`] : []),
  ];
}

/** "Wednesday and Thursday were not recorded, and Monday and Friday only in part, so this is not the whole week." */
function gapSentence(cov: Report['coverage'], span: number, fullDay: (k: string) => string): string {
  const names = (keys: string[]) => (keys.length > 1 ? `${keys.slice(0, -1).map(fullDay).join(', ')} and ${fullDay(keys.at(-1)!)}` : fullDay(keys[0]));
  const none = cov.notRecorded, partly = cov.partly.map((d) => d.day);
  const whole = span === 7 ? 'week' : 'range';
  if (span > 7) return `${plainCount(none.length, 'day')} ${none.length === 1 ? 'was' : 'were'} not recorded and ${plainCount(partly.length, 'day')} only in part, so this is not the whole ${whole}.`;
  return [none.length ? `${names(none)} ${none.length === 1 ? 'was' : 'were'} not recorded` : '', partly.length ? `${none.length ? 'and ' : ''}${names(partly)} only in part` : '']
    .filter(Boolean).join(', ').replace(', and ', ', and ') + `, so this is not the whole ${whole}.`;
}

/** What a tile may say about how its replies were timed (Design, ruling 10): never "in opening hours" of a reply that was not. */
export function replyNote(replies: number, before64: number): string {
  const n = `${replies} repl${replies === 1 ? 'y' : 'ies'}`;
  const old = Math.min(replies, before64);
  if (old === 0) return `${n} measured in opening hours`;
  if (old >= replies) return `${n} measured before 6.4`;
  return `${n}, ${old} of them measured before 6.4`;
}

function reportRange(key: keyof typeof RANGE_LABELS, report: Report, target: number, calls: CallRow[], words: CoverageWords): ReportRange {
  const unanswered = calls.filter((c) => c.returnedAt === null).length;
  const label = RANGE_LABELS[key];
  const { totals: t, previous: p } = report;
  const span = report.days.length;
  const cov = report.coverage;
  const hadBefore = (p.replies > 0 || p.customersWrote > 0) && cov.comparable;
  const dayWord = (k: string) => new Date(dayDate(k)).toLocaleDateString('en-GB', { weekday: 'short' });
  const fullDay = (k: string) => new Date(dayDate(k)).toLocaleDateString('en-GB', { weekday: 'long' });
  const list = (keys: string[]) => (span <= 7 ? keys.map(dayWord).join(', ') : plainCount(keys.length, 'day'));
  const before = key === 'today' ? 'yesterday' : key === 'week' ? 'last week' : 'the month before';
  // The sentence beside a comparison arrow says what was compared (Design, 2026-12-20): figures are per recorded day.
  const basis = hadBefore && span > 1 ? `, ${plainCount(cov.recorded.length, 'recorded day')} each` : '';
  const notComparable = !cov.comparable && report.hasData
    ? (span === 1 ? 'Today so far, not compared with yesterday' : `Not comparable with ${before}: it recorded ${cov.previousRecorded} of ${span} days, ${key === 'week' ? 'this week' : 'this month'} ${cov.recorded.length}.`) : null;
  const partsOfDay = cov.partly.map((d) => `${dayWord(d.day)}${d.minutes === null ? '' : ` ${watchedText(d.minutes)}`}`);
  const coverageLead = !report.hasData ? null : span === 1
    ? (cov.recorded.length ? 'Today is recorded' : cov.partly.length ? `Today so far: ${watchedText(cov.partly[0].minutes ?? 0)} of opening hours watched` : 'Today is not recorded yet')
    : `Recorded ${cov.recorded.length} of ${span} days`;
  const coverageFull = !report.hasData ? 'Nothing has been recorded yet. Reports fill in as the app reads.'
    : span === 1 ? `${coverageLead} on this PC. ${words.accounts}, opening hours ${words.hours}.`
      : [`${coverageLead} on this PC${cov.recorded.length && span <= 7 ? `: ${list(cov.recorded)}` : ''}.`,
        cov.partly.length ? `Partly: ${span <= 7 ? partsOfDay.join(', ') : plainCount(cov.partly.length, 'day')}.` : '',
        cov.notRecorded.length ? `Not recorded: ${list(cov.notRecorded)}.` : '',
        `${words.accounts}, opening hours ${words.hours}.`].filter(Boolean).join(' ');
  const old64 = cov.measuredBefore64.map((d) => `${plainCount(d.replies, 'reply', 'replies')} on ${dayWord(d.day)}`).join(', ');
  const replyCoverage = !report.hasData ? coverageFull
    : `${coverageLead}${span <= 7 && cov.recorded.length ? `: ${list(cov.recorded)}` : ''}. Timed in opening hours (${words.hours}), closing messages such as “ok thanks” not counted.${old64 ? ` ${old64} ${cov.measuredBefore64.length === 1 && cov.measuredBefore64[0].replies === 1 ? 'was' : 'were'} measured before 6.4 by the old rule (wall-clock minutes, closers counted), kept and not in Today.` : ''}`;
  const dayStates = report.days.map((d) => ({
    state: d.state,
    label: d.state === 'recorded' ? (d.watchedMinutes === null ? 'Recorded · before 6.4' : 'Recorded') : d.state === 'partly' ? `Partly recorded${d.watchedMinutes === null ? '' : `, ${watchedText(d.watchedMinutes)}`}` : 'Not recorded',
  }));

  const earlierReplies = report.repliesSince !== null && report.recordingSince !== null && dayKey(report.repliesSince) < dayKey(report.recordingSince);
  const coverage = report.recordingSince === null && report.repliesSince === null
    ? 'Nothing has been recorded yet. Reports fill in as the app reads.'
    : span > 1 && (cov.recorded.length < span)
      ? `${coverageFull}${earlierReplies ? ` Reply times go back to ${shortDate(report.repliesSince!)}.` : ''}`
      : null;

  const located = report.byLocation.filter((l) => l.onTimePercent !== null);
  const lowest = located.length > 1 ? [...located].sort((a, b) => (a.onTimePercent ?? 0) - (b.onTimePercent ?? 0))[0] : null;
  const partial = span > 1 && cov.recorded.length < span;
  const headline = !report.hasData ? `${label}: nothing recorded yet`
    : span > 1 && cov.recorded.length === 0 ? `${label}: no day was recorded in full`
    : t.onTimePercent !== null ? `${label}: ${t.onTimePercent}% answered on time`
      : `${label}: ${t.customersWrote} customer${t.customersWrote === 1 ? '' : 's'} wrote, no replies measured yet`;
  const onTimeChange = hadBefore ? change(t.onTimePercent, p.onTimePercent, 'points', 'up on the period before', 'down on the period before') : null;
  const summary = !report.hasData ? 'Figures appear here as the app reads each account.'
    : [
      partial && cov.recorded.length ? `Of the ${cov.recorded.length} recorded day${cov.recorded.length === 1 ? '' : 's'}${t.onTimePercent === null ? '' : `, ${t.onTimePercent}% of first replies were within target`}.` : '',
      partial ? gapSentence(cov, span, fullDay) : '',
      t.medianMinutes !== null ? `Median first reply ${Math.round(t.medianMinutes)} minutes across ${t.replies} repl${t.replies === 1 ? 'y' : 'ies'}.` : '',
      lowest ? `Lowest: ${lowest.name} at ${lowest.onTimePercent}%.` : '',
      onTimeChange ? `${onTimeChange}${basis}.` : '',
    ].filter(Boolean).join(' ');

  const onTimeTone: Tone = t.onTimePercent === null ? 'neutral' : t.onTimePercent >= 90 ? 'ok' : t.onTimePercent >= 80 ? 'due' : 'late';
  const facts: Figure[] = [
    { label: 'Answered on time', value: t.onTimePercent === null ? '—' : String(t.onTimePercent), unit: '%', tone: onTimeTone,
      note: (hadBefore && change(t.onTimePercent, p.onTimePercent, 'points', 'up', 'down') && `${change(t.onTimePercent, p.onTimePercent, 'points', 'up', 'down')}${basis}`) || (partial && cov.recorded.length ? `of the ${cov.recorded.length} recorded day${cov.recorded.length === 1 ? '' : 's'}` : span === 1 && t.onTimePercent === null ? 'None yet' : `Within the ${target}-minute target`) },
    { label: 'Median first reply', value: t.medianMinutes === null ? '—' : String(Math.round(t.medianMinutes)), unit: 'min',
      tone: t.medianMinutes === null ? 'neutral' : t.medianMinutes <= target ? 'ok' : 'late',
      note: t.replies ? replyNote(t.replies, span === 1 ? 0 : cov.measuredBefore64.reduce((n, d) => n + d.replies, 0)) : span === 1 ? 'None yet' : 'No replies measured yet' },
    { label: 'Customers who wrote', value: t.customersWrote.toLocaleString('en-GB'), unit: '', tone: 'neutral',
      note: (hadBefore && change(t.customersWrote, p.customersWrote, 'percent', 'more', 'fewer') && `${change(t.customersWrote, p.customersWrote, 'percent', 'more', 'fewer')}${basis}`) || notComparable || 'Each counted once a day',
      trend: span > 1 ? report.days.map((d) => d.customersWrote) : undefined },
    { label: 'Waiting over a day', value: t.waitingOverADay === null ? '—' : String(t.waitingOverADay), unit: '',
      tone: t.waitingOverADay ? 'late' : 'neutral', note: 'At the latest morning read' },
    { label: 'Reopened', value: String(t.reopened), unit: '', tone: 'neutral', note: 'Waiting again after a reply',
      trend: span > 1 ? report.days.map((d) => d.reopened) : undefined },
    { label: 'Missed calls', value: String(calls.length), unit: '', tone: unanswered ? 'late' : 'neutral',
      note: !calls.length ? 'None in this range' : unanswered ? `${unanswered} not returned` : 'All returned' },
  ];

  const dayLabels = report.days.map((d, i) => {
    const at = dayDate(d.day);
    if (span <= 7) return new Date(at).toLocaleDateString('en-GB', { weekday: 'short' });
    return i % 7 === (span - 1) % 7 ? shortDate(at) : '';
  });
  return { label, report, headline, summary, coverage, coverageLead, coverageFull, replyCoverage, repliesBefore64: cov.measuredBefore64.reduce((n, d) => n + d.replies, 0), dayStates, notComparable, facts, dayLabels };
}

function reportsFor(config: Config, snapshots: Snapshots, times: ResponseTimes, judge: Judge, ctx: Context, live: string[]): ReportsView {
  const { now } = ctx;
  const scope = ctx.scope ?? null;
  const accounts = reportAccounts(config, scope);
  const history = ctx.history ?? {};
  const name = (id: string) => config.accounts.find((a) => a.id === id)?.name ?? id;
  const who = (c: { customerName: string; contactPhone: string }) => c.customerName || c.contactPhone || 'Unknown number';
  const here = live.filter((id) => inScope(config.accounts.find((a) => a.id === id)?.location ?? '', scope));

  const waiting = here.flatMap((id) => awaitingChats(snapshots, id, judge).map((chat) => ({ id, chat })));
  const callsBetween = (from: number, to: number) => callRows(config, snapshots, ctx.calls ?? {}, here, from, to, judge);
  const unansweredCalls = callsBetween(now - 31 * DAY_MS, now + 1).filter((c) => c.returnedAt === null);
  const callsFor = (days: number, end = now) => callsBetween(startOfDay(end, days - 1), startOfDay(end, -1));
  const backlog = waiting
    .filter(({ chat }) => chat.lastActivity < now - DAY_MS)
    .sort((a, b) => a.chat.lastActivity - b.chat.lastActivity)
    .slice(0, 20)
    .map(({ id, chat }) => {
      const account = config.accounts.find((a) => a.id === id);
      const hours = hoursFor(config, account?.location ?? '');
      return {
        accountId: id, accountName: name(id), key: chat.conversationKey, customer: who(chat), preview: chat.preview, since: chat.lastActivity,
        waited: Math.round(elapsedBusinessMinutes(new Date(chat.lastActivity), new Date(now), hours)),
      };
    });

  const target = config.settings.slaMinutes;
  const words = coverageWords(config, accounts, scope);
  const range = (key: keyof typeof RANGE_LABELS, days: number) =>
    reportRange(key, buildReport(history, times, accounts, days, now), target, callsFor(days), words);
  const week = (which: 'this' | 'last') =>
    weeklyDoc(which, buildReport(history, times, accounts, 7, weekEnding(now, which)), target, callsFor(7, weekEnding(now, which)), words);
  return {
    ranges: { today: range('today', 1), week: range('week', 7), month: range('month', 30) },
    weekly: { this: week('this'), last: week('last') },
    scope,
    targetMinutes: target, backlog, unansweredCalls,
    calls: { today: callsFor(1), week: callsFor(7), month: callsFor(30) },
  };
}

/** Whether an account's location is inside the chosen scope. Accounts with no location sit under "No location". */
export const inScope = (location: string, scope: string | null) => !scope || (location || 'No location') === scope;

/** The accounts a report covers, with each one's target. Shared by the screen and the exports. */
export const reportAccounts = (config: Config, scope: string | null = null) =>
  readableAccounts(config).filter((a) => inScope(a.location, scope))
    .map((a) => ({ id: a.id, name: a.name, location: a.location, targetMinutes: targetFor(config, a), channel: a.channel }));

const pointsOn = (diff: number, when: string) =>
  diff === 0 ? `the same as ${when}` : `${Math.abs(diff)} point${Math.abs(diff) === 1 ? '' : 's'} ${diff > 0 ? 'up' : 'down'} on ${when}`;
const pointsOnWeekBefore = (diff: number) => pointsOn(diff, 'the week before');

const plainCount =(n: number, one: string, many = `${one}s`) => `${n.toLocaleString('en-GB')} ${n === 1 ? one : many}`;

function weeklyDoc(which: 'this' | 'last', report: Report, target: number, calls: CallRow[], words: CoverageWords): WeeklyDoc {
  const base = reportRange('week', report, target, calls, words);
  const notReturned = calls.filter((c) => c.returnedAt === null).length;
  const { totals: t, previous: p } = report;
  const first = dayDate(report.days[0].day), last = dayDate(report.days.at(-1)!.day);
  const sameMonth = new Date(first).getMonth() === new Date(last).getMonth();
  const from = new Date(first).toLocaleDateString('en-GB', sameMonth ? { day: 'numeric' } : { day: 'numeric', month: 'long' });
  const to = new Date(last).toLocaleDateString('en-GB', { day: 'numeric', month: 'long' });
  const title = `${which === 'this' ? 'This week so far' : 'Week of'}${which === 'this' ? ':' : ''} ${from} to ${to}`;

  const located = report.byLocation.filter((l) => l.onTimePercent !== null).sort((a, b) => (b.onTimePercent ?? 0) - (a.onTimePercent ?? 0));
  // Only against a week recorded for as many days; otherwise the week says it is not comparable, never an arrow.
  const hadBefore = p.replies > 0 && report.coverage.comparable;
  const locationsWithAccounts = report.byLocation.length;

  const lede = !report.hasData ? 'Nothing was recorded for this week.'
    : [
      `${plainCount(t.customersWrote, 'customer')} wrote to ${plainCount(locationsWithAccounts, 'location')}.`,
      t.onTimePercent === null ? 'No first replies were measured.'
        : `${t.onTimePercent}% got a first reply within target${hadBefore && p.onTimePercent !== null ? `, ${pointsOnWeekBefore(t.onTimePercent - p.onTimePercent)}` : ''}.`,
      located.length > 1 ? `${located[0].name} answered ${located[0].onTimePercent}% on time; ${located.at(-1)!.name} ${located.at(-1)!.onTimePercent}%.` : '',
    ].filter(Boolean).join(' ');

  const lookAt: string[] = [];
  const weakest = located.at(-1);
  if (weakest && (weakest.onTimePercent ?? 100) < 90) lookAt.push(`${weakest.name} answered ${weakest.onTimePercent}% on time across ${plainCount(weakest.replies, 'reply', 'replies')}.`);
  const slowest = [...report.byAccount].filter((a) => a.p90Minutes !== null).sort((a, b) => (b.p90Minutes ?? 0) - (a.p90Minutes ?? 0))[0];
  if (slowest && (slowest.p90Minutes ?? 0) > 2 * target) lookAt.push(`At ${slowest.name}, the slowest one in ten first replies took ${Math.round(slowest.p90Minutes ?? 0)} minutes or more.`);
  if (t.waitingOverADay) lookAt.push(`${plainCount(t.waitingOverADay, 'customer')} had waited more than a day at the latest morning read.`);
  if (calls.length) lookAt.push(`${plainCount(calls.length, 'missed call')}, ${notReturned ? `${notReturned} not returned` : 'all returned'}.`);

  const wentWell: string[] = [];
  for (const l of located) if ((l.onTimePercent ?? 0) >= 90) wentWell.push(`${l.name} answered ${l.onTimePercent}% on time.`);
  if (hadBefore && t.onTimePercent !== null && p.onTimePercent !== null && t.onTimePercent > p.onTimePercent) wentWell.push(`On time rose from ${p.onTimePercent}% to ${t.onTimePercent}%.`);
  if (t.waitingOverADay !== null && p.waitingOverADay !== null && t.waitingOverADay < p.waitingOverADay) wentWell.push(`Fewer customers waited more than a day: ${t.waitingOverADay}, down from ${p.waitingOverADay}.`);

  const keep = ['Answered on time', 'Median first reply', 'Waiting over a day', 'Missed calls'];
  return {
    // The sentence is always there, so a saved PDF or picture says which days it covers without the screen beside it (FG14).
    which, title, hasData: report.hasData, coverage: report.hasData ? [base.coverageFull, base.notComparable].filter(Boolean).join(' ') : base.coverage, lede, report,
    // A report about a week says what happened that week, not what is true this minute.
    facts: base.facts.filter((f) => keep.includes(f.label)).map(({ trend: _t, ...f }) =>
      f.label === 'Missed calls' ? { ...f, tone: 'neutral' as Tone, note: 'Recorded this week' } : f),
    dayLabels: report.days.map((d) => new Date(dayDate(d.day)).toLocaleDateString('en-GB', { weekday: 'short' })),
    lookAt: report.hasData ? (lookAt.length ? lookAt : ['Nothing stood out.']) : [],
    wentWell: report.hasData ? (wentWell.length ? wentWell : [hadBefore ? 'Nothing improved on the week before.' : report.coverage.comparable || !(p.replies > 0) ? 'This is the first week recorded, so there is nothing to compare with yet.' : 'The week before was recorded for a different number of days, so the two are not compared.']) : [],
  };
}

// ---- the morning digest --------------------------------------------------------------------------------------

/** "Monday" for a read within the week; "Mon 14 Dec" from a week back, when a bare weekday would name the wrong Monday. */
function sinceWhen(at: number, now: number): string {
  if (startOfDay(now) - startOfDay(at) < 7 * DAY_MS) return new Date(at).toLocaleDateString('en-GB', { weekday: 'long' });
  const d = new Date(at);
  return `${d.toLocaleDateString('en-GB', { weekday: 'short' })} ${d.getDate()} ${d.toLocaleDateString('en-GB', { month: 'short' })}`;
}

function digestFor(config: Config, snapshots: Snapshots, times: ResponseTimes, judge: Judge, ctx: Context, live: string[]): DigestView {
  const { now } = ctx;
  const split = morningSplit(config, snapshots, judge, live, now);
  const callsNotReturned = callRows(config, snapshots, ctx.calls ?? {}, live, now - 2 * DAY_MS, now + 1, judge).filter((c) => c.returnedAt === null).length;
  const accounts = reportAccounts(config);
  const history = ctx.history ?? {};
  // The last day this PC watched in full, looking back a fortnight from yesterday: the digest never reports a day nobody watched
  // as yesterday's 0%. When it is not yesterday, the panel says which day it is, and the days between were not recorded.
  const lastDayNoon = startOfDay(now, 1) + 12 * 3_600_000;
  const fortnight = buildReport(history, times, accounts, 14, lastDayNoon);
  const recordedDay = [...fortnight.days].reverse().find((d) => d.state === 'recorded') ?? null;
  const yesterdayKey = fortnight.days.at(-1)!.day;
  const yesterdayRecorded = recordedDay?.day === yesterdayKey;
  const dayNoon = recordedDay ? dayDate(recordedDay.day) + 12 * 3_600_000 : lastDayNoon;
  const yesterday = buildReport(history, times, accounts, 1, dayNoon);
  const dayName = (k: string) => new Date(dayDate(k)).toLocaleDateString('en-GB', { weekday: 'long' });
  const missedDays = recordedDay ? fortnight.days.slice(fortnight.days.findIndex((d) => d.day === recordedDay.day) + 1).filter((d) => d.state !== 'recorded') : [];
  // A day the app did not run, and a day it ran for only part of the hours, are not the same thing, and the digest says which (D10).
  const namesOf = (days: { day: string }[]) => days.map((d) => dayName(d.day)).join(days.length > 2 ? ', ' : ' and ');
  const noneDays = missedDays.filter((d) => d.state === 'none'), partDays = missedDays.filter((d) => d.state === 'partly');
  const recentNote = missedDays.length
    ? [noneDays.length ? `${namesOf(noneDays)} ${noneDays.length === 1 ? 'was' : 'were'} not recorded: the app did not run.` : '',
      partDays.length ? `${namesOf(partDays)} ${partDays.length === 1 ? 'was' : 'were'} recorded only in part.` : ''].filter(Boolean).join(' ') : null;
  const reads = readViews(config, snapshots, ctx);
  const staleIds = live.filter((id) => reads[id] && !reads[id].current);
  const unsettled = live.some((id) => reads[id]?.partial);
  const oldestRead = staleIds.map((id) => reads[id].lastRead).filter((t): t is number => t !== null).sort((a, b) => a - b)[0] ?? null;
  const staleChannels = [...new Set(staleIds.map((id) => config.accounts.find((a) => a.id === id)?.channel))].filter(Boolean) as string[];
  const channelWord = (c: string) => (CHANNELS[c as keyof typeof CHANNELS]?.name ?? c).replace(/ Business$/, '');
  const what = staleChannels.length === 1 ? channelWord(staleChannels[0]) : 'some accounts';
  const stale = staleIds.length
    ? { asOf: oldestRead === null ? 'an earlier read' : whenText(oldestRead, now), what, reading: staleIds.some((id) => reads[id].phase === 'reading-now' || reads[id].phase === 'page-counting') }
    : null;
  const name = (id: string) => config.accounts.find((a) => a.id === id)?.name ?? id;

  const hour = new Date(now).getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
  const whenClosed = split.byHours ? 'while you were closed' : 'since midnight';
  const owed = split.owed.length;

  const title = !split.hasData ? `${greeting}. Nothing has been read yet.`
    : !stale && unsettled ? (owed ? `${greeting}. At least ${plainCount(owed, 'customer')} ${owed === 1 ? 'is' : 'are'} still owed a reply.` : `${greeting}. Nobody is counted as owed yet: WhatsApp is still loading its chats.`)
    : stale ? `${greeting}: the app has not read ${stale.what} since ${oldestRead === null ? 'it started' : sinceWhen(oldestRead, now)}`
    : split.overnight ? `${greeting}. ${plainCount(split.overnight, 'customer')} wrote ${whenClosed}.`
      : owed ? `${greeting}. ${plainCount(owed, 'customer')} ${owed === 1 ? 'is' : 'are'} still owed a reply.`
        : `${greeting}. Nobody is waiting.`;

  const y = yesterday.totals, before = yesterday.previous;
  const summary = !stale && unsettled
    ? 'These counts will go up: WhatsApp is still loading its chats on this PC, and who wrote since is not known yet.'
    : stale
    ? `These customers were waiting at ${stale.asOf}, the last time this PC read ${stale.what}. They may have been answered since: the app will say so once it has read again.`
    : [
    owed ? `Answer the ${owed} still owed from ${split.byHours ? 'before closing' : 'yesterday'} first.` : '',
    callsNotReturned ? `${plainCount(callsNotReturned, 'missed call')} from the last two days ${callsNotReturned === 1 ? 'has' : 'have'} not been returned.` : '',
    yesterdayRecorded && y.onTimePercent !== null
      ? `Yesterday ${y.onTimePercent}% were answered on time${before.onTimePercent !== null && yesterday.coverage.comparable ? `, ${pointsOn(y.onTimePercent - before.onTimePercent, 'the day before')}` : ''}.`
      : !yesterdayRecorded ? (fortnight.days.at(-1)!.state === 'partly' ? 'Yesterday was recorded only in part.' : 'Yesterday was not recorded: the app did not run.') : yesterday.recordingSince !== null ? 'No first replies were measured yesterday.' : '',
  ].filter(Boolean).join(' ') || 'The line fills in as the accounts are read.';

  return {
    hasData: split.hasData, title, summary,
    owed: split.owed.slice(0, 12).map(({ account, chat }) => ({
      accountId: account, accountName: name(account), key: chat.conversationKey,
      customer: chat.customerName || chat.contactPhone || 'Unknown number', preview: chat.preview, since: chat.lastActivity,
      asOf: staleIds.includes(account),
    })),
    stale, sinceKnown: !stale && !unsettled,
    recentLabel: yesterdayRecorded ? 'Yesterday, by location' : 'The last recorded days', recentNote,
    owedTotal: owed,
    callsNotReturned,
    owedLabel: split.byHours ? 'Wrote before closing and never got a reply' : 'Wrote before midnight and never got a reply',
    overnight: split.overnight,
    overnightNote: split.byHours ? 'The wait clock starts at opening time.' : 'Opening hours are off, so these waits count from when they wrote.',
    yesterday: yesterday.byLocation.map((l) => ({
      name: l.name, replies: l.replies, onTimePercent: l.onTimePercent, medianMinutes: l.medianMinutes,
      trend: fortnight.byLocation.find((f) => f.name === l.name)?.daily ?? [],
      dayName: recordedDay ? new Date(dayDate(recordedDay.day)).toLocaleDateString('en-GB', { weekday: 'short' }) : '',
    })),
  };
}

/** Missed calls on these accounts between two times, newest first, named from the snapshot (the store keeps no names). */
/** Missed calls in a range. A call from someone who is not a customer — staff, the team's own number — is not a
 *  missed customer call, and is left out by the same rule as the line. */
function callRows(config: Config, snapshots: Snapshots, calls: Calls, accounts: string[], from: number, to: number, judge: Judge): CallRow[] {
  return callsIn(calls, accounts, from, to).flatMap((c) => {
    const account = config.accounts.find((a) => a.id === c.account);
    const chat = snapshots[c.account]?.chats.find((x) => x.conversationKey === c.key);
    if (chat && notCustomerWhy(c.account, chat, judge)) return [];
    return [{
      accountId: c.account, accountName: account?.name ?? c.account, location: account?.location ?? '', key: c.key,
      customer: chat?.customerName || chat?.contactPhone || 'Unknown caller', at: c.at, returnedAt: c.returnedAt, returnedBy: c.returnedBy,
    }];
  });
}
