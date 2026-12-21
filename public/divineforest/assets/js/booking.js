// Booking step 1: range calendar, guests, villas, extras and a live price summary.
// Prices and availability are mock data (see lib/data.mjs), shown as examples on the page.
const form = document.getElementById('bk');
if (form) {
  const I = JSON.parse(document.getElementById('bk-i18n').textContent);
  const P = I.prices;
  const $ = (s, r = form) => r.querySelector(s);
  const $$ = (s, r = form) => [...r.querySelectorAll(s)];
  const pad = (n) => String(n).padStart(2, '0');
  const key = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const parse = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const eur = new Intl.NumberFormat(I.lang, { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });
  const dayNo = (d) => Math.round((d - new Date(2026, 0, 1)) / 864e5);

  // Mock availability: a few booked nights per villa, deterministic so screenshots are stable.
  const booked = (vi, d) => { const n = dayNo(d); return (n * 7 + vi * 13) % 19 < 2 || (n % 29 === 11 && vi < 3) || n % 41 === 23; };
  const allBooked = (d) => I.villasData.every((_, vi) => booked(vi, d));
  const rate = (d) => {
    const s = P.seasons.find((x) => x.months.includes(d.getMonth()));
    const wk = d.getDay() === 5 || d.getDay() === 6;
    return s.rate + (wk ? P.weekend : 0);
  };

  const st = { in: null, out: null, view: new Date(today.getFullYear(), today.getMonth(), 1), focus: null };
  const q = new URLSearchParams(location.search);
  if (q.get('in') && q.get('out') && parse(q.get('out')) > parse(q.get('in')) && parse(q.get('in')) >= today) { st.in = parse(q.get('in')); st.out = parse(q.get('out')); st.view = new Date(st.in.getFullYear(), st.in.getMonth(), 1); }
  if (+q.get('adults')) $('#adults').value = Math.min(24, +q.get('adults'));
  if (q.get('villa')) $$('input[name=villa]').forEach((c) => (c.checked = c.value === q.get('villa')));

  // Calendar replaces the native date inputs once JS runs; the inputs stay in sync for the form.
  const cal = $('#cal'), hint = $('#cal-hint');
  cal.hidden = false; $('.bk-dates-native').hidden = true;
  const monthFmt = new Intl.DateTimeFormat(I.lang, { month: 'long', year: 'numeric' });
  const longFmt = new Intl.DateTimeFormat(I.lang, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  const shortFmt = new Intl.DateTimeFormat(I.lang, { weekday: 'short', day: 'numeric', month: 'short' });
  const wdFmt = new Intl.DateTimeFormat(I.lang, { weekday: 'narrow' });
  const rtl = document.dir === 'rtl';

  function month(first) {
    const days = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
    const lead = (first.getDay() + 6) % 7; // Monday first
    let cells = '';
    for (let i = 0; i < lead; i++) cells += '<span class="cal__pad" aria-hidden="true"></span>';
    for (let i = 1; i <= days; i++) {
      const d = new Date(first.getFullYear(), first.getMonth(), i), k = key(d);
      const past = d < today, full = !past && allBooked(d);
      const inR = st.in && st.out && d > st.in && d < st.out;
      const isIn = st.in && k === key(st.in), isOut = st.out && k === key(st.out);
      const cls = ['cal__day', inR && 'is-range', isIn && 'is-in', isOut && 'is-out', full && 'is-full', past && 'is-past', key(today) === k && 'is-today'].filter(Boolean).join(' ');
      const label = `${longFmt.format(d)}${full ? ', ' + I.unavailable : past ? '' : ', ' + eur.format(rate(d))}${isIn ? ', ' + I.arrive : ''}${isOut ? ', ' + I.depart : ''}`;
      cells += `<button type="button" class="${cls}" data-k="${k}" aria-label="${label}"${isIn || isOut ? ' aria-pressed="true"' : ''}${past ? ' disabled' : ''} tabindex="-1"><span>${i}</span>${!past && !full ? `<small>${rate(d)}</small>` : ''}</button>`;
    }
    const wds = [...Array(7)].map((_, i) => `<span>${wdFmt.format(new Date(2024, 0, 1 + i))}</span>`).join('');
    return `<div class="cal__month"><p class="cal__title">${monthFmt.format(first)}</p><div class="cal__wd" aria-hidden="true">${wds}</div><div class="cal__grid">${cells}</div></div>`;
  }
  function render(keepFocus) {
    const m2 = new Date(st.view.getFullYear(), st.view.getMonth() + 1, 1);
    const atStart = st.view <= new Date(today.getFullYear(), today.getMonth(), 1);
    cal.innerHTML = `<div class="cal__nav"><button type="button" class="press" data-nav="-1" aria-label="${I.prev}"${atStart ? ' disabled' : ''}>${rtl ? '&rarr;' : '&larr;'}</button><button type="button" class="press" data-nav="1" aria-label="${I.next}">${rtl ? '&larr;' : '&rarr;'}</button></div><div class="cal__months">${month(st.view)}${month(m2)}</div>`;
    // Roving tabindex: one day in the tab order.
    const target = cal.querySelector(`[data-k="${st.focus}"]:not([disabled])`) || cal.querySelector('.is-in') || cal.querySelector('.cal__day:not([disabled])');
    if (target) { target.tabIndex = 0; if (keepFocus) target.focus(); }
  }
  cal.addEventListener('click', (e) => {
    const nav = e.target.closest('[data-nav]');
    if (nav) { st.view = new Date(st.view.getFullYear(), st.view.getMonth() + +nav.dataset.nav, 1); return render(); }
    const b = e.target.closest('.cal__day'); if (!b || b.disabled) return;
    pick(parse(b.dataset.k)); st.focus = b.dataset.k; render(true);
  });
  cal.addEventListener('keydown', (e) => {
    const b = e.target.closest('.cal__day'); if (!b) return;
    const step = { ArrowLeft: rtl ? 1 : -1, ArrowRight: rtl ? -1 : 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
    if (!step) return;
    e.preventDefault();
    const d = addDays(parse(b.dataset.k), step); if (d < today) return;
    st.focus = key(d);
    const lastShown = new Date(st.view.getFullYear(), st.view.getMonth() + 2, 0);
    if (d > lastShown || d < st.view) st.view = new Date(d.getFullYear(), d.getMonth() - (d > lastShown ? 1 : 0), 1);
    render(true);
  });
  function pick(d) {
    if (!st.in || st.out || d <= st.in) { st.in = d; st.out = null; }
    else st.out = Math.round((d - st.in) / 864e5) < P.minNights ? addDays(st.in, P.minNights) : d;
    update();
  }

  // Guests
  form.addEventListener('click', (e) => {
    const b = e.target.closest('[data-step]'); if (!b) return;
    const inp = $('#' + b.dataset.step);
    inp.value = Math.max(+inp.min, Math.min(+inp.max, +inp.value + +b.dataset.d));
    update();
  });
  form.addEventListener('change', update);

  const nightsOf = () => (st.in && st.out ? [...Array(Math.round((st.out - st.in) / 864e5))].map((_, i) => addDays(st.in, i)) : []);
  function update() {
    $('#bk-in').value = st.in ? key(st.in) : '';
    $('#bk-out').value = st.out ? key(st.out) : '';
    const nights = nightsOf();
    hint.textContent = st.in ? `${I.arrive}: ${shortFmt.format(st.in)}${st.out ? `  ·  ${I.depart}: ${shortFmt.format(st.out)}  ·  ${nights.length} ${nights.length === 1 ? I.night : I.nights}` : `. ${I.minNights}.`}` : I.pick;

    // Villa availability for the chosen nights
    const boxes = $$('input[name=villa]');
    boxes.forEach((c, vi) => {
      const free = !nights.length || nights.every((d) => !booked(vi, d));
      c.disabled = !free; if (!free) c.checked = false;
      c.closest('.bk-villa').classList.toggle('is-off', !free);
      c.closest('.bk-villa').querySelector('[data-state]').textContent = nights.length ? (free ? I.free : I.booked) : '';
    });
    const guests = +$('#adults').value + +$('#children').value;
    const need = Math.ceil(guests / 6);
    if (I.pool) boxes.forEach((c) => (c.checked = false)); // D: the guest books "a villa"; take the first free ones
    let chosen = boxes.filter((c) => c.checked);
    const gh = $('#guest-hint');
    gh.dataset.def ??= gh.textContent;
    if (need === 1) gh.textContent = gh.dataset.def;
    if (chosen.length < need) {
      for (const c of boxes) { if (chosen.length >= need) break; if (!c.checked && !c.disabled) { c.checked = true; chosen.push(c); } }
      if (need > 1) gh.textContent = I.tooMany;
    }
    chosen = boxes.filter((c) => c.checked);

    // Summary
    const lines = $('#sum-lines'), total = $('#sum-total');
    st.sum = 0; st.villa = chosen.map((c) => I.villasData.find((v) => v.id === c.value).name).join(', ');
    if (!nights.length) { lines.innerHTML = `<p>${I.empty}</p>`; total.textContent = '-'; return; }
    if (!chosen.length) { lines.innerHTML = `<p>${I.noVilla}</p>`; total.textContent = '-'; return; }
    const stay = nights.reduce((s, d) => s + rate(d), 0) * chosen.length;
    const names = chosen.map((c) => I.villasData.find((v) => v.id === c.value).name).join(', ');
    const rows = [[`${I.villaNights}: ${nights.length} ${nights.length === 1 ? I.night : I.nights}, ${chosen.length} ${chosen.length === 1 ? I.villa : I.villas}${I.pool ? '' : ` <em>(${names})</em>`}`, stay]];
    let sum = stay;
    for (const c of $$('input[name=extra]:checked')) {
      const x = I.extras.find((e) => e.id === c.value);
      const amt = x.per === 'guest-night' ? x.price * guests * nights.length : x.per === 'guest' ? x.price * guests : x.price;
      rows.push([x.name, amt]); sum += amt;
    }
    const platform = Math.round(stay / (1 - P.directSave / 100));
    lines.innerHTML = rows.map(([l, a]) => `<p><span>${l}</span><span>${eur.format(a)}</span></p>`).join('') +
      `<p class="bk-sum__cmp"><span>${I.platform}</span><s>${eur.format(platform)}</s></p><p class="bk-sum__save"><span>${I.direct}</span><span>&minus;${eur.format(platform - stay)}</span></p>`;
    total.textContent = eur.format(sum);
    st.sum = sum; st.guests = guests; st.nights = nights.length;
  }

  // Steps 2 to 4 (the preview has them; elsewhere step 1 ends with a note). One form, one panel shown at a time.
  const panels = $$('[data-panel]');
  let step = 1;
  function go(n) {
    step = n;
    $('.bk-grid').hidden = n !== 1;
    panels.forEach((p) => (p.hidden = +p.dataset.panel !== n));
    $$('.bk-progress li').forEach((li, i) => (i === Math.min(n, 3) - 1 ? li.setAttribute('aria-current', 'step') : li.removeAttribute('aria-current')));
    fill(n);
    form.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    $('#bk-h').focus({ preventScroll: true });
  }
  function fill(n) {
    if (n > 1) {
      const deposit = Math.round(st.sum * 0.3), now = $('input[name=pay]:checked')?.value === 'full' ? st.sum : deposit;
      const recap = `<p class="bk-recap__when">${shortFmt.format(st.in)} &rarr; ${shortFmt.format(st.out)} · ${st.nights} ${st.nights === 1 ? I.night : I.nights} · ${st.guests} ${st.guests === 1 ? I.guest : I.guestsW}${I.pool && n === 4 ? ` · ${I.villa} ${st.villa} (${I.assigned})` : ''}</p><div class="bk-sum__lines">${$('#sum-lines').innerHTML}</div><p class="bk-recap__total"><span>${I.total}</span><b>${eur.format(st.sum)}</b></p>`;
      $$('.bk-recap').forEach((r) => (r.innerHTML = recap));
      $$('[data-amt]').forEach((o) => (o.textContent = eur.format({ deposit, full: st.sum, now }[o.dataset.amt])));
      if (n === 4) form.querySelector('[data-ref]').textContent = `DF-${key(st.in).slice(2).replaceAll('-', '')}-${String(st.sum % 997).padStart(3, '0')}`;
    }
  }
  function valid(panel) {
    let first = null;
    for (const el of panel.querySelectorAll('[required]')) {
      const ok = el.type === 'checkbox' ? el.checked : el.checkValidity() && el.value.trim() !== '', err = $('#' + el.id + '-e');
      el.toggleAttribute('aria-invalid', !ok); err.hidden = ok;
      if (!ok) el.setAttribute('aria-describedby', err.id); else el.removeAttribute('aria-describedby');
      first ??= ok ? null : el;
    }
    first?.focus();
    return !first;
  }
  form.addEventListener('change', (e) => { if (e.target.name === 'pay' && step === 3) fill(3); });
  form.addEventListener('click', (e) => {
    if (e.target.closest('[data-back]')) go(step - 1);
    if (e.target.closest('[data-restart]')) { form.reset(); st.in = st.out = null; render(); update(); go(1); }
  });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!panels.length) { $('#sum-msg').textContent = I.step2; return; }
    if (step === 1) { if (!st.sum) { $('#sum-msg').textContent = I.empty; return; } $('#sum-msg').textContent = ''; return go(2); }
    if (step === 2 && !valid(panels[0])) return;
    go(step + 1);
  });
  render(); update();
}
