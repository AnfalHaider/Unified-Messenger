// Accounts and readers: the grid of every location against every channel, one account in figures, a reader
// that stopped working, and the record of a lost login. All of it reads the real view model; the two timelines
// are built from what each account's reads actually did (`core/events.ts`), outcomes and counts only.
import { useState } from 'react';
import type { UiState } from '../../app/view-model.ts';
import { DayBars, toneInk } from '../charts.tsx';
import { channelIcon, Icon, type IconName } from '../icons.tsx';
import { holdWeekday } from '../when.ts';
import { bridge, Btn, Check, Chip, Facts, Headline, Panel, plural, type ScreenProps, Timeline, Wait, waitText } from '../parts.tsx';

type Column = { key: string; name: string; icon: IconName; channels: string[] };
const COLUMNS: Column[] = [
  { key: 'whatsapp', name: 'WhatsApp', icon: 'chat', channels: ['whatsapp', 'whatsappbusiness'] },
  { key: 'instagram', name: 'Instagram', icon: 'ig', channels: ['instagram'] },
  { key: 'google', name: 'Google reviews', icon: 'star', channels: ['googlebusiness'] },
];

const moduleFor = (state: UiState, channel: string) =>
  state.modules.find((m) => m.id === channel || (channel === 'whatsappbusiness' && m.id === 'whatsapp'));

export function AccountsScreen({ state, nav }: ScreenProps) {
  const locations = [...new Set(state.accounts.map((a) => a.location || 'No location'))];
  const others = state.accounts.filter((a) => !COLUMNS.some((c) => c.channels.includes(a.channel)));
  const columns = others.length ? [...COLUMNS, { key: 'other', name: 'Other pages', icon: 'more' as IconName, channels: [...new Set(others.map((a) => a.channel))] }] : COLUMNS;
  const brokenReader = (channel: string) => moduleFor(state, channel)?.tone === 'late';
  const counted = state.accounts.filter((a) => a.reads && a.counted && !a.signedOut);
  const readOf = (id: string) => state.accountReads[id];
  // What each counted account's reader is doing, in the words the cells use: read on this run, working on it, or stopped.
  const read = counted.filter((a) => readOf(a.id)?.current && !readOf(a.id)?.ring && !readOf(a.id)?.warn && !brokenReader(a.channel)).length;
  // A page that cannot be read is never "reading now": it is a failure episode, counted as not reading (Design, ruling 7).
  // One counting rule (Design ruling 12): "reading now" is only a first read in flight with no failure. An account in a failure episode
  // counts as not reading from its first minute, a fact in ink; it turns red only once the app has declared it a failure.
  const readingNow = counted.filter((a) => readOf(a.id) && !readOf(a.id).current && !readOf(a.id).notReading).length;
  const stopped = counted.filter((a) => readOf(a.id)?.notReading || (readOf(a.id)?.current && brokenReader(a.channel))).length;
  const stoppedFailed = counted.some((a) => readOf(a.id)?.warn || (readOf(a.id)?.current && brokenReader(a.channel)));
  const firstFigures = counted.filter((a) => readOf(a.id)?.current && readOf(a.id)?.ring).length;
  const signIn = state.accounts.filter((a) => a.signedOut).length;
  const noReader = state.accounts.filter((a) => !a.reads && !a.signedOut).length;
  const personal = state.accounts.filter((a) => a.reads && !a.counted).length;

  return (
    <main className="main">
      <Headline title="Accounts" actions={<><Btn icon="refresh" onClick={() => bridge.readNow()}>Read all now</Btn><Btn icon="users" kind="primary" onClick={() => nav.open('add-account')}>Add an account</Btn></>}>
        {plural(state.accounts.length, 'account')} at {plural(locations.length, 'location')}. <b>{read} read just now</b>
        {readingNow > 0 && <>, <b>{readingNow} reading now</b></>}{firstFigures > 0 && <>, {firstFigures} on first figures</>}
        {signIn > 0 && <>, <b className="late">{signIn} {signIn === 1 ? 'needs' : 'need'} signing in</b></>}{stopped > 0 && <>, <b className={stoppedFailed ? 'late' : undefined}>{stopped} not reading</b></>}{noReader > 0 && <>, {noReader} with no reader yet</>}{personal > 0 && <>, {personal} not counted</>}.
      </Headline>
      <div className="board-grid" style={{ gridTemplateColumns: `170px repeat(${columns.length}, minmax(0, 1fr))` }}>
        <div className="bg-h" />
        {columns.map((c) => <div key={c.key} className="bg-h" style={{ borderLeft: '1px solid var(--line)' }}><Icon name={c.icon} size={15} />{c.name}</div>)}
        {locations.map((location) => {
          const here = state.accounts.filter((a) => (a.location || 'No location') === location);
          // A location's own line, from the view model: "2 now · 5 as of Tue 6:10 pm", never a sum of readings of different ages.
          const line = state.lines[location];
          const nowWaiting = here.reduce((n, a) => n + (a.waiting ?? 0), 0);
          // From the view model's line for this location, which leaves out a signed-out account, as every other screen does.
          const olderWaiting = line ? line.asOfTotal : 0;
          const olderWhen = line?.asOfWhen && line.asOfWhen !== 'earlier reads' ? [line.asOfWhen] : [];
          // Design ruling 17: the label takes the lane's words, so it never reads as if every account here had been read.
          const partly = !!line && line.accounts > 0 && line.current > 0 && line.current < line.accounts;
          const nowSaid = line
            ? (line.current === 0 && line.accounts > 0 ? 'not read yet'
              : partly ? `${line.total ? `${line.total.toLocaleString('en-GB')} now` : 'nobody waiting'}, ${line.current} of ${line.accounts} read`
              : line.total === 0 && !line.atLeast ? 'nobody waiting' : `${line.countText} now`)
            : (nowWaiting ? `${nowWaiting} waiting` : 'nobody waiting');
          const said = olderWaiting ? `${nowSaid} · ${olderWaiting} as of ${olderWhen.length === 1 ? holdWeekday(olderWhen[0]) : 'earlier reads'}` : nowSaid;
          return [
            <div key={location} className="bg-loc"><b>{location}</b><span>{said}</span></div>,
            ...columns.map((c) => {
              const inCell = here.filter((a) => c.channels.includes(a.channel));
              if (!inCell.length) return <div key={location + c.key} className="cell off"><p>No account here.</p></div>;
              return (
                <div key={location + c.key} style={{ display: 'grid', borderTop: '1px solid var(--line)', borderLeft: '1px solid var(--line)' }}>
                  {inCell.map((a) => {
                    const module = moduleFor(state, a.channel);
                    const broken = module && module.tone === 'late';
                    const r = readOf(a.id);
                    const personal = a.reads && !a.counted;
                    const hasFigure = a.reads && a.counted && !a.signedOut && !!r;
                    const kind = a.signedOut || r?.warn ? 'warn' : !a.reads || !a.counted ? 'off' : '';
                    // An account whose page cannot be read says so in the failure words ("Not read yet, 3 min", then "Reader stopped"), never "Reading now".
                    const unreadable = !!r?.unreadable && !a.signedOut && !personal;
                    const ring = (hasFigure || unreadable) && r.ring && (!broken || unreadable);
                    const [dot, label] = a.signedOut ? ['var(--m-due)', 'Sign in needed']
                      : unreadable ? [r.warn ? 'var(--m-late)' : 'var(--m-due)', r.label]
                      : broken && !personal ? ['var(--m-late)', 'Reader stopped']
                        : personal ? ['var(--line-2)', 'Not counted']
                          : !a.reads ? ['var(--line-2)', 'Open, no figures']
                            : a.asleep ? ['var(--m-ok)', 'Asleep']
                              : r ? [r.warn ? 'var(--m-due)' : 'var(--m-ok)', r.label] : ['var(--m-ok)', 'Reading'];
                    return (
                      <div key={a.id} className={`cell ${kind}`} style={{ borderTop: 0, borderLeft: 0 }}>
                        <span className="state">{ring ? <i className="ring" /> : <i style={{ background: dot }} />}{label}</span>
                        {inCell.length > 1 && <b style={{ fontWeight: 600, fontSize: 13 }}>{a.name}</b>}
                        {a.signedOut ? <p>The page is asking for a login, so its customers are not being counted.</p>
                          : personal ? <p>A personal account: its page stays open, and nobody on it is counted.</p>
                          : unreadable ? <p>{r.detail}</p>
                          : broken ? <p>Its page cannot be read, so its customers are not being counted. This is not zero.</p>
                          : !a.reads ? <p>This channel has no reader yet, so it shows no figures rather than zeroes.</p>
                            : (
                              <>
                                {a.waiting !== null
                                  ? <span className="big num">{a.waiting}{r?.partial ? '+' : ''}<small>{r?.partial ? 'so far' : 'waiting'}</small></span>
                                  : a.asOfWaiting !== null
                                    ? <span className="big num asof">{a.asOfWaiting}<small>waiting, {r?.asOf?.replace(/^As of/, 'as of') ?? 'as of the last read'}</small></span>
                                    : <span className="big num asof">—<small>not read yet</small></span>}
                                {r && <p>{r.detail}</p>}
                                {r?.note && <p>{r.note}</p>}
                                {a.capNote && <p>{a.capNote}</p>}
                              </>
                            )}
                        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                          <Btn icon={a.signedOut ? 'qr' : 'open'} kind={a.signedOut ? 'primary' : undefined} onClick={() => nav.go('dock', a.id)}>{a.signedOut ? 'Sign in' : 'Open page'}</Btn>
                          {a.reads && a.counted && !a.signedOut && <Btn kind="quiet" onClick={() => nav.go('account-detail', a.id)}>Figures</Btn>}
                          {a.signedOut && <Btn kind="quiet" onClick={() => nav.go('lost-login', a.id)}>What happened</Btn>}
                          <Btn kind="quiet" onClick={() => { nav.go('accounts', a.id); nav.open('edit-account'); }}>Edit</Btn>
                        </div>
                      </div>
                    );
                  })}
                </div>
              );
            }),
          ];
        })}
      </div>
      <div className="readers">
        {state.modules.map((m) => (
          <button key={m.id} className="reader" style={{ textAlign: 'left' }} onClick={() => nav.go('reader', null, m.id)}>
            <Icon name={channelIcon(m.id)} size={18} />
            <span><b>{m.name} reader</b><br /><span className="sub">{m.detail}</span></span>
            <Chip tone={m.tone} icon={m.tone === 'ok' ? 'check' : m.tone === 'late' ? 'alert' : undefined}>{m.status}</Chip>
          </button>
        ))}
        {state.modules.length === 0 && <p className="sub">None of these accounts is on a channel with a reader yet.</p>}
      </div>
    </main>
  );
}

export function AccountDetailScreen({ state, nav }: ScreenProps) {
  const d = state.detail;
  // An account was chosen and its page is on the way from the main process: say nothing yet, never "Choose an account".
  if (!d && nav.view.accountId) return <main className="main" aria-busy="true" />;
  if (!d) return <main className="main"><Headline title="Choose an account">Open an account from Accounts to see its figures.</Headline></main>;
  return (
    <main className="main">
      <Headline title={d.name} actions={<>
        <Btn icon="open" onClick={() => nav.go('dock', d.id)}>Open page</Btn>
        <Btn icon="refresh" onClick={() => bridge.readNow()}>Read now</Btn>
        <Btn icon="sleep" kind="quiet" onClick={() => bridge.sleepAccount(d.id)}>Sleep</Btn>
        <Btn kind="quiet" onClick={() => nav.go('lost-login', d.id)}>Reading record</Btn>
        <Btn kind="quiet" onClick={() => nav.open('edit-account')}>Edit</Btn>
      </>}>
        {d.location || 'No location'} · {d.signedOut ? 'signed out' : 'signed in on this PC'} · {d.freshness.text.replace(/^./, (c) => c.toLowerCase())}
      </Headline>
      {d.reads ? <Facts facts={d.figures} /> : <Panel><p className="sub" style={{ margin: 0 }}>{d.health[0]?.detail}</p></Panel>}
      {d.reads && (
        <div className="two">
          <Panel title="First reply, last 7 days" note={`Median minutes per day, opening hours only, against the ${d.targetMinutes}-minute target.`}>
            {d.daily.some((x) => x.count) ? <DayBars data={d.daily} target={d.targetMinutes} /> : <p className="sub">No replies measured yet. Reply times are measured going forward, from what the app sees happen.</p>}
          </Panel>
          <Panel title="Is it being read?">
            <div className="checks">
              {d.health.map((h) => <Check key={h.title} tone={h.tone} icon={h.icon ?? (h.tone === 'ok' ? 'check' : h.tone === 'late' ? 'alert' : h.tone === 'due' ? 'clock' : 'lock')} title={h.title}>{h.detail}</Check>)}
            </div>
          </Panel>
        </div>
      )}
      {d.queue.length > 0 && (
        <div className="queue">
          {d.queue.map((r) => (
            <div key={r.customer + r.waited} className={`row ${r.tone}${r.asOf ? ' asof' : ''}`} onClick={() => nav.go('dock', d.id, r.key)} style={{ gridTemplateColumns: '96px minmax(0,1fr) 200px' }}>
              {r.asOf ? <span className="wait asof-wait">{waitText(r.waited).join(' ')}</span> : <Wait minutes={r.waited} tone={r.tone} />}
              <span className="who"><b>{r.customer}</b><span>{r.preview}</span></span>
              <span className={`status ${r.tone}`}>{r.status}</span>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}

export function ReaderScreen({ state, nav }: ScreenProps) {
  const m = state.modules.find((x) => x.id === nav.view.sub) ?? state.modules.find((x) => x.tone === 'late') ?? state.modules[0];
  // The report is written and saved by main; the screen only says how it went, so the owner knows there is a
  // file to attach and where it went.
  const [report, setReport] = useState<string>('');
  const saveReport = async () => {
    setReport('Saving\u2026');
    const result = await bridge.saveSupportReport();
    setReport(result.error ? `It could not be saved: ${result.error}` : result.cancelled ? '' : `Saved to ${result.saved}`);
  };
  const others = state.modules.filter((x) => x !== m);
  const story = (m && state.readerStory[m.id]) ?? [];
  const broken = m?.tone === 'late';
  return (
    <main className="main">
      <Headline title={m ? (broken ? `The ${m.name} reader stopped working` : `The ${m.name} reader`) : 'Channel readers'}
        actions={<><Btn icon="refresh" onClick={() => bridge.readNow()}>Try again now</Btn><Btn icon="export" kind="primary" onClick={saveReport} title="Counts, timings and your own account names. No customers, no messages, no logins.">Save a report for support</Btn></>}>
        {m ? <>{m.detail}. {others.length > 0 && <>{others.map((o) => o.name).join(' and ')} {others.length === 1 ? 'is' : 'are'} checked separately.</>}</> : 'No account is on a channel with a reader yet.'}
        {report && <p className="sub" style={{ margin: '8px 0 0' }}>{report}</p>}
      </Headline>
      <div className="grid2" style={{ gridTemplateColumns: 'minmax(0,1.25fr) minmax(0,1fr)' }}>
        <Panel title="What happened" note="When a page changes shape, every account on that channel fails at once, so it is reported once, as the reader.">
          {story.length > 0 ? <Timeline items={story} /> : <p className="sub" style={{ margin: 0 }}>Nothing has been recorded for this reader yet. Its reads are written down from now on.</p>}
        </Panel>
        <Panel title="Every reader">
          <div className="checks">
            {state.modules.map((x) => <Check key={x.id} tone={x.tone} icon={x.tone === 'ok' ? 'check' : x.tone === 'late' ? 'alert' : 'clock'} title={`${x.name}: ${x.status}`}>{x.detail}</Check>)}
          </div>
        </Panel>
      </div>
    </main>
  );
}

export function LostLoginScreen({ state, nav }: ScreenProps) {
  const a = state.accounts.find((x) => x.id === nav.view.accountId);
  const record = state.lostLogin;
  // The record decides, not this minute's reads: just after a restart nothing has been read yet, and the last
  // thing that did happen is what the screen is here to explain.
  const out = !!a?.signedOut || record?.since != null;
  return (
    <main className="main">
      <Headline title={`${a?.name ?? 'This account'} ${out ? 'is signed out' : 'is signed in'}`}
        actions={<Btn icon={out ? 'qr' : 'open'} kind="primary" onClick={() => a && nav.go('dock', a.id)}>{out ? 'Sign in again' : 'Open the page'}</Btn>}>
        {out
          ? <>Nobody signed it out from this app. The usual cause is the phone removing this PC under <b>Linked devices</b>, or WhatsApp ending a link that had not been used from the phone for 14 days.</>
          : <>It is being read as usual. Below is what its reads have been doing, kept so that a lost login can be explained rather than guessed at.</>}
      </Headline>
      <div className="grid2" style={{ gridTemplateColumns: 'minmax(0,1.3fr) minmax(0,1fr)' }}>
        <Panel title={out ? 'Just before it happened' : 'What its reads have been doing'}
          note="Outcomes and counts only: no customer names, numbers or messages are kept here.">
          {record && record.items.length > 0
            ? <Timeline items={record.items} />
            : <p className="sub" style={{ margin: 0 }}>Nothing has been recorded for this account yet. Its reads are written down from now on.</p>}
        </Panel>
        <div style={{ display: 'grid', gap: 16, alignContent: 'start' }}>
          {out && (
            <Panel title="Check on the phone">
              <ol style={{ margin: 0, paddingLeft: 18, fontSize: 13.5, display: 'grid', gap: 6 }}>
                <li>WhatsApp › Settings › Linked devices.</li><li>If this PC is missing, it was removed: scan the new QR code here.</li><li>If it is listed, remove it, then scan again.</li>
              </ol>
            </Panel>
          )}
          <Panel title="Where the login lives"><p className="sub" style={{ margin: 0, color: toneInk('neutral') }}>In this account’s own session on this PC. It is never copied to the workspace or to another PC.</p></Panel>
        </div>
      </div>
    </main>
  );
}
