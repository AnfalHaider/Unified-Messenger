---
id: v6-a-fixture-that-keys-a-field-differently-from-the-real-page-reads-as-the-default-case
date: 2026-12-21
agent: claude
title: The invented Instagram page keyed a thread's unread flag without the "$r:" prefix the real reader looks up, so every seeded thread read as already opened
triggers: [fixture, Relay, client__is_unread, $r:, Instagram seed, seeded.html, opened on the phone, B8, B22, key shape, default case, carried from the snapshot]
files: [v6/tests/fixtures/direct/inbox/seeded.html, v6/channels/instagram/instagram-adapter.js, v6/tests/smoke.spec.ts]
cost: From 2079245 (2026-12-20) to a213712 (2026-12-21) every seeded Instagram thread read as already opened on the phone, so every Instagram seed was carried from the snapshot and never read. Nothing failed loudly: acceptance B8 stayed UNKNOWN on screen in QA's walk of the earlier tip, and the cause showed only when QA wrote the B8 test (by QA's account it failed twice first). The Phase 1 gap pictures and the "opened on the phone" check depend on those seeds.
evidence: a213712's own message: "The invented Direct page keyed a thread's unread flag without the $r: prefix the real reader looks up, so every seeded thread read as already opened and every Instagram seed was carried from the snapshot, never read." The one-line fix in `v6/tests/fixtures/direct/inbox/seeded.html` (`'client__is_unread'` became `'$r:client__is_unread'`); the reader's lookup is `readResolver(source, record, '$r:client__is_unread')` at `v6/channels/instagram/instagram-adapter.js:392`. QA's results (B8 entry): "This needed a fixture repair of mine."
status: live
---

A missing key is read as "not set", and "not set" is a legitimate value: here it meant "opened". So the fixture was
valid to the reader and wrong in meaning, and everything downstream behaved in the default case without an error.

- **Take a fixture's key names from the real page, byte for byte**, including prefixes (`$r:`), and write beside the
  stub where each name was seen. The producer lesson already says the shape comes from the producer
  ([[v6-fixture-shape-must-come-from-producer]]); this is the narrower case where the shape is right and one key is not.
- **A seed that should produce a non-default state needs a test that the state is produced.** A seeded unread thread is
  checked by asserting an unread count on screen, not by the seed existing.
- **When a seeded value always comes out as the default, read the key the reader looks up before reading anything
  else.** Compare the stub's keys with the reader's lookups in one grep.
