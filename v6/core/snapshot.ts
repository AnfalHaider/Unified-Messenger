// Port of OversightChatSnapshotService.cs, minus the file handling: each account's latest read, and the one
// predicate every "waiting" number comes from. The headline, the list under it, the digest and the split all
// route through isAwaiting, which is what stops a count and its own list disagreeing.
import type { ChatEntry } from './chat-entry.ts';
import { isSuppressed, type Override, type Overrides } from './awaiting-overrides.ts';
import type { BusinessHours } from './business-hours.ts';
import { classify, type ReplyNeedVerdict } from './reply-need.ts';
import { observe, type ResponseTimes } from './response-times.ts';
import type { ReadCap } from './read-cap.ts';

const DAY = 86_400_000;
// A chat is carried as waiting on an unconfirmed read only while it is this recent, so one whose reply we
// never saw cannot stay on the list forever.
const STICKY_MAX_AGE_MS = 7 * DAY;

export interface AccountSnapshot {
  capturedAt: number;
  chats: ChatEntry[];
  /** Whether the read stopped at the owner's limit (core/read-cap.ts): the cap, null when it reached the end, and
   *  absent on a snapshot written before this existed or by a page that said nothing — unknown, never "not capped". */
  capped?: ReadCap | null;
}
/** accountId → its latest read. Times are epoch milliseconds. */
export type Snapshots = Record<string, AccountSnapshot>;

export interface Judge {
  now: number;
  overrides: Overrides;
  /** The owner's setting. Off restores the raw number. */
  filterClosed: boolean;
  /** The local model's cached answer for a preview the word rules could not place. Read, never awaited. */
  aiNeedsReply?: (preview: string) => boolean | null | undefined;
  /** The owner's rules for chats that are not customers: words in a name, and the team's own numbers. */
  notCustomers?: NotCustomerRules;
}

export interface NotCustomerRules { words: string[]; numbers: string[] }

/** The last ten digits: "+92 300 1234567", "0300 1234567" and "923001234567@c.us" are one number. */
const tail = (digits: string) => digits.slice(-10);
const chatDigits = (chat: ChatEntry) => (chat.contactPhone || (chat.conversationKey.endsWith('@c.us') ? chat.conversationKey : '')).replace(/\D/g, '');
const escape = (word: string) => word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/**
 * Why this chat is not a customer, or null when it is. The owner's own mark first, then the rules. Every count asks
 * this one question — the line, the figures, reports, alerts and Set aside — so a staff chat cannot be left out of
 * one and counted in another.
 */
export function notCustomerWhy(account: string, chat: ChatEntry, judge: Judge): string | null {
  if (judge.overrides[account.trim()]?.[chat.conversationKey]?.kind === 'excluded') return 'Marked as not a customer';
  const rules = judge.notCustomers;
  if (!rules) return null;
  const name = chat.customerName ?? '';
  for (const word of rules.words) {
    if (word && new RegExp(`(^|[^\\p{L}\\p{N}])${escape(word)}($|[^\\p{L}\\p{N}])`, 'iu').test(name)) return `Name contains “${word}”`;
  }
  const digits = chatDigits(chat);
  if (digits.length >= 7 && rules.numbers.some((n) => n.length >= 7 && tail(n) === tail(digits))) return 'One of the team’s numbers';
  return null;
}

/** Stores a fresh read and feeds response times the post-sticky state, so they measure real transitions. */
export function recordRead(snapshots: Snapshots, times: ResponseTimes, account: string, incoming: ChatEntry[], capturedAt: number, now = capturedAt, capped?: ReadCap | null, hours: BusinessHours | null = null) {
  const id = account.trim();
  if (!id) return;
  const chats = keepAwaitingUntilReplied(snapshots[id]?.chats, incoming, now, snapshots[id]?.capturedAt);
  // The cap belongs to this read alone: it is stored as the page reported it, and left absent when the page said
  // nothing, so a cap never outlives the read that saw it and nothing is guessed from a count.
  snapshots[id] = capped === undefined ? { capturedAt, chats } : { capturedAt, chats, capped };
  for (const c of chats) {
    const closer = c.awaiting && !classify({ preview: c.preview, hasLastMessage: c.hasLastMessage, type: c.lastMessageType, waitingForMs: 0, fromMe: false, callOutcome: c.lastCallOutcome }).needsReply;
    observe(times, id, c.conversationKey, c.awaiting, c.lastMessageFromMe, c.lastActivity, now, { hours, closer });
  }
}

/** Opening a chat clears its unread marker but is not a reply. Only a read showing our message last clears
 *  waiting; an unconfirmed "not waiting" inherits the earlier state while the chat is recent. */
export function keepAwaitingUntilReplied(prior: ChatEntry[] | undefined, incoming: ChatEntry[], now: number, priorReadAt?: number): ChatEntry[] {
  const was = new Map(prior?.map((c) => [c.conversationKey, c] as const));
  return incoming.map((c) => {
    const before = was.get(c.conversationKey);
    if (c.awaiting || c.lastMessageFromMe || !before?.awaiting || now - c.lastActivity > STICKY_MAX_AGE_MS) return c;
    // Carried, not seen. It keeps the time of the evidence that made it waiting: the first carry takes the earlier read's
    // time (the last time the page said "waiting"), and every later carry keeps that same time, so a verdict never looks
    // younger for having been carried again (RD1, SN4, R13).
    return { ...c, awaiting: true, carriedFrom: before.carriedFrom ?? priorReadAt ?? now };
  });
}

/**
 * How long a carried "waiting" is still counted. An Instagram page cannot say who wrote last, so a thread that was waiting and
 * has been opened on the phone is carried as waiting (opening is not replying). A day on, the app no longer knows: it is listed
 * apart as "Answered on the phone? Not known", counted nowhere and coloured never (Design, board 6). Builder's number: the
 * drawing gives the rule, not the figure; a thread opened within a day is still more likely unanswered than not.
 */
export const CARRIED_VERDICT_MAX_MS = DAY;

/** A waiting verdict carried for longer than the limit: the app cannot tell whether the phone answered it. */
export const isOpenedOnPhone = (chat: ChatEntry, now: number) =>
  chat.awaiting && chat.carriedFrom !== undefined && now - chat.carriedFrom > CARRIED_VERDICT_MAX_MS;

/** The threads of this account that are "Answered on the phone? Not known": customers, not set aside by the owner, newest evidence first. */
export function openedOnPhone(snapshots: Snapshots, account: string, judge: Judge): ChatEntry[] {
  const id = account.trim();
  return (snapshots[id]?.chats ?? [])
    .filter((c) => isOpenedOnPhone(c, judge.now) && !notCustomerWhy(id, c, judge) && !isSuppressed(judge.overrides, id, c.conversationKey, c.lastActivity, judge.now))
    .sort((a, b) => (b.carriedFrom ?? 0) - (a.carriedFrom ?? 0));
}

/** A read taken seconds after a reload reports "no last message" for nearly every chat, which read literally
 *  says every message was deleted: 354 real conversations once rendered as 5. When at most half the chats have
 *  a message the claim is withdrawn for all of them. Apply to a snapshot loaded from disk. */
export function distrustColdScan(chats: ChatEntry[]): ChatEntry[] {
  const withMessage = chats.filter((c) => c.hasLastMessage === true).length;
  return chats.length > 0 && withMessage * 2 <= chats.length ? chats.map((c) => ({ ...c, hasLastMessage: null })) : chats;
}

/** Word rules first; the model's cached answer only for what the rules called substantive, and only toward closed. */
export function verdictFor(chat: ChatEntry, judge: Judge): ReplyNeedVerdict {
  const verdict = classify({
    preview: chat.preview, hasLastMessage: chat.hasLastMessage, type: chat.lastMessageType,
    waitingForMs: judge.now - chat.lastActivity, fromMe: chat.lastMessageFromMe, callOutcome: chat.lastCallOutcome,
  });
  return verdict.reason === 'substantive' && judge.aiNeedsReply?.(chat.preview) === false ? { needsReply: false, reason: 'aiJudgedClosed' } : verdict;
}

export const isAutomaticallyClosed = (chat: ChatEntry, judge: Judge) => judge.filterClosed && !verdictFor(chat, judge).needsReply;

/** Waiting, a customer, not closed by the classifier, and not marked handled or snoozed by the owner. */
export const isAwaiting = (account: string, chat: ChatEntry, judge: Judge) =>
  chat.awaiting && !isOpenedOnPhone(chat, judge.now) && !notCustomerWhy(account, chat, judge) && !isAutomaticallyClosed(chat, judge)
  && !isSuppressed(judge.overrides, account, chat.conversationKey, chat.lastActivity, judge.now);

/** A waiting chat is current state: always active and never caught up, whatever the window, because a customer
 *  waiting since yesterday still needs a reply today. The window scopes only the caught-up chats. Null without a read. */
export function windowed(snapshots: Snapshots, account: string, judge: Judge, from: number | null = null, to: number | null = null) {
  const id = account.trim(), snap = snapshots[id];
  if (!snap) return null;
  let active = 0, caughtUp = 0;
  for (const c of snap.chats) {
    if (notCustomerWhy(id, c, judge)) continue;
    if (isOpenedOnPhone(c, judge.now)) continue; // not known whether it was answered: neither waiting nor caught up
    if (isAwaiting(id, c, judge)) active++;
    else if ((from === null || c.lastActivity >= from) && (to === null || c.lastActivity <= to)) { active++; caughtUp++; }
  }
  return { active, caughtUp };
}

/** Every chat waiting on this account: most unread first, then most recent. */
export function awaitingChats(snapshots: Snapshots, account: string, judge: Judge): ChatEntry[] {
  const id = account.trim();
  return (snapshots[id]?.chats ?? []).filter((c) => isAwaiting(id, c, judge)).sort((a, b) => b.unread - a.unread || b.lastActivity - a.lastActivity);
}

export interface AwaitingSplit { needsReply: number; backlog: number; closedAutomatically: number; unreadable: number }

/** "466 waiting" was true and useless; the same data split read 79 to reply to, 283 backlog, 104 closed. Every
 *  waiting chat lands in exactly one bucket. Unreadable counts only the live queue, where it is actionable. */
export function awaitingSplit(snapshots: Snapshots, accounts: string[], judge: Judge, backlogAfterDays: number): AwaitingSplit {
  const cutoff = judge.now - Math.max(1, backlogAfterDays) * DAY;
  const split: AwaitingSplit = { needsReply: 0, backlog: 0, closedAutomatically: 0, unreadable: 0 };
  for (const [id, c] of chatsOf(snapshots, accounts)) {
    // Mark-handled is the owner's decision, not the classifier's, so it leaves every bucket.
    if (!c.awaiting || isOpenedOnPhone(c, judge.now) || notCustomerWhy(id, c, judge) || isSuppressed(judge.overrides, id, c.conversationKey, c.lastActivity, judge.now)) continue;
    if (isAutomaticallyClosed(c, judge)) split.closedAutomatically++;
    else if (c.lastActivity < cutoff) split.backlog++;
    else {
      split.needsReply++;
      if (verdictFor(c, judge).reason === 'noPreviewAvailable') split.unreadable++;
    }
  }
  return split;
}

/** The chats the classifier excluded, with why, newest first, so the owner can check its work. */
export function automaticallyClosed(snapshots: Snapshots, accounts: string[], judge: Judge) {
  const closed: { account: string; chat: ChatEntry; verdict: ReplyNeedVerdict }[] = [];
  for (const [account, chat] of chatsOf(snapshots, accounts)) {
    if (!chat.awaiting || isOpenedOnPhone(chat, judge.now) || notCustomerWhy(account, chat, judge) || isSuppressed(judge.overrides, account, chat.conversationKey, chat.lastActivity, judge.now)) continue;
    const verdict = verdictFor(chat, judge);
    if (!verdict.needsReply) closed.push({ account, chat, verdict });
  }
  return closed.sort((a, b) => b.chat.lastActivity - a.chat.lastActivity);
}

export type SetAside = { account: string; chat: ChatEntry; at: number } & (
  | { kind: 'handled' | 'snoozed'; override: Override }
  | { kind: 'closed'; verdict: ReplyNeedVerdict }
  /** `marked` is the owner's own mark, which Put back undoes; otherwise a rule in Settings left it out. */
  | { kind: 'not-customer'; why: string; marked: boolean });

/** Every waiting chat that is off the line without a reply: the owner's marks and the rule's closures, each once,
 *  newest move first. A mark is dated when it was made; a closure by the message that closed it. */
export function setAside(snapshots: Snapshots, accounts: string[], judge: Judge): SetAside[] {
  const list: SetAside[] = automaticallyClosed(snapshots, accounts, judge)
    .map(({ account, chat, verdict }) => ({ account, chat, verdict, kind: 'closed' as const, at: chat.lastActivity }));
  for (const [account, chat] of chatsOf(snapshots, accounts)) {
    if (!chat.awaiting || isOpenedOnPhone(chat, judge.now)) continue;
    const why = notCustomerWhy(account, chat, judge);
    if (why) {
      const mark = judge.overrides[account]?.[chat.conversationKey];
      const marked = mark?.kind === 'excluded';
      list.push({ account, chat, kind: 'not-customer', why, marked, at: (marked ? mark?.at : undefined) ?? chat.lastActivity });
      continue;
    }
    if (!isSuppressed(judge.overrides, account, chat.conversationKey, chat.lastActivity, judge.now)) continue;
    const override = judge.overrides[account][chat.conversationKey];
    if (override.kind === 'excluded') continue; // listed above, with its reason
    list.push({ account, chat, override, kind: override.kind, at: override.at ?? chat.lastActivity });
  }
  return list.sort((a, b) => b.at - a.at);
}

export interface Digest { newAwaiting: number; totalAwaiting: number; accountsWithAwaiting: number; oldestActivity: number | null; hasData: boolean }

/** "Since you were last here". hasData stays false until at least one account has a read. */
export function digest(snapshots: Snapshots, accounts: string[], judge: Judge, since: number | null): Digest {
  const d: Digest = { newAwaiting: 0, totalAwaiting: 0, accountsWithAwaiting: 0, oldestActivity: null, hasData: false };
  for (const account of accounts) {
    const id = account.trim(), snap = snapshots[id];
    if (!snap) continue;
    d.hasData = true;
    const waiting = snap.chats.filter((c) => isAwaiting(id, c, judge));
    if (waiting.length) d.accountsWithAwaiting++;
    for (const c of waiting) {
      d.totalAwaiting++;
      if (since === null || c.lastActivity > since) d.newAwaiting++;
      if (d.oldestActivity === null || c.lastActivity < d.oldestActivity) d.oldestActivity = c.lastActivity;
    }
  }
  return d;
}

/** The newest capture across accounts: the "as of" stamp. */
export const lastCaptured = (snapshots: Snapshots) =>
  Object.values(snapshots).reduce<number | null>((max, s) => (max === null || s.capturedAt > max ? s.capturedAt : max), null);

const chatsOf = (snapshots: Snapshots, accounts: string[]) =>
  accounts.flatMap((a) => (snapshots[a.trim()]?.chats ?? []).map((c) => [a.trim(), c] as const));
