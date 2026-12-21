# Accounts

Every account, arranged by location and channel, with whether each one is being read.

![Accounts](shot:accounts)

## The grid

One row per location, one column per channel. Each account shows its state:

- **Reading**: signed in and read every minute. The number is how many are waiting.
- **Reading now**: the app has just started and this account has not been read yet. The number shown is **as of** the last read, dimmed, and is counted as current when this read lands.
- **First figures, loading**: this account has been read, but WhatsApp is still building its chats on this PC, so the count is partial and will go up. It is shown with a **+** until the store has settled.
- **Not ready, 3 min**: the page is signed in, but WhatsApp has not built its chats on this PC yet. That usually takes one to two minutes after the app starts. The app asks again at every read, once a minute at the default; after 5 minutes it counts as a failure and **Reader stopped** appears, with an alert in Needs you.
- **Reader stopped**: the page has been signed in but not ready for five minutes, so its customers are not being counted. Press **Open page** to see what it shows.
- **Not read yet, 3 min**: the page has loaded, and the app has not had a read from it yet. The app asks again at every read, once a minute at the default. After 5 minutes without one this counts as a failure, you are told, and the state reads **Reader stopped**: its page loaded but has not been read, so its customers are not being counted.
- **Page did not load, 3 min**: this PC could not reach the page. Is it online? The app tries again after 15 seconds, a minute, then every five minutes; after 5 minutes it counts as a failure and the state reads **Page did not load, 6 min**, with an alert.
- **Read stopped at 1,000 chats**: shown under a WhatsApp account's count when its last read took in only as
  many chats as the limit allows and its inbox holds more. The oldest conversations past that number are not
  counted: not waiting, not backlog, not in reports. The account is still being read, so its state stays
  **Reading**. Raise **Chats each WhatsApp read takes in** under Settings › Look and reading.
- **Asleep**: the page is closed to save memory; it wakes when you open it.
- **Sign in needed**: the page is asking for a login, so its customers are not being counted. Press **Sign in**. A signed-out account is reported before a page that is not ready, and that before a reader that failed, so the one cause you can fix first is the one you see.
- **Not read yet, 3 min** and **Reader stopped** also cover a page the app cannot read at all (the page is empty or is not the one it expects). The app asks again at every read; after 5 minutes it says **Reader stopped** and tells you. Such an account is counted under "not reading", never under "reading now". See [Channel readers](help:reader).
- **Not counted**: a personal account. Its page stays open but nobody on it is counted.
- **Open, no figures**: a channel the app cannot read yet, such as Google or Messenger.

Each location's label says how many are waiting now and how many are as of an earlier read: "2 now · 5 as of Tue 6:10 pm". The line under the **Accounts** title counts the accounts in each state.

![Accounts after a gap, with several states](shot:accounts-states)

One location can be partly read: **Main branch** says "3 now, 1 of 2 read" with the time of the earlier read, because its Instagram reader stopped, **North branch** is **Not ready, 3 min** beside an account that needs signing in, and **DHA-2** is **Page did not load, 3 min** with "— not read yet" where a count would be, never a 0. The summary counts the three accounts that are not being read; the title bar counts the account that needs signing in as well, so it says 4.

Each account's buttons: **Open page**, **Figures** ([one account](help:account-detail)), **What happened** when it is signed out ([reading record](help:lost-login)), and **Edit**.

## Adding, editing and removing

- **Add an account**: choose the channel, give it a name and a location, then sign in on the page that opens. For "Another page", type its web address.
- **Edit**: rename it, move it to another location, or switch **Count its customers** off for a personal account.
- **Remove**, from Edit: wipes the login on this PC and deletes everything the app recorded for that account. The phone still lists this PC as a linked device until you remove it there. This cannot be undone.

![Adding an account](shot:add-account)

## Channel readers

At the bottom, one line per channel says whether its reader is working: **Healthy**, **Intermittent** when some reads fail, **Not reading** when nothing on the channel has been read, or **Idle** before its first read. Click one for its [history](help:reader).
