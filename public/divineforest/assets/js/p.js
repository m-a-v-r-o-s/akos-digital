// The preview's hero, plain on purpose: the photograph of Olympus, the wordmark and the pin on the villas' spot, nothing
// pinned, zoomed or drawn in WebGL (the cinematic versions crashed real devices). The pin and the cue go to the booking.
// The cinematic timeline is in git history (and photo.js / olympus.js stay in the source) for a lighter return later.
const book = document.querySelector('#book');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
for (const el of document.querySelectorAll('.p-pin, .intro__cue')) el.addEventListener('click', () => book.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }));
