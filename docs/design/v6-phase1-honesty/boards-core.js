// Phase 1, honesty on screen: shared pieces. Built on the Front Desk render library (../v6-front-desk/lib.js and
// charts.js: icons, tokens, the line's look). Same labels as the app as built in v6/ui today; where the library and
// the built app differ, the built one wins (Find and Help in the title bar, Reviews/Reports/Assistant in the rail).
//
// The scene on every board: Friday 12:32 pm. This PC last read on Tuesday at 6:10 pm and was started two minutes
// ago. Business hours 11:00 to 21:00, so waits count in opening hours only. Invented customers; the owner's own
// account and location names, as in every Front Desk board.

const SIZES = { desk: [1440, 900], narrow: [1100, 700] };
const LOCS3 = ['F-11', 'DHA-2', 'Men DHA-2'];
const CH = { wa: 'WhatsApp', ig: 'Instagram' };
const pairs = [];
const LAST = 'Tue 6:10 pm';
Object.assign(S, { help: '<circle cx="8" cy="8" r="5.8"/><path d="M6.3 6.4a1.8 1.8 0 1 1 2.7 1.5c-.6.4-1 .8-1 1.5M8 11.7v.1"/>' });
const n = (v) => v.toLocaleString('en-GB');
const dots = (s = 14) => ic('more', s);
const btn = (icon, label, kind = '') => `<button class="btn ${kind}">${icon ? ic(icon, 14) : ''}${label}</button>`;
const nb = (t) => `<b style="white-space:nowrap">${t}</b>`;

// ---- the shell: title bar, rail, at either width ----------------------------------------------------------
// o: { active, scope, counts, fresh:{text, short, ring}, needs, needsOpen, badge, legacy }
// `legacy` draws the title bar as the app has it today (no nowrap, so it wraps at 1100: R5).
function tb(o, w) {
  const { scope = 'All', counts, fresh, needs = 0, needsOpen = false, legacy = false } = o;
  const compact = !legacy && w === 'narrow';
  const keys = ['All', ...LOCS3];
  return `<header class="tb ${legacy ? '' : 'fixed'} ${compact ? 'compact' : ''}">
    <div class="mark">U</div><span class="tb-name">Unified Messenger</span>
    <div class="scope" role="group" aria-label="Locations">${keys.map((k) => `<button aria-pressed="${k === scope}">${k === 'All' ? 'All locations' : k} <b class="num">${counts[k]}</b></button>`).join('')}</div>
    <div class="tb-right">
      <span class="fresh"><i class="${fresh.ring ? 'ring' : ''}"></i>${compact && fresh.short ? fresh.short : fresh.text}</span>
      <button class="needs" aria-expanded="${needsOpen}">${ic('bell', 14)}Needs you${needs ? ` <span class="dot num">${needs}</span>` : ''}</button>
      <button class="find" aria-label="Find">${ic('search', 14)}<kbd>Ctrl K</kbd></button>
      <button class="helpb" aria-label="Help">${ic('help', 16)}</button>
      ${theme3()}
      <div class="win"><span>${ic('min', 14)}</span><span>${ic('max', 13)}</span><span>${ic('x', 14)}</span></div>
    </div>
  </header>`;
}
function railBar(o) {
  const item = (key, icon, label, badge) => `<button aria-current="${o.active === key ? 'page' : 'false'}">${ic(icon, 20, 1.6)}<span>${label}</span>${badge ? `<span class="badge num">${badge}</span>` : ''}</button>`;
  return `<nav class="rail">${item('line', 'line', 'The line', o.badge)}${item('accounts', 'grid', 'Accounts')}${item('reviews', 'reviews', 'Reviews')}${item('reports', 'chart', 'Reports')}${item('assistant', 'spark', 'Assistant')}<div class="foot">${item('help', 'help', 'Help')}${item('settings', 'gear', 'Settings')}</div></nav>`;
}
const shell = (o, inner, w) => {
  const [W, H] = SIZES[w];
  return `<div class="app" style="width:${W}px;height:${H}px">${tb(o, w)}<div class="body">${railBar(o)}${inner}</div></div>`;
};
const drawer = (inner) => `<div class="scrim"></div><aside class="drawer" aria-label="Needs you"><h3>Needs you</h3>${inner}</aside>`;

// ---- page pieces ----------------------------------------------------------------------------------------------
const head = (h1, p, actions = '', eyebrow = '') => `<div class="headline"><div>${eyebrow}<h1>${h1}</h1><p>${p}</p></div>${actions ? `<div class="actions">${actions}</div>` : ''}</div>`;
const tiles = (list) => `<div class="facts" style="grid-template-columns:repeat(${list.length},minmax(0,1fr))">${list.map(([l, v, u, note, tone = 'ink-3', cls = '']) => `<div class="fact ${cls}"><span>${l}</span><b class="num">${v}${u ? `<small>${u}</small>` : ''}</b><em style="color:var(--${tone})">${note}</em></div>`).join('')}</div>`;

// A queue row. p: { name, ch, loc, pv, wait:[value, unit], tone: late|due|ok|asof|unk, status, word }
function qrow(p) {
  const [v, u] = p.wait;
  const st = p.status ? `<span class="status ${p.tone === 'late' ? 'late' : p.tone === 'due' ? 'due' : p.tone === 'unk' ? 'unk' : p.tone === 'asof' ? 'asof' : 'ok'}">${p.status}</span>` : '<span></span>';
  return `<div class="row ${p.tone}"><span class="wait ${p.tone} ${p.word ? 'word' : ''}">${v}${u ? `<small>${u}</small>` : ''}</span>
    <span class="who"><b>${p.name}</b><span>${p.pv}</span></span>
    <span class="acct">${ic(chIcon[p.ch], 15)}${p.loc} ${CH[p.ch]}</span>${st}</div>`;
}
const qgroup = (icon, title, sub) => `<div class="qgroup">${icon}${title}${sub ? `<span class="sub"> ${sub}</span>` : ''}</div>`;
const queueBox = (rows, foot = '') => `<div class="queue">${rows.join('')}${foot ? `<div class="qfoot">${foot}</div>` : ''}</div>`;
const qhead = (title, count, w, keys = true) => `<div class="qhead"><strong>${title}</strong><span>${count}</span>${keys && w !== 'narrow' ? `<span class="keys"><kbd>J</kbd><kbd>K</kbd> move <kbd>Enter</kbd> open chat <kbd>H</kbd> handled <kbd>S</kbd> snooze 1 hour</span>` : ''}</div>`;

// The line: the library's own track, with the three kinds of token the proposal needs.
// people: [{ name, loc, min, tone }]; tone is late|due|ok (known), asof (an earlier read), unk (answer not known).
function track({ people, notes, legendExtra = '', sel = null, only = null }) {
  const W = 1100, OVER = 1030;
  const x = (m) => (m > 60 ? OVER + (W - OVER) / 2 : (m / 60) * OVER);
  const lanes = LOCS3.filter((k) => !only || only.includes(k)).map((key) => {
    const here = people.filter((p) => p.loc === key).sort((a, b) => a.min - b.min);
    const rows = [-Infinity, -Infinity];
    const toks = here.map((p) => {
      const px = x(p.min);
      let r = rows.findIndex((last) => px - last >= 31);
      if (r < 0) r = rows[0] <= rows[1] ? 0 : 1;
      rows[r] = px;
      const top = here.length > 1 ? (r === 0 ? 5 : 33) : 19;
      return `<span class="tok ${p.tone} ${sel === p.name ? 'sel' : ''}" style="left:${px}px;top:${top}px" title="${p.name}, ${p.min} min">${initials(p.name)}</span>`;
    }).join('');
    return `<div class="lane-label"><b>${key}</b><span>${notes[key]}</span></div>
      <div class="lane"><div class="zone-due" style="left:${x(10)}px;width:${x(15) - x(10)}px"></div><div class="zone-late" style="left:${x(15)}px;width:${OVER - x(15)}px"></div><div class="zone-over" style="left:${OVER}px;right:0"></div>${toks}</div>`;
  }).join('');
  const ticks = [0, 5, 10, 15, 20, 30, 40, 50, 60].map((m) => `<span style="left:${x(m)}px">${m === 0 ? '0 min' : m}</span>`).join('') + `<span style="left:${x(61)}px">60+</span>`;
  return `<section class="line" aria-label="The line">
    <div class="line-top"><strong>The line</strong><span>minutes waited, counted in opening hours only</span>
      <div class="legend"><span><i style="border-color:var(--m-ok)"></i>On time</span><span><i style="border-color:var(--m-due)"></i>Due within 5 min</span><span><i style="border-color:var(--m-late);background:var(--m-late)"></i>Past target</span>${legendExtra}</div></div>
    <div class="lanes">
      <div style="position:absolute;left:150px;top:26px;bottom:24px;width:${W}px;pointer-events:none"><div class="target" style="left:${x(15)}px;top:-0px"><span style="top:-22px">Target 15 min</span></div></div>
      <div style="grid-column:1/3;height:26px"></div>
      ${lanes}
      <div class="axis">${ticks}</div>
    </div>
  </section>`;
}
const zoomed = (w, html) => `<div style="${w === 'narrow' ? 'zoom:.72' : ''}">${html}</div>`;

// ---- Accounts grid -----------------------------------------------------------------------------------------------
const cellX = (kind, stateText, dot, ring, body) => `<div class="cell ${kind}"><span class="state"><i class="${ring ? 'ring' : ''}" style="background:${dot}"></i>${stateText}</span>${body}</div>`;
const rowBtns = (...labels) => `<div style="display:flex;gap:6px;flex-wrap:wrap">${labels.map((l, i) => (l === 'Open page' ? btn('open', l) : btn('', l, i ? 'quiet' : ''))).join('')}</div>`;
const OFF = cellX('off', 'Open, no figures', 'var(--line-2)', false, `<p>This channel has no reader yet, so it shows no figures rather than zeroes.</p><div style="display:flex;gap:6px">${btn('open', 'Open page')}${btn('', 'Edit', 'quiet')}</div>`);
const reading = (waiting, p = '', dim = false) => `<span class="big num ${dim ? 'dim' : ''}">${waiting}<small>waiting</small></span>${p ? `<p>${p}</p>` : ''}${rowBtns('Open page', 'Figures', 'Edit')}`;
function accountsGrid(cells, locHeads) {
  const [f, d, m] = cells;
  return `<div class="board-grid">
    <div class="bg-h" style="border-right:0"></div>
    <div class="bg-h" style="border-left:1px solid var(--line)">${ic('chat', 15)}WhatsApp</div>
    <div class="bg-h" style="border-left:1px solid var(--line)">${ic('ig', 15)}Instagram</div>
    <div class="bg-h" style="border-left:1px solid var(--line)">${ic('star', 15)}Google reviews</div>
    <div class="bg-loc"><b>F-11</b><span>${locHeads[0]}</span></div>${f.join('')}
    <div class="bg-loc"><b>DHA-2</b><span>${locHeads[1]}</span></div>${d.join('')}
    <div class="bg-loc"><b>Men DHA-2</b><span>${locHeads[2]}</span></div>${m.join('')}
  </div>`;
}
const readers = (wa, ig) => `<div class="readers">
  <div class="reader">${ic('chat', 18)}<span><b>WhatsApp reader</b><br><span class="sub" style="font-size:12.5px;color:var(--ink-2)">${wa[0]}</span></span>${wa[1]}</div>
  <div class="reader">${ic('ig', 18)}<span><b>Instagram reader</b><br><span class="sub" style="font-size:12.5px;color:var(--ink-2)">${ig[0]}</span></span>${ig[1]}</div></div>`;
const chipOk = `<span class="chip ok">${ic('check', 12)}Healthy</span>`;

// ---- shared scene data ------------------------------------------------------------------------------------------------
// Live on this read (Instagram read just now): Ayesha, Amna, Sana. Carried from Tue 6:10 pm (WhatsApp, reading now): ten.
const LIVE = [
  { name: 'Ayesha K.', ch: 'ig', loc: 'F-11', pv: 'Group booking price? Date is 14 Nov', wait: ['1', 'day 4 h'], min: 99, tone: 'late', status: '1 day 3 h past target' },
  { name: 'Sana Q.', ch: 'ig', loc: 'DHA-2', pv: 'Do you do same-day appointments?', wait: ['41', 'min'], min: 41, tone: 'late', status: '26 min past target' },
  { name: 'Amna H.', ch: 'ig', loc: 'F-11', pv: 'Photo', wait: ['26', 'min'], min: 26, tone: 'late', status: '11 min past target' },
];
const CARRIED = [
  ['Zainab T.', 'wa', 'DHA-2', 'Still waiting to hear if 3pm is confirmed', 71, '1', 'day 2 h'],
  ['Sara M.', 'wa', 'F-11', 'Can I move my 5pm to tomorrow?', 38, '1', 'day 1 h'],
  ['Bilal R.', 'wa', 'Men DHA-2', 'Is a walk-in possible today?', 29, '1', 'day 1 h'],
  ['Rabia N.', 'wa', 'F-11', 'Voice message · 0:42', 24, '1', 'day'],
  ['Hira A.', 'wa', 'F-11', 'Any slot on Saturday morning?', 17, '1', 'day'],
  ['Maryam D.', 'wa', 'DHA-2', 'Running 10 min late, sorry', 14, '23', 'h'],
  ['Omar K.', 'wa', 'Men DHA-2', 'Price for a full service?', 13, '23', 'h'],
  ['Mahnoor S.', 'wa', 'F-11', 'Is anyone free this afternoon?', 12, '23', 'h'],
  ['Noor F.', 'wa', 'F-11', 'Consultation kitna ka hai?', 9, '23', 'h'],
  ['Kinza W.', 'wa', 'DHA-2', 'Ok, and the address?', 7, '23', 'h'],
].map(([name, ch, loc, pv, min, v, u]) => ({ name, ch, loc, pv, min, wait: [v, u] }));
// Today's app: all thirteen as current, waits worked out against now, nothing says the WhatsApp ones are two days old.
const TODAY_ALL = [...LIVE, ...CARRIED.map((p) => ({ ...p, tone: 'late', min: 99, status: p.wait[1].startsWith('day') ? 'Past target' : 'Past target' }))];
const COUNTS_TODAY = { All: 13, 'F-11': 7, 'DHA-2': 4, 'Men DHA-2': 2 };
const COUNTS_GAP = { All: '3+', 'F-11': '2+', 'DHA-2': '1+', 'Men DHA-2': '—' };
const FRESH_TODAY = { text: 'Updated just now' };
const FRESH_GAP = { text: `Oldest read ${LAST} · 3 reading now`, short: `Oldest read ${LAST}`, ring: true };
