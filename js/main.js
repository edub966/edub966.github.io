const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Hero oscilloscope trace ----------
   One cobalt line runs through the name: a clean digital square wave on the
   left that relaxes into an analog signal on the right. */
const canvas = document.querySelector('[data-trace]');

if (canvas) {
  const ctx = canvas.getContext('2d');
  let w = 0;
  let h = 0;
  let running = false;
  let frame = 0;

  const smooth = (a, b, x) => {
    const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
    return t * t * (3 - 2 * t);
  };

  function size() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const box = canvas.getBoundingClientRect();
    w = box.width;
    h = box.height;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function draw(t) {
    ctx.clearRect(0, 0, w, h);
    const mid = h * 0.52;
    const amp = h * 0.2;
    const cycles = w < 700 ? 3.5 : 6;

    ctx.beginPath();
    for (let x = 0; x <= w; x += 1) {
      const u = x / w;
      const phase = u * cycles * Math.PI * 2 - t;
      const m = smooth(0.3, 0.75, u);
      // tanh(k·sin) is a square wave for large k and relaxes to a sine as k → 1
      const k = 40 - 39 * m;
      const shaped = Math.tanh(k * Math.sin(phase)) / Math.tanh(k);
      const wobble = 0.16 * m * Math.sin(phase * 3.1 + t * 0.6);
      const y = mid - amp * (shaped * (1 - 0.16 * m) + wobble);
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = '#2433ff';
    ctx.lineWidth = w < 700 ? 2 : 3;
    ctx.lineJoin = 'round';
    ctx.stroke();
  }

  function loop(now) {
    draw(now / 1400);
    if (running) frame = requestAnimationFrame(loop);
  }

  size();
  draw(0.6);
  window.addEventListener('resize', () => { size(); draw(0.6); });

  if (!reduced && 'IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      running = entry.isIntersecting;
      cancelAnimationFrame(frame);
      if (running) frame = requestAnimationFrame(loop);
    }).observe(canvas);
  }
}

/* ---------- Scroll reveals ---------- */
const revealables = document.querySelectorAll('.proj, .rows li, .exp__item, .about > *, .meter, .scope');
revealables.forEach((el) => {
  if (!el.matches('.meter, .scope')) el.setAttribute('data-reveal', '');
});

if (reduced || !('IntersectionObserver' in window)) {
  revealables.forEach((el) => el.classList.add('is-on'));
} else {
  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-on');
      obs.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0.1 });
  revealables.forEach((el) => io.observe(el));
}

/* ---------- Archive filters ---------- */
const filters = [...document.querySelectorAll('[data-filter]')];
const rows = [...document.querySelectorAll('.rows [data-category]')];

filters.forEach((button) => {
  button.addEventListener('click', () => {
    const pick = button.dataset.filter;
    filters.forEach((b) => {
      const on = b === button;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-pressed', String(on));
    });
    rows.forEach((row) => {
      row.hidden = pick !== 'all' && !row.dataset.category.split(' ').includes(pick);
      if (!row.hidden) row.classList.add('is-on');
    });
  });
});

/* ---------- Current section in the top bar ---------- */
const navLinks = [...document.querySelectorAll('.bar__links a')];
if ('IntersectionObserver' in window) {
  const navIO = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        if (link.getAttribute('href') === `#${entry.target.id}`) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-35% 0px -60% 0px' });
  document.querySelectorAll('#projects, #archive, #experience, #contact').forEach((s) => navIO.observe(s));
}

const year = document.querySelector('[data-year]');
if (year) year.textContent = new Date().getFullYear();
