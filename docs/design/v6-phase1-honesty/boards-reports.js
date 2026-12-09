// Phase 1, boards 10 to 15: Reports (overview, reply times), what this PC covers (and the support report), the
// morning digest after a gap, R10's chart labels, and R5's title bar. Same scene as boards-line.js:
// Friday 12:32 pm, this PC last read on Tuesday 6:10 pm. The last 7 days, as this PC saw them:
//   Sat recorded · Sun recorded · Mon partly (35 min watched) · Tue recorded · Wed not recorded · Thu not recorded · Fri partly (30 min so far)

const DAYS = ['Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
const STATES = ['ok', 'ok', 'part', 'ok', 'none', 'none', 'part'];
const reportsNav = (active) => `<div style="display:flex;gap:14px;align-items:center"><div class="seg">${['Overview', 'Reply times', 'Backlog and reopened', 'Weekly report'].map((t) => `<button aria-pressed="${t === active}">${t}</button>`).join('')}</div>
  <div style="margin-left:auto;display:flex;gap:8px"><div class="seg"><button>Today</button><button aria-pressed="true">7 days</button><button>30 days</button></div><button class="btn">${ic('export', 14)}Export</button></div></div>`;
const coverBar = (html, right = '') => `<div class="cover">${ic('clock', 16)}<span>${html}</span>${right}</div>`;
const REPORT_O = (extra = {}) => ({ active: 'reports', badge: '3+', counts: COUNTS_GAP, fresh: FRESH_GAP, needs: 0, ...extra });
const REPORT_T = { active: 'reports', badge: 13, counts: COUNTS_TODAY, fresh: FRESH_TODAY, needs: 1 };
const ser = (z) => [
  { label: 'Men DHA-2', values: z ? [90, 92, 84, 91, null, null, 88] : [90, 92, 84, 91, null, null, 88], nudge: 0 },
  { label: 'DHA-2', values: [82, 85, 70, 80, null, null, 75], dash: '6 4' },
  { label: 'F-11', values: [74, 78, 60, 70, null, null, 66], dash: '1.5 3.5', width: 2.4 },
];

// ---- 10. Reports overview after a gap ----------------------------------------------------------------------------------------------
{
  const todayPage = (w) => `<main class="main" style="gap:16px">
    ${head('Last 7 days: 61% answered on time', 'A bad week: 61% of first replies were within target, and customers who wrote were 41% fewer than the week before.')}
    ${reportsNav('Overview')}
    ${tiles([['Answered on time', 61, '%', '12 points down', 'late'], ['Median first reply', 12, 'min', '1 min slower', 'due'], ['Customers who wrote', 212, '', '41% fewer', 'late'], ['Days recorded', '7 of 7', '', '', 'ink-3']])}
    <div class="grid2" style="grid-template-columns:minmax(0,1.1fr) minmax(0,1fr)">
      <div class="panel"><h3>Answered on time, by location, day by day</h3>${gapLine({ labels: DAYS, states: STATES, series: ser(), mode: 'today', w: 700, h: w === 'narrow' ? 220 : 260 })}</div>
      <div class="panel"><h3>Median first reply, by day</h3><p class="sub" style="margin:-4px 0 6px">Minutes, against the 15-minute target.</p>${dayBars({ mode: 'today', max: 25, w: 600, h: w === 'narrow' ? 200 : 240, days: [{ d: 'Sat', v: 14, state: 'ok' }, { d: 'Sun', v: 9, state: 'ok' }, { d: 'Mon', v: 18, state: 'ok' }, { d: 'Tue', v: 12, state: 'ok' }, { d: 'Wed', v: 0, state: 'ok' }, { d: 'Thu', v: 0, state: 'ok' }, { d: 'Fri', v: 16, state: 'ok' }] })}</div>
    </div></main>`;
  const proposedPage = (w) => `<main class="main" style="gap:16px">
    ${head('Last 7 days: 61% answered on time', 'Of the 3 recorded days, 61% of first replies were within target. Wednesday and Thursday were not recorded, and Monday and Friday only in part, so this is not the whole week.')}
    ${reportsNav('Overview')}
    ${coverBar('<b>Recorded 3 of 7 days</b> on this PC: Sat, Sun, Tue. Partly: Mon 35 min, Fri 30 min. Not recorded: Wed, Thu. All 5 accounts, opening hours 11 am to 9 pm.', `<a style="font-weight:600;color:var(--ink);white-space:nowrap">What this covers</a>`)}
    ${tiles([['Answered on time', 61, '%', 'of the 3 recorded days', 'ink-3'], ['Median first reply', 12, 'min', 'in opening hours · 3 recorded days', 'ink-3'], ['Customers who wrote', 212, '', 'Not comparable with last week: recorded 5 of 7 days', 'ink-3'], ['Days recorded', '3 of 7', '', '2 more in part', 'ink-3']])}
    <div class="grid2" style="grid-template-columns:minmax(0,1.1fr) minmax(0,1fr)">
      <div class="panel"><h3>Answered on time, by location, day by day</h3>${gapLine({ labels: DAYS, states: STATES, series: ser(), mode: 'proposed', w: 700, h: w === 'narrow' ? 220 : 260 })}<p class="sub" style="margin:2px 0 0">Gaps are days this PC did not record. * partly recorded.</p></div>
      <div class="panel"><h3>Median first reply, by day</h3><p class="sub" style="margin:-4px 0 6px">Minutes, against the 15-minute target.</p>${dayBars({ mode: 'proposed', max: 25, w: 600, h: w === 'narrow' ? 200 : 240, days: [{ d: 'Sat', v: 14, state: 'ok' }, { d: 'Sun', v: 9, state: 'ok' }, { d: 'Mon', v: 18, state: 'part', note: '35 min' }, { d: 'Tue', v: 12, state: 'ok' }, { d: 'Wed', state: 'none' }, { d: 'Thu', state: 'none' }, { d: 'Fri', v: 16, state: 'part', note: '30 min' }] })}</div>
    </div></main>`;
  pairs.push({
    id: 'reports-overview', title: 'Reports after a gap: which days were recorded',
    note: 'The app is not on all day, so a week of Reports contains days nobody watched. Today those days are plotted at 0% and 0 minutes, “Days recorded” counts every calendar day (7 of 7), the headline reads as a bad week, and “41% fewer customers” compares a half-recorded week with a full one. The proposal has three states for a day: recorded (watched at least an hour of opening hours), partly recorded (hatched, with its minutes, and not counted as recorded), and not recorded (dimmed and labelled, with no figure). The headline says “of the 3 recorded days”, a line under the tabs names what is covered, and a week-on-week arrow appears only when both weeks have the same coverage.',
    today: (w) => shell(T(REPORT_T), todayPage(w), w),
    proposed: (w) => shell(REPORT_O(), proposedPage(w), w),
  });
}

// ---- 11. Reply times: opening hours, closers, Instagram -----------------------------------------------------------------------------
{
  const todayB = [['0–5', 164], ['5–10', 131], ['10–15', 88], ['15–30', 57], ['30–60', 29], ['1–2 h', 11], ['2 h +', 6]];
  const propB = [['0–5', 62], ['5–10', 48], ['10–15', 29], ['15–30', 24], ['30–60', 11], ['1–2 h', 3], ['2 h +', 1]];
  const tAcct = [['F-11 WhatsApp', 188, 13, 77, 41, 'late'], ['F-11 Instagram', 36, 22, 61, 95, 'late'], ['DHA-2 WhatsApp', 152, 12, 83, 38, 'due'], ['DHA-2 Instagram', 29, 16, 72, 70, 'late'], ['Men DHA-2 WhatsApp', 81, 7, 92, 19, 'ok']];
  const pAcct = [['F-11 WhatsApp', 79, 11, 81, 34, 'due'], ['F-11 Instagram'], ['DHA-2 WhatsApp', 64, 10, 86, 30, 'due'], ['DHA-2 Instagram'], ['Men DHA-2 WhatsApp', 35, 6, 94, 15, 'ok']];
  const tbl = (rows, prop) => `<table class="table"><thead><tr><th>Account</th><th class="r">Replies</th><th class="r">Median</th><th class="r">On time</th><th class="r">Slowest 1 in 10</th></tr></thead><tbody>${rows.map(([a, n, med, on, p90, tone]) => (n === undefined
    ? `<tr><td><b style="font-weight:600">${a}</b></td><td colspan="4" class="r dim" style="font-size:12.5px">Not measured</td></tr>`
    : `<tr><td><b style="font-weight:600">${a}</b></td><td class="r">${n}</td><td class="r">${med} min</td><td class="r ${tone}">${on}%</td><td class="r ${p90 > 30 ? 'late' : ''}">${p90} min</td></tr>`)).join('')}</tbody></table>`;
  const page = (w, prop) => `<main class="main" style="gap:16px">
    ${prop ? head('Most replies are quick. The slow ones are slow.', 'Of the 3 recorded days, the median first reply was <b>11 min</b> and the slowest one in ten took <b class="late">29 min or more</b>. Instagram replies are not measured.') : head('Most replies are quick. The slow ones are very slow.', 'Median first reply <b>11 min</b>, but the slowest one in ten took <b class="late">28 min or more</b>. Instagram is slower than WhatsApp at every location.')}
    ${reportsNav('Reply times')}
    ${prop ? coverBar('<b>Recorded 3 of 7 days</b>: Sat, Sun, Tue. Timed in opening hours (11 am to 9 pm), closing messages such as “ok thanks” not counted. <b>41 replies on Sat were measured before 6.4</b> by the old rule (wall-clock minutes, closers counted), kept and not in Today.', '') : ''}
    <div class="grid2" style="grid-template-columns:minmax(0,1fr) minmax(0,1fr)">
      <div class="panel"><h3>First replies by how long they took</h3><p class="sub" style="margin:-4px 0 6px">${prop ? '178 first replies on the 3 recorded days, counted in opening hours' : '486 replies in the last 7 days'}</p>${histo({ buckets: prop ? propB : todayB, targetAt: 3, max: prop ? 72 : 180, h: w === 'narrow' ? 200 : 230 })}</div>
      <div class="panel" style="padding:0;overflow:hidden"><div style="padding:14px 18px 4px"><h3 style="margin:0">By account</h3></div>${tbl(prop ? pAcct : tAcct, prop)}
        <div style="padding:12px 18px;border-top:1px solid var(--line)" class="sub">${prop ? 'Instagram does not show who wrote last, so its replies cannot be timed. WhatsApp only.' : 'Replies are measured going forward from what the app sees happen. Opening hours and holidays pause the clock.'}</div></div>
    </div></main>`;
  pairs.push({
    id: 'reply-times', title: 'Reply times: what is timed, and what is not',
    note: 'Three claims on the Reply times tab are not true today. The subtitle says opening hours pause the clock, but reply times are plain wall-clock minutes, so an evening message answered at 11 am next day reads as 16 hours; the line, by contrast, counts opening hours. A closing message (“ok thanks”) counts as a reply, which makes some waits look fast and some customers look answered who were not. Instagram rows show figures although Instagram has no direction to time. The proposal counts opening hours only, leaves out closers, shows “Not measured” for Instagram, and says which days the figures cover.',
    today: (w) => shell(T(REPORT_T), page(w, false), w),
    proposed: (w) => shell(REPORT_O(), page(w, true), w),
  });
}

// ---- 12. What this PC covers, and the support report -----------------------------------------------------------------------------------
{
  const supportToday = `Unified Messenger — report for support
Saved 2026-12-11T07:34:12.000Z

App 6.3.0 · Electron 33.2.0 · Node 20.18.0 · win32
Reading every 60s · reply target 15 min · 60 chats per WhatsApp read
Closing keeps reading · sleeping idle accounts on · assistant off

Accounts (5)
  F-11 WhatsApp — whatsapp at F-11 — awake
    id acc-f11-wa · last read just now · 714 chats, 5 waiting
  F-11 Instagram — instagram at F-11 — awake
    id acc-f11-ig · last read just now · 52 chats, 2 waiting
  DHA-2 WhatsApp — whatsapp at DHA-2 — awake
    id acc-dha-wa · last read just now · 402 chats, 3 waiting

Readers
  WhatsApp — 148 good, 0 failed
  Instagram — 146 good, 0 failed`;
  const supportProposed = `Unified Messenger — report for support
Saved 2026-12-11T07:34:12.000Z · this PC's observations only

App 6.3.0 · Electron 33.2.0 · Node 20.18.0 · win32
Reading every 60s · reply target 15 min · 60 chats per WhatsApp read
Closing keeps reading · sleeping idle accounts on · assistant off

Coverage (this PC only, last 7 days)
  Days: recorded 3 (Sat, Sun, Tue) · partly 2 (Mon 35 min, Fri 30 min) · not recorded 2 (Wed, Thu)
  Accounts: 5 have a reader, of 9 · 2 read since this start · 4 have no reader yet
  Oldest read: Tue 18:10 (F-11 WhatsApp, DHA-2 WhatsApp, Men DHA-2 WhatsApp) · newest: Fri 12:30
  Counted: opening hours 11:00-21:00 · closing messages excluded · Instagram reply times not measured
  Before 6.4: 41 replies (Sat) measured by the old rule · kept, labelled, not in Today

Accounts (5)
  F-11 WhatsApp — whatsapp at F-11 — awake
    id acc-f11-wa · last read Tue 18:10 (not yet read this run) · 714 chats, 5 waiting
  F-11 Instagram — instagram at F-11 — awake
    id acc-f11-ig · last read just now · 52 chats, 2 waiting
  DHA-2 WhatsApp — whatsapp at DHA-2 — awake
    id acc-dha-wa · last read Tue 18:10 (not yet read this run) · 402 chats, 3 waiting

Readers
  WhatsApp — 0 good, 0 failed since this start · not ready 2 min
  Instagram — 2 good, 0 failed`;
  const rptPage = (text, extraNote) => `<main class="main" style="gap:16px">${head('Reader', 'What each reader has managed since the app started, and a report you can send to support as it is.', btn('copy', 'Save report for support', 'primary'))}
    <div class="panel"><h3>Report for support</h3><pre class="mono">${text}</pre><p class="sub" style="margin:10px 0 0">${extraNote}</p></div></main>`;
  const covPage = (w) => `<main class="main" style="gap:16px">${head('What this PC covers', 'Reports and the support report say the same thing here. These figures are this PC’s own observations of the last 7 days, and nothing from another PC.', btn('open', 'Back to Reports'))}
    <div class="two" style="grid-template-columns:minmax(0,1fr) ${w === 'narrow' ? '340px' : '420px'}">
      <div class="panel"><h3>Days</h3><p class="sub" style="margin:-4px 0 10px">A day is recorded when the app watched at least an hour of its opening hours.</p>
        <div class="days7">${DAYS.map((d, i) => `<div class="${STATES[i] === 'part' ? 'part' : STATES[i] === 'none' ? 'none' : ''}"><b>${d}</b>${STATES[i] === 'ok' ? 'Recorded' : STATES[i] === 'part' ? (i === 2 ? '35 min' : '30 min') : 'Not recorded'}</div>`).join('')}</div>
        <p class="sub" style="margin:10px 0 0">Recorded 3 of 7. A day that is partly recorded shows its figure with a hatch and is not counted.</p></div>
      <div class="panel"><h3>Accounts</h3><div class="checks">
        <div class="check"><span style="color:var(--ok)">${ic('check', 16)}</span><span><b>5 accounts have a reader</b><span>F-11, DHA-2 and Men DHA-2 WhatsApp; F-11 and DHA-2 Instagram. 2 have been read since this start; 3 are reading now.</span></span></div>
        <div class="check"><span style="color:var(--ink-3)">${ic('offline', 16)}</span><span><b>4 with no reader yet</b><span>Men DHA-2 Instagram and the three Google profiles. Their customers are not in these figures.</span></span></div></div></div>
    </div>
    <div class="grid2" style="grid-template-columns:minmax(0,1fr) minmax(0,1fr)">
      <div class="panel"><h3>Settings used</h3><div class="checks">
        <div class="check"><span>${ic('clock', 16)}</span><span><b>Opening hours 11 am to 9 pm, every day</b><span>Waits and reply times count these hours only.</span></span></div>
        <div class="check"><span>${ic('check', 16)}</span><span><b>Reply target 15 minutes</b><span>The same target on the line and here.</span></span></div></div></div>
      <div class="panel"><h3>Not measured</h3><div class="checks">
        <div class="check"><span>${ic('ig', 16)}</span><span><b>Instagram reply times</b><span>Instagram does not show who wrote last.</span></span></div>
        <div class="check"><span>${ic('chat', 16)}</span><span><b>Closing messages</b><span>“Ok thanks” and similar are not counted as a reply.</span></span></div>
        <div class="check"><span>${ic('clock', 16)}</span><span><b>41 replies measured before 6.4</b><span>Timed in wall-clock minutes with closing messages counted. Kept, labelled, and left out of Today. Never recomputed.</span></span></div></div></div>
    </div></main>`;
  pairs.push({
    id: 'coverage', title: 'What this PC covers: the Reports sentence and the support report',
    note: 'A figure from this PC should always say which days, accounts and settings it covers, in the app and in the report the owner sends to support. Today the support report says “last read just now” right after a restart, whatever the age of the figures beside it, and has nowhere to say that three days were not recorded. The proposal adds one Coverage section to the report with the same words as the sentence under the Reports tabs, and marks any account that has not been read in this run. The report is still text only: counts, timings and the names the owner gave. The second frame is the panel the “What this covers” link on Reports opens.',
    today: (w) => shell(T({ active: 'accounts', badge: 13, counts: COUNTS_TODAY, fresh: FRESH_TODAY, needs: 1 }), rptPage(supportToday, 'Counts, timings and the names you gave your accounts. No customer names, no message text, no logins.'), w),
    proposed: (w) => shell({ active: 'accounts', badge: '3+', counts: COUNTS_GAP, fresh: FRESH_GAP, needs: 0 }, rptPage(supportProposed, 'Counts, timings and the names you gave your accounts. No customer names, no message text, no logins. The Coverage section is new.'), w),
    extra: [{ id: 'proposed-panel', tag: 'Proposed, the panel Reports opens', html: (w) => shell(REPORT_O(), covPage(w), w) }],
  });
}

// ---- 13. The morning digest after a gap ---------------------------------------------------------------------------------------------------
{
  const owedRow = (name, where, pv, when, cls) => `<tr><td><b style="font-weight:600">${name}</b><div class="sub">${where} · “${pv}”</div></td><td class="r ${cls}">${when}</td><td class="r">${btn('open', 'Open chat')}</td></tr>`;
  const owed = [['Zainab T.', 'DHA-2 WhatsApp', 'Still waiting to hear if 3pm is confirmed', 'since Tue 4:55 pm'], ['Sara M.', 'F-11 WhatsApp', 'Can I move my 5pm to tomorrow?', 'since Tue 5:20 pm'], ['Bilal R.', 'Men DHA-2 WhatsApp', 'Is a walk-in possible today?', 'since Tue 5:41 pm'], ['Rabia N.', 'F-11 WhatsApp', 'Voice message · 0:42', 'since Tue 5:46 pm']];
  const eyebrow = `<span class="phase">${ic('sunrise', 12)} Friday 11 December</span>`;
  const todayPage = (w) => `<main class="main" style="gap:18px">${head('Good morning: 10 customers are still owed a reply', '10 customers were waiting before your locations closed, and 3 have written since.', btn('line', 'Go to the line', 'primary'), eyebrow)}
    <div class="grid2" style="grid-template-columns:minmax(0,1.2fr) minmax(0,1fr)">
      <div class="panel" style="padding:0;overflow:hidden"><div style="padding:14px 18px 6px"><h3 style="margin:0">Still owed a reply</h3><span class="sub">Waiting since before the locations closed, oldest first</span></div>
        <table class="table"><tbody>${owed.map(([a, b, c, d]) => owedRow(a, b, c, d, 'late')).join('')}</tbody></table><div class="sub" style="padding:0 18px 10px">And 6 more on the line.</div>
        <div style="padding:12px 18px;border-top:1px solid var(--line)"><b style="font-weight:600">3 customers wrote since.</b> <span class="sub">They were waiting and wrote again after closing time.</span></div></div>
      <div class="panel"><h3>Yesterday, by location</h3><p class="sub" style="margin:0">No first replies were measured yesterday.</p></div></div></main>`;
  const propPage = (w) => `<main class="main" style="gap:18px">${head('Good morning: the app has not read WhatsApp since Tuesday', 'These customers were waiting at Tue 6:10 pm, the last time this PC read WhatsApp. They may have been answered since: the app will say once it has read.', btn('line', 'Go to the line', 'primary'), eyebrow)}
    <div class="grid2" style="grid-template-columns:minmax(0,1.2fr) minmax(0,1fr)">
      <div class="panel" style="padding:0;overflow:hidden"><div style="padding:14px 18px 6px"><h3 style="margin:0">Owed a reply, as of ${LAST}</h3><span class="sub">From this PC’s last read of WhatsApp. Reading now.</span></div>
        <table class="table"><tbody>${owed.map(([a, b, c, d]) => owedRow(a, b, c, d.replace('since', 'since'), 'dim')).join('')}</tbody></table><div class="sub" style="padding:0 18px 10px">And 6 more as of ${LAST}.</div>
        <div style="padding:12px 18px;border-top:1px solid var(--line)"><b style="font-weight:600">Who wrote since: not known yet.</b> <span class="sub">It is counted once WhatsApp has been read.</span></div></div>
      <div class="panel"><h3>The last recorded days</h3><p class="sub" style="margin:0 0 8px">Wednesday and Thursday were not recorded: the app did not run.</p>
        <table class="table"><thead><tr><th>Location</th><th class="r">Tue, on time</th><th>Last 14 days</th><th class="r">Median</th></tr></thead><tbody>
        ${[['F-11', '70%', '11 min', [72, 75, 78, 71, 74, 70, 73, 74, 78, 60, 70, null, null, null]], ['DHA-2', '80%', '10 min', [80, 83, 85, 82, 84, 79, 81, 82, 85, 70, 80, null, null, null]], ['Men DHA-2', '91%', '6 min', [88, 90, 92, 89, 91, 90, 92, 90, 92, 84, 91, null, null, null]]].map(([n, o, m, v]) => `<tr><td><b style="font-weight:600">${n}</b></td><td class="r due">${o}</td><td>${sparkGap(v, ['ok', 'ok', 'ok', 'ok', 'ok', 'ok', 'ok', 'ok', 'ok', 'part', 'ok', 'none', 'none', 'none'])}</td><td class="r">${m}</td></tr>`).join('')}</tbody></table>
        <p class="sub" style="margin:10px 0 0">Aiming for 90%. Breaks in a line are days that were not recorded.</p></div></div></main>`;
  pairs.push({
    id: 'digest', title: 'The morning digest after a gap',
    note: 'The digest is the first thing the owner sees on the first opening of the day, which is exactly when the app has been off. Today it counts Tuesday’s unread chats as “10 customers still owed a reply”, in red, and its yesterday panel says only that nothing was measured, without saying the app was not running. The proposal gives the digest its age: the title says WhatsApp has not been read since Tuesday, the owed list is dimmed and dated, “who wrote since” says it is not known yet, and the yesterday panel becomes the last recorded days, with the gap shown as a break in each line.',
    today: (w) => shell(T({ active: 'line', badge: 13, counts: COUNTS_TODAY, fresh: FRESH_TODAY, needs: 1 }), todayPage(w), w),
    proposed: (w) => shell({ active: 'line', badge: '3+', counts: COUNTS_GAP, fresh: FRESH_GAP, needs: 0 }, propPage(w), w),
  });
}

// ---- 14. R10: the chart labels ------------------------------------------------------------------------------------------------------------------
{
  const full = ['ok', 'ok', 'ok', 'ok', 'ok', 'ok', 'ok'];
  const ser2 = [{ label: 'Men DHA-2', values: [88, 90, 89, 91, 90, 92, 91] }, { label: 'DHA-2', values: [84, 86, 85, 88, 87, 89, 90], dash: '6 4' }, { label: 'F-11', values: [80, 83, 82, 85, 84, 88, 89], dash: '1.5 3.5', width: 2.4 }];
  const bars = [14, 9, 11, 12, 13, 10, 17].map((v, i) => ({ d: DAYS[i], v, state: 'ok' }));
  const page = (w, mode) => `<main class="main" style="gap:16px">${head('Last 7 days: 90% answered on time', 'A full week of records: all 7 days were recorded. F-11 and DHA-2 finished the week level with the goal.')}
    ${reportsNav('Overview')}
    <div class="grid2" style="grid-template-columns:minmax(0,1.1fr) minmax(0,1fr)">
      <div class="panel"><h3>Answered on time, by location, day by day</h3>${gapLine({ labels: DAYS, states: full, series: ser2, mode, min: 60, w: 700, h: w === 'narrow' ? 220 : 260 })}</div>
      <div class="panel"><h3>Median first reply, by day</h3><p class="sub" style="margin:-4px 0 6px">Minutes, against the 15-minute target.</p>${dayBars({ mode, max: 25, w: 600, h: w === 'narrow' ? 200 : 240, days: bars })}</div>
    </div></main>`;
  pairs.push({
    id: 'chart-labels', title: 'Chart labels that collide (R10)',
    note: 'In a good week the three locations finish within a few points of each other, so the three end-of-line labels (“F-11 89%”, “DHA-2 90%”, “Men DHA-2 91%”) are drawn on top of each other. On the daily bars, the “Target 15 min” label is drawn at the right end of the target line, on the last bar, when that bar is near the target. The proposal spaces the end labels at least 15 px apart with a short leader line to each point, and moves the target label into a gutter to the right of the plot, so no label sits on data. Nothing else on the page changes.',
    today: (w) => shell(T({ active: 'reports', badge: 12, counts: { All: 12, 'F-11': 7, 'DHA-2': 3, 'Men DHA-2': 2 }, fresh: { text: 'Read 20 s ago' }, needs: 0 }), page(w, 'today'), w),
    proposed: (w) => shell({ active: 'reports', badge: 12, counts: { All: 12, 'F-11': 7, 'DHA-2': 3, 'Men DHA-2': 2 }, fresh: { text: 'Read 20 s ago', short: 'Read 20 s ago' }, needs: 0 }, page(w, 'proposed'), w),
  });
}

// ---- 15. R5: the title bar at the smallest width ------------------------------------------------------------------------------------------------
{
  const counts = { All: 12, 'F-11': 7, 'DHA-2': 3, 'Men DHA-2': 2 };
  const page = `<main class="main">${head('12 customers are waiting', '<b class="late">5 are past your 15-minute target</b>, 2 more pass it in the next five minutes.', btn('refresh', 'Read now'))}
    ${tiles([['Waiting now', 12, 'customers', '9 WhatsApp · 3 Instagram', 'late'], ['Past target', 5, 'over 15 min', '2 more in the next 5 min', 'late'], ['Longest wait', 46, 'min', 'Bilal R. · Men DHA-2 WhatsApp', 'late'], ['Answered on time', 82, '%', 'Target 90%', 'due']])}
    <div class="note-card"><b>The title bar is the only part of this board that changes.</b>Its Needs you count, the freshness and the location counts stay readable at the smallest width.</div></main>`;
  const fresh = { text: 'Read 20 s ago', short: 'Read 20 s ago' };
  pairs.push({
    id: 'title-bar', title: 'The title bar at the smallest width (R5)',
    note: 'At 1100 the title bar has more in it than fits one row. Today the freshness and the Needs you button wrap onto a second line and the bar grows taller than the 1440 one, which moves the page under it. The proposal keeps the bar one row at both widths: at 1100 the product name drops out, leaving the mark; the scope counts, the freshness, Needs you, Find and Help stay. The bar’s height, its order and its words are unchanged at 1440.',
    today: (w) => shell(T({ active: 'line', badge: 12, counts, fresh: { text: 'Read 20 s ago' }, needs: 2 }), page, w),
    proposed: (w) => shell({ active: 'line', badge: 12, counts, fresh, needs: 2 }, page, w),
  });
}
