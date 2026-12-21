// The Electron shell: the window, one signed-in session per account, and the timers. Every decision about who
// to read, what counts as waiting and when to sleep an account lives in core/; how a channel is read lives in
// channels/. This file only carries both out, and hands the screens a finished view model so no figure is
// computed twice.
import { app, BrowserWindow, clipboard, ClipboardItem, dialog, ipcMain, Menu, nativeTheme, Notification, powerMonitor, safeStorage, session, shell, Tray, WebContentsView } from 'electron';
import { randomUUID } from 'node:crypto';
import { release, totalmem } from 'node:os';
import { appendFileSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { moduleFor, newHealth, type ModuleHealth } from '../channels/index.ts';
import { supportReport } from '../core/support-report.ts';
import { admission, mayRun, type Admission } from '../core/admission.ts';
import { google, GOOGLE_PROFILE_URL, GOOGLE_REVIEWS_URL, parseProfileRead } from '../channels/google/index.ts';
import { parseProfile, parseReviewsRead, RATING_EVERY_MS, REVIEWS_EVERY_MS, unhappyReviews, type Reviews } from '../core/reviews.ts';
import { alertsDue, pruneNotified, readingIds, type Alert, type Notified } from '../core/alerts.ts';
import {
  isRealLoad, newPageHealth, nextDueAt, onLoaded, onLoadFailed, onQuit, onRead, onRenderGone, onSleep, onWake, pageHealthConfig, pageStatus, tick as pageTick,
  type PageHealth, type PageStatus, type Step as PageStep,
} from '../core/page-health.ts';
import { CHANNELS, emptyConfig, hoursFor, OPACITY_MAX, OPACITY_MIN, parseConfig, type Account, type Config } from '../core/config.ts';
import { clear, markHandled, markNotCustomer, pruneExpired, snooze, type Overrides } from '../core/awaiting-overrides.ts';
import { emptyResponseTimes, pruneResponseTimes, type ResponseTimes } from '../core/response-times.ts';
import { accountsToSleep, dueForRead, readableAccounts } from '../core/schedule.ts';
import { DAY_MS } from '../core/days.ts';
import { dayKey, recordHistory, type History } from '../core/history.ts';
import { reportCsv, weekEnding, weeklyDue } from '../core/report.ts';
import { digestDue } from '../core/digest.ts';
import { pruneCalls, recordCalls, type Calls } from '../core/calls.ts';
import { eventsFor, readersStopped, recordEvent, type Events, type Outcome } from '../core/events.ts';
import { forgetAccountCustomers, pruneCustomers, recordCustomers, setNote, toggleTag, type Customers } from '../core/customers.ts';
import { addAccount, editAccount, forgetAccount, removeAccount, type AccountEdit, type NewAccount } from '../core/accounts.ts';
import { awaitingChats, distrustColdScan, notCustomerWhy, recordRead, type Snapshots } from '../core/snapshot.ts';
import type { ReadCap } from '../core/read-cap.ts';
import { importFromV5 } from './first-run.ts';
import { Engine, type ChatMessage } from './assistant.ts';
import { MODELS } from '../core/assistant.ts';
import { Cloud } from './cloud.ts';
import { GOOGLE_ENDPOINTS, parseCloudConfig, type Endpoints } from '../core/cloud-auth.ts';
import { Workspace } from './workspace.ts';
import { applySetup, sharedSetup, type SharedSetup } from '../core/workspace-sync.ts';
import { GoogleBusiness } from './google-api.ts';
import { Updater } from './update.ts';
import { answerFrom, answerQuestion, buildFacts } from '../core/assistant-summary.ts';
import { parseDrafts, replyPrompt, type ChatLine } from '../core/assistant-reply.ts';
import { loadJson, saveJson } from './store.ts';
import { directionNotReady, loadStep, wakeSettled, type LoadState } from '../core/read-state.ts';
import { ACCOUNT_ROUTES, buildUiState, judgeFor, readViews, reportAccounts, supportCoverage, targetFor, waitingQueue, type ReadFacts, type Route } from './view-model.ts';

const HERE = dirname(fileURLToPath(import.meta.url));

// UM_DATA exists because an agent shell runs inside an MSIX container, where a write to the real user-data
// path is silently redirected to a private copy. Customers never set it.
// The folder is named explicitly rather than taken from the app's name, so the installed app and a run from
// source share one set of logins and history, and renaming the product can never strand them.
const DATA = process.env.UM_DATA || join(app.getPath('appData'), 'unified-messenger-v6');
mkdirSync(DATA, { recursive: true });
app.setPath('userData', DATA);

// One copy at a time. Two would open the same saved sessions and fight over them; a second launch (a
// shortcut clicked twice, the installer starting it) brings the first window forward instead.
if (!app.requestSingleInstanceLock()) {
  app.exit(0);
  process.exit(0);
}
// `UnifiedMessenger6.exe --quit` is how the installer, the uninstaller and scripts close a running copy: with
// close-to-background on, a window close only hides the app, so they need a way that really quits.
app.on('second-instance', (_e, argv) => {
  if (argv.includes('--quit')) void quitNow('quit-requested');
  else showWindow();
});

const FILE = {
  config: join(DATA, 'config.json'),
  snapshot: join(DATA, 'snapshot.json'),
  times: join(DATA, 'response-times.json'),
  overrides: join(DATA, 'overrides.json'),
  alerts: join(DATA, 'alerts.json'),
  history: join(DATA, 'history.json'),
  exports: join(DATA, 'exports.json'),
  digest: join(DATA, 'digest.json'),
  calls: join(DATA, 'calls.json'),
  events: join(DATA, 'events.json'),
  customers: join(DATA, 'customers.json'),
  reviews: join(DATA, 'reviews.json'),
  upgraded: join(DATA, 'upgraded.json'),
  admitted: join(DATA, 'admitted.json'),
  log: join(DATA, 'app.log'),
};

// Windows shows a toast only for an app id that a Start Menu shortcut carries; installer.iss sets the same one.
app.setAppUserModelId('UnifiedMessenger.v6');

/** Counts only. Never a customer name, a phone number or message text — this is the file support asks for. */
const log = (entry: Record<string, unknown>) =>
  appendFileSync(FILE.log, `${JSON.stringify({ t: new Date().toISOString(), ...entry })}\n`);

/** A file's size on disk, or null when it is not there or cannot be read: nothing found and nothing measured
 *  are different answers, and Settings › Privacy says which. */
function sizeOf(path: string): number | null {
  try {
    const s = statSync(path);
    if (!s.isDirectory()) return s.size;
    let total = 0;
    for (const entry of readdirSync(path, { withFileTypes: true })) {
      const inner = sizeOf(join(path, entry.name));
      if (inner !== null) total += inner;
    }
    return total;
  } catch {
    return null;
  }
}

/** Several paths as one figure. Null only when not one of them could be measured. */
function sizeOfAll(paths: string[]): number | null {
  const known = paths.map(sizeOf).filter((n): n is number => n !== null);
  return known.length ? known.reduce((a, b) => a + b, 0) : null;
}

/** The end of the log, for the support report. A missing or unreadable log costs the tail, not the report. */
function tailOfLog(lines: number): string[] {
  try {
    return readFileSync(FILE.log, 'utf8').split(/\r?\n/).filter(Boolean).slice(-lines);
  } catch {
    return [];
  }
}

// Page scripts live beside the module that injects them, so the installed app carries its own readers.
const script = (file: string) => readFileSync(join(HERE, '..', 'channels', file), 'utf8');

// ---- state ---------------------------------------------------------------------------------------

const problems: string[] = [];
const note = (file: string) => (why: string) => { problems.push(`${file}: ${why}`); log({ event: 'store-problem', file, why }); };

// Before anything is loaded: a first launch on a PC that already runs v5 brings the whole install across,
// history included. It writes the files below, which are then read exactly as if they had always been there.
const imported = importFromV5(FILE, log);
// The screen a v5 customer meets once, after everything came across: shown until they have read it (7.5).
let upgraded = imported || (existsSync(FILE.upgraded) && loadJson<{ read?: boolean }>(FILE.upgraded, { read: true }, () => {}).read === false);
if (imported) saveJson(FILE.upgraded, { read: false });

const { config, dropped } = parseConfig(loadJson<unknown>(FILE.config, emptyConfig(), note('config')));
const snapshots = loadJson<Snapshots>(FILE.snapshot, {}, note('snapshot'));
const times = loadJson<ResponseTimes>(FILE.times, emptyResponseTimes(), note('response-times'));
const overrides = loadJson<Overrides>(FILE.overrides, {}, note('overrides'));
const notified = loadJson<Notified>(FILE.alerts, {}, note('alerts'));
const history = loadJson<History>(FILE.history, {}, note('history'));
/** Missed calls and whether each was returned. Keys and times only. */
const calls = loadJson<Calls>(FILE.calls, {}, note('calls'));
const events = loadJson<Events>(FILE.events, {}, note('events'));
/** The owner's notes and tags, and what the reads have seen of each customer. Keys and times only. */
const customers = loadJson<Customers>(FILE.customers, {}, note('customers'));
/** Each Google profile's latest reviews, rating and total. Reviewer names and review text stay on this PC. */
const reviews = loadJson<Reviews>(FILE.reviews, {}, note('reviews'));
pruneCalls(calls, Date.now());
pruneCustomers(customers, Date.now());
/** Which week's report was last saved on its own, so Monday's save happens once. */
const exportsState = loadJson<{ lastWeeklyWeek: string | null }>(FILE.exports, { lastWeeklyWeek: null }, note('exports'));
/** The local day the morning digest was last shown, so it opens once a day. */
const digestState = loadJson<{ lastShownDay: string | null }>(FILE.digest, { lastShownDay: null }, note('digest'));

// A snapshot written by a cold scan claims almost every chat has no message. Honouring that on load would
// close the whole queue until a warm read replaced it — 354 real conversations once rendered as 5.
for (const snap of Object.values(snapshots)) snap.chats = distrustColdScan(snap.chats);
pruneResponseTimes(times);
pruneExpired(overrides, Date.now());

/** The local assistant's engine. Off until the owner switches it on; see app/assistant.ts. */
let pushSoon: ReturnType<typeof setTimeout> | null = null;
const engine = new Engine({
  data: DATA,
  // Tests point this at their own folder, so no test ever finds and starts the owner's real Ollama.
  localAppData: process.env.UM_LOCALAPPDATA || process.env.LOCALAPPDATA || join(app.getPath('home'), 'AppData', 'Local'),
  log: (entry) => log(entry),
  // A download reports progress many times a second; the screens need it a couple of times a second at most.
  changed: () => { if (!pushSoon) pushSoon = setTimeout(() => { pushSoon = null; push(); }, 400); },
}, config.settings.assistant.model);

/** Signing in to the workspace (6.1). The project's public identifiers ship beside the app as cloud-config.json, made
 *  by scripts/cloud-config.mjs from the project's own files, which never enter the repository. A build without them
 *  says sign-in is not available rather than failing. Tests point every endpoint at a fake server of their own. */
const cloudConfig = (() => {
  try { return parseCloudConfig(readFileSync(process.env.UM_CLOUD_CONFIG || join(app.getAppPath(), 'cloud-config.json'), 'utf8')); } catch { return null; }
})();
const fakeCloud = process.env.UM_CLOUD_ENDPOINT;
const cloudEndpoints: Endpoints = fakeCloud
  ? { authorize: `${fakeCloud}/authorize`, token: `${fakeCloud}/token`, firebaseSignIn: `${fakeCloud}/signin`, firebaseRefresh: `${fakeCloud}/refresh` }
  : GOOGLE_ENDPOINTS;
const cloud = new Cloud({
  dataDir: DATA, config: cloudConfig, endpoints: cloudEndpoints, log: (entry) => log(entry),
  // Tests have no browser to open: the fake Google answers the request itself, straight back to the loopback port.
  open: (url) => (fakeCloud && process.env.UM_SIGNIN_OPEN === 'fetch' ? fetch(url) : shell.openExternal(url)),
  changed: () => {
    // Signing in finds the workspace; signing out forgets it on this PC.
    const phase = cloud.state.phase;
    if (phase !== lastCloudPhase) {
      if (phase === 'signed-in') void workspace.check();
      else if (lastCloudPhase === 'signed-in') workspace.forget();
      lastCloudPhase = phase;
    }
    applyGate();
    push();
  },
});
let lastCloudPhase = cloud.state.phase;

/** The workspace (6.3): which one this person belongs to, and the business setup it shares between PCs. Tests point
 *  UM_FIRESTORE at a closed port, so no test ever reaches the real project. */
let applyFromWorkspace: (setup: SharedSetup) => string[] = () => [];
let removedFromWorkspace: (ids: string[]) => Promise<string[]> = async () => [];
const workspace = new Workspace({
  base: process.env.UM_FIRESTORE || `https://firestore.googleapis.com/v1/projects/${cloudConfig?.firebase.projectId ?? 'none'}/databases/(default)`,
  dataDir: DATA,
  token: () => cloud.token(),
  user: () => cloud.user,
  local: () => sharedSetup(config),
  apply: (setup) => applyFromWorkspace(setup),
  removed: (ids) => removedFromWorkspace(ids),
  // The four out-of-band marks, shared between the PCs of one workspace (6.7). Everything else stays on this PC.
  marks: () => ({ overrides, pushed: workspace.pushedMarks }),
  applyMarks: (next) => {
    if (JSON.stringify(next) === JSON.stringify(overrides)) return;
    for (const id of Object.keys(overrides)) delete overrides[id];
    Object.assign(overrides, next);
    saveJson(FILE.overrides, overrides);
    push();
  },
  // The workspace's answer is what the gate turns on, so it is re-read on every change it reports.
  changed: () => { applyGate(); push(); },
  log: (entry) => log(entry),
});
/** Updates (7.3). Owner's decision: keep this installer, ask GitHub Releases whether a newer one exists, download
 *  only when the owner asks, and install only when they say when. Tests point UM_UPDATE_URL at a GitHub of their own,
 *  so no test ever reaches the real one. */
const VERSION = (() => {
  try { return String(JSON.parse(readFileSync(join(HERE, '..', 'package.json'), 'utf8')).version ?? ''); } catch { return app.getVersion(); }
})();
const updater = new Updater({
  url: process.env.UM_UPDATE_URL,
  version: VERSION,
  dir: join(DATA, 'updates'),
  quit: () => void quitNow('update'),
  log: (entry) => log(entry),
  changed: () => push(),
});

/** Google's own Business Profile API as the reviews source (3.1b). Switched off: Google grants access to these APIs
 *  by application, so until that is granted nothing here is used and reviews are read from the page as before. The
 *  reader itself is built and tested (app/google-api.test.ts); connecting a profile arrives with the approval. */
const googleBusiness = new GoogleBusiness({
  dataDir: DATA,
  config: cloudConfig,
  endpoints: cloudEndpoints,
  open: (url) => shell.openExternal(url),
  secret: { available: () => safeStorage.isEncryptionAvailable(), encrypt: (s) => safeStorage.encryptString(s).toString('base64'), decrypt: (s) => safeStorage.decryptString(Buffer.from(s, 'base64')) },
  log: (entry) => log(entry),
  changed: () => push(),
});

/** Said when a member who is not an admin tries to change what the workspace shares. */
const SHARED_READ_ONLY = 'This PC takes its accounts, locations and business rules from the workspace. Only a workspace admin can change them.';
const SHARED_SETTINGS = ['slaMinutes', 'backlogAfterDays', 'filterClosedConversations', 'savedReplies', 'notCustomers'];

const views = new Map<string, WebContentsView>();
const lastReadAt: Record<string, number> = {};
const lastUsedAt: Record<string, number> = {};
/** What the previous read of this account saw, so a lost login can say what happened just before it. */
const lastRead: Record<string, { chats: number; awaiting: number; at: number; capped?: ReadCap | null }> = {};
/** When the PC last woke from sleep, or null. Until the wake wait is over a read that finds the page not ready is not a failure (LC6). */
let wokeAt: number | null = null;
/** Chats the last read of each account handed over without saying who wrote last. Counts only; for the support report. */
const unknownCounts: Record<string, number> = {};
/** The words the support report uses for a read that is only first figures. */
const loadingWords = (ls: LoadState | undefined): 'first figures' | 'from the saved list' | null => (!ls ? null : !ls.fromStore ? 'from the saved list' : ls.settled ? null : 'first figures');
/** Accounts whose last read found a sign-in screen. Their figures are hidden on screen, never guessed. */
const signedOut = new Set<string>();
/**
 * What this PC knows about each account's reading on THIS run (core/read-state.ts). A figure is current only once a read has
 * landed since the app started; before that it is "as of" the capture that was on disk. Nothing here is persisted: a
 * restart begins every account at "reading now", which is the point.
 */
const STARTED_AT = Date.now();
const beforeStart: Record<string, number> = Object.fromEntries(Object.entries(snapshots).map(([id, s]) => [id, s.capturedAt]));
const firstReadAt: Record<string, number> = {};
/** Since when an account has been signed in but not ready, and why: the store has not built its chats, or it has not said who wrote last. */
const notReadySince: Record<string, { at: number; kind: 'store' | 'direction' | 'page' }> = {};
/** Per WhatsApp account: whether the last read came from the store and whether the store has stopped growing (first figures). */
const loadStates = new Map<string, LoadState>();
/**
 * Per account, whether its page loads and runs (LC3, LC4; core/page-health.ts owns the rules). N and the waits come from
 * one place, `UM_PAGE_FAIL_MS` being the test knob that shortens them together; nothing is persisted, so a restart
 * starts every account fresh. One timer per account, always the earliest thing due, always replaced, never stacked.
 */
const pageCfg = pageHealthConfig(process.env.UM_PAGE_FAIL_MS);
const pageHealths = new Map<string, PageHealth>();
const pageTimers = new Map<string, ReturnType<typeof setTimeout>>();
const pageHealthOf = (id: string) => { let h = pageHealths.get(id); if (!h) { h = newPageHealth(); pageHealths.set(id, h); } return h; };
const pageStatusOf = (id: string): PageStatus => pageStatus(pageHealthOf(id), pageCfg, Date.now());
/** The facts the view model needs to say what each account's reading is. One shape, built in one place. */
function readFacts(): Record<string, ReadFacts> {
  return Object.fromEntries(readableAccounts(config).map((a): [string, ReadFacts] => {
    const ls = loadStates.get(a.id);
    return [a.id, {
      startedAt: STARTED_AT, beforeStart: beforeStart[a.id] ?? null, firstReadAt: firstReadAt[a.id] ?? null, page: pageStatusOf(a.id),
      notReadySince: notReadySince[a.id]?.at ?? null, failAfterMs: pageCfg.failAfterMs, notReadyKind: notReadySince[a.id]?.kind ?? null,
      loading: !ls ? null : !ls.fromStore ? 'saved-list' : ls.settled ? null : 'store-filling',
    }];
  }));
}
/** The accounts whose figures are not this run's reading: counted nowhere, alerting nobody, shown "as of". */
const notCurrentIds = (): Set<string> => new Set(Object.entries(readViews(config, snapshots, { now: Date.now(), signedOut, asleep: new Set(), reads: readFacts() })).filter(([, r]) => !r.current).map(([id]) => id));
/** Per channel, not per account: a reader that breaks breaks for every account on that channel. */
const health = new Map<string, ModuleHealth>();
// Seeded from the accounts that exist, so the screen names every reader in use from the moment the app opens
// rather than only once one has succeeded or failed.
for (const a of config.accounts) {
  const module = moduleFor(a.channel) ?? (a.channel === 'googlebusiness' ? google : undefined);
  if (module && !health.has(a.channel)) health.set(a.channel, newHealth(module));
}
let route: Route = 'line';
let visible: string | null = null;
/** The location chosen in the title bar. Reports and their exports cover only it. */
let scope: string | null = null;
let win: BrowserWindow;

const account = (id: string) => config.accounts.find((a) => a.id === id);

function recordHealth(channel: string, ok: boolean, error?: string) {
  const module = moduleFor(channel) ?? (channel === 'googlebusiness' ? google : undefined);
  if (!module) return;
  const entry = health.get(channel) ?? newHealth(module);
  if (ok) { entry.ok++; entry.lastOkAt = Date.now(); entry.lastError = null; }
  else { entry.failed++; if (error) entry.lastError = error.slice(0, 120); }
  health.set(channel, entry);
}

// ---- window and sessions -------------------------------------------------------------------------

// Where the page goes before the screens have said. These follow tokens.css, and they are only the opening
// guess: once the dock is on screen it measures its own slot and `slot` below takes over, so the two can no
// longer drift apart, and a zoomed window no longer places the page by numbers that mean something else.
const BAR = 44, RAIL = 84, LINE = 400, DOCK_BAR = 57, CUSTOMER = 290;

/** The page slot as the screens measure it, in CSS pixels. Null until the dock has been on screen once. */
let slot: { x: number; y: number; width: number; height: number } | null = null;

/** The dock with its side panels collapsed, so the page has the window. The screens set it; ui/tokens.css has
 *  the matching rules, and the two must agree or the page lands over something. */
let dockWide = false;

function layout() {
  if (!win || win.isDestroyed()) return;
  const { width, height } = win.getContentBounds();
  // setBounds is in the window's own pixels; a screen measures CSS ones, and zooming the window is what makes
  // the two differ. Kept inside the window whatever arrives, so a stale rect can never put the page off-screen.
  const zoom = win.webContents.getZoomFactor() || 1;
  const on = slot && slot.width > 0 && slot.height > 0 ? {
    x: Math.max(0, Math.round(slot.x * zoom)),
    y: Math.max(0, Math.round(slot.y * zoom)),
    width: Math.round(slot.width * zoom),
    height: Math.round(slot.height * zoom),
  } : null;
  const placed = on ? {
    ...on,
    width: Math.max(0, Math.min(on.width, width - on.x)),
    height: Math.max(0, Math.min(on.height, height - on.y)),
  } : null;
  for (const [id, view] of views) {
    const x = RAIL + (dockWide ? 0 : LINE), y = BAR + DOCK_BAR;
    view.setBounds(placed ?? { x, y, width: Math.max(0, width - x - (dockWide ? 0 : CUSTOMER)), height: Math.max(0, height - y) });
    // Only the live-page route shows a page; the figures screen is ours to draw.
    view.setVisible(id === visible && route === 'dock');
  }
}

/** Chrome's own user agent, without the tokens Electron and the app add to it. */
const userAgent = (ua: string) => ua.replace(/\(KHTML, like Gecko\) .*?Chrome\//, '(KHTML, like Gecko) Chrome/').replace(/ Electron\/\S+/, '');

function wake(a: Account) {
  if (quitting || views.has(a.id)) return;
  onWake(pageHealthOf(a.id)); // a woken account starts a fresh episode, with no timers carried over
  const partition = `persist:${a.id}`;
  const ses = session.fromPartition(partition);
  // WhatsApp refuses a browser whose user agent carries the Electron token, and shows "update your browser".
  // Electron adds the app's name and version before "Chrome/" and its own token before "Safari/". The name can
  // contain spaces, so everything between Chrome's "(KHTML, like Gecko)" and "Chrome/" goes, not one token.
  ses.setUserAgent(userAgent(ses.getUserAgent()));
  const view = new WebContentsView({ webPreferences: { partition, backgroundThrottling: false, contextIsolation: true, sandbox: true } });
  const module = moduleFor(a.channel);
  // A load that failed leaves Chromium's own error page, and that page "finishes loading" too. The load itself said it failed
  // (did-fail-load, main frame), so that is what counts, from the minute it happens; the address cannot say (getURL() keeps the
  // address that was attempted). The flag is cleared when the next load begins, and the document is asked as well, whichever event
  // order Chromium uses (QA-R20-14).
  let loadFailed = false;
  view.webContents.on('did-start-loading', () => { loadFailed = false; });
  const realPage = async () => {
    const protocol = await view.webContents.executeJavaScript('location.protocol').then(String).catch(() => null);
    return isRealLoad(loadFailed, protocol);
  };
  if (module) {
    view.webContents.on('did-finish-load', () => {
      void realPage().then((real) => {
        if (!real) return;
        return view.webContents.executeJavaScript(module.inject(script))
          .catch((e: Error) => {
            recordHealth(a.channel, false, e.message);
            log({ event: 'inject-failed', account: a.id, channel: a.channel, error: e.message.slice(0, 120) });
          });
      });
    });
  }
  // A page that crashes or fails to load says so in the log, and is reopened with a growing wait; after N minutes
  // without a good read it is a failure, and the owner is told once (core/page-health.ts owns the rules).
  view.webContents.on('did-finish-load', () => {
    // Only a real page is a good load, never the error page a failed one leaves behind.
    void realPage().then((real) => {
      if (!real) return;
      onLoaded(pageHealthOf(a.id));
      // A load starts the store again, so whatever it had settled at is no longer true: the next reads must prove it again.
      loadStates.delete(a.id);
      armPage(a.id);
    });
  });
  view.webContents.on('render-process-gone', (_e, details) => {
    log({ event: 'page-gone', account: a.id, reason: details.reason, exitCode: details.exitCode });
    const step = onRenderGone(pageHealthOf(a.id), pageCfg, Date.now(), details.reason);
    if (!step.ignored) {
      const status = pageStatusOf(a.id);
      remember(a, 'page-gone', { reason: details.reason, kind: status.kind ?? 'crash', nextInMs: step.scheduled?.inMs ?? null });
      handlePageStep(a, step);
      armPage(a.id);
    }
  });
  view.webContents.on('did-fail-load', (_e, code, description, _url, isMainFrame) => {
    if (isMainFrame && code !== -3) loadFailed = true;
    if (isMainFrame) log({ event: 'page-load-failed', account: a.id, code, description: String(description).slice(0, 80) });
    const step = onLoadFailed(pageHealthOf(a.id), pageCfg, Date.now(), code, isMainFrame);
    if (!step.ignored) {
      remember(a, 'load-failed', { nextInMs: step.scheduled?.inMs ?? null });
      armPage(a.id);
    }
  });
  view.webContents.loadURL(a.url || CHANNELS[a.channel].url);
  win.contentView.addChildView(view);
  views.set(a.id, view);
  lastUsedAt[a.id] = Date.now();
  remember(a, 'awake');
  log({ event: 'awake', account: a.id, channel: a.channel });
}

/** Sleeping closes the page and keeps the login: the partition on disk is untouched. */
function sleep(id: string) {
  const view = views.get(id);
  if (!view) return;
  onSleep(pageHealthOf(id)); // an account with no page has no timers, and no failure to count
  delete notReadySince[id]; // no page, no not-ready clock: a woken account starts it afresh
  loadStates.delete(id);
  armPage(id);
  win.contentView.removeChildView(view);
  view.webContents.close();
  views.delete(id);
  const a = account(id);
  if (a) remember(a, 'asleep');
  log({ event: 'asleep', account: id });
}

/** Wiping is the leaver case: the login goes too, and it cannot be undone from here. */
async function wipe(id: string) {
  sleep(id);
  await session.fromPartition(`persist:${id}`).clearStorageData();
  log({ event: 'wiped', account: id });
}

// ---- reading -------------------------------------------------------------------------------------

/** How long a page may take to answer one read. A page that is loading, crashed or stuck behind a dialog can leave
 *  executeJavaScript unanswered for ever, and reads run one account at a time, so one silent page would stop every
 *  account being read. With a limit it costs only its own read. */
const PAGE_ANSWER_MS = 30_000;

function pageAnswer<T>(view: WebContentsView, expression: string): Promise<T> {
  return new Promise<T>((done, fail) => {
    const timer = setTimeout(() => fail(new Error(`the page did not answer within ${PAGE_ANSWER_MS / 1000} s`)), PAGE_ANSWER_MS);
    view.webContents.executeJavaScript(expression).then(
      (value) => { clearTimeout(timer); done(value as T); },
      (error) => { clearTimeout(timer); fail(error); },
    );
  });
}

/** A read that threw, said the way the owner can act on. Electron's own wording ("Script failed to execute, this
 *  normally means an error was thrown. Check the renderer console") reached the reader screen word for word. The raw
 *  message still goes to app.log, where support reads it. */
function plainError(e: unknown): string {
  const m = e instanceof Error ? e.message : String(e);
  if (/did not answer within/i.test(m)) return 'the page did not answer in time';
  if (/script failed to execute|error was thrown/i.test(m)) return 'the page has changed, and the reader could not read it';
  if (/ERR_INTERNET_DISCONNECTED|ERR_NAME_NOT_RESOLVED|ERR_NETWORK/i.test(m)) return 'the page could not be reached; check the connection';
  return 'the reader stopped with an error';
}

/** One line of an account's own record of what its reads did. Counts and outcomes only, like `app.log`, because
 *  these lines are shown on the lost-login and reader screens. Saved as it goes, so a sign-out at midnight is still
 *  explained in the morning. */
function remember(a: Account, outcome: Outcome, o: {
  chats?: number | null; waiting?: number | null; stage?: string | null; capped?: ReadCap | null;
  attempt?: number; nextInMs?: number | null; minutes?: number; reason?: string | null; kind?: 'load' | 'crash' | 'integrity'; loaded?: boolean;
} = {}) {
  recordEvent(events, {
    account: a.id, channel: a.channel, at: Date.now(), outcome,
    chats: o.chats ?? null, waiting: o.waiting ?? null, stage: o.stage ?? null,
    ...(o.capped === undefined ? {} : { capped: o.capped }),
    // The page lines carry numbers and names only (core/events.ts): never a URL or anything the page said.
    ...(o.attempt === undefined ? {} : { attempt: o.attempt }), ...(o.nextInMs === undefined ? {} : { nextInMs: o.nextInMs }),
    ...(o.minutes === undefined ? {} : { minutes: o.minutes }), ...(o.reason === undefined ? {} : { reason: o.reason }),
    ...(o.kind === undefined ? {} : { kind: o.kind }), ...(o.loaded ? { loaded: true } : {}),
  });
  saveJson(FILE.events, events);
}

// ---- a page that does not load, or stops (LC3, LC4) ---------------------------------------------

/** A page already on a sign-in screen is signed out, not broken: reloading it would only send it round again
 *  (lesson v6-a-failed-read-must-record-its-attempt). Matched on host and path, never the query. */
const SIGN_IN_PAGE = /^accounts\.google\.com|\/accountchooser|\/accounts\/login|\/signin|\/login/i;
/** N in minutes as the words say it ("did not load for 5 minutes"): the rule, not the stopwatch, so a shortened test
 *  run reads the same as a real one. */
const FAIL_MINUTES = 5;

/** The one timer per account: the earliest thing due (a reload, or N running out). Always replaced, never stacked. */
function armPage(id: string) {
  const old = pageTimers.get(id);
  if (old) clearTimeout(old);
  pageTimers.delete(id);
  const due = nextDueAt(pageHealthOf(id), pageCfg);
  if (due === null || quitting) return;
  pageTimers.set(id, setTimeout(() => runPage(id), Math.max(0, due - Date.now())));
}

function runPage(id: string) {
  pageTimers.delete(id);
  const a = account(id), view = views.get(id);
  if (!a || !view || quitting) return;
  const step = pageTick(pageHealthOf(id), pageCfg, Date.now());
  handlePageStep(a, step);
  if (step.reload) reloadPage(a, view, step.reload);
  armPage(id);
}

/** Records and logs what a step did. Counts and names only: the log may be sent to support as it is. */
function handlePageStep(a: Account, step: PageStep) {
  if (!step.declared) return;
  const status = pageStatusOf(a.id);
  log({ event: 'page-failure', account: a.id, channel: a.channel, kind: status.kind, minutes: status.minutes, reason: status.reason });
  // An integrity failure has its own line already (the stopped page's); load and crash failures add theirs.
  if (status.kind !== 'integrity') remember(a, 'page-failure', { kind: status.kind ?? 'load', minutes: FAIL_MINUTES, loaded: status.loaded });
}

function reloadPage(a: Account, view: WebContentsView, r: { attempt: number; nextInMs: number }) {
  const page = pageOf(view);
  if (SIGN_IN_PAGE.test(page)) { log({ event: 'page-reload-skipped', account: a.id, why: 'sign-in-page', page }); return; }
  remember(a, 'reloaded', { attempt: r.attempt, nextInMs: r.nextInMs });
  log({ event: 'page-reload', account: a.id, channel: a.channel, attempt: r.attempt, nextInMs: r.nextInMs });
  // Opening the account's own address, not "reload": a page that failed to load is Chromium's error page, and a page
  // that stopped has no renderer to reload. A failure here arrives as did-fail-load and is counted there.
  view.webContents.loadURL(a.url || CHANNELS[a.channel].url).catch(() => undefined);
}

/** Why an account is not being read, for the one alert of an episode. */
const pageFailureBody = (s: PageStatus) => s.kind === 'integrity'
  ? 'The page’s content failed its check and was not reloaded.'
  : s.kind === 'crash' ? 'The page keeps stopping, so its customers are not being counted.'
    : 'This PC could not reach the page for 5 minutes. Its customers are not being counted.';

async function readAccount(a: Account, reason: string) {
  const module = moduleFor(a.channel);
  const view = views.get(a.id);
  if (!module || !view) return;
  const now = Date.now();
  const wasSignedOut = signedOut.has(a.id);
  try {
    const raw = await pageAnswer<unknown>(view, module.scan(config.settings.readLimits));
    // parse never throws: a page that changed shape costs this read, and the loop moves to the next account.
    const { entries, skipped, awaitingInferred, notReady, stage, capped, unknownDirection } = module.parse(raw);
    lastReadAt[a.id] = now;
    if (entries.length) {
      const prior = snapshots[a.id]?.chats;
      // The cap travels as the page reported it: the cap, null for reached-the-end, absent when it said nothing.
      recordRead(snapshots, times, a.id, entries, now, now, capped, hoursFor(config, a.location));
      // The day's record, by the same waiting rule as the line: overrides and the closed-chat setting apply.
      // A history file edited into a strange shape costs the day's record, never the read or the reader's health.
      try {
        const judge = judgeFor(config, overrides, now);
        recordHistory(history, a.id, prior, snapshots[a.id].chats, {
          now, samples: times.samples[a.id] ?? [], targetMinutes: targetFor(config, a), hours: hoursFor(config, a.location),
          waitingOverADay: awaitingChats(snapshots, a.id, judge).filter((c) => c.lastActivity < now - DAY_MS).length,
        });
      } catch (e) {
        log({ event: 'history-failed', account: a.id, error: (e as Error).message.slice(0, 120) });
      }
      try {
        if (recordCalls(calls, a.id, snapshots[a.id].chats, now)) { pruneCalls(calls, now); saveJson(FILE.calls, calls); }
      } catch (e) {
        log({ event: 'calls-failed', account: a.id, error: (e as Error).message.slice(0, 120) });
      }
      try {
        if (recordCustomers(customers, a.id, prior, snapshots[a.id].chats, now)) saveJson(FILE.customers, customers);
      } catch (e) {
        log({ event: 'customers-failed', account: a.id, error: (e as Error).message.slice(0, 120) });
      }
      signedOut.delete(a.id);
      // This run's first read of the account lands here: from now its figures are current, not "as of" a capture on disk.
      firstReadAt[a.id] ??= now;
      // First figures or complete: a WhatsApp read is complete only from the store, once the store has stopped growing.
      if (module.id === 'whatsapp') loadStates.set(a.id, loadStep(loadStates.get(a.id), { fromStore: stage !== 'saved-list', chats: entries.length }));
      // A store that has not said who wrote last in half the chats it handed over (and at least ten of them) is not ready:
      // the same clock as an unbuilt store, so after N minutes it is a failure. Below that the reader is working.
      if (unknownDirection !== undefined && directionNotReady(unknownDirection, entries.length)) {
        if (wakeSettled(wokeAt, now, false)) notReadySince[a.id] = { at: notReadySince[a.id]?.at ?? now, kind: 'direction' };
      } else delete notReadySince[a.id];
      recordHealth(a.channel, true);
      // A read that found chats proves the page works: that ends any page episode (a good load alone does not end a
      // crash episode, so a page that loads and stops again cannot reset itself into a tight loop).
      onRead(pageHealthOf(a.id));
      armPage(a.id);
      const waiting = entries.filter((c) => c.awaiting).length;
      lastRead[a.id] = { chats: entries.length, awaiting: waiting, at: now, capped };
      if (unknownDirection === undefined) delete unknownCounts[a.id]; else unknownCounts[a.id] = unknownDirection;
      if (wasSignedOut) remember(a, 'signed-in');
      remember(a, 'read', { chats: entries.length, waiting, capped });
      // A read that stopped at the limit says so in the log too, as counts: the limit and what the inbox held (null
      // when the fallback could only say "more"). A read that reached the end carries neither.
      log({ event: 'read', account: a.id, channel: a.channel, reason, chats: entries.length, awaiting: waiting, skipped, awaitingInferred,
        ...(stage === 'saved-list' ? { source: 'saved-list' } : {}), ...(capped ? { limit: capped.limit, held: capped.held } : {}),
        // How many chats did not say who wrote last: always a number on a WhatsApp read (0 = measured, none unknown),
        // absent when the channel does not measure it or the page script is older. Counts only.
        ...(unknownDirection === undefined ? {} : { unknownDirection }),
        // Whether the figures of this read are first figures (a store still filling, or a saved list): a flag, never a figure.
        ...(module.id === 'whatsapp' ? { firstFigures: loadingWords(loadStates.get(a.id)) !== null } : {}) });
      saveJson(FILE.snapshot, snapshots);
      saveJson(FILE.times, times);
      saveJson(FILE.history, history);
      return;
    }
    // Empty is not the same as quiet. Ask the page why before believing it — sign-in first, because a page
    // showing a QR code has no store to read and would otherwise look like a reader that is still starting.
    const state = await pageAnswer<Record<string, boolean>>(view, module.signedOutProbe).catch(() => ({} as Record<string, boolean>));
    if (state.qr || state.login) {
      signedOut.add(a.id);
      delete notReadySince[a.id];
      // A sign-in page is a page that works: it ends any page episode, so one cause raises one alert (the sign-in one),
      // not also "Reader stopped" after N minutes.
      onRead(pageHealthOf(a.id));
      armPage(a.id);
      if (!wasSignedOut) remember(a, 'signed-out', { stage: stage ?? null });
      log({ event: 'signed-out', account: a.id, channel: a.channel, reason, ...state, stage: stage ?? null, before: lastRead[a.id] ?? null });
      return;
    }
    signedOut.delete(a.id);
    // Signed in, but the reader is still coming up. WhatsApp Web builds its stores a few seconds after the
    // page loads, so an early read legitimately has nothing to give and must not count as a failure.
    if (notReady) {
      // The clock starts at the first not-ready read and runs until a read lands; after N minutes it is a failure.
      // Not while the PC is still waking: the page is reconnecting, which is not the reader being broken.
      if (wakeSettled(wokeAt, now, false)) notReadySince[a.id] = { at: notReadySince[a.id]?.at ?? now, kind: 'store' };
      remember(a, 'not-ready', { stage: stage ?? null });
      log({ event: 'reader-not-ready', account: a.id, channel: a.channel, reason, stage: stage ?? null });
      return;
    }
    // A page that cannot be read starts the same clock as one that is not ready: "Not read yet", then, after N minutes, a failure.
    if (wakeSettled(wokeAt, now, false)) notReadySince[a.id] = { at: notReadySince[a.id]?.at ?? now, kind: notReadySince[a.id]?.kind ?? 'page' };
    recordHealth(a.channel, false, skipped ? 'scan returned nothing usable' : 'scan returned nothing');
    remember(a, 'empty', { stage: stage ?? null });
    log({ event: 'read-empty', account: a.id, channel: a.channel, reason, ...state, skipped, stage: stage ?? null, before: lastRead[a.id] ?? null });
  } catch (e) {
    lastReadAt[a.id] = now;
    if (wakeSettled(wokeAt, now, false)) notReadySince[a.id] = { at: notReadySince[a.id]?.at ?? now, kind: notReadySince[a.id]?.kind ?? 'page' };
    recordHealth(a.channel, false, plainError(e));
    remember(a, 'failed', { stage: plainError(e) });
    log({ event: 'read-failed', account: a.id, channel: a.channel, reason, error: (e as Error).message.slice(0, 120), before: lastRead[a.id] ?? null });
  }
}

// ---- Google reviews -------------------------------------------------------------------------------

/** Loads an address and waits for it to settle. A client-side redirect aborts the first load, which is expected. */
async function go(view: WebContentsView, url: string) {
  await view.webContents.loadURL(url).catch(() => {});
}

/**
 * One Google profile: the rating and total when they are due (every six hours), then the reviews page. Never while
 * the owner has this page on screen: reading the rating takes the page to Google Search and back. Logs counts only.
 */
/** When each profile was last tried, read or not. Without it a failing profile was tried again every few seconds,
 *  sending its page to Google Search and back each time. */
const reviewsTriedAt: Record<string, number> = {};
const REVIEWS_RETRY_MS = 10 * 60_000;

/** Where a page is, for the log: host and path only, never the query, which can carry an address or a name. */
const pageOf = (view: WebContentsView) => {
  try { const u = new URL(view.webContents.getURL()); return u.host + u.pathname; } catch { return ''; }
};

async function readGoogle(a: Account, force: boolean) {
  const now = Date.now();
  const had = reviews[a.id];
  if (!force && had?.capturedAt && now - had.capturedAt < REVIEWS_EVERY_MS) return;
  // Google's own API, when this build has it switched on and the profile is connected: every review rather than the
  // latest page, and no page to move. Until Google grants access this is never true.
  if (googleBusiness.reads(a.id, config.settings.googleApi.enabled)) {
    if (!force && now - (reviewsTriedAt[a.id] ?? 0) < REVIEWS_RETRY_MS) return;
    reviewsTriedAt[a.id] = now;
    const result = await googleBusiness.read(a.id);
    if ('error' in result) {
      recordHealth(a.channel, false, result.error);
      remember(a, 'failed', { stage: 'google-api' });
      return;
    }
    reviews[a.id] = result.reviews;
    saveJson(FILE.reviews, reviews);
    recordHealth(a.channel, true);
    remember(a, 'read', { chats: result.reviews.cards.length, waiting: result.reviews.cards.filter((c) => !c.replied).length });
    push();
    return;
  }
  const view = views.get(a.id);
  if (!view || visible === a.id) return;
  if (!force && now - (reviewsTriedAt[a.id] ?? 0) < REVIEWS_RETRY_MS) return;
  reviewsTriedAt[a.id] = now;
  // Signed out: leave the page on Google's sign-in, where the owner can sign in, rather than moving it about.
  if (/(^|\.)accounts\.google\.com$/.test((() => { try { return new URL(view.webContents.getURL()).host; } catch { return ''; } })())) {
    if (!signedOut.has(a.id)) remember(a, 'signed-out', { stage: 'google-sign-in' });
    signedOut.add(a.id);
    log({ event: 'reviews-failed', account: a.id, stage: 'signed-out', page: pageOf(view) });
    return;
  }
  const source = google.script(script);
  try {
    let rating = had?.rating ?? null, total = had?.total ?? null, ratingAt = had?.ratingAt ?? null;
    if (!ratingAt || now - ratingAt > RATING_EVERY_MS) {
      await go(view, GOOGLE_PROFILE_URL);
      const profile = parseProfileRead(await pageAnswer<string>(view, `${source};${google.profile}`));
      if (profile.ok) {
        const read = parseProfile(profile.text, profile.aria);
        if (read.rating !== null || read.total !== null) { rating = read.rating; total = read.total; ratingAt = now; }
        log({ event: 'profile-read', account: a.id, rating: read.rating, total: read.total });
      } else {
        log({ event: 'profile-read-failed', account: a.id, stage: profile.stage, page: pageOf(view) });
      }
    }
    if (view.webContents.getURL() !== GOOGLE_REVIEWS_URL && !/business\.google\.com\/reviews/.test(view.webContents.getURL())) await go(view, GOOGLE_REVIEWS_URL);
    const read = parseReviewsRead(await pageAnswer<string>(view, `${source};${google.reviews}`));
    if (!read.ok) {
      if (read.stage === 'signed-out') { signedOut.add(a.id); remember(a, 'signed-out', { stage: read.stage }); }
      recordHealth(a.channel, false, `the reviews page answered: ${read.stage}`);
      remember(a, 'empty', { stage: read.stage });
      log({ event: 'reviews-failed', account: a.id, stage: read.stage, page: pageOf(view) });
      if (ratingAt !== had?.ratingAt) reviews[a.id] = { ...(had ?? { capturedAt: 0, cards: [], more: false }), rating, total, ratingAt };
      saveJson(FILE.reviews, reviews);
      return;
    }
    signedOut.delete(a.id);
    reviews[a.id] = { capturedAt: now, cards: read.cards, more: read.more, rating, total, ratingAt };
    saveJson(FILE.reviews, reviews);
    recordHealth(a.channel, true);
    remember(a, 'read', { chats: read.cards.length, waiting: read.cards.filter((c) => !c.replied).length });
    log({ event: 'reviews-read', account: a.id, reviews: read.cards.length, unanswered: read.cards.filter((c) => !c.replied).length, more: read.more,
      starsRead: read.cards.filter((c) => c.stars > 0).length });
  } catch (e) {
    recordHealth(a.channel, false, plainError(e));
    remember(a, 'failed', { stage: plainError(e) });
    log({ event: 'reviews-failed', account: a.id, error: (e as Error).message.slice(0, 120), page: pageOf(view) });
  }
}

let readingReviews = false;
/** Every Google profile that is due, one at a time. `force` is the owner pressing Read now. */
async function readReviews(force = false) {
  if (readingReviews || quitting) return;
  readingReviews = true;
  try {
    for (const a of config.accounts.filter((x) => x.channel === 'googlebusiness')) await readGoogle(a, force);
  } finally {
    readingReviews = false;
    push();
  }
}

/** One pass at a time. A page that is slow to answer must not stack the next pass on top of this one. */
let ticking = false;

async function tick(reason: string) {
  // Nothing is read until this copy has been let in: no page, no figures, no record.
  if (!mayRun(gate)) return;
  if (ticking || quitting) return;
  ticking = true;
  try {
    await readPass(reason);
  } finally {
    ticking = false;
  }
}

async function readPass(reason: string) {
  const now = Date.now();
  for (const id of dueForRead(config, lastReadAt, now)) {
    const a = account(id);
    if (a) { if (!views.has(id)) wake(a); await readAccount(a, reason); }
  }
  for (const id of accountsToSleep(config, lastUsedAt, now, visible ?? undefined)) sleep(id);
  push();
}

// ---- the gate ------------------------------------------------------------------------------------

/** Who this PC was admitted for last time, so a member whose workspace is unreachable still opens the app. */
let admittedFor = loadJson<{ uid?: string }>(FILE.admitted, {}, note('admitted')).uid ?? null;
let gate: Admission = { phase: 'signed-out', because: null };

/** The gate's verdict from what the cloud and the workspace have said so far. Pure rule in core/admission.ts. */
function verdict(): Admission {
  const user = cloud.user;
  const w = workspace.state;
  const phase = w.phase === 'error' ? 'unreachable' as const
    : w.phase === 'signed-out' ? 'checking' as const
    : w.phase === 'none' ? 'none' as const
    : w.phase;
  return admission({
    cloudAvailable: !!cloudConfig,
    signedIn: cloud.state.phase === 'signed-in',
    uid: user?.uid ?? null,
    isOwner: workspace.owner.isOwner,
    email: user?.email ?? null,
    workspace: phase,
    invitations: w.phase === 'none' ? w.invitations.length : 0,
    admittedBefore: admittedFor,
  });
}

/**
 * Applies the gate. Until it says yes, no account page is opened, nothing is read, nothing is counted and no
 * notification fires: a copy nobody has been let into never touches a WhatsApp or Instagram session.
 * Owner's decision 2026-09-22, and the reason an invite list means anything.
 */
function applyGate() {
  const before = gate;
  gate = verdict();
  const was = mayRun(before), now = mayRun(gate);
  if (before.phase !== gate.phase) log({ event: 'gate', phase: gate.phase, because: gate.because });
  if (now && !was) {
    const uid = cloud.user?.uid;
    if (uid && admittedFor !== uid) { admittedFor = uid; saveJson(FILE.admitted, { uid }); }
    for (const a of config.accounts) wake(a);
    layout();
  } else if (!now && was) {
    // Shut the pages, keep the logins: sleeping is exactly that, and the gate is not a wipe.
    for (const id of [...views.keys()]) sleep(id);
    layout();
  }
}

/** The view model for a route: the one on screen, or 'reports' for the hidden window a report is saved from. */
function stateFor(forRoute: Route) {
  const asleep = new Set(config.accounts.filter((a) => !views.has(a.id)).map((a) => a.id));
  return buildUiState(config, snapshots, times, overrides, {
    now: Date.now(), route: forRoute, visible, signedOut, asleep, reads: readFacts(), modules: [...health.values()], history, scope, calls, events, customers, reviews,
    assistant: engine.state, memoryGB: totalmem() / 1024 ** 3, cloud: cloud.state, workspace: workspace.state, owner: workspace.owner,
    update: updater.state, version: VERSION, upgraded,
    // Measured only while Settings is open: walking the session folders costs a moment, and no other screen
    // asks. The assistant's model is Ollama's, outside the app, so it is taken from what Ollama reports.
    kept: forRoute === 'settings' ? {
      logins: sizeOf(join(DATA, 'Partitions')),
      recorded: sizeOfAll([FILE.snapshot, FILE.times, FILE.history, FILE.calls, FILE.events, FILE.overrides, FILE.digest, FILE.alerts, FILE.exports]),
      customers: sizeOf(FILE.customers),
      reviews: sizeOf(FILE.reviews),
      log: sizeOf(FILE.log),
      model: engine.state.models.includes(config.settings.assistant.model)
        ? (MODELS.find((m) => m.model === config.settings.assistant.model)?.sizeGB ?? 0) * 1024 ** 3
        : null,
    } : undefined,
    gate,
  });
}

/**
 * How see-through the window is (owner's ask, 2026-09-23, after seeing it under a system-wide transparency
 * script). setOpacity takes the whole window — the screens and the account pages inside it — which is the
 * effect they liked. Only this window: the hidden page a report is drawn on must stay solid, or an exported
 * PDF would come out faint.
 */
function applyOpacity() {
  if (!win || win.isDestroyed()) return;
  win.setOpacity(Math.min(OPACITY_MAX, Math.max(OPACITY_MIN, config.settings.windowOpacity)) / 100);
}

/** The screens draw what this sends and nothing else. */
function push() {
  if (!win || win.isDestroyed()) return;
  const state = stateFor(route);
  win.webContents.send('state', state);
  tray?.setToolTip(`Unified Messenger: ${state.split.needsReply} waiting`);
  notifyDue();
}

// ---- saving reports ------------------------------------------------------------------------------

/** Tests set this, so a save goes straight to a folder instead of a dialog nobody can answer, and an image is
 *  written there instead of replacing whatever is on the clipboard. Customers never set it. */
const EXPORT_DIR = process.env.UM_EXPORT_DIR;
const REPORT_WIDTH = 820;
type ExportRequest = { format: 'pdf' | 'csv' | 'png'; week?: 'this' | 'last'; days?: number };
type ExportResult = { saved?: string; copied?: boolean; cancelled?: boolean; error?: string };

/**
 * Draws the weekly report in a hidden window from the same component the screen uses, so what is saved is what
 * was shown. The page says when it has drawn and how tall it is; the window is then sized to the whole page.
 * The caller destroys it (never closes it: a close would run the main window's hide-or-quit).
 */
async function drawWeekly(week: 'this' | 'last') {
  const page = new BrowserWindow({
    show: false, width: REPORT_WIDTH, height: 1100, useContentSize: true, backgroundColor: '#ffffff',
    webPreferences: { preload: join(HERE, 'preload.cjs') },
  });
  try {
    const drawn = new Promise<number>((done, fail) => {
      const timer = setTimeout(() => fail(new Error('the report did not finish drawing')), 20_000);
      page.webContents.ipc.once('print-rendered', (_e, height: number) => { clearTimeout(timer); done(Math.max(400, Math.ceil(Number(height) || 1100))); });
    });
    page.webContents.ipc.on('ready', () => page.webContents.send('state', stateFor('reports')));
    await page.loadFile(join(HERE, '..', 'dist-ui', 'index.html'), { hash: `print=weekly&week=${week}` });
    const height = await drawn;
    page.setContentSize(REPORT_WIDTH, height);
    await new Promise((done) => setTimeout(done, 300));
    return { page, height };
  } catch (e) {
    page.destroy();
    throw e;
  }
}

async function saveAs(name: string, filter: { name: string; extensions: string[] }, data: Buffer | string): Promise<ExportResult> {
  let path: string;
  if (EXPORT_DIR) path = join(EXPORT_DIR, name);
  else {
    const choice = await dialog.showSaveDialog(win, { defaultPath: join(app.getPath('documents'), name), filters: [filter] });
    if (choice.canceled || !choice.filePath) return { cancelled: true };
    path = choice.filePath;
  }
  writeFileSync(path, data);
  return { saved: path };
}

const pdfOf = (page: BrowserWindow, height: number) => page.webContents.printToPDF({
  printBackground: true, margins: { top: 0, bottom: 0, left: 0, right: 0 },
  // One tall page, inches at 96 dpi: the report is read on a screen, and a page break through a chart helps nobody.
  pageSize: { width: REPORT_WIDTH / 96, height: height / 96 },
});

/** A file name that says which location it covers, when one is chosen. Characters Windows refuses become dashes. */
const scoped = (name: string) => (scope ? name.replace(/(\.\w+)$/, ` ${scope.replace(/[\\/:*?"<>|]/g, '-')}$1`) : name);

async function exportReport(request: ExportRequest): Promise<ExportResult> {
  const week = request.week === 'this' ? 'this' : 'last';
  const now = Date.now();
  if (request.format === 'csv') {
    const days = request.week ? 7 : Math.min(400, Math.max(1, Math.round(Number(request.days) || 7)));
    const end = request.week ? weekEnding(now, week) : now;
    const name = request.week ? `Weekly figures ${dayKey(end - 6 * DAY_MS)}.csv` : `Report figures ${days === 1 ? dayKey(end) : `${dayKey(end - (days - 1) * DAY_MS)} to ${dayKey(end)}`}.csv`;
    return saveAs(scoped(name), { name: 'CSV', extensions: ['csv'] }, reportCsv(history, reportAccounts(config, scope), days, end));
  }
  const { page, height } = await drawWeekly(week);
  try {
    const monday = dayKey(weekEnding(now, week) - 6 * DAY_MS);
    if (request.format === 'pdf') return await saveAs(scoped(`Weekly report ${monday}.pdf`), { name: 'PDF', extensions: ['pdf'] }, await pdfOf(page, height));
    const image = await page.webContents.capturePage();
    if (image.isEmpty()) throw new Error('the report image came out empty');
    if (EXPORT_DIR) return await saveAs(scoped(`Weekly report ${monday}.png`), { name: 'PNG', extensions: ['png'] }, image.toPNG());
    // Electron 44's clipboard is the W3C one: an item per MIME type, written asynchronously.
    await clipboard.write([new ClipboardItem({ 'image/png': new Blob([new Uint8Array(image.toPNG())], { type: 'image/png' }) })]);
    return { copied: true };
  } finally {
    page.destroy();
  }
}

let savingWeekly = false;

/** Last week's PDF, once, from Monday 10 am, when the owner turned it on. A week with nothing recorded is skipped. */
async function saveWeeklyIfDue() {
  if (!config.settings.weeklyReport.autoSave || savingWeekly || quitting) return;
  const week = weeklyDue(Date.now(), exportsState.lastWeeklyWeek);
  if (!week) return;
  savingWeekly = true;
  try {
    const hasData = stateFor('reports').reports?.weekly.last.hasData ?? false;
    if (hasData) {
      const folder = EXPORT_DIR ?? join(app.getPath('documents'), 'Unified Messenger reports');
      mkdirSync(folder, { recursive: true });
      const { page, height } = await drawWeekly('last');
      try { writeFileSync(join(folder, `Weekly report ${week}.pdf`), await pdfOf(page, height)); } finally { page.destroy(); }
    }
    exportsState.lastWeeklyWeek = week;
    saveJson(FILE.exports, exportsState);
    log({ event: 'weekly-saved', week, skipped: !hasData });
  } catch (e) {
    log({ event: 'weekly-save-failed', week, error: (e as Error).message.slice(0, 120) });
  } finally {
    savingWeekly = false;
  }
}

// ---- going to a conversation ---------------------------------------------------------------------

const FOCUS_STEP_MS = 700, FOCUS_BUDGET_MS = 20_000, FOCUS_STEP_TIMEOUT_MS = 3_000;
/** The latest request per account. A newer one ends the older loop, so two quick clicks never fight. */
const focusRequest: Record<string, number> = {};

/**
 * The owner asked for one chat. The page is asked to take a step every 700 ms until it says it arrived, for up
 * to 20 s: a page woken for this, or a WhatsApp still building its stores, needs several seconds first, and an
 * unsaved number took 8.5 s to open on the live page. Who to
 * look for comes from the snapshot, never the screen. The log records the outcome, never the customer.
 */
async function focusChat(id: string, key: string) {
  const a = account(id);
  const module = a && moduleFor(a.channel);
  const chat = snapshots[id]?.chats.find((c) => c.conversationKey === key);
  if (!a || !module?.focus || !chat) return;
  if (!views.has(id)) wake(a);
  const request = (focusRequest[id] = (focusRequest[id] ?? 0) + 1);
  const started = Date.now();
  const expression = module.focus({ key, name: chat.customerName, phone: chat.contactPhone });
  let step = 'working', attempts = 0;
  while (!quitting && focusRequest[id] === request && Date.now() - started < FOCUS_BUDGET_MS) {
    const view = views.get(id);
    if (!view || view.webContents.isDestroyed()) break;
    attempts++;
    // A page mid-navigation can leave executeJavaScript unanswered; a step that does not answer is a step to retry.
    step = await Promise.race([
      view.webContents.executeJavaScript(expression).then((s) => String(s)).catch(() => 'working'),
      new Promise<string>((done) => setTimeout(() => done('working'), FOCUS_STEP_TIMEOUT_MS)),
    ]);
    if (step === 'done' || step === 'no-target') break;
    await new Promise((done) => setTimeout(done, FOCUS_STEP_MS));
  }
  const result = focusRequest[id] !== request ? 'replaced' : step === 'done' ? 'arrived' : step;
  log({ event: 'focus', account: id, channel: a.channel, result, attempts, ms: Date.now() - started });
}

// ---- the owner's marks ---------------------------------------------------------------------------

// Main looks the chat up itself: "handled" holds until a message newer than the one on record, so that time comes
// from the snapshot, never from the screen. The log names the account, not the chat.
function saveOverrides(event: string, id: string) {
  pruneExpired(overrides, Date.now());
  saveJson(FILE.overrides, overrides);
  log({ event, account: id });
  push();
  // In a workspace, the four marks are shared: a customer called back here is not still waiting on the other PC.
  void workspace.shareMarks();
}

function markChatHandled(id: string, key: string) {
  const chat = snapshots[id]?.chats.find((c) => c.conversationKey === key);
  if (!chat) return;
  markHandled(overrides, id, key, chat.lastActivity, Date.now());
  saveOverrides('marked-handled', id);
}

function snoozeChat(id: string, key: string, minutes: number) {
  if (!snapshots[id]?.chats.some((c) => c.conversationKey === key)) return;
  snooze(overrides, id, key, Date.now() + Math.min(7 * 24 * 60, Math.max(1, Number(minutes) || 60)) * 60_000, Date.now());
  saveOverrides('snoozed', id);
}

// ---- alerts --------------------------------------------------------------------------------------

/** Shown toasts, kept so their click and button handlers are not collected while the toast is on screen. */
const toasts = new Set<Notification>();

/** Runs with every push, so a wait crossing its warning point is caught within seconds, not at the next read. */
function notifyDue() {
  if (!mayRun(gate)) return;
  if (quitting || !Notification.isSupported()) return;
  const now = Date.now();
  const before = JSON.stringify(notified);
  // An account that is not being read: three failed reads in a row that also span N minutes, from the record the reader screens draw, or a page
  // that did not load or kept stopping for N minutes. An account reading again clears either, so one bad afternoon is
  // announced once.
  const failedReads = readersStopped(events, 3, { now, minMs: pageCfg.failAfterMs }).flatMap((id) => { const a = account(id); return a ? [{ id, name: a.name }] : []; });
  const pageFailed = config.accounts.flatMap((a) => {
    if (!views.has(a.id) || signedOut.has(a.id) || failedReads.some((f) => f.id === a.id)) return [];
    const s = pageStatusOf(a.id);
    return s.state === 'failed' ? [{ id: a.id, name: a.name, body: pageFailureBody(s) }] : [];
  });
  // A signed-in page that stayed not ready for N minutes (an unbuilt store, or one that does not say who wrote last) is the
  // same kind of failure: the reader stopped. Announced once per episode, and a read that lands clears it (RD8).
  const reads = readViews(config, snapshots, { now, signedOut, asleep: new Set(), reads: readFacts() });
  const notReadyFailed = config.accounts.flatMap((a) => {
    if (!views.has(a.id) || [...failedReads, ...pageFailed].some((f) => f.id === a.id)) return [];
    return reads[a.id]?.phase === 'reader-stopped' ? [{ id: a.id, name: a.name, body: 'It is signed in but not ready, so its customers are not being counted.' }] : [];
  });
  const stopped = [...failedReads, ...pageFailed, ...notReadyFailed];
  const shown = alertsDue({
    // Only accounts read on this run: a figure from the last launch is "as of", and alerts nobody.
    rows: waitingQueue(config, snapshots, overrides, now, signedOut, new Set(Object.entries(reads).filter(([, r]) => !r.current).map(([id]) => id))),
    signedOut: config.accounts.filter((a) => signedOut.has(a.id)).map((a) => ({ id: a.id, name: a.name })),
    // lastRead is set only by a read that found chats, so it is proof of a login this run.
    signedIn: Object.keys(lastRead).filter((id) => !signedOut.has(id)),
    calls: Object.values(calls).filter((c) => c.returnedAt === null && !signedOut.has(c.account)).flatMap((c) => {
      const chat = snapshots[c.account]?.chats.find((x) => x.conversationKey === c.key);
      if (chat && notCustomerWhy(c.account, chat, judgeFor(config, overrides, now))) return [];
      return [{ accountId: c.account, accountName: account(c.account)?.name ?? c.account, key: c.key, customer: chat?.customerName || chat?.contactPhone || 'A customer', at: c.at }];
    }),
    // A reader that has stopped: three failed reads in a row on the same account, lasting N minutes, from the record the reader
    // screens already draw. An account reading again clears it, so one bad afternoon is announced once.
    stopped,
    // Only accounts reading well NOW re-arm their alert: one that read earlier this run and is stopped is not "reading
    // again", or it would be announced afresh on every push (core/alerts.ts readingIds).
    reading: readingIds(Object.keys(lastRead), signedOut, stopped),
    unhappy: unhappyReviews(reviews).map((r) => ({ accountId: r.accountId, accountName: account(r.accountId)?.name ?? r.accountId, reviewer: r.card.reviewer, stars: r.card.stars, minutes: r.minutes })),
    settings: config.settings, now,
  }, notified);
  pruneNotified(notified, now);
  if (JSON.stringify(notified) !== before) saveJson(FILE.alerts, notified);
  for (const alert of shown) showAlert(alert);
}

function showAlert(alert: Alert) {
  const toast = new Notification({
    title: alert.title, body: alert.body, icon: join(HERE, '..', 'assets', 'icon.ico'),
    actions: alert.key ? [{ type: 'button', text: 'Open chat' }, { type: 'button', text: 'Snooze 1 hour' }] : [],
  });
  toasts.add(toast);
  const done = () => toasts.delete(toast);
  toast.on('click', () => { openFromAlert(alert); done(); });
  toast.on('action', (details) => {
    if (details.actionIndex === 1 && alert.accountId && alert.key) snoozeChat(alert.accountId, alert.key, 60);
    else openFromAlert(alert);
    done();
  });
  toast.on('close', done);
  toast.show();
  log({ event: 'alert', kind: alert.kind, account: alert.accountId });
}

/** A chat alert opens that chat in the dock; a sign-in alert opens the account's page; a summary opens the line. */
function openFromAlert(alert: Alert) {
  showWindow();
  win.webContents.send('open', alert.accountId ? 'dock' : 'line', alert.accountId, alert.key ?? '');
  if (alert.accountId && alert.key) void focusChat(alert.accountId, alert.key);
}

// ---- running in the background -------------------------------------------------------------------

let tray: Tray | undefined;
let toldAboutTray = false;
/** Windows is signing out or shutting down: a close must really close, not hide. */
let endingSession = false;

function showWindow() {
  if (!win || win.isDestroyed()) return;
  if (win.isMinimized()) win.restore();
  win.show();
  win.focus();
  push();
  showDigestIfDue();
}

/**
 * The first time the window is opened on a local day, it opens on the morning digest. "Opened" is the app starting
 * or the window coming back from the tray, so an app left reading overnight still greets the owner in the morning.
 * Only when something is read: a PC with no accounts has nothing to summarise.
 */
function showDigestIfDue() {
  const now = Date.now();
  if (!win || win.isDestroyed() || quitting || !readableAccounts(config).length) return;
  if (!digestDue(now, digestState.lastShownDay, config.settings.morningDigest)) return;
  digestState.lastShownDay = dayKey(now);
  saveJson(FILE.digest, digestState);
  win.webContents.send('open', 'digest', null, '');
  log({ event: 'digest-shown' });
}

/** Hides the window and keeps every account reading. Said once per run, from the tray, so it is not a mystery. */
function hideToBackground(reason: string) {
  win.hide();
  log({ event: 'hidden', reason });
  if (toldAboutTray) return;
  toldAboutTray = true;
  tray?.displayBalloon({ iconType: 'info', title: 'Unified Messenger is still reading', content: 'It keeps counting who is waiting. Open it or quit from this icon.' });
}

/** What every close does: hide when the owner chose background running, otherwise quit. */
function closeWindow(reason: string) {
  if (config.settings.closeToBackground && !endingSession) hideToBackground(reason);
  else void quitNow(reason);
}

/** Set once shutdown starts, so a read, a wake or a second close cannot race it. */
let quitting = false;
let readTimer: ReturnType<typeof setInterval> | undefined;

/**
 * Closing closes. A WebContentsView's page is not destroyed with its window, and while any page is still alive
 * Electron will not finish quitting — which is why this app once had to kill its own process, and why that kill
 * cost two WhatsApp logins: a page ended mid-write leaves its storage damaged. So the order is: stop reading,
 * ask every session to write what it holds, close each page and wait until it is really gone, then quit the
 * ordinary way. A page that ignores the close is logged and left to Electron after five seconds; nothing is
 * ever killed.
 */
async function quitNow(reason: string) {
  if (quitting) return;
  quitting = true;
  const started = Date.now();
  clearInterval(readTimer);
  // Quitting cancels every page timer: a reload during a 90-second shutdown would undo the quit work.
  for (const h of pageHealths.values()) onQuit(h);
  for (const t of pageTimers.values()) clearTimeout(t);
  pageTimers.clear();
  engine.stop();
  cloud.stop();
  updater.stop();
  log({ event: 'quitting', reason, awake: views.size });
  await Promise.all(config.accounts.map((a) => new Promise<void>((done) => {
    session.fromPartition(`persist:${a.id}`).flushStorageData();
    done();
  })));
  const closing = [...views.entries()].map(([id, view]) => new Promise<string | null>((done) => {
    const contents = view.webContents;
    if (contents.isDestroyed()) return done(null);
    contents.once('destroyed', () => done(null));
    setTimeout(() => done(id), 5_000);
    if (win && !win.isDestroyed()) win.contentView.removeChildView(view);
    contents.close();
  }));
  const stuck = (await Promise.all(closing)).filter((id): id is string => id !== null);
  views.clear();
  tray?.destroy();
  log({ event: 'pages-closed', ms: Date.now() - started, stuck });
  if (win && !win.isDestroyed()) win.destroy();
  app.quit();
}

// ---- start ---------------------------------------------------------------------------------------

app.whenReady().then(async () => {
  // A wake from sleep restarts every not-ready clock: the first minute and a half after it is nobody's failure (LC6).
  powerMonitor.on('resume', () => { wokeAt = Date.now(); for (const id of Object.keys(notReadySince)) delete notReadySince[id]; log({ event: 'resume' }); });
  // One theme for everything in the window. nativeTheme drives prefers-color-scheme in every page (so WhatsApp
  // and Instagram follow it), plus menus, scrollbars and form controls; "system" tracks Windows live.
  nativeTheme.themeSource = config.settings.theme;
  log({ event: 'startup', electron: process.versions.electron, node: process.versions.node, importedFromV5: imported, accounts: config.accounts.length, readable: readableAccounts(config).length, droppedFromConfig: dropped, problems: problems.length, signIn: cloudConfig ? 'available' : 'unavailable' });

  win = new BrowserWindow({
    width: 1440, height: 900, minWidth: 1100, minHeight: 700, show: false,
    // The title bar is drawn by the app, as the designs have it.
    frame: false, backgroundColor: nativeTheme.shouldUseDarkColors ? '#121513' : '#ECEEEA',
    icon: join(HERE, '..', 'assets', 'icon.ico'),
    webPreferences: { preload: join(HERE, 'preload.cjs') },
  });
  // Windows signing out or shutting down gives the app seconds, not a normal close: write the sessions first.
  win.on('session-end', () => {
    endingSession = true;
    for (const a of config.accounts) session.fromPartition(`persist:${a.id}`).flushStorageData();
  });

  tray = new Tray(join(HERE, '..', 'assets', 'icon.ico'));
  tray.setToolTip('Unified Messenger');
  tray.setContextMenu(Menu.buildFromTemplate([
    { label: 'Open Unified Messenger', click: showWindow },
    { label: 'Read every account now', click: () => void tick('tray') },
    { type: 'separator' },
    { label: 'Quit Unified Messenger', click: () => void quitNow('tray-quit') },
  ]));
  tray.on('click', showWindow);

  const built = join(HERE, '..', 'dist-ui', 'index.html');
  if (process.env.UM_DEV) await win.loadURL('http://localhost:5173');
  else if (existsSync(built)) await win.loadFile(built);
  else log({ event: 'no-ui', hint: 'run: npm run build:ui' });
  applyOpacity();
  win.once('ready-to-show', () => win.show());
  // Only the main window hides or quits on close. Other windows (the hidden report page) just go.
  win.on('close', (e) => { if (!quitting) { e.preventDefault(); closeWindow('window-close'); } });
  win.on('resize', layout);

  // Every account stays awake by default; the sleep setting is the exception, and never touches an account
  // whose numbers the dashboard shows. Nothing wakes until the gate says this copy may run (core/admission.ts).
  applyGate();
  layout();

  ipcMain.on('ready', (e) => { push(); if (e.sender === win.webContents) showDigestIfDue(); });
  ipcMain.on('navigate', (_e, to: Route, id: string | null) => {
    route = to;
    visible = ACCOUNT_ROUTES.includes(to) ? id : null;
    if (visible) { lastUsedAt[visible] = Date.now(); const a = account(visible); if (a) wake(a); }
    layout();
    push();
  });
  ipcMain.on('dock-wide', (_e, on: boolean) => { dockWide = !!on; layout(); });
  // The dock reports its slot whenever it moves or changes size. Only numbers are taken, and only sane ones.
  ipcMain.on('page-slot', (_e, rect: { x?: unknown; y?: unknown; width?: unknown; height?: unknown }) => {
    const n = (v: unknown) => (Number.isFinite(Number(v)) ? Math.max(0, Math.round(Number(v))) : NaN);
    const next = { x: n(rect?.x), y: n(rect?.y), width: n(rect?.width), height: n(rect?.height) };
    if (Object.values(next).some(Number.isNaN) || next.width <= 0 || next.height <= 0) return;
    slot = next;
    layout();
  });
  ipcMain.on('read-now', () => { void tick('button'); void readReviews(true); });
  ipcMain.on('reload-account', (_e, id: string) => {
    views.get(id)?.webContents.reload();
    const a = account(id);
    if (a) remember(a, 'reload');
    log({ event: 'reload', account: id });
  });
  ipcMain.on('sleep-account', (_e, id: string) => {
    sleep(id);
    if (visible === id) { route = 'line'; visible = null; }
    layout();
    push();
  });
  // The note and the tags are the owner's own words about a customer. They stay on this PC, are never logged,
  // and are deleted with the account.
  // Permanent, unlike Handled and Snooze: for staff and the team's own chats. Put back undoes it.
  ipcMain.on('not-customer', (_e, accountId: string, key: string) => {
    markNotCustomer(overrides, accountId, key, Date.now());
    saveOverrides('not-customer', accountId);
  });
  ipcMain.on('set-note', (_e, accountId: string, key: string, text: string) => {
    setNote(customers, accountId, key, String(text ?? ''), Date.now());
    saveJson(FILE.customers, customers);
    push();
  });
  ipcMain.on('toggle-tag', (_e, accountId: string, key: string, tag: string) => {
    toggleTag(customers, accountId, key, String(tag ?? ''), Date.now());
    saveJson(FILE.customers, customers);
    push();
  });
  ipcMain.on('set-scope', (_e, next: string | null) => {
    scope = typeof next === 'string' && next ? next : null;
    push();
  });
  ipcMain.on('open-chat', (_e, id: string, key: string) => void focusChat(id, key));
  // Opening hours and holidays go back through the config parser, so a window that closes before it opens, a
  // date that does not exist or a location that is gone is corrected here, never reaches the rules.
  const saveLocations = (event: string, next: unknown) => {
    if (workspace.readOnly) { log({ event: 'shared-change-refused', what: event }); push(); return; }
    const { config: parsed } = parseConfig(next);
    config.locations = parsed.locations;
    config.holidays = parsed.holidays;
    saveJson(FILE.config, config);
    log({ event, locations: config.locations.length, holidays: config.holidays.length });
    push();
  };
  ipcMain.on('set-location-hours', (_e, name: string, hours: unknown) => {
    if (!config.locations.some((l) => l.name === name)) return;
    const location = config.locations.find((l) => l.name === name)!;
    // Keep what v5 wrote beside the new week, so an older build reading this file still sees sensible hours.
    const merged = { ...(location.hours ?? {}), ...(typeof hours === 'object' && hours ? hours : {}) };
    saveLocations('hours-changed', { ...config, locations: config.locations.map((l) => (l.name === name ? { ...l, hours: merged } : l)) });
  });
  ipcMain.on('set-holidays', (_e, holidays: unknown) => saveLocations('holidays-changed', { ...config, holidays }));
  // The report the owner saves from the reader screen and sends to support. Counts, timings and their own
  // labels; nothing a customer wrote. core/support-report.ts holds the rule, and a test breaks it on purpose.
  ipcMain.handle('save-support-report', async () => {
    try {
      const text = supportReport({
        version: VERSION, electron: process.versions.electron, node: process.versions.node,
        platform: `${process.platform} ${release()}`, now: Date.now(), settings: config.settings,
        accounts: config.accounts.map((a) => {
          const last = lastRead[a.id];
          return {
            id: a.id, name: a.name, channel: a.channel, location: a.location,
            awake: views.has(a.id), signedOut: signedOut.has(a.id),
            lastReadAt: last?.at ?? null, chats: last?.chats ?? null, waiting: last?.awaiting ?? null, capped: last?.capped,
            previousReadAt: beforeStart[a.id] ?? null,
            loading: loadingWords(loadStates.get(a.id)), unknownDirection: unknownCounts[a.id] ?? null,
            recent: eventsFor(events, a.id).slice(-12).map((e) => e.outcome),
          };
        }),
        modules: [...health.values()].map((m) => ({ id: m.id, name: m.name, ok: m.ok, failed: m.failed, lastError: m.lastError })),
        log: tailOfLog(400),
        coverage: supportCoverage(config, history, times, snapshots, new Set(Object.keys(firstReadAt)), Date.now()),
      });
      const name = `Unified Messenger report ${new Date().toISOString().slice(0, 10)}.txt`;
      const result = await saveAs(name, { name: 'Text', extensions: ['txt'] }, text);
      log({ event: 'support-report', result: result.cancelled ? 'cancelled' : 'saved', lines: text.split('\n').length });
      return result;
    } catch (e) {
      log({ event: 'support-report', result: 'error', error: (e as Error).message.slice(0, 120) });
      return { error: (e as Error).message };
    }
  });
  ipcMain.handle('export-report',async (_e, request: ExportRequest) => {
    try {
      const result = await exportReport(request);
      log({ event: 'export', format: request.format, result: result.error ? 'error' : result.cancelled ? 'cancelled' : result.copied ? 'copied' : 'saved' });
      return result;
    } catch (e) {
      log({ event: 'export', format: request.format, result: 'error', error: (e as Error).message.slice(0, 120) });
      return { error: (e as Error).message };
    }
  });
  ipcMain.on('mark-handled', (_e, id: string, key: string) => markChatHandled(id, key));
  ipcMain.on('snooze', (_e, id: string, key: string, minutes: number) => snoozeChat(id, key, minutes));
  ipcMain.on('put-back', (_e, id: string, key: string) => {
    clear(overrides, id, key);
    saveOverrides('put-back', id);
  });
  ipcMain.on('set-theme', (_e, theme: 'system' | 'light' | 'dark') => {
    config.settings.theme = theme;
    nativeTheme.themeSource = theme;
    saveJson(FILE.config, config);
    push();
  });
  ipcMain.on('set-settings', (_e, patch: Record<string, unknown>) => {
    if (workspace.readOnly && Object.keys(patch ?? {}).some((k) => SHARED_SETTINGS.includes(k))) {
      log({ event: 'shared-change-refused', what: 'settings' });
      push();
      return;
    }
    // Straight back through the config parser, so a value out of range is brought inside the limits here
    // rather than reaching the rules that use it.
    const { config: next } = parseConfig({ ...config, settings: { ...config.settings, ...patch } });
    config.settings = next.settings;
    saveJson(FILE.config, config);
    log({ event: 'settings-changed', keys: Object.keys(patch) });
    if ('assistant' in patch) void engine.ensure(config.settings.assistant);
    if ('windowOpacity' in patch) applyOpacity();
    push();
  });
  // The two downloads, each only when the owner presses its button.
  // A question for the assistant. The summary is built here from the view model, with the whole waiting queue (the
  // view model draws only the first 60), and goes to the local model with at most the last three exchanges. Nothing is
  // kept: not the question, not the answer. The log gets that a question was asked and how long it took.
  ipcMain.handle('assistant-ask', async (_e, question: string, history: ChatMessage[]) => {
    const started = Date.now();
    try {
      void history; // each question stands alone: the model chooses facts, and facts do not need the last answer
      const state = stateFor(route);
      const queue = waitingQueue(config, snapshots, overrides, Date.now(), signedOut, notCurrentIds());
      const facts = buildFacts({ ...state, queue, queueTotal: queue.length }, new Date());
      // The model chooses which of the app's facts answer and checks each; the owner reads those facts, word for word.
      const kept = await answerQuestion(String(question).slice(0, 1000), facts, (messages) => engine.chat(messages, { json: true }));
      const answer = answerFrom(kept);
      // Customers the chosen facts name, so the screen can offer their chats. Matched against the queue, never guessed.
      const people = queue.filter((r) => r.customer.length > 2 && answer.includes(r.customer)).slice(0, 3)
        .map((r) => ({ accountId: r.accountId, key: r.key, customer: r.customer }));
      log({ event: 'assistant-asked', ms: Date.now() - started, facts: kept.length, people: people.length });
      return { answer, people };
    } catch (e) {
      log({ event: 'assistant-ask-failed', error: (e as Error).message.slice(0, 120) });
      return { error: /not ready/i.test((e as Error).message) ? 'The assistant is not ready yet. See Settings › Assistant.' : 'The assistant did not answer. Ollama may still be starting; try again in a moment.' };
    }
  });
  // Suggest a reply: the open chat's messages, read from its page only now, go to the local model and come back as
  // drafts. Never saved; the log gets how many messages were read and how long it took.
  ipcMain.handle('assistant-suggest', async (_e, accountId: string, key: string) => {
    const started = Date.now();
    const a = account(accountId);
    const view = views.get(accountId);
    if (!a || !view || !a.channel.startsWith('whatsapp')) return { error: 'Drafts are available for WhatsApp chats whose page is open.' };
    try {
      const raw = await pageAnswer<string>(view, `window.__umChatMessages ? window.__umChatMessages(${JSON.stringify(key)}, 400) : ''`);
      const read = raw ? JSON.parse(raw) as { state?: string; messages?: ChatLine[] } : {};
      const lines = (read.messages ?? []).filter((m) => m && typeof m.text === 'string');
      if (!lines.length) return { error: 'WhatsApp has not loaded this chat\u2019s messages yet. Open the chat on the page, then try again.' };
      const prompt = replyPrompt(lines, a.name);
      const answer = await engine.chat([{ role: 'system', content: prompt.system }, { role: 'user', content: prompt.user }]);
      const drafts = parseDrafts(answer);
      log({ event: 'assistant-suggested', messages: prompt.used, drafts: drafts.length, ms: Date.now() - started });
      return drafts.length ? { drafts, read: prompt.used } : { error: 'The assistant did not write a draft. Try again.' };
    } catch (e) {
      log({ event: 'assistant-suggest-failed', error: (e as Error).message.slice(0, 120) });
      return { error: /not ready/i.test((e as Error).message) ? 'The assistant is not ready yet. See Settings \u203a Assistant.' : 'No draft this time. The page or the assistant did not answer; try again in a moment.' };
    }
  });
  ipcMain.on('assistant-install', () => void engine.installRuntime(config.settings.assistant));
  ipcMain.on('assistant-pull', () => void engine.pullModel(config.settings.assistant));
  // Sign-in to the workspace: the browser does the Google part; the app comes back to the front when it is done.
  ipcMain.on('cloud-sign-in', async () => {
    await cloud.signIn();
    if (cloud.state.phase === 'signed-in' && win && !win.isDestroyed()) { win.show(); win.focus(); }
  });
  ipcMain.on('cloud-cancel', () => cloud.cancel());
  ipcMain.on('cloud-sign-out', () => cloud.signOut());
  ipcMain.on('window-action', (_e, action: 'minimise' | 'maximise' | 'close') => {
    if (action === 'minimise') win.minimize();
    else if (action === 'close') closeWindow('close-button');
    else if (win.isMaximized()) win.unmaximize();
    else win.maximize();
  });
  // ---- accounts: add, edit, remove. Each change goes through core/accounts.ts, which runs the config parser, and
  // is saved before the screens are told. The log names the account id and channel, never what it is called.
  const applyConfig = (next: Config) => {
    config.accounts = next.accounts;
    config.locations = next.locations;
    config.holidays = next.holidays;
    saveJson(FILE.config, config);
  };
  ipcMain.handle('add-account', (_e, request: NewAccount) => {
    if (workspace.readOnly) return { error: SHARED_READ_ONLY };
    const result = addAccount(config, request ?? {}, randomUUID().replace(/-/g, ''));
    if (result.error) return { error: result.error };
    applyConfig(result.config);
    const added = account(result.id)!;
    const module = moduleFor(added.channel);
    if (module && !health.has(added.channel)) health.set(added.channel, newHealth(module));
    wake(added);
    layout();
    log({ event: 'account-added', account: added.id, channel: added.channel, counted: added.professional });
    push();
    return { id: added.id };
  });
  ipcMain.handle('edit-account', (_e, id: string, change: AccountEdit) => {
    if (workspace.readOnly) return { error: SHARED_READ_ONLY };
    const result = editAccount(config, id, change ?? { name: '', location: '', professional: false });
    if (result.error) return { error: result.error };
    applyConfig(result.config);
    log({ event: 'account-edited', account: id, counted: account(id)?.professional ?? null });
    push();
    return {};
  });
  // Removing wipes the login saved on this PC and everything stored under the account. It cannot be undone, which is
  // why the screen asks first; the phone keeps this PC as a linked device until the owner removes it there.
  ipcMain.handle('remove-account', async (_e, id: string) => {
    if (workspace.readOnly) return { error: SHARED_READ_ONLY };
    const result = removeAccount(config, id);
    if (result.error) return { error: result.error };
    const channel = account(id)?.channel;
    await forgetHere(id);
    applyConfig(result.config);
    layout();
    log({ event: 'account-removed', account: id, channel });
    push();
    return {};
  });
  /** Everything this PC holds for one account: its login and every record about it. Used when the owner removes an
   *  account here, and when it was removed from the workspace on another PC. */
  async function forgetHere(id: string) {
    if (visible === id) { route = 'accounts'; visible = null; }
    await wipe(id);
    forgetAccount(id, { snapshots, overrides, history, times, calls, notified, events });
    forgetAccountCustomers(customers, id);
    delete reviews[id];
    for (const o of [lastReadAt, lastUsedAt, lastRead, focusRequest, firstReadAt, beforeStart, notReadySince]) delete o[id];
    loadStates.delete(id);
    signedOut.delete(id);
    saveJson(FILE.snapshot, snapshots);
    saveJson(FILE.times, times);
    saveJson(FILE.overrides, overrides);
    saveJson(FILE.history, history);
    saveJson(FILE.calls, calls);
    saveJson(FILE.alerts, notified);
    saveJson(FILE.events, events);
    saveJson(FILE.customers, customers);
    saveJson(FILE.reviews, reviews);
  }

  // A setup from the workspace: applied here, accounts it added woken (they have no login on this PC yet, so they
  // show Sign in needed), and accounts removed on another PC forgotten here, login and all.
  applyFromWorkspace = (setup) => {
    const r = applySetup(config, setup, workspace.synced);
    const gone = r.removed.map((id) => ({ id, channel: account(id)?.channel }));
    config.accounts = r.config.accounts;
    config.locations = r.config.locations;
    config.holidays = r.config.holidays;
    config.settings = r.config.settings;
    saveJson(FILE.config, config);
    for (const { id, channel } of gone) void forgetHere(id).then(() => { log({ event: 'account-removed', account: id, channel, by: 'workspace' }); push(); });
    for (const id of r.added) {
      const a = account(id);
      if (!a) continue;
      const module = moduleFor(a.channel);
      if (module && !health.has(a.channel)) health.set(a.channel, newHealth(module));
      wake(a);
      log({ event: 'account-added', account: a.id, channel: a.channel, counted: a.professional, by: 'workspace' });
    }
    layout();
    push();
    return [...r.synced];
  };
  // Removed from the workspace by an admin: the accounts this PC had from it are forgotten, login and all, and the
  // person is signed out. Accounts that were only ever on this PC stay. Returns the names, for the screen that says so.
  removedFromWorkspace = async (ids) => {
    const names: string[] = [];
    for (const id of ids) {
      const a = account(id);
      if (!a) continue;
      names.push(a.name);
      await forgetHere(id);
      config.accounts = config.accounts.filter((x) => x.id !== id);
      log({ event: 'account-removed', account: id, channel: a.channel, by: 'removal' });
    }
    saveJson(FILE.config, config);
    layout();
    cloud.signOut();
    push();
    return names;
  };
  ipcMain.handle('workspace-create', (_e, name: string) => workspace.create(String(name ?? '')));
  ipcMain.handle('workspace-join', (_e, id: string) => workspace.join(String(id ?? '')));
  ipcMain.handle('workspace-invite', (_e, email: string, role: string, accounts: unknown, note: unknown) =>
    workspace.invite(String(email ?? ''), role === 'admin' ? 'admin' : 'member', Array.isArray(accounts) ? accounts.map(String) : null, String(note ?? '')));
  ipcMain.handle('workspace-member-accounts', (_e, uid: string, accounts: unknown) =>
    workspace.setAccounts(String(uid ?? ''), Array.isArray(accounts) ? accounts.map(String) : null));
  ipcMain.handle('workspace-withdraw', (_e, email: string) => workspace.withdraw(String(email ?? '')));
  ipcMain.handle('workspace-member-status', (_e, uid: string, status: string) => workspace.setStatus(String(uid ?? ''), status === 'active' ? 'active' : 'removed'));
  ipcMain.handle('workspace-member-role', (_e, uid: string, role: string) => workspace.setRole(String(uid ?? ''), role === 'admin' ? 'admin' : 'member'));
  ipcMain.on('workspace-removal-read', () => workspace.acknowledgeRemoval());
  // The product owner's console (6.5): suspending a workspace locks its PCs at their next check, wiping nothing.
  ipcMain.handle('workspace-status', (_e, id: string, status: string) => workspace.setWorkspaceStatus(String(id ?? ''), status === 'suspended' ? 'suspended' : 'active'));
  ipcMain.on('owner-refresh', () => void workspace.loadOwner());
  // Updates: the owner asks, the owner downloads, the owner says when.
  ipcMain.on('update-check', () => void updater.check(true));
  ipcMain.on('update-download', () => void updater.download());
  ipcMain.handle('update-install', () => updater.install());
  // The screen a v5 customer meets once, after everything came across (7.5).
  ipcMain.on('upgrade-read', () => { upgraded = false; saveJson(FILE.upgraded, { read: true }); push(); });
  ipcMain.on('workspace-sync', () => void workspace.check());

  readTimer = setInterval(() => { void tick('schedule'); void saveWeeklyIfDue(); void readReviews(); workspace.tick(); }, 5_000);
  void engine.ensure(config.settings.assistant);
  cloud.load();
  updater.start();
  if (cloud.state.phase === 'signed-in') { lastCloudPhase = 'signed-in'; void workspace.check(); }
  push();

  // Unattended check: start, give the pages time to bring their readers up, read, write one line, quit.
  // Used by UM_SELFTEST=1 npm start. The wait is the point: reading the instant the window opens only ever
  // measures how fast WhatsApp Web loads.
  if (process.env.UM_SELFTEST) {
    await new Promise((done) => setTimeout(done, Number(process.env.UM_SELFTEST_WAIT ?? 30_000)));
    // Every readable account, not only the ones the schedule says are due: the point is to prove each reader
    // works right now, and a background pass a moment earlier would otherwise skip them all.
    for (const a of readableAccounts(config)) await readAccount(a, 'selftest');
    log({ event: 'selftest', accounts: config.accounts.length, awake: views.size, snapshots: Object.keys(snapshots).length, modules: [...health.values()].map((m) => ({ id: m.id, ok: m.ok, failed: m.failed })) });
    // The same shutdown the close button uses, so the check proves closing works too.
    void quitNow('selftest');
  }
});

app.on('window-all-closed', () => void quitNow('window-closed'));

app.on('will-quit', () => log({ event: 'will-quit' }));
app.on('quit', (_e, code) => log({ event: 'quit', code }));
