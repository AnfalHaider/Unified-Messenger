# The line

Everyone waiting for a reply across every account, longest wait first. This is the screen to keep open during the day.

![The line](shot:line)

## The headline

How many customers are waiting, how many are past your target, and how many will pass it in the next five minutes. Below it, today's measured replies: the share answered within target and the median first reply.

**After the app has been off,** the first screen does not pretend. Each account says when it was last read and
whether it is **Reading now**; the headline says "At least 3 customers are waiting" until every account has been
read; and customers from an earlier read are shown dimmed, under **As of Tue 6:10 pm**, and are not counted. A
figure is counted as current only after the read that would make it current has landed.

A WhatsApp read that has landed can still be partial: in the first minutes WhatsApp hands over its chats a batch
at a time, and when its live store is not available the app reads a saved list. The line then says **First
figures, loading**, shows every count with a **+** ("At least 6 customers are waiting"), and never says **All
caught up**. It turns into a normal figure when WhatsApp has settled, usually within ten minutes of the app
starting.

![The line after the app has been off](shot:line-after-gap)

Here the app has been off since Friday morning and WhatsApp is still loading. The headline says **At least 15 customers are waiting**, each lane says how much of its location has been read ("12 waiting now, 1 of 2 read", "1 not read yet") and, for customers counted from the earlier read, the time of that read, and **DHA-2**, which has not been read at all, says **not read yet** and never "nobody waiting". Dashed circles are customers as of the earlier read.

When nobody is waiting, the line says **All caught up** only when every account was read. Before the first read it
says **Reading now**; when some accounts are not being read it says **Nobody is waiting in the accounts being
read** and **Not all caught up**, and names the accounts that are not. An empty list is never taken to mean
nobody is waiting.

When a WhatsApp account is read up to its limit and its inbox holds more, the headline says so in one
sentence: which account, how many chats a read takes in, and how many of its oldest conversations are not on
the line. The sentence follows the location filter in the title bar: it is absent when you are looking at
another location.

## The six figures

- **Waiting now**: customers waiting for a reply, with how many on each channel.
- **Past target**: how many have waited longer than your reply target, and how many more will in the next five minutes.
- **Longest wait**: the longest anyone is waiting, and who.
- **Caught up**: of the chats active today, the share that have an answer at all. It shows "—" until every account has been read.
- **Answered on time**: of the replies the app has measured, the share sent within the target. It shows "—" until a reply has been measured.
- **First reply**: the median time to a first reply.

When a location is chosen in the title bar, the first three count that location only; the last three are always the whole business, and say so. A figure that is only part of the answer carries a **+**, as in "3+", and the tile says what is missing. **Answered on time** and **First reply** are today's: they read "None yet" until a reply has been measured today.

## The chart

One lane per location. Each circle is a customer, placed by how long they have waited: the dark line is your target, the shaded band just before it is the last five minutes.

- The ring's colour is how late they are: green on time, amber due within five minutes, red past target.
- The small badge on each circle is the channel: WhatsApp or Instagram.
- **Point** at a circle to see the name, the wait and the account. **Click** it to open that chat.
- Everyone waiting **more than an hour** is counted in one box at the end of the lane: how many, and how long the longest has waited. Click it to open that longest wait.
- The top of the chart and each lane's label count the waiting customers per channel.
- A **dashed** circle is a customer as of an earlier read, not counted until that account has been read again. A **dotted** circle is an Instagram thread that was waiting and has since been opened on the phone: the app cannot see whether it was answered, so it is listed apart and is not coloured late.

## The list: Longest wait first

The same customers, longest wait first. When more are waiting than the list can draw, it shows the longest 60 and says so: "Showing the longest 60 of 396. Choose a location above to see all of its own." The headline, the buttons and each lane's count are of everyone waiting, not only of the 60. The selected row shows its buttons:

- **Open chat** opens the conversation beside the line. So does double-clicking a row or pressing `Enter`.
- **Handled** takes the customer off the line when you answered them another way, by phone or in person. They come back if they write again.
- **Snooze** takes them off the line for an hour.

Rows that are not selected say how late they are: "On time", "Due in 3 min", or "2 h past target". A dimmed row says "As of Tue 6:10 pm" instead: it is as that read left it.

## As of an earlier read, and answered on the phone?

Two groups sit under the list, never mixed into the count above them:

- **As of Tue 6:10 pm**: customers from this PC's last read, shown while that account is **Reading now**. They turn into normal rows, or disappear, as soon as the account's read lands.
- **Opened on the phone. Answered? Not known**: Instagram does not show who wrote last. A thread that was waiting and has been opened since is listed here with the date the app last knew. Reply from the phone, or press **Handled**, and it leaves the group. After a day of not knowing, a thread is listed here and counted nowhere.

## The title bar

Beside the location buttons, the title bar says how fresh the figures are. **Read 20 s ago** with a green dot means every account in view has been read on this run. **Oldest read Tue 6:10 pm · 3 reading now** with a ring means at least one account has not been read since then, and the screen below it is partly as of that time. The oldest account decides, and it follows the location you chose. This is what **this PC** last saw: another PC may have read an account more recently. The numbers on the location buttons say **3+** when an account in that location has not been read yet. At the smallest window the name drops to the mark and nothing else leaves the bar.

## Keys

- `J` and `K` move down and up the list.
- `Enter` opens the selected chat.
- `H` marks it handled, `S` snoozes it for an hour.

## What is not on the line

- Group chats, broadcasts, status updates and channels.
- Chats whose last message ended the conversation, like "ok thanks", while **Leave out chats that ended themselves** is on in Settings.
- Anyone waiting longer than the backlog limit (7 days unless changed). They are counted as backlog in [Reports](help:reports).
- Chats marked **Not a customer**, and staff or team chats caught by the rules in Settings.

All of these are listed in [Set aside](help:set-aside), with the reason.

## Needs you, and the search

- **Needs you** in the title bar lists accounts that need signing in again, **Readers** that are not working, and,
  under **Read limit**, any WhatsApp account whose last read stopped at the limit, with how many chats its inbox
  holds. A reader appears here when its page did not load, stopped, or has been signed in but not ready for five
  minutes: each in its own words ("page did not load", "reader stopped") with how long it has been going on. Each
  has a button to fix it: **Sign in**, **Details** (the account's page of figures or the reader's history), or **Settings**. The list shows every
  account whatever location the title bar is filtered to.
- `Ctrl K` finds any customer on the line, any account, any screen, and a few actions such as **Read every account now**.

![Needs you](shot:needs)
