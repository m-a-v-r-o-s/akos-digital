// The preview's hero. It opens on a photograph of Olympus, alive (photo.js); scrolling pushes in on the villas' spot and
// into a cloud, out of which the flight goes on in 3D over the real terrain (olympus.js) and down onto the villas.
// Both scripts load after the page; the photo itself is the LCP image and stays until the live one draws.
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s, r = document) => r.querySelector(s);
const clamp = (v) => Math.max(0, Math.min(1, v)), seg = (p, a, b) => clamp((p - a) / (b - a)), ease = (t) => t * t * (3 - 2 * t);
const VILLA = { lat: 40.086, lon: 22.488 };
// The 3D flight (olympus.js) is too heavy for the average phone: off unless the URL asks for it (?3d). Without it the
// push into the cloud goes straight to the white-out and the villa shot.
const USE3D = new URLSearchParams(location.search).has('3d');
// The live photo (photo.js) hung weak GPUs too: off unless asked for (?live). By default the photo drifts in CSS.
const LIVE = new URLSearchParams(location.search).has('live');
const V0 = USE3D ? 0.58 : 0.24; // where the villa shot takes over

const intro = $('.intro');
if (intro) {
  const stick = $('.intro__stick', intro), pin = $('.p-pin', intro), PH = JSON.parse(intro.dataset.photo), [W, H] = PH.size;
  let live, view, last = 0, ox = 0.5, oy = 0.5;
  const frame = () => { const cs = getComputedStyle(stick); ox = +cs.getPropertyValue('--ox'); oy = +cs.getPropertyValue('--oy'); };
  // The part of the photo on screen at zoom z (photo uv: left, top, width, height), framed as the CSS frames it.
  function rect(z) {
    const vw = stick.clientWidth, vh = stick.clientHeight, s0 = Math.max(vw / W, vh / H), rw = vw / s0, rh = vh / s0;
    const fx = PH.villa[0] * W, fy = PH.villa[1] * H, l = fx - (fx - (W - rw) * ox) / z, t = fy - (fy - (H - rh) * oy) / z;
    return [l / W, t / H, rw / z / W, rh / z / H];
  }
  const zoom = (p) => 1 + 1.3 * ease(seg(p, 0.02, 0.16)) ** 1.5;
  const HAND = 0.15; // the 3D takes over here, inside the cloud, framed as the photo is at this zoom

  // p: 0..1 over the pinned section. The wordmark lifts away 0-.1; the photo pushes in .02-.16 and a cloud fills it
  // .05-.15; the 3D fades in inside the cloud .14-.17 and flies .14-.6 (out of the cloud, over Lower Olympus, down into
  // the bank over the villas); white-out .5-.58, the villa shot from .58, the booking rises from about .79.
  // The pin: on the photo until the push, again over the villas in 3D .22-.44.
  function update(p) {
    last = p;
    const z = zoom(p), cloud = ease(seg(p, 0.05, 0.15)), in3d = !!view && p > HAND;
    intro.style.setProperty('--k1', ease(seg(p, 0, 0.1)).toFixed(4));
    intro.style.setProperty('--z', z.toFixed(4));
    intro.style.setProperty('--g3', view ? seg(p, 0.14, 0.17).toFixed(3) : 0);
    const shown = in3d ? seg(p, 0.22, 0.27) * (1 - seg(p, 0.38, 0.44)) : 1 - seg(p, 0.03, 0.09);
    intro.style.setProperty('--gone', (1 - shown).toFixed(3));
    pin.classList.toggle('is-gone', shown < 0.02);
    if (!in3d) pin.style.transform = '';
    // No WebGL at all: the white veil stands in for the cloud.
    const veil = USE3D ? (view ? seg(p, 0.5, 0.58) : seg(p, 0.06, 0.16)) : seg(p, live ? 0.15 : 0.06, 0.22);
    intro.style.setProperty('--veil', (veil * (1 - seg(p, V0 + 0.02, V0 + 0.12))).toFixed(3));
    intro.style.setProperty('--vs', (1 + 0.16 * ease(seg(p, V0 + 0.02, 0.78))).toFixed(4));
    intro.classList.toggle('is-villa', p >= V0);
    document.body.classList.toggle('is-paper', p > 0.99);
    if (live) { live.active(p < (USE3D && view ? 0.17 : 0.23)); live.set(rect(z), cloud, seg(p, 0.03, 0.17) * 1.4); }
    if (view) { view.active(p > 0.12 && p < 0.6); view.setProgress(seg(p, 0.14, 0.6)); }
  }
  intro.addEventListener('scrub', (e) => update(e.detail));
  addEventListener('resize', () => { frame(); if (view) view.setStart(rect(zoom(HAND))); update(last); });

  // The pin or the mouse cue plays the flight down to the villas; any wheel, touch or key from the visitor stops it.
  let playing = 0;
  const stop = () => { cancelAnimationFrame(playing); playing = 0; intro.classList.remove('is-playing'); };
  function play() {
    if (reduce) return $('#book').scrollIntoView();
    if (playing) return;
    const y0 = scrollY, y1 = intro.offsetTop + 0.78 * (intro.offsetHeight - innerHeight), ms = Math.min(9000, Math.max(1400, (Math.abs(y1 - y0) / innerHeight) * 3000)), t0 = performance.now();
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
  frame();
  update(0);
  if (reduce) intro.classList.add('is-static'); // the photo stays still; no WebGL at all

  const afterLoad = (f) => (document.readyState === 'complete' ? f() : addEventListener('load', f, { once: true }));
  const idle = (f, ms) => (self.requestIdleCallback ? requestIdleCallback(f, { timeout: ms }) : setTimeout(f, 200));
  const startLive = async () => {
    const m = await import('./photo.js');
    live = await m.createPhoto($('.intro__live', intro), $('.intro__still img', intro), {
      mask: new URL('../data/photo-mask.webp', import.meta.url).href,
      puff: [0.452, 0.531, 0.036, 0.024], // the small cloud in front of the mountain
      fog: [0.79, 0.71, 0.71],
      onSlow: () => { live = null; intro.classList.remove('live-on'); update(last); }, // too slow here: the still photo stays
    }).catch(() => null);
    if (!live) return;
    let first = true;
    live.onFrame(() => { if (first) { first = false; intro.classList.add('live-on'); } });
    update(last);
  };
  const start3d = async () => {
    const m = await import('./olympus.js');
    view = await m.createView($('.intro__gl', intro), { photo: PH });
    if (!view) return; // no WebGL2: the cloud stays until the white-out
    view.setStart(rect(zoom(HAND)));
    view.onFrame(() => {
      if (last <= HAND) return;
      const q = view.project(VILLA.lat, VILLA.lon, 0.03);
      pin.style.transform = `translate3d(${q.x.toFixed(1)}px, ${q.y.toFixed(1)}px, 0)`;
      pin.classList.toggle('is-out', !q.vis);
    });
    intro.classList.add('gl-on');
    update(last);
  };
  if (!reduce) afterLoad(() => idle(async () => { if (LIVE) await startLive(); if (USE3D) idle(start3d, 3000); }, 1200));
}
