// The one thing that matters here: a report can be sent to a stranger without anyone reading it first.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { supportReport, unsafeIn, type SupportInput } from './support-report.ts';
import { defaultSettings } from './config.ts';

const NOW = new Date(2026, 8, 22, 14, 0).getTime();

const input = (o: Partial<SupportInput> = {}): SupportInput => ({
  version: '6.0.1', electron: '44.3.0', node: '24.20.0', platform: 'win32 10.0.26200',
  now: NOW, settings: defaultSettings(),
  accounts: [{
    id: 'acct-1', name: 'DHA-2 WhatsApp', channel: 'whatsapp', location: 'DHA-2',
    awake: true, signedOut: false, lastReadAt: NOW - 90_000, chats: 500, waiting: 51,
    recent: ['read', 'read', 'failed'],
  }],
  modules: [{ id: 'whatsapp', name: 'WhatsApp', ok: 148, failed: 2, lastError: 'the page did not answer in time' }],
  log: ['{"t":"2026-09-22T09:00:00.000Z","event":"read","account":"acct-1","chats":500,"awaiting":51}'],
  ...o,
});

test('the report says what support needs: the build, each account, each reader, and the log', () => {
  const text = supportReport(input());
  assert.match(text, /Unified Messenger — report for support/);
  assert.match(text, /App 6\.0\.1 · Electron 44\.3\.0/);
  assert.match(text, /DHA-2 WhatsApp — whatsapp at DHA-2 — awake/);
  assert.match(text, /last read 2 min ago · 500 chats, 51 waiting/);
  assert.match(text, /recent: read read failed/);
  assert.match(text, /WhatsApp — 148 good, 2 failed · last error: the page did not answer in time/);
  assert.match(text, /500 chats per WhatsApp read/, 'the read limit explains a slow pass');
});

test('a read that stopped at the limit says so, and the fallback says at least, never a total', () => {
  const capped = supportReport(input({ accounts: [{ ...input().accounts[0], chats: 1000, waiting: 145, capped: { limit: 1000, held: 1412 } }] }));
  // Bare numbers here and in app.log; only the screen carries thousands separators (acceptance A11, C3).
  assert.match(capped, /1000 of 1412 chats, 145 waiting · stopped at the limit/);
  assert.doesNotMatch(capped, /1,000|1,412/);
  const fallback = supportReport(input({ accounts: [{ ...input().accounts[0], chats: 1000, waiting: 145, capped: { limit: 1000, held: null } }] }));
  assert.match(fallback, /at least 1000 chats, 145 waiting · stopped at the limit/);
  assert.doesNotMatch(fallback, /of \d/);
  const full = supportReport(input({ accounts: [{ ...input().accounts[0], capped: null }] }));
  assert.match(full, /500 chats, 51 waiting/);
  assert.doesNotMatch(full, /limit\b.*waiting|stopped at the limit/);
});

test('an account that has not read yet says so, rather than reading as a quiet one', () => {
  const text = supportReport(input({ accounts: [{ ...input().accounts[0], lastReadAt: null, chats: null, waiting: null, signedOut: true }] }));
  assert.match(text, /SIGNED OUT/);
  assert.match(text, /last read not yet this run/);
  assert.doesNotMatch(text, /\d+ chats, \d+ waiting/, 'nothing read is not nothing waiting');
});

test('nothing a customer wrote, is called, or signed in with can reach the report', () => {
  // Everything below is in the app somewhere; none of it is the report's business.
  const forbidden = ['Ayesha Khan', '+92 300 1234567', 'ok thanks see you tomorrow', 'desk@example.com', 'ya29.a0Ae'];
  const text = supportReport(input({
    accounts: [{ ...input().accounts[0], name: 'DHA-2 WhatsApp' }],
    log: ['{"t":"2026-09-22T09:00:00.000Z","event":"read","account":"acct-1","chats":500,"awaiting":51}'],
  }));
  assert.deepEqual(unsafeIn(text, forbidden), []);
  // And the guard itself works, or the assertion above proves nothing.
  assert.deepEqual(unsafeIn(`${text}\nAyesha Khan`, forbidden), ['Ayesha Khan']);
});

test('the report ends by saying what it does and does not carry', () => {
  const text = supportReport(input());
  assert.match(text, /no customer\s+names or numbers, no message or review text, and no logins/);
});

// ---- Phase 1 (C2, B17, B28): what this PC covers, and an old read never says "just now"

test('C2: an account not yet read on this run says when it was last read and that it has not been read since the start', () => {
  const tue = new Date(2026, 8, 15, 18, 10).getTime();
  const text = supportReport(input({ accounts: [{ ...input().accounts[0], lastReadAt: null, previousReadAt: tue, chats: null, waiting: null }] }));
  assert.match(text, /last read Tue 18:10 \(not yet read this run\)/);
  assert.doesNotMatch(text, /last read just now|last read not yet this run/);
});

test('B28: first figures and a saved-list read say so, and an unknown direction is a count', () => {
  const first = supportReport(input({ accounts: [{ ...input().accounts[0], loading: 'first figures' }] }));
  assert.match(first, /500 chats, 51 waiting · first figures/);
  const saved = supportReport(input({ accounts: [{ ...input().accounts[0], loading: 'from the saved list', unknownDirection: 12 }] }));
  assert.match(saved, /from the saved list · 12 chats direction unknown/);
  assert.doesNotMatch(supportReport(input()), /first figures|saved list|direction unknown/, 'a complete read carries none of it');
});

test('B17: the coverage section is this PC\'s own and carries only counts and the owner\'s labels', () => {
  const lines = ['Days: recorded 3 (Sat, Sun, Tue) · partly 1 (Mon 35 min) · not recorded 3 (Wed, Thu, Fri)', 'Accounts: 5 have a reader, of 9 · 2 read since this start · 4 have no reader yet'];
  const text = supportReport(input({ coverage: lines }));
  assert.match(text, /Saved .* · this PC’s observations only/);
  assert.match(text, /Coverage \(this PC only, last 7 days\)\n {2}Days: recorded 3/);
  assert.ok(text.indexOf('Coverage') < text.indexOf('Accounts (1)'));
  assert.doesNotMatch(supportReport(input()), /Coverage|observations only/, 'with no coverage given, nothing is claimed');
});
