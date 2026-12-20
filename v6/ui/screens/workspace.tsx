// Workspace and system states: the owner console, and the full-window screens the app shows only in particular
// moments — signing in, a new PC, a removed PC, a paused workspace, and the move from the previous version.
// Signing in is real (6.1); the new-PC checklist reads the real accounts; the rest are sample until Phase 6 and 7.
import { useEffect, useState, type ReactNode } from 'react';
import { durationText } from '../../core/duration.ts';
import { channelIcon, Icon } from '../icons.tsx';
import { bridge, Btn, Chip, Headline, Logo, Panel, plural, type LockScreen, type Nav, type ScreenProps } from '../parts.tsx';

/** The product owner's console (6.5): every workspace, its membership and last seen, and suspend or restore. It reads
 *  membership only — the rules refuse the product owner a business's setup, and no customer data is in the cloud. */
export function OwnerScreen({ state }: ScreenProps) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [confirm, setConfirm] = useState<string | null>(null);
  useEffect(() => { bridge.refreshOwner(); }, []);
  const owner = state.owner;
  if (!owner.isOwner) return (
    <main className="main">
      <Headline title="Owner console">Only the product owner's own Google account opens this screen. {state.cloud.phase === 'signed-in' ? 'This one is signed in as somebody else.' : 'Sign in first, in Settings › Workspace.'}</Headline>
    </main>
  );
  const act = async (run: Promise<{ error?: string }>) => { setBusy(true); setError(''); const r = await run; setBusy(false); if (r.error) setError(r.error); return !r.error; };
  const members = owner.workspaces.reduce((n, w) => n + w.members, 0);
  return (
    <main className="main">
      <Headline title="Owner console" actions={<Btn icon="refresh" onClick={() => bridge.refreshOwner()}>Refresh</Btn>}>
        {plural(owner.workspaces.length, 'workspace')}, {plural(members, 'member')}. Membership and last seen only: no workspace's customer data or setup is here to show.
      </Headline>
      {owner.error && <p className="late" role="alert">{owner.error}</p>}
      {error && <p className="late" role="alert">{error}</p>}
      <div className="panel" style={{ padding: 0, overflow: 'hidden' }}>
        <table className="table"><thead><tr><th>Workspace</th><th>Admins</th><th className="r">Members</th><th>Last seen</th><th>Status</th><th /></tr></thead><tbody>
          {owner.workspaces.map((w) => (
            <tr key={w.id}>
              <td><b style={{ fontWeight: 600 }}>{w.name || 'Unnamed'}</b></td>
              <td className="sub">{w.admins.join(', ') || '—'}</td>
              <td className="r">{w.members}</td>
              <td>{w.lastSeen ? `${durationText(Math.max(0, (Date.now() - w.lastSeen) / 60_000))} ago` : 'Not yet'}</td>
              <td>{w.status === 'active' ? <Chip tone="ok">Active</Chip> : <Chip tone="late">Suspended</Chip>}</td>
              <td className="r">
                {confirm === w.id ? (
                  <div role="alertdialog" aria-label={`Suspend ${w.name}`} style={{ display: 'grid', gap: 8, justifyItems: 'end', textAlign: 'right', maxWidth: 420, marginLeft: 'auto' }}>
                    <span className="sub">Every PC in this workspace locks at its next check, within six hours. Nothing is deleted: logins, history and the setup are kept, and restoring brings it all straight back.</span>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <Btn kind="quiet" onClick={() => setConfirm(null)}>Cancel</Btn>
                      <Btn kind="danger" disabled={busy} onClick={async () => { if (await act(bridge.setWorkspaceStatus(w.id, 'suspended'))) setConfirm(null); }}>Suspend</Btn>
                    </div>
                  </div>
                ) : w.status === 'active'
                  ? <Btn kind="quiet" disabled={busy} onClick={() => setConfirm(w.id)}>Suspend</Btn>
                  : <Btn kind="quiet" disabled={busy} onClick={() => void act(bridge.setWorkspaceStatus(w.id, 'active'))}>Restore</Btn>}
              </td>
            </tr>
          ))}
          {!owner.workspaces.length && <tr><td colSpan={6} className="sub">No workspaces yet.</td></tr>}
        </tbody></table>
      </div>
    </main>
  );
}

const GOOGLE = (
  <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
    <path fill="#4285F4" d="M17.6 9.2c0-.6-.1-1.2-.2-1.7H9v3.3h4.8a4.1 4.1 0 0 1-1.8 2.7v2.2h2.9c1.7-1.6 2.7-3.9 2.7-6.5z" />
    <path fill="#34A853" d="M9 18c2.4 0 4.5-.8 5.9-2.2L12 13.6c-.8.5-1.8.9-3 .9-2.3 0-4.3-1.6-5-3.7H1v2.3A9 9 0 0 0 9 18z" />
    <path fill="#FBBC05" d="M4 10.8a5.4 5.4 0 0 1 0-3.5V5H1a9 9 0 0 0 0 8.1z" />
    <path fill="#EA4335" d="M9 3.6c1.3 0 2.5.5 3.4 1.3L15 2.4A9 9 0 0 0 1 5l3 2.3c.7-2.1 2.7-3.7 5-3.7z" />
  </svg>
);

/**
 * A full-window state. Most have a way back while the shell is being reviewed; the gate does not, because a
 * door you can walk around is not a door (core/admission.ts).
 */
export function Lock({ screen, state, nav, gated }: ScreenProps & { screen: LockScreen; gated?: boolean }) {
  const back = gated ? null : <Btn kind="quiet" onClick={() => nav.lock(null)}>Back to the app</Btn>;
  if (screen === 'not-invited') return <NotInvited state={state} nav={nav} />;
  if (screen === 'sign-in') return <SignIn state={state} nav={nav} back={back} />;
  if (screen === 'new-pc') return <NewPc state={state} nav={nav} />;
  if (screen === 'upgrade') return <Upgrade state={state} nav={nav} />;
  return <OtherLocks screen={screen} state={state} nav={nav} back={back} />;
}

/**
 * Signed in, and nothing admits this account: no membership, no invitation. Says whose address was refused,
 * because the commonest cause is signing in with the wrong Google account, and offers the two ways out.
 */
function NotInvited({ state, nav }: ScreenProps) {
  const email = state.cloud.phase === 'signed-in' ? state.cloud.email : null;
  const checking = state.gate.phase === 'checking' || state.gate.phase === 'unreachable';
  // An invitation is accepted here, not in Settings: the gate covers Settings, so sending them there would be a
  // door that opens onto a wall.
  const invitations = state.workspace.phase === 'none' ? state.workspace.invitations : [];
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  return (
    <LockCard>
      <span style={{ width: 52, height: 52, borderRadius: '50%', background: 'var(--hover)', display: 'grid', placeItems: 'center', boxShadow: 'inset 0 0 0 1px var(--line-2)' }}><Icon name={checking ? 'refresh' : 'lock'} size={24} /></span>
      <h1>{state.gate.phase === 'invited' ? 'You have been invited' : 'This account has not been invited'}</h1>
      <p role="status">{state.gate.sentence}</p>
      {state.gate.phase === 'invited'
        ? <Panel><dl className="kv">
            <dt>Signed in as</dt><dd>{email ?? 'nobody'}</dd>
            <dt>Invited to</dt><dd>{invitations.map((i) => i.workspaceName).join(', ') || 'a workspace'}</dd>
            {invitations.some((i) => i.note) && (
              <><dt>From the admin</dt><dd>{invitations.filter((i) => i.note).map((i) => i.note).join(' · ')}</dd></>
            )}
          </dl></Panel>
        : <Panel><dl className="kv">
            <dt>Signed in as</dt><dd>{email ?? 'nobody'}</dd>
            <dt>What to do</dt><dd>Ask an admin of the workspace to invite this address, then check again</dd>
            <dt>Wrong account?</dt><dd>Sign out and sign in with the address that was invited</dd>
          </dl></Panel>}
      <p className="sub">Nothing is read and no account page is opened until this account is let in.</p>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        {invitations.map((i) => (
          <Btn key={i.id} kind="primary" disabled={busy} onClick={async () => {
            setBusy(true); setError('');
            const r = await bridge.joinWorkspace(i.id);
            setBusy(false);
            if (r.error) setError(r.error);
          }}>Join {i.workspaceName}</Btn>
        ))}
        {!invitations.length && <Btn icon="refresh" kind="primary" onClick={() => bridge.syncWorkspace()}>Check again</Btn>}
        <Btn onClick={() => bridge.signOut()}>Sign out</Btn>
      </div>
      {error && <p className="late" role="alert">{error}</p>}
    </LockCard>
  );
}

/** Signing in to the workspace (6.1): Google in the owner's own browser, never inside the app. Until workspaces exist
 *  (6.3) nothing is locked behind it, so the way back to the app stays. */
function SignIn({ state, nav, back }: ScreenProps & { back: ReactNode }) {
  const c = state.cloud;
  const [seen, setSeen] = useState(c.phase);
  // Signed in just now, from this screen: back to the app, as the owner expects after finishing in the browser.
  useEffect(() => { if (seen === 'waiting' && c.phase === 'signed-in') nav.lock(null); setSeen(c.phase); }, [c.phase]);
  return (
    <LockCard>
      <Logo size={52} />
      <h1>Sign in to see all your business’s messages in one place</h1>
      <p>Your Google account tells the app which workspace you belong to. Your WhatsApp, Instagram and Google logins are then made on this PC.</p>
      {c.phase === 'waiting' ? (
        <div role="status" style={{ display: 'grid', gap: 10, justifyItems: 'center' }}>
          <b style={{ fontWeight: 600 }}>Finish signing in in your browser.</b>
          <span className="sub">Choose your Google account there. This window comes back by itself when you are done.</span>
          <Btn onClick={() => bridge.cancelSignIn()}>Cancel</Btn>
        </div>
      ) : c.phase === 'signed-in' ? (
        <p role="status"><b style={{ fontWeight: 600 }}>Signed in as {c.name || c.email}</b>{c.name && <span className="sub"> · {c.email}</span>}</p>
      ) : (
        <>
          <button className="btn primary" style={{ height: 44, fontSize: 14.5, justifyContent: 'center', gap: 10 }} disabled={c.phase === 'unavailable'}
            title={c.phase === 'unavailable' ? 'Sign-in is not available in this build' : undefined} onClick={() => bridge.signIn()}>{GOOGLE}Continue with Google</button>
          {c.phase === 'signed-out' && c.error && <p className="late" role="alert" style={{ margin: 0 }}>{c.error}</p>}
          {c.phase === 'unavailable' && <p className="sub" style={{ margin: 0 }}>Sign-in is not available in this build of the app.</p>}
        </>
      )}
      <span className="sub">Opens your browser. Unified Messenger asks Google for your name and email address, nothing else.</span>
      <div className="grid2" style={{ gap: 12, marginTop: 10 }}>
        <Panel title={<span style={{ display: 'flex', gap: 8, alignItems: 'center' }}><Icon name="cloud" size={16} />Kept in the workspace</span>}><p className="sub" style={{ margin: 0 }}>Who is a member, and the list of accounts, locations and settings, so a new PC is ready in minutes.</p></Panel>
        <Panel title={<span style={{ display: 'flex', gap: 8, alignItems: 'center' }}><Icon name="shield" size={16} />Never leaves this PC</span>}><p className="sub" style={{ margin: 0 }}>Messages, customer names, reply times, notes, assistant chats and the account logins themselves.</p></Panel>
      </div>
      <div>{back}</div>
    </LockCard>
  );
}

/** A workspace the product owner suspended (6.5): every PC in it locks, and nothing on them is touched. */
function Suspended({ state }: ScreenProps) {
  const w = state.workspace;
  if (w.phase !== 'member') return null;
  return (
    <LockCard>
      <span style={{ width: 52, height: 52, borderRadius: '50%', background: 'var(--due-w)', color: 'var(--due)', display: 'grid', placeItems: 'center' }}><Icon name="alert" size={24} /></span>
      <h1>{w.name || 'This workspace'} is suspended</h1>
      <p>Unified Messenger has paused this workspace. Nothing on this PC has been deleted: the logins, the history and the setup are kept, and everything returns as it was once the workspace is active again.</p>
      <Panel><dl className="kv">
        <dt>Kept on this PC</dt><dd>Account logins, waiting times, notes and every figure the app recorded</dd>
        <dt>Paused</dt><dd>Reading, the screens and the shared setup</dd>
      </dl></Panel>
      <p className="sub">Get in touch about the account to have it restored.</p>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}><Btn kind="primary" icon="refresh" onClick={() => bridge.syncWorkspace()}>Check again</Btn></div>
    </LockCard>
  );
}

/** Removed from the workspace by an admin (6.4): what this PC wiped, and what it kept. Shown until it is read. */
function Removed({ state }: ScreenProps) {
  const w = state.workspace;
  if (w.phase !== 'removed') return null;
  const at = new Date(w.at).toLocaleString('en-GB', { day: 'numeric', month: 'long', hour: 'numeric', minute: '2-digit', hour12: true });
  return (
    <LockCard>
      <span style={{ width: 52, height: 52, borderRadius: '50%', background: 'var(--hover)', display: 'grid', placeItems: 'center', boxShadow: 'inset 0 0 0 1px var(--line-2)' }}><Icon name="lock" size={24} /></span>
      <h1>This PC is no longer part of {w.name || 'the workspace'}</h1>
      <p>An admin removed this Google account from the workspace. At {at} this PC signed out and wiped the logins it had from the workspace, with everything the app kept about those accounts here.</p>
      <Panel><dl className="kv">
        <dt>Logins wiped</dt><dd>{w.wiped.length ? w.wiped.join(', ') : 'None: this PC had no accounts from the workspace'}</dd>
        <dt>Still here</dt><dd>The app, signed out, and any account that was only ever on this PC</dd>
      </dl></Panel>
      <p className="sub">If this is a mistake, ask a workspace admin to restore you, then sign in again.</p>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}><Btn kind="primary" onClick={() => bridge.removalRead()}>Close</Btn></div>
    </LockCard>
  );
}

/** A week without reaching the workspace (6.4): the app asks to reconnect before it shows anything, so a PC whose
 *  person was removed cannot keep reading by staying offline. Reading carries on underneath; nothing is wiped. */
function Reconnect({ state }: ScreenProps) {
  const w = state.workspace;
  const last = w.phase === 'member' && w.lastContactAt ? new Date(w.lastContactAt).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }) : 'more than a week ago';
  return (
    <LockCard>
      <span style={{ width: 52, height: 52, borderRadius: '50%', background: 'var(--due-w)', color: 'var(--due)', display: 'grid', placeItems: 'center' }}><Icon name="offline" size={24} /></span>
      <h1>Reconnect to {w.phase === 'member' ? w.name : 'the workspace'}</h1>
      <p>This PC last reached the workspace on {last}. After a week without checking in, the app waits for a connection before it shows anything again. Nothing on this PC has been deleted.</p>
      {w.phase === 'member' && w.error && <p className="sub" role="status">{w.error}</p>}
      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}><Btn kind="primary" icon="refresh" onClick={() => bridge.syncWorkspace()}>Try again</Btn></div>
    </LockCard>
  );
}

function OtherLocks({ screen, state, nav, back }: ScreenProps & { screen: LockScreen; back: ReactNode }) {
  if (screen === 'removed' && state.workspace.phase === 'removed') return <Removed state={state} nav={nav} />;
  if (screen === 'reconnect') return <Reconnect state={state} nav={nav} />;
  if (screen === 'suspended' && state.workspace.phase === 'member' && state.workspace.status === 'suspended') return <Suspended state={state} nav={nav} />;
  // Neither state is in force, so there is nothing real to draw. The palette calls these Preview, and they say
  // what the screen would say — with this PC's own workspace, never an invented business or an invented date.
  if (screen === 'removed') return (
    <LockCard>
      <span style={{ width: 52, height: 52, borderRadius: '50%', background: 'var(--hover)', display: 'grid', placeItems: 'center', boxShadow: 'inset 0 0 0 1px var(--line-2)' }}><Icon name="lock" size={24} /></span>
      <h1>This PC has not been removed from a workspace</h1>
      <p>{state.workspace.phase === 'member'
        ? `If an admin of ${state.workspace.name} removed this PC, the screen here would name who did it and when, and list what was wiped.`
        : 'This PC is in no workspace. If it joined one and was later removed, the screen here would name who removed it and when, and list what was wiped.'}</p>
      <Panel><dl className="kv">
        <dt>What would be wiped</dt><dd>The logins this PC holds for the workspace's accounts, and the history kept for them</dd>
        <dt>What would stay</dt><dd>Accounts only ever added on this PC, and the app itself, signed out</dd>
      </dl></Panel>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>{back}</div>
    </LockCard>
  );
  if (screen === 'suspended') return (
    <LockCard>
      <span style={{ width: 52, height: 52, borderRadius: '50%', background: 'var(--due-w)', color: 'var(--due)', display: 'grid', placeItems: 'center' }}><Icon name="alert" size={24} /></span>
      <h1>{state.workspace.phase === 'member' ? `${state.workspace.name} is not suspended` : 'No workspace is suspended'}</h1>
      <p>If it were, this screen would stand in front of everything until it was restored. Nothing on this PC
        would be deleted: the logins and the history stay, and everything returns as it was.</p>
      <Panel><dl className="kv">
        <dt>Workspace</dt><dd>{state.workspace.phase === 'member' ? state.workspace.name : 'None on this PC'}</dd>
        <dt>What to do, if it happened</dt><dd>Ask one of its admins to contact Unified Messenger</dd>
      </dl></Panel>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}><Btn icon="refresh" kind="primary" onClick={() => bridge.syncWorkspace()}>Check again</Btn>{back}</div>
    </LockCard>
  );
  return (
    <LockCard wide>
      <span className="phase"><Icon name="download" size={12} /> Unified Messenger 6.0</span>
      <h1>Everything came across. Some logins need one more sign-in.</h1>
      <p>The new version keeps its logins separately from the old one, so WhatsApp may treat this PC as a new linked device. It is a one-time step, about 30 seconds per number, done from each phone.</p>
      <div className="panel" style={{ padding: 0, overflow: 'hidden' }}><table className="table"><tbody>
        <tr><td><b style={{ fontWeight: 600 }}>{plural(state.accounts.length, 'account')}</b><div className="sub">Names, locations, opening hours and targets</div></td><td className="r ok"><Icon name="check" size={13} stroke={2} /> Moved</td></tr>
        <tr><td><b style={{ fontWeight: 600 }}>Waiting and reply-time history</b><div className="sub">So reports are complete from day one</div></td><td className="r ok"><Icon name="check" size={13} stroke={2} /> Moved</td></tr>
        <tr><td><b style={{ fontWeight: 600 }}>{plural(state.accounts.filter((a) => !a.signedOut).length, 'login')} carried over</b><div className="sub">Reading already</div></td><td className="r ok"><Icon name="check" size={13} stroke={2} /> Moved</td></tr>
        <tr><td><b style={{ fontWeight: 600 }}>{plural(state.accounts.filter((a) => a.signedOut).length, 'login')} to sign in</b><div className="sub">{state.accounts.filter((a) => a.signedOut).map((a) => a.name).join(', ') || 'None'}</div></td><td className="r due">Sign in once</td></tr>
      </tbody></table></div>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}><Btn kind="primary" onClick={() => { nav.lock(null); nav.go('accounts'); }}>Sign in the accounts</Btn>{back}</div>
    </LockCard>
  );
}

const LockCard = ({ children, wide }: { children: React.ReactNode; wide?: boolean }) => (
  <div className="lock lock-screen"><div className="lock-card" style={wide ? { width: 680 } : undefined}>{children}</div></div>
);

/** Moving from v5 (7.5). Everything the app recorded came across; the logins could not, because the new engine keeps
 *  them differently, so each account is signed in once more on this PC. Shown once, after the import. */
function Upgrade({ state, nav }: { state: ScreenProps['state']; nav: Nav }) {
  const signedIn = state.accounts.filter((a) => !a.signedOut).length;
  return (
    <div className="lock-screen" style={{ padding: '32px 48px' }}>
      <main className="main" style={{ maxWidth: 1080, margin: '0 auto', overflow: 'visible' }}>
        <Headline title="Everything came across. Each account signs in once more." actions={<Btn kind="primary" onClick={() => { bridge.upgradeRead(); nav.lock(null); }}>Start using it</Btn>}>
          This is the new Unified Messenger. Your accounts, locations, opening hours, targets and the history it had
          recorded are all here. The logins could not come with them: the app runs on a different engine now, and it
          keeps each signed-in account in its own place.
        </Headline>
        <div className="grid2">
          <Panel title="Came across"><dl className="kv">
            <dt>Accounts</dt><dd>{plural(state.accounts.length, 'account')} at {plural(new Set(state.accounts.map((a) => a.location || 'No location')).size, 'location')}</dd>
            <dt>Kept</dt><dd>Waiting times, reply times, handled and snoozed chats, opening hours, targets and saved replies</dd>
          </dl></Panel>
          <Panel title="To do once"><dl className="kv">
            <dt>WhatsApp</dt><dd>Scan the code on the phone, as when it was first set up: WhatsApp › Linked devices</dd>
            <dt>Instagram and Google</dt><dd>Sign in on the account's page</dd>
          </dl></Panel>
        </div>
        <div className="panel" style={{ padding: 0, overflow: 'hidden' }}>
          {state.accounts.map((a) => (
            <div key={a.id} className="signin">
              <Icon name={channelIcon(a.channel)} size={18} />
              <b>{a.name}</b>
              <span style={{ color: a.signedOut ? 'var(--due)' : 'var(--ok)', fontWeight: 600 }}>{a.signedOut ? 'Needs signing in' : 'Signed in'}</span>
              {a.signedOut ? <Btn kind="primary" onClick={() => { bridge.upgradeRead(); nav.lock(null); nav.go('dock', a.id); }}>Open it</Btn> : <span />}
            </div>
          ))}
        </div>
        <p className="sub" style={{ margin: 0 }}>{signedIn} of {state.accounts.length} signed in so far. The old version is still installed and can be opened; nothing of yours was changed there.</p>
      </main>
    </div>
  );
}

function NewPc({ state, nav }: { state: ScreenProps['state']; nav: Nav }) {
  const ready = state.accounts.filter((a) => !a.signedOut).length;
  const locations = [...new Set(state.accounts.map((a) => a.location || 'No location'))];
  return (
    <div className="lock-screen" style={{ padding: '32px 48px' }}>
      <main className="main" style={{ maxWidth: 1080, margin: '0 auto', overflow: 'visible' }}>
        <Headline title={`${ready} of ${state.accounts.length} accounts are ready`} actions={<Btn kind="quiet" onClick={() => nav.lock(null)}>Back to the app</Btn>}>
          Your workspace’s accounts and locations are already here. Each account still marked below needs signing in on this PC before it can be read.
        </Headline>
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) auto', gap: 14, alignItems: 'center' }}>
          <div className="progress"><i style={{ width: `${state.accounts.length ? (ready / state.accounts.length) * 100 : 0}%` }} /></div>
          <span className="sub num">{ready} of {state.accounts.length}</span>
        </div>
        <div className="panel" style={{ padding: 0, overflow: 'hidden' }}>
          {locations.map((loc, i) => (
            <div key={loc}>
              <div className="loc-head" style={i === 0 ? { borderTop: 0 } : undefined}>{loc}</div>
              {state.accounts.filter((a) => (a.location || 'No location') === loc).map((a) => (
                <div key={a.id} className="signin">
                  <Icon name={channelIcon(a.channel)} size={18} />
                  <b>{a.name}</b>
                  <span style={{ color: a.signedOut ? 'var(--due)' : 'var(--ok)', fontWeight: 600 }}>{a.signedOut ? 'Needs signing in' : !a.reads || !a.counted ? 'Open, no figures' : 'Signed in, reading'}</span>
                  {a.signedOut ? <Btn kind="primary" onClick={() => { nav.lock(null); nav.go('dock', a.id); }}>Sign in</Btn> : <span />}
                </div>
              ))}
            </div>
          ))}
        </div>
        <p className="sub" style={{ margin: 0 }}>The app only reads who is waiting. It never sends a message, and nothing it reads leaves this PC.</p>
      </main>
    </div>
  );
}
