# The read cap: help wording (UM · Design)

The exact lines for the five help pages that carry the read-limit mark, written from the drawing's word table
(`docs/design/v6-read-cap/README.md` on branch `um-builder-read-cap`, approved by the owner on 2026-11-29: "Yes,
build it"). First drafted 2026-11-07 as a note in the sessions' shared folder; moved here on 2026-11-29 because
it is design output and belongs in the repository. It sits in its own folder on `dev`, not beside the drawing,
because the drawing lives on the Builder's branch until that branch is merged; after the merge this file moves
to `docs/design/v6-read-cap/help-wording.md`.

**State on 2026-11-29.** The Builder has already written all five pages on its branch (99cd66b) from the first
draft, word for word. One thing changes from that draft, in `help/lost-login.md` only: the example counts.

**Why the counts changed.** A figure quoted in the help must be the figure in the picture beside it, and a
picture's figure must come from data that survives the shoot. The reading record keeps the newest 60 events per
account, so the drawing's 104 and 214 cannot be seeded; QA's help-pictures seed (814455e) writes 16 reads that
reached the end, then 32 that stopped at the limit. The help sentence follows the seed, not the other way round:
**"16 good reads"** and **"32 good reads, all stopped at the limit"**, with the detail unchanged ("The last saw
1,000 of 1,412 chats read, 8 waiting."). The drawing's boards keep their own figures; a drawing shows the shape,
the help shows the picture.

Figures here are invented. Pictures are retaken at 1440 so all three locations show on the Accounts picture.

---

## help/accounts.md — under "The grid", after the **Reading** bullet

```
- **Read stopped at 1,000 chats**: shown under a WhatsApp account's count when its last read took in only as
  many chats as the limit allows and its inbox holds more. The oldest conversations past that number are not
  counted: not waiting, not backlog, not in reports. The account is still being read, so its state stays
  **Reading**. Raise **Chats each WhatsApp read takes in** under Settings › Look and reading.
```

## help/account-detail.md

Replace the first bullet under "What it shows":

```
- **The figures**: waiting now, the median first reply, the share within target, and how many chats the last
  read saw. When the read stopped at the limit the figure says so: "1,000 of 1,412", with the inbox size
  beside it, or "at least 1,000" when the app is reading WhatsApp's saved list and cannot count the inbox.
```

Replace the third bullet:

```
- **Is it being read?**: signed in, reader working, awake. Anything wrong is said in plain words. A fourth
  line, **Read stopped at its limit**, appears when the inbox holds more chats than one read takes in: it
  says how many the inbox holds, how many the read took, and that the oldest are not counted anywhere until
  the limit is raised. It is a note, not a fault: the reader is working and nobody here is late.
```

## help/settings.md — the **Chats each WhatsApp read takes in** bullet, replaced

```
- **Chats each WhatsApp read takes in**: how far back a read looks, from 100 chats to 2,000. Higher sees older
  conversations and costs a little more time on every pass. Instagram has no such setting: its page holds only
  the top threads of Primary, so that number is Instagram's, not the app's. While an account's last read
  stopped at this number, the row says so: it names the account, how many chats its inbox holds, and the
  setting that would take all of them in ("one step up", or "2,000"). An inbox of more than 2,000 chats is
  more than any read can take, and the row says how many stay out at any setting. When the app is reading
  WhatsApp's saved list it cannot count the inbox, and the row says that instead of a number. This setting is
  kept on this PC and is not part of the workspace's shared setup.
```

---

## The two pages added to the build list (approved by Chief of Staff, 2026-11-08; on the branch as 301dd06)

### help/line.md

Under "## The line" (wherever the headline sentence is described; if it is not, add after the first paragraph):

```
When a WhatsApp account is read up to its limit and its inbox holds more, the headline says so in one
sentence: which account, how many chats a read takes in, and how many of its oldest conversations are not on
the line. The sentence follows the location filter in the title bar: it is absent when you are looking at
another location.
```

Replace the **Needs you** bullet under "## Needs you, and the search":

```
- **Needs you** in the title bar lists accounts that need signing in again, channel readers that are not
  working, and, under **Read limit**, any WhatsApp account whose last read stopped at the limit, with how
  many chats its inbox holds. Each has a button to fix it: **Sign in**, the reader's history, or **Settings**.
  The list shows every account whatever location the title bar is filtered to.
```

### help/lost-login.md — replace the **Good reads** bullet

```
- **Good reads**, with how many chats the last one saw. Runs of the same result are shown as one line ("16 good
  reads"). A run of reads that each stopped at the limit is its own line, "32 good reads, all stopped at the
  limit", and its detail gives the inbox size: "The last saw 1,000 of 1,412 chats read, 8 waiting." A read
  that reached the end of the inbox is never shown as one that stopped.
```

---

## Pictures to retake after the build (`npm run help:shots`)

`shot:accounts` (a capped account in the grid), `shot:account-detail` (the "of 1,412" figure and the fourth
line), `shot:settings-look-and-reading` (the row with the sentence), `shot:needs` (the Read limit heading),
`shot:lost-login` (a run of 16 good reads above the group "32 good reads, all stopped at the limit"). Invented
data only: QA's seed (814455e) gives Main branch WhatsApp a last read of 1,000 of 1,412. If the shoot's own
passes change either count in the picture, the help sentence takes the picture's figure, and QA says so.

## Words I did not use, on purpose

"cap", "truncated", "capped" (the README's own shorthand) stay out of the help: the screen says "read stopped
at its limit" and so does the help. "Instance" never. Colour is not mentioned because nothing here is coloured.
