// The report the owner saves from the reader screen and sends to support.
//
// The whole point is that it can be sent **as it is**, without anyone reading it first. So the same rule as
// `app.log` holds, and harder: counts, timings, outcomes and the owner's own labels for their accounts and
// locations. Never a customer's name or number, never message or review text, never a login, never an address
// a person could be found by. `report()` is given only what it is allowed to say, and `SAFE` pins it.
import type { Settings } from './config.ts';
import type { ReadCap } from './read-cap.ts';

export interface SupportInput {
  version: string;
  electron: string;
  node: string;
  platform: string;
  /** Now, so the reader knows how old the figures are. */
  now: number;
  settings: Settings;
  accounts: SupportAccount[];
  /** Per channel, as the reader screen shows it. */
  modules: { id: string; name: string; ok: number; failed: number; lastError: string | null }[];
  /** The tail of app.log, newest last. Already counts-only by its own rule; passed through untouched. */
  log: string[];
  /** What this PC covers, in the same words and figures the Reports sentence uses (app/view-model.ts supportCoverage). Counts only. */
  coverage?: string[];
}

export interface SupportAccount {
  /** The id the log uses, so a line in the log can be matched to an account here. */
  id: string;
  /** The owner's own label: "DHA-2 WhatsApp". Not a customer, not a login. */
  name: string;
  channel: string;
  location: string;
  awake: boolean;
  signedOut: boolean;
  /** When the last read finished, and what it saw. Null before the first read of this run. */
  lastReadAt: number | null;
  chats: number | null;
  waiting: number | null;
  /** Whether the last read stopped at the owner's limit (core/read-cap.ts). Counts only, like the rest. */
  capped?: ReadCap | null;
  /** The outcomes on record, newest last: 'read read failed failed'. Outcomes only, no figures. */
  recent: string[];
  /** The capture on disk when this run started: what "last read" means until a read lands on this run. */
  previousReadAt?: number | null;
  /** 'first figures' while a WhatsApp store is still filling, 'from the saved list' for a fallback read. */
  loading?: 'first figures' | 'from the saved list' | null;
  /** Chats the last read handed over that did not say who wrote last. Counts only. */
  unknownDirection?: number | null;
}

/** "Tue 18:10": this PC's clock, 24 hours, as the log reads. */
const clock = (at: number) => `${new Date(at).toLocaleDateString('en-GB', { weekday: 'short' })} ${new Date(at).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}`;

const when = (at: number | null, now: number, before?: number | null) => {
  if (at === null) return before ? `${clock(before)} (not yet read this run)` : 'not yet this run';
  const minutes = Math.round((now - at) / 60_000);
  return minutes < 1 ? 'just now' : minutes < 60 ? `${minutes} min ago` : `${Math.round(minutes / 60)} h ago`;
};

/**
 * The report as plain text. Written to be read by a person: what the app is, what each account is doing, what
 * each reader has managed, and the tail of the log underneath.
 */
export function supportReport(input: SupportInput): string {
  const { version, electron, node, platform, now, settings, accounts, modules, log } = input;
  const out: string[] = [];
  const line = (s = '') => out.push(s);

  line('Unified Messenger — report for support');
  line(`Saved ${new Date(now).toISOString()}${input.coverage?.length ? ' · this PC’s observations only' : ''}`);
  line();
  line(`App ${version} · Electron ${electron} · Node ${node} · ${platform}`);
  line(`Reading every ${settings.readEverySeconds}s · reply target ${settings.slaMinutes} min · ${settings.readLimits.whatsappChats} chats per WhatsApp read`);
  line(`Closing ${settings.closeToBackground ? 'keeps reading' : 'quits'} · sleeping idle accounts ${settings.sleepUnusedAccounts ? 'on' : 'off'} · assistant ${settings.assistant.enabled ? `on (${settings.assistant.model})` : 'off'}`);
  line();

  if (input.coverage?.length) {
    line('Coverage (this PC only, last 7 days)');
    for (const c of input.coverage) line(`  ${c}`);
    line();
  }

  line(`Accounts (${accounts.length})`);
  if (!accounts.length) line('  none');
  for (const a of accounts) {
    const state = a.signedOut ? 'SIGNED OUT' : a.awake ? 'awake' : 'asleep';
    line(`  ${a.name} — ${a.channel} at ${a.location} — ${state}`);
    // Bare numbers, like app.log: the report is machine-readable text, and the screen alone carries separators.
    const figure = a.capped ? (a.capped.held === null ? `at least ${a.capped.limit}` : `${a.capped.limit} of ${a.capped.held}`) : null;
    const seen = a.chats === null ? '' : figure ? ` · ${figure} chats, ${a.waiting} waiting · stopped at the limit` : ` · ${a.chats} chats, ${a.waiting} waiting`;
    const state2 = [a.loading, typeof a.unknownDirection === 'number' && a.unknownDirection > 0 ? `${a.unknownDirection} chats direction unknown` : null].filter(Boolean).join(' · ');
    line(`    id ${a.id} · last read ${when(a.lastReadAt, now, a.previousReadAt)}${seen}${state2 ? ` · ${state2}` : ''}`);
    if (a.recent.length) line(`    recent: ${a.recent.join(' ')}`);
  }
  line();

  line('Readers');
  if (!modules.length) line('  none');
  for (const m of modules) {
    line(`  ${m.name} — ${m.ok} good, ${m.failed} failed${m.lastError ? ` · last error: ${m.lastError}` : ''}`);
  }
  line();

  line(`Log, last ${log.length} lines`);
  for (const l of log) line(`  ${l}`);
  line();
  line('This report carries counts, timings and the names you gave your own accounts. It carries no customer');
  line('names or numbers, no message or review text, and no logins.');
  return out.join('\n');
}

/**
 * Anything here in a report means something leaked. Used by the test, and by main before it writes the file:
 * a report that trips this is not saved, because a report nobody can send is better than one that says too much.
 */
export function unsafeIn(report: string, forbidden: string[]): string[] {
  const hay = report.toLowerCase();
  return forbidden.filter((word) => word.trim().length > 2 && hay.includes(word.toLowerCase()));
}
