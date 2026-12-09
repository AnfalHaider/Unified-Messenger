// ---- mount: each pair at both widths, today on the left and the proposal on the right -------------------
// A pair may carry `extra`: [{ tag, html(w) }, ...], more proposed states of the same screen, two to a row.
const slug = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const shotsMode = new URLSearchParams(location.search).has('shots');
if (shotsMode) document.documentElement.classList.add('shots');

const frame = (html, w, id) => {
  const [W, H] = SIZES[w];
  return `<div class="frame" data-shot="${id}" data-w="${W}" style="aspect-ratio:${W}/${H}${shotsMode ? `;width:${W}px` : ''}"><div class="board" style="width:${W}px;height:${H}px">${html}</div></div>`;
};
const side = (p, w) => {
  const W = SIZES[w][0];
  const rows = [`<div class="side">
    <div><span class="tag now">Today, ${W} × ${SIZES[w][1]}</span>${frame(p.today(w), w, `${p.id}-today-${W}`)}</div>
    <div><span class="tag next">Proposed, ${W} × ${SIZES[w][1]}</span>${frame(p.proposed(w), w, `${p.id}-proposed-${W}`)}</div>
  </div>`];
  const extra = p.extra || [];
  for (let i = 0; i < extra.length; i += 2) {
    rows.push(`<div class="side">${extra.slice(i, i + 2).map((x, j) => `<div><span class="tag next">${x.tag}, ${W} × ${SIZES[w][1]}</span>${frame(x.html(w), w, `${p.id}-${x.id}-${W}`)}</div>`).join('')}</div>`);
  }
  return rows.join('');
};

document.getElementById('shots').innerHTML = pairs.map((p, i) => `<section class="pair" id="${slug(p.title)}">
    <header><div><span class="phase">${i + 1} of ${pairs.length}</span><h2>${p.title}</h2></div><p>${p.note}</p></header>
    ${side(p, 'desk')}
    <div class="size">The smallest the window goes</div>
    ${side(p, 'narrow')}
  </section>`).join('');
document.getElementById('contents').innerHTML = pairs.map((p) => `<a href="#${slug(p.title)}">${p.title}</a>`).join('');
document.getElementById('pageTheme').innerHTML = theme3().replace(/^<div class="theme3"[^>]*>|<\/div>$/g, '');
document.addEventListener('click', (e) => { const b = e.target.closest('.theme3 button'); if (b) applyTheme(b.dataset.t); });
applyTheme(shotsMode ? (new URLSearchParams(location.search).get('theme') || 'light') : theme);
const fit = () => document.querySelectorAll('.frame').forEach((f) => f.style.setProperty('--s', String(f.clientWidth / Number(f.dataset.w))));
new ResizeObserver(fit).observe(document.body);
fit();
