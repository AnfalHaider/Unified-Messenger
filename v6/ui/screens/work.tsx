// The day's work: the line, a chat docked beside it, what was set aside, and the morning digest.
// All of it reads the real view model, the customer panel included; suggested replies come from the local
// assistant (Phase 5), drafted on this PC and copied by hand.
import { useEffect, useMemo, useRef, useState } from 'react';
import type { LineView, QueueRow, UiState } from '../../app/view-model.ts';
import { CHANNELS, type ChannelId } from '../../core/config.ts';
import { Spark, TheLine, toneInk, waitLabel } from '../charts.tsx';
import { channelIcon, Icon } from '../icons.tsx';
import { bridge, Btn, Chip, Facts, Headline, isPreview, type Nav, Panel, plural, type ScreenProps, Wait, waitText, type Fact } from '../parts.tsx';

const rowKey = (r: QueueRow) => `${r.accountId}:${r.key}`;
/** Snoozing from the line or the dock is always an hour; the keys hint says so. */
const SNOOZE_MINUTES = 60;

/** Handled or snoozed: the row leaves, so the one after it (or before, at the end) takes its place. */
function takeOffLine(rows: QueueRow[], r: QueueRow, how: 'handled' | 'snooze'): QueueRow | undefined {
  const i = rows.findIndex((x) => rowKey(x) === rowKey(r));
  if (how === 'handled') bridge.markHandled(r.accountId, r.key);
  else bridge.snooze(r.accountId, r.key, SNOOZE_MINUTES);
  return rows[i + 1] ?? rows[i - 1];
}

/** H and S from the keyboard, unless something else has it. */
const actionKey = (e: KeyboardEvent, overlay: unknown): 'handled' | 'snooze' | null =>
  overlay || e.ctrlKey || e.metaKey || e.altKey || (e.target as HTMLElement).closest('input, textarea') ? null
    : e.key === 'h' ? 'handled' : e.key === 's' ? 'snooze' : null;
const statusText = (r: QueueRow, target: number) =>
  r.tone === 'late' ? `${waitText(r.waited - target).join(' ')} past target` : r.tone === 'due' ? `Due in ${Math.max(0, target - r.waited)} min` : 'On time';

/** Locations for the lanes: every configured one, in the order the rollup gives, so an empty lane still shows. */
export const laneNames = (state: UiState) => {
  const names = state.locations.map((l) => l.name);
  for (const r of state.queue) if (!names.includes(r.location || 'No location')) names.push(r.location || 'No location');
  return names.length ? names : ['No location'];
};

/** The rows counted for a location, from the view model's own line for it: the filter has already run before the cut. */
export function scoped(state: UiState, scope: string) {
  return (state.lines[scope] ?? state.lines.All).rows;
}

// ---- the line ----------------------------------------------------------------------------------------------

/** The indicators above the line. Every count is the view model's, of the whole filtered queue, never of the rows drawn;
 *  today's measured figures are the whole business either way, and say so when a location is chosen. */
function lineFacts(state: UiState, line: LineView, scope: string, target: number): Fact[] {
  const longest = line.rows[0];
  const onTime = state.figures.find((f) => f.label === 'Answered on time');
  const firstReply = state.figures.find((f) => f.label === 'First reply');
  const caughtUp = state.figures.find((f) => f.label === 'Caught up');
  const everywhere = scope === 'All' ? '' : ', across every location';
  const [longestValue, longestUnit] = longest ? waitText(longest.waited) : ['—', ''];
  const none = line.current === 0 && line.accounts > 0; // nothing here has a read from this run
  const plus = line.atLeast ? '+' : '';
  const soFar = line.atLeast ? 'so far' : '';
  return [
    { label: 'Waiting now', value: none ? '—' : `${line.total}${plus}`, unit: none ? '' : soFar || (line.total === 1 ? 'customer' : 'customers'),
      note: none ? 'Not read yet on this run' : line.atLeast ? (line.floorNote || 'Some chats are not counted yet') : line.channelCounts.map((c) => `${c.count} ${c.name}`).join(' · ') || 'Nobody is waiting',
      tone: none || line.atLeast ? 'neutral' : line.late ? 'late' : line.total ? 'due' : 'ok' },
    { label: 'Past target', value: none ? '—' : `${line.late}${plus}`, unit: none ? '' : `over ${target} min`,
      note: none ? '' : line.atLeast ? 'so far' : line.due ? `${line.due} more in the next 5 min` : 'None due in the next few minutes', tone: none ? 'neutral' : line.late ? 'late' : 'ok' },
    { label: 'Longest wait', value: none ? '—' : longestValue, unit: none ? '' : longestUnit,
      note: none ? '' : longest ? `${longest.customer} · ${longest.accountName}${line.atLeast ? ', so far' : ''}` : 'Nobody is waiting',
      tone: none ? 'neutral' : longest ? longest.tone : 'ok' },
    { label: 'Caught up', value: caughtUp?.value ?? '—', unit: caughtUp?.value === '—' ? '' : '%', note: `${caughtUp?.note ?? ''}${caughtUp?.value === '—' ? '' : everywhere}`, tone: caughtUp?.tone ?? 'neutral' },
    { label: 'Answered on time', value: onTime?.value && onTime.value !== '—' ? onTime.value : 'None yet', unit: !onTime?.value || onTime.value === '—' ? '' : '%', note: `${!onTime?.value || onTime.value === '—' ? 'No reply measured today' : onTime.note}${everywhere}`, tone: onTime?.tone ?? 'neutral' },
    { label: 'First reply', value: firstReply?.value && firstReply.value !== '—' ? firstReply.value : 'None yet', unit: !firstReply?.value || firstReply.value === '—' ? '' : 'min median', note: `${!firstReply?.value || firstReply.value === '—' ? 'No reply measured today' : firstReply.note}${everywhere}`, tone: firstReply?.tone ?? 'neutral' },
  ];
}

/** One cell per account in view: what its reader is doing, in the words every other screen uses (core/read-state.ts). */
/** "9:11 pm": lower case, one plain space, like every other time on the screen (Design, ruling 11). */
const clock12 = (d: Date) => d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }).replace(/[\s\u202f\u00a0]*([AP])M$/i, (_m, x: string) => ` ${x.toLowerCase()}m`);

function ReadStrip({ state, scope }: { state: UiState; scope: string }) {
  const accounts = state.accounts.filter((a) => a.counted && a.reads && !a.signedOut && (scope === 'All' || (a.location || 'No location') === scope));
  const shown = accounts.map((a) => ({ a, r: state.accountReads[a.id] })).filter((x) => x.r);
  // Only worth the room when something is not simply current: a strip of "Read just now" says nothing the title bar does not.
  if (!shown.length || shown.every((x) => x.r.current && !x.r.ring && !x.r.warn)) return null;
  return (
    <div className="readstrip" aria-label="What each account's reader is doing">
      {shown.map(({ a, r }) => {
        // The strip's chip is the freshness ("Read just now", "Read 20 s ago"); the Accounts cell keeps the steady "Reading" (Design, ruling 8).
        const fresh = r.current && r.label === 'Reading' ? /^(Read [^.]*)\.\s*(.*)$/.exec(r.detail) : null;
        return (
        <div key={a.id} className={r.warn ? 'warn' : undefined}>
          <b><Icon name={channelIcon(a.channel as ChannelId)} size={13} /> {a.name}</b>
          <span className="st"><i className={r.current && !r.ring ? 'dot' : 'ring'} />{fresh ? fresh[1] : r.label}</span>
          <span className="sub">{r.asOf && r.current === false ? `Last read ${r.asOf.replace(/^As of /, '')}` : fresh ? fresh[2] : r.detail}</span>
        </div>
        );
      })}
    </div>
  );
}

/** "A reading that is not this run's is dated, dimmed and counts nowhere." */
function asOfGroupHeader(line: LineView) {
  return line.asOfWhen === 'earlier reads' ? 'As of earlier reads' : `As of ${line.asOfWhen}`;
}

export function LineScreen({ state, nav, scope }: ScreenProps & { scope: string }) {
  const line = state.lines[scope] ?? state.lines.All;
  const rows = line.rows;
  const target = state.settings.slaMinutes;
  const [selected, setSelected] = useState<string | null>(rows[0] ? rowKey(rows[0]) : null);
  // The first row is selected whenever nothing is, or what was selected has left the list: after a gap there are no rows at first
  // render, and rows that arrive later must not leave Open chat, Handled and Snooze with nothing selected (QA-R20-9).
  useEffect(() => {
    if (rows[0] && !rows.some((r) => rowKey(r) === selected)) setSelected(rowKey(rows[0]));
  }, [rows, selected]);
  const { total, late, due } = line;
  const lanes = scope === 'All' ? laneNames(state) : [scope];
  const onTime = state.figures.find((f) => f.label === 'Answered on time');
  const firstReply = state.figures.find((f) => f.label === 'First reply');

  const act = (r: QueueRow, how: 'handled' | 'snooze') => {
    const next = takeOffLine(rows, r, how);
    setSelected(next ? rowKey(next) : null);
  };

  // J and K move, Enter opens the chat, H and S set it aside. Ignored while an overlay has the keyboard.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (nav.view.overlay || e.ctrlKey || e.metaKey || (e.target as HTMLElement).closest('input, textarea')) return;
      const i = rows.findIndex((r) => rowKey(r) === selected);
      const how = actionKey(e, nav.view.overlay);
      if (how && rows[i]) { act(rows[i], how); e.preventDefault(); return; }
      if (e.key === 'j' || e.key === 'ArrowDown') { const next = rows[Math.min(rows.length - 1, i + 1)]; if (next) setSelected(rowKey(next)); e.preventDefault(); }
      if (e.key === 'k' || e.key === 'ArrowUp') { const prev = rows[Math.max(0, i - 1)]; if (prev) setSelected(rowKey(prev)); e.preventDefault(); }
      if (e.key === 'Enter' && rows[i]) nav.go('dock', rows[i].accountId, rows[i].key);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [rows, selected, nav]);

  if (!state.reads) {
    return (
      <main className="main">
        <Headline title="No accounts are being read yet" actions={<Btn icon="grid" kind="primary" onClick={() => nav.go('accounts')}>Go to accounts</Btn>}>
          Sign in to a WhatsApp or Instagram account and the people waiting on it appear here. The app reads who is waiting and never sends anything.
        </Headline>
        <TheLine rows={[]} locations={lanes} target={target} />
      </main>
    );
  }

  const where = scope === 'All' ? 'across your locations' : `at ${scope}`;
  const asOfNote = line.asOfTotal > 0
    ? <> {plural(line.asOfTotal, 'more customer')} {line.asOfTotal === 1 ? 'was' : 'were'} waiting at the last read, {line.asOfWhen === 'earlier reads' ? 'in earlier reads' : line.asOfWhen}; they are shown dimmed until each account's read lands.</>
    : null;

  const openedNote = line.openedTotal > 0
    ? <> {plural(line.openedTotal, 'Instagram thread')} {line.openedTotal === 1 ? 'was' : 'were'} opened since {openedSince(line)} and may have been answered on the phone: {line.openedTotal === 1 ? 'it is' : 'they are'} listed apart, not counted.</>
    : null;

  // Nobody counted: say which of the honest states this is, and never "Nobody is waiting" about an account not read.
  if (total === 0) {
    const reading = line.current === 0 && line.accounts > 0;
    return (
      <main className="main">
        <Headline title={line.title} actions={<Btn icon="refresh" onClick={() => bridge.readNow()}>Read now</Btn>}>
          {reading
            ? <>{line.lastReadWhen ? <>This PC last read on {line.lastReadWhen}{line.asOfTotal === 0 && line.openedTotal === 0 ? ', when nobody was waiting' : ''}. </> : <>Nothing has been read yet on this PC. </>}Nothing is counted as current until each account’s first read lands{line.asOfTotal === 0 && line.openedTotal === 0 ? <>, so this screen does not say “caught up” yet.</> : <>.</>}{asOfNote}</>
            : line.caught?.title === 'All caught up'
              ? <>Every customer {where} has an answer. {line.fresh.text}.{onTime && onTime.value !== '—' && <> Today <b>{onTime.value}%</b> of measured replies were within target.</>}</>
              : line.partial
                ? <>Nobody is counted yet. {line.floorNote ? `${line.floorNote}.` : ''}{asOfNote}</>
                : <>{line.openedTotal > 0 ? openedNote : line.caught?.note} {asOfNote}</>}
        </Headline>
        <ReadStrip state={state} scope={scope} />
        {/* Nothing read on this run and nothing old to show: a sentence and why it takes a while, no chart (Design, ruling 9). */}
        {reading && line.asOfTotal === 0 && line.openedTotal === 0
          ? <Panel><b style={{ fontWeight: 600 }}>Why it takes a minute or two</b><br /><span className="sub">WhatsApp needs one to two minutes after the app starts to build its chats on this PC. Instagram is usually quicker. The first read of each account replaces this page.</span></Panel>
          : <TheLine rows={[]} asOfRows={line.asOfRows} openedRows={line.openedRows} locations={lanes} target={target} laneStats={line.laneStats} channelCounts={line.channelCounts} />}
        {line.caught && (
          <Panel style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: 16, alignItems: 'center' }}>
            <span className={line.caught.title === 'All caught up' ? 'caught-mark ok' : 'caught-mark'}>
              <Icon name={line.caught.title === 'All caught up' ? 'check' : 'more'} size={22} stroke={2} />
            </span>
            <span><b style={{ fontWeight: 600 }}>{line.caught.title}</b><br />
              <span className="sub">{line.caught.note}{line.caught.title === 'All caught up' && <> {state.split.closedAutomatically} chats were closed by the “ended the chat” rule; see Set aside.</>}</span></span>
          </Panel>
        )}
        {line.openedTotal > 0 && <div className="queue"><OpenedGroup line={line} nav={nav} /></div>}
        {line.asOfTotal > 0 && <AsOfQueue line={line} nav={nav} />}
      </main>
    );
  }

  return (
    <main className="main">
      <Headline title={line.title} actions={<Btn icon="refresh" onClick={() => bridge.readNow()}>Read now</Btn>}>
        {late > 0 ? <b className="late">{late}{line.atLeast ? '' : ''} {late === 1 ? 'is' : 'are'} past your {target}-minute target{line.atLeast ? ' so far' : ''}</b> : <b>Nobody is past your {target}-minute target{line.atLeast ? ' so far' : ''}</b>}
        {due > 0 ? `, ${due} more pass it in the next five minutes.` : '.'}
        {line.atLeast && line.floorNote && <> {line.floorNote.replace(/^(.*?) (still loading|not read yet)$/, (_m, who, why) => (why === 'still loading' ? `${who} ${/ and /.test(who) ? 'are' : 'is'} still being read. Their counts will go up as ${/ and /.test(who) ? 'they settle' : 'it settles'}.` : `${who} ${/ and /.test(who) ? 'have' : 'has'} not been read yet on this run.`))}</>}
        {asOfNote}
        {openedNote}
        {!line.atLeast && onTime && onTime.value !== '—' && firstReply && <> Today {onTime.value}% of measured replies were within target, with a median first reply of {firstReply.value} minutes.</>}
        {/* A read that stopped at its limit, said after the figures that are right. Follows the title bar's filter. */}
        {state.readCaps.filter((r) => r.inScope).map((r) => <span key={r.accountId}> <b style={{ whiteSpace: 'nowrap' }}>{r.accountName}</b>{r.headline}</span>)}
      </Headline>
      <ReadStrip state={state} scope={scope} />
      <Facts facts={lineFacts(state, line, scope, target)} />
      <TheLine rows={rows} asOfRows={line.asOfRows} openedRows={line.openedRows} locations={lanes} target={target} laneStats={line.laneStats} channelCounts={line.channelCounts} selected={selected}
        onSelect={(r) => setSelected(rowKey(r))} onOpen={(r) => { setSelected(rowKey(r)); nav.go('dock', r.accountId, r.key); }} />
      <div className="work">
        <div className="qhead"><strong>Longest wait first</strong>
          <span>{line.atLeast ? `${total.toLocaleString('en-GB')} so far${line.floorNote ? ` · ${line.floorNote}` : ''}` : plural(total, 'customer')}{line.openedTotal > 0 && ` · ${line.openedTotal} not known`}</span>
          <span className="keys"><kbd>J</kbd><kbd>K</kbd> move <kbd>Enter</kbd> open chat <kbd>H</kbd> handled <kbd>S</kbd> snooze 1 hour</span></div>
        <div className="queue">
          {rows.map((r) => {
            const key = rowKey(r);
            const sel = key === selected;
            return (
              <div key={key} className={`row ${r.tone} ${sel ? 'sel' : ''}`} onClick={() => setSelected(key)} onDoubleClick={() => nav.go('dock', r.accountId, r.key)}>
                <Wait minutes={r.waited} tone={r.tone} />
                <span className="who"><b>{r.customer}</b><span>{r.preview || 'No preview could be read'}</span></span>
                <span className="acct"><Icon name={channelIcon(r.channel)} size={15} /><span>{r.accountName}</span></span>
                {sel ? (
                  <div className="row-actions">
                    <Btn icon="open" kind="primary" onClick={() => nav.go('dock', r.accountId, r.key)}>Open chat</Btn>
                    <Btn icon="check" title="Answered another way. Returns if they write again." onClick={(e) => { e.stopPropagation(); act(r, 'handled'); }}>Handled</Btn>
                    <Btn icon="snooze" title="Off the line for an hour" onClick={(e) => { e.stopPropagation(); act(r, 'snooze'); }}>Snooze</Btn>
                  </div>
                ) : <span className={`status ${r.tone}`}>{statusText(r, target)}</span>}
              </div>
            );
          })}
          {line.cut && <div className="empty-line" style={{ padding: '12px 18px' }}>{line.cut}</div>}
          {line.openedTotal > 0 && <OpenedGroup line={line} nav={nav} />}
        </div>
      </div>
      {line.asOfTotal > 0 && <AsOfQueue line={line} nav={nav} />}
    </main>
  );
}

/** "Tue 6:10 pm", or "earlier reads" when the threads were last seen waiting at different times. */
function openedSince(line: LineView) {
  const when = [...new Set(line.openedRows.map((r) => r.status.replace(/^.*not known since /i, '').replace(/\.$/, '')))];
  return when.length === 1 ? when[0] : 'earlier reads';
}

/** Instagram does not show who wrote last. A thread that was waiting and has been opened since is listed here, with the time the app last knew. */
function OpenedGroup({ line, nav }: { line: LineView; nav: Nav }) {
  return (
    <>
      <div className="opened-head"><Icon name="more" size={14} /><b>Opened on the phone. Answered? Not known</b><span>Instagram does not show who wrote last. These were waiting at {openedSince(line)} and have been opened since.</span></div>
      {line.openedRows.map((r) => (
        <div key={rowKey(r)} className="row opened" onDoubleClick={() => nav.go('dock', r.accountId, r.key)}>
          <span className="wait opened-wait">Opened</span>
          <span className="who"><b>{r.customer}</b><span>{r.preview || 'No preview could be read'}</span></span>
          <span className="acct"><Icon name={channelIcon(r.channel)} size={15} /><span>{r.accountName}</span></span>
          <span className="status neutral" style={{ maxWidth: 230, textAlign: 'right' }}>{r.status}</span>
        </div>
      ))}
    </>
  );
}

/** The readings this run has not replaced: dated, dimmed, never coloured, counted nowhere, and nothing here alerts. */
function AsOfQueue({ line, nav }: { line: LineView; nav: Nav }) {
  return (
    <div className="work asof-group">
      <div className="qhead"><strong>{asOfGroupHeader(line)}</strong>
        <span>{plural(line.asOfTotal, 'customer')} · not counted until each account is read</span></div>
      <div className="queue">
        {line.asOfRows.map((r) => (
          <div key={rowKey(r)} className="row asof" onDoubleClick={() => nav.go('dock', r.accountId, r.key)}>
            <span className="wait asof-wait">{waitText(r.waited).join(' ')}</span>
            <span className="who"><b>{r.customer}</b><span>{r.preview || 'No preview could be read'}</span></span>
            <span className="acct"><Icon name={channelIcon(r.channel)} size={15} /><span>{r.accountName}</span></span>
            <span className="status neutral">{r.status}</span>
          </div>
        ))}
        {line.asOfTotal > line.asOfRows.length && <div className="empty-line" style={{ padding: '12px 18px' }}>Showing the longest {line.asOfRows.length} of {line.asOfTotal.toLocaleString('en-GB')}.</div>}
      </div>
    </div>
  );
}

// ---- the dock ----------------------------------------------------------------------------------------------

export function DockScreen({ state, nav, scope }: ScreenProps & { scope: string }) {
  const rows = scoped(state, scope);
  const d = state.detail;
  const customer = rows.find((r) => r.accountId === nav.view.accountId && r.key === nav.view.sub)
    ?? rows.find((r) => r.accountId === nav.view.accountId);
  const [panel, setPanel] = useState<'customer' | 'reply'>('customer');
  // The line is a queue of conversations and the customer panel is about one of them, so a page with no reader
  // — a Custom URL, Meta Business Suite, an ERP the owner keeps here — has nothing for either to say, and starts
  // with the window to itself. Anything else starts as it always did, and either can be flipped per account.
  const readsChats = !d || CHANNELS[d.channel as ChannelId]?.reads !== false;
  const [widened, setWidened] = useState<Record<string, boolean>>({});
  const wide = !!d && (widened[d.id] ?? !readsChats);
  // Main lays the account's real page over the page slot, so it has to be told the moment the panels move.
  useEffect(() => { bridge.setDockWide(wide); }, [wide]);

  // And told *where*, measured from the slot itself. Numbers copied from the stylesheet drift the moment either
  // side changes, and they are CSS pixels, which stop matching the window's own once it is zoomed. A resize, the
  // line folding away and a zoom all move the slot, so all three are watched; the same rect is not sent twice.
  const slot = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = slot.current;
    if (!el) return;
    let last = '';
    const report = () => {
      const b = el.getBoundingClientRect();
      const rect = { x: Math.round(b.x), y: Math.round(b.y), width: Math.round(b.width), height: Math.round(b.height) };
      const key = `${rect.x},${rect.y},${rect.width},${rect.height}`;
      if (key === last) return;
      last = key;
      bridge.setPageSlot(rect);
    };
    report();
    const ro = new ResizeObserver(report);
    ro.observe(el);
    ro.observe(document.documentElement);
    window.addEventListener('resize', report);
    return () => { ro.disconnect(); window.removeEventListener('resize', report); };
  }, []);
  const late = rows.filter((r) => r.tone === 'late').length;
  const due = rows.filter((r) => r.tone === 'due').length;
  const target = state.settings.slaMinutes;

  // Setting the docked customer aside moves the dock on to the next one waiting, or back to the line when none is.
  const act = (how: 'handled' | 'snooze') => {
    if (!customer) return;
    const next = takeOffLine(rows, customer, how);
    if (next) nav.go('dock', next.accountId, next.key);
    else nav.go('line');
  };
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const how = actionKey(e, nav.view.overlay);
      if (how && customer) { act(how); e.preventDefault(); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  return (
    <div className={`split${wide ? ' wide' : ''}`}>
      <main className="main" style={{ gap: 14, paddingRight: 16 }}>
        <Headline title={`${rows.length} waiting`}><b className="late">{late} past target</b>, {due} due soon</Headline>
        <div className="queue mini">
          {rows.map((r) => (
            <div key={rowKey(r)} className={`row ${r.tone} ${customer && rowKey(customer) === rowKey(r) ? 'sel' : ''}`} onClick={() => nav.go('dock', r.accountId, r.key)}>
              <Wait minutes={r.waited} tone={r.tone} />
              <span className="who"><b>{r.customer}</b><span><Icon name={channelIcon(r.channel)} size={12} /> {r.location} · {r.preview}</span></span>
              <span style={{ color: 'var(--ink-3)' }}><Icon name="right" size={15} /></span>
            </div>
          ))}
          {rows.length === 0 && <div className="empty-line" style={{ padding: 16 }}>Nobody is waiting.</div>}
        </div>
      </main>
      <section className="dock" aria-label={d?.name ?? 'Account'}>
        <div className="dock-bar">
          <Icon name={channelIcon(d?.channel ?? '')} size={18} />
          <span className="who">
            <b>{customer?.customer ?? d?.name ?? 'Account'}</b>
            <span>{d?.name}{customer ? ` · waiting ${waitText(customer.waited).join(' ')}${customer.tone === 'late' ? `, ${waitText(customer.waited - target).join(' ')} past target` : ''}` : d ? ` · ${d.freshness.text}` : ''}</span>
          </span>
          <div className="actions">
            <Btn icon="check" disabled={!customer} title="Answered another way. Returns if they write again." onClick={() => act('handled')}>Handled <kbd>H</kbd></Btn>
            <Btn icon="snooze" disabled={!customer} title="Off the line for an hour" onClick={() => act('snooze')}>Snooze <kbd>S</kbd></Btn>
            <Btn icon="x" kind="quiet" disabled={!customer} title="Staff, the team's own number, a supplier: never counted again, until put back from Set aside"
              onClick={() => {
                if (!customer) return;
                bridge.notCustomer(customer.accountId, customer.key);
                const next = rows.filter((r) => !(r.accountId === customer.accountId && r.key === customer.key))[0];
                if (next) nav.go('dock', next.accountId, next.key); else nav.go('line');
              }}>Not a customer</Btn>
            {d && <Btn icon={wide ? 'min' : 'max'} kind="quiet"
              title={wide ? 'Bring back the line and the customer panel' : 'Give this page the whole window'}
              onClick={() => setWidened({ ...widened, [d.id]: !wide })}>{wide ? 'Show the line' : 'Full width'}</Btn>}
            {d && <Btn icon="refresh" kind="quiet" onClick={() => bridge.reloadAccount(d.id)}>Reload</Btn>}
            <Btn icon="x" kind="quiet" onClick={() => nav.go('line')}>Close</Btn>
          </div>
        </div>
        <div className={`dock3${wide ? ' wide' : ''}`}>
          {/* The account's real page is laid over this slot by the main process. */}
          <div className="page-slot" ref={slot}>{isPreview ? 'The account’s own page appears here.' : d?.signedOut ? 'Sign in on the page to start reading.' : ''}</div>
          <aside className="cust" aria-label="About this customer">
            <div className="seg" role="group" aria-label="Panel" style={{ alignSelf: 'start' }}>
              <button aria-pressed={panel === 'customer'} onClick={() => setPanel('customer')}>Customer</button>
              <button aria-pressed={panel === 'reply'} onClick={() => setPanel('reply')}><Icon name="spark" size={12} /> Suggest a reply</button>
            </div>
            {panel === 'customer' && customer
              ? <CustomerPanel state={state} accountId={customer.accountId} chatKey={customer.key} name={customer.customer} />
              : panel === 'customer'
                ? <p className="sub">Choose a customer from the list to see what the app has seen of them.</p>
                : customer ? <ReplyPanel state={state} nav={nav} accountId={customer.accountId} chatKey={customer.key} channel={customer.channel} />
                  : <p className="sub">Choose a customer from the list first.</p>}
          </aside>
        </div>
      </section>
    </div>
  );
}

/** The panel beside the docked chat. The note and the tags are the owner's, kept on this PC; the lines under
 *  "Seen by the app" are only what the reads saw. Saved replies are copied by hand: the app never sends. */
function CustomerPanel({ state, accountId, chatKey, name }: { state: UiState; accountId: string; chatKey: string; name: string }) {
  const card = state.customer?.byKey[chatKey];
  const saved = state.settings.savedReplies;
  const stored = card?.note ?? '';
  const [note, setNote] = useState(stored);
  const [adding, setAdding] = useState(false);
  const [tag, setTag] = useState('');
  // What the owner is typing is theirs until they leave the field, but the stored note has to be adopted when
  // it arrives or changes — the first state push can land after this panel is already on screen.
  const lastStored = useRef(stored);
  useEffect(() => {
    if (stored !== lastStored.current) { lastStored.current = stored; setNote(stored); }
  }, [stored]);
  // A different chat is a different note.
  useEffect(() => { lastStored.current = stored; setNote(stored); setAdding(false); setTag(''); }, [accountId, chatKey]);
  const save = (text: string) => { if (text !== (card?.note ?? '')) bridge.setNote(accountId, chatKey, text); };
  const toggle = (t: string) => { bridge.toggleTag(accountId, chatKey, t); setTag(''); setAdding(false); };
  const suggestions = (state.customer?.suggestions ?? []).filter((t) => !(card?.tags ?? []).some((have) => have.toLowerCase() === t.toLowerCase()));

  return (
    <>
      <div><h4>Seen by the app</h4>
        {card
          ? <div className="history">{card.seen.map((row) => <div key={`${row.label}:${row.value}`}><span>{row.label}</span><span>{row.value}</span></div>)}</div>
          : <p className="sub" style={{ margin: 0 }}>Nothing has been recorded for {name} yet. Reads from now on are.</p>}
      </div>
      <div><h4>Tags</h4>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
          {(card?.tags ?? []).map((t) => (
            <button key={t} className="pill-tag" aria-label={`Remove the tag ${t}`} title={`Remove the tag ${t}`} onClick={() => toggle(t)}>
              <Icon name="tag" size={11} />{t}<Icon name="x" size={10} />
            </button>
          ))}
          {adding ? (
            <input autoFocus value={tag} placeholder="Tag, then Enter" aria-label="New tag" maxLength={24}
              onChange={(e) => setTag(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter' && tag.trim()) toggle(tag); if (e.key === 'Escape') { setAdding(false); setTag(''); } }}
              onBlur={() => { if (!tag.trim()) setAdding(false); }}
              style={{ height: 26, width: 130, border: '1px solid var(--line-2)', borderRadius: 999, background: 'var(--raised)', padding: '0 10px', font: 'inherit', fontSize: 12, color: 'var(--ink)' }} />
          ) : <button className="pill-tag" style={{ color: 'var(--ink-3)' }} onClick={() => setAdding(true)}>+ Add</button>}
        </div>
        {adding && suggestions.length > 0 && (
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 6 }}>
            {suggestions.slice(0, 6).map((t) => <button key={t} className="pill-tag" style={{ color: 'var(--ink-2)' }} onClick={() => toggle(t)}>{t}</button>)}
          </div>
        )}
      </div>
      <div><h4>Note, kept on this PC</h4>
        <textarea value={note} aria-label={`Note about ${name}`} rows={4} maxLength={2000}
          placeholder="Anything worth remembering next time they write."
          onChange={(e) => setNote(e.target.value)} onBlur={() => save(note)}
          style={{ width: '100%', boxSizing: 'border-box', resize: 'vertical', fontSize: 13, lineHeight: 1.5, padding: '9px 10px', border: '1px solid var(--line)', borderRadius: 8, background: 'var(--raised)', color: 'var(--ink)', font: 'inherit' }} />
        <span className="sub" style={{ fontSize: 11.5 }}>Saved when you click away. Never sent anywhere, and deleted with the account.</span>
      </div>
      <div><h4>Saved replies</h4>
        {saved.length > 0
          ? <div className="saved">{saved.map((s) => (
            <div key={s.title}><span><b>{s.title}</b>{s.body}</span><Btn icon="copy" onClick={() => void navigator.clipboard?.writeText(s.body)}>Copy</Btn></div>
          ))}</div>
          : <p className="sub" style={{ margin: 0 }}>None yet. Keep the sentences you type often in Settings › Saved replies, and copy them from here.</p>}
      </div>
    </>
  );
}

/** Suggest a reply: two drafts from the open chat, written on this PC, to copy and send yourself. */
function ReplyPanel({ state, nav, accountId, chatKey, channel }: { state: UiState; nav: Nav; accountId: string; chatKey: string; channel: string }) {
  const [drafts, setDrafts] = useState<{ title: string; body: string }[]>([]);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [read, setRead] = useState(0);
  const ready = state.assistant.state.phase === 'ready';
  // A different chat starts empty: drafts belong to the conversation they were written for.
  useEffect(() => { setDrafts([]); setError(''); setRead(0); }, [accountId, chatKey]);

  if (!channel.startsWith('whatsapp')) {
    return <p className="sub" style={{ margin: 0 }}>Suggest a reply works for WhatsApp chats. Instagram's messages are not read by the app.</p>;
  }
  if (!ready) {
    return (
      <div style={{ display: 'grid', gap: 10 }}>
        <p className="sub" style={{ margin: 0 }}>{state.assistant.state.phase === 'off' ? 'The assistant is off.' : state.assistant.sentence} Drafts are written on this PC once it is ready.</p>
        <div><Btn icon="gear" onClick={() => nav.go('settings', null, 'Assistant')}>Assistant settings</Btn></div>
      </div>
    );
  }
  const draft = async () => {
    setBusy(true); setError('');
    const result = await bridge.suggestReply(accountId, chatKey);
    setBusy(false);
    if (result.error) { setError(result.error); setDrafts([]); return; }
    setDrafts(result.drafts ?? []);
    setRead(result.read ?? 0);
  };
  return (
    <>
      <p className="sub" style={{ margin: 0 }}>Drafted on this PC from this chat's messages. Copy one, edit it, and send it yourself.</p>
      <div><Btn icon="spark" kind={drafts.length ? undefined : 'primary'} disabled={busy} onClick={() => void draft()}>{busy ? 'Reading the chat and drafting…' : drafts.length ? 'Draft again' : 'Draft replies'}</Btn></div>
      {error && <p className="late" role="alert" style={{ margin: 0 }}>{error}</p>}
      {drafts.map((d, i) => (
        <div key={d.title} style={{ border: `1px solid ${i === 0 ? 'var(--ink)' : 'var(--line-2)'}`, borderRadius: 10, padding: 12, background: 'var(--raised)', display: 'grid', gap: 8 }}>
          <b style={{ fontWeight: 600, fontSize: 13 }}>{d.title}</b><span style={{ fontSize: 13.5, lineHeight: 1.55, whiteSpace: 'pre-wrap' }}>{d.body}</span>
          <div style={{ display: 'flex', gap: 6 }}><Btn icon="copy" kind={i === 0 ? 'primary' : undefined} onClick={() => void navigator.clipboard?.writeText(d.body)}>Copy</Btn></div>
        </div>
      ))}
      {read > 0 && <span className="sub" style={{ fontSize: 12 }}>From the last {read} message{read === 1 ? '' : 's'} WhatsApp has loaded for this chat. Anything in [brackets] is for you to fill in.</span>}
      <div className="sub" style={{ display: 'flex', gap: 6, alignItems: 'center', marginTop: 'auto' }}><Icon name="shield" size={13} />The app cannot send messages. Nothing here is saved.</div>
    </>
  );
}

// ---- set aside ---------------------------------------------------------------------------------------------

/** A time said the way a person would: "4:12 pm" today, "Tue 4:12 pm" otherwise. */
function when(ms: number) {
  const d = new Date(ms);
  const time = clock12(d);
  return d.toDateString() === new Date().toDateString() ? time : `${d.toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' })}, ${time}`;
}

export function SetAsideScreen({ state }: ScreenProps) {
  const [filter, setFilter] = useState('All');
  const list = useMemo(() => state.setAside.filter((s) => filter === 'All' || s.why === filter), [state.setAside, filter]);
  const closed = state.setAside.filter((s) => s.why === 'Closed by rule').length;
  return (
    <main className="main">
      <Headline title="Set aside" actions={
        <div className="seg" role="group" aria-label="Show">{['All', 'Snoozed', 'Handled', 'Closed by rule', 'Not a customer'].map((f) => <button key={f} aria-pressed={f === filter} onClick={() => setFilter(f)}>{f}</button>)}</div>}>
        Customers still waiting who are off the line without a reply, newest first. The “ended the chat” rule closed <b>{state.split.closedAutomatically}</b> on its own; turn it off in Settings to count them again.
      </Headline>
      <div className="panel" style={{ padding: 0, overflow: 'hidden' }}>
        <table className="table"><thead><tr><th>Why it left the line</th><th>Customer</th><th>Last message</th><th>What happens next</th><th>Moved by</th><th /></tr></thead><tbody>
          {list.map((s) => (
            <tr key={`${s.accountId}:${s.key}`}>
              <td><Chip tone={s.why === 'Snoozed' ? 'due' : 'neutral'} icon={s.why === 'Snoozed' ? 'snooze' : s.why === 'Handled' ? 'check' : 'more'}>{s.why}</Chip></td>
              <td><b style={{ fontWeight: 600 }}>{s.customer}</b><div className="sub">{s.accountName}</div></td>
              <td className="sub">{s.preview || 'No preview could be read'}</td>
              <td>{s.until ? `Back ${when(s.until)}` : s.next}</td>
              <td className="sub">{s.canPutBack ? 'You' : 'Automatic'}, {when(s.at)}</td>
              <td className="r">{s.canPutBack && <Btn icon="reopen" onClick={() => bridge.putBack(s.accountId, s.key)}>Put back</Btn>}</td>
            </tr>
          ))}
          {list.length === 0 && <tr><td colSpan={6} className="sub" style={{ padding: 18 }}>{filter === 'All' ? 'Nothing is set aside. Every waiting customer is on the line.' : `No chats are ${filter === 'Closed by rule' ? 'closed by the rule' : filter.toLowerCase()}.`}</td></tr>}
        </tbody></table>
      </div>
      <p className="sub" style={{ margin: 0 }}>
        {state.setAsideTotal > state.setAside.length && <>Showing the newest {state.setAside.length} of {state.setAsideTotal}; {closed} of those were closed by the rule. </>}
        Marks are kept on this PC. A chat put back returns to the line at the position its real wait gives it.
      </p>
    </main>
  );
}

// ---- the morning digest ------------------------------------------------------------------------------------

export function DigestScreen({ state, nav }: ScreenProps) {
  const signedOut = state.accounts.filter((a) => a.signedOut);
  const d = state.digest;
  const eyebrow = <span className="phase"><Icon name="sunrise" size={12} /> {new Date().toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' })}</span>;
  if (!d) return <main className="main"><Headline eyebrow={eyebrow} title="The morning digest">Gathering the figures…</Headline></main>;
  const since = (ms: number) => {
    const at = new Date(ms);
    const time = clock12(at);
    return at.toDateString() === new Date().toDateString() ? `since ${time}` : `since ${at.toLocaleDateString(undefined, { weekday: 'short' })} ${time}`;
  };
  return (
    <main className="main" style={{ gap: 18 }}>
      <Headline eyebrow={eyebrow} title={d.title} actions={<Btn icon="line" kind="primary" onClick={() => nav.go('line')}>Go to the line</Btn>}>
        {d.summary}
      </Headline>
      <div className="grid2" style={{ gridTemplateColumns: 'minmax(0,1.2fr) minmax(0,1fr)' }}>
        <div className="panel" style={{ padding: 0, overflow: 'hidden' }}>
          <div style={{ padding: '14px 18px 6px' }}><h3 style={{ margin: 0 }}>{d.stale ? `Owed a reply, as of ${d.stale.asOf}` : 'Still owed a reply'}</h3><span className="sub">{d.stale ? `From this PC’s last read of ${d.stale.what}.${d.stale.reading ? ' Reading now.' : ''}` : d.owedLabel}</span></div>
          <table className="table"><tbody>
            {d.owed.map((o) => (
              <tr key={`${o.accountId}:${o.key}`} className={o.asOf ? 'asof-row' : undefined}>
                <td><b style={{ fontWeight: 600 }}>{o.customer}</b><div className="sub">{o.accountName}{o.preview ? <> · “{o.preview}”</> : null}</div></td>
                <td className={o.asOf ? 'r dim' : 'r late'}>{since(o.since)}</td>
                <td className="r"><Btn icon="open" onClick={() => nav.go('dock', o.accountId, o.key)}>Open chat</Btn></td>
              </tr>
            ))}
            {d.owed.length === 0 && <tr><td className="sub" style={{ padding: 18 }}>Nobody from before is still waiting.</td></tr>}
          </tbody></table>
          {d.owedTotal > d.owed.length && <div className="sub" style={{ padding: '0 18px 10px' }}>And {d.owedTotal - d.owed.length} more{d.stale ? ` as of ${d.stale.asOf}` : ' on the line'}.</div>}
          <div style={{ padding: '12px 18px', borderTop: '1px solid var(--line)' }}>{d.sinceKnown
            ? <><b style={{ fontWeight: 600 }}>{plural(d.overnight, 'customer')} wrote since.</b> <span className="sub">{d.overnightNote}</span></>
            : <><b style={{ fontWeight: 600 }}>Who wrote since: not known yet.</b> <span className="sub">It is counted once {d.stale ? d.stale.what : 'WhatsApp'} has been read{d.stale ? '' : ' and has settled'}.</span></>}</div>
        </div>
        <Panel title={d.recentLabel}>
          {d.recentNote && <p className="sub" style={{ margin: '0 0 8px' }}>{d.recentNote}</p>}
          {d.yesterday.every((y) => y.replies === 0) ? <p className="sub" style={{ margin: 0 }}>{d.recentLabel === 'Yesterday, by location' ? 'No first replies were measured yesterday.' : 'No first replies were measured on the last recorded day.'}</p> : <>
            <table className="table"><thead><tr><th>Location</th><th className="r">{d.recentLabel === 'Yesterday, by location' ? 'On time' : `${d.yesterday[0]?.dayName ?? ''}, on time`}</th><th>Last 14 days</th><th className="r">Median reply</th></tr></thead><tbody>
              {d.yesterday.map((y) => (
                <tr key={y.name}>
                  <td><b style={{ fontWeight: 600 }}>{y.name}</b></td>
                  <td className="r" style={{ color: y.onTimePercent === null ? undefined : toneInk(y.onTimePercent >= 90 ? 'ok' : y.onTimePercent >= 80 ? 'due' : 'late'), fontWeight: 600 }}>{y.onTimePercent === null ? '—' : `${y.onTimePercent}%`}</td>
                  <td>{y.trend.filter((v) => v !== null).length > 1 ? <Spark values={y.trend} min={0} max={100} /> : <span className="sub">Not enough days yet</span>}</td>
                  <td className="r">{y.medianMinutes === null ? '—' : `${Math.round(y.medianMinutes)} min`}</td>
                </tr>
              ))}
            </tbody></table>
            <p className="sub" style={{ margin: '10px 0 0' }}>Aiming for 90%.{d.recentNote ? ' Breaks in a line are days that were not recorded.' : ''}</p>
          </>}
        </Panel>
      </div>
      {signedOut.length > 0 && (
        <Panel style={{ display: 'grid', gridTemplateColumns: 'auto 1fr auto', gap: 14, alignItems: 'center' }}>
          <Icon name="lock" size={20} />
          <span><b style={{ fontWeight: 600 }}>{plural(signedOut.length, 'account')} {signedOut.length === 1 ? 'needs' : 'need'} you:</b> <span className="sub">{signedOut.map((a) => a.name).join(', ')}. Their messages are not counted above until signed in.</span></span>
          <Btn onClick={() => nav.open('needs')}>See what to do</Btn>
        </Panel>
      )}
    </main>
  );
}
