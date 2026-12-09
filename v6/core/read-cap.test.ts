// The WhatsApp read cap, in words (roadmap 5.10). Written before core/read-cap.ts, from QA's five figure cases and
// Design's sentences (docs/design/v6-read-cap/README.md), so the module is built to these and not the other way round.
//
// A cap is `{ limit, held }`: the most one read takes, and how many customer chats the inbox holds (null when the
// fallback reader answered: it can say "more than the limit", never how many). No cap at all means the read reached
// the end. The words never carry a figure that could be wrong: "at least" when the total is unknown, nothing at all
// when the snapshot predates this build.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { capFigure, capSentence, capState, readCap, STEPS } from './read-cap.ts';

const F11 = 'F-11 WhatsApp';

// QA case 1: an inbox holding exactly the limit is not capped.
test('an inbox exactly at the limit is not a capped read', () => {
  assert.equal(readCap(1000, 1000), null);
  assert.equal(readCap(1000, 999), null);
  assert.deepEqual(readCap(1000, 1001), { limit: 1000, held: 1001 });
});

// QA case 4: the fallback reader says "at least N" and never a total.
test('the fallback reader knows only that there is more', () => {
  const cap = readCap(1000, null);
  assert.deepEqual(cap, { limit: 1000, held: null });
  assert.equal(capFigure(cap!), 'at least 1,000');
  assert.equal(capFigure({ limit: 1000, held: 1412 }), '1,000 of 1,412');
});

test('the Settings sentence, by case, in Design’s words', () => {
  assert.deepEqual(STEPS, [100, 250, 500, 1000, 1500, 2000]);
  // Inbox no larger than the next step: one step up takes all of them in.
  assert.equal(capSentence(F11, { limit: 1000, held: 1412 }),
    'F-11 WhatsApp reached this limit on its last read: its inbox holds 1,412 chats, so one step up would take all of them in.');
  // QA case 2: held 1,800 at limit 1,000 — one step up does NOT take all of them in; 2,000 would.
  assert.equal(capSentence(F11, { limit: 1000, held: 1800 }),
    'F-11 WhatsApp reached this limit on its last read: its inbox holds 1,800 chats; 2,000 would take all of them in.');
  // QA case 3: capped at the 2,000 maximum — there is no higher step to offer.
  assert.equal(capSentence(F11, { limit: 2000, held: 2300 }),
    'F-11 WhatsApp reached this limit on its last read: its inbox holds 2,300 chats, more than the 2,000 a read can take. Its 300 oldest conversations stay out at any setting.');
  // Over 2,000 at a lower limit says the same: no step reaches it.
  assert.equal(capSentence(F11, { limit: 1000, held: 2300 }),
    'F-11 WhatsApp reached this limit on its last read: its inbox holds 2,300 chats, more than the 2,000 a read can take. Its 300 oldest conversations stay out at any setting.');
  // Fallback: size unknown.
  assert.equal(capSentence(F11, { limit: 1000, held: null }),
    'F-11 WhatsApp reached this limit on its last read; how many more its inbox holds is not known.');
});

// The old-snapshot case: a snapshot written before this build has no cap field and is unknown, never "not capped".
test('a snapshot from before this build says unknown, not “not capped”', () => {
  const old = JSON.parse('{"capturedAt":1760000000000,"chats":[]}');
  assert.equal(capState(old), 'unknown');
  assert.equal(capState({ capturedAt: 1, chats: [], capped: null }), 'full');
  assert.equal(capState({ capturedAt: 1, chats: [], capped: { limit: 1000, held: 1412 } }), 'capped');
  assert.equal(capState({ capturedAt: 1, chats: [], capped: { limit: 1000, held: null } }), 'capped');
  assert.equal(capState(undefined), 'unknown');
});
