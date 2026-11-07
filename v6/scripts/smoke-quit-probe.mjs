// Two probes for the smoke suite's shutdown, kept because the numbers they produced are the evidence behind
// `quit()`'s `timeout: 0` and the 180s test timeout, and behind the lessons that correct them.
//
//   node scripts/smoke-quit-probe.mjs timing   [rounds]   where a quit's time actually goes
//   node scripts/smoke-quit-probe.mjs relaunch [rounds]   tries to reproduce tests/smoke.spec.ts:142
//
// Run from `v6/`, after `npx vite build` (without dist-ui the window stays blank, as the smoke suite says).
// Not named *.test.ts or *-test.ts on purpose: `node --test` runs both patterns and would execute this.
//
// Why these exist rather than a Playwright test:
//   - `timing` reads each run's own `app.log` back and splits the quit into the intervals the app logs
//     (quitting -> pages-closed -> will-quit -> quit), then the gap from the last line to the process really
//     going away. That gap is the whole story: see
//     `v6-a-slow-quit-is-the-process-not-the-app-and-a-shared-machine-contaminates-the-measurement`.
//     It needs the data folder to survive the run, which a smoke test deletes in its `finally`.
//   - `relaunch` is `tests/smoke.spec.ts:142` phase two on its own: launch, quit, relaunch on the SAME data
//     folder, then sit through the 6s wait that fails in a suite run. 30 rounds passed, so the fault needs the
//     suite around it; see `v6-the-quit-wait-is-fixed-and-one-relaunch-race-is-left`.
//
// READ THIS BEFORE QUOTING A NUMBER FROM `timing`. Process-exit time tracks load on the whole machine: in the
// batch of 2026-11-07 the five slow rounds were consecutive and coincided with other agent sessions working in
// this checkout, while the rounds either side were an order of magnitude faster. A contaminated timing looks
// exactly like a real one. Say what else was running, or run it on a quiet machine.
import { mkdtempSync, writeFileSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import pw from '@playwright/test';

const electron = pw._electron ?? pw.default?._electron;
if (!electron) { console.error('No _electron export from @playwright/test. Run this from v6/ with dependencies installed.'); process.exit(2); }

const V6 = join(dirname(fileURLToPath(import.meta.url)), '..');
const google = join(V6, 'tests', 'fixtures', 'google');
const WAITING = '1 customer is waiting';

/** The same single account and single waiting chat tests/smoke.spec.ts:142 uses, so the figures compare. */
function dataFolder() {
  const data = mkdtempSync(join(tmpdir(), 'um-quit-probe-'));
  const now = Date.now();
  writeFileSync(join(data, 'config.json'), JSON.stringify({
    accounts: [{ id: 'test-wa', name: 'Test front desk', channel: 'whatsapp', url: 'about:blank', professional: true }],
    settings: { closeToBackground: false, morningDigest: false },
  }));
  writeFileSync(join(data, 'snapshot.json'), JSON.stringify({
    'test-wa': { capturedAt: now, chats: [{
      conversationKey: 'e@c.us', customerName: 'Sample Customer E', unread: 1, lastActivity: now - 13.4 * 60_000,
      preview: 'Could you call me back at seven?', awaiting: true, lastMessageFromMe: false, contactPhone: '',
      hasLastMessage: true, lastMessageType: 'chat', lastCallOutcome: '',
    }] },
  }));
  return data;
}

// No test ever reaches the real Google, Firebase or Ollama: the same fixtures and closed port the suite uses.
const launch = (data) => electron.launch({ args: ['app/main.ts'], cwd: V6, env: {
  ...process.env, UM_DATA: data, UM_V5: join(data, 'no-v5'), UM_LOCALAPPDATA: join(data, 'no-local-app-data'),
  UM_GOOGLE_REVIEWS_URL: pathToFileURL(join(google, 'reviews', 'index.html')).href,
  UM_GOOGLE_PROFILE_URL: pathToFileURL(join(google, 'profile.html')).href,
  UM_CLOUD_ENDPOINT: 'http://127.0.0.1:9',
  UM_FIRESTORE: 'http://127.0.0.1:9/v1/projects/test-project/databases/(default)',
} });

const waiting = (win) => win.getByRole('heading', { level: 1, name: WAITING, exact: true }).waitFor({ timeout: 30_000 });

/** `timeout: 0` for the same reason `quit()` in the smoke suite uses it: the default is 30s and a process can
 *  take far longer to go away, so the only sane bound is the caller's own patience. */
async function quit(app, win) {
  const closed = app.waitForEvent('close', { timeout: 0 });
  await win.getByRole('button', { name: 'Quit', exact: true }).click();
  await closed;
}

const lines = (data) => {
  try { return readFileSync(join(data, 'app.log'), 'utf8').trim().split('\n').map((l) => { try { return JSON.parse(l); } catch { return null; } }).filter(Boolean); }
  catch { return []; }
};

async function timing(rounds) {
  console.log('round  wall      quitting->pages  pages->willQuit  willQuit->quit  AFTER LAST LOG  stuck');
  for (let i = 1; i <= rounds; i++) {
    const data = dataFolder();
    try {
      const app = await launch(data);
      const win = await app.firstWindow();
      await waiting(win);
      const t0 = Date.now();
      await quit(app, win);
      const wall = Date.now() - t0;
      const ls = lines(data);
      const at = (ev) => ls.find((l) => l.event === ev);
      const gap = (a, b) => (a && b ? new Date(b.t) - new Date(a.t) : null);
      const q = at('quitting'), pc = at('pages-closed'), wq = at('will-quit'), qt = at('quit');
      const logged = gap(q, qt);
      const pad = (v, n) => String(v ?? '?').padStart(n);
      console.log(`${pad(i, 5)}  ${pad(wall + 'ms', 8)}  ${pad(gap(q, pc) + 'ms', 15)}  ${pad(gap(pc, wq) + 'ms', 15)}  ${pad(gap(wq, qt) + 'ms', 14)}  ${pad((logged === null ? '?' : wall - logged) + 'ms', 14)}  ${JSON.stringify(pc?.stuck ?? null)}`);
    } finally { rmSync(data, { recursive: true, force: true }); }
  }
  console.log('\nThe app\'s own shutdown is the three middle columns. If they are small and the last one is large,');
  console.log('the app has finished and the OS process is lingering - which is not a defect in this repository.');
}

async function relaunch(rounds) {
  for (let i = 1; i <= rounds; i++) {
    const data = dataFolder();
    let phase = 'A-launch';
    try {
      let app = await launch(data);
      let win = await app.firstWindow();
      await waiting(win);
      phase = 'A-quit';
      const tq = Date.now();
      await quit(app, win);
      const quitMs = Date.now() - tq;
      // Phase two: the same data folder, so this copy shares the single-instance lock with the one that just went.
      phase = 'B-launch';
      const tb = Date.now();
      app = await launch(data);
      win = await app.firstWindow();
      await waiting(win);
      const renderedMs = Date.now() - tb;
      phase = 'B-wait6s';
      let diedAt = null;
      win.on('close', () => { diedAt ??= Date.now() - tb; });
      await win.waitForTimeout(6_000);
      phase = 'B-quit';
      await quit(app, win);
      console.log(`round ${i}: OK   quitA=${quitMs}ms  B-rendered=${renderedMs}ms  closedEarly=${diedAt && diedAt < renderedMs + 6_000 ? `${diedAt}ms` : 'no'}`);
      rmSync(data, { recursive: true, force: true });
    } catch (e) {
      console.log(`\nround ${i}: FAILED in ${phase}`);
      console.log(`  ${String(e).split('\n')[0]}`);
      console.log(`  data folder KEPT for inspection: ${data}`);
      console.log('  app.log:');
      for (const l of lines(data)) console.log(`    ${JSON.stringify(l)}`);
      process.exit(1);
    }
  }
  console.log(`\nall ${rounds} rounds passed - did not reproduce. 30 rounds passed on 2026-11-07 too, so the`);
  console.log('fault needs the whole suite around it; chasing it here is not the way in.');
}

const mode = process.argv[2];
const rounds = Number(process.argv[3] ?? 10);
if (mode === 'timing') await timing(rounds);
else if (mode === 'relaunch') await relaunch(rounds);
else { console.error('Usage: node scripts/smoke-quit-probe.mjs timing|relaunch [rounds]'); process.exit(2); }
