# Reading record

What an account's reads have been doing, kept so a lost login can be explained instead of guessed at.

![Reading record](shot:lost-login)

## What it shows

A timeline, newest at the bottom:

- **Good reads**, with how many chats the last one saw. Runs of the same result are shown as one line ("16 good
  reads"). A run of reads that each stopped at the limit is its own line, "32 good reads, all stopped at the
  limit", and its detail gives the inbox size: "The last saw 1,000 of 1,412 chats read, 8 waiting." A read
  that reached the end of the inbox is never shown as one that stopped.
- **Page reloaded** (the page restarted by itself), **Page reloaded by the app** (it had not loaded or had stopped, so the app opened it again, with the next try's wait), **Page stopped and reopened**, **Page stopped** (it stopped running and has not been opened again; the app will try in 15 seconds), **Page did not load** (this PC could not reach the page; "3 times" when it repeats), **Page did not load for 5 minutes** and **Page stopped** with the words "for 5 minutes" under it (each counted as a failure), **Reader stopped** (the page loaded but was not read for 5 minutes: also a failure), and **Page failed its check** (the page's content failed its check and was not reloaded; press **Open page** to see what it shows).
- **Reader not ready** (or **Not ready, 2 times** when it repeats): the page was open but its data was not built yet, usually just after it loads. If it lasts five minutes it becomes a failure. **Not ready: who wrote last is not known yet** is the same state seen from the chats: WhatsApp has not said, so they are not counted as waiting or as answered.
- **Nothing came back**: the page answered with no chats. Figures are hidden rather than shown as zero.
- **Sign-in screen**: the login screen replaced the page.
- **Still signed out**: how long ago that was.
After the PC wakes from sleep, reads and alerts wait until WhatsApp has rebuilt its chats, at least a minute and at most a minute and a half, so a normal wake is never reported as a failure. Nothing is written in the record for it.

Only outcomes and counts are kept here: never a customer's name, number or message.

## When an account is signed out

Nobody signed it out from the app. The usual reasons:

- On WhatsApp, the phone removed this PC under **Linked devices**, or the link was not used from the phone for 14 days.
- On Instagram, the password changed or Instagram asked for a new login.

Press **Sign in again**, then scan the QR code from the phone or type the password on the page. The login is kept only on this PC.
