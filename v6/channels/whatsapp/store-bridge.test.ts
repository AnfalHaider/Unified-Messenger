// The WhatsApp store bridge, run for real: the page script is evaluated in a node:vm context against a small invented
// store (window.require, the module map and two collections), so its own direction and cap logic is exercised and not
// read as text. Written for Phase 1 (RD6) and the read cap (5.10); the lesson test-injected-script-tests-do-not-execute
// is why: a source scan would have passed on a bridge that never ran.
//
// Invented chats only. This proves what the script does with a store shaped like this one; it cannot prove that
// WhatsApp's real store behaves the same (the live read's `unknownDirection` count is what says how often it does not).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const BRIDGE = readFileSync(new URL('./whatsapp-store-bridge.js', import.meta.url), 'utf8');
const NOW = Math.floor(Date.UTC(2026, 11, 9, 12, 0) / 1000);

type Msg = { t: number; id: { fromMe: boolean }; body: string; type: string } | null;
interface Chat { key: string; name: string; unread: number; minutesAgo: number; last: Msg | 'none' }

const message = (fromMe: boolean, minutesAgo: number, body = 'Hello'): Msg => ({ t: NOW - minutesAgo * 60, id: { fromMe }, body, type: 'chat' });
const chat = (key: string, o: Partial<Chat> = {}): Chat => ({ key, name: `Customer ${key}`, unread: 0, minutesAgo: 40, last: message(false, 40), ...o });

/** Evaluates the real bridge against a store holding `chats`, and returns what one scan with `limit` answered. */
function scan(chats: Chat[], limit = 1000) {
  const sandbox: Record<string, unknown> = {};
  sandbox.window = sandbox;
  sandbox.self = sandbox;
  sandbox.__umTruncate = (v: unknown, max: number) => String(v ?? '').slice(0, max);
  sandbox.localStorage = { getItem: () => null };
  const models = chats.map((c) => ({
    id: { _serialized: `${c.key}@c.us` }, t: NOW - c.minutesAgo * 60, unreadCount: c.unread, formattedTitle: c.name,
    msgs: { last: () => (c.last === 'none' ? null : c.last) },
  }));
  const contacts = chats.map((c) => ({ id: { _serialized: `${c.key}@c.us` }, pushname: c.name }));
  sandbox.require = (name: string) => {
    if (name === '__debug') return { modulesMap: { WAWebChatCollection: {}, WAWebContactCollection: {} } };
    if (name === 'WAWebChatCollection') return { ChatCollection: { getModelsArray: () => models } };
    if (name === 'WAWebContactCollection') return { ContactCollection: { getModelsArray: () => contacts } };
    return null;
  };
  vm.createContext(sandbox);
  vm.runInContext(BRIDGE, sandbox);
  (sandbox.__umStartStoreScan as (n: number) => void)(limit);
  return JSON.parse((sandbox.__umGetStoreScanResult as () => string)()) as {
    ok: boolean;
    conversations: { conversationKey: string; lastMessageFromMe: boolean | null; awaiting: boolean; unreadCount: number; hasLastMessage: boolean | null }[];
    diag: Record<string, unknown>;
  };
}

const row = (result: ReturnType<typeof scan>, key: string) => result.conversations.find((c) => c.conversationKey === `${key}@c.us`)!;

test('the bridge runs against the stub store: it finds the chats by name and answers', () => {
  const result = scan([chat('923001112233')]);
  assert.equal(result.ok, true);
  assert.equal(result.diag.strategy, 'known-name');
  assert.equal(result.conversations.length, 1);
});

test('direction is read from the last message: the customer wrote last (false), we did (true)', () => {
  const result = scan([
    chat('923001000001', { last: message(false, 40) }),
    chat('923001000002', { last: message(true, 40) }),
  ]);
  assert.equal(row(result, '923001000001').lastMessageFromMe, false);
  assert.equal(row(result, '923001000001').awaiting, true);
  assert.equal(row(result, '923001000002').lastMessageFromMe, true);
  assert.equal(row(result, '923001000002').awaiting, false);
});

// RD6: today the bridge said `unread === 0` here, which made every chat read on the phone "answered" in a cold store.
test('a chat whose store has no last message yet is UNKNOWN, never "we replied" (RD6)', () => {
  const result = scan([chat('923001000003', { unread: 0, last: 'none' })]);
  const unknown = row(result, '923001000003');
  assert.equal(unknown.lastMessageFromMe, null, 'unknown stays null');
  assert.equal(unknown.awaiting, false, 'no unread and no message: not waiting, but not "answered" either');
  assert.equal(result.diag.unknownDirection, 1);
});

test('an unread count with no last message is still waiting: the customer wrote something not yet read', () => {
  const unknown = row(scan([chat('923001000004', { unread: 3, last: 'none' })]), '923001000004');
  assert.equal(unknown.lastMessageFromMe, null);
  assert.equal(unknown.awaiting, true);
});

test('unknownDirection counts the unknown chats this read returns, and is 0 when none is (measured, none unknown)', () => {
  const mixed = scan([
    chat('923001000005', { last: 'none' }), chat('923001000006', { last: 'none', minutesAgo: 30 }), chat('923001000007', { last: message(true, 50) }),
  ]);
  assert.equal(mixed.diag.unknownDirection, 2);
  const warm = scan([chat('923001000008'), chat('923001000009', { last: message(true, 20) })]);
  assert.equal(warm.diag.unknownDirection, 0, '0 is a measurement, not an absence');
});

test('the count describes what the read returns: chats cut by the limit are not counted', () => {
  // Newest first: the two newest are known, the oldest is unknown and falls past a limit of 2.
  const chats = [
    chat('923001000010', { minutesAgo: 5 }), chat('923001000011', { minutesAgo: 10 }), chat('923001000012', { minutesAgo: 300, last: 'none' }),
  ];
  const cut = scan(chats, 2);
  assert.equal(cut.conversations.length, 2);
  assert.equal(cut.diag.unknownDirection, 0);
  assert.equal(scan(chats, 5).diag.unknownDirection, 1);
});

// The read cap (5.10): held and limit are recorded before the cut, so a read that stopped at the limit can say so.
test('held and limit are recorded before the cut', () => {
  const chats = Array.from({ length: 5 }, (_, i) => chat(`92300200000${i}`, { minutesAgo: 10 + i }));
  const result = scan(chats, 3);
  assert.equal(result.conversations.length, 3);
  assert.equal(result.diag.limit, 3);
  assert.equal(result.diag.held, 5, 'what the inbox held, not what the read took');
  assert.equal(scan(chats, 5).diag.held, 5);
});
