// ---- mount: each pair at both widths, today on the left and the proposal on the right ------------------
const slug = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const shotsMode = new URLSearchParams(location.search).has('shots');
if (shotsMode) document.documentElement.classList.add('shots');

const frame = (html, w, id) => {
  const [W, H] = SIZES[w];
  return `<div class="frame" data-shot="${id}" data-w="${W}" style="aspect-ratio:${W}/${H}${shotsMode ? `;width:${W}px` : ''}"><div class="board" style="width:${W}px;height:${H}px">${html}</div></div>`;
};
const side = (p, w) => `<div class="side">
    <div><span class="tag now">Today, ${SIZES[w][0]} × ${SIZES[w][1]}</span>${frame(p.today(w), w, `${p.id}-today-${SIZES[w][0]}`)}</div>
    <div><span class="tag next">Proposed, ${SIZES[w][0]} × ${SIZES[w][1]}</span>${frame(p.proposed(w), w, `${p.id}-proposed-${SIZES[w][0]}`)}</div>
  </div>`;

document.getElementById('shots').innerHTML = pairs.map((p, i) => `<section class="pair" id="${slug(p.title)}">
    <header><div><span class="phase">${i + 1} of ${pairs.length}</span><h2>${p.title}</h2></div><p>${p.note}</p></header>
    ${side(p, 'desk')}
    <div class="size">The smallest the window goes</div>
    ${side(p, 'narrow')}
  </section>`).join('');
document.getElementById('contents').innerHTML = pairs.map((p) => `<a href="#${slug(p.title)}">${p.title}</a>`).join('');
document.getElementById('pageTheme').innerHTML = theme3().replace(/^<div class="theme3"[^>]*>|<\/div>$/g, '');
document.addEventListener('click', (e) => { const b = e.target.closest('.theme3 button'); if (b) applyTheme(b.dataset.t); });
applyTheme(shotsMode ? 'light' : theme);
const fit = () => document.querySelectorAll('.frame').forEach((f) => f.style.setProperty('--s', String(f.clientWidth / Number(f.dataset.w))));
new ResizeObserver(fit).observe(document.body);
fit();
