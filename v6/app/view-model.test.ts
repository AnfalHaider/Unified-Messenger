// The read cap on screen (roadmap 5.10): the view model says, in one set of words from core/read-cap.ts, which
// accounts' last read stopped at the limit, and every screen draws what it is given. Invented data throughout.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseConfig, type Config } from '../core/config.ts';
import { emptyResponseTimes } from '../core/response-times.ts';
import type { Snapshots } from '../core/snapshot.ts';
import { buildUiState, type Context } from './view-model.ts';

const NOW = new Date(2026, 10, 29, 14, 0).getTime();
const config: Config = parseConfig({
  accounts: [
    { id: 'f11', name: 'F-11 WhatsApp', channel: 'whatsapp', location: 'F-11', professional: true },
    { id: 'dha', name: 'DHA-2 WhatsApp', channel: 'whatsapp', location: 'DHA-2', professional: true },
  ],
  locations: [{ name: 'F-11' }, { name: 'DHA-2' }],
  settings: { readLimits: { whatsappChats: 1000 } },
}).config;

const chat = (key: string) => ({
  conversationKey: key, customerName: 'Customer', unread: 0, lastActivity: NOW - 60_000, preview: 'hello', awaiting: true,
  lastMessageFromMe: false, contactPhone: '', hasLastMessage: true as boolean | null, lastMessageType: 'chat', lastCallOutcome: '',
});
const snapshots = (): Snapshots => ({
  f11: { capturedAt: NOW - 20_000, chats: [chat('a@c.us')], capped: { limit: 1000, held: 1412 } },
  dha: { capturedAt: NOW - 40_000, chats: [chat('b@c.us')], capped: null },
});
const ctx = (o: Partial<Context> = {}): Context => ({
  now: NOW, route: 'line', visible: null, signedOut: new Set(), asleep: new Set(),
  modules: [{ id: 'whatsapp', name: 'WhatsApp', ok: 3, failed: 0, lastOkAt: NOW, lastError: null }], ...o,
});
const build = (s = snapshots(), c = ctx()) => buildUiState(config, s, emptyResponseTimes(), {}, c);

test('a capped account is named once, with every surface’s words, and an uncapped one is not', () => {
  const state = build();
  assert.deepEqual(state.readCaps.map((r) => r.accountId), ['f11']);
  const [row] = state.readCaps;
  assert.equal(row.accountName, 'F-11 WhatsApp');
  assert.equal(row.headline, ' is read up to 1,000 chats, so its 412 oldest conversations are not on this line.');
  assert.equal(row.settings, ' reached this limit on its last read: its inbox holds 1,412 chats, so one step up would take all of them in.');
  assert.equal(row.needsTitle, 'F-11 WhatsApp: read stopped at 1,000');
  assert.equal(row.needsDetail, 'Its inbox holds 1,412. The 412 oldest conversations are not counted anywhere until the limit is raised.');
  assert.equal(state.accounts.find((a) => a.id === 'f11')!.capNote, 'Read stopped at 1,000 chats. The 412 oldest conversations are not counted.');
  assert.equal(state.accounts.find((a) => a.id === 'dha')!.capNote, null);
});

test('the headline follows the title bar’s location filter; Needs you and Settings do not', () => {
  assert.equal(build(snapshots(), ctx({ scope: 'F-11' })).readCaps[0].inScope, true);
  const elsewhere = build(snapshots(), ctx({ scope: 'DHA-2' }));
  assert.equal(elsewhere.readCaps.length, 1, 'the row is still there for Needs you and Settings');
  assert.equal(elsewhere.readCaps[0].inScope, false);
});

test('the account’s figures say “of 1,412” and the panel gains the read-limit line, in ink', () => {
  const state = build(snapshots(), ctx({ route: 'account-detail', visible: 'f11' }));
  const chats = state.detail!.figures.find((f) => f.label === 'Chats read')!;
  assert.equal(chats.value, '1,000');
  // One wording at every width (Design): the unit is short so it never wraps; the note carries the rest.
  assert.equal(chats.unit, 'of 1,412');
  assert.equal(chats.note, 'in the last read · stopped at the limit set in Settings');
  assert.equal(chats.tone, 'neutral');
  const titles = state.detail!.health.map((h) => h.title);
  assert.deepEqual(titles, ['Signed in on this PC', 'Reader working', 'Read stopped at its limit', 'Awake']);
  const line = state.detail!.health[2];
  assert.equal(line.tone, 'neutral');
  assert.equal(line.icon, 'more');
  assert.match(line.detail, /The inbox holds 1,412 chats; the read took the newest 1,000\. The 412 oldest are not counted: not waiting, not backlog, not in reports\./);
  assert.match(line.detail, /Raise Chats each WhatsApp read takes in under Settings › Look and reading\.$/, 'the section’s own name (Design, QA-R1-4)');
  assert.match(state.detail!.health[1].detail, /^1,000 chats in the last read, the most one read takes · /, 'the limit is the figure, not the seeded snapshot’s length');
  assert.equal(state.detail!.health[1].tone, 'ok', 'a capped read is a good read');
});

test('the fallback reader’s cap says at least, never a total', () => {
  const s = snapshots();
  s.f11.capped = { limit: 1000, held: null };
  const state = build(s, ctx({ route: 'account-detail', visible: 'f11' }));
  const chats = state.detail!.figures.find((f) => f.label === 'Chats read')!;
  assert.equal(`${chats.value} ${chats.unit}`, '1,000 at least', 'Design’s unit for the fallback tile');
  assert.equal(chats.note, 'in the last read; the saved list holds more');
  assert.doesNotMatch(JSON.stringify(state.readCaps), /of \d/);
  assert.match(state.readCaps[0].settings, /how many more its inbox holds is not known/);
});

test('an old snapshot with no cap field, a read that reached the end, and a signed-out account show no mark', () => {
  const old: Snapshots = { f11: { capturedAt: NOW - 20_000, chats: [chat('a@c.us')] }, dha: { capturedAt: NOW, chats: [], capped: null } };
  assert.deepEqual(build(old).readCaps, []);
  assert.equal(build(old, ctx({ route: 'account-detail', visible: 'f11' })).detail!.figures.find((f) => f.label === 'Chats read')!.unit, 'in the last read');
  assert.deepEqual(build(snapshots(), ctx({ signedOut: new Set(['f11']) })).readCaps, [], 'a signed-out account is named under Sign in again, not here');
});
