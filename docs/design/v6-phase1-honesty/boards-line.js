// Phase 1, boards 1 to 9: the line, accounts, readers, Needs you, the verdict's age, the location filter,
// the cut, and "all caught up". Today is the app as built in v6/ui; where it differs from the library, the built one wins.

const T = (o) => ({ ...o, legacy: true });   // today's title bar: no nowrap, wraps at 1100 (R5)
const scrolled = (px, html) => `<div style="margin-top:-${px}px;display:flex;flex-direction:column;gap:20px">${html}</div>`;
const chipx = (name, ch, landed) => `<div class="chipx"><b>${ic(ch === 'ig' ? 'ig' : 'chat', 13)}${name}</b><em><i class="${landed ? 'ok' : 'ring'}"></i>${landed ? 'Read just now' : 'Reading now'}</em><span>${landed ? 'Before that' : 'Last read'} ${LAST}</span></div>`;
const STRIP = `<div class="strip">${[['F-11 WhatsApp', 'wa', false], ['F-11 Instagram', 'ig', true], ['DHA-2 WhatsApp', 'wa', false], ['DHA-2 Instagram', 'ig', true], ['Men DHA-2 WhatsApp', 'wa', false]].map(([a, c, l]) => chipx(a, c, l)).join('')}</div>`;

// ---- 1. The line after a gap -------------------------------------------------------------------------------------------
{
  const ORDER = ['Ayesha K.', 'Zainab T.', 'Sara M.', 'Bilal R.', 'Rabia N.', 'Hira A.', 'Sana Q.', 'Maryam D.', 'Omar K.', 'Mahnoor S.', 'Amna H.', 'Noor F.', 'Kinza W.'];
  const todayAll = [...LIVE, ...CARRIED.map((p) => ({ ...p, tone: 'late', min: 99, status: `${p.wait.join(' ')} past target` }))].sort((a, b) => ORDER.indexOf(a.name) - ORDER.indexOf(b.name));
  const todayMain = (w) => `<main class="main">
    ${head('13 customers are waiting', '<b class="late">13 are past your 15-minute target</b>, none more pass it in the next five minutes. Today 82% of measured replies were within target, with a median first reply of 11 minutes.', btn('refresh', 'Read now'))}
    ${tiles([['Waiting now', 13, 'customers', '10 WhatsApp · 3 Instagram', 'late'], ['Past target', 13, 'over 15 min', 'None more in the next 5 min', 'late'], ['Longest wait', 1, 'day 4 h', 'Ayesha K. · F-11 Instagram', 'late'], ['Caught up', 8, '%', 'Of the chats active today, those with an answer', 'late'], ['Answered on time', 82, '%', '311 replies measured, target 90%', 'due'], ['First reply', 11, 'min median', '311 replies measured', 'ok']])}
    ${zoomed(w, track({ people: todayAll.map((p) => ({ ...p, tone: 'late', min: 99 })), notes: { 'F-11': '7 waiting, 7 late', 'DHA-2': '4 waiting, 4 late', 'Men DHA-2': '2 waiting, 2 late' } }))}
    <div class="work">${qhead('Longest wait first', '13 customers', w)}${queueBox(todayAll.slice(0, 5).map(qrow))}</div>
  </main>`;
  const asof = CARRIED.map((p) => ({ ...p, tone: 'asof', wait: [p.min, 'min'], status: `at ${LAST}` }));
  const liveSorted = [...LIVE];
  const proposedInner = (w) => `
    ${head('At least 3 customers are waiting', `<b class="late">3 are past your 15-minute target.</b> WhatsApp is still being read. Its last read was ${LAST}, when 10 more customers were waiting; they are shown dimmed until each account’s read lands.`, btn('refresh', 'Read now'))}
    ${STRIP}
    ${tiles([['Waiting now', 3, 'so far', 'WhatsApp not read yet', 'ink-3'], ['Past target', 3, 'over 15 min', 'so far', 'late'], ['Longest wait', 1, 'day 4 h', 'Ayesha K. · F-11 Instagram, so far', 'late'], ['Caught up', '—', '', 'Counted once every account is read', 'ink-3', 'dim'], ['Answered on time, today', 'None', 'yet', 'No reply measured today', 'ink-3', 'dim'], ['First reply, today', 'None', 'yet', 'No reply measured today', 'ink-3', 'dim']])}
    ${zoomed(w, track({ people: [...LIVE.map((p) => ({ ...p })), ...asof], notes: { 'F-11': `2 waiting now · 5 as of ${LAST}`, 'DHA-2': `1 waiting now · 3 as of ${LAST}`, 'Men DHA-2': `not read yet · 2 as of ${LAST}` }, legendExtra: `<span><i class="dash"></i>As of ${LAST}</span>` }))}
    <div class="work">${qhead('Longest wait first', `3 now · 10 as of ${LAST}`, w)}${queueBox([...liveSorted.map(qrow), qgroup(dots(14), `As of ${LAST}`, 'WhatsApp is reading now. These waits are as they were then and are not counted above.'), ...asof.map(qrow)])}</div>`;
  const proposedMain = (w, px = 0) => `<main class="main">${px ? scrolled(px, proposedInner(w)) : proposedInner(w)}</main>`;
  const propO = { active: 'line', badge: '3+', counts: COUNTS_GAP, fresh: FRESH_GAP, needs: 0 };
  // A few minutes later: WhatsApp's first reads have landed, from the saved-list fallback or a store still filling.
  // The figures are real but partial, so every count says "+", and nothing is "caught up".
  const FIRST = [LIVE[0], LIVE[2], LIVE[1], ...[['Zainab T.', 'DHA-2', 'Still waiting to hear if 3pm is confirmed', ['1', 'day 2 h']], ['Sara M.', 'F-11', 'Can I move my 5pm to tomorrow?', ['1', 'day 1 h']], ['Bilal R.', 'Men DHA-2', 'Is a walk-in possible today?', ['1', 'day 1 h']]].map(([name, loc, pv, wait]) => ({ name, ch: 'wa', loc, pv, wait, min: 99, tone: 'late', status: `${wait.join(' ')} past target` }))];
  const chipLoad = (name, ch) => `<div class="chipx"><b>${ic('chat', 13)}${name}</b><em><i class="ring"></i>First figures, loading</em><span>Counts will go up</span></div>`;
  const loadingMain = (w) => `<main class="main">
    ${head('At least 6 customers are waiting', '<b class="late">6 are past your 15-minute target</b> so far. WhatsApp is still loading its chats on this PC, so this count will go up. The first minutes of a WhatsApp read often hold a fraction of the full count.', btn('refresh', 'Read now'))}
    <div class="strip">${chipLoad('F-11 WhatsApp')}${chipx('F-11 Instagram', 'ig', true)}${chipLoad('DHA-2 WhatsApp')}${chipx('DHA-2 Instagram', 'ig', true)}${chipLoad('Men DHA-2 WhatsApp')}</div>
    ${tiles([['Waiting now', '6+', 'so far', 'WhatsApp still loading', 'ink-3'], ['Past target', '6+', 'over 15 min', 'so far', 'late'], ['Longest wait', 1, 'day 4 h', 'Ayesha K. · F-11 Instagram, so far', 'late'], ['Caught up', '—', '', 'Counted once WhatsApp has settled', 'ink-3', 'dim'], ['Answered on time, today', 'None', 'yet', 'No reply measured today', 'ink-3', 'dim'], ['First reply, today', 'None', 'yet', 'No reply measured today', 'ink-3', 'dim']])}
    ${zoomed(w, track({ people: FIRST, notes: { 'F-11': '3 waiting so far · loading', 'DHA-2': '2 waiting so far · loading', 'Men DHA-2': '1 waiting so far · loading' } }))}
    <div class="work">${qhead('Longest wait first', '6 so far · WhatsApp still loading', w)}${queueBox([...FIRST.map(qrow), qgroup(dots(14), 'WhatsApp is still loading', 'More customers may appear here as its chats arrive. They are counted when they do.')])}</div></main>`;
  pairs.push({
    id: 'line-gap', title: 'The line after a gap',
    note: `Today the line opens on Tuesday’s snapshot and calls it current: the title bar says “Updated just now” because one Instagram account has landed, and ten WhatsApp customers from Tuesday read as 23 hours to a day late, in red. The proposal keeps what was seen but says when: the title bar names the oldest read, each account says whether its read has landed, the numbers that are only partly known say “at least”, old rows are dimmed with their time, and the Today tiles are today’s or say there is nothing yet. Nothing here is a new colour.`,
    today: (w) => shell(T({ active: 'line', badge: 13, counts: COUNTS_TODAY, fresh: FRESH_TODAY, needs: 1 }), todayMain(w), w),
    proposed: (w) => shell(propO, proposedMain(w), w),
    extra: [{ id: 'proposed-scrolled', tag: 'Proposed, scrolled to the queue', html: (w) => shell(propO, proposedMain(w, w === 'narrow' ? 330 : 360), w) },
      { id: 'proposed-loading', tag: 'Proposed, a few minutes later: first figures, store still loading', html: (w) => shell({ active: 'line', badge: '6+', counts: { All: '6+', 'F-11': '3+', 'DHA-2': '2+', 'Men DHA-2': '1+' }, fresh: { text: 'First figures · WhatsApp still loading', short: 'First figures · loading', ring: true }, needs: 0 }, loadingMain(w), w) }],
  });
}

// ---- 2. Accounts after a gap ---------------------------------------------------------------------------------------------
{
  const dimUnit = `waiting, as of ${LAST}`;
  const g = (a, b, c) => [a, b, c];
  const readingNow = (waiting) => cellX('', 'Reading now', 'var(--ink-3)', true, `<span class="big num dim">${waiting}<small>${dimUnit}</small></span><p>Last read ${LAST}. Counted as current when this read lands.</p>${rowBtns('Open page', 'Figures', 'Edit')}`);
  const landed = (waiting) => cellX('', 'Reading', 'var(--m-ok)', false, reading(waiting, `Read just now. Before that: ${LAST}.`));
  const today = (waiting) => cellX('', 'Reading', 'var(--m-ok)', false, reading(waiting));
  const page = (cells, locHeads, headP, rd) => `<main class="main">${head('Accounts', headP, btn('refresh', 'Read all now') + btn('users', 'Add an account', 'primary'))}${accountsGrid(cells, locHeads)}${rd}</main>`;
  pairs.push({
    id: 'accounts-gap', title: 'Accounts after a gap',
    note: 'The Accounts grid is where the owner checks each reader. Today every cell says “Reading” in green with last Tuesday’s number, as if it were this minute’s. The proposal gives each cell its own last read: a ring and “Reading now” until that account’s read lands, then the green dot and “Read just now”. The ring is ink, not a colour; the figure is dimmed and carries its time.',
    today: (w) => shell(T({ active: 'accounts', badge: 13, counts: COUNTS_TODAY, fresh: FRESH_TODAY, needs: 1 }), page(g([today(5), today(2), OFF].map((c) => c), [today(3), today(1), OFF], [today(2), OFF, OFF]).length ? [[today(5), today(2), OFF], [today(3), today(1), OFF], [today(2), OFF, OFF]] : [], ['7 waiting', '4 waiting', '2 waiting'], '9 accounts at 3 locations. <b>5 reading</b>, 4 with no reader yet.', readers(['148 good reads since the app started', chipOk], ['146 good reads since the app started', chipOk])), w),
    proposed: (w) => shell({ active: 'accounts', badge: '3+', counts: COUNTS_GAP, fresh: FRESH_GAP, needs: 0 }, page([[readingNow(5), landed(2), OFF], [readingNow(3), landed(1), OFF], [readingNow(2), OFF, OFF]], [`2 now · 5 as of ${LAST}`, `1 now · 3 as of ${LAST}`, `not read yet · 2 as of ${LAST}`], `9 accounts at 3 locations. <b>2 read just now</b>, <b>3 reading now</b>, 4 with no reader yet.`, readers([`Started 2 minutes ago. First reads are under way`, `<span class="chip neu">${dots(12)}Reading now</span>`], ['2 good reads since the app started', chipOk])), w),
  });
}

// ---- 3. Three kinds of "not reading" ---------------------------------------------------------------------------------------
{
  const dimUnit = `waiting, as of ${LAST}`;
  const today = (waiting) => cellX('', 'Reading', 'var(--m-ok)', false, reading(waiting));
  const signin = cellX('warn', 'Sign in needed', 'var(--m-due)', false, `<p>The page is asking for a login, so its customers are not being counted.</p><div style="display:flex;gap:6px;flex-wrap:wrap">${btn('qr', 'Sign in', 'primary')}${btn('', 'What happened', 'quiet')}${btn('', 'Edit', 'quiet')}</div>`);
  const notReady = cellX('', 'Not ready, 3 min', 'var(--ink-3)', true, `<span class="big num dim">5<small>${dimUnit}</small></span><p>The page is signed in, but WhatsApp has not built its chats yet. The app asks again at every read, once a minute. After 5 minutes this counts as a failure, and you are told.</p>${rowBtns('Open page', 'Figures', 'Edit')}`);
  const stopped = cellX('warn', 'Reader stopped', 'var(--m-due)', false, `<span class="big num dim">1<small>waiting, as of Fri 12:21 pm</small></span><p>Its page has been signed in but not ready for 6 minutes, so its customers are not being counted.</p><div style="display:flex;gap:6px;flex-wrap:wrap">${btn('open', 'Open page')}${btn('', 'What happened', 'quiet')}${btn('', 'Edit', 'quiet')}</div>`);
  const noLoad = cellX('', 'Page did not load', 'var(--ink-3)', true, `<span class="big num dim">2<small>${dimUnit}</small></span><p>This PC could not reach WhatsApp. Is it online? The app tries again after 15 seconds, then a minute, then every five minutes. After 5 minutes it counts as a failure.</p>${rowBtns('Open page', 'Figures', 'Edit')}`);
  const live = (waiting) => cellX('', 'Reading', 'var(--m-ok)', false, reading(waiting, 'Read just now.'));
  const page = (cells, locHeads, headP, rd) => `<main class="main">${head('Accounts', headP, btn('refresh', 'Read all now') + btn('users', 'Add an account', 'primary'))}${accountsGrid(cells, locHeads)}${rd}</main>`;
  pairs.push({
    id: 'reader-states', title: 'Four ways of not reading, in four wordings',
    note: 'It is 12:38 pm and the app was started eight minutes ago. Today only a login shows: “Sign in needed”. A page that is signed in but never becomes ready, and a page that never loaded because the PC is offline, both stay “Reading” in green with Tuesday’s number, and no alert ever fires. The proposal gives each cause its own words, so the owner knows what to do: wait, sign in, open the page, or check the connection. The two waiting states become “Reader stopped” after five minutes and are told in Needs you.',
    today: (w) => shell(T({ active: 'accounts', badge: 13, counts: COUNTS_TODAY, fresh: FRESH_TODAY, needs: 1 }), page([[today(5), today(2), OFF], [signin, today(1), OFF], [today(2), OFF, OFF]], ['7 waiting', '4 waiting', '2 waiting'], '9 accounts at 3 locations. <b>4 reading</b>, <b class="late">1 needs signing in</b>, 4 with no reader yet.', readers(['148 good reads since the app started', chipOk], ['146 good reads since the app started', chipOk])), w),
    proposed: (w) => shell({ active: 'accounts', badge: '1+', counts: { All: '1+', 'F-11': '2+', 'DHA-2': '—', 'Men DHA-2': '—' }, fresh: { text: `Oldest read ${LAST} · 2 not reading`, short: `Oldest read ${LAST}`, ring: true }, needs: 3 }, page([[notReady, live(2), OFF], [signin, stopped, OFF], [noLoad, OFF, OFF]], [`2 now · 5 as of ${LAST}`, 'not read', `not read yet · 2 as of ${LAST}`], '9 accounts at 3 locations. <b>1 reading</b>, <b>2 waiting to be ready</b>, <b class="late">1 needs signing in</b>, <b class="late">1 stopped</b>, 4 with no reader yet.', readers(['0 of 3 accounts being read', `<span class="chip due">${ic('alert', 12)}Not reading</span>`], ['1 of 2 accounts being read', `<span class="chip due">${ic('alert', 12)}1 stopped</span>`])), w),
  });
}

// ---- 4. One account, not ready -----------------------------------------------------------------------------------------------
{
  const check = (tone, icon, title, detail) => `<div class="check"><span style="color:var(--${tone})">${icon}</span><span><b>${title}</b><span>${detail}</span></span></div>`;
  const panelChart = (mode) => `<div class="panel"><h3>First reply, last 7 days</h3><p style="margin:-4px 0 6px;font-size:12.5px;color:var(--ink-2)">Median minutes per day, opening hours only, against the 15-minute target.</p>${dayBars({ mode, days: [{ d: 'Sat', v: 14, state: 'ok' }, { d: 'Sun', v: 9, state: 'ok' }, { d: 'Mon', v: 18, state: 'part', note: '35 min' }, { d: 'Tue', v: 12, state: 'ok' }, { d: 'Wed', state: 'none' }, { d: 'Thu', state: 'none' }, { d: 'Fri', state: 'none' }] })}</div>`;
  const page = (w, tiles4, checks, mode) => `<main class="main">
    ${head('F-11 WhatsApp', `F-11 · signed in on this PC · last read ${LAST}`, btn('open', 'Open page') + btn('refresh', 'Read now') + btn('sleep', 'Sleep', 'quiet') + btn('', 'Reading record', 'quiet') + btn('', 'Edit', 'quiet'))}
    ${tiles(tiles4)}
    <div class="two" style="${w === 'narrow' ? 'grid-template-columns:minmax(0,1fr) 340px' : ''}">${panelChart(mode)}<div class="panel"><h3>Is it being read?</h3><div class="checks">${checks}</div></div></div>
  </main>`;
  const signed = check('ok', ic('check', 16), 'Signed in on this PC', "The login is kept in this account's own session and survives a restart.");
  const awake = check('ok', ic('check', 16), 'Awake', 'The page stays open so the numbers keep moving.');
  pairs.push({
    id: 'account-not-ready', title: 'One account, not ready yet',
    note: 'Three minutes after the app started. Today the page says “Reads are behind”, which is true but gives no cause and no next step, and the “Waiting now” figure is shown as if current. The proposal says what is happening (WhatsApp is still building its chats), how long that normally takes, when it turns into a failure, and what this PC last saw. The waiting figure is dimmed with its time; days the app did not run are labelled on the chart instead of left blank.',
    today: (w) => shell(T({ active: 'accounts', scope: 'F-11', badge: 13, counts: COUNTS_TODAY, fresh: FRESH_TODAY, needs: 1 }), page(w, [['Waiting now', 5, 'customers', '3 past the 15-minute target', 'late'], ['First reply', 11, 'min median', '314 replies measured', 'ok'], ['Within target', 74, '%', 'Target is 15 minutes', 'due'], ['Chats read', 714, 'in the last read', 'Updated 2 days ago — press Read now for current numbers', 'ink-3']], signed + check('due', ic('alert', 16), 'Reads are behind', 'Updated 2 days ago — press Read now for current numbers. If this persists, the reader may have stopped working.') + awake, 'today'), w),
    proposed: (w) => shell({ active: 'accounts', scope: 'F-11', badge: '2+', counts: { ...COUNTS_GAP, All: '2+', 'F-11': '2+' }, fresh: FRESH_GAP, needs: 0 }, page(w, [['Waiting now', 5, `as of ${LAST}`, '3 were past target then', 'ink-3', 'dim'], ['First reply', 11, 'min median', '314 replies measured', 'ok'], ['Within target', 74, '%', 'Target is 15 minutes', 'due'], ['Chats read', '—', '', `Not read since ${LAST}`, 'ink-3', 'dim']], signed + check('ink-2', dots(16), 'Not ready yet, 3 min', 'The page is signed in, but WhatsApp has not built its chats on this PC yet. That usually takes one to two minutes after the app starts. The app asks again at every read, once a minute. If it is still not ready after 5 minutes it counts as a failure and Needs you tells you.') + check('ink-2', ic('clock', 16), `Last read on this PC: ${LAST}`, '714 chats, 5 waiting. Nothing has been read since.') + awake, 'proposed'), w),
  });
}

// ---- 5. Needs you ------------------------------------------------------------------------------------------------------------------
{
  const under = (w, people, notes) => `<main class="main">${head('Reading now', `Last read ${LAST}.`, '')}${zoomed(w, track({ people, notes, legendExtra: `<span><i class="dash"></i>As of ${LAST}</span>` }))}</main>`;
  const asof = CARRIED.map((p) => ({ ...p, tone: 'asof' }));
  const mixed = [...LIVE, ...asof];
  const signIn = `<h4>Sign in again</h4><div class="todo"><span style="color:var(--due)">${ic('lock', 18)}</span><span><b>DHA-2 WhatsApp</b><span>Asked for the login. Its customers are not being counted until then.</span></span>${btn('qr', 'Sign in', 'primary')}</div>`;
  const readersH = `<h4>Readers</h4>
    <div class="todo"><span style="color:var(--ink-2)">${dots(18)}</span><span><b>DHA-2 Instagram: reader stopped</b><span>Its page has been signed in but not ready for 6 minutes, so its customers are not being counted. Last read Fri 12:21 pm.</span></span>${btn('open', 'Open page')}</div>
    <div class="todo"><span style="color:var(--ink-2)">${ic('offline', 18)}</span><span><b>Men DHA-2 WhatsApp: page did not load</b><span>This PC could not reach WhatsApp for 5 minutes. The app keeps trying every five minutes, and its customers are not being counted meanwhile.</span></span>${btn('open', 'Open page')}</div>`;
  const notes = { 'F-11': `2 waiting now · 5 as of ${LAST}`, 'DHA-2': `1 waiting now · 3 as of ${LAST}`, 'Men DHA-2': `not read yet · 2 as of ${LAST}` };
  pairs.push({
    id: 'needs-you', title: 'Needs you: a reader that never became ready',
    note: 'Needs you is where the app keeps its own problems apart from the customers. Today a page that is signed in but never ready, or never loaded, is not a problem the app knows about: nothing fires, and the count stays at the one sign-in. The proposal adds the two failures under Readers, each in its own words and with the time it has been going on, and the title-bar count goes from 1 to 3. The three-dot sign and the offline sign are ink, not colour.',
    today: (w) => `<div style="position:relative">${shell(T({ active: 'line', badge: 13, counts: COUNTS_TODAY, fresh: FRESH_TODAY, needs: 1, needsOpen: true }), under(w, mixed.map((p) => ({ ...p, tone: 'late', min: 99 })), { 'F-11': '7 waiting, 7 late', 'DHA-2': '4 waiting, 4 late', 'Men DHA-2': '2 waiting, 2 late' }), w)}${drawer(signIn)}</div>`,
    proposed: (w) => `<div style="position:relative">${shell({ active: 'line', badge: '3+', counts: COUNTS_GAP, fresh: { text: `Oldest read ${LAST} · 3 not reading`, short: `Oldest read ${LAST}`, ring: true }, needs: 3, needsOpen: true }, under(w, mixed, notes), w)}${drawer(signIn + readersH)}</div>`,
  });
}

// ---- 6. The verdict's age (Instagram) -----------------------------------------------------------------------------------------
{
  // A scene where every account has been read just now. Instagram cannot say who wrote last, so a thread that was
  // waiting on Tuesday and has been opened since may or may not have been answered on the phone.
  const known = [
    { name: 'Bilal R.', ch: 'wa', loc: 'Men DHA-2', pv: 'Is a walk-in possible today?', wait: ['29', 'min'], min: 29, tone: 'late', status: '14 min past target' },
    { name: 'Rabia N.', ch: 'wa', loc: 'F-11', pv: 'Voice message · 0:42', wait: ['24', 'min'], min: 24, tone: 'late', status: '9 min past target' },
    { name: 'Hira A.', ch: 'wa', loc: 'F-11', pv: 'Any slot on Saturday morning?', wait: ['17', 'min'], min: 17, tone: 'late', status: '2 min past target' },
  ];
  const ig = [['Ayesha K.', 'F-11', 'Group booking price? Date is 14 Nov', '3', 'days 4 h'], ['Areeba P.', 'DHA-2', 'Sticker', '2', 'days 9 h'], ['Amna H.', 'F-11', 'Photo', '2', 'days 1 h']];
  const todayIg = ig.map(([name, loc, pv, v, u]) => ({ name, ch: 'ig', loc, pv, wait: [v, u], min: 99, tone: 'late', status: `${v} ${u} past target` }));
  const unk = ig.map(([name, loc, pv]) => ({ name, ch: 'ig', loc, pv, wait: ['Opened', ''], word: true, min: 99, tone: 'unk', status: `Answered on the phone? Not known since ${LAST}` }));
  const eight = (tone) => [...known, ...[['Maryam D.', 'DHA-2', 14], ['Omar K.', 'Men DHA-2', 13], ['Mahnoor S.', 'F-11', 12], ['Noor F.', 'F-11', 9], ['Kinza W.', 'DHA-2', 7]].map(([name, loc, min]) => ({ name, ch: 'wa', loc, pv: '', wait: [String(min), 'min'], min, tone: min >= 10 ? 'due' : 'ok' }))];
  const trackPeople = (withUnk) => [...eight(), ...(withUnk ? unk : todayIg)];
  const body = (w, mode) => `<main class="main">
    ${mode === 'today'
      ? head('11 customers are waiting', '<b class="late">6 are past your 15-minute target</b>, 3 more pass it in the next five minutes. Today 82% of measured replies were within target, with a median first reply of 11 minutes.', btn('refresh', 'Read now'))
      : head('8 customers are waiting', `<b class="late">3 are past your 15-minute target</b>, 3 more pass it in the next five minutes. 3 Instagram threads were opened since ${LAST} and may have been answered on the phone: they are listed apart, not counted.`, btn('refresh', 'Read now'))}
    ${zoomed(w, track({ people: trackPeople(mode !== 'today'), notes: mode === 'today' ? { 'F-11': '6 waiting, 4 late', 'DHA-2': '3 waiting, 1 late', 'Men DHA-2': '2 waiting, 1 late' } : { 'F-11': '4 waiting, 2 late · 2 not known', 'DHA-2': '2 waiting · 1 not known', 'Men DHA-2': '2 waiting, 1 late' }, legendExtra: mode === 'today' ? '' : '<span><i class="dot"></i>Answered? Not known</span>' }))}
    <div class="work">${qhead('Longest wait first', mode === 'today' ? '11 customers' : '8 customers · 3 not known', w)}${queueBox(mode === 'today' ? [...todayIg.map(qrow), ...known.slice(0, 2).map(qrow)] : [...known.map(qrow), qgroup(dots(14), 'Opened on the phone. Answered? Not known', `Instagram does not show who wrote last. These were waiting at ${LAST} and have been opened since.`), ...unk.map(qrow)])}</div>
  </main>`;
  pairs.push({
    id: 'verdict-age', title: 'The verdict’s age: Instagram threads opened on the phone',
    note: 'Instagram cannot say who wrote last, so when a manager opens a thread on the phone the app only knows it is no longer unread. Today it keeps calling that thread waiting, in red and past target, for up to seven days, and a PC that never saw the thread unanswered shows it differently from the owner’s. The proposal separates what is known from what is not: an unread thread is waiting as before; a thread that was waiting and has since been opened is listed apart, not coloured, not counted, with the date the app last knew. Nothing is hidden, and nothing is called late on a guess.',
    today: (w) => shell(T({ active: 'line', badge: 11, counts: { All: 11, 'F-11': 6, 'DHA-2': 3, 'Men DHA-2': 2 }, fresh: { text: 'Updated just now' }, needs: 0 }), body(w, 'today'), w),
    proposed: (w) => shell({ active: 'line', badge: 8, counts: { All: 8, 'F-11': 4, 'DHA-2': 2, 'Men DHA-2': 2 }, fresh: { text: 'Read 20 s ago', short: 'Read 20 s ago' }, needs: 0 }, body(w, 'proposed'), w),
  });
}

// ---- 7. A location's view: the filter before the cut ---------------------------------------------------------------------------
{
  const men = [['Bilal R.', 'Is a walk-in possible today?', 46, '31 min past target', 'late'], ['Omar K.', 'Price for a full service?', 38, '23 min past target', 'late'], ['Hamza I.', 'Open on Sunday?', 29, '14 min past target', 'late'], ['Usman J.', 'Book me for 8pm please', 22, '7 min past target', 'late'], ['Faisal M.', 'Is the 6pm slot free tomorrow?', 16, '1 min past target', 'late']].map(([name, pv, min, status, tone]) => ({ name, ch: 'wa', loc: 'Men DHA-2', pv, wait: [String(min), 'min'], min, tone, status }));
  const counts = { All: 396, 'F-11': 241, 'DHA-2': 143, 'Men DHA-2': 12 };
  const emptyToday = `<main class="main">${head('Nobody is waiting', 'Today 82% of measured replies were within target.', btn('refresh', 'Read now'))}
    <div class="panel" style="display:grid;grid-template-columns:22px 1fr;gap:12px;align-items:start"><span style="color:var(--ok)">${ic('check', 20)}</span><span><b style="font-weight:600">All caught up</b><br><span class="sub">The line fills in as soon as someone writes. 3 chats were closed by the “ended the chat” rule; see Set aside.</span></span></div></main>`;
  const proposed = (w) => `<main class="main">${head('12 customers are waiting', '<b class="late">5 are past your 15-minute target</b>, 2 more pass it in the next five minutes. This is Men DHA-2 only; All locations has 396.', btn('refresh', 'Read now'))}
    ${zoomed(w, track({ people: men, notes: { 'Men DHA-2': '12 waiting, 5 late' }, only: ['Men DHA-2'] }))}
    <div class="work">${qhead('Longest wait first', '12 customers', w)}${queueBox(men.map(qrow), 'Showing all 12 of Men DHA-2.')}</div></main>`;
  pairs.push({
    id: 'location-filter', title: 'A location’s own view, filtered before the cut',
    note: 'The app sends the screens only the 60 longest waits across all locations, and the location views filter those 60. At the owner’s volume (about 400 waiting) the 60 longest all belong to F-11 and DHA-2, so Men DHA-2’s view says “Nobody is waiting” and “All caught up” while the title-bar pill beside it says 12. The proposal filters first: a location’s view is built from all of that location’s waiting customers, and says how many it shows.',
    today: (w) => shell(T({ active: 'line', scope: 'Men DHA-2', badge: 396, counts, fresh: FRESH_TODAY, needs: 0 }), emptyToday, w),
    proposed: (w) => shell({ active: 'line', scope: 'Men DHA-2', badge: 396, counts, fresh: { text: 'Read 20 s ago', short: 'Read 20 s ago' }, needs: 0 }, proposed(w), w),
  });
}

// ---- 8. All locations at volume: the cut is shown --------------------------------------------------------------------------------
{
  const names = [['Zainab T.', 'DHA-2', 'Still waiting to hear if 3pm is confirmed', '5 h 12 min'], ['Ayesha K.', 'F-11', 'Group booking price? Date is 14 Nov', '4 h 51 min'], ['Sara M.', 'F-11', 'Can I move my 5pm to tomorrow?', '4 h 30 min'], ['Bilal R.', 'Men DHA-2', 'Is a walk-in possible today?', '4 h 2 min'], ['Rabia N.', 'F-11', 'Voice message · 0:42', '3 h 48 min']];
  const rows = names.map(([name, loc, pv, w]) => ({ name, ch: 'wa', loc, pv, wait: [w.split(' ')[0], w.split(' ').slice(1).join(' ')], min: 99, tone: 'late', status: `${w} past target` }));
  const counts = { All: 396, 'F-11': 241, 'DHA-2': 143, 'Men DHA-2': 12 };
  const people = rows.map((p) => ({ ...p }));
  const main = (w, mode) => `<main class="main">${mode === 'today'
    ? head('60 customers are waiting', '<b class="late">60 are past your 15-minute target</b>, none more pass it in the next five minutes. Today 82% of measured replies were within target.', btn('refresh', 'Read now'))
    : head('396 customers are waiting', '<b class="late">352 are past your 15-minute target</b>, 11 more pass it in the next five minutes. Today 82% of measured replies were within target.', btn('refresh', 'Read now'))}
    ${zoomed(w, track({ people, notes: mode === 'today' ? { 'F-11': '37 waiting, 37 late', 'DHA-2': '21 waiting, 21 late', 'Men DHA-2': '2 waiting, 2 late' } : { 'F-11': '241 waiting, 216 late', 'DHA-2': '143 waiting, 126 late', 'Men DHA-2': '12 waiting, 10 late' } }))}
    <div class="work">${qhead('Longest wait first', mode === 'today' ? '60 customers' : '396 customers', w)}${queueBox(rows.map(qrow), mode === 'today' ? '' : 'Showing the longest 60 of 396. Choose a location above to see all of its own.')}</div></main>`;
  pairs.push({
    id: 'queue-cut', title: 'All locations at volume: the cut says so',
    note: 'With about 400 customers waiting the screens only ever receive the 60 longest waits, and the headline, the lane notes and “Longest wait” count those 60 as if they were everyone: “60 customers are waiting” beside a title-bar total of 396. The proposal counts all of them and says where the list stops, in the one place a person would otherwise think the list is complete.',
    today: (w) => shell(T({ active: 'line', badge: 396, counts, fresh: FRESH_TODAY, needs: 0 }), main(w, 'today'), w),
    proposed: (w) => shell({ active: 'line', badge: 396, counts, fresh: { text: 'Read 20 s ago', short: 'Read 20 s ago' }, needs: 0 }, main(w, 'proposed'), w),
  });
}

// ---- 9. "All caught up" only when something was measured ------------------------------------------------------------------------------
{
  const todayMain = `<main class="main">${head('Nobody is waiting', 'Today 82% of measured replies were within target.', btn('refresh', 'Read now'))}
    <div class="panel" style="display:grid;grid-template-columns:22px 1fr;gap:12px;align-items:start"><span style="color:var(--ok)">${ic('check', 20)}</span><span><b style="font-weight:600">All caught up</b><br><span class="sub">The line fills in as soon as someone writes. 2 chats were closed by the “ended the chat” rule; see Set aside.</span></span></div></main>`;
  const notYet = `<main class="main">${head('Reading now', `This PC last read on ${LAST}, when nobody was waiting. Nothing is counted as current until each account’s first read lands, so this screen does not say “caught up” yet.`, btn('refresh', 'Read now'))}
    <div class="strip">${[['F-11 WhatsApp', 'wa'], ['F-11 Instagram', 'ig'], ['DHA-2 WhatsApp', 'wa'], ['DHA-2 Instagram', 'ig'], ['Men DHA-2 WhatsApp', 'wa']].map(([a, c]) => chipx(a, c, false)).join('')}</div>
    <div class="note-card"><b>Why it takes a minute or two</b>WhatsApp needs one to two minutes after the app starts to build its chats on this PC. Instagram is usually quicker. The first read of each account replaces this page.</div></main>`;
  const measured = `<main class="main">${head('Nobody is waiting', 'Every account was read in the last 2 minutes. Today 82% of measured replies were within target.', btn('refresh', 'Read now'))}
    <div class="panel" style="display:grid;grid-template-columns:22px 1fr;gap:12px;align-items:start"><span style="color:var(--ok)">${ic('check', 20)}</span><span><b style="font-weight:600">All caught up</b><br><span class="sub">All 5 accounts were read at 12:34 pm. The line fills in as soon as someone writes. 2 chats were closed by the “ended the chat” rule; see Set aside.</span></span></div></main>`;
  const partial = `<main class="main">${head('Nobody is waiting in the accounts being read', '2 accounts are not being read, so this says nothing about their customers: DHA-2 WhatsApp needs signing in, and Men DHA-2 WhatsApp’s page did not load.', btn('refresh', 'Read now'))}
    <div class="panel" style="display:grid;grid-template-columns:22px 1fr auto;gap:12px;align-items:start">${'<span>' + ic('alert', 20) + '</span>'}<span><b style="font-weight:600">Not all caught up</b><br><span class="sub">3 of 5 accounts were read at 12:34 pm, and nobody is waiting in them. The other 2 are named in Needs you.</span></span><span style="display:flex;gap:6px">${btn('qr', 'Sign in', 'primary')}${btn('', 'See Needs you', 'quiet')}</span></div></main>`;
  const ok = { text: 'Read 20 s ago', short: 'Read 20 s ago' };
  pairs.push({
    id: 'caught-up', title: '“All caught up” only when something was measured',
    note: 'The empty line says “Nobody is waiting” and “All caught up” whenever the queue is empty, including before the first read, with every account signed out, or on a snapshot from days ago. An empty list and an unread list look the same. The proposal chooses the words from what was read: before the first read the screen says it is reading and names each account; “All caught up” appears only when every account was read; when some are not being read it says so instead.',
    today: (w) => shell(T({ active: 'line', badge: 0, counts: { All: 0, 'F-11': 0, 'DHA-2': 0, 'Men DHA-2': 0 }, fresh: { text: 'Updated 2 days ago — press Read now for current numbers' }, needs: 0 }), todayMain, w),
    proposed: (w) => shell({ active: 'line', badge: '—', counts: { All: '—', 'F-11': '—', 'DHA-2': '—', 'Men DHA-2': '—' }, fresh: { text: `Oldest read ${LAST} · 5 reading now`, short: `Oldest read ${LAST}`, ring: true }, needs: 0 }, notYet, w),
    extra: [
      { id: 'proposed-measured', tag: 'Proposed, once every account has been read', html: (w) => shell({ active: 'line', badge: 0, counts: { All: 0, 'F-11': 0, 'DHA-2': 0, 'Men DHA-2': 0 }, fresh: ok, needs: 0 }, measured, w) },
      { id: 'proposed-partial', tag: 'Proposed, when some accounts are not being read', html: (w) => shell({ active: 'line', badge: '0+', counts: { All: '0+', 'F-11': '0+', 'DHA-2': '—', 'Men DHA-2': '—' }, fresh: { text: 'Oldest read Fri 12:34 pm · 2 not reading', short: 'Read 12:34 pm · 2 not reading', ring: true }, needs: 2 }, partial, w) },
    ],
  });
}
