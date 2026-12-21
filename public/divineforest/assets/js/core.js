// Shared behaviour for all three directions: menu dialog, reveals, scroll progress, villa switch.
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
document.documentElement.classList.add('js');

// Menu: native <dialog>, so focus trap, Esc and inert background come for free.
const menu = document.getElementById('menu');
document.querySelectorAll('[data-menu]').forEach((b) => b.addEventListener('click', () => { menu.showModal(); b.setAttribute('aria-expanded', 'true'); }));
menu?.addEventListener('click', (e) => { if (e.target.closest('[data-close], a') || e.target === menu) menu.close(); });
menu?.addEventListener('close', () => document.querySelectorAll('[data-menu]').forEach((b) => b.setAttribute('aria-expanded', 'false')));

// Reveal on entry. Content is visible without JS (the hidden state only exists under .js).
const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' });
document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el));

// Header state without a scroll listener: a sentinel at the top of the page.
const head = document.querySelector('.site-head');
if (head) {
  const s = document.createElement('div'); s.style.cssText = 'position:absolute;top:0;height:80px;width:1px;pointer-events:none';
  document.body.prepend(s);
  new IntersectionObserver(([e]) => head.classList.toggle('is-scrolled', !e.isIntersecting)).observe(s);
}

// Scroll progress (--p 0..1) for [data-scrub] sections, only while they are on screen.
const scrubs = new Set();
const sio = new IntersectionObserver((es) => es.forEach((e) => (e.isIntersecting ? scrubs.add(e.target) : scrubs.delete(e.target))));
document.querySelectorAll('[data-scrub]').forEach((el) => sio.observe(el));
let ticking = false;
function measure() {
  ticking = false;
  const vh = innerHeight;
  for (const el of scrubs) {
    const r = el.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - vh)));
    el.style.setProperty('--p', p.toFixed(4));
    el.dispatchEvent(new CustomEvent('scrub', { detail: p }));
  }
}
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(measure); } }, { passive: true });
addEventListener('resize', measure);
requestAnimationFrame(measure);

// Villa pages: ?v=oxya shows the same layout under another tree (all four villas are identical).
const vj = document.getElementById('villas-json');
if (vj) {
  const villas = JSON.parse(vj.textContent);
  const id = new URLSearchParams(location.search).get('v');
  const v = villas.find((x) => x.id === id);
  if (v) {
    for (const [k, val] of Object.entries(v)) document.querySelectorAll(`[data-v="${k}"]`).forEach((el) => (el.textContent = val));
    document.querySelectorAll('[data-vlink]').forEach((a) => a.toggleAttribute('aria-current', a.dataset.vlink === id));
    document.querySelectorAll('a[data-book]').forEach((a) => (a.href = a.href.split('?')[0] + '?villa=' + id));
    document.title = document.title.replace(/^[^·|]+/, v.name + ' ');
  }
}

// Close popovers when a link inside them is followed (helps bfcache restores).
addEventListener('pageshow', () => document.querySelectorAll('[popover]').forEach((p) => p.matches(':popover-open') && p.hidePopover()));

export { reduce };
