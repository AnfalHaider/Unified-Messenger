// Phase 3, the sync line. Settings › Workspace (where the owner looks), and Needs you (only after fifteen minutes).
// Scene: Friday 2:12 pm. The marks sync last succeeded at 2:01 pm and has been refused since 2:02 pm; the next try is 2:14 pm.
// Built on the same shell as the Phase 1 boards (../v6-phase1-honesty/boards-core.js).

const TS = (o) => ({ ...o, legacy: true });
const NORMAL = { All: 12, 'F-11': 7, 'DHA-2': 3, 'Men DHA-2': 2 };
const FR = { text: 'Read 20 s ago', short: 'Read 20 s ago' };
const SECTIONS = ['Look and reading', 'Opening hours', 'Notifications', 'Saved replies', 'Assistant', 'Workspace', 'Privacy', 'About'];
const stabs = `<nav class="stabs">${SECTIONS.map((t) => `<button aria-current="${t === 'Workspace' ? 'page' : 'false'}">${t}</button>`).join('')}</nav>`;
const WS = 'Riverside Trading';

const settingsPage = (panel, w) => `<main class="main"><div class="headline"><div><h1>Settings</h1><p>Kept on this PC. Settings marked as shared follow every PC in your workspace once it is connected.</p></div></div>
  <div class="settings" style="${w === 'narrow' ? 'grid-template-columns:170px minmax(0,1fr);gap:24px' : ''}">${stabs}<div style="display:grid;gap:22px;align-content:start;min-width:0">
    <div class="sgroup"><h3>Your workspace</h3>${panel}</div>
    <div class="grid2"><div class="panel"><h3>If a PC goes offline for a week</h3><p class="sub" style="margin:0">After 7 days without checking in, the app asks that PC to reconnect before it shows anything.</p></div>
    <div class="panel"><h3>What syncs</h3><p class="sub" style="margin:0">Accounts, locations, opening hours, holidays, targets and saved replies. Customer data never syncs.</p></div></div>
  </div></div></main>`;

const wsHead = `<div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap"><div style="display:grid;gap:2px"><b style="font-weight:600">${WS}</b><span class="sub">You are an admin: changes made here reach the workspace.</span></div><div style="margin-left:auto">${btn('', 'Sync now')}</div></div>`;

const todayPanel = `<div class="panel" style="display:grid;gap:10px">${wsHead}<span class="sub" role="status">Setup in step with the workspace, last checked 18 Dec, 8:04 am.</span></div>`;

const setupRow = `<div class="syncrow"><i class="sdot"></i><span><b>Setup is in step with the workspace</b><span class="d">Last checked today, 8:04 am, and again every 6 hours.</span></span><span></span></div>`;
const okMarks = `<div class="syncrow"><i class="sdot"></i><span><b>Last sync succeeded at 2:11 pm</b><span class="d">Handled, snoozed and not-a-customer marks reach the other PCs in your workspace at each sync.</span></span><span></span></div>`;
const refused = `<div class="syncrow"><i class="sdot warn"></i><span><b class="due">Sync refused since 2:02 pm · trying again at 2:14 pm</b><span class="d">The workspace’s service told this PC to slow down. Last sync succeeded at 2:01 pm. Marks you make now stay on this PC (3 waiting to be sent) and go when it works.</span></span><span></span></div>`;
const unreachable = `<div class="syncrow"><i class="sdot warn"></i><span><b class="due">Can’t reach the workspace since 2:02 pm · trying again at 2:14 pm</b><span class="d">This PC could not reach the workspace. Is it online? Last sync succeeded at 2:01 pm. Marks you make now stay on this PC (3 waiting to be sent) and go when it works.</span></span><span></span></div>`;
const panelOf = (rows) => `<div class="panel" style="display:grid;gap:6px">${wsHead}<div style="margin-top:4px">${rows}${setupRow}</div></div>`;

pairs.push({
  id: 'sync-settings', title: 'Settings › Workspace: when the last sync succeeded',
  note: 'The workspace panel is where an owner or admin looks to see whether their PC is connected. Today it shows one line, the setup check (every six hours), so while the marks sync is being refused it still reads “in step”, and the owner has no way to tell that a Handled on this PC has not reached anyone. The proposal gives the marks sync its own row above the setup row: the time of the last sync that succeeded, and when it is failing, since when, why, when it tries again, and how many marks are waiting. A refusal (the service says slow down) and a network fault (this PC cannot reach it) have different words, so a quota problem never reads as “check your internet”. The dot is the same healthy green the readers use, and the existing amber for a fault; nothing is red, because a late sync is not a late customer.',
  today: (w) => shell(TS({ active: 'settings', badge: 12, counts: NORMAL, fresh: { text: 'Updated just now' }, needs: 0 }), settingsPage(todayPanel, w), w),
  proposed: (w) => shell({ active: 'settings', badge: 12, counts: NORMAL, fresh: FR, needs: 0 }, settingsPage(panelOf(okMarks), w), w),
  extra: [
    { id: 'proposed-refused', tag: 'Proposed, the service refuses (the 429 case)', html: (w) => shell({ active: 'settings', badge: 12, counts: NORMAL, fresh: FR, needs: 0 }, settingsPage(panelOf(refused), w), w) },
    { id: 'proposed-unreachable', tag: 'Proposed, this PC cannot reach the workspace', html: (w) => shell({ active: 'settings', badge: 12, counts: NORMAL, fresh: FR, needs: 0 }, settingsPage(panelOf(unreachable), w), w) },
  ],
});

// ---- Needs you, after fifteen minutes --------------------------------------------------------------------------------------------
{
  const page = () => `<main class="main">${head('12 customers are waiting', '<b class="late">5 are past your 15-minute target</b>, 2 more pass it in the next five minutes.', btn('refresh', 'Read now'))}
    ${tiles([['Waiting now', 12, 'customers', '9 WhatsApp · 3 Instagram', 'late'], ['Past target', 5, 'over 15 min', '2 more in the next 5 min', 'late'], ['Longest wait', 46, 'min', 'Bilal R. · Men DHA-2 WhatsApp', 'late'], ['Answered on time', 82, '%', 'Target 90%', 'due']])}</main>`;
  const nothing = `<div class="todo" style="grid-template-columns:22px 1fr"><span style="color:var(--ok)">${ic('check', 18)}</span><span><b>Nothing needs you</b><span>Every account is signed in and being read.</span></span></div>`;
  const item = `<h4>Workspace</h4><div class="todo"><span style="color:var(--due)">${ic('alert', 18)}</span><span><b>Sync refused since 2:02 pm</b><span>The workspace’s service told this PC to slow down. Marks you make now stay on this PC (3 waiting to be sent). Last sync succeeded at 2:01 pm.</span></span>${btn('gear', 'Open Settings')}</div>`;
  pairs.push({
    id: 'sync-needs-you', title: 'Needs you: a sync that has failed for fifteen minutes',
    note: 'A refused sync is usually a blip, and the marks are kept on this PC, so nothing is lost: the Settings line is enough for the first fifteen minutes. After fifteen minutes of continuous failure it joins Needs you under its own heading, with the same words and a button to the Settings line, and the title-bar count goes to 1. It clears on the first successful sync. A network fault that lasts fifteen minutes reads “Can’t reach the workspace since 2:02 pm” in the same place. Scene here: 2:19 pm.',
    today: (w) => `<div style="position:relative">${shell(TS({ active: 'line', badge: 12, counts: NORMAL, fresh: { text: 'Updated just now' }, needs: 0, needsOpen: true }), page(), w)}${drawer(nothing)}</div>`,
    proposed: (w) => `<div style="position:relative">${shell({ active: 'line', badge: 12, counts: NORMAL, fresh: FR, needs: 1, needsOpen: true }, page(), w)}${drawer(item)}</div>`,
  });
}
