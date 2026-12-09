// The WhatsApp read cap: today's screens beside the proposal. Built on the Front Desk render library
// (../v6-front-desk/lib.js: shell, the line, icons, theme), with the same labels the app uses today.
//
// Invented figures, the owner's own account and location names (as in every Front Desk board):
//   F-11 WhatsApp     cap 1,000 · inbox holds 1,412 customer chats · 8 waiting now · 61 in backlog
//   DHA-2 WhatsApp    553 chats, all read · 6 waiting
//   Men DHA-2 WhatsApp 363 chats, all read · 4 waiting
// "Today" is the app as built in v6/ui today, not the 2026-09 render: where the two differ, the built one wins.

const CAP = 1000, HELD = 1412, BEYOND = HELD - CAP;
const n = (v) => v.toLocaleString('en-GB');
const more = (s = 16) => `<svg width="${s}" height="${s}" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><circle cx="3.5" cy="8" r="1.1" fill="currentColor"/><circle cx="8" cy="8" r="1.1" fill="currentColor"/><circle cx="12.5" cy="8" r="1.1" fill="currentColor"/></svg>`;

// The shell at either width. 1440 × 900 is what the app opens at; 1100 × 700 is the smallest the window goes
// (main.ts sets minWidth 1100, minHeight 700). The app has no phone layout, so these two are the widths.
const SIZES = { desk: [1440, 900], narrow: [1100, 700] };
function shell(o, inner, w) {
  const [W, H] = SIZES[w];
  return app(o, inner).replace('<div class="app">', `<div class="app" style="width:${W}px;height:${H}px">`);
}
const cell = (kind, stateText, dot, body) => `<div class="cell ${kind}"><span class="state"><i style="background:${dot}"></i>${stateText}</span>${body}</div>`;
const btn = (icon, label, kind = '') => `<button class="btn ${kind}">${icon ? ic(icon, 14) : ''}${label}</button>`;
const capNote = `<p>Read stopped at ${n(CAP)} chats. The ${n(BEYOND)} oldest conversations are not counted.</p>`;

// The week chart from the Front Desk "One account, in figures" board, copied rather than loaded: that file also
// registers its own boards, which this page does not want.
const DAYS7 = [['Thu', 12], ['Fri', 10], ['Sat', 19], ['Sun', 9], ['Mon', 16], ['Tue', 10], ['Wed', 11]];
function dayChart() {
  const w = 700, h = 250, pl = 36, pb = 28, pt = 16, max = 25;
  const y = (v) => pt + (h - pt - pb) * (1 - v / max);
  const bw = 54, gap = (w - pl - DAYS7.length * bw) / DAYS7.length;
  const grid = [0, 5, 10, 15, 20, 25].map((v) => `<line x1="${pl}" x2="${w}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)" stroke-width="1"/><text x="${pl - 8}" y="${y(v) + 4}" text-anchor="end" font-size="11" fill="var(--ink-3)">${v}</text>`).join('');
  const bars = DAYS7.map(([d, m], i) => {
    const bx = pl + gap / 2 + i * (bw + gap), over = m > TARGET;
    return `<path d="M${bx},${y(0)} V${y(m) + 4} q0,-4 4,-4 h${bw - 8} q4,0 4,4 V${y(0)} z" fill="${over ? 'var(--m-late)' : 'var(--m-ok)'}"/>
      <text x="${bx + bw / 2}" y="${y(m) - 7}" text-anchor="middle" font-size="12" font-weight="600" fill="${over ? 'var(--late)' : 'var(--ink)'}">${m}</text>
      <text x="${bx + bw / 2}" y="${h - 8}" text-anchor="middle" font-size="12" fill="var(--ink-2)">${d}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="Median first reply per day against the 15 minute target">${grid}${bars}
    <line x1="${pl}" x2="${w}" y1="${y(TARGET)}" y2="${y(TARGET)}" stroke="var(--ink)" stroke-width="2"/>
    <text x="${w - 4}" y="${y(TARGET) - 7}" text-anchor="end" font-size="11.5" font-weight="600" fill="var(--ink)">Target 15 min</text></svg>`;
}

const pairs = [];

// ---- 1. The line ------------------------------------------------------------------------------------
{
  const headline = (extra) => `<div class="headline"><div><h1>${PEOPLE.length} customers are waiting</h1>
      <p><b class="late">${late} are past your ${TARGET}-minute target</b>, ${due} more pass it in the next five minutes. Today 82% of measured replies were within target, with a median first reply of 11 minutes.${extra}</p></div>
      <div class="actions">${btn('refresh', 'Read now')}</div></div>`;
  const body = (w, extra) => `<main class="main">${headline(extra)}
    <div style="${w === 'narrow' ? 'zoom:.76' : ''}">${theLine({ selected: 'Sara M.' })}</div>
    <div class="work"><div class="qhead"><strong>Longest wait first</strong><span>${PEOPLE.length} customers</span>
      <span class="keys"><kbd>J</kbd><kbd>K</kbd> move <kbd>Enter</kbd> open chat <kbd>H</kbd> handled <kbd>S</kbd> snooze 1 hour</span></div>
      <div class="queue">${PEOPLE.slice(0, w === 'narrow' ? 3 : 5).map((p) => row(p, { sel: p.name === 'Sara M.' })).join('')}</div></div>
  </main>`;
  pairs.push({
    id: 'line', title: 'The line',
    note: 'The one place everyone looks. Today nothing on it says that F-11 WhatsApp is read only as far as its limit. The proposal adds one sentence to the headline, in ink, after the figures that are right: it names the account, the limit, and what is missing. Nothing on the track changes, because colour means lateness and nothing else.',
    today: (w) => shell({ active: 'line', needs: 1 }, body(w, ''), w),
    proposed: (w) => shell({ active: 'line', needs: 2 }, body(w, ` <b style="white-space:nowrap">F-11 WhatsApp</b> is read up to ${n(CAP)} chats, so its ${n(BEYOND)} oldest conversations are not on this line.`), w),
  });
}

// ---- 2. Accounts, as one grid ----------------------------------------------------------------------
{
  const grid = (f11) => `<div class="board-grid">
      <div class="bg-h" style="border-right:0"></div>
      <div class="bg-h" style="border-left:1px solid var(--line)">${ic('chat', 15)}WhatsApp</div>
      <div class="bg-h" style="border-left:1px solid var(--line)">${ic('ig', 15)}Instagram</div>
      <div class="bg-h" style="border-left:1px solid var(--line)">${ic('star', 15)}Google reviews</div>
      <div class="bg-loc"><b>F-11</b><span>9 waiting</span></div>
      ${f11}
      ${cell('', 'Reading', 'var(--m-ok)', `<span class="big num">1<small>waiting</small></span><div style="display:flex;gap:6px;flex-wrap:wrap">${btn('open', 'Open page')}${btn('', 'Figures', 'quiet')}${btn('', 'Edit', 'quiet')}</div>`)}
      ${cell('off', 'Open, no figures', 'var(--line-2)', `<p>This channel has no reader yet, so it shows no figures rather than zeroes.</p><div style="display:flex;gap:6px">${btn('open', 'Open page')}${btn('', 'Edit', 'quiet')}</div>`)}
      <div class="bg-loc"><b>DHA-2</b><span>6 waiting</span></div>
      ${cell('', 'Reading', 'var(--m-ok)', `<span class="big num">6<small>waiting</small></span><div style="display:flex;gap:6px;flex-wrap:wrap">${btn('open', 'Open page')}${btn('', 'Figures', 'quiet')}${btn('', 'Edit', 'quiet')}</div>`)}
      ${cell('warn', 'Sign in needed', 'var(--m-due)', `<p>The page is asking for a login, so its customers are not being counted.</p><div style="display:flex;gap:6px;flex-wrap:wrap">${btn('qr', 'Sign in', 'primary')}${btn('', 'What happened', 'quiet')}${btn('', 'Edit', 'quiet')}</div>`)}
      ${cell('off', 'Open, no figures', 'var(--line-2)', `<p>This channel has no reader yet, so it shows no figures rather than zeroes.</p><div style="display:flex;gap:6px">${btn('open', 'Open page')}${btn('', 'Edit', 'quiet')}</div>`)}
      <div class="bg-loc"><b>Men DHA-2</b><span>4 waiting</span></div>
      ${cell('', 'Reading', 'var(--m-ok)', `<span class="big num">4<small>waiting</small></span><div style="display:flex;gap:6px;flex-wrap:wrap">${btn('open', 'Open page')}${btn('', 'Figures', 'quiet')}${btn('', 'Edit', 'quiet')}</div>`)}
      ${cell('', 'Reading', 'var(--m-ok)', `<span class="big num">0<small>waiting</small></span><div style="display:flex;gap:6px;flex-wrap:wrap">${btn('open', 'Open page')}${btn('', 'Figures', 'quiet')}${btn('', 'Edit', 'quiet')}</div>`)}
      ${cell('off', 'Open, no figures', 'var(--line-2)', `<p>This channel has no reader yet, so it shows no figures rather than zeroes.</p><div style="display:flex;gap:6px">${btn('open', 'Open page')}${btn('', 'Edit', 'quiet')}</div>`)}
    </div>
    <div class="readers">
      <div class="reader">${ic('chat', 18)}<span><b>WhatsApp reader</b><br><span class="sub" style="font-size:12.5px;color:var(--ink-2)">148 good reads since the app started</span></span><span class="chip ok">${ic('check', 12)}Healthy</span></div>
      <div class="reader">${ic('ig', 18)}<span><b>Instagram reader</b><br><span class="sub" style="font-size:12.5px;color:var(--ink-2)">146 good reads since the app started</span></span><span class="chip ok">${ic('check', 12)}Healthy</span></div>
    </div>`;
  const head = (needs) => `<div class="headline"><div><h1>Accounts</h1><p>9 accounts at 3 locations. <b>5 reading</b>, <b class="late">1 need signing in</b>, 3 with no reader yet.</p></div>
      <div class="actions">${btn('refresh', 'Read all now')}${btn('users', 'Add an account', 'primary')}</div></div>`;
  const f11Today = cell('', 'Reading', 'var(--m-ok)', `<span class="big num">8<small>waiting</small></span><div style="display:flex;gap:6px;flex-wrap:wrap">${btn('open', 'Open page')}${btn('', 'Figures', 'quiet')}${btn('', 'Edit', 'quiet')}</div>`);
  const f11Proposed = cell('', 'Reading', 'var(--m-ok)', `<span class="big num">8<small>waiting</small></span>${capNote}<div style="display:flex;gap:6px;flex-wrap:wrap">${btn('open', 'Open page')}${btn('', 'Figures', 'quiet')}${btn('', 'Edit', 'quiet')}</div>`);
  pairs.push({
    id: 'accounts', title: 'Accounts, as one grid',
    note: 'The F-11 WhatsApp cell reads “8 waiting” whether the inbox held 1,000 chats or 1,412. The proposal adds one line under the number, in the slot the other cells already use for their own explanation. The state stays “Reading” and the dot stays green: the reader is working, it was simply told to stop. The reader line at the bottom does not change, because the cap is an account’s setting, not a channel’s health.',
    today: (w) => shell({ active: 'accounts', needs: 1 }, `<main class="main">${head(1)}${grid(f11Today)}</main>`, w),
    proposed: (w) => shell({ active: 'accounts', needs: 2 }, `<main class="main">${head(2)}${grid(f11Proposed)}</main>`, w),
  });
}

// ---- 3. One account, in figures ---------------------------------------------------------------------
{
  const facts = (chatsUnit, chatsNote) => `<div class="facts">
      <div class="fact"><span>Waiting now</span><b class="num">8<small>customers</small></b><em style="color:var(--late)">5 past the 15-minute target</em></div>
      <div class="fact"><span>First reply</span><b class="num">11<small>min median</small></b><em style="color:var(--ok)">314 replies measured</em></div>
      <div class="fact"><span>Within target</span><b class="num">74<small>%</small></b><em style="color:var(--due)">Target is 15 minutes</em></div>
      <div class="fact"><span>Chats read</span><b class="num">${n(CAP)}<small>${chatsUnit}</small></b><em style="color:var(--ink-3)">${chatsNote}</em></div>
    </div>`;
  const check = (tone, icon, title, detail) => `<div class="check"><span style="color:var(--${tone})">${icon}</span><span><b>${title}</b><span>${detail}</span></span></div>`;
  const chart = `<div class="panel"><h3>First reply, last 7 days</h3><p style="margin:-4px 0 6px;font-size:12.5px;color:var(--ink-2)">Median minutes per day, opening hours only, against the 15-minute target.</p>${dayChart()}</div>`;
  const page = (w, chatsUnit, chatsNote, checks) => `<main class="main">
    <div class="headline"><div><h1>F-11 WhatsApp</h1><p>Depilex F-11 · signed in on this PC · read 20 s ago</p></div>
      <div class="actions">${btn('open', 'Open page')}${btn('refresh', 'Read now')}${btn('sleep', 'Sleep', 'quiet')}${btn('', 'Reading record', 'quiet')}${btn('', 'Edit', 'quiet')}</div></div>
    ${facts(chatsUnit, chatsNote)}
    <div class="two" style="${w === 'narrow' ? 'grid-template-columns:minmax(0,1fr) 340px' : ''}">
      ${chart}
      <div class="panel"><h3>Is it being read?</h3><div class="checks">${checks}</div></div>
    </div>
  </main>`;
  const todayChecks = check('ok', ic('check', 16), 'Signed in on this PC', 'The login is kept in this account\'s own session and survives a restart.')
    + check('ok', ic('check', 16), 'Reader working', `${CAP} chats in the last read · read 20 s ago`)
    + check('ok', ic('check', 16), 'Awake', 'The page stays open so the numbers keep moving.');
  const proposedChecks = check('ok', ic('check', 16), 'Signed in on this PC', 'The login is kept in this account\'s own session and survives a restart.')
    + check('ok', ic('check', 16), 'Reader working', `${n(CAP)} chats in the last read, the most one read takes · read 20 s ago`)
    + check('ink-2', more(16), 'Read stopped at its limit', `The inbox holds ${n(HELD)} chats; the read took the newest ${n(CAP)}. The ${n(BEYOND)} oldest are not counted: not waiting, not backlog, not in reports. Raise <b style="display:inline">Chats each WhatsApp read takes in</b> under Settings › Reading.`)
    + check('ok', ic('check', 16), 'Awake', 'The page stays open so the numbers keep moving.');
  pairs.push({
    id: 'account', title: 'One account, in figures',
    note: 'Today the fourth figure says “1,000 in the last read” and the panel says “Reader working · 1000 chats in the last read”, which is true and not enough. The proposal makes the figure “1,000 of 1,412” and adds a fourth line to the panel, in ink with the three-dot mark, that says what is missing and where the setting is. The three green checks stay green: nothing here is late.',
    today: (w) => shell({ active: 'accounts', scope: 'F-11', needs: 1 }, page(w, 'in the last read', 'read 20 s ago', todayChecks), w),
    // At 1100 the tile's first line is "1,000 of 1,412" and the second carries the rest (Design, 2026-11-07).
    proposed: (w) => shell({ active: 'accounts', scope: 'F-11', needs: 2 }, w === 'narrow'
      ? page(w, `of ${n(HELD)}`, 'in the last read · stopped at the limit set in Settings', proposedChecks)
      : page(w, `of ${n(HELD)} in the last read`, 'Stopped at the limit set in Settings', proposedChecks), w),
  });
}

// ---- 4. Needs you -----------------------------------------------------------------------------------
{
  const under = (w) => `<main class="main">
    <div class="headline"><div><h1>${PEOPLE.length} customers are waiting</h1><p><b class="late">${late} are past your ${TARGET}-minute target</b>, ${due} more pass it in the next five minutes.</p></div></div>
    <div style="${w === 'narrow' ? 'zoom:.76' : ''}">${theLine()}</div>
  </main>`;
  const signIn = `<h4>Sign in again</h4>
      <div class="todo"><span style="color:var(--due)">${ic('lock', 18)}</span><span><b>DHA-2 Instagram</b><span>Asked for the password. Its customers are not being counted until then.</span></span>${btn('', 'Sign in', 'primary')}</div>`;
  const nothing = `<div class="todo" style="grid-template-columns:22px 1fr"><span style="color:var(--ok)">${ic('check', 18)}</span><span><b>Nothing needs you</b><span>Every account is signed in and every reader is working.</span></span></div>`;
  const reading = `<h4>Read limit</h4>
      <div class="todo"><span style="color:var(--ink-2)">${more(18)}</span><span><b><span style="white-space:nowrap">F-11 WhatsApp</span>: read stopped at ${n(CAP)}</b><span>Its inbox holds ${n(HELD)}. The ${n(BEYOND)} oldest conversations are not counted anywhere until the limit is raised.</span></span>${btn('', 'Settings')}</div>`;
  const drawer = (inner) => `<div class="scrim"></div><aside class="drawer" aria-label="Needs you"><h3>Needs you</h3>${inner}</aside>`;
  pairs.push({
    id: 'needs', title: 'Needs you',
    note: 'Needs you is where the app keeps its own problems apart from the customers, so this is where a read that stops short belongs: the app cannot fix it, the owner can, in Settings. A third heading, “Reading”, sits under the sign-ins. The three-dot mark is ink, not a colour. The title-bar count goes from 1 to 2.',
    today: (w) => `<div style="position:relative">${shell({ active: 'line', needsOpen: true, needs: 1 }, under(w), w)}${drawer(signIn)}</div>`,
    proposed: (w) => `<div style="position:relative">${shell({ active: 'line', needsOpen: true, needs: 2 }, under(w), w)}${drawer(signIn + reading)}</div>`,
  });
}

// ---- 5. Reading record ------------------------------------------------------------------------------
{
  const tl = (t, tone, title, detail) => `<div class="tl-row"><time>${t}</time><i style="${tone ? `border-color:var(--m-${tone})` : ''}"></i><div><b>${title}</b><span class="sub">${detail}</span></div></div>`;
  const page = (rows) => `<main class="main">
    <div class="headline"><div><h1>F-11 WhatsApp is signed in</h1><p>It is being read as usual. Below is what its reads have been doing, kept so that a lost login can be explained rather than guessed at.</p></div>
      <div class="actions">${btn('open', 'Open the page', 'primary')}</div></div>
    <div class="grid2" style="grid-template-columns:minmax(0,1.3fr) minmax(0,1fr)">
      <div class="panel"><h3>What its reads have been doing</h3><p class="sub" style="margin:-4px 0 10px;font-size:12.5px;color:var(--ink-2)">Outcomes and counts only: no customer names, numbers or messages are kept here.</p><div class="tl-wrap"><div class="tl">${rows}</div></div></div>
      <div style="display:grid;gap:16px;align-content:start"><div class="panel"><h3>Where the login lives</h3><p class="sub" style="margin:0;font-size:13px;color:var(--ink-2)">In this account’s own session on this PC. It is never copied to the workspace or to another PC.</p></div></div>
    </div>
  </main>`;
  const todayRows = tl('9:02 am', '', 'Page opened', 'The account’s page was opened so it could be read.')
    + tl('9:03 am', 'due', 'Not ready, 2 times', 'The page was signed in, but its own data had not been built yet.')
    + tl('2:30 pm', 'ok', '318 good reads', 'The last saw 1000 chats read, 8 waiting.');
  const proposedRows = tl('9:02 am', '', 'Page opened', 'The account’s page was opened so it could be read.')
    + tl('9:03 am', 'due', 'Not ready, 2 times', 'The page was signed in, but its own data had not been built yet.')
    + tl('11:40 am', 'ok', '104 good reads', 'The last saw 998 chats read, 7 waiting.')
    + tl('2:30 pm', 'ok', '214 good reads, all stopped at the limit', `The last saw ${n(CAP)} of ${n(HELD)} chats read, 8 waiting.`);
  pairs.push({
    id: 'record', title: 'Reading record',
    note: 'The record each account keeps of its reads (counts and outcomes, nothing a customer wrote). Today a run of reads collapses to “318 good reads · the last saw 1000 chats read, 8 waiting”. The proposal keeps the collapse and adds the stop to the title and the inbox size to the detail, so a read that hit the limit never reads as one that reached the end. The same words go to app.log, as counts.',
    today: (w) => shell({ active: 'accounts', scope: 'F-11', needs: 1 }, page(todayRows), w),
    proposed: (w) => shell({ active: 'accounts', scope: 'F-11', needs: 2 }, page(proposedRows), w),
  });
}

// ---- 6. Settings › Reading -----------------------------------------------------------------------------
{
  const stabs = `<nav class="stabs">${['Look and reading', 'Opening hours', 'Notifications', 'Assistant', 'Workspace', 'Privacy', 'About'].map((t) => `<button aria-current="${t === 'Look and reading' ? 'page' : 'false'}">${t}</button>`).join('')}</nav>`;
  const srow = (title, detail, control) => `<div class="srow"><span><b>${title}</b><span>${detail}</span></span>${control}</div>`;
  const stepper = (v) => `<div class="stepper"><button>−</button><span class="num">${v}</span><button>+</button></div>`;
  const capRow = (extra) => srow('Chats each WhatsApp read takes in',
    `How far back a read looks. Higher sees older conversations and costs a little more time on every pass; Instagram has no such number, because its page holds only the top threads of Primary.${extra}`,
    stepper(`${n(CAP)} chats`));
  const page = (w, extra) => `<main class="main">
    <div class="headline"><div><h1>Settings</h1><p>Kept on this PC.</p></div></div>
    <div class="settings" style="${w === 'narrow' ? 'grid-template-columns:180px minmax(0,1fr)' : ''}">${stabs}
      <div style="display:grid;gap:26px">
        <div class="sgroup"><h3>Reading</h3>
          <div class="panel" style="padding:0">
            ${srow('Reply target', 'A customer waiting longer than this is past target. Counted in opening hours.', stepper('15 min'))}
            ${srow('Read each account every', 'Reading is quiet and never opens a chat.', stepper('1 min'))}
            ${srow('Backlog after', 'Waiting longer than this is counted as backlog and reported separately, never hidden.', stepper('7 days'))}
            ${capRow(extra)}
            ${srow('Leave out chats that ended themselves', 'A last message like “ok thanks” is not someone waiting.', '<span class="toggle"></span>')}
          </div></div>
      </div>
    </div>
  </main>`;
  pairs.push({
    id: 'settings', title: 'Settings: Reading',
    note: 'The setting already exists, with 1,000 chosen and 1,500 one step to the right, so the owner’s “one pass at 1,500” is a click, not a build. What is missing is the reason to click: the row never says that an account has hit the number. The proposal adds one sentence to the row’s own description, present only while some account is capped.',
    today: (w) => shell({ active: 'settings', needs: 1 }, page(w, ''), w),
    proposed: (w) => shell({ active: 'settings', needs: 2 }, page(w, ` <b style="display:inline;font-size:12.5px;white-space:nowrap">F-11 WhatsApp</b> reached this limit on its last read: its inbox holds ${n(HELD)} chats, so one step up would take all of them in.`), w),
  });
}
