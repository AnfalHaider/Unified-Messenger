---
id: v6-a-help-picture-seed-makes-its-state-by-the-mechanism-that-really-makes-it
date: 2026-12-21
agent: claude
title: A seed for a help picture of "Not ready" or "Page did not load" has to produce the state by the thing that really causes it, not by a stand-in
triggers: [help pictures, seed, Not ready, Page did not load, blind, stagger, redirect, held connection, whatsapp-seeded-store, accounts-states, fixture, real mechanism]
files: [v6/tests/fixtures/whatsapp-seeded-store.html, v6/tests/smoke.spec.ts]
cost: The four new Phase 1 pictures could not be shot until QA found seeds that produced the states. By QA's account, a staggered store and a redirect page did not; the seeds that did were a store whose last messages disappear a set time after the page opens (`&blind=<ms>`) and a server that holds the connection for two minutes and then drops it. A seed that shows a state by another route risks a picture that matches the drawing while the app is in a different state.
evidence: QA's f7cad19 (`v6/tests/fixtures/whatsapp-seeded-store.html`: `&blind=<ms>` makes `msgs.last()` return null after the delay, "the way a store that has not synced looks"; `&gone=<ms>` removes the store part-way through a run) and the TCP holder in `smoke.spec.ts` ("the connection is held for two minutes and then dropped, so the load fails two minutes in"). The pictures that came out of it, `accounts-states` and `line-after-gap`, show "Not ready, 3 min" and "Page did not load, 3 min". The earlier stand-ins (a staggered store and a redirect page) are QA's account; their commits are not in the history I read.
status: live
---

A help picture is evidence of what the app says in a state. If the seed gets to the state by a shortcut, the picture can
look right while the app was in some other state, and the first real case will say something the help never showed.

- **Make the state the way the world makes it.** "Not ready" is a store that was there and has stopped saying who wrote
  last; "Page did not load" is a connection that fails. Build the seed from that cause (a store that goes blind after a
  delay, a held-then-dropped connection), and let the app's own clock count the minutes.
- **Let the minutes be real.** The two-minute blind delay and the two-minute held connection are why the picture reads
  "3 min" once the app has counted; the seed does not write "3 min" anywhere.
- **Open the picture and read the state word.** The accounts picture is only done when the state word on it is the one
  the drawing names.

Related: [[v6-a-figure-in-a-help-picture-must-come-from-data-that-survives-the-shoot]];
[[v6-after-a-failed-load-getURL-still-names-the-address-asked-so-a-chrome-error-guard-never-trips]].
