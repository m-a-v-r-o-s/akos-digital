// Night Forest: lantern glow follows the pointer, the descent cross-fades with the scroll.
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

const hero = document.querySelector('.hero');
if (hero && !reduce && matchMedia('(hover: hover) and (pointer: fine)').matches) {
  const glow = hero.querySelector('.hero__glow');
  hero.addEventListener('pointermove', (e) => {
    const r = hero.getBoundingClientRect();
    glow.style.setProperty('--mx', `${e.clientX - r.left}px`);
    glow.style.setProperty('--my', `${e.clientY - r.top}px`);
  }, { passive: true });
}

const d = document.querySelector('.descent');
if (d && !reduce) {
  const frames = [...d.querySelectorAll('.descent__f')], ticks = [...d.querySelectorAll('.descent__rail li')];
  const n = frames.length;
  const clamp = (v) => Math.max(0, Math.min(1, v));
  d.addEventListener('scrub', (e) => {
    const pos = e.detail * (n - 1);
    frames.forEach((f, i) => {
      const o = i === 0 ? clamp(1 - (pos - i) * 1.4) : clamp(1 - Math.abs(pos - i) * 1.4);
      f.style.setProperty('--o', o.toFixed(3));
      f.style.setProperty('--co', (o ** 4).toFixed(3));
      f.style.setProperty('--s', (1.14 - clamp((pos - i + 1) / 2) * 0.12).toFixed(4));
    });
    ticks.forEach((t, i) => t.classList.toggle('is-on', i === Math.round(pos)));
  });
}
