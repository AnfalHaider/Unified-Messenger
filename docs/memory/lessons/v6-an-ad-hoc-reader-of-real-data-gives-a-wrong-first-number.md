---
id: v6-an-ad-hoc-reader-of-real-data-gives-a-wrong-first-number
date: 2026-11-07
agent: claude
title: A throwaway script reading the owner's real configuration is a second implementation of a shape the code already owns, and its first number was wrong
triggers: [opening hours, business hours, week, workingDays, Sunday, every day closed, ad-hoc script, throwaway PowerShell, real data, false alarm, check against the type, config shape]
files: [v6/core/business-hours.ts, v6/core/config.ts]
cost: None, because the result was implausible enough to check first; passed on, it would have been a false alarm about live business configuration — every location closed every day.
evidence: 2026-09-24, Pending Tasks session, recorded only in commit d3360c1's message — a PowerShell read of the owner's settings assumed mon/tue keys and reported all three locations closed all week; BusinessHours stores week as an array indexed 0 = Sunday, and read through that shape all three were open 11:00-21:00 every day.
status: live
---

Reading the owner's real settings with a throwaway script to answer a quick question — "what are the
opening hours?" — reported **every day closed at all three locations**. The business was open 11:00-21:00
seven days a week. The script had assumed `mon`/`tue` keys; `BusinessHours` stores `week` as an array
indexed from Sunday, and a lookup by a key that does not exist reads as closed.

The generalisation: an ad-hoc reader of real data is a **second implementation of a shape that already
exists in the code**, written in a hurry, by someone who did not read the first one. The first number it
gives is the one most likely to be wrong, and it is about to be said to the owner as a fact about their
business. Before any such figure leaves the session, check it against the producer's type (here
`core/business-hours.ts`), or better, read the data through the app's own code — `npm test` already
exercises those readers. The same rule as the app's own: a figure that could be wrong says what is missing
instead.
