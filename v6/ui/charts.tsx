// The charts from the Front Desk renders. House rules: one axis, a recessive grid, the target always drawn and
// labelled, and colour only for lateness. Series that are not about lateness are told apart by line style and
// a label at their end, never by hue.
import type { QueueRow, Tone } from '../app/view-model.ts';
import { channelIcon, Icon } from './icons.tsx';
import { durationText } from '../core/duration.ts';
import { holdWeekday } from './when.ts';

// ---- the line ----------------------------------------------------------------------------------------

const OVER = 82; // percent of the track that 0-60 minutes spans; the rest is the "over an hour" bin

const trackX = (minutes: number) => (minutes > 60 ? OVER + (100 - OVER) / 2 : (minutes / 60) * OVER);

/** Initials for a name; for a customer saved only as a number, the last two digits, which at least differ. */
function initials(name: string) {
  const letters = name.split(/\s+/).map((w) => w[0] ?? '').filter((c) => /\p{L}/u.test(c));
  if (letters.length) return letters.join('').slice(0, 2).toUpperCase();
  const digits = name.replace(/\D/g, '');
  return digits.slice(-2) || '?';
}

const CHANNEL_NAMES: Record<string, string> = {
  whatsapp: 'WhatsApp', whatsappbusiness: 'WhatsApp Business', instagram: 'Instagram',
  messenger: 'Messenger', telegram: 'Telegram', googlebusiness: 'Google', custom: 'Other pages',
};

/** Who is waiting on each channel, most first, so no channel is hidden behind another's numbers. */
export function byChannel(rows: QueueRow[]): { channel: string; name: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const r of rows) counts.set(r.channel, (counts.get(r.channel) ?? 0) + 1);
  return [...counts]
    .map(([channel, count]) => ({ channel, name: CHANNEL_NAMES[channel] ?? channel, count }))
    .sort((a, b) => b.count - a.count);
}

/** A wait said the way a person would: 38 min, 1 day 22 h, 3 weeks. */
export const waitLabel = durationText;


const channelTitle = (c: { count: number; name: string }) => `${c.count} waiting on ${c.name}`;

/**
 * Everyone waiting, placed by how long they have waited, one lane per location, with the target through it.
 * Tokens that would overlap step down to a second row, so two people a minute apart are both visible. Anyone
 * over an hour is counted in one chip at the end of the lane instead of a pile of tokens whose positions say
 * nothing: past an hour the exact minute has stopped mattering, and the pile hid how many there were.
 */
export function TheLine({ rows, asOfRows = [], openedRows = [], locations, target, selected, onSelect, onOpen, laneStats, channelCounts }: {
  rows: QueueRow[]; locations: string[]; target: number; selected?: string | null;
  /** Readings this run has not replaced: drawn as dashed ink rings, never coloured, and not counted in a lane's note. */
  asOfRows?: QueueRow[];
  /** Instagram threads opened on the phone since they were last seen waiting: dotted rings in the right-hand gutter, no wait, no colour. */
  openedRows?: QueueRow[];
  /** Totals of the whole queue, from the view model: the rows here are only the longest 60, so a lane never counts them. */
  laneStats?: Record<string, { total: number; late: number; accounts: number; current: number; channels: { channel: string; name: string; count: number }[]; asOf: number; asOfWhen: string[]; opened: number }>;
  channelCounts?: { channel: string; name: string; count: number }[];
  onSelect?: (row: QueueRow) => void;
  /** Clicking a token, or the "over an hour" chip, goes to that conversation. */
  onOpen?: (row: QueueRow) => void;
}) {
  const ticks = [0, 5, 10, 15, 20, 30, 40, 50, 60];
  const channels = channelCounts ?? byChannel(rows);
  return (
    <section className="line" aria-label="The line">
      <div className="line-top"><strong>The line</strong><span>minutes waited, counted in opening hours only</span>
        {channels.length > 0 && (
          <span className="line-ch">
            {channels.map((c) => (
              <span key={c.channel} title={channelTitle(c)}><Icon name={channelIcon(c.channel)} size={13} />{c.count} {c.name}</span>
            ))}
          </span>
        )}
        <div className="legend">
          <span><i style={{ borderColor: 'var(--m-ok)' }} />On time</span>
          <span><i style={{ borderColor: 'var(--m-due)' }} />Due within 5 min</span>
          <span><i style={{ borderColor: 'var(--m-late)', background: 'var(--m-late)' }} />Past target</span>
          {openedRows.length > 0 && <span><i className="dotted" />Answered? Not known</span>}
        </div>
      </div>
      <div className="lanes">
        <div style={{ position: 'absolute', left: 170, right: 0, top: 26, bottom: 24, pointerEvents: 'none' }}>
          <div className="target" style={{ left: `${trackX(target)}%`, top: 0 }}><span style={{ top: -22 }}>Target {target} min</span></div>
        </div>
        <div style={{ gridColumn: '1 / 3', height: 26 }} />
        {locations.map((location) => {
          const here = rows.filter((r) => (r.location || 'No location') === location).sort((a, b) => a.waited - b.waited);
          const shown = here.filter((r) => r.waited <= 60);
          const over = here.filter((r) => r.waited > 60);
          const last = [-Infinity, -Infinity];
          const late = here.filter((r) => r.tone === 'late').length;
          const oldest = over.at(-1);
          const before = asOfRows.filter((r) => (r.location || 'No location') === location && r.waited <= 60).sort((a, b) => a.waited - b.waited);
          // The counts and dates are the view model's, of everyone here; the rows are only the longest 60 and are drawn, never counted.
          const st0 = laneStats?.[location];
          const beforeAll = st0 ? st0.asOf : asOfRows.filter((r) => (r.location || 'No location') === location).length;
          const beforeWhen = st0 ? st0.asOfWhen : beforeAll ? [...new Set(asOfRows.filter((r) => (r.location || 'No location') === location).map((r) => (r.asOf ?? '').replace(/^As of /, '')))] : [];
          const notKnown = openedRows.filter((r) => (r.location || 'No location') === location);
          const notKnownAll = st0 ? st0.opened : notKnown.length;
          const st = laneStats?.[location];
          const total = st ? st.total : here.length;
          const lateAll = st ? st.late : late;
          // Not read yet is the location's own answer: none of its accounts has a read from this run. Never "nobody waiting".
          const unread = st ? st.accounts > 0 && st.current === 0 : beforeAll > 0 && here.length === 0;
          const asOfSaid = beforeAll ? `${beforeAll} as of ${beforeWhen.length === 1 ? holdWeekday(beforeWhen[0]) : 'earlier reads'}` : '';
          // Design ruling 16: when only some of a location's accounts were read this run, the lane never says "nobody waiting" about the
          // whole location. It says what was read and, on its own line, what was not (and the old figure that account carries, if any).
          const partialRead = !!st && st.accounts > 0 && st.current > 0 && st.current < st.accounts;
          const partialSaid = partialRead ? (total ? `${total} waiting now, ${st!.current} of ${st!.accounts} read` : `nobody waiting in ${st!.current} of ${st!.accounts} read`) : '';
          const hereSaid = partialRead ? partialSaid : unread ? 'not read yet' : total ? `${total} waiting${asOfRows.length ? ' now' : ''}${lateAll ? `, ${lateAll} late` : ''}` : asOfRows.length ? 'nobody waiting now' : 'nobody waiting';
          const rest = [partialRead ? `${st!.accounts - st!.current} not read yet` : '', asOfSaid, notKnownAll ? `${notKnownAll} not known` : ''].filter(Boolean).join(' · ');
          const noteLines = partialRead ? [hereSaid, rest].filter(Boolean) : [[hereSaid, rest].filter(Boolean).join(' · ')];
          return (
            <Lane key={location} label={location} target={target} channels={st ? st.channels : byChannel(here)}
              note={noteLines}>
              {shown.map((r) => {
                const x = trackX(r.waited);
                let slot = last.findIndex((prev) => x - prev >= 3.4);
                if (slot < 0) slot = last[0] <= last[1] ? 0 : 1;
                last[slot] = x;
                const key = `${r.accountId}:${r.key}`;
                return (
                  <button key={key} className={`tok ${r.tone} ${selected === key ? 'sel' : ''}`}
                    style={{ left: `${x}%`, top: shown.length > 1 ? (slot === 0 ? 4 : 36) : 22 }}
                    title={`${r.customer} · waiting ${waitLabel(r.waited)} · ${r.accountName} · click to open the chat`}
                    aria-label={`${r.customer}, waiting ${waitLabel(r.waited)} on ${r.accountName}. Open the chat.`}
                    onMouseEnter={() => onSelect?.(r)} onClick={() => (onOpen ?? onSelect)?.(r)}>
                    {initials(r.customer)}
                    <i className="tok-ch"><Icon name={channelIcon(r.channel)} size={9} /></i>
                  </button>
                );
              })}
              {before.map((r, i) => (
                <span key={`${r.accountId}:${r.key}`} className="tok asof" style={{ left: `${trackX(r.waited)}%`, top: i % 2 ? 36 : 4 }}
                  title={`${r.customer} · waiting ${waitLabel(r.waited)} at the last read · ${r.accountName} · ${r.asOf ?? ''}. Not counted until the account is read again.`}
                  aria-label={`${r.customer}, as of the last read, waiting ${waitLabel(r.waited)} on ${r.accountName}. Not counted.`}>
                  {initials(r.customer)}
                </span>
              ))}
              {notKnown.slice(0, 2).map((r, i) => (
                <span key={`${r.accountId}:${r.key}`} className="tok opened" style={{ left: `calc(${OVER}% + 22px)`, top: i ? 36 : 4 }}
                  title={`${r.customer} · ${r.accountName} · ${r.status} Not counted.`}
                  aria-label={`${r.customer} on ${r.accountName}. ${r.status} Not counted.`}>{initials(r.customer)}</span>
              ))}
              {oldest && (
                <button className="over-chip"
                  title={`${over.length} waiting more than an hour. Longest: ${oldest.customer}, ${waitLabel(oldest.waited)} on ${oldest.accountName}. Click to open that chat.`}
                  aria-label={`${over.length} waiting more than an hour at ${location}. Open the longest, ${oldest.customer}, waiting ${waitLabel(oldest.waited)}.`}
                  onClick={() => (onOpen ?? onSelect)?.(oldest)}>
                  <b>{over.length}</b> over 1 h<span>longest {waitLabel(oldest.waited)}</span>
                </button>
              )}
            </Lane>
          );
        })}
        <div className="axis">
          {ticks.map((m) => <span key={m} style={{ left: `${trackX(m)}%` }}>{m === 0 ? '0 min' : m}</span>)}
          <span style={{ left: `${trackX(61)}%` }}>over 1 h</span>
        </div>
      </div>
    </section>
  );
}

function Lane({ label, note, target, channels, children }: {
  label: string; note: string[]; target: number;
  channels: { channel: string; name: string; count: number }[];
  children: React.ReactNode;
}) {
  const dueFrom = trackX(Math.max(0, target - 5));
  return (
    <>
      <div className="lane-label">
        <b>{label}</b><span>{note.map((line, i) => <span key={i} style={{ display: 'block' }}>{line}</span>)}</span>
        {channels.length > 0 && (
          <span className="lane-ch">
            {channels.map((c) => <span key={c.channel} title={channelTitle(c)}><Icon name={channelIcon(c.channel)} size={11} />{c.count}</span>)}
          </span>
        )}
      </div>
      <div className="lane">
        <div className="zone-due" style={{ left: `${dueFrom}%`, width: `${trackX(target) - dueFrom}%` }} />
        <div className="zone-late" style={{ left: `${trackX(target)}%`, width: `${OVER - trackX(target)}%` }} />
        <div className="zone-over" style={{ left: `${OVER}%`, right: 0 }} />
        {children}
      </div>
    </>
  );
}

// ---- small multiples ------------------------------------------------------------------------------------

/** A small trend: ink line, soft area, the latest value emphasised. */
/** A small trend. A null is a day with no figure (not recorded): the line breaks there, and is never drawn to zero. */
export function Spark({ values, width = 120, height = 30, min = 0, max }: { values: (number | null)[]; width?: number; height?: number; min?: number; max?: number }) {
  const present = values.filter((v): v is number => v !== null);
  if (present.length < 2 && !(present.length === 1 && values.length > 1)) return null;
  const top = max ?? Math.max(...present);
  const x = (i: number) => 2 + (i * (width - 4)) / Math.max(1, values.length - 1);
  const y = (v: number) => height - 3 - ((v - min) / (top - min || 1)) * (height - 6);
  const parts = values.reduce<{ start: number; values: number[] }[]>((out, v, i) => {
    if (v === null) return out;
    const last = out.at(-1);
    if (last && last.start + last.values.length === i) last.values.push(v); else out.push({ start: i, values: [v] });
    return out;
  }, []);
  const end = parts.at(-1)!;
  const endIndex = end.start + end.values.length - 1;
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} aria-hidden="true">
      {parts.map((p) => p.values.length === 1
        ? <circle key={p.start} cx={x(p.start)} cy={y(p.values[0])} r={1.8} fill="var(--ink)" />
        : <g key={p.start}>
          <polygon points={`${x(p.start)},${height} ${p.values.map((v, i) => `${x(p.start + i).toFixed(1)},${y(v).toFixed(1)}`).join(' ')} ${x(p.start + p.values.length - 1)},${height}`} fill="var(--ink)" opacity={0.07} />
          <polyline points={p.values.map((v, i) => `${x(p.start + i).toFixed(1)},${y(v).toFixed(1)}`).join(' ')} fill="none" stroke="var(--ink)" strokeWidth={1.6} strokeLinejoin="round" />
        </g>)}
      <circle cx={x(endIndex)} cy={y(end.values.at(-1)!)} r={2.6} fill="var(--ink)" />
    </svg>
  );
}

/** A null value is a gap: a day with nothing measured is drawn as missing, never as zero. */
export interface Series { label: string; values: (number | null)[]; dash?: string; width?: number; nudge?: number }

/** Runs of consecutive values that exist, each with its starting index. */
const runs = (values: (number | null)[]) => values.reduce<{ start: number; values: number[] }[]>((out, v, i) => {
  if (v === null) return out;
  const last = out.at(-1);
  if (last && last.start + last.values.length === i) last.values.push(v);
  else out.push({ start: i, values: [v] });
  return out;
}, []);

/** Label positions no closer than `gap`, kept in their order and as near their own points as the gap allows. */
function spreadLabels(ys: (number | null)[], gap: number): (number | undefined)[] {
  const order = ys.map((v, i) => ({ v, i })).filter((p): p is { v: number; i: number } => p.v !== null).sort((a, b) => a.v - b.v);
  const placed: (number | undefined)[] = [];
  let previous = -Infinity;
  for (const p of order) { const at = Math.max(p.v, previous + gap); placed[p.i] = at; previous = at; }
  return placed;
}

/** Lines over time against an optional goal. Series differ by dash and an end label, not colour. */
export function LineChart({ series, labels, min = 0, max = 100, ticks, unit = '', target, targetLabel = '', width = 700, height = 250, states }: {
  series: Series[]; labels: string[]; min?: number; max?: number; ticks: number[]; unit?: string; target?: number; targetLabel?: string; width?: number; height?: number;
  /** One per label: a day this PC watched in full, only in part (hatched), or not at all (dimmed, no figure). Ink only, never a lateness colour. */
  states?: { state: 'recorded' | 'partly' | 'none'; label: string }[];
}) {
  const pl = 38, pr = 110, pt = 14, pb = 28;
  const x = (i: number) => pl + (i * (width - pl - pr)) / Math.max(1, labels.length - 1);
  const y = (v: number) => pt + (height - pt - pb) * (1 - (v - min) / (max - min));
  // Where each series' end label sits: at its last value, pushed apart so two labels never overlap.
  const labelYs = spreadLabels(series.map((s) => { const last = runs(s.values).at(-1); return last ? y(last.values.at(-1)!) : null; }), 14);
  return (
    <svg viewBox={`0 0 ${width} ${height}`} width="100%" role="img" aria-label={series.map((s) => s.label).join(', ')}>
      {states && (
        <g>
          <defs><pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="6" stroke="var(--ink)" strokeOpacity="0.22" strokeWidth="1.4" /></pattern></defs>
          {states.map((d, i) => d.state !== 'recorded' && (
            <rect key={i} x={x(i) - (x(1) - x(0)) / 2} y={pt} width={x(1) - x(0)} height={height - pt - pb} fill={d.state === 'partly' ? 'url(#hatch)' : 'var(--ink)'} fillOpacity={d.state === 'partly' ? 1 : 0.05}><title>{d.label}</title></rect>
          ))}
          {/* The words, not only a tooltip: a tooltip reaches no keyboard and no screenshot. Only where the column is wide enough. */}
          {x(1) - x(0) >= 64 && states.map((d, i) => d.state !== 'recorded' && (
            <text key={`w${i}`} x={x(i)} y={pt + 12} textAnchor="middle" fontSize={10} fill="var(--ink-3)">{d.state === 'partly' ? 'Partly recorded' : 'Not recorded'}</text>
          ))}
        </g>
      )}
      {ticks.map((t) => (
        <g key={t}>
          <line x1={pl} x2={width - pr} y1={y(t)} y2={y(t)} stroke="var(--line)" />
          <text x={pl - 8} y={y(t) + 4} textAnchor="end" fontSize={11} fill="var(--ink-3)">{t}{unit}</text>
        </g>
      ))}
      {target !== undefined && (
        <g>
          <line x1={pl} x2={width - pr} y1={y(target)} y2={y(target)} stroke="var(--m-late)" strokeWidth={1.5} strokeDasharray="2 3" />
          <text x={pl + 6} y={y(target) - 6} fontSize={11} fontWeight={600} fill="var(--late)">{targetLabel}</text>
        </g>
      )}
      {series.map((s, index) => {
        const parts = runs(s.values);
        const last = parts.at(-1);
        if (!last) return null;
        const end = last.start + last.values.length - 1;
        const endValue = last.values.at(-1)!;
        const labelY = labelYs[index] ?? y(endValue);
        return (
          <g key={s.label}>
            {parts.map((p) => p.values.length === 1
              ? <circle key={p.start} cx={x(p.start)} cy={y(p.values[0])} r={2.2} fill="var(--ink)" />
              : <polyline key={p.start} points={p.values.map((v, i) => `${x(p.start + i)},${y(v)}`).join(' ')} fill="none" stroke="var(--ink)" strokeWidth={s.width ?? 2} strokeDasharray={s.dash} strokeLinejoin="round" />)}
            {Math.abs(labelY - y(endValue)) > 3 && <line x1={x(end) + 4} y1={y(endValue)} x2={x(end) + 8} y2={labelY} stroke="var(--ink-3)" strokeWidth={1} />}
            <circle cx={x(end)} cy={y(endValue)} r={3.2} fill="var(--surface)" stroke="var(--ink)" strokeWidth={2} />
            <text x={x(end) + 9} y={labelY + 4} fontSize={11.5} fontWeight={600} fill="var(--ink)">{s.label} {endValue}{unit}</text>
          </g>
        );
      })}
      {labels.map((l, i) => l && <text key={i} x={x(i)} y={height - 8} textAnchor="middle" fontSize={11} fill="var(--ink-3)">{l}{states?.[i]?.state === 'partly' ? '*' : ''}</text>)}
    </svg>
  );
}

/** Volume by day and hour. Volume is magnitude, so it is one ink ramp, light to dark. */
export function Heatmap({ rows, cols, data, width = 600, cell = 30 }: { rows: string[]; cols: string[]; data: number[][]; width?: number; cell?: number }) {
  const pl = 44, pt = 20;
  const top = Math.max(...data.flat());
  const cw = (width - pl) / cols.length;
  return (
    <svg viewBox={`0 0 ${width} ${pt + rows.length * cell + 4}`} width="100%" role="img" aria-label="Customers by day and hour">
      {cols.map((c, i) => i % 2 === 0 && <text key={c} x={pl + i * cw + cw / 2} y={12} textAnchor="middle" fontSize={11} fill="var(--ink-3)">{c}</text>)}
      {rows.map((r, ri) => (
        <g key={r}>
          <text x={pl - 8} y={pt + ri * cell + cell / 2 + 4} textAnchor="end" fontSize={11} fill="var(--ink-3)">{r}</text>
          {data[ri].map((v, ci) => (
            <rect key={ci} x={pl + ci * cw + 1} y={pt + ri * cell + 1} width={cw - 2} height={cell - 2} rx={3} fill="var(--ink)" opacity={0.05 + 0.85 * (v / top)}>
              <title>{`${r} ${cols[ci]}: ${v} customers`}</title>
            </rect>
          ))}
        </g>
      ))}
    </svg>
  );
}

const barPath = (x: number, y: number, w: number, base: number) => `M${x},${base} V${y + 4} q0,-4 4,-4 h${w - 8} q4,0 4,4 V${base} z`;

/** Counts in bands of time, with the target drawn between the bands it separates. */
export function Histogram({ buckets, targetIndex, targetLabel, max, width = 640, height = 230 }: {
  buckets: readonly (readonly [string, number])[]; targetIndex: number; targetLabel: string; max: number; width?: number; height?: number;
}) {
  // The target's name sits in the gutter above the plot (R10, Design ruling 14): no label on data, whatever the tallest bar is.
  const pl = 36, pb = 30, pt = 34;
  const bw = (width - pl) / buckets.length;
  const y = (v: number) => pt + (height - pt - pb) * (1 - v / max);
  const gridTicks = [0, max / 3, (2 * max) / 3, max].map(Math.round);
  return (
    <svg viewBox={`0 0 ${width} ${height}`} width="100%" role="img" aria-label="Replies by how long they took">
      {gridTicks.map((v) => <g key={v}><line x1={pl} x2={width} y1={y(v)} y2={y(v)} stroke="var(--line)" /><text x={pl - 8} y={y(v) + 4} textAnchor="end" fontSize={11} fill="var(--ink-3)">{v}</text></g>)}
      {buckets.map(([label, v], i) => {
        const late = i >= targetIndex;
        const x = pl + i * bw + 6;
        return (
          <g key={label}>
            <path d={barPath(x, y(v), bw - 12, y(0))} fill={late ? 'var(--m-late)' : 'var(--m-ok)'} />
            <text x={x + (bw - 12) / 2} y={y(v) - 6} textAnchor="middle" fontSize={12} fontWeight={600} fill={late ? 'var(--late)' : 'var(--ink)'}>{v}</text>
            <text x={x + (bw - 12) / 2} y={height - 10} textAnchor="middle" fontSize={11.5} fill="var(--ink-2)">{label}</text>
          </g>
        );
      })}
      <line x1={pl + targetIndex * bw} x2={pl + targetIndex * bw} y1={16} y2={y(0)} stroke="var(--ink)" strokeWidth={2} />
      <text x={pl + targetIndex * bw + 6} y={14} fontSize={11.5} fontWeight={600} fill="var(--ink)">{targetLabel}</text>
    </svg>
  );
}

export interface DayPoint { label: string; median: number; count: number }

/** Median first reply per day against the target. A day with no replies is a gap, not a zero. */
export function DayBars({ data, target, width = 700, height = 250 }: { data: DayPoint[]; target: number; width?: number; height?: number }) {
  // The target's name sits in a gutter to the right of the bars (R10), never over the last one.
  const pl = 36, pb = 28, pt = 16, pr = 92;
  const max = Math.max(target * 1.6, ...data.map((d) => d.median)) || 1;
  const step = Math.max(5, Math.ceil(max / 5 / 5) * 5);
  const top = step * 5;
  const y = (v: number) => pt + (height - pt - pb) * (1 - v / top);
  const bw = Math.min(54, (width - pl - pr) / data.length - 16);
  const gap = (width - pl - pr - data.length * bw) / data.length;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} width="100%" role="img" aria-label={`Median first reply per day against the ${target} minute target`}>
      {[0, 1, 2, 3, 4, 5].map((k) => <g key={k}><line x1={pl} x2={width - pr} y1={y(k * step)} y2={y(k * step)} stroke="var(--line)" /><text x={pl - 8} y={y(k * step) + 4} textAnchor="end" fontSize={11} fill="var(--ink-3)">{k * step}</text></g>)}
      {data.map((d, i) => {
        const x = pl + gap / 2 + i * (bw + gap);
        const over = d.median > target;
        return (
          <g key={d.label + i}>
            {d.count > 0 && <path d={barPath(x, y(d.median), bw, y(0))} fill={over ? 'var(--m-late)' : 'var(--m-ok)'} />}
            {d.count > 0 && <text x={x + bw / 2} y={y(d.median) - 7} textAnchor="middle" fontSize={12} fontWeight={600} fill={over ? 'var(--late)' : 'var(--ink)'}>{d.median}</text>}
            <text x={x + bw / 2} y={height - 8} textAnchor="middle" fontSize={12} fill="var(--ink-2)">{d.label}</text>
          </g>
        );
      })}
      <line x1={pl} x2={width - pr + 4} y1={y(target)} y2={y(target)} stroke="var(--ink)" strokeWidth={2} />
      <text x={width - pr + 10} y={y(target) + 4} fontSize={11.5} fontWeight={600} fill="var(--ink)">Target {target} min</text>
    </svg>
  );
}

export const toneInk = (tone: Tone | 'neutral') => (tone === 'neutral' ? 'var(--ink-3)' : `var(--${tone})`);
