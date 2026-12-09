// Phase 1 charts. The rule behind every one: a day the app did not watch is not zero. Three states per day:
//   ok    recorded: the app watched at least an hour of opening hours that day (drawn as before)
//   part  partly recorded: watched for under an hour (drawn hollow and hatched, never joined to its neighbours)
//   none  not recorded: the app was off (drawn as a dimmed, labelled column, with no figure)
// Ink only. "Today" mode draws what the app draws now: a day with no record is a zero.

let hatchId = 0;
const hatchDef = (id) => `<defs><pattern id="${id}" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="var(--surface)"/><line x1="0" y1="0" x2="0" y2="6" stroke="var(--ink-3)" stroke-width="1.6"/></pattern></defs>`;

/** Median first reply per day, as bars. days: [{ d, v, state, note }]. */
function dayBars({ days, target = 15, mode = 'proposed', w = 700, h = 250, max = 25 }) {
  const pl = 36, pb = 28, pt = 16, pr = mode === 'proposed' ? 104 : 6;
  const hid = `hb${hatchId++}`;
  const y = (v) => pt + (h - pt - pb) * (1 - v / max);
  const col = (w - pl - pr) / days.length, bw = Math.min(52, col - 20);
  const grid = [0, 5, 10, 15, 20, 25].map((v) => `<line x1="${pl}" x2="${w - pr}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)"/><text x="${pl - 8}" y="${y(v) + 4}" text-anchor="end" font-size="11" fill="var(--ink-3)">${v}</text>`).join('');
  const bars = days.map((dd, i) => {
    const cx = pl + col * i + col / 2, bx = cx - bw / 2;
    const lab = `<text x="${cx}" y="${h - 8}" text-anchor="middle" font-size="12" fill="var(--ink-2)">${dd.d}</text>`;
    if (dd.state === 'none') {
      return mode === 'proposed'
        ? `<rect x="${cx - col / 2 + 4}" y="${pt}" width="${col - 8}" height="${h - pt - pb}" rx="6" fill="var(--hover)"/><text text-anchor="middle" font-size="11" fill="var(--ink-3)"><tspan x="${cx}" y="${y(0) - 24}">Not</tspan><tspan x="${cx}" y="${y(0) - 11}">recorded</tspan></text>${lab}` : lab;
    }
    const over = dd.v > target, fill = over ? 'var(--m-late)' : 'var(--m-ok)';
    const shape = (f, extra = '') => `<path d="M${bx},${y(0)} V${y(dd.v) + 4} q0,-4 4,-4 h${bw - 8} q4,0 4,4 V${y(0)} z" fill="${f}" ${extra}/>`;
    if (dd.state === 'part') {
      return `${shape(`url(#${hid})`, 'stroke="var(--ink-3)" stroke-width="1.5" stroke-dasharray="3 3"')}<text x="${cx}" y="${y(dd.v) - 7}" text-anchor="middle" font-size="12" font-weight="600" fill="var(--ink-2)">${dd.v}</text><text x="${cx}" y="${y(0) - 8}" text-anchor="middle" font-size="10.5" fill="var(--ink-2)" paint-order="stroke" stroke="var(--surface)" stroke-width="3">${dd.note || 'partly'}</text>${lab}`;
    }
    const near = mode === 'proposed' && Math.abs(dd.v - target) < 2.6;
    return `${shape(fill)}<text x="${cx}" y="${near ? y(dd.v) + 18 : y(dd.v) - 7}" text-anchor="middle" font-size="12" font-weight="600" fill="${near ? '#fff' : over ? 'var(--late)' : 'var(--ink)'}">${dd.v}</text>${lab}`;
  }).join('');
  const tgtLabel = mode === 'proposed'
    ? `<text x="${w - pr + 8}" y="${y(target) + 4}" text-anchor="start" font-size="11.5" font-weight="600" fill="var(--ink)">Target ${target} min</text>`
    : `<text x="${w - 4}" y="${y(target) - 7}" text-anchor="end" font-size="11.5" font-weight="600" fill="var(--ink)">Target ${target} min</text>`;
  return `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="Median first reply per day against the ${target} minute target">${hatchDef(hid)}${grid}${bars}<line x1="${pl}" x2="${w - pr + (mode === 'proposed' ? 4 : 0)}" y1="${y(target)}" y2="${y(target)}" stroke="var(--ink)" stroke-width="2"/>${tgtLabel}</svg>`;
}

/**
 * Answered on time, one line per location, day by day.
 * series: [{ label, values (per day, a number or null), dash, width, nudge }]; states: per day ok|part|none.
 * mode 'proposed': gap days are bands, partial days are hollow points, labels are spaced so they never overlap.
 * mode 'today': a day with no record is a zero and each end label sits at a fixed offset (they collide).
 */
function gapLine({ labels, states, series, mode = 'proposed', w = 700, h = 260, unit = '%', min = 0 }) {
  const pl = 38, pr = 124, pt = 14, pb = 28, max = 100;
  const colw = (w - pl - pr) / labels.length;
  const x = (i) => pl + colw * (i + 0.5);
  const y = (v) => pt + (h - pt - pb) * (1 - (v - min) / (max - min));
  const hid = `gl${hatchId++}`;
  const grid = (min === 0 ? [0, 25, 50, 75, 100] : [60, 70, 80, 90, 100]).map((t) => `<line x1="${pl}" x2="${w - pr}" y1="${y(t)}" y2="${y(t)}" stroke="var(--line)"/><text x="${pl - 8}" y="${y(t) + 4}" text-anchor="end" font-size="11" fill="var(--ink-3)">${t}${unit}</text>`).join('');
  const xl = labels.map((l, i) => `<text x="${x(i)}" y="${h - 8}" text-anchor="middle" font-size="11" fill="var(--ink-3)">${l}</text>`).join('');
  const tgt = `<line x1="${pl}" x2="${w - pr}" y1="${y(90)}" y2="${y(90)}" stroke="var(--m-late)" stroke-width="1.5" stroke-dasharray="2 3"/>${mode === 'today' ? `<text x="${pl + 6}" y="${y(90) - 6}" font-size="11" font-weight="600" fill="var(--late)">Goal 90%</text>` : ''}`;
  let bands = '';
  if (mode === 'proposed') {
    bands = states.map((s, i) => {
      if (s === 'ok') return '';
      const x0 = x(i) - colw / 2, x1 = x(i) + colw / 2;
      const fill = s === 'none' ? 'var(--hover)' : `url(#${hid})`;
      const [a, b] = s === 'none' ? ['Not', 'recorded'] : ['Partly', 'recorded'];
      return `<rect x="${x0 + 2}" y="${pt}" width="${x1 - x0 - 4}" height="${h - pt - pb}" rx="4" fill="${fill}" opacity="${s === 'none' ? 1 : .55}"/><text text-anchor="middle" font-size="10.5" fill="var(--ink-2)" paint-order="stroke" stroke="var(--surface)" stroke-width="3"><tspan x="${(x0 + x1) / 2}" y="${h - pb - 26}">${a}</tspan><tspan x="${(x0 + x1) / 2}" y="${h - pb - 13}">${b}</tspan></text>`;
    }).join('');
  }
  const ends = [];
  const lines = series.map((s) => {
    let out = '';
    if (mode === 'today') {
      const vals = s.values.map((v) => (v === null ? 0 : v));
      out += `<polyline points="${vals.map((v, i) => `${x(i)},${y(v)}`).join(' ')}" fill="none" stroke="var(--ink)" stroke-width="${s.width || 2}" stroke-dasharray="${s.dash || ''}" stroke-linejoin="round"/>`;
      const last = vals.length - 1;
      out += `<circle cx="${x(last)}" cy="${y(vals[last])}" r="3.2" fill="var(--surface)" stroke="var(--ink)" stroke-width="2"/>`;
      out += `<text x="${x(last) + 9}" y="${y(vals[last]) + (s.nudge || 0) + 4}" font-size="11.5" font-weight="600" fill="var(--ink)">${s.label} ${vals[last]}${unit}</text>`;
      return out;
    }
    let seg = [];
    const flush = () => { if (seg.length > 1) out += `<polyline points="${seg.join(' ')}" fill="none" stroke="var(--ink)" stroke-width="${s.width || 2}" stroke-dasharray="${s.dash || ''}" stroke-linejoin="round"/>`; if (seg.length === 1) { const [px, py] = seg[0].split(',').map(Number); out += `<circle cx="${px}" cy="${py}" r="3" fill="var(--ink)"/>`; } seg = []; };
    let lastIdx = -1;
    s.values.forEach((v, i) => {
      if (v === null || states[i] === 'none') { flush(); return; }
      if (states[i] === 'part') { flush(); out += `<circle cx="${x(i)}" cy="${y(v)}" r="3.4" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.6" stroke-dasharray="2 2"/>`; lastIdx = i; return; }
      seg.push(`${x(i)},${y(v)}`); lastIdx = i;
    });
    flush();
    if (lastIdx >= 0) ends.push({ s, i: lastIdx, py: y(s.values[lastIdx]), v: s.values[lastIdx] });
    return out;
  }).join('');
  let endLabels = '';
  if (mode === 'proposed') {
    // Lay the end labels out from the top, at least 15 px apart, with a short leader to the point.
    ends.push({ goal: true, py: y(90) });
    ends.sort((a, b) => a.py - b.py);
    let prev = -Infinity;
    ends.forEach((e) => { e.ly = Math.max(e.py, prev + 15); prev = e.ly; });
    endLabels = ends.map((e) => {
      if (e.goal) return `<text x="${w - pr + 10}" y="${e.ly + 4}" font-size="11.5" font-weight="600" fill="var(--late)">Goal 90%</text>`;
      const px = x(e.i), partial = states[e.i] === 'part';
      return `<line x1="${px + 4}" y1="${e.py}" x2="${w - pr + 6}" y2="${e.ly}" stroke="var(--line-2)" stroke-width="1"/><text x="${w - pr + 10}" y="${e.ly + 4}" font-size="11.5" font-weight="600" fill="var(--ink)">${e.s.label} ${e.v}${unit}${partial ? '*' : ''}</text>`;
    }).join('');
  }
  return `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${series.map((s) => s.label).join(', ')}">${mode === 'proposed' ? `<defs><pattern id="${hid}" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="transparent"/><line x1="0" y1="0" x2="0" y2="6" stroke="var(--ink-3)" stroke-width="1"/></pattern></defs>` : ''}${grid}${bands}${tgt}${lines}${endLabels}${xl}</svg>`;
}

/** A small trend that breaks where days were not recorded. states: ok|part|none per day. */
function sparkGap(values, states, { w = 120, h = 30, min = 0, max = 100 } = {}) {
  const x = (i) => 2 + (i * (w - 4)) / (values.length - 1);
  const y = (v) => h - 3 - ((v - min) / (max - min)) * (h - 6);
  let out = '', seg = [];
  const flush = () => { if (seg.length > 1) out += `<polyline points="${seg.join(' ')}" fill="none" stroke="var(--ink)" stroke-width="1.6" stroke-linejoin="round"/>`; if (seg.length === 1) { const [px, py] = seg[0].split(',').map(Number); out += `<circle cx="${px}" cy="${py}" r="2.2" fill="var(--ink)"/>`; } seg = []; };
  values.forEach((v, i) => {
    if (v === null || states[i] === 'none') { flush(); return; }
    if (states[i] === 'part') { flush(); out += `<circle cx="${x(i)}" cy="${y(v)}" r="2.6" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.3"/>`; return; }
    seg.push(`${x(i)},${y(v)}`);
  });
  flush();
  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-hidden="true">${out}</svg>`;
}

/** The distribution of first replies against the target (the library's own, with the bands passed in). */
function histo({ buckets, targetAt, max, w = 640, h = 230 }) {
  const pl = 36, pb = 30, pt = 18;
  const bw = (w - pl) / buckets.length;
  const y = (v) => pt + (h - pt - pb) * (1 - v / max);
  const ticks = [0, 1, 2, 3].map((k) => Math.round((max / 3) * k));
  return `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="First replies by how long they took">
    ${ticks.map((v) => `<line x1="${pl}" x2="${w}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)"/><text x="${pl - 8}" y="${y(v) + 4}" text-anchor="end" font-size="11" fill="var(--ink-3)">${v}</text>`).join('')}
    ${buckets.map(([l, v], i) => { const late = i >= targetAt; const bx = pl + i * bw + 6; return `<path d="M${bx},${y(0)} V${y(v) + 4} q0,-4 4,-4 h${bw - 20} q4,0 4,4 V${y(0)} z" fill="${late ? 'var(--m-late)' : 'var(--m-ok)'}"/><text x="${bx + (bw - 12) / 2}" y="${y(v) - 6}" text-anchor="middle" font-size="12" font-weight="600" fill="${late ? 'var(--late)' : 'var(--ink)'}">${v}</text><text x="${bx + (bw - 12) / 2}" y="${h - 10}" text-anchor="middle" font-size="11.5" fill="var(--ink-2)">${l}</text>`; }).join('')}
    <line x1="${pl + targetAt * bw}" x2="${pl + targetAt * bw}" y1="${pt - 6}" y2="${y(0)}" stroke="var(--ink)" stroke-width="2"/><text x="${pl + targetAt * bw + 6}" y="${pt + 4}" font-size="11.5" font-weight="600" fill="var(--ink)">Target 15 min</text>
  </svg>`;
}
