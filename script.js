/* =========================================================
   1. CONFIG: the only two places you edit
   ========================================================= */
// Links. Empty string = shown as a dashed "link to be added" placeholder.
const LINKS = {
  linkedin: 'https://www.linkedin.com/in/kamji-edmond-dev/',
  github: 'https://github.com/kamcel',                       // e.g. 'https://github.com/your-username'
  email: 'edmondmarcellinuskamji@gmail.com',                        // e.g. 'you@example.com' (mailto: is added for you)
  'melisco-demo': 'https://melisco-store.pages.dev',
  'melisco-code': 'https://melisco-store.pages.dev',
  'bloom-code': '',
  'foodie-code': ''
};
// Generated art. Set a name to true once assets/art/<name>.webp exists.
// While true, nothing is requested and the CSS/SVG fallback stays on screen.
const ASSETS = {
  'hero-island': true, 'hero-ship': true,
  'island-melisco': true, 'island-bloom': true, 'island-foodie': true, 'island-studylink': true,
  'map-journal': true, 'equipment-chest': true, 'final-island': true, 'clouds': true
};

/* =========================================================
   2. Links and art slots (content layer)
   ========================================================= */
document.querySelectorAll('[data-link]').forEach((a) => {
  const key = a.dataset.link, v = LINKS[key];
  if (!v) {
    const s = document.createElement('span');
    s.className = a.className + ' is-pending';
    s.textContent = a.textContent + ' (link to be added)';
    a.replaceWith(s);
    return;
  }
  a.href = key === 'email' ? 'mailto:' + v : v;
  if (key !== 'email') { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
});
document.getElementById('year').textContent = new Date().getFullYear();

document.querySelectorAll('.art[data-asset]').forEach((slot) => {
  const name = slot.dataset.asset;
  if (!ASSETS[name]) return;
  const img = new Image();
  img.alt = ''; img.decoding = 'async';
  img.loading = slot.dataset.eager ? 'eager' : 'lazy';
  img.width = +slot.dataset.w; img.height = +slot.dataset.h;
  img.onload = () => slot.classList.add('has-art');   // hide fallback only after success
  img.onerror = () => img.remove();                   // fallback stays if the file is missing
  img.src = `assets/art/${name}.webp`;
  slot.appendChild(img);
});

/* =========================================================
   3. World layer: scroll -> progress p (0..1) -> scene + route
   ========================================================= */
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (id) => document.getElementById(id);
const scene = $('scene'), stars = $('stars'), sunset = $('sunset');
const trail = $('trail'), marker = $('marker'), dockFill = $('dockFill'), dockName = $('dockName'), pct = $('pct');
const waves = [...document.querySelectorAll('.wave')];
const stops = [...document.querySelectorAll('.stop-dot')].map((dot) => ({ dot, el: $(dot.dataset.stop), f: 0 }));
const chartLinks = [...document.querySelectorAll('.chart-list a')];

// Sky timeline: night ocean -> deeper night -> golden sunset at the destination
const SKY = [[0, '#02060f', '#0a2a5e'], [.55, '#050c24', '#123a74'], [1, '#1a1740', '#ff8a4c']];
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a, b, t) => { const A = rgb(a), B = rgb(b); return 'rgb(' + A.map((v, i) => Math.round(v + (B[i] - v) * t)).join() + ')'; };
function skyAt(p) {
  const i = p < SKY[1][0] ? 0 : 1;
  const [p0, t0, h0] = SKY[i], [p1, t1, h1] = SKY[i + 1];
  const t = (p - p0) / (p1 - p0);
  return [mix(t0, t1, t), mix(h0, h1, t)];
}

for (let i = 0; i < 70; i++) {
  const s = document.createElement('i'), size = Math.random() < .2 ? 3 : 2;
  s.style.cssText = `left:${Math.random() * 100}%;top:${Math.random() * 100}%;width:${size}px;height:${size}px;animation-delay:${(Math.random() * 4).toFixed(1)}s`;
  stars.appendChild(s);
}

// Where each destination sits along the journey (0..1 of total scroll)
function layout() {
  const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
  stops.forEach((s) => {
    s.f = Math.min(1, Math.max(0, (s.el.getBoundingClientRect().top + scrollY) / max));
    s.dot.style.top = (s.f * 100) + '%';
  });
}

let lastName = '';
function frame() {
  const vh = innerHeight;
  const max = Math.max(1, document.documentElement.scrollHeight - vh);
  const p = Math.min(1, Math.max(0, scrollY / max));

  const [top, horizon] = skyAt(p);
  scene.style.background = `linear-gradient(${top},${horizon})`;
  stars.style.opacity = 1 - p * .9;
  sunset.style.opacity = Math.pow(p, 1.5);

  trail.style.height = marker.style.top = (p * 100) + '%';
  dockFill.style.width = (p * 100) + '%';
  pct.textContent = Math.round(p * 100) + '% travelled';

  let current = stops[0];
  stops.forEach((s) => { const hit = s.f <= p + .01; s.dot.classList.toggle('reached', hit); if (hit) current = s; });
  stops.forEach((s) => {
    const on = s === current;
    s.dot.classList.toggle('current', on);
    on ? s.dot.setAttribute('aria-current', 'location') : s.dot.removeAttribute('aria-current');
  });
  chartLinks.forEach((a) => a.dataset.stop === current.dot.dataset.stop ? a.setAttribute('aria-current', 'location') : a.removeAttribute('aria-current'));
  const name = current.el.dataset.name;
  if (name !== lastName) { dockName.textContent = name; lastName = name; }

  if (reduce) return;
  waves.forEach((w) => w.style.transform = `translate3d(0,${-p * +w.dataset.d}px,0)`);
  stars.style.transform = `translate3d(0,${-p * vh * .1}px,0)`;
}

let ticking = false;
addEventListener('scroll', () => {
  if (!ticking) { ticking = true; requestAnimationFrame(() => { frame(); ticking = false; }); }
}, { passive: true });
addEventListener('resize', () => { layout(); frame(); });
addEventListener('load', () => { layout(); frame(); });
layout(); frame();

/* =========================================================
   4. Interaction layer: reveals, sea chart, shortcut
   ========================================================= */
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: .12 });
document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

const chart = $('chart');
const openChart = () => { if (chart.showModal && !chart.open) chart.showModal(); };
document.querySelectorAll('.js-chart').forEach((b) => b.addEventListener('click', openChart));
$('chartClose').addEventListener('click', () => chart.close());
chart.addEventListener('click', (e) => { if (e.target === chart || e.target.closest('a')) chart.close(); });
addEventListener('keydown', (e) => { if (e.key === 'm' && !e.ctrlKey && !e.metaKey && !e.altKey) chart.open ? chart.close() : openChart(); });
