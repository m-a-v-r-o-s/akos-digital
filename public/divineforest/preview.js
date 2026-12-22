// Static preview (scripts/static-copy.mjs): the booking API answered here with the example prices; every night free, nothing sent.
(() => {
// The price of a stay, from the rates and extras in the database. Pure, so the quote endpoint and the checkout run the same
// code, and the browser only ever shows what this returned. Amounts are integer cents.

                                                                                                                     // [from, to)
                                                                                                  
                                                                                                                    
                                                                                    
                        
                                                 
                                                                                
 
                                                                                                                        

const GUESTS_PER_VILLA = 6;
const VILLA_COUNT = 4;
const MAX_NIGHTS = 30;

const DAY = 864e5;
const ms = (iso        ) => Date.parse(`${iso}T00:00:00Z`);
const isoDay = (t        ) => new Date(t).toISOString().slice(0, 10);
const addDays = (iso        , n        ) => isoDay(ms(iso) + n * DAY);

/** The nights of a stay: arrival day up to the day before departure. */
const nightsOf = (checkIn        , checkOut        ) => {
  const n = Math.round((ms(checkOut) - ms(checkIn)) / DAY);
  return Array.from({ length: Math.max(0, n) }, (_, i) => addDays(checkIn, i));
};

/** Price of one night and the minimum stay of an arrival on it, or null when no rate covers it (not bookable). */
function nightRate(rates        , night        )                                        {
  const r = rates.find((x) => x.from <= night && night < x.to);
  if (!r) return null;
  const wd = new Date(ms(night)).getUTCDay();
  return { cents: r.nightly_cents + (wd === 5 || wd === 6 ? r.weekend_cents : 0), min: r.min_nights };
}

const villasFor = (guests        ) => Math.ceil(guests / GUESTS_PER_VILLA);

function quote(rates        , extras         , s           )                                {
  const nights = nightsOf(s.checkIn, s.checkOut);
  if (!nights.length) return { error: 'invalid_dates' };
  if (nights.length > MAX_NIGHTS) return { error: 'too_long' };
  const guests = s.adults + s.children;
  const villas = villasFor(guests);
  if (guests < 1 || villas > VILLA_COUNT) return { error: 'too_many_guests' };
  const priced = nights.map((n) => nightRate(rates, n));
  if (priced.some((p) => !p)) return { error: 'unpriced' };
  if (nights.length < priced[0] .min) return { error: 'min_nights' };
  const stay = priced.reduce((sum, p) => sum + p .cents, 0) * villas;
  const lines         = [];
  for (const id of new Set(s.extras)) {
    const x = extras.find((e) => e.id === id);
    if (!x) return { error: 'unknown_extra' };
    const qty = x.unit === 'guest_night' ? guests * nights.length : x.unit === 'guest' ? guests : 1;
    lines.push({ id, qty, unit_cents: x.price_cents, cents: qty * x.price_cents });
  }
  const extrasCents = lines.reduce((sum, l) => sum + l.cents, 0);
  const total = stay + extrasCents;
  return { nights: nights.length, villas, guests, stay_cents: stay, extras: lines, extras_cents: extrasCents, total_cents: total };
}

/** The cancellation policy (terms page, «proposed, owner to confirm»): 30 days or more before arrival 100%, 14 to 29 days
 *  50%, under 14 days (or a no-show) nothing. `on` is the day of the cancellation, Athens time. */
function refundPct(checkIn        , on        )                                      {
  const days = Math.round((ms(checkIn) - ms(on)) / DAY);
  return { days, pct: days >= 30 ? 100 : days >= 14 ? 50 : 0 };
}

const RATES = [{"from":"2026-12-01","to":"2027-01-01","nightly_cents":24000,"weekend_cents":4000,"min_nights":2},{"from":"2027-01-01","to":"2027-02-01","nightly_cents":24000,"weekend_cents":4000,"min_nights":2},{"from":"2027-02-01","to":"2027-03-01","nightly_cents":24000,"weekend_cents":4000,"min_nights":2},{"from":"2027-03-01","to":"2027-04-01","nightly_cents":24000,"weekend_cents":4000,"min_nights":2},{"from":"2027-04-01","to":"2027-05-01","nightly_cents":29000,"weekend_cents":4000,"min_nights":2},{"from":"2027-05-01","to":"2027-06-01","nightly_cents":29000,"weekend_cents":4000,"min_nights":2},{"from":"2027-06-01","to":"2027-07-01","nightly_cents":29000,"weekend_cents":4000,"min_nights":2},{"from":"2027-07-01","to":"2027-08-01","nightly_cents":36000,"weekend_cents":4000,"min_nights":2},{"from":"2027-08-01","to":"2027-09-01","nightly_cents":36000,"weekend_cents":4000,"min_nights":2},{"from":"2027-09-01","to":"2027-10-01","nightly_cents":29000,"weekend_cents":4000,"min_nights":2},{"from":"2027-10-01","to":"2027-11-01","nightly_cents":29000,"weekend_cents":4000,"min_nights":2},{"from":"2027-11-01","to":"2027-12-01","nightly_cents":29000,"weekend_cents":4000,"min_nights":2},{"from":"2027-12-01","to":"2028-01-01","nightly_cents":24000,"weekend_cents":4000,"min_nights":2},{"from":"2028-01-01","to":"2028-02-01","nightly_cents":24000,"weekend_cents":4000,"min_nights":2},{"from":"2028-02-01","to":"2028-03-01","nightly_cents":24000,"weekend_cents":4000,"min_nights":2},{"from":"2028-03-01","to":"2028-04-01","nightly_cents":24000,"weekend_cents":4000,"min_nights":2},{"from":"2028-04-01","to":"2028-05-01","nightly_cents":29000,"weekend_cents":4000,"min_nights":2},{"from":"2028-05-01","to":"2028-06-01","nightly_cents":29000,"weekend_cents":4000,"min_nights":2},{"from":"2028-06-01","to":"2028-07-01","nightly_cents":29000,"weekend_cents":4000,"min_nights":2},{"from":"2028-07-01","to":"2028-08-01","nightly_cents":36000,"weekend_cents":4000,"min_nights":2},{"from":"2028-08-01","to":"2028-09-01","nightly_cents":36000,"weekend_cents":4000,"min_nights":2},{"from":"2028-09-01","to":"2028-10-01","nightly_cents":29000,"weekend_cents":4000,"min_nights":2},{"from":"2028-10-01","to":"2028-11-01","nightly_cents":29000,"weekend_cents":4000,"min_nights":2},{"from":"2028-11-01","to":"2028-12-01","nightly_cents":29000,"weekend_cents":4000,"min_nights":2},{"from":"2028-12-01","to":"2029-01-01","nightly_cents":24000,"weekend_cents":4000,"min_nights":2}], EXTRAS = [{"id":"breakfast","unit":"guest_night","price_cents":1800},{"id":"transfer","unit":"stay","price_cents":20000},{"id":"hike","unit":"guest","price_cents":6500},{"id":"late","unit":"stay","price_cents":4500}], NOTE = {"el":"Αυτή είναι προεπισκόπηση: δεν στέλνεται τίποτα και δεν γίνεται χρέωση. Στον κανονικό ιστότοπο, αυτό το βήμα σας πηγαίνει στην τράπεζα για την πληρωμή.","en":"This is a preview: nothing is sent and no payment is taken. On the live site, this step takes you to the bank to pay.","de":"Dies ist eine Vorschau: Es wird nichts gesendet und nichts abgebucht. Auf der fertigen Website führt dieser Schritt zur Zahlung bei der Bank.","fr":"Ceci est un aperçu : rien n’est envoyé et aucun paiement n’est prélevé. Sur le site définitif, cette étape vous mène à la banque pour payer.","es":"Esto es una vista previa: no se envía nada y no se cobra nada. En la web definitiva, este paso le lleva al banco para pagar.","pl":"To jest podgląd: nic nie zostaje wysłane i żadna płatność nie jest pobierana. Na docelowej stronie ten krok przenosi do banku w celu zapłaty.","he":"זוהי תצוגה מקדימה: שום דבר לא נשלח ולא מתבצע חיוב. באתר הסופי, שלב זה מעביר אתכם לבנק לתשלום.","ru":"Это предварительный просмотр: ничего не отправляется, оплата не списывается. На готовом сайте этот шаг ведёт в банк для оплаты.","uk":"Це попередній перегляд: нічого не надсилається, оплата не списується. На готовому сайті цей крок веде до банку для оплати.","zh":"这是预览版：不会发送任何信息，也不会扣款。在正式网站上，这一步会带您前往银行付款。"};
const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Athens' }).format(new Date());
const json = (x, status = 200) => new Response(JSON.stringify(x), { status, headers: { 'Content-Type': 'application/json' } });
const real = window.fetch.bind(window);
window.fetch = async (input, init) => {
  const u = new URL(typeof input === 'string' ? input : input.url, location.href);
  if (u.origin !== location.origin || !u.pathname.startsWith('/api/booking')) return real(input, init);
  const g = (k) => u.searchParams.get(k) ?? '';
  if (u.pathname === '/api/booking/availability') {
    const [y, m] = g('month').split('-').map(Number), days = [], t = today();
    for (let d = Date.UTC(y, m - 1, 1); d < Date.UTC(y, m + 1, 1); d += 864e5) {
      const night = isoDay(d), r = nightRate(RATES, night);
      days.push({ d: night, free: !!r && night >= t, rate: r?.cents ?? null, min: r?.min ?? null });
    }
    return json({ days, extras: EXTRAS, turnstile: null });
  }
  if (u.pathname === '/api/booking/quote') {
    if (g('in') < today()) return json({ error: 'invalid_dates' }, 400);
    const q = quote(RATES, EXTRAS, { checkIn: g('in'), checkOut: g('out'), adults: +g('adults'), children: +g('children'), extras: g('extras') ? g('extras').split(',') : [] });
    return 'error' in q ? json(q, 400) : json({ ...q, available: true });
  }
  // ponytail: the booking script shows its generic error first, then this note replaces it; a preview flag in booking.js if it ever flickers
  setTimeout(() => { const m = document.getElementById('pay-msg'); if (m) m.textContent = NOTE[document.documentElement.lang] ?? NOTE.en; }, 60);
  return json({ error: 'preview' }, 400);
};
})();
