# R14 — The Cloud API route: wacrm as the WhatsApp module (research for Q16)

Researcher, 2026-12-07. Research only: nothing here is a decision, and there is **no recommendation** — the options are
at the end with their trade-offs. Q16 is the owner's.

**How to read the dates.** Every web figure carries the URL it came from and the day I read it (all **2026-12-07**
unless another date is printed). Meta's pricing page itself says "Updated: Dec 2, 2026". **UNKNOWN** means a page I
could reach does not say, or I could not reach the page; it never means "probably no". Where a source is second-hand
(a vendor blog, a news article) it is marked *second-hand*. Facts from the owner's own data are counts only, read
through `Win32_Process` with a script in my scratchpad; no name, number, key or text was read into any output, and
nothing was written under the owner's data folder.

**What was read.** Meta: the pricing page and its USD rate-card file, the pricing-updates page, the Embedded Signup and
"WhatsApp Business app user onboarding" (coexistence) pages, phone-numbers, display-names, messaging-limits, business
accounts, the Tech Provider pages, the webhook references. wacrm: the repository (README, LICENSE, CONTRIBUTING,
CHANGELOG, SECURITY, `package.json`, `.env.local.example`, `docs/*`, the CI workflows) and these source files in full or
nearly: the WhatsApp webhook route, the send route, `send-message.ts`, `meta-api.ts`, `encryption.ts`,
`webhook-signature.ts`, the composer, `/api/v1/messages`, the AI provider files, `next.config.ts`, `layout.tsx`, and
migrations 001, 017, 055. **Not read:** most of the 60 migrations, `src/lib/auth/api-context.ts`, the automations and
flows engines, most components, `messages/*.json` beyond the first ~40k characters. Statements about those say so.

---

## 0. In one paragraph

Meta's official Cloud API receives every customer message by webhook, so a server that is always on sees every
message whether any PC is open — which removes the problems R8–R13 were built around (stale reads, reads only while a
PC runs, depth of the page's store). What it costs is different in kind: the numbers leave (or, if Meta's coexistence
works for this business, share with) the WhatsApp Business app; message content sits in a hosted database the owner
must run; Meta charges per message and bills in US dollars (no PKR); and the free hosting tiers I could read either
forbid business use (Vercel Hobby), sleep, or pause, so "zero recurring cost that survives" is not shown by anything I
read. wacrm itself is MIT, active and well-organised for what it is, but it is a *sending* CRM from one effective
maintainer, with no handling of messages sent from the phone, no read-only mode, no PWA and no push.

---

## 1. What Meta charges, and what this business's volume would cost

### 1.1 The rules (sources: <https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing>, <https://developers.facebook.com/docs/whatsapp/pricing/updates-to-pricing>, read 2026-12-07)

- **Per message, not per conversation**, since 2025-07-01. A business is charged only for a message that is
  **delivered**; Meta does not charge for messages a customer sends in.
- **Customer-service window:** a 24-hour timer reset by every customer message. Free-form (non-template) messages can
  be sent only inside it; a template can be sent at any time.
- **Service messages (free-form replies inside the window):** the page's wording is that Meta "resumed charging, on a
  per-message basis" for them from **2026-10-01**; each business phone number has **1,000 delivered service messages
  free per month, charged from the 1,001st**; unused messages do not roll over. If no payment method is on the account,
  Meta delivers service messages inside the free tier "but not" after it. Government and eligible non-profit
  organisations stay free beyond the tier until 2027-12-31.
- **Utility messages inside an open window:** free from 2025-07-01; the status webhook's pricing type for them changed
  from `free_customer_service` to `regular` (billable) "as of October 1, 2026". That the reply is therefore billable is
  my reading of the page, not a sentence on it.
- **Free entry point** (click-to-WhatsApp ad): the developer page says the window may stay open up to **7 days** with no
  charge for marketing, utility, authentication or service messages; Meta's marketing page says 72 hours. The developer
  page is the authoritative one; the discrepancy is unresolved.
- **Marketing, utility and authentication templates sent outside a window** are charged per message at the rate card.
- **Currency:** the page offers 16 billing currencies; **PKR is not one of them** (USD is). Rates change only on the
  first day of a quarter with a month's notice; Meta lists changes for 2027-01-01 for USD, INR and IDR and none for
  Pakistan.
- **Cloud API hosting fee:** none stated on either pricing page ("NOT PRESENT"); the only allowance is the 1,000 free
  service messages.

### 1.2 Pakistan's rates (straight from Meta's file)

Meta's pricing page links a "USD list rates" file ("Cost per message in USD on the WhatsApp Business Platform,
effective October 1, 2026"; the link is a Facebook redirect to a file on `scontent…fbcdn.net` that is an Excel workbook
despite its `.csv` name). I read it in memory in the built-in browser on 2026-12-07 and took the Pakistan row; nothing
was saved.

| Market | Currency | Marketing | Utility | Authentication | Authentication-international | **Service** | Meta Business Agent |
|---|---|---|---|---|---|---|---|
| **Pakistan** | USD | **0.0473** | **0.015** | **0.015** | 0.075 | **0.015** | $2.00 USD / 1 M tokens |
| India (for scale) | USD | 0.0118 | 0.0014 | 0.0014 | 0.0304 | 0.0014 | same |
| Bangladesh | USD | 0.0732 | 0.0037 | 0.0037 | 0.096 | 0.0037 | same |
| Rest of Asia Pacific | USD | 0.0842 | 0.0113 | 0.0113 | n/a | 0.0113 | same |

Pakistan is a standalone market on the card (calling code 92). **Volume tiers** for Pakistan (utility and
authentication only, aggregated per business portfolio): **UNKNOWN** — they are in a second file I did not open. The
file's $0.015 for utility, authentication and service agrees with *second-hand* reports (ProPakistani 2026-09-15:
"$0.015 per utility, authentication or service message … compared with $0.0014 in India"; Gupshup's changelog:
Pakistan utility/authentication 0.01 in July 2026, 0.015 from October 2026).

### 1.3 This business's volume, from the owner's own data (counts only)

Source: `history.json` and `response-times.json` in the app's data folder, the three WhatsApp accounts only, read
2026-12-07 20:33 +05:00. **These are lower bounds, for three reasons:** the app ran on 52 of the 86 days from
2026-09-13 to 2026-12-07 (it only counts while it runs; days with no record are absent, not zero); `recordHistory`
credits a customer only for today and yesterday (`v6/core/history.ts:81`), so a customer who wrote earlier and was seen
late is missed; and the replies counted are only the **first reply of each waiting episode** (`v6/core/response-times.ts`),
not every message the staff sent.

**Customers who wrote** (summed over the three accounts, per Monday-start week; recorded days in brackets):

| Week of | Days recorded | Customers who wrote | First replies measured |
|---|---|---|---|
| 2026-09-14 | 6 | 98 | 79 |
| 2026-09-21 | 7 | 260 | 147 |
| 2026-09-28 | 6 | 294 | 89 |
| 2026-10-05 | 5 | 192 | 46 |
| 2026-10-12 | 7 | 239 | 75 |
| 2026-10-19 | 7 | 640 | 71 |
| 2026-10-26 | 4 | 266 | 90 |
| 2026-11-02 | 4 | 474 | 48 |
| 2026-11-23 | 5 | 963 | 49 |

A typical recorded day is about 30 customers (read off the day list, not computed to the digit). Four days are
spikes that look like a first read after a long gap crediting a backlog (2026-10-22: 129, 10-23: 315, 11-07: 263,
11-25: 801) and inflate the weeks that hold them. A fair reading: **about 250–300 customers write in a full week
across the three numbers, about 1,000–1,300 a month**, with the true figure higher by an unknown amount.

**Replies that would be sent after the window closed** (the ones that cannot be free-form): from the 1,317
first-reply samples of the three accounts, 2026-08-28 to 2026-11-29 (about 13 weeks): **286 took more than 24 hours**
(b87bf7cd 110 of 592, de1b5592 92 of 380, 6c604e13 84 of 345), 104 more than 72 hours, 1,001 more than 15 minutes
(the SLA). That is roughly **22 per week, 95 per month**. Two cautions: a sample measures from the *oldest unanswered*
customer message, not the customer's *last* one, so the time since the customer's last message is never longer than
the sample's; 286 is therefore an **upper bound** on replies that would fall outside a window. And samples cap at 7
days and exist only for episodes the app watched.

### 1.4 A monthly estimate, with the assumptions written out

Rates: Pakistan USD file above. Assumptions: 1,100 customers write a month across 3 numbers (about 370 each); the
window-closed replies are the 95 above and all go as templates; the number of **delivered service messages per
customer per month is not measured** (the app measures first replies only) — I show three guesses; the load is spread
evenly over three numbers; nothing the staff send is free (no coexistence, §2).

| Staff messages per customer per month | Service messages a month | Over the free 1,000 per number (3 numbers) | Service cost @ $0.015 |
|---|---|---|---|
| 3 | 3,300 | about 300 | **about $4.50** |
| 5 | 5,500 | about 2,500 | **about $37** |
| 10 | 11,000 | about 8,000 | **about $120** |

Plus the 95 late replies: as **utility** templates $0.015 each, about **$1.40**; if Meta classifies them as
**marketing** ($0.0473), about **$4.50**. So **about $6 to $125 a month**, dominated by how many messages staff
send per customer, which the owner's data cannot say. Template approval is required either way. A US-dollar card is
needed (PKR is not offered). What would tighten this: a count of messages sent per day from the phones, which the
page reader does not record.

---

## 2. What happens to a Business-app number when it goes on the Cloud API

### 2.1 The plain route (sources: <https://developers.facebook.com/docs/whatsapp/cloud-api/phone-numbers>, <https://developers.facebook.com/docs/whatsapp/embedded-signup>, read 2026-12-07)

- "Numbers already in use with WhatsApp cannot be registered unless they are deleted first." A number used in the
  Business app must be deleted from WhatsApp first; **the Business-app account and its chat history go with the
  deletion**. Afterwards the number "can still be used for everyday purposes, such as calling and text messages, but
  cannot be used with WhatsApp".
- Coming back: **UNKNOWN**. The pages do not say whether the number can be put back on the Business app, nor whether
  any history returns (deleted history is not described as recoverable). The Deregister API page says it "makes it
  available for re-registration" but lists "Cannot deregister phone numbers associated with SMB accounts"; its wording
  looked generic and I would not rely on it. Deleting a number from WhatsApp Manager needs the two-step PIN, is not
  possible by API, and is blocked if the number sent a *paid* message in the last 30 days.
- A registered number cap: **2 for a new portfolio, 20 after verification or reaching the 2,000 tier**; above 20
  UNKNOWN.

### 2.2 Coexistence — the Business app and the Cloud API on one number

(source: <https://developers.facebook.com/documentation/business-messaging/whatsapp/embedded-signup/onboarding-business-app-users>, read in full, both halves, 2026-12-07)

- **It exists today.** Meta's name: "WhatsApp Business app user onboarding" (coexistence). Embedded Signup v2/v3 were
  deprecated 2026-10-15; sessions now run as v4.
- **Through whom:** "You must already be a Solution Partner or Tech Provider." The documented path is a partner
  onboarding its client. **A direct developer integrating only its own number: UNKNOWN** — no direct path is
  documented on the pages I read. Becoming a **Tech Provider** needs Business Verification and App Review (two videos
  and Advanced access to `whatsapp_business_messaging` and `whatsapp_business_management`)
  (<https://developers.facebook.com/documentation/business-messaging/whatsapp/solution-providers/get-started-for-tech-providers>).
  The business app side needs WhatsApp Business app **2.24.17 or later**.
- **Countries:** UNKNOWN. The page has no supported or excluded list and does not mention Pakistan. **Minimum number
  age or activity:** none stated; only disconnect triggers (primary device inactive about 14 days; a companion about
  30 days).
- **What the phone keeps:** one-to-one chats and contacts. Meta syncs **the most recent 6 months of one-to-one chats**
  (up to 180 days, media only from the first 14 days); **group chats are not synced**.
- **What stops on the phone:** disappearing messages, view-once and live location are turned off for 1:1 chats;
  broadcast lists are disabled and become read-only. **All linked devices are unlinked** (up to four companion clients
  can be re-linked; **WhatsApp for Windows and WearOS are unsupported**). Edit and revoke become supported.
- **Throughput** for such a number is fixed at 20 messages a second. **Cost:** messages sent from the Business app stay
  free; messages sent through the Cloud API are priced as in §1. Messages sent from the phone do not open or affect a
  Cloud API window.
- **Phone-sent messages reach the server** only through the `smb_message_echoes` webhook, which "the business must
  mirror in your app". **wacrm does not handle it** (§5.3).
- **Reversible, officially:** Settings › Account › Business Platform › **Disconnect Account** in the Business app
  (webhook event `PARTNER_REMOVED`). What each side keeps afterwards: **UNKNOWN**. Whether the number can then go on
  the Cloud API alone: UNKNOWN. Re-onboarding after offboarding is documented (`account_reconnected`), within a 24-hour
  window for the sync or the flow must be redone.

### 2.3 Business Verification and display name

- Help-centre pages on verification returned only titles (JavaScript shells). **Documents required, whether a sole
  proprietor can verify, how long it takes, what happens on rejection: UNKNOWN.** Only the partner-led route is said to
  be faster (for Select or Premier Solution Partners).
- A new portfolio starts at **250 unique customers per rolling 24 hours outside a window**
  (<https://developers.facebook.com/documentation/business-messaging/whatsapp/messaging-limits>). Verification is one
  of three ways to 2,000; another is delivering 2,000 high-quality template messages to unique users in 30 days, so
  verification is **not strictly required**. An unverified portfolio is limited to 250 message templates; verified
  with an approved display name, up to 6,000
  (<https://developers.facebook.com/docs/whatsapp/overview/business-accounts>). Meta says verification is needed "to be
  eligible for increased messaging limits, business phone number limits, and Official Business Account status".
- A **display name** is required to register a number and is reviewed (approved / declined); the name shows at the top
  of chats only once approved; **review time: UNKNOWN**
  (<https://developers.facebook.com/documentation/business-messaging/whatsapp/display-names>). Meta's free test
  numbers (555…) are limited to 5 messages per rolling 24 hours until a name is approved.
- Business Verification itself is not required for apps used only by people with a role on the app
  (<https://developers.facebook.com/docs/development/release/business-verification>, page dated 2023-02-01).

---

## 3. Running wacrm for no recurring cost — and the bootstrap test

wacrm needs: a Supabase project (Postgres, Auth, Storage, Realtime); a Node host (Next.js 16.3.8, Node 22.12+); a Meta
for Developers app (App Secret, a System User token, webhook verify token); an **external HTTP pinger** for its
automation and flow cron; optionally an AI key (`.env.local.example`, `docs/docker.md`, `docs/multi-waba.md`).

**Free tiers as read 2026-12-07:**

| Piece | Free-tier fact | Source |
|---|---|---|
| Supabase Free | Paused "after 1 week of inactivity"; **no automatic backups**; 500 MB database; 1 GB storage; 5 GB egress; 200 realtime connections; log retention 1 day; pause is lifted only by a paid plan (Pro $25/month per organisation). Commercial use: no restriction stated. | supabase.com/pricing; /docs/guides/platform/billing-on-supabase |
| Vercel Hobby | Terms: Hobby is "for your personal or non-commercial use" — **a business inbox is not that on the plain wording**; Vercel may also pause a Hobby team that exceeds its allowances, and it does not resume by itself. | vercel.com/legal/terms (updated 2026-10-19); /docs/limits/fair-use-guidelines |
| Cloudflare Workers | Free: 100,000 requests/day, 10 ms CPU per invocation. Whether wacrm (Next.js) runs on it through OpenNext: **not checked**. | developers.cloudflare.com/workers/platform/pricing |
| Render free | Spins down after 15 minutes idle, about a minute to wake; free Postgres expires in 30 days. | render.com/docs/free |
| Railway free | $0 plus $5 monthly credit; services sleep after 5–10 minutes without outbound traffic. Commercial-use rule: not stated. | railway.com/pricing |
| Fly.io | $1 credit then $5/month once a card is added; every org needs a card. | docs.fly.io/about/pricing |
| Oracle Always Free | Page returned HTTP 403: **UNKNOWN**. | oracle.com/cloud/free |
| A home or office PC with a tunnel | Cloudflare Tunnel is "available on all plans" and needs no inbound port — but the machine "must be always on". That returns the always-on-PC question the owner answered no to. | developers.cloudflare.com/tunnel |

**Meta's webhook retry:** a failed delivery is retried "with decreasing frequency … for up to 7 days", duplicates
possible, so a sleeping host should delay rather than lose messages inside a week
(<https://developers.facebook.com/docs/whatsapp/cloud-api/guides/set-up-webhooks>). Meta's response timeout and the
retry schedule are UNKNOWN.

**The bootstrap test** (if the vendor killed its free tier tomorrow, does the app stop?):

- **Supabase** drops or pauses Free → the webhook cannot write, the inbox stops, and with no backups on Free there is
  nothing to restore from. Whether inbound webhook traffic counts as "activity" against the one-week pause is
  UNKNOWN. A week of closed business (a holiday) with no traffic is the realistic trigger.
- **The host** drops its free tier → the inbox stops until another is configured (a re-deploy, not a rebuild).
- **Meta** charges per message regardless; the 1,000 free service messages per number are an allowance, not a tier that
  keeps the account free, and **template messages are always charged**.
- Against the project's rule ("No paid APIs. No recurring cost to run the app", `AGENTS.md`): the Cloud API is an
  official API with a free allowance and per-message charges above it — whether that satisfies "free official APIs are
  allowed" is the owner's reading. The credible zero-cost hosting combination I can name has a business-use question
  (Vercel) or a sleeping or pausing component (Render, Railway, Supabase); I found none that is both free for business
  use and always on.
- **AI:** wacrm's AI is bring-your-own key (OpenAI, Anthropic, or an OpenAI-compatible URL; keys stored AES-256-GCM).
  A hosted server cannot reach the owner's on-device Ollama, so on a hosted wacrm the AI features are either **a paid
  key (cost; message text leaves for a cloud model, which `AGENTS.md` forbids)** or **excluded**. Its auto-reply bot is
  gated by a setting and runs on every inbound message when enabled.

---

## 4. Privacy

- **Where content would live:** `messages.content_text` and `contacts.phone` are plain TEXT columns in the owner's
  Supabase project (migration 001; webhook route). Only the WhatsApp tokens and verify token are encrypted, at the
  application level (AES-256-GCM, key from `ENCRYPTION_KEY`). Inbound media is copied to a Supabase bucket the code
  calls a "durable public URL" (`chat-media`); whether the bucket is public was not verified (migration 023 not read).
  Storage region: chosen at project creation — UNKNOWN until the owner makes one. Message text also leaves for any
  outbound webhook URL an admin configures and for an AI provider when AI reply is on.
- **What passes where:** the same content already sits on Meta's servers (it is WhatsApp). New is a **second copy at a
  host and a database vendor** that the owner administers, and in a Next.js app on the open internet.
- **What the promise would have to become.** Today `AGENTS.md`: "Zero oversight data leaves the machine"; the four marks
  and (Q13) key, who wrote last and when for R11 are the only exceptions. On this route, **every WhatsApp message
  becomes oversight data held off the machine**. The wording on `site/privacy.html`, Settings › Privacy, and the
  assertions in `site/site.test.ts` would all change; it is the same class of change Q13 was, but larger by orders of
  magnitude, and it is HIGH.
- **Telemetry (read from code, not the README):** none found in the files read. `package.json` has no analytics,
  error-reporting or licence packages (25 dependencies, 11 dev); the layout has one inline theme script and no external
  script tag; the Dockerfile sets `NEXT_TELEMETRY_DISABLED=1`; no licence check, kill switch or remote flag was found.
  Hosts the code calls: `graph.facebook.com/v21.0`, Meta's media CDN, the operator's own Supabase, `api.openai.com` and
  `api.anthropic.com` (only if AI is configured), any OpenAI-compatible or webhook URL an admin enters (both
  SSRF-checked). `wacrm.tech` appears only as a string fallback for invite links. Caveat: components, `messages/*.json`
  beyond the first part and the automations and flows engines were not read.
- **Security claims, checked where I read the code:** webhook HMAC-SHA256 with `timingSafeEqual`, fail-closed if
  `META_APP_SECRET` is unset — **confirmed in `webhook-signature.ts`**; tokens AES-256-GCM — **confirmed in
  `encryption.ts`**; RLS on `messages`, `conversations`, `contacts`, `whatsapp_config` keyed on `account_id` through
  `is_account_member` — **confirmed in migrations 001, 017, 055**, later migrations unread; the service role bypasses
  RLS and the webhook, automations and flows run on it. The Content-Security-Policy ships **report-only with
  `'unsafe-inline'` and `'unsafe-eval'`**. SECURITY.md promises acknowledgement in 72 hours.

---

## 5. Day to day: what staff reply from

1. **Staff reply from wacrm's web app.** The inbox is responsive (a back button on small screens; the composer's
   action row wraps), so a phone browser works. **No installable PWA**: no manifest, no service worker, no
   apple-touch-icon, no push (no `web-push` or VAPID dependency); notifications are an in-app page and Supabase
   Realtime while a tab is open. A staff member cannot be told "a customer is waiting" when the page is closed.
2. **The 24-hour window is enforced in the UI only.** `message-thread.tsx` takes the last customer message among the
   newest 200 loaded; at 24 hours the composer's text box, send button and attach menus are disabled and a banner reads
   "24-hour session expired. Use a template to re-engage." with a Templates button. **The send route and
   `/api/v1/messages` check nothing**: Meta's refusal comes back as a 502. Templates are synced from Meta and must be
   approved by Meta.
3. **Messages sent from the phone (coexistence echoes) are not handled.** The webhook route switches only on
   `statuses`, `messages`, `contacts`; there is no `smb_message_echoes`, `smb_app_state_sync`, `history`,
   `account_update` or `PARTNER_REMOVED` anywhere I read. `processMessage` always stores `sender_type = 'customer'`.
   If Meta delivers a phone-sent message as a `messages` entry it would be stored as a customer message, raise unread
   and could trigger automations and the AI reply; if it does not, it is missing. (Inference from the code; not tested
   against Meta's payloads.)
4. **Read-only:** no receive-only mode. A `viewer` role disables the composer in the UI and the send route requires
   `agent` on the server; whether an API key with `messages:send` bypasses that is UNKNOWN (`api-context.ts` unread).
   Inbound still runs flows, automations and the AI auto-reply, so a viewer role does not stop outgoing messages.
   The MCP server is read-only unless `WACRM_ENABLE_WRITES` is set.
5. **Multiple numbers:** yes, with limits — the model is one `whatsapp_config` row per **account**; one number belongs
   to one account only (`docs/multi-waba.md`). Three numbers means three wacrm accounts or three Meta apps
   (`META_APP_SECRET` may hold a comma-separated list); whether one account can hold several numbers is UNKNOWN. A
   shared view across the three is not a documented feature.
6. **Team roles vs this app's membership:** wacrm has owner, admin, agent, viewer per account, invited by one-time link
   (`README`; CHANGELOG 0.3.0). This app's membership lives in Firebase (workspace members, owner suspension). The two
   would be **two membership lists** to keep in step.
7. **The four marks vs wacrm's model** (from migration 001 and later columns; not all migrations read): a conversation
   has `status` (`open` / `pending` / `closed`), `assigned_agent_id`, `last_message_text`, `last_message_at`,
   `unread_count`; a contact has notes (`contact_notes`) and tags. *Handled* ≈ `closed` (an inbound message reopens it
   via `reopenClosedConversation`); *put back* ≈ reopening. *Snoozed* has no confirmed counterpart (`pending` carries no
   wake time that I saw — UNKNOWN); *not-a-customer* has none that I saw (a tag could stand in). Messages have no
   direction column: direction is derived from `sender_type` (`customer` / `agent` / `bot`).

---

## 6. What of this app survives

- **Front Desk over wacrm's data.** The Front Desk's inputs are, per conversation, *who wrote last* and *when*, plus
  the key, the name and the account. wacrm holds exactly those (`sender_type`, `created_at`, the contact's phone and
  name) for **every** message the server receives, with no 1,000-chat cap, no "page must be open" and no depth
  problem. Reading it needs either `/api/v1` (Bearer key, scopes `conversations:read`, `messages:read`,
  `contacts:read`; 120 requests a minute per key; conversations and `/conversations/{id}/messages` endpoints) or a
  read-only database role. This app's `core/` (waiting, reply times, business hours, reports, digest, assistant facts)
  would run unchanged on that feed; only the reader changes. **The condition that must hold:** every staff reply is
  sent through wacrm. On the plain route (number deleted from the phone app) that is true by construction; under
  coexistence, a reply typed on the phone is invisible unless echoes are handled, and "waiting" would then be wrong
  in the unsafe direction.
- **Marks and R11.** The shared database makes *who wrote last* the same for everyone; the cross-PC convergence R11
  designs for WhatsApp becomes unnecessary, and the four marks could move to wacrm's status/notes or stay in Firebase.
  Instagram would still need the page reader's convergence.
- **Instagram:** unchanged — still read from the signed-in page (no direction in its store, §R13), or by the official
  API route of §5.9 of the roadmap, which I did not re-read for this note.
- **Google reviews:** unchanged. A reviews channel, never conversation.
- **Reports and the assistant:** the same facts, from a complete record. History back-fill (R9) would be complete from
  the date of the move, not before it.
- **What is lost:** the app that "never sends and never clicks anywhere" — wacrm sends; this app's identity as an
  oversight tool that touches no chat is replaced by a second app that does the talking. The on-device-only privacy
  position (§4). The no-cost position (§1, §3).

---

## 7. A pilot: one branch number on the Cloud API, the others untouched, and back

**Without touching a live number (what I can say works from the docs):** register a *new* number that is not on
WhatsApp yet, or use Meta's free test number, in a Meta for Developers app; deploy wacrm; point the webhook at it;
send and receive. Time: UNKNOWN beyond the steps; the display-name review time and Business Verification are UNKNOWN.
This tests wacrm and the pipeline and loses nothing, but proves nothing about a *migrated* number.

**One live branch number — plain route:** the number must be deleted from WhatsApp first (§2.1): that branch's
WhatsApp Business history is gone and **coming back is UNKNOWN**. The other two numbers are untouched. I cannot call it
reversible.

**One live branch number — coexistence:** officially reversible by Disconnect Account on the phone, **but** it needs a
Solution Partner or Tech Provider to onboard it, which for a single business is UNKNOWN to be available, and the number
loses linked devices (including WhatsApp for Windows, which this business may use), disappearing messages, view-once,
live location and broadcast lists while connected; wacrm cannot mirror phone-sent messages until echoes are built.
What survives a disconnect: UNKNOWN.

**Steps, as the docs give them:** Meta for Developers app → add WhatsApp → portfolio and display name → (coexistence
only: Tech Provider status, Embedded Signup `whatsapp_business_app_onboarding`, Business app ≥ 2.24.17, history-share
approval on the phone) → system-user token with `whatsapp_business_management` and `whatsapp_business_messaging` →
wacrm deployment, webhook callback `/api/whatsapp/webhook`, subscribe to `messages`, `META_APP_SECRET` correct or every
delivery is rejected → templates approved → payment method in USD. **Time:** UNKNOWN for each Meta step.

---

## 8. The project itself

- **Licence:** MIT, "Copyright (c) 2026 Arnas Donauskas" (`LICENSE`; `package.json`; API SPDX "MIT"). CONTRIBUTING asks
  forks to rebrand (name, favicon, wacrm.tech "belong to the upstream project"). MIT sources may be adapted with
  attribution under `AGENTS.md`.
- **Activity (API, 2026-12-07):** created 2026-04-16; last pushed 2026-12-07 10:34 UTC; newest commit on the first page
  2026-12-04; **931 commits**; 20 contributors, **788 by the maintainer** (about 85 percent), 66 by dependabot, 23, 17,
  5; **3,794 stars, 7,586 forks**, 37 watchers; **14 open issues and 28 open PRs**; **no releases**; CHANGELOG's last
  entry is 0.8.1 dated 2026-07-10 while `package.json` says 0.8.0 and commits run to December. Tests exist
  (`vitest run`); CI runs lint, typecheck, test and build on Node 22; `migrations.yml` builds a local database in the
  runner and verifies the schema, needs no secrets and calls nothing but GitHub.
- **Maintainer:** one person in effect. None of the 7 visible open issues has a comment (the latest, a bug, 2026-12-04);
  outside PRs are merged ("#694, #695, #724…" in November). The security contact and commit-author emails use a
  `hostinger.com` domain and the README's recommended host is Hostinger with referral links
  (`REFERRALCODE=WACRMHOST`) — a commercial link between the project and a host, stated, not a defect. No referral link
  in the UI files read. CONTRIBUTING: the template is "not a collaborative product"; feature PRs "belong in your fork".
- **Names:** `wacrm.tech` is the repository's own site and docs. `wacrm.net` is a **separate** Arabic-language
  commercial WhatsApp CRM for Saudi Arabia and the Gulf (claims Tech Provider status, a $45/month "Basic" plan; the
  README says it is a different product). The Chrome extension "WACRM – Ultimate WhatsApp CRM & AI Assistant"
  (Web Store id `lidfinppjpjnnfogaackkgokkfbkekep`, developer site cloodo.com, about 236 users, read via search
  2026-12-07, *second-hand*) and "WACRM Pro" are other products; I found no link between either and the repository.
  Anything labelled WACRM in a store is not this project unless it points at `ArnasDon/wacrm`.
- **Verifiable security claims:** see §4. Not verifiable by me: RLS in the migrations I did not read (all but 001, 017 and 055); the Hostinger
  relationship's effect on defaults.
- **Fit to this business's rules:** a sending CRM (the opposite of "it reads; the owner replies"), no read-only mode,
  AI that assumes a cloud key, one number per account, no phone-echo handling, no PWA or push. It is a competent,
  tested, MIT-licensed base, but this business would be running someone's product, with the maintainer's priorities.

---

## 9. Options and their trade-offs (none is recommended here)

**A. Stay on the phones and finish the R9–R13 programme.** Keeps every hard constraint as written (no recurring cost, no
oversight data off the machine, no new vendor). Remains a page reader: depends on WhatsApp Web's page, on a PC being
open for reads (R14's own motive), on the 1,000-chat cap on one account, and on the pause R11 sits under. Cost: nothing
new, plus the R9–R13 build and the unmeasured depth question (Q15). Reversible: yes.

**B. Move all three numbers to the Cloud API with wacrm.** Complete, always-on record; no scraper; the stale-read class
of problem is gone for WhatsApp. Costs: about **$6–125 a month** to Meta in dollars (§1.4), hosting that is not shown to
be free and safe (§3), a database holding every message (§4), Business Verification and display-name approvals of
unknown duration (§2.3), the number's history and linked devices lost on the plain route (§2.1) or an onboarding route
this business may not have (§2.2), a changed privacy promise and wording, and a second membership system. Staff change
from their phones to a web inbox with no push. Reversibility: poor on the plain route; UNKNOWN on coexistence.

**C. Pilot one number (a new or test number first, then one branch).** Learns the webhook, templates, display-name
timing, cost and whether staff will reply from the web inbox, without risking history on the other two. A new-number
pilot costs almost nothing and proves less; a live-number pilot proves the real thing and is not clearly reversible.
Leaves R11 paused or restarts it depending on what the pilot shows. Needs Meta app setup and a USD payment card.

**D. Instagram (and Messenger)-only on an official API, WhatsApp stays on the phones.** Instagram has no direction in
its page store and is the channel R13's sticky rule exists for, so it has the most to gain; no WhatsApp numbers move;
the privacy and cost questions apply to a smaller volume. Per the task's reference to §5.9; I did not re-read that
section's facts for this note, so its terms are not stated here.

**E. wacrm for sending, this app for oversight only.** The app remains read-only and would read wacrm's database or
`/api/v1`; everything in B applies to the WhatsApp side, plus the dependency that every reply goes through wacrm.

**What would change the shape of the choice, and what I could not close:** whether Meta lets a **single business**
use coexistence for its own number and whether **Pakistan** is supported (§2.2); the volume tiers for Pakistan; the
number of staff messages per customer (§1.4); whether Supabase counts webhook traffic as activity; how long
Business Verification and display-name review take for this business; and whether wacrm's `/api/v1` key bypasses
the viewer role.

---

## Sources (all read 2026-12-07)

Meta: developers.facebook.com `/documentation/business-messaging/whatsapp/pricing` (and its USD list rates file),
`/docs/whatsapp/pricing/updates-to-pricing`, `/whatsapp/embedded-signup/onboarding-business-app-users`,
`/docs/whatsapp/embedded-signup`, `/docs/whatsapp/cloud-api/phone-numbers`, `/whatsapp/messaging-limits`,
`/whatsapp/display-names`, `/docs/whatsapp/overview/business-accounts`, `/docs/development/release/business-verification`,
`/whatsapp/solution-providers/get-started-for-tech-providers`, `/docs/whatsapp/cloud-api/guides/set-up-webhooks`;
whatsappbusiness.com `/products/platform-pricing/`. Hosting: supabase.com/pricing, vercel.com/legal/terms,
vercel.com/docs/limits/fair-use-guidelines, developers.cloudflare.com (Workers pricing, Tunnel), render.com/docs/free,
railway.com/pricing, docs.fly.io/about/pricing. wacrm: github.com/ArnasDon/wacrm and raw files named in §§3–8;
api.github.com/repos/ArnasDon/wacrm (repository, commits, contributors, issues, releases, contents); wacrm.tech/docs/
architecture; wacrm.net. Second-hand: ProPakistani 2026-09-15, Gupshup changelog (October 2026), Sleekflow and
Salesforce rate-card pages, the Chrome Web Store listing above. Owner data: `history.json`, `response-times.json`,
`config.json` in the app's data folder (counts only), 2026-12-07 20:33 +05:00; script `volumes.ps1` in the session
scratchpad.
