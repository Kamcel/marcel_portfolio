
/* =========================================================
   1. CONFIG
   ========================================================= */

const LINKS = {
  linkedin: 'https://www.linkedin.com/in/kamji-edmond-dev/',
  github: '',
  email: '',
  'melisco-demo': 'https://melisco-store.pages.dev',
  'melisco-code': '',
  'bloom-code': '',
  'foodie-code': ''
};

// Enable the two hero images.
// Other illustrations remain disabled until their files are ready.
const ASSETS = {
  'hero-island': true,
  'hero-ship': true,
  'island-melisco': false,
  'island-bloom': false,
  'island-foodie': false,
  'island-studylink': false,
  'map-journal': false,
  'equipment-chest': false,
  'final-island': false,
  'clouds': false
};


/* =========================================================
   2. LINKS
   ========================================================= */

document.querySelectorAll('[data-link]').forEach((a) => {
  const key = a.dataset.link;
  const value = LINKS[key];

  if (!value) {
    const span = document.createElement('span');
    span.className = a.className + ' is-pending';
    span.textContent = a.textContent + ' (link to be added)';
    a.replaceWith(span);
    return;
  }

  a.href = key === 'email' ? 'mailto:' + value : value;

  if (key !== 'email') {
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
  }
});

document.getElementById('year').textContent = new Date().getFullYear();


/* =========================================================
   3. ART LOADER
   ========================================================= */

// Actual filenames in your assets/arts folder.
const ART_FILES = {
  'hero-island': 'hero-island.jpg',
  'hero-ship': 'hero-ship.png'
};

document.querySelectorAll('.art[data-asset]').forEach((slot) => {
  const name = slot.dataset.asset;

  if (!ASSETS[name]) return;

  const img = new Image();

  img.alt = '';
  img.decoding = 'async';
  img.loading = slot.dataset.eager ? 'eager' : 'lazy';
  img.width = Number(slot.dataset.w);
  img.height = Number(slot.dataset.h);

  img.onload = () => {
    slot.classList.add('has-art');
  };

  img.onerror = () => {
    console.error(`Could not load artwork: ${name}`);
    img.remove();
  };

  const filename = ART_FILES[name] || `${name}.webp`;

  img.src = `assets/arts/${filename}`;

  slot.appendChild(img);
});


/* =========================================================
   4. WORLD LAYER
   ========================================================= */

const reduce = matchMedia(
  '(prefers-reduced-motion: reduce)'
).matches;

const $ = (id) => document.getElementById(id);

const scene = $('scene');
const stars = $('stars');
const sunset = $('sunset');

const trail = $('trail');
const marker = $('marker');
const dockFill = $('dockFill');
const dockName = $('dockName');
const pct = $('pct');

const waves = [...document.querySelectorAll('.wave')];

const stops = [
  ...document.querySelectorAll('.stop-dot')
].map((dot) => ({
  dot,
  el: $(dot.dataset.stop),
  f: 0
}));

const chartLinks = [
  ...document.querySelectorAll('.chart-list a')
];


/* =========================================================
   5. SKY TIMELINE
   ========================================================= */

const SKY = [
  [0, '#02060f', '#0a2a5e'],
  [0.55, '#050c24', '#123a74'],
  [1, '#1a1740', '#ff8a4c']
];

const rgb = (hex) =>
  [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

const mix = (a, b, t) => {
  const A = rgb(a);
  const B = rgb(b);

  return 'rgb(' +
    A.map((v, i) =>
      Math.round(v + (B[i] - v) * t)
    ).join() +
    ')';
};

function skyAt(p) {
  const i = p < SKY[1][0] ? 0 : 1;

  const [p0, t0, h0] = SKY[i];
  const [p1, t1, h1] = SKY[i + 1];

  const t = (p - p0) / (p1 - p0);

  return [
    mix(t0, t1, t),
    mix(h0, h1, t)
  ];
}


/* =========================================================
   6. STARS
   ========================================================= */

for (let i = 0; i < 70; i++) {
  const star = document.createElement('i');
  const size = Math.random() < 0.2 ? 3 : 2;

  star.style.cssText = `
    left:${Math.random() * 100}%;
    top:${Math.random() * 100}%;
    width:${size}px;
    height:${size}px;
    animation-delay:${(Math.random() * 4).toFixed(1)}s
  `;

  stars.appendChild(star);
}


/* =========================================================
   7. JOURNEY PROGRESS
   ========================================================= */

function layout() {
  const max = Math.max(
    1,
    document.documentElement.scrollHeight - innerHeight
  );

  stops.forEach((stop) => {
    stop.f = Math.min(
      1,
      Math.max(
        0,
        (stop.el.getBoundingClientRect().top + scrollY) / max
      )
    );

    stop.dot.style.top = (stop.f * 100) + '%';
  });
}

let lastName = '';

function frame() {
  const vh = innerHeight;

  const max = Math.max(
    1,
    document.documentElement.scrollHeight - vh
  );

  const p = Math.min(
    1,
    Math.max(0, scrollY / max)
  );

  const [top, horizon] = skyAt(p);

  scene.style.background = `linear-gradient(${top},${horizon})`;

  stars.style.opacity = 1 - p * 0.9;
  sunset.style.opacity = Math.pow(p, 1.5);

  trail.style.height = marker.style.top = (p * 100) + '%';

  dockFill.style.width = (p * 100) + '%';

  pct.textContent = Math.round(p * 100) + '% travelled';

  let current = stops[0];

  stops.forEach((stop) => {
    const hit = stop.f <= p + 0.01;

    stop.dot.classList.toggle('reached', hit);

    if (hit) current = stop;
  });

  stops.forEach((stop) => {
    const active = stop === current;

    stop.dot.classList.toggle('current', active);

    if (active) {
      stop.dot.setAttribute('aria-current', 'location');
    } else {
      stop.dot.removeAttribute('aria-current');
    }
  });

  chartLinks.forEach((link) => {
    if (link.dataset.stop === current.dot.dataset.stop) {
      link.setAttribute('aria-current', 'location');
    } else {
      link.removeAttribute('aria-current');
    }
  });

  const name = current.el.dataset.name;

  if (name !== lastName) {
    dockName.textContent = name;
    lastName = name;
  }

  if (reduce) return;

  waves.forEach((wave) => {
    wave.style.transform =
      `translate3d(0,${-p * Number(wave.dataset.d)}px,0)`;
  });

  stars.style.transform =
    `translate3d(0,${-p * vh * 0.1}px,0)`;
}


/* =========================================================
   8. SCROLL AND RESIZE
   ========================================================= */

let ticking = false;

addEventListener('scroll', () => {
  if (!ticking) {
    ticking = true;

    requestAnimationFrame(() => {
      frame();
      ticking = false;
    });
  }
}, { passive: true });

addEventListener('resize', () => {
  layout();
  frame();
});

addEventListener('load', () => {
  layout();
  frame();
});

layout();
frame();


/* =========================================================
   9. REVEAL ANIMATIONS
   ========================================================= */

const io = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      io.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12
});

document.querySelectorAll('.reveal').forEach((element) => {
  io.observe(element);
});


/* =========================================================
   10. SEA CHART
   ========================================================= */

const chart = $('chart');

const openChart = () => {
  if (chart.showModal && !chart.open) {
    chart.showModal();
  }
};

document.querySelectorAll('.js-chart').forEach((button) => {
  button.addEventListener('click', openChart);
});

$('chartClose').addEventListener('click', () => {
  chart.close();
});

chart.addEventListener('click', (event) => {
  if (
    event.target === chart ||
    event.target.closest('a')
  ) {
    chart.close();
  }
});

addEventListener('keydown', (event) => {
  if (
    event.key === 'm' &&
    !event.ctrlKey &&
    !event.metaKey &&
    !event.altKey
  ) {
    chart.open ? chart.close() : openChart();
  }
});
