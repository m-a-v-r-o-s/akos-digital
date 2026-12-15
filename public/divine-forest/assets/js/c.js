// Mountain of the Gods: the page climbs the mountain (altimeter), contours draw in, the map answers.
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Altimeter: 300 m at the top of the page, 2,918 m at the bottom.
const val = document.querySelector('.alti__val'), bar = document.querySelector('.alti__bar i');
if (val) {
  let tick = false;
  const upd = () => {
    tick = false;
    const p = Math.min(1, Math.max(0, scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)));
    val.textContent = String(Math.round(300 + p * 2618)).padStart(4, '0');
    bar.style.transform = `scaleY(${p.toFixed(4)})`;
  };
  addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(upd); } }, { passive: true });
  upd();
  const alti = document.querySelector('.alti'), first = document.querySelector('main > section');
  if (first) new IntersectionObserver(([e]) => alti.classList.toggle('is-hidden', e.isIntersecting), { threshold: 0.35 }).observe(first);
}

// Contours draw themselves in, lowest first, like the mountain rising.
document.querySelectorAll('.hero-c .topo path').forEach((p, i) => p.style.setProperty('--k', i));
if (!reduce) document.querySelector('.hero-c')?.classList.add('is-drawing');

// Map: list buttons and pins stay in sync.
const list = document.querySelectorAll('[data-pt]');
const pick = (id) => {
  list.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.pt === id)));
  document.querySelectorAll('[data-pin]').forEach((g) => g.classList.toggle('is-on', g.dataset.pin === id));
  document.querySelectorAll('[data-card]').forEach((c) => (c.hidden = c.dataset.card !== id));
};
list.forEach((b) => b.addEventListener('click', () => pick(b.dataset.pt)));
document.querySelectorAll('[data-pin]').forEach((g) => g.addEventListener('click', () => pick(g.dataset.pin)));
