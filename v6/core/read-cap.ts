// The WhatsApp read cap (roadmap 5.10): one read takes in at most `settings.readLimits.whatsappChats` chats, newest
// first, so an inbox that holds more is read only as far as the limit and its oldest conversations are not waiting,
// not backlog and not in any report. This is the one place that decides whether a read was capped and what every
// surface says about it, so the line, Needs you, the Accounts grid, the account's figures, the reading record, the
// Settings row, app.log and the support report cannot drift apart. Words are Design's (docs/design/v6-read-cap).
//
// Nothing unobserved is shown as a number: the saved-list fallback can only say "more than the limit", so its
// figure is "at least"; a snapshot written before this build has no cap field and is unknown, never "not capped".

/** A read that stopped at the limit. `held` is how many customer chats the inbox holds, or null when the fallback
 *  reader answered and could only tell that there were more. */
export interface ReadCap { limit: number; held: number | null }

/** The values the Settings stepper offers, lowest to highest; the last is the most any read can take. */
export const STEPS = [100, 250, 500, 1000, 1500, 2000];

const n = (v: number) => v.toLocaleString('en-GB');

/** Whether a read was capped: it was when the inbox holds more than the limit. Exactly the limit is not capped.
 *  `held` null is the fallback's "more than the limit", already decided by the page. */
export function readCap(limit: number, held: number | null): ReadCap | null {
  if (!(limit > 0)) return null;
  if (held === null) return { limit, held: null };
  return held > limit ? { limit, held } : null;
}

/** "1,000 of 1,412", or "at least 1,000" when the total is unknown. */
export const capFigure = (cap: ReadCap) => (cap.held === null ? `at least ${n(cap.limit)}` : `${n(cap.limit)} of ${n(cap.held)}`);

/** How many conversations the cut left out, when that is known. */
export const capBeyond = (cap: ReadCap) => (cap.held === null ? null : cap.held - cap.limit);

/** What a snapshot says about its last read's cap: `undefined` is a snapshot from before this build. */
export function capState<T extends { capped?: ReadCap | null }>(snapshot: T | undefined): 'unknown' | 'full' | 'capped' {
  if (!snapshot || snapshot.capped === undefined) return 'unknown';
  return snapshot.capped === null ? 'full' : 'capped';
}

/** The Settings › Reading row, one sentence per capped account, by case. */
export function capSentence(accountName: string, cap: ReadCap): string {
  if (cap.held === null) return `${accountName} reached this limit on its last read; how many more its inbox holds is not known.`;
  const most = STEPS[STEPS.length - 1];
  const head = `${accountName} reached this limit on its last read: its inbox holds ${n(cap.held)} chats`;
  if (cap.held > most) return `${head}, more than the ${n(most)} a read can take. Its ${n(cap.held - most)} oldest conversations stay out at any setting.`;
  const next = STEPS.find((s) => s > cap.limit);
  if (next !== undefined && cap.held <= next) return `${head}, so one step up would take all of them in.`;
  return `${head}; ${n(most)} would take all of them in.`;
}

/** The line's headline, after the figures that are right. */
export function capHeadline(accountName: string, cap: ReadCap): string {
  const beyond = capBeyond(cap);
  return beyond === null
    ? `${accountName} is read up to ${n(cap.limit)} chats, and its saved list holds more than this; the older conversations are not on this line.`
    : `${accountName} is read up to ${n(cap.limit)} chats, so its ${n(beyond)} oldest conversations are not on this line.`;
}

/** The assistant's fact for a capped account, in the shape of its signed-out line: what is read, and what is not
 *  counted. The assistant chooses among facts and the app shows them word for word, so a location whose account was
 *  read to its limit cannot be answered "nobody is waiting" as if the whole inbox had been seen. */
export function capFact(accountName: string, cap: ReadCap): string {
  const beyond = capBeyond(cap);
  return beyond === null
    ? `${accountName} is read up to ${n(cap.limit)} chats, and its saved list holds more than this; the older conversations are not counted.`
    : `${accountName} is read up to ${n(cap.limit)} chats, so its ${n(beyond)} oldest conversations are not counted.`;
}

/** The Accounts grid cell, under "N waiting". */
export function capCell(cap: ReadCap): string {
  const beyond = capBeyond(cap);
  return beyond === null
    ? `Read stopped at ${n(cap.limit)} chats. The saved list holds more than this; the older conversations are not counted.`
    : `Read stopped at ${n(cap.limit)} chats. The ${n(beyond)} oldest conversations are not counted.`;
}

/** The Needs you item, under "Read limit". */
export const capNeedsTitle = (accountName: string, cap: ReadCap) => `${accountName}: read stopped at ${n(cap.limit)}`;
export function capNeedsDetail(cap: ReadCap): string {
  const beyond = capBeyond(cap);
  return beyond === null
    ? 'Its saved list holds more than this. The older conversations are not counted anywhere until the limit is raised.'
    : `Its inbox holds ${n(cap.held!)}. The ${n(beyond)} oldest conversations are not counted anywhere until the limit is raised.`;
}

/** The fourth "Is it being read?" line. A note, not a fault: the reader is working and nobody here is late. */
export const CAP_HEALTH_TITLE = 'Read stopped at its limit';
export function capHealthDetail(cap: ReadCap): string {
  const beyond = capBeyond(cap);
  const where = 'Raise Chats each WhatsApp read takes in under Settings › Look and reading.';
  return beyond === null
    ? `The saved list holds more than the ${n(cap.limit)} the read took; how many more is not known. The older conversations are not counted: not waiting, not backlog, not in reports. ${where}`
    : `The inbox holds ${n(cap.held!)} chats; the read took the newest ${n(cap.limit)}. The ${n(beyond)} oldest are not counted: not waiting, not backlog, not in reports. ${where}`;
}

/** The reading record and the support report: "1,000 of 1,412 chats read" or "at least 1,000 chats read". */
export const capReadWords = (cap: ReadCap) => `${capFigure(cap)} chats read`;
