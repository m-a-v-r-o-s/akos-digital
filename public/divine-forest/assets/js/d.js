// Direction D: the scrubbed intro (logo to pin, dive, cloud deck, the film down the lantern path), then the same
// terrain twice more: the places map and the race courses. three.js only loads after the page (terrain.js).
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const still = new URLSearchParams(location.search).has('still'); // lib/still.mjs renders the LCP image from this
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v) => Math.max(0, Math.min(1, v)), seg = (p, a, b) => clamp((p - a) / (b - a));
const ease = (t) => t * t * (3 - 2 * t);
const data = JSON.parse($('#d-data')?.textContent || 'null');
const gl = () => import('./terrain.js');
const afterLoad = (f) => (document.readyState === 'complete' ? f() : addEventListener('load', f, { once: true }));
const idle = (f) => (self.requestIdleCallback ? requestIdleCallback(f, { timeout: 1200 }) : setTimeout(f, 200));
const later = (f) => requestAnimationFrame(() => setTimeout(f)); // after the next paint: keeps taps (INP) light

// ---------- Stages d and e: the film ----------
// Today: stills cross-fading as you scroll. After the shoot: set data-video on .film to the blue-hour drone take
// (an all-intra MP4 so seeking is instant) and the same seek(t) scrubs the video; the figures stay as caption timing.
// A frame sequence needs no code at all: it is just more figures.
function film(el) {
  if (!el) return () => {};
  let v;
  if (el.dataset.video) {
    v = Object.assign(document.createElement('video'), { src: el.dataset.video, muted: true, playsInline: true, preload: 'auto' });
    v.setAttribute('aria-hidden', 'true');
    el.prepend(v); el.classList.add('has-video');
  }
  const fr = $$('.film__f', el), n = fr.length, lan = $('.film__lanterns', el);
  return (t) => {
    if (v?.duration) v.currentTime = t * v.duration;
    const pos = t * (n - 1);
    fr.forEach((f, i) => { // stacked: each frame fades in over the one below, which stays opaque (no dark mid-fade)
      const o = clamp(1 - (i - pos) * 2.2), next = clamp(1 - (i + 1 - pos) * 2.2);
      f.style.setProperty('--o', o.toFixed(3));
      f.style.setProperty('--co', (o ** 4 * (1 - next)).toFixed(3));
      f.style.setProperty('--s', (1.18 - clamp((pos - i + 1) / 2) * 0.16).toFixed(4));
    });
    lan?.style.setProperty('--on', seg(pos, 0, 0.35).toFixed(3));
  };
}

// ---------- The intro ----------
const intro = $('.intro');
if (intro) {
  const mark = $('.lockup-d .lockup__mark'), seek = film($('.film', intro));
  let view, last = 0, markW = 0;
  const measure = () => (markW = mark.offsetWidth || 1);
  measure(); addEventListener('resize', measure);
  // p: 0..1 over the pinned section. Logo 0-.1, dive .08-.46 (in the cloud deck about .29-.38), white-out .3-.52, film .44-1.
  function update(p) {
    last = p;
    const k1 = ease(seg(p, 0, 0.1)), k2 = seg(p, 0.08, 0.46), gone = seg(p, 0.24, 0.32);
    intro.style.setProperty('--k1', k1.toFixed(4));
    intro.style.setProperty('--k2', k2.toFixed(4));
    intro.style.setProperty('--s', (1 - k1 * (1 - 46 / markW)).toFixed(4)); // the monogram shrinks to a 46 px pin
    intro.style.setProperty('--gone', gone.toFixed(3));
    intro.style.setProperty('--veil', (seg(p, 0.3, 0.38) * (1 - seg(p, 0.44, 0.52))).toFixed(3));
    intro.classList.toggle('is-film', p > 0.38);
    document.body.classList.toggle('is-paper', p > 0.36);
    seek(seg(p, 0.44, 1));
    if (view) { view.active(p < 0.39); view.hero(k1, k2); }
  }
  intro.addEventListener('scrub', (e) => update(e.detail));
  update(0);

  if (still) document.documentElement.classList.add('is-still');
  if (still || !reduce) {
    const start = async () => {
      const m = await gl();
      view = await m.createView($('.intro__gl', intro), { clouds: true, still });
      if (!view) return; // no WebGL: the still stays, and the CSS zoom stands in for the dive
      let first = true;
      view.onFrame(() => { if (first) { first = false; intro.classList.add('gl-on'); if (still) requestAnimationFrame(() => (document.documentElement.dataset.ready = '1')); } });
      update(last);
    };
    still ? start() : afterLoad(() => idle(start));
  }
}

// ---------- Pins over a terrain view ----------
function pinLayer(view, host) {
  const layer = $('.tmap__pins', host), all = new Map();
  view.onFrame(() => all.forEach((it, el) => {
    const p = view.project(it.lat, it.lon);
    el.style.transform = `translate3d(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px, 0)`;
    el.classList.toggle('is-out', !p.vis);
    el.classList.toggle('is-left', p.x > host.clientWidth - 150); // keep labels inside the map
  }));
  return {
    add(it) {
      const el = document.createElement('span');
      el.className = 'tpin ' + (it.cls || '');
      if (it.id) el.dataset.pin = it.id;
      el.append(document.createElement('i'), Object.assign(document.createElement('b'), { textContent: it.label }));
      layer.append(el); all.set(el, it); view.request();
      return { el, set: (o) => { Object.assign(it, o); el.lastChild.textContent = it.label; view.request(); } };
    },
  };
}
// A lazy view: created when its section comes near, paused while off screen.
function lazyView(host, ready) {
  const io = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    io.disconnect();
    gl().then((m) => m.createView($('.tmap__gl', host), { fit: 'contain', ref: 1.25 })).then((v) => {
      if (!v) return;
      v.onFrame(() => host.classList.add('gl-on'));
      new IntersectionObserver(([x]) => v.active(x.isIntersecting)).observe(host);
      ready(v);
    });
  }, { rootMargin: '600px 0px' });
  io.observe(host);
}
// Run f once, when host is properly on screen (so the line draws while someone is looking).
const whenSeen = (host, f) => { const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); f(); } }, { threshold: 0.45 }); io.observe(host); };
const fmt = (n) => Math.round(n).toLocaleString(data.lang);

// ---------- The places map ----------
const pmap = $('.tmap--places');
if (pmap && data) {
  const btns = $$('[data-pt]'), V = data.villa;
  let view, pins, cur = 'mytikas', head = null;
  const read = $('.tmap__read', pmap);
  const spot = (p) => { // places off the terrain sit on its edge, pointing their way
    const b = data.bbox, m = 0.075;
    if (!p.edge) return p;
    const f = (v, lo, hi) => Math.max(lo + (hi - lo) * m, Math.min(hi - (hi - lo) * m, v));
    return { ...p, lat: f(p.lat, b.s, b.n), lon: f(p.lon, b.w, b.e) };
  };
  function select(id, { fly = true } = {}) {
    cur = id;
    btns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.pt === id)));
    $$('[data-card]', pmap).forEach((c) => (c.hidden = c.dataset.card !== id));
    $$('.tpin[data-pin]', pmap).forEach((el) => el.classList.toggle('is-on', el.dataset.pin === id));
    if (!view) return;
    const p = spot(data.places.find((x) => x.id === id));
    head = null; read.hidden = true;
    later(() => { // the tap paints the list and card first; the camera and the line start a frame later
      view.frame([[V.lat, V.lon], [p.lat, p.lon]], { tilt: 0.5, az: 0, pad: 1.45, min: 1.3, go: fly });
      if (id !== 'mytikas') return view.paths([]);
      const M = data.places.find((x) => x.id === 'mytikas');
      view.paths([[V.lon, V.lat, M.lon, M.lat]]);
      setTimeout(() => view.reveal(2000, (t) => {
        head = { lat: V.lat + (M.lat - V.lat) * t, lon: V.lon + (M.lon - V.lon) * t };
        read.hidden = false;
        read.textContent = t < 1 ? `${fmt(view.d.elev(head.lat, head.lon))} ${data.unit}` : `${M.name} · ${fmt(data.mytikas)} ${data.unit}`;
      }), reduce ? 0 : 450);
    });
  }
  btns.forEach((b) => b.addEventListener('click', () => select(b.dataset.pt)));
  pmap.addEventListener('click', (e) => { const el = e.target.closest('.tpin[data-pin]'); if (el) select(el.dataset.pin); });
  lazyView(pmap, (v) => {
    view = v; pins = pinLayer(v, pmap);
    pins.add({ lat: V.lat, lon: V.lon, label: data.villaName, cls: 'is-home' });
    data.places.forEach((p) => pins.add({ ...spot(p), id: p.id, label: (p.edge ? '↗ ' : '') + p.name, cls: p.edge ? 'is-edge' : '' }));
    v.onFrame(() => { if (head) { const q = v.project(head.lat, head.lon, 0.05), w = pmap.clientWidth; read.style.transform = `translate3d(${Math.min(w - 70, Math.max(70, q.x)).toFixed(1)}px, ${q.y.toFixed(1)}px, 0)`; } });
    v.frame([[V.lat, V.lon], [40.0857, 22.3586]], { tilt: 0.5, pad: 1.45, go: false });
    whenSeen(pmap, () => select(cur, { fly: false }));
  });
}

// ---------- The race courses ----------
const rmap = $('.tmap--race');
if (rmap && data) {
  const btns = $$('[data-race]'), V = data.villa;
  let view, pins, courses, cur = btns[0]?.dataset.race, a, b;
  function pick(id, { fly = true, draw = true } = {}) {
    cur = id;
    btns.forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.race === id)));
    $$('[data-stat]', rmap).forEach((s) => (s.hidden = s.dataset.stat !== id));
    if (!view || !courses) return;
    const c = courses.find((x) => x.id === id), P = c.pts, n = P.length;
    const pts = []; for (let i = 0; i < n; i += 2) pts.push([P[i + 1], P[i]]);
    later(() => view.frame(pts, { tilt: 0.55, az: 0, pad: 1.2, min: 1.1, go: fly }));
    const loop = Math.hypot(P[0] - P[n - 2], P[1] - P[n - 1]) < 0.003;
    a.set({ lat: P[1], lon: P[0], label: loop ? data.loop : data.start });
    b.el.hidden = loop; b.set({ lat: P[n - 1], lon: P[n - 2], label: data.finish });
    if (draw) later(() => { view.paths([P]); setTimeout(() => view.reveal(2400), reduce ? 0 : 350); });
  }
  btns.forEach((x) => x.addEventListener('click', () => pick(x.dataset.race)));
  lazyView(rmap, async (v) => {
    view = v; pins = pinLayer(v, rmap);
    courses = await (await fetch(new URL('../data/courses.json', import.meta.url))).json();
    pins.add({ lat: V.lat, lon: V.lon, label: data.villaName, cls: 'is-home' });
    a = pins.add({ lat: 0, lon: 0, label: '', cls: 'is-on is-flag' }); b = pins.add({ lat: 0, lon: 0, label: '', cls: 'is-on is-flag' });
    pick(cur, { fly: false, draw: false });
    whenSeen(rmap, () => pick(cur, { fly: false }));
  });
}
