// The preview's hero: the scrubbed flight from the gulf into the clouds and onto the villas (D's timeline, a new scene).
// three.js loads after the page (olympus.js); the still stays until the first frame is drawn.
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const still = new URLSearchParams(location.search).has('still'); // lib/still.mjs renders the LCP image from this
const $ = (s, r = document) => r.querySelector(s);
const clamp = (v) => Math.max(0, Math.min(1, v)), seg = (p, a, b) => clamp((p - a) / (b - a)), ease = (t) => t * t * (3 - 2 * t);
const VILLA = { lat: 40.086, lon: 22.488 };

const intro = $('.intro');
if (intro) {
  const pin = $('.p-pin', intro);
  let view, last = 0;
  // p: 0..1 over the pinned section. The wordmark lifts away 0-.1, the flight .04-.6 (into the cloud bank from about .4),
  // the pin fades .3-.42, white-out .5-.58, the white clears onto the villas .6-.7, and the booking rises from about .79.
  function update(p) {
    last = p;
    intro.style.setProperty('--k1', ease(seg(p, 0, 0.1)).toFixed(4));
    intro.style.setProperty('--gone', seg(p, 0.3, 0.42).toFixed(3));
    intro.style.setProperty('--veil', (seg(p, 0.5, 0.58) * (1 - seg(p, 0.6, 0.7))).toFixed(3));
    intro.style.setProperty('--vs', (1 + 0.16 * ease(seg(p, 0.6, 0.78))).toFixed(4));
    intro.classList.toggle('is-villa', p >= 0.58);
    document.body.classList.toggle('is-paper', p > 0.99);
    if (view) { view.active(p < 0.6); view.setProgress(seg(p, 0.04, 0.6)); }
  }
  intro.addEventListener('scrub', (e) => update(e.detail));

  // The pin or the mouse cue plays the flight down to the villas; any wheel, touch or key from the visitor stops it.
  let playing = 0;
  const stop = () => { cancelAnimationFrame(playing); playing = 0; intro.classList.remove('is-playing'); };
  function play() {
    if (reduce) return $('#book').scrollIntoView();
    if (playing) return;
    const y0 = scrollY, y1 = intro.offsetTop + 0.78 * (intro.offsetHeight - innerHeight), ms = Math.min(7000, Math.max(1400, (Math.abs(y1 - y0) / innerHeight) * 2600)), t0 = performance.now();
    intro.classList.add('is-playing');
    const step = (now) => {
      const k = Math.min(1, (now - t0) / ms), e = k < 0.5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2;
      scrollTo({ top: y0 + (y1 - y0) * e, behavior: 'instant' });
      playing = k < 1 ? requestAnimationFrame(step) : (stop(), 0);
    };
    playing = requestAnimationFrame(step);
  }
  for (const ev of ['wheel', 'touchstart', 'keydown']) addEventListener(ev, () => playing && stop(), { passive: true });
  $('.intro__cue', intro).addEventListener('click', play);
  pin.addEventListener('click', play);
  update(0);

  if (still) document.documentElement.classList.add('is-still');
  const start = async () => {
    const m = await import('./olympus.js');
    view = await m.createView($('.intro__gl', intro), { still });
    if (!view) return; // no WebGL: the still stays, the pin sits where the still shows the villas
    let first = true;
    view.onFrame(() => {
      const q = view.project(VILLA.lat, VILLA.lon, 0.03);
      pin.style.transform = `translate3d(${q.x.toFixed(1)}px, ${q.y.toFixed(1)}px, 0)`;
      pin.classList.toggle('is-out', !q.vis);
      if (first) { first = false; intro.classList.add('gl-on'); if (still) requestAnimationFrame(() => (document.documentElement.dataset.ready = '1')); }
    });
    update(last);
  };
  const afterLoad = (f) => (document.readyState === 'complete' ? f() : addEventListener('load', f, { once: true }));
  still ? start() : afterLoad(() => (self.requestIdleCallback ? requestIdleCallback(start, { timeout: 1200 }) : setTimeout(start, 200)));
}
