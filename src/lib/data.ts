export type BL = { en: string; el: string };
export type BLA = { en: string[]; el: string[] };

export const person = {
  name: {
    en: "Theodoros I. Mavros",
    el: "Θεόδωρος Ι. Μαύρος",
  } as BL,
  company: "Akos Digital Services",
  role: {
    en: "Web Developer",
    el: "Web Developer",
  } as BL,
  tagline: {
    en: "I craft bespoke digital experiences that blend precise code with personalized design.",
    el: "Δημιουργώ ψηφιακές εμπειρίες που συνδυάζουν τον κώδικα ακριβείας με τον προσωποποιημένο σχεδιασμό.",
  } as BL,
  about: {
    en: [
      "<a href='#' class='accent-link'>Akos Digital Services</a> is a solo studio. I'm the only person you'll work with, from the first conversation to launch. No account managers, no handoffs. Every project starts with a real conversation about what your brand needs to say and why.",
    ],
    el: [
      "Η <a href='#' class='accent-link'>Akos Digital Services</a> είναι μονομελές στούντιο. Είμαι ο μόνος με τον οποίο θα συνεργαστείς, από την πρώτη κουβέντα ως την παράδοση. Χωρίς μεσάζοντες. Κάθε έργο ξεκινά με μια πραγματική συζήτηση για το τι χρειάζεται να πει η επωνυμία σου και γιατί.",
    ],
  } as BLA,
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/akosds/", icon: "linkedin" },
    { label: "GitHub", href: "https://github.com/m-a-v-r-o-s", icon: "github" },
    { label: "Behance", href: "https://www.behance.net/akosdigital", icon: "behance" },
    { label: "Partnely", href: "https://partnely.com/partners/theodoros-mayros-akos-digital-services", icon: "partnely" },
    { label: "Instagram", href: "https://www.instagram.com/akosdigitalservices", icon: "instagram" },
    { label: "Phone", href: "tel:+306995358972", icon: "phone" },
    { label: "WhatsApp", href: "https://wa.me/306995358972", icon: "whatsapp" },
    { label: "Email", href: "mailto:info@akosds.com", icon: "email" },
  ],
};

export const education = [
  {
    period: "Summer Camp 2023",
    degree: {
      en: "Piscine",
      el: "Piscine",
    } as BL,
    institution: {
      en: "42 Heilbronn, Germany",
      el: "42 Heilbronn, Γερμανία",
    } as BL,
    institutionUrl: "https://www.42heilbronn.de/en/",
    logo: { src: "/logos/42-heilbronn.svg", width: 589, height: 200 },
    description: {
      en: "Was selected for the full month-long Piscine at 42 Heilbronn in Germany, an intensive peer-to-peer coding immersion.",
      el: "Επιλέχθηκα για το πλήρες μηνιαίο Piscine της 42 Heilbronn στη Γερμανία, μία εντατική peer-to-peer εμβάθυνση στον προγραμματισμό.",
    } as BL,
    tags: ["C++", "Python", "Shell", "Algorithms", "Peer Learning", "Logic", "AI"],
  },
  {
    period: "2018 - 2024",
    degree: {
      en: "BSc in Informatics & Telematics",
      el: "Πτυχίο (BSc) Πληροφορικής και Τηλεματικής",
    } as BL,
    institution: {
      en: "Harokopio University of Athens",
      el: "Χαροκόπειο Πανεπιστήμιο Αθηνών",
    } as BL,
    institutionUrl: "https://www.hua.gr/",
    logo: { src: "/logos/harokopio.webp", width: 300, height: 300 },
    description: {
      en: "Studied on the four-year undergraduate degree (BSc) at the Department of Informatics and Telematics.",
      el: "Φοίτηση στο τετραετές προπτυχιακό πρόγραμμα (BSc) του Τμήματος Πληροφορικής και Τηλεματικής.",
    } as BL,
    tags: ["Informatics", "Telematics", "Networks", "Programming", "Mathematics", "AI"],
  },
];

/**
 * A link on a project card. An href starting with "/" is a route on this site
 * and is prefixed with the locale at render time; anything else is external
 * and opens in a new tab.
 */
export type ProjectLink = { label: BL; href: string };

export type Project = {
  title: string;
  /** One line under the title in the work list: what it is, not how. */
  kind: BL;
  description: BL;
  tags: string[];
  /** Base name of the screenshots in src/assets/work: `<shot>.webp` and `<shot>-mobile.webp`. */
  shot: string;
  sector?: string;
  /** Set only while a project is unfinished or unsigned, and shown as a badge. */
  status?: BL;
  /** The case study this project has, if it has one. The card leads there first. */
  caseStudy?: string;
  /** The client's mark, same file as its case study's logo. */
  logo?: string;
  /**
   * A video on the card instead of the screenshot (muted, loops while on screen):
   * public<src>.webm/.mp4, poster <src>.webp. `walkthrough` adds a button that opens it full size with controls.
   */
  video?: { src: string; width: number; height: number; walkthrough?: boolean };
  links: ProjectLink[];
};

const L = {
  caseStudy: { en: "Case study", el: "Μελέτη περίπτωσης" } as BL,
  live: { en: "Live site", el: "Live site" } as BL,
  demo: { en: "Live demo", el: "Live demo" } as BL,
};

export const projects: Project[] = [
  {
    title: "International Rentals",
    kind: { en: "Fleet operations platform", el: "Πλατφόρμα διαχείρισης στόλου" },
    description: {
      en: "Fleet operations platform for a Greek rent-a-car company running ~100 cars through reps stationed at hotel desks. One bilingual app for two very different users: the rep on a phone at a hotel, and the manager on a desktop. Availability and pricing are computed server-side only, and double-booking is refused by the database itself.",
      el: "Πλατφόρμα διαχείρισης στόλου για ελληνική εταιρεία rent-a-car με ~100 αυτοκίνητα και αντιπροσώπους σε ξενοδοχεία. Μία δίγλωσση εφαρμογή για δύο πολύ διαφορετικούς χρήστες: τον αντιπρόσωπο στο κινητό και τον ιδιοκτήτη σε desktop. Η διαθεσιμότητα και η τιμολόγηση υπολογίζονται αποκλειστικά server-side, και η διπλή κράτηση απορρίπτεται από την ίδια τη βάση.",
    },
    tags: ["Next.js", "TypeScript", "Postgres RLS", "Android TWA", "Bilingual"],
    shot: "international",
    sector: "rentacar",
    status: { en: "In development", el: "Σε εξέλιξη" },
    caseStudy: "/work/international-rentals",
    logo: "/logos/international.webp",
    links: [{ label: L.caseStudy, href: "/work/international-rentals" }],
  },
  {
    title: "Olympus Marathon",
    kind: { en: "Race registration platform", el: "Πλατφόρμα εγγραφών αγώνων" },
    description: {
      en: "The new site and registration platform for the Olympus Marathon, seven mountain races in Litochoro. Registration and payment with capacity holds and prices computed in SQL, a secretariat admin, results and an athlete registry going back to 2004, and finisher certificates. Greek first, English alongside.",
      el: "Η νέα ιστοσελίδα και πλατφόρμα εγγραφών του Olympus Marathon, επτά ορεινοί αγώνες στο Λιτόχωρο. Εγγραφές και πληρωμές με δέσμευση θέσης και τιμές που υπολογίζονται στη βάση, διαχείριση για τη γραμματεία, αποτελέσματα και μητρώο αθλητών από το 2004, και πιστοποιητικά τερματισμού. Ελληνικά πρώτα, αγγλικά δίπλα.",
    },
    tags: ["Astro", "Supabase Postgres", "Piraeus e-POS", "myDATA", "Bilingual"],
    shot: "olympus-app",
    caseStudy: "/work/olympus-marathon",
    links: [{ label: L.live, href: "https://www.olympus-marathon.com/" }, { label: L.caseStudy, href: "/work/olympus-marathon" }],
  },
  {
    title: "Divine Forest",
    kind: { en: "Villa site with direct booking", el: "Site για βίλες με απευθείας κράτηση" },
    description: {
      en: "New site for Divine Forest, four private villas in the forest at Litochoro, under Mount Olympus. Guests see free dates and the full price and book on the site itself, in ten languages, with calendars synced to Booking.com. Each villa has its own colour and the drawing of the tree it is named after.",
      el: "Νέα ιστοσελίδα για το Divine Forest, τέσσερις ιδιωτικές βίλες μέσα στο δάσος στο Λιτόχωρο, κάτω από τον Όλυμπο. Ο επισκέπτης βλέπει ελεύθερες ημερομηνίες και τελική τιμή και κλείνει μέσα στο site, σε δέκα γλώσσες, με ημερολόγια συγχρονισμένα με το Booking.com. Κάθε βίλα έχει δικό της χρώμα και το σχέδιο του δέντρου που της δίνει το όνομα.",
    },
    tags: ["Astro", "Supabase Postgres", "Piraeus e-POS", "myDATA", "10 languages"],
    shot: "divine-forest",
    sector: "hotels",
    status: { en: "In development", el: "Σε εξέλιξη" },
    caseStudy: "/work/divine-forest",
    links: [{ label: L.caseStudy, href: "/work/divine-forest" }],
  },
  {
    title: "Blessed Coffee",
    kind: { en: "Two coffee shops, site and automation", el: "Δύο καφέ, site και αυτοματισμοί" },
    description: {
      en: "Website and marketing automation for Blessed Coffee, two neighbourhood coffee shops in Athens. A static, bilingual site with a page per shop, a 3D cup and a logo coin that turns toward the pointer, and one facts file that also feeds AI-drafted replies to Google reviews and Instagram posts rendered from code.",
      el: "Ιστοσελίδα και αυτοματοποιημένο marketing για το Blessed Coffee, δύο καφέ γειτονιάς στην Αθήνα. Στατικό, δίγλωσσο site με σελίδα για κάθε κατάστημα, τρισδιάστατο ποτήρι και ένα λογότυπο-νόμισμα που γυρίζει προς τον δείκτη, και ένα αρχείο στοιχείων που τροφοδοτεί επίσης απαντήσεις σε κριτικές Google με AI και αναρτήσεις Instagram φτιαγμένες από κώδικα.",
    },
    tags: ["Astro", "three.js", "Bilingual", "AI review replies", "Instagram automation"],
    shot: "blessed",
    sector: "food",
    caseStudy: "/work/blessed-coffee",
    logo: "/logos/blessed.webp",
    links: [{ label: L.live, href: "https://www.blessed.cafe/" }, { label: L.caseStudy, href: "/work/blessed-coffee" }],
  },
  {
    title: "Ellie Tattooer",
    kind: { en: "Tattoo portfolio and shop", el: "Portfolio τατουάζ και κατάστημα" },
    description: {
      en: "Portfolio and shop for Ellie Tattooer, American Traditional tattooing at Ritual Tattoo Athens. A sticker-sheet design you can drag around, a flash wall of her work at full quality, and a shop with in-page Stripe checkout that prices shipping from the real address and keeps the print's limited stock in Stripe itself.",
      el: "Portfolio και κατάστημα για την Ellie Tattooer, American Traditional τατουάζ στο Ritual Tattoo Athens. Σχεδιασμός σαν φύλλο με αυτοκόλλητα που σέρνεις με το δάχτυλο, ένας τοίχος με τα flash της σε πλήρη ποιότητα, και κατάστημα με πληρωμή Stripe μέσα στη σελίδα, που κοστολογεί τα μεταφορικά από την πραγματική διεύθυνση και κρατά το περιορισμένο απόθεμα του print στο ίδιο το Stripe.",
    },
    tags: ["Astro", "React islands", "Stripe", "E-commerce", "Spring physics"],
    shot: "ellie",
    sector: "artists",
    caseStudy: "/work/ellie-tattooer",
    logo: "/logos/ellietattooer.webp",
    links: [{ label: L.live, href: "https://www.ellietattooer.com/" }, { label: L.caseStudy, href: "/work/ellie-tattooer" }],
  },
  {
    title: "Those Rambling Fools",
    kind: { en: "Band site with a working turntable", el: "Site συγκροτήματος με λειτουργικό πικάπ" },
    description: {
      en: "Band site for Those Rambling Fools from Kos, built around a working turntable: the tonearm tracks the record, LPs spin at 33⅓ and the Mule singles at 45, and the music keeps playing as you move between pages. Gigs and the band's story are edited by the band from their own admin.",
      el: "Site για τους Those Rambling Fools από την Κω, χτισμένο γύρω από ένα λειτουργικό πικάπ: ο βραχίονας ακολουθεί τον δίσκο, τα LP γυρίζουν στις 33⅓ και τα singles των Mule στις 45, και η μουσική συνεχίζει να παίζει καθώς αλλάζεις σελίδα. Τις εμφανίσεις και την ιστορία τις ενημερώνει το ίδιο το συγκρότημα από το δικό του admin.",
    },
    tags: ["Astro", "React islands", "Web Audio", "View Transitions", "Schema.org"],
    shot: "trf",
    sector: "artists",
    caseStudy: "/work/those-rambling-fools",
    logo: "/logos/trf.webp",
    links: [{ label: L.live, href: "https://www.thoseramblingfools.com/" }, { label: L.caseStudy, href: "/work/those-rambling-fools" }],
  },
  {
    title: "Mastichari Massage",
    kind: { en: "10-language site", el: "Site σε 10 γλώσσες" },
    description: {
      en: "Website for a certified massage therapist in Mastichari, Kos. 171 pages in 10 languages for a clientele of tourists, one-tap WhatsApp booking, and SEO built in from day one: sitemap, Search Console and structured data.",
      el: "Ιστοσελίδα για πιστοποιημένο θεραπευτή μασάζ στο Μαστιχάρι της Κω. 171 σελίδες σε 10 γλώσσες για πελατεία τουριστών, κράτηση με ένα πάτημα στο WhatsApp, και SEO από την πρώτη μέρα: sitemap, Search Console και δομημένα δεδομένα.",
    },
    tags: ["Eleventy", "JavaScript", "10 languages", "Schema.org"],
    shot: "mastichari",
    sector: "health",
    caseStudy: "/work/mastichari-massage",
    logo: "/logos/mastichari.webp",
    links: [{ label: L.live, href: "https://www.mastichari-massage.gr/" }, { label: L.caseStudy, href: "/work/mastichari-massage" }],
  },
  {
    title: "SKIÁ Athens Concept",
    kind: { en: "Fashion atelier concept", el: "Concept για atelier μόδας" },
    description: {
      en: "Concept site for an Athenian atelier producing handcrafted clothing in small runs. Hand-built in HTML, CSS and JavaScript, with an intricate editorial interface, heavy typography and motion worked around light and shadow: a lookbook, a collection index, and a private enquiry flow for acquisitions and fittings.",
      el: "Concept site για αθηναϊκό atelier που παράγει χειροποίητα ρούχα σε μικρές σειρές. Χτισμένη εξ ολοκλήρου σε HTML, CSS και JavaScript, με σύνθετο editorial interface, βαριά τυπογραφία και κίνηση δουλεμένη γύρω από το φως και τη σκιά: lookbook, ευρετήριο συλλογής και ιδιωτική ροή αιτημάτων για αποκτήσεις και πρόβες.",
    },
    tags: ["HTML", "CSS", "JavaScript", "Interactive Animations", "Brand Identity"],
    shot: "skia",
    sector: "fashion",
    video: { src: "/work/skia-loop", width: 1280, height: 800 },
    links: [{ label: L.demo, href: "https://skia.up.railway.app/" }],
  },
  {
    title: "Smile Design Dental Clinic",
    kind: { en: "iPad patient forms and live dashboard", el: "Φόρμες ασθενών σε iPad και ζωντανό dashboard" },
    description: {
      en: "Patient forms for a dental clinic in Limassol. Patients read and sign the medical and media-consent forms on an iPad at the front desk, in English, Greek or Russian, and the clinic sees every signed form arrive live on a desktop dashboard. Answers and signatures are encrypted at rest.",
      el: "Φόρμες ασθενών για οδοντιατρική κλινική στη Λεμεσό. Οι ασθενείς διαβάζουν και υπογράφουν το ιατρικό ιστορικό και τη συναίνεση για φωτογραφίες σε iPad στην υποδοχή, στα αγγλικά, ελληνικά ή ρωσικά, και η κλινική βλέπει κάθε υπογεγραμμένη φόρμα να φτάνει ζωντανά σε ένα dashboard. Οι απαντήσεις και οι υπογραφές αποθηκεύονται κρυπτογραφημένες.",
    },
    tags: ["React", "Node", "Postgres", "iPad kiosk", "3 languages"],
    shot: "smiledesign-forms",
    sector: "health",
    status: { en: "Pending", el: "Σε αναμονή" },
    video: { src: "/work/smiledesign-walkthrough", width: 1280, height: 720, walkthrough: true },
    links: [],
  },
  {
    title: "Nocturne Club Concept",
    kind: { en: "Nightclub concept", el: "Concept για club" },
    description: {
      en: "Concept site for a private late-night club on Ios. Age-gated entry, the full summer line-up, table reservations with deposits and a guest list, wrapped in a dark, high-contrast identity built around the floor.",
      el: "Concept site για ιδιωτικό νυχτερινό club στην Ίο. Έλεγχος ηλικίας στην είσοδο, πλήρες καλοκαιρινό line-up, κρατήσεις τραπεζιών με προκαταβολή και guest list, μέσα σε μια σκοτεινή ταυτότητα υψηλής αντίθεσης χτισμένη γύρω από την πίστα.",
    },
    tags: ["Next.js", "TypeScript", "3D Object", "Reservations", "Nightlife"],
    shot: "nocturne-club",
    sector: "food",
    links: [{ label: L.demo, href: "https://nocturnal.up.railway.app/" }],
  },
  {
    title: "Thalatta Bay Concept",
    kind: { en: "Resort and spa concept", el: "Concept για θέρετρο και spa" },
    description: {
      en: "Concept site for a five-star seafront resort and spa in Elounda, Crete. Minimalist luxury with immersive Aegean photography, five dining venues, a sea-water spa, and booking woven throughout the experience.",
      el: "Concept site για πολυτελές θέρετρο και spa πέντε αστέρων στην Ελούντα της Κρήτης. Μινιμαλιστική πολυτέλεια με εμβυθιστική αιγαιοπελαγίτικη φωτογραφία, πέντε χώρους εστίασης, spa θαλασσοθεραπείας και κρατήσεις ενσωματωμένες στην εμπειρία.",
    },
    tags: ["Next.js", "TypeScript", "Booking", "Hospitality"],
    shot: "thalatta",
    sector: "hotels",
    links: [{ label: L.demo, href: "https://thalatta-production.up.railway.app/en" }],
  },
  {
    title: "Levká Dental Concept",
    kind: { en: "Dental clinic concept", el: "Concept για οδοντιατρείο" },
    description: {
      en: "Concept site for a modern dental clinic. Professional and approachable design with online appointment booking and a focus on patient trust.",
      el: "Concept site για σύγχρονη οδοντιατρική κλινική. Επαγγελματικός και προσιτός σχεδιασμός με online ραντεβού και έμφαση στην εμπιστοσύνη του ασθενή.",
    },
    tags: ["Next.js", "TypeScript", "Booking"],
    shot: "levka",
    sector: "health",
    links: [{ label: L.demo, href: "https://levka-production.up.railway.app/" }],
  },
];

export const services = [
  {
    icon: "✦",
    title: {
      en: "Web Architecture & Development",
      el: "Αρχιτεκτονική & Ανάπτυξη Web",
    } as BL,
    description: {
      en: "Custom-built platforms on modern stacks, Astro, Next.js, TypeScript, Postgres, engineered for performance, scalability, and longevity.",
      el: "Custom πλατφόρμες με σύγχρονα stacks, Astro, Next.js, TypeScript, Postgres, σχεδιασμένες για απόδοση, κλιμακωσιμότητα και μακροβιότητα.",
    } as BL,
  },
  {
    icon: "◈",
    title: {
      en: "Booking & CRM Systems",
      el: "Συστήματα Κρατήσεων & CRM",
    } as BL,
    description: {
      en: "Custom booking flows, reservation systems, and CRM integrations built around how your business actually operates, not the other way around.",
      el: "Προσαρμοσμένες ροές κρατήσεων, συστήματα ραντεβού και ενσωματώσεις CRM, σχεδιασμένα γύρω από τον τρόπο που λειτουργεί η επιχείρησή σου, όχι το αντίστροφο.",
    } as BL,
  },
  {
    icon: "⬡",
    title: {
      en: "Brand & UI Design",
      el: "Σχεδιασμός Brand & UI",
    } as BL,
    description: {
      en: "Visual identity, design systems, and interface design that holds up to scrutiny, delivered with meticulous specifications.",
      el: "Οπτική ταυτότητα, design systems και interface design που αντέχουν τον έλεγχο, παραδομένα με ακριβείς προδιαγραφές.",
    } as BL,
  },
  {
    icon: "◉",
    title: {
      en: "E-commerce Solutions",
      el: "Λύσεις E-commerce",
    } as BL,
    description: {
      en: "Headless storefronts, custom configurators, and shipping cost estimation built into platforms that convert browsers into buyers and buyers into advocates.",
      el: "Headless storefronts, custom configurators και ενσωματωμένη εκτίμηση κόστους αποστολής, σε πλατφόρμες που μετατρέπουν επισκέπτες σε αγοραστές και αγοραστές σε υποστηρικτές.",
    } as BL,
  },
  {
    icon: "⊡",
    title: {
      en: "AI Automations",
      el: "Αυτοματισμοί AI",
    } as BL,
    description: {
      en: "Intelligent automations tailored to your business. AI receptionists that handle inquiries and bookings 24/7, automated follow-ups, and workflow integrations that eliminate repetitive tasks.",
      el: "Έξυπνοι αυτοματισμοί προσαρμοσμένοι στην επιχείρησή σου. AI ρεσεψιονίστ που διαχειρίζεται ερωτήματα και κρατήσεις 24/7, αυτοματοποιεί follow-ups και εξαλείφει επαναλαμβανόμενες εργασίες.",
    } as BL,
  },
  {
    icon: "⌂",
    title: {
      en: "Offline Smart Home",
      el: "Έξυπνο Σπίτι Offline",
    } as BL,
    description: {
      en: "A fully local Home Assistant system: lights, climate, cameras, and sensors on one private dashboard, with no cloud and no subscriptions.",
      el: "Ένα πλήρως τοπικό σύστημα Home Assistant: φωτισμός, κλιματισμός, κάμερες και αισθητήρες σε ένα ιδιωτικό dashboard, χωρίς cloud και χωρίς συνδρομές.",
    } as BL,
    href: "/sectors/smarthome",
  },
];

export type FAQ = { q: BL; a: BL };

export const sectors = [
  {
    slug: "food",
    seoTitle: {
      en: "Website for Restaurants & Bars",
      el: "Ιστοσελίδα για Εστίαση & Bar",
    } as BL,
    icon: "❖",
    title: {
      en: "Website for Restaurants, Cafés, Bars & Clubs",
      el: "Ιστοσελίδα για Εστίαση, Bar & Club",
    } as BL,
    hook: {
      en: "Self-serve digital menu, online table reservations, a line-up for your nights, and a Google Maps listing.",
      el: "Ψηφιακό μενού που ενημερώνεις μόνος σου, online κρατήσεις τραπεζιού, πρόγραμμα για τα βράδια σου και καταχώρηση στο Google Maps.",
    } as BL,
    points: {
      en: [
        "A living menu with photography that sells the dishes and the drinks before a guest arrives, updated in seconds and never reprinted.",
        "Reservations taken around the clock, tables or booths, with a deposit online when the night calls for it.",
        "Tonight's line-up and the season ahead in one place, updated the moment a night changes.",
        "Found on Google and maps the moment locals and travellers search for somewhere to eat or drink nearby.",
      ],
      el: [
        "Ένα ζωντανό μενού με φωτογραφίες που πουλάει τα πιάτα και τα ποτά πριν καν φτάσει ο πελάτης, το ενημερώνεις σε δευτερόλεπτα και δεν το ξανατυπώνεις ποτέ.",
        "Κρατήσεις όλο το εικοσιτετράωρο, σε τραπέζια ή booth, με προκαταβολή online όταν το βράδυ το απαιτεί.",
        "Το αποψινό line-up και όλη η σεζόν σε ένα σημείο, ενημερωμένα τη στιγμή που αλλάζει κάτι.",
        "Σε βρίσκουν στο Google και στους χάρτες τη στιγμή που ντόπιοι και τουρίστες ψάχνουν πού θα φάνε ή θα πιουν εδώ κοντά.",
      ],
    } as BLA,
    included: {
      en: [
        "A photo menu you update yourself in seconds",
        "Table and booth reservations taken 24/7, with deposits when you want them",
        "A line-up or events calendar you update yourself",
        "Google Maps and local-search setup so you're found nearby",
        "An age gate and a door policy page when the venue needs one",
        "GDPR-compliant by default",
      ],
      el: [
        "Μενού με φωτογραφίες που ενημερώνεις μόνος σου σε δευτερόλεπτα",
        "Κρατήσεις τραπεζιών και booth όλο το εικοσιτετράωρο, με προκαταβολή όποτε τη θέλεις",
        "Ημερολόγιο line-up ή εκδηλώσεων που ενημερώνεις μόνος σου",
        "Ρύθμιση Google Maps και τοπικής αναζήτησης για να σε βρίσκουν κοντά τους",
        "Έλεγχος ηλικίας και σελίδα με την πολιτική πόρτας, όπου χρειάζεται",
        "Συμβατό με το GDPR εξ ορισμού",
      ],
    } as BLA,
    faq: [
      {
        q: { en: "How long until my site is live?", el: "Σε πόσο καιρό θα είναι online το site μου;" } as BL,
        a: { en: "Most restaurant, café, and bar sites are ready in about 2 to 4 weeks, depending on the content and the number of pages. A club site with a line-up and deposits usually takes a little longer.", el: "Τα περισσότερα sites για εστιατόρια, καφέ και bar είναι έτοιμα σε περίπου 2 με 4 εβδομάδες, ανάλογα με το περιεχόμενο και τον αριθμό των σελίδων. Ένα site για club με line-up και προκαταβολές θέλει συνήθως λίγο παραπάνω." } as BL,
      },
      {
        q: { en: "What do you need from me to start?", el: "Τι χρειάζεσαι από μένα για να ξεκινήσουμε;" } as BL,
        a: { en: "Your logo if you have one, a few photos of the space and the dishes or drinks, your menu, your opening hours, and the line-up if you run nights. I handle the rest.", el: "Το λογότυπό σου αν έχεις, μερικές φωτογραφίες από τον χώρο και τα πιάτα ή τα ποτά, το μενού σου, το ωράριο και το line-up αν κάνεις βραδιές. Τα υπόλοιπα τα αναλαμβάνω εγώ." } as BL,
      },
      {
        q: { en: "How do deposits work?", el: "Πώς λειτουργούν οι προκαταβολές;" } as BL,
        a: { en: "I connect a payment provider so deposits land straight in your account, and the transaction fees are close to zero.", el: "Συνδέω έναν πάροχο πληρωμών ώστε οι προκαταβολές να πηγαίνουν κατευθείαν στον λογαριασμό σου, και οι χρεώσεις συναλλαγών είναι σχεδόν μηδενικές." } as BL,
      },
      {
        q: { en: "Are hosting and the domain included?", el: "Περιλαμβάνονται το hosting και το domain;" } as BL,
        a: { en: "No, they're always separate from the build price. Hosting and the domain are recurring monthly or yearly costs; you can pay them through me if you prefer, or directly to the providers. Either way I set everything up for you.", el: "Όχι, είναι πάντα ξεχωριστά από την τιμή κατασκευής. Το hosting και το domain είναι επαναλαμβανόμενα μηνιαία ή ετήσια κόστη· μπορείς να τα πληρώνεις μέσω εμένα αν προτιμάς, ή απευθείας στους παρόχους. Σε κάθε περίπτωση, τα στήνω όλα για σένα." } as BL,
      },
    ] as FAQ[],
  },
  {
    slug: "artists",
    seoTitle: {
      en: "Website for Artists",
      el: "Ιστοσελίδα για Καλλιτέχνες",
    } as BL,
    icon: "✦",
    title: {
      en: "Website for Artists & Creatives",
      el: "Ιστοσελίδα για Καλλιτέχνες",
    } as BL,
    hook: {
      en: "A full-quality portfolio gallery, a shop for prints or tickets, and a mailing list for your audience.",
      el: "Portfolio gallery σε πλήρη ποιότητα, κατάστημα για prints ή εισιτήρια και λίστα email για το κοινό σου.",
    } as BL,
    points: {
      en: [
        "A gallery that shows your work in full quality and on your terms, not squeezed into a social feed.",
        "Sell prints, commissions, or tickets directly and keep a bigger share of every sale.",
        "One home for collectors, press, and bookings, plus a mailing list so your audience hears about new work first.",
      ],
      el: [
        "Μια gallery που δείχνει τη δουλειά σου σε πλήρη ποιότητα και με τους δικούς σου όρους, όχι στριμωγμένη σε ένα social feed.",
        "Πουλάς prints, παραγγελίες ή εισιτήρια απευθείας και κρατάς μεγαλύτερο κομμάτι από κάθε πώληση.",
        "Ένα σημείο για συλλέκτες, τον τύπο και κρατήσεις, μαζί με λίστα email ώστε το κοινό σου να μαθαίνει πρώτο τα νέα σου.",
      ],
    } as BLA,
    included: {
      en: [
        "A full-quality portfolio gallery",
        "A shop for prints, commissions, or tickets",
        "A mailing list to grow your audience",
        "One hub for press, bookings, and links",
        "GDPR-compliant by default",
      ],
      el: [
        "Portfolio gallery σε πλήρη ποιότητα",
        "Κατάστημα για prints, παραγγελίες ή εισιτήρια",
        "Λίστα email για να μεγαλώνεις το κοινό σου",
        "Ένα σημείο για τύπο, κρατήσεις και συνδέσμους",
        "Συμβατό με το GDPR εξ ορισμού",
      ],
    } as BLA,
    faq: [
      {
        q: { en: "How long does a portfolio site take?", el: "Πόσο χρόνο θέλει ένα portfolio site;" } as BL,
        a: { en: "Usually 2 to 4 weeks once I have your work and images, a little more if there's a shop to set up.", el: "Συνήθως 2 με 4 εβδομάδες μόλις έχω τα έργα και τις φωτογραφίες σου, λίγο παραπάνω αν στήνουμε και κατάστημα." } as BL,
      },
      {
        q: { en: "How much does it cost?", el: "Πόσο κοστίζει;" } as BL,
        a: { en: "It depends on the size of the gallery and whether you sell online. After a short chat I send a clear, fixed quote with no surprises.", el: "Εξαρτάται από το μέγεθος της gallery και αν πουλάς online. Μετά από μια σύντομη κουβέντα στέλνω μια ξεκάθαρη, σταθερή προσφορά χωρίς εκπλήξεις." } as BL,
      },
      {
        q: { en: "Is the site mine, and can I keep it updated?", el: "Το site είναι δικό μου και μπορώ να το κρατάω ενημερωμένο;" } as BL,
        a: { en: "Yes. The site and its content are yours, and adding new work is quick, whether you do it or I do.", el: "Ναι. Το site και το περιεχόμενό του είναι δικά σου, και το να προσθέτεις νέα δουλειά είναι γρήγορο, είτε το κάνεις εσύ είτε εγώ." } as BL,
      },
    ] as FAQ[],
  },
  {
    slug: "fashion",
    seoTitle: {
      en: "Website for Fashion Brands",
      el: "Ιστοσελίδα για Brands Μόδας",
    } as BL,
    icon: "◇",
    title: {
      en: "Website for Fashion Brands & Boutiques",
      el: "Ιστοσελίδα για Brands Μόδας & Boutique",
    } as BL,
    hook: {
      en: "An editorial lookbook, an online shop with sizes and stock, and a private enquiry flow for made-to-order and fittings.",
      el: "Editorial lookbook, online κατάστημα με μεγέθη και απόθεμα, και ιδιωτική ροή αιτημάτων για κατά παραγγελία και πρόβες.",
    } as BL,
    points: {
      en: [
        "A lookbook that treats your collection like a campaign, full-bleed photography and styling notes, instead of a grid of cut-off thumbnails.",
        "A shop that handles sizes, colours, and limited runs properly, so a piece sells out cleanly rather than overselling.",
        "A private enquiry and fitting flow for made-to-order and bespoke work, where the conversation matters more than the cart.",
        "A mailing list and a drop announcement so your own audience hears about a new collection before the algorithm decides who sees it.",
      ],
      el: [
        "Ένα lookbook που αντιμετωπίζει τη συλλογή σου σαν καμπάνια, φωτογραφία σε πλήρες πλάτος και σημειώσεις styling, αντί για ένα grid με κομμένα thumbnails.",
        "Ένα κατάστημα που διαχειρίζεται σωστά μεγέθη, χρώματα και περιορισμένες σειρές, ώστε ένα κομμάτι να εξαντλείται καθαρά και να μην πουλιέται παραπάνω από το απόθεμα.",
        "Ιδιωτική ροή αιτημάτων και προβών για κατά παραγγελία και bespoke δουλειά, όπου η κουβέντα μετράει περισσότερο από το καλάθι.",
        "Λίστα email και ανακοίνωση drop, ώστε το κοινό σου να μαθαίνει για μια νέα συλλογή πριν αποφασίσει ο αλγόριθμος ποιος θα τη δει.",
      ],
    } as BLA,
    included: {
      en: [
        "A lookbook and collection gallery in full quality",
        "An online shop with sizes, variants, and stock you control",
        "A made-to-order and fitting enquiry flow",
        "A mailing list for drops and new collections",
        "Size guides, care, shipping, and returns pages",
        "Google and local-search setup so the boutique is found nearby",
        "GDPR-compliant by default",
      ],
      el: [
        "Lookbook και gallery συλλογής σε πλήρη ποιότητα",
        "Online κατάστημα με μεγέθη, παραλλαγές και απόθεμα που ελέγχεις εσύ",
        "Ροή αιτημάτων για κατά παραγγελία και πρόβες",
        "Λίστα email για drops και νέες συλλογές",
        "Σελίδες με οδηγό μεγεθών, φροντίδα, αποστολές και επιστροφές",
        "Ρύθμιση Google και τοπικής αναζήτησης για να βρίσκουν το boutique κοντά τους",
        "Συμβατό με το GDPR εξ ορισμού",
      ],
    } as BLA,
    faq: [
      {
        q: { en: "How long until my site is live?", el: "Σε πόσο καιρό θα είναι online το site μου;" } as BL,
        a: { en: "Usually 3 to 5 weeks once I have your photography and the collection details. A lookbook-only site is faster; a full shop with sizes and payments takes a little longer.", el: "Συνήθως 3 με 5 εβδομάδες μόλις έχω τη φωτογραφία και τα στοιχεία της συλλογής. Ένα site μόνο με lookbook είναι πιο γρήγορο· ένα πλήρες κατάστημα με μεγέθη και πληρωμές θέλει λίγο παραπάνω." } as BL,
      },
      {
        q: { en: "What do you need from me to start?", el: "Τι χρειάζεσαι από μένα για να ξεκινήσουμε;" } as BL,
        a: { en: "Your logo if you have one, the collection photography, the pieces with their sizes and prices, and how you want to handle made-to-order. If the photography isn't ready, I'll tell you what to shoot and how.", el: "Το λογότυπό σου αν έχεις, τη φωτογραφία της συλλογής, τα κομμάτια με τα μεγέθη και τις τιμές τους, και πώς θέλεις να διαχειρίζεσαι τις κατά παραγγελία δουλειές. Αν η φωτογραφία δεν είναι έτοιμη, σου λέω τι να φωτογραφίσεις και πώς." } as BL,
      },
      {
        q: { en: "Can I add new pieces and collections myself?", el: "Μπορώ να προσθέτω μόνος μου νέα κομμάτια και συλλογές;" } as BL,
        a: { en: "Yes. Adding a piece, changing a price, or marking something sold out takes seconds and needs no developer. A whole new collection is just as easy once the first one is in place.", el: "Ναι. Το να προσθέσεις ένα κομμάτι, να αλλάξεις μια τιμή ή να το σημάνεις εξαντλημένο παίρνει δευτερόλεπτα και δεν χρειάζεται προγραμματιστή. Μια ολόκληρη νέα συλλογή είναι εξίσου εύκολη μόλις μπει η πρώτη." } as BL,
      },
      {
        q: { en: "How do online payments work?", el: "Πώς λειτουργούν οι online πληρωμές;" } as BL,
        a: { en: "I connect a payment provider so orders land straight in your account, with card and the usual local methods. You keep control of shipping rates and returns.", el: "Συνδέω έναν πάροχο πληρωμών ώστε οι παραγγελίες να πηγαίνουν κατευθείαν στον λογαριασμό σου, με κάρτα και τους συνηθισμένους τοπικούς τρόπους. Τα κόστη αποστολής και οι επιστροφές παραμένουν στον έλεγχό σου." } as BL,
      },
      {
        q: { en: "Are hosting and the domain included?", el: "Περιλαμβάνονται το hosting και το domain;" } as BL,
        a: { en: "No, they're always separate from the build price. Hosting and the domain are recurring monthly or yearly costs; you can pay them through me if you prefer, or directly to the providers. Either way I set everything up for you.", el: "Όχι, είναι πάντα ξεχωριστά από την τιμή κατασκευής. Το hosting και το domain είναι επαναλαμβανόμενα μηνιαία ή ετήσια κόστη· μπορείς να τα πληρώνεις μέσω εμένα αν προτιμάς, ή απευθείας στους παρόχους. Σε κάθε περίπτωση, τα στήνω όλα για σένα." } as BL,
      },
    ] as FAQ[],
  },
  {
    slug: "health",
    seoTitle: {
      en: "Website for Health Professionals",
      el: "Ιστοσελίδα για Επαγγελματίες Υγείας",
    } as BL,
    icon: "✚",
    title: {
      en: "Website for Health Professionals",
      el: "Ιστοσελίδα για Επαγγελματίες Υγείας",
    } as BL,
    hook: {
      en: "Online appointment booking, service and hours pages, and secure GDPR-ready contact forms.",
      el: "Online κλείσιμο ραντεβού, σελίδες με υπηρεσίες και ωράριο, και ασφαλείς φόρμες συμβατές με το GDPR.",
    } as BL,
    points: {
      en: [
        "Online appointment booking that keeps filling your calendar while you are with patients.",
        "A calm, professional presence that earns trust from the very first click.",
        "Clear answers on services, hours, and location, so the phone rings less and the right patients arrive.",
      ],
      el: [
        "Online κλείσιμο ραντεβού που γεμίζει το πρόγραμμά σου την ώρα που εσύ είσαι με τους ασθενείς σου.",
        "Μια ήρεμη, επαγγελματική παρουσία που κερδίζει την εμπιστοσύνη από το πρώτο κλικ.",
        "Ξεκάθαρες απαντήσεις για υπηρεσίες, ώρες και τοποθεσία, ώστε να χτυπάει λιγότερο το τηλέφωνο και να έρχονται οι σωστοί ασθενείς.",
      ],
    } as BLA,
    included: {
      en: [
        "Online appointment booking",
        "Clear service, hours and location pages",
        "A trustworthy, professional design",
        "GDPR-friendly contact forms",
      ],
      el: [
        "Online κλείσιμο ραντεβού",
        "Ξεκάθαρες σελίδες για υπηρεσίες, ώρες και τοποθεσία",
        "Αξιόπιστος, επαγγελματικός σχεδιασμός",
        "Φόρμες επικοινωνίας φιλικές προς το GDPR",
      ],
    } as BLA,
    faq: [
      {
        q: { en: "How long until it's ready?", el: "Σε πόσο καιρό θα είναι έτοιμο;" } as BL,
        a: { en: "A practice or clinic site is typically ready in 2 to 4 weeks, depending on the number of services and pages.", el: "Ένα site για ιατρείο ή κλινική είναι συνήθως έτοιμο σε 2 με 4 εβδομάδες, ανάλογα με τον αριθμό των υπηρεσιών και των σελίδων." } as BL,
      },
      {
        q: { en: "What do you need from me?", el: "Τι χρειάζεσαι από μένα;" } as BL,
        a: { en: "Your services, hours, location, any credentials you want shown, and photos if you have them. I guide you through the rest.", el: "Τις υπηρεσίες σου, το ωράριο, την τοποθεσία, όποια πιστοποιητικά θες να προβληθούν και φωτογραφίες αν έχεις. Σε καθοδηγώ στα υπόλοιπα." } as BL,
      },
      {
        q: { en: "Do hosting and the domain cost extra?", el: "Το hosting και το domain κοστίζουν επιπλέον;" } as BL,
        a: { en: "Yes. They're never part of the build price; they're separate recurring monthly or yearly costs. You can pay them through me if you like, or directly to the providers. I set them up for you.", el: "Ναι. Δεν περιλαμβάνονται ποτέ στην τιμή κατασκευής· είναι ξεχωριστά, επαναλαμβανόμενα μηνιαία ή ετήσια κόστη. Μπορείς να τα πληρώνεις μέσω εμένα αν θέλεις, ή απευθείας στους παρόχους. Τα στήνω για σένα." } as BL,
      },
    ] as FAQ[],
  },
  {
    slug: "rentacar",
    seoTitle: {
      en: "Website for Rent-a-Car",
      el: "Ιστοσελίδα για Rent-a-Car",
    } as BL,
    icon: "◈",
    title: {
      en: "Website for Rent-a-Car",
      el: "Ιστοσελίδα για Rent-a-Car",
    } as BL,
    hook: {
      en: "Real-time availability, an online fleet catalogue, bookings with deposits, and an admin panel.",
      el: "Διαθεσιμότητα σε πραγματικό χρόνο, online κατάλογος στόλου, κρατήσεις με προκαταβολή και admin panel.",
    } as BL,
    points: {
      en: [
        "Real-time availability and online booking with deposits, instead of endless back-and-forth messages.",
        "Fleet, pricing, and terms laid out clearly, so customers reserve with confidence.",
        "Reaches travellers who book before they even land, and offers insurance, seats, and delivery at checkout.",
      ],
      el: [
        "Διαθεσιμότητα σε πραγματικό χρόνο και online κράτηση με προκαταβολή, αντί για ατελείωτα μηνύματα πέρα δώθε.",
        "Στόλος, τιμές και όροι ξεκάθαρα, για να κλείνει ο πελάτης με σιγουριά.",
        "Φτάνεις σε ταξιδιώτες που κλείνουν πριν καν προσγειωθούν, και προτείνεις ασφάλεια, παιδικά καθίσματα και παράδοση τη στιγμή της πληρωμής.",
      ],
    } as BLA,
    included: {
      en: [
        "Real-time availability and online booking",
        "A fleet catalogue with photos and pricing",
        "Deposit or full payment at checkout",
        "An admin panel to manage bookings and fleet",
        "GDPR-compliant by default",
      ],
      el: [
        "Διαθεσιμότητα σε πραγματικό χρόνο και online κράτηση",
        "Κατάλογος στόλου με φωτογραφίες και τιμές",
        "Προκαταβολή ή πλήρης πληρωμή στο ταμείο",
        "Admin panel για τη διαχείριση κρατήσεων και στόλου",
        "Συμβατό με το GDPR εξ ορισμού",
      ],
    } as BLA,
    faq: [
      {
        q: { en: "How long does a rental site take?", el: "Πόσο χρόνο θέλει ένα site ενοικιάσεων;" } as BL,
        a: { en: "A rental site with availability and an admin panel usually takes about 4 to 6 weeks, since the booking logic needs more care.", el: "Ένα site ενοικιάσεων με διαθεσιμότητα και admin panel θέλει συνήθως 4 με 6 εβδομάδες, καθώς η λογική των κρατήσεων χρειάζεται μεγαλύτερη προσοχή." } as BL,
      },
      {
        q: { en: "How do online payments and deposits work?", el: "Πώς λειτουργούν οι online πληρωμές και οι προκαταβολές;" } as BL,
        a: { en: "I connect a payment provider so deposits or full payments land straight in your account, and the transaction fees are close to zero.", el: "Συνδέω έναν πάροχο πληρωμών ώστε οι προκαταβολές ή οι πλήρεις πληρωμές να πηγαίνουν κατευθείαν στον λογαριασμό σου, και οι χρεώσεις συναλλαγών είναι σχεδόν μηδενικές." } as BL,
      },
      {
        q: { en: "What does it cost to build?", el: "Πόσο κοστίζει η κατασκευή;" } as BL,
        a: { en: "It depends on fleet size and features. After we talk I send a fixed quote before any work starts.", el: "Εξαρτάται από το μέγεθος του στόλου και τις λειτουργίες. Μετά την κουβέντα μας στέλνω σταθερή προσφορά πριν ξεκινήσει οποιαδήποτε δουλειά." } as BL,
      },
    ] as FAQ[],
  },
  {
    slug: "hotels",
    seoTitle: {
      en: "Website for Hotels",
      el: "Ιστοσελίδα για Ξενοδοχεία",
    } as BL,
    icon: "⌂",
    title: {
      en: "Website for Hotels & Short Stays",
      el: "Ιστοσελίδα για Ξενοδοχεία & Καταλύματα Βραχυπρόθεσμης Διαμονής",
    } as BL,
    hook: {
      en: "Room and suite pages, an availability calendar, direct booking or enquiries, and multilingual content.",
      el: "Σελίδες δωματίων και σουιτών, ημερολόγιο διαθεσιμότητας, απευθείας κράτηση ή αιτήματα και πολύγλωσσο περιεχόμενο.",
    } as BL,
    points: {
      en: [
        "Direct bookings that skip platform commissions and keep the guest relationship yours.",
        "Immersive photography and honest room detail that turn browsers into reservations.",
        "Multilingual pages and instant enquiries that reach international travellers and answer them fast.",
      ],
      el: [
        "Απευθείας κρατήσεις που παρακάμπτουν τις προμήθειες των πλατφορμών και κρατούν δική σου τη σχέση με τον επισκέπτη.",
        "Καθηλωτική φωτογραφία και ειλικρινείς λεπτομέρειες για τα δωμάτια, που μετατρέπουν τους επισκέπτες σε κρατήσεις.",
        "Πολύγλωσσες σελίδες και άμεσα αιτήματα που φτάνουν σε ταξιδιώτες απ' όλο τον κόσμο και τους απαντούν γρήγορα.",
      ],
    } as BLA,
    included: {
      en: [
        "A room and suite showcase with real detail",
        "Availability, enquiries, and direct booking",
        "Immersive photography and layout",
        "Multilingual pages for international guests",
        "GDPR-compliant by default",
      ],
      el: [
        "Παρουσίαση δωματίων και σουιτών με πραγματική λεπτομέρεια",
        "Διαθεσιμότητα, αιτήματα και απευθείας κράτηση",
        "Καθηλωτική φωτογραφία και διάταξη",
        "Πολύγλωσσες σελίδες για επισκέπτες από το εξωτερικό",
        "Συμβατό με το GDPR εξ ορισμού",
      ],
    } as BLA,
    faq: [
      {
        q: { en: "How long until launch?", el: "Σε πόσο καιρό γίνεται το launch;" } as BL,
        a: { en: "A hotel or short-stay site is usually ready in about 3 to 5 weeks, depending on the number of rooms and languages.", el: "Ένα site για ξενοδοχείο ή κατάλυμα είναι συνήθως έτοιμο σε περίπου 3 με 5 εβδομάδες, ανάλογα με τον αριθμό δωματίων και γλωσσών." } as BL,
      },
      {
        q: { en: "What do you need from me to start?", el: "Τι χρειάζεσαι από μένα για να ξεκινήσουμε;" } as BL,
        a: { en: "Room details and rates, good photos, and the languages you want. I take it from there.", el: "Στοιχεία και τιμές δωματίων, καλές φωτογραφίες και τις γλώσσες που θέλεις. Από εκεί και πέρα το αναλαμβάνω." } as BL,
      },
      {
        q: { en: "Who pays for hosting and the domain?", el: "Ποιος πληρώνει το hosting και το domain;" } as BL,
        a: { en: "You do, but you can pay through me if you prefer or directly to the providers. Either way it's a separate, recurring monthly or yearly charge, never part of the build price.", el: "Εσύ, αλλά μπορείς να πληρώνεις μέσω εμένα αν προτιμάς ή απευθείας στους παρόχους. Σε κάθε περίπτωση είναι ξεχωριστή, επαναλαμβανόμενη μηνιαία ή ετήσια χρέωση, ποτέ μέρος της τιμής κατασκευής." } as BL,
      },
    ] as FAQ[],
  },
  {
    slug: "automotive",
    seoTitle: {
      en: "Website for Car Dealerships",
      el: "Ιστοσελίδα για Πωλήσεις Αυτοκινήτων",
    } as BL,
    icon: "◎",
    title: {
      en: "Website for Automotive Sales",
      el: "Ιστοσελίδα για Πωλήσεις Αυτοκινήτων",
    } as BL,
    hook: {
      en: "A stock listing with full specs and pricing, an import-on-order request flow, and enquiries that arrive tied to a specific car.",
      el: "Κατάλογος οχημάτων με πλήρη χαρακτηριστικά και τιμές, ροή αιτήματος για εισαγωγή κατά παραγγελία και ερωτήματα που φτάνουν συνδεδεμένα με συγκεκριμένο όχημα.",
    } as BL,
    points: {
      en: [
        "Every car listed with photos, mileage, engine, and price, so buyers arrive already knowing what they came to see.",
        "An import request form that captures make, model, budget, and equipment, instead of the same questions over the phone every time.",
        "Stock you update yourself in minutes, so a sold car comes off the site before the next caller asks about it.",
      ],
      el: [
        "Κάθε αυτοκίνητο καταχωρημένο με φωτογραφίες, χιλιόμετρα, κινητήρα και τιμή, ώστε ο αγοραστής να έρχεται ξέροντας ήδη τι ήρθε να δει.",
        "Φόρμα αιτήματος εισαγωγής που καταγράφει μάρκα, μοντέλο, budget και εξοπλισμό, αντί για τις ίδιες ερωτήσεις στο τηλέφωνο κάθε φορά.",
        "Στοκ που ενημερώνεις μόνος σου σε λίγα λεπτά, ώστε ένα πουλημένο αυτοκίνητο να φεύγει από το site πριν ρωτήσει ο επόμενος.",
      ],
    } as BLA,
    included: {
      en: [
        "A stock listing with photos, specs, and pricing you update yourself",
        "An import-on-order request flow with make, model, budget, and equipment",
        "Enquiries that arrive tied to a specific vehicle",
        "Customs, registration, and delivery explained step by step",
        "GDPR-compliant by default",
      ],
      el: [
        "Κατάλογος οχημάτων με φωτογραφίες, χαρακτηριστικά και τιμές που ενημερώνεις μόνος σου",
        "Ροή αιτήματος για εισαγωγή κατά παραγγελία με μάρκα, μοντέλο, budget και εξοπλισμό",
        "Ερωτήματα που φτάνουν συνδεδεμένα με συγκεκριμένο όχημα",
        "Εκτελωνισμός, ταξινόμηση και παράδοση εξηγημένα βήμα βήμα",
        "Συμβατό με το GDPR εξ ορισμού",
      ],
    } as BLA,
    faq: [
      {
        q: { en: "How long does a dealership site take?", el: "Πόσο χρόνο θέλει ένα site για εμπορία αυτοκινήτων;" } as BL,
        a: { en: "Usually about 3 to 5 weeks, depending on the size of the stock and whether you want an import request flow on top of the listing.", el: "Συνήθως 3 με 5 εβδομάδες, ανάλογα με το μέγεθος του στοκ και το αν θέλεις και ροή αιτήματος εισαγωγής πέρα από τον κατάλογο." } as BL,
      },
      {
        q: { en: "How do I add or remove cars?", el: "Πώς προσθέτω ή αφαιρώ αυτοκίνητα;" } as BL,
        a: { en: "From a simple admin panel. You upload the photos, fill in the specs and price, and the car is live. Mark it sold and it comes off the site.", el: "Από ένα απλό admin panel. Ανεβάζεις τις φωτογραφίες, συμπληρώνεις χαρακτηριστικά και τιμή και το αυτοκίνητο μπαίνει online. Το σημειώνεις ως πουλημένο και φεύγει από το site." } as BL,
      },
      {
        q: { en: "Are hosting and the domain included?", el: "Περιλαμβάνονται το hosting και το domain;" } as BL,
        a: { en: "No, they're always separate from the build price. They're recurring monthly or yearly costs; you can pay them through me if you prefer, or directly to the providers. Either way I set everything up for you.", el: "Όχι, είναι πάντα ξεχωριστά από την τιμή κατασκευής. Είναι επαναλαμβανόμενα μηνιαία ή ετήσια κόστη· μπορείς να τα πληρώνεις μέσω εμένα αν προτιμάς, ή απευθείας στους παρόχους. Σε κάθε περίπτωση, τα στήνω όλα για σένα." } as BL,
      },
    ] as FAQ[],
  },
  {
    slug: "smarthome",
    seoTitle: {
      en: "Smart Home with Home Assistant",
      el: "Έξυπνο Σπίτι με Home Assistant",
    } as BL,
    icon: "⊡",
    title: {
      en: "Smart Home & Home Assistant",
      el: "Έξυπνο Σπίτι με Home Assistant",
    } as BL,
    hook: {
      en: "A fully local Home Assistant setup: lights, climate, cameras, and sensors on one private dashboard, with no cloud and no subscriptions.",
      el: "Μια πλήρως τοπική εγκατάσταση Home Assistant: φωτισμός, κλιματισμός, κάμερες και αισθητήρες σε ένα ιδιωτικό dashboard, χωρίς cloud και χωρίς συνδρομές.",
    } as BL,
    points: {
      en: [
        "Everything runs locally on your own hardware, so it responds instantly and keeps working even without internet.",
        "One private dashboard for lights, climate, security cameras, and sensors, reachable only over an encrypted local connection.",
        "No cloud, no subscriptions, and no data leaving your home.",
      ],
      el: [
        "Όλα τρέχουν τοπικά στον δικό σου εξοπλισμό, οπότε αποκρίνονται άμεσα και συνεχίζουν να λειτουργούν ακόμη και χωρίς internet.",
        "Ένα ιδιωτικό dashboard για φωτισμό, κλιματισμό, κάμερες ασφαλείας και αισθητήρες, προσβάσιμο μόνο μέσω κρυπτογραφημένης τοπικής σύνδεσης.",
        "Χωρίς cloud, χωρίς συνδρομές και χωρίς δεδομένα που φεύγουν από το σπίτι σου.",
      ],
    } as BLA,
    included: {
      en: [
        "A local Home Assistant hub on your own hardware",
        "Custom automations for lights, climate, and security",
        "One private, encrypted dashboard for phone and tablet",
        "Integration of the cameras, sensors, and devices you already own",
        "Private by design, with no data leaving your home",
      ],
      el: [
        "Ένα τοπικό hub Home Assistant στον δικό σου εξοπλισμό",
        "Προσαρμοσμένοι αυτοματισμοί για φωτισμό, κλιματισμό και ασφάλεια",
        "Ένα ιδιωτικό, κρυπτογραφημένο dashboard για κινητό και tablet",
        "Ενσωμάτωση των καμερών, αισθητήρων και συσκευών που ήδη έχεις",
        "Ιδιωτικό εξ ορισμού, χωρίς δεδομένα να φεύγουν από το σπίτι σου",
      ],
    } as BLA,
    faq: [
      {
        q: { en: "How long does an installation take?", el: "Πόσο χρόνο θέλει μια εγκατάσταση;" } as BL,
        a: { en: "It depends on the size of your home and the number of devices, but a typical setup is done within a few days to a couple of weeks.", el: "Εξαρτάται από το μέγεθος του σπιτιού και τον αριθμό των συσκευών, αλλά μια τυπική εγκατάσταση ολοκληρώνεται μέσα σε λίγες μέρες έως δυο εβδομάδες." } as BL,
      },
      {
        q: { en: "What hardware do I need?", el: "Τι εξοπλισμό χρειάζομαι;" } as BL,
        a: { en: "A small local hub, like a mini PC or a Raspberry Pi, plus whatever smart devices you want to control. For Zigbee devices you also need a Zigbee USB adapter, a small antenna that acts as the coordinator and runs through Zigbee2MQTT. I recommend what fits your home, and the hardware is a separate cost from my work.", el: "Ένα μικρό τοπικό hub, όπως ένα mini PC ή ένα Raspberry Pi, μαζί με όποιες έξυπνες συσκευές θες να ελέγχεις. Για συσκευές Zigbee χρειάζεται επίσης ένας προσαρμογέας Zigbee USB, μια μικρή κεραία που λειτουργεί ως coordinator και τρέχει μέσω Zigbee2MQTT. Προτείνω ό,τι ταιριάζει στο σπίτι σου, και ο εξοπλισμός είναι ξεχωριστό κόστος από τη δουλειά μου." } as BL,
      },
      {
        q: { en: "Do I need an electrician?", el: "Χρειάζομαι ηλεκτρολόγο;" } as BL,
        a: { en: "In most cases yes, some wiring needs a certified electrician. I can bring my own, or work alongside yours.", el: "Στις περισσότερες περιπτώσεις ναι, κάποιες εργασίες καλωδίωσης θέλουν πιστοποιημένο ηλεκτρολόγο. Μπορώ να φέρω δικό μου ηλεκτρολόγο, ή να συνεργαστώ με τον δικό σου." } as BL,
      },
      {
        q: { en: "Are there any monthly subscriptions?", el: "Υπάρχουν μηνιαίες συνδρομές;" } as BL,
        a: { en: "No. The system runs fully local, so there are no cloud fees or subscriptions. You own it outright.", el: "Όχι. Το σύστημα τρέχει πλήρως τοπικά, οπότε δεν υπάρχουν χρεώσεις cloud ή συνδρομές. Είναι εξ ολοκλήρου δικό σου." } as BL,
      },
    ] as FAQ[],
  },
];

/**
 * Service pages: what the studio sells, as opposed to the sector pages,
 * which describe who the client is. These carry the commercial-intent
 * queries ("κατασκευή ιστοσελίδων", "κατασκευή e-shop", "SEO"), which no
 * sector page targets.
 */
export const servicePages = [
  {
    slug: "websites",
    icon: "✦",
    seoTitle: {
      en: "Website Development",
      el: "Κατασκευή Ιστοσελίδων",
    } as BL,
    title: {
      en: "Website Development for Businesses in Greece",
      el: "Κατασκευή Ιστοσελίδων για Επιχειρήσεις στην Ελλάδα",
    } as BL,
    hook: {
      en: "A site built from scratch around your business, fast enough to rank, readable by search and AI engines, and yours to keep.",
      el: "Ιστοσελίδα χτισμένη από το μηδέν γύρω από την επιχείρησή σου, αρκετά γρήγορη για να ανέβει, αναγνώσιμη από μηχανές αναζήτησης και AI, και δική σου.",
    } as BL,
    points: {
      en: [
        "Built for your business rather than assembled from a theme, so nothing on the page is there because a template needed filling.",
        "Server-rendered HTML, so search crawlers and AI answer engines read your content without running a line of JavaScript.",
        "Greek and English on separate URLs when you serve both markets, each one indexable on its own instead of hidden behind a toggle.",
        "You own the code and the domain outright. No licence, no platform that can raise its rent, no rebuild needed to leave.",
      ],
      el: [
        "Χτισμένη για την επιχείρησή σου, όχι συναρμολογημένη από θέμα, ώστε τίποτα στη σελίδα να μην υπάρχει επειδή έπρεπε να γεμίσει ένα template.",
        "HTML που παράγεται στον server, ώστε οι crawlers και οι μηχανές απαντήσεων AI να διαβάζουν το περιεχόμενό σου χωρίς να εκτελέσουν JavaScript.",
        "Ελληνικά και αγγλικά σε ξεχωριστά URL όταν απευθύνεσαι και στις δύο αγορές, το καθένα ευρετηριάσιμο από μόνο του και όχι κρυμμένο πίσω από ένα κουμπί.",
        "Ο κώδικας και το domain είναι δικά σου. Χωρίς άδεια χρήσης, χωρίς πλατφόρμα που μπορεί να ανεβάσει το ενοίκιο, χωρίς ανακατασκευή για να φύγεις.",
      ],
    } as BLA,
    included: {
      en: [
        "A design made for your brand, mobile-first and tested down to phone width",
        "Greek and English versions on their own URLs, with hreflang, when you need both",
        "Sitemap, robots.txt and structured data set up from the first day",
        "A contact or quote form with spam and rate-limit protection",
        "GDPR cookie consent and a privacy policy that matches what the site actually does",
        "Google Search Console set up and the sitemap submitted",
        "WCAG 2.2 AA accessibility as a baseline, not an extra",
        "Lifetime support for the site's security and functionality",
      ],
      el: [
        "Σχεδιασμός φτιαγμένος για τη δική σου επωνυμία, mobile-first και δοκιμασμένος μέχρι το πλάτος κινητού",
        "Ελληνική και αγγλική έκδοση σε δικά τους URL, με hreflang, όπου χρειάζεται",
        "Sitemap, robots.txt και structured data από την πρώτη μέρα",
        "Φόρμα επικοινωνίας ή προσφοράς με προστασία από spam και rate limiting",
        "Συγκατάθεση cookies κατά GDPR και πολιτική απορρήτου που αντιστοιχεί σε όσα πραγματικά κάνει το site",
        "Ρύθμιση Google Search Console και υποβολή του sitemap",
        "Προσβασιμότητα WCAG 2.2 AA ως βάση, όχι ως έξτρα",
        "Υποστήριξη εφ' όρου ζωής για την ασφάλεια και τη λειτουργία του site",
      ],
    } as BLA,
    relatedSectors: ["food", "health", "hotels", "artists"],
    faq: [
      {
        q: { en: "How long does a website take?", el: "Πόσο καιρό παίρνει μια ιστοσελίδα;" } as BL,
        a: { en: "Most business sites are ready in 2 to 4 weeks once I have your content. A larger site with a shop, a booking flow or two languages usually runs 4 to 8 weeks. The slow part is almost never the code, it's waiting on text and photos.", el: "Τα περισσότερα εταιρικά sites είναι έτοιμα σε 2 με 4 εβδομάδες μόλις έχω το περιεχόμενό σου. Ένα μεγαλύτερο site με κατάστημα, ροή κρατήσεων ή δύο γλώσσες θέλει συνήθως 4 με 8 εβδομάδες. Το αργό κομμάτι σχεδόν ποτέ δεν είναι ο κώδικας, είναι η αναμονή για κείμενα και φωτογραφίες." } as BL,
      },
      {
        q: { en: "Do I own the site when it's done?", el: "Μου ανήκει το site όταν ολοκληρωθεί;" } as BL,
        a: { en: "Yes. The code and the domain are yours, and you can take both anywhere. Nothing is licensed to you and nothing stops working if we part ways.", el: "Ναι. Ο κώδικας και το domain είναι δικά σου και μπορείς να τα πάρεις οπουδήποτε. Τίποτα δεν σου παραχωρείται με άδεια και τίποτα δεν σταματά να λειτουργεί αν χωρίσουν οι δρόμοι μας." } as BL,
      },
      {
        q: { en: "Is WordPress an option?", el: "Είναι επιλογή το WordPress;" } as BL,
        a: { en: "I don't build on it. It carries plugin and update risk that a small business ends up paying for in maintenance, and it is slower out of the box than a site that ships plain HTML. If you already have a WordPress site, I can rebuild it and keep your URLs so you don't lose rankings.", el: "Δεν χτίζω πάνω σε αυτό. Κουβαλά ρίσκο από plugins και ενημερώσεις που μια μικρή επιχείρηση τελικά το πληρώνει σε συντήρηση, και είναι πιο αργό εξ ορισμού από ένα site που στέλνει σκέτο HTML. Αν έχεις ήδη WordPress, μπορώ να το ξαναχτίσω κρατώντας τα URL σου ώστε να μη χάσεις θέσεις." } as BL,
      },
      {
        q: { en: "Are hosting and the domain included?", el: "Περιλαμβάνονται το hosting και το domain;" } as BL,
        a: { en: "No, they're always separate from the build price, because they're recurring costs rather than one-off ones. You can pay them through me or directly to the providers. Either way I set everything up.", el: "Όχι, είναι πάντα ξεχωριστά από την τιμή κατασκευής, γιατί είναι επαναλαμβανόμενα και όχι εφάπαξ κόστη. Μπορείς να τα πληρώνεις μέσω εμένα ή απευθείας στους παρόχους. Σε κάθε περίπτωση τα στήνω εγώ." } as BL,
      },
    ] as FAQ[],
  },
  {
    slug: "eshop",
    icon: "◉",
    seoTitle: {
      en: "E-shop Development",
      el: "Κατασκευή E-shop",
    } as BL,
    title: {
      en: "E-shop and Online Store Development",
      el: "Κατασκευή E-shop και Ηλεκτρονικού Καταστήματος",
    } as BL,
    hook: {
      en: "An online shop that takes card payments, works out shipping, and keeps every euro of the sale except the card fee.",
      el: "Ηλεκτρονικό κατάστημα που δέχεται πληρωμές με κάρτα, υπολογίζει τα μεταφορικά και κρατά κάθε ευρώ της πώλησης εκτός από την προμήθεια της κάρτας.",
    } as BL,
    points: {
      en: [
        "No commission per sale. You pay your payment provider's card fee and nothing to a platform on top of it.",
        "Shipping cost worked out from weight and destination at checkout, instead of a flat guess that loses money on half the orders.",
        "Prices set on the server, so a total can't be tampered with on the way to checkout.",
        "Stock that updates as orders come in, so you stop selling what you no longer have.",
      ],
      el: [
        "Καμία προμήθεια ανά πώληση. Πληρώνεις τη χρέωση κάρτας του παρόχου πληρωμών και τίποτα επιπλέον σε πλατφόρμα.",
        "Κόστος αποστολής υπολογισμένο από βάρος και προορισμό στο ταμείο, αντί για μια σταθερή εκτίμηση που χάνει χρήματα στις μισές παραγγελίες.",
        "Οι τιμές ορίζονται στον server, ώστε ένα σύνολο να μην μπορεί να αλλοιωθεί στον δρόμο προς το ταμείο.",
        "Απόθεμα που ενημερώνεται καθώς έρχονται παραγγελίες, ώστε να σταματάς να πουλάς ό,τι δεν έχεις πια.",
      ],
    } as BLA,
    included: {
      en: [
        "A product catalogue you update yourself, with variants and photos",
        "Cart and checkout with card payments through a provider that pays you directly",
        "Shipping rules by weight, destination and free-shipping threshold",
        "Order confirmation emails to you and to the customer",
        "Stock tracking that stops overselling",
        "Verified payment webhooks, so an order is only marked paid when the bank says so",
        "GDPR-compliant checkout and cookie consent",
        "Lifetime support for the shop's security and functionality",
      ],
      el: [
        "Κατάλογος προϊόντων που ενημερώνεις μόνος σου, με παραλλαγές και φωτογραφίες",
        "Καλάθι και ταμείο με πληρωμές κάρτας μέσω παρόχου που σε πληρώνει απευθείας",
        "Κανόνες αποστολής ανά βάρος, προορισμό και όριο δωρεάν μεταφορικών",
        "Email επιβεβαίωσης παραγγελίας σε εσένα και στον πελάτη",
        "Παρακολούθηση αποθέματος που σταματά τις υπερπωλήσεις",
        "Επαληθευμένα webhooks πληρωμών, ώστε μια παραγγελία να μαρκάρεται πληρωμένη μόνο όταν το πει η τράπεζα",
        "Ταμείο και συγκατάθεση cookies συμβατά με GDPR",
        "Υποστήριξη εφ' όρου ζωής για την ασφάλεια και τη λειτουργία του καταστήματος",
      ],
    } as BLA,
    relatedSectors: ["fashion", "artists", "food", "automotive"],
    faq: [
      {
        q: { en: "Why not Shopify or WooCommerce?", el: "Γιατί όχι Shopify ή WooCommerce;" } as BL,
        a: { en: "Both work, and for some shops they're the right answer. The tradeoff is a monthly fee plus, on some plans, a cut of every sale, and a checkout you can only change as far as the platform allows. A custom shop costs more up front and nothing per sale after that. If your volume is low and you want to start tomorrow, I'll tell you to use a platform.", el: "Και τα δύο δουλεύουν, και για κάποια καταστήματα είναι η σωστή απάντηση. Το αντίτιμο είναι μια μηνιαία χρέωση συν, σε ορισμένα πακέτα, ένα ποσοστό κάθε πώλησης, και ένα ταμείο που αλλάζεις μόνο όσο επιτρέπει η πλατφόρμα. Ένα custom κατάστημα κοστίζει περισσότερο στην αρχή και τίποτα ανά πώληση μετά. Αν ο τζίρος σου είναι μικρός και θες να ξεκινήσεις αύριο, θα σου πω να πας σε πλατφόρμα." } as BL,
      },
      {
        q: { en: "How do payments work in Greece?", el: "Πώς λειτουργούν οι πληρωμές στην Ελλάδα;" } as BL,
        a: { en: "I connect a payment provider so card payments land straight in your business account. You keep the merchant relationship and I never touch the money. Cash on delivery and bank transfer can sit alongside cards if your customers expect them.", el: "Συνδέω πάροχο πληρωμών ώστε οι πληρωμές με κάρτα να πηγαίνουν κατευθείαν στον επαγγελματικό σου λογαριασμό. Η σχέση με τον πάροχο είναι δική σου και εγώ δεν αγγίζω ποτέ τα χρήματα. Η αντικαταβολή και η τραπεζική κατάθεση μπορούν να συνυπάρχουν με τις κάρτες αν το περιμένουν οι πελάτες σου." } as BL,
      },
      {
        q: { en: "Can I move my existing shop over?", el: "Μπορώ να μεταφέρω το υπάρχον κατάστημά μου;" } as BL,
        a: { en: "Yes. Products and customers can be imported, and the old product URLs get redirected to the new ones so the rankings and links you've already earned follow you across.", el: "Ναι. Τα προϊόντα και οι πελάτες μπορούν να εισαχθούν, και τα παλιά URL προϊόντων ανακατευθύνονται στα νέα ώστε οι θέσεις και οι σύνδεσμοι που έχεις ήδη κερδίσει να σε ακολουθήσουν." } as BL,
      },
      {
        q: { en: "Is it hard to add products myself?", el: "Είναι δύσκολο να προσθέτω προϊόντα μόνος μου;" } as BL,
        a: { en: "No. You get an admin area where adding a product is a form: name, price, photos, stock. If you can post to Instagram you can run the shop.", el: "Όχι. Έχεις περιοχή διαχείρισης όπου η προσθήκη προϊόντος είναι μια φόρμα: όνομα, τιμή, φωτογραφίες, απόθεμα. Αν μπορείς να ανεβάσεις κάτι στο Instagram, μπορείς να διαχειριστείς το κατάστημα." } as BL,
      },
    ] as FAQ[],
  },
  {
    slug: "seo",
    icon: "◈",
    seoTitle: {
      en: "SEO and Local Search",
      el: "SEO και Τοπική Αναζήτηση",
    } as BL,
    title: {
      en: "SEO, Local Search and AI Answer Engines",
      el: "SEO, Τοπική Αναζήτηση και Μηχανές Απαντήσεων AI",
    } as BL,
    hook: {
      en: "Getting found by Google and by the AI assistants people now ask instead, which mostly read raw HTML and structured data.",
      el: "Να σε βρίσκουν το Google και οι βοηθοί AI που πλέον ρωτούν οι άνθρωποι, οι οποίοι κυρίως διαβάζουν σκέτο HTML και structured data.",
    } as BL,
    points: {
      en: [
        "Most AI crawlers do not execute JavaScript. If your content only appears after the page loads, they never see it.",
        "Structured data tells a search engine what your business is, not just what words are on the page.",
        "A bilingual site needs each language on its own URL with hreflang, or one of them is effectively invisible.",
        "Local intent is won with an accurate Google Business Profile and consistent details, not with keywords stuffed into a page.",
      ],
      el: [
        "Οι περισσότεροι crawlers AI δεν εκτελούν JavaScript. Αν το περιεχόμενό σου εμφανίζεται μόνο αφού φορτώσει η σελίδα, δεν το βλέπουν ποτέ.",
        "Τα structured data λένε στη μηχανή αναζήτησης τι είναι η επιχείρησή σου, όχι απλώς ποιες λέξεις υπάρχουν στη σελίδα.",
        "Ένα δίγλωσσο site χρειάζεται κάθε γλώσσα σε δικό της URL με hreflang, αλλιώς η μία είναι ουσιαστικά αόρατη.",
        "Η τοπική πρόθεση κερδίζεται με σωστό προφίλ Google Business και συνεπή στοιχεία, όχι με λέξεις-κλειδιά στοιβαγμένες σε μια σελίδα.",
      ],
    } as BLA,
    included: {
      en: [
        "An audit of what is actually indexed today, read from Search Console rather than guessed",
        "Structured data for your business type, plus FAQ schema where you have real questions",
        "Per-page titles and descriptions written for search intent in your market's language",
        "Sitemap, robots.txt, canonical tags and hreflang where the site is bilingual",
        "Core Web Vitals brought into the green, measured on the production build",
        "Internal linking so your weakest pages have more than one way in",
        "Google Business Profile guidance for local search",
        "A written report of what changed and what is worth watching",
      ],
      el: [
        "Έλεγχος του τι είναι πραγματικά ευρετηριασμένο σήμερα, διαβασμένος από το Search Console και όχι υποθετικός",
        "Structured data για τον τύπο της επιχείρησής σου, συν FAQ schema όπου υπάρχουν πραγματικές ερωτήσεις",
        "Τίτλοι και περιγραφές ανά σελίδα, γραμμένοι για την πρόθεση αναζήτησης στη γλώσσα της αγοράς σου",
        "Sitemap, robots.txt, canonical tags και hreflang όπου το site είναι δίγλωσσο",
        "Core Web Vitals στο πράσινο, μετρημένα στο production build",
        "Εσωτερική διασύνδεση ώστε οι πιο αδύναμες σελίδες σου να έχουν πάνω από έναν δρόμο προς τα μέσα",
        "Καθοδήγηση για το προφίλ Google Business και την τοπική αναζήτηση",
        "Γραπτή αναφορά για το τι άλλαξε και τι αξίζει να παρακολουθείς",
      ],
    } as BLA,
    relatedSectors: ["rentacar", "hotels", "health", "food"],
    faq: [
      {
        q: { en: "How long until I see results?", el: "Σε πόσο καιρό θα δω αποτελέσματα;" } as BL,
        a: { en: "Technical fixes show up in weeks. Ranking for competitive terms takes months, and on a new domain it takes longer still, because age and links matter and neither can be bought honestly. Anyone promising page one by a date is guessing.", el: "Οι τεχνικές διορθώσεις φαίνονται σε εβδομάδες. Η κατάταξη σε ανταγωνιστικούς όρους θέλει μήνες, και σε νέο domain θέλει ακόμη περισσότερο, γιατί μετράνε η ηλικία και οι σύνδεσμοι και κανένα από τα δύο δεν αγοράζεται τίμια. Όποιος υπόσχεται πρώτη σελίδα σε συγκεκριμένη ημερομηνία μαντεύει." } as BL,
      },
      {
        q: { en: "Can you guarantee first place?", el: "Μπορείς να εγγυηθείς την πρώτη θέση;" } as BL,
        a: { en: "No, and nobody can. Google's ranking is not something a developer controls. What I can do is make sure nothing on your side is blocking you, and that everything a search engine needs is present and correct.", el: "Όχι, και κανείς δεν μπορεί. Η κατάταξη του Google δεν είναι κάτι που ελέγχει ένας προγραμματιστής. Αυτό που μπορώ να κάνω είναι να βεβαιωθώ ότι τίποτα από τη δική σου πλευρά δεν σε εμποδίζει και ότι ό,τι χρειάζεται μια μηχανή αναζήτησης υπάρχει και είναι σωστό." } as BL,
      },
      {
        q: { en: "Can you audit a site you didn't build?", el: "Μπορείς να ελέγξεις site που δεν έφτιαξες εσύ;" } as BL,
        a: { en: "Yes, and it's often the most useful thing I do. I read your real Search Console data, check which pages are indexed and which are not, and report the gaps before changing anything.", el: "Ναι, και συχνά είναι το πιο χρήσιμο πράγμα που κάνω. Διαβάζω τα πραγματικά δεδομένα του Search Console σου, ελέγχω ποιες σελίδες είναι ευρετηριασμένες και ποιες όχι, και αναφέρω τα κενά πριν αλλάξω οτιδήποτε." } as BL,
      },
      {
        q: { en: "Do I need to keep paying monthly?", el: "Χρειάζεται να πληρώνω κάθε μήνα;" } as BL,
        a: { en: "Not for the technical work: that's done once and stays done. A monthly arrangement only makes sense if you want ongoing content and reporting, and I'll say so plainly rather than sell you a retainer you don't need.", el: "Όχι για την τεχνική δουλειά: γίνεται μία φορά και μένει. Μηνιαία συνεργασία έχει νόημα μόνο αν θέλεις συνεχή παραγωγή περιεχομένου και αναφορές, και θα στο πω ευθέως αντί να σου πουλήσω πάγιο που δεν χρειάζεσαι." } as BL,
      },
    ] as FAQ[],
  },
  {
    slug: "booking-systems",
    icon: "◈",
    seoTitle: {
      en: "Booking and CRM Systems",
      el: "Συστήματα Κρατήσεων και CRM",
    } as BL,
    title: {
      en: "Booking, Reservation and CRM Systems",
      el: "Συστήματα Κρατήσεων, Ραντεβού και CRM",
    } as BL,
    hook: {
      en: "Take bookings around the clock, with deposits when you want them, and pay no commission on a single one.",
      el: "Δέξου κρατήσεις όλο το εικοσιτετράωρο, με προκαταβολή όποτε τη θέλεις, χωρίς προμήθεια σε καμία από αυτές.",
    } as BL,
    points: {
      en: [
        "No commission per booking. The portals take a cut of every reservation; your own system takes none.",
        "Deposits collected online when a no-show actually costs you something.",
        "Availability that reflects how you really work: turnaround times, staff, seasons, minimum stays.",
        "Every booking checked on the server, so nobody can book a slot that isn't free by editing the request.",
      ],
      el: [
        "Καμία προμήθεια ανά κράτηση. Οι πλατφόρμες κρατούν ποσοστό από κάθε κράτηση· το δικό σου σύστημα δεν κρατά τίποτα.",
        "Προκαταβολές online όταν μια ακύρωση σου κοστίζει πραγματικά.",
        "Διαθεσιμότητα που αντικατοπτρίζει το πώς δουλεύεις στ' αλήθεια: χρόνοι προετοιμασίας, προσωπικό, σεζόν, ελάχιστες διανυκτερεύσεις.",
        "Κάθε κράτηση ελέγχεται στον server, ώστε κανείς να μην μπορεί να κλείσει θέση που δεν είναι ελεύθερη αλλάζοντας το αίτημα.",
      ],
    } as BLA,
    included: {
      en: [
        "A booking flow shaped around your actual availability rules",
        "Online deposits or full prepayment, paid straight into your account",
        "Confirmation and reminder emails to the customer and to you",
        "An admin view of what's booked, with the ability to block dates and edit bookings",
        "Double-booking prevented in the database, not just in the interface",
        "Customer records kept so repeat guests don't retype everything",
        "GDPR-compliant data handling with access locked to your account",
        "Lifetime support for the system's security and functionality",
      ],
      el: [
        "Ροή κρατήσεων διαμορφωμένη γύρω από τους πραγματικούς σου κανόνες διαθεσιμότητας",
        "Προκαταβολές ή πλήρης προπληρωμή online, κατευθείαν στον λογαριασμό σου",
        "Email επιβεβαίωσης και υπενθύμισης στον πελάτη και σε εσένα",
        "Περιβάλλον διαχείρισης με ό,τι έχει κλειστεί, δυνατότητα κλειδώματος ημερομηνιών και επεξεργασίας κρατήσεων",
        "Αποτροπή διπλοκράτησης στη βάση δεδομένων, όχι μόνο στη διεπαφή",
        "Καρτέλες πελατών ώστε οι επαναλαμβανόμενοι επισκέπτες να μην ξαναγράφουν τα πάντα",
        "Διαχείριση δεδομένων κατά GDPR με πρόσβαση κλειδωμένη στον λογαριασμό σου",
        "Υποστήριξη εφ' όρου ζωής για την ασφάλεια και τη λειτουργία του συστήματος",
      ],
    } as BLA,
    relatedSectors: ["rentacar", "hotels", "health", "food"],
    faq: [
      {
        q: { en: "Will this replace Booking.com or the portals?", el: "Θα αντικαταστήσει το Booking.com ή τις πλατφόρμες;" } as BL,
        a: { en: "Not straight away, and I wouldn't advise cutting them off. The point is to shift the guests who already know you onto a direct booking that costs you no commission, while the portals keep bringing new ones.", el: "Όχι αμέσως, και δεν θα σου πρότεινα να τις κόψεις. Το ζητούμενο είναι να μετακινήσεις τους επισκέπτες που ήδη σε ξέρουν σε απευθείας κράτηση που δεν σου κοστίζει προμήθεια, ενώ οι πλατφόρμες συνεχίζουν να φέρνουν καινούργιους." } as BL,
      },
      {
        q: { en: "Can it sync with a calendar I already use?", el: "Μπορεί να συγχρονιστεί με ημερολόγιο που ήδη χρησιμοποιώ;" } as BL,
        a: { en: "Usually yes. Most calendars and channel managers speak a common format, so dates blocked in one place can show as blocked in the other. I'll check yours specifically before promising it.", el: "Συνήθως ναι. Τα περισσότερα ημερολόγια και channel managers μιλούν μια κοινή μορφή, οπότε ημερομηνίες κλειδωμένες στο ένα μπορούν να εμφανίζονται κλειδωμένες και στο άλλο. Θα ελέγξω το δικό σου συγκεκριμένα πριν το υποσχεθώ." } as BL,
      },
      {
        q: { en: "What happens with cancellations?", el: "Τι γίνεται με τις ακυρώσεις;" } as BL,
        a: { en: "You set the policy and the system enforces it: a window in which a deposit is refundable, and what happens after it. The customer sees the terms before paying, which is both fairer and required.", el: "Ορίζεις εσύ την πολιτική και το σύστημα την εφαρμόζει: ένα διάστημα στο οποίο η προκαταβολή επιστρέφεται και τι ισχύει μετά. Ο πελάτης βλέπει τους όρους πριν πληρώσει, κάτι που είναι και δικαιότερο και υποχρεωτικό." } as BL,
      },
      {
        q: { en: "Can staff use it without training?", el: "Μπορεί το προσωπικό να το χρησιμοποιεί χωρίς εκπαίδευση;" } as BL,
        a: { en: "That's the intent. The admin side is built around the few things you do every day, not around every option that could exist. I walk you through it once at handover and stay reachable after.", el: "Αυτός είναι ο σκοπός. Η πλευρά διαχείρισης χτίζεται γύρω από τα λίγα πράγματα που κάνεις κάθε μέρα, όχι γύρω από κάθε πιθανή επιλογή. Σου το δείχνω μία φορά στην παράδοση και παραμένω διαθέσιμος μετά." } as BL,
      },
    ] as FAQ[],
  },
  {
    slug: "ai-automation",
    icon: "⊡",
    seoTitle: {
      en: "AI Automations",
      el: "Αυτοματισμοί AI",
    } as BL,
    title: {
      en: "AI Receptionists and Business Automations",
      el: "AI Ρεσεψιονίστ και Αυτοματισμοί Επιχείρησης",
    } as BL,
    hook: {
      en: "An assistant that answers the same twenty questions at midnight, in Greek or English, and hands over a booking when the answer is yes.",
      el: "Ένας βοηθός που απαντά στις ίδιες είκοσι ερωτήσεις τα μεσάνυχτα, στα ελληνικά ή στα αγγλικά, και παραδίδει την κράτηση όταν η απάντηση είναι ναι.",
    } as BL,
    points: {
      en: [
        "Most enquiries are the same handful of questions. Answering them automatically buys back the hours you spend retyping them.",
        "Grounded in your real information, so it quotes your hours, your prices and your policies rather than inventing them.",
        "Hands off to a human or a booking form the moment it is out of its depth, instead of guessing.",
        "Spend is capped per user and per session, so an abusive loop cannot turn into a runaway bill.",
      ],
      el: [
        "Τα περισσότερα ερωτήματα είναι οι ίδιες λίγες ερωτήσεις. Η αυτόματη απάντησή τους σου επιστρέφει τις ώρες που ξαναγράφεις τα ίδια.",
        "Στηρίζεται στις πραγματικές σου πληροφορίες, ώστε να λέει το ωράριό σου, τις τιμές σου και τους όρους σου αντί να τα επινοεί.",
        "Παραδίδει σε άνθρωπο ή σε φόρμα κράτησης μόλις ξεπεραστεί, αντί να μαντέψει.",
        "Η δαπάνη έχει όριο ανά χρήστη και ανά συνεδρία, ώστε ένας κακόβουλος βρόχος να μη γίνει ανεξέλεγκτος λογαριασμός.",
      ],
    } as BLA,
    included: {
      en: [
        "An assistant grounded in your hours, prices, policies and services",
        "Greek and English, switching to whichever the visitor writes in",
        "Handover to a booking flow, a form or a phone number when it can't finish the job",
        "Per-user and per-session usage caps so costs stay predictable",
        "User input treated as untrusted, so a visitor can't talk it into ignoring its instructions",
        "A log of what was asked and answered, so you can see what customers actually want",
        "No customer data used to train anyone's model",
        "Lifetime support for the automation's security and functionality",
      ],
      el: [
        "Βοηθός βασισμένος στο ωράριο, τις τιμές, τους όρους και τις υπηρεσίες σου",
        "Ελληνικά και αγγλικά, με εναλλαγή σε όποια γλώσσα γράφει ο επισκέπτης",
        "Παράδοση σε ροή κράτησης, φόρμα ή τηλέφωνο όταν δεν μπορεί να ολοκληρώσει",
        "Όρια χρήσης ανά χρήστη και ανά συνεδρία ώστε το κόστος να παραμένει προβλέψιμο",
        "Η είσοδος του χρήστη αντιμετωπίζεται ως μη έμπιστη, ώστε ένας επισκέπτης να μην μπορεί να το πείσει να αγνοήσει τις οδηγίες του",
        "Καταγραφή του τι ρωτήθηκε και τι απαντήθηκε, ώστε να βλέπεις τι θέλουν πραγματικά οι πελάτες",
        "Κανένα δεδομένο πελάτη δεν χρησιμοποιείται για εκπαίδευση μοντέλου",
        "Υποστήριξη εφ' όρου ζωής για την ασφάλεια και τη λειτουργία του αυτοματισμού",
      ],
    } as BLA,
    relatedSectors: ["rentacar", "hotels", "health", "automotive"],
    faq: [
      {
        q: { en: "What stops it from making things up?", el: "Τι το εμποδίζει να λέει ανακρίβειες;" } as BL,
        a: { en: "It answers from your own information rather than from general knowledge, and it is built to say it doesn't know and pass you the enquiry instead of filling the gap. No system is perfect at this, which is why the handover matters more than the cleverness.", el: "Απαντά από τις δικές σου πληροφορίες και όχι από γενική γνώση, και είναι φτιαγμένο να λέει ότι δεν ξέρει και να σου προωθεί το ερώτημα αντί να καλύψει το κενό. Κανένα σύστημα δεν είναι τέλειο σε αυτό, γι' αυτό η παράδοση μετράει περισσότερο από την ευφυΐα." } as BL,
      },
      {
        q: { en: "Could it cost me a fortune in usage?", el: "Μπορεί να μου κοστίσει μια περιουσία σε χρήση;" } as BL,
        a: { en: "Not without you deciding to raise the ceiling. Usage is capped per visitor and per session, so the worst case is that the assistant stops answering, not that you get an unexpected invoice.", el: "Όχι χωρίς να αποφασίσεις εσύ να ανεβάσεις το όριο. Η χρήση έχει πλαφόν ανά επισκέπτη και ανά συνεδρία, οπότε η χειρότερη περίπτωση είναι να σταματήσει να απαντά ο βοηθός, όχι να σου έρθει απρόσμενος λογαριασμός." } as BL,
      },
      {
        q: { en: "Does it replace answering the phone?", el: "Αντικαθιστά το να σηκώνω το τηλέφωνο;" } as BL,
        a: { en: "It replaces the repetitive part of it. The calls worth your voice still reach you, and the assistant absorbs the ones asking whether you're open on Sunday.", el: "Αντικαθιστά το επαναλαμβανόμενο κομμάτι του. Οι κλήσεις που αξίζουν τη φωνή σου φτάνουν ακόμη σε εσένα, και ο βοηθός απορροφά εκείνες που ρωτούν αν είσαι ανοιχτά την Κυριακή." } as BL,
      },
      {
        q: { en: "Where does the conversation data go?", el: "Πού πηγαίνουν τα δεδομένα των συνομιλιών;" } as BL,
        a: { en: "Into your own logs, so you can read them. It isn't used to train a model, and the privacy policy on your site says so in plain terms, which GDPR requires you to be able to show.", el: "Στα δικά σου αρχεία καταγραφής, ώστε να μπορείς να τα διαβάσεις. Δεν χρησιμοποιούνται για εκπαίδευση μοντέλου, και η πολιτική απορρήτου στο site σου το λέει καθαρά, κάτι που ο GDPR απαιτεί να μπορείς να αποδείξεις." } as BL,
      },
    ] as FAQ[],
  },
];

/**
 * Case studies for the live client sites. Deliberately no invented
 * business metrics: every claim here is something verifiable by opening the
 * site or reading its HTML, because a fabricated conversion figure is worth
 * less than nothing the moment a prospect checks it.
 */
export type CaseStudy = {
  slug: string;
  client: string;
  projectTitle: string;
  seoTitle: BL;
  title: BL;
  /** Absent for work outside the eight sectors. */
  sector?: string;
  service: string;
  /** Absent for a build with nothing public to open. */
  live?: string;
  /** Set only while a build is unfinished, and shown as a badge. */
  status?: BL;
  /** Rendered by its own component instead of the standard case study layout. */
  bespoke?: boolean;
  /** The client's own mark, trimmed to its alpha bounding box. */
  logo?: string;
  summary: BL;
  challenge?: BL;
  approach?: BLA;
  outcome?: BLA;
  /** Portfolio boards from src/assets/studies/<lang>/, by path without extension. */
  boards?: { image: string; alt: BL; caption: BL }[];
  stack: string[];
  /** Base name of the screenshots in src/assets/work. */
  image: string;
  /**
   * A clip of the live site in place of the desktop screenshot: public/work/<src>.webm/.mp4 ("{lang}" in <src> picks a per-language render),
   * with <src>.webp as the poster. `once` plays a single time and rests on its last frame.
   * `mobile` does the same for the phone frame, in place of the phone screenshot.
   */
  clip?: { src: string; width: number; height: number; once?: boolean; mobile?: { src: string; width: number; height: number } };
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "international-rentals",
    client: "International Rentals",
    projectTitle: "International Rentals Fleet Operations",
    seoTitle: {
      en: "International Rentals, Fleet Operations App",
      el: "International Rentals, Εφαρμογή Διαχείρισης Στόλου",
    } as BL,
    title: {
      en: "Fleet operations, off paper",
      el: "Διαχείριση στόλου, χωρίς χαρτί",
    } as BL,
    sector: "rentacar",
    service: "booking-systems",
    status: { en: "In development", el: "Σε εξέλιξη" } as BL,
    bespoke: true,
    summary: {
      en: "A Greek rent-a-car company runs roughly 100 cars through reps stationed at hotel desks. Availability, prices, contracts and cash all live on paper and in phone calls. This is the operations platform replacing that, end to end.",
      el: "Ελληνική εταιρεία rent-a-car κινεί περίπου 100 αυτοκίνητα μέσα από αντιπροσώπους σε ξενοδοχεία. Η διαθεσιμότητα, οι τιμές, τα συμφωνητικά και τα μετρητά ζουν σε χαρτί και σε τηλεφωνήματα. Αυτή είναι η πλατφόρμα που τα αντικαθιστά, από άκρη σε άκρη.",
    } as BL,
    logo: "/logos/international.webp",
    stack: ["Next.js", "TypeScript", "Postgres RLS", "Android TWA", "Bilingual"],
    image: "international",
    clip: { src: "/work/international-fleet-{lang}", width: 1600, height: 1000, once: true, mobile: { src: "/work/international-fleet-mobile-{lang}", width: 780, height: 1732 } },
  },
  {
    slug: "olympus-marathon",
    client: "Olympus Marathon",
    projectTitle: "Olympus Marathon Registration Platform",
    seoTitle: {
      en: "Olympus Marathon, Race Registration Platform",
      el: "Olympus Marathon, Πλατφόρμα Εγγραφών",
    } as BL,
    title: {
      en: "Seven races, one place to enter them",
      el: "Επτά αγώνες, ένα σημείο για να δηλώσεις",
    } as BL,
    service: "booking-systems",
    live: "https://www.olympus-marathon.com/",
    bespoke: true,
    summary: {
      en: "The Olympus Marathon organises seven mountain races in Litochoro, at the foot of Mount Olympus. This is the new site and registration platform, live since December 2026 in place of the old one: entries and payment, the secretariat's admin, results, an athlete registry going back to 2004 and finisher certificates, Greek first with English alongside.",
      el: "Το Olympus Marathon διοργανώνει επτά ορεινούς αγώνες στο Λιτόχωρο, στους πρόποδες του Ολύμπου. Αυτή είναι η νέα ιστοσελίδα και πλατφόρμα εγγραφών, σε λειτουργία από τον Δεκέμβριο του 2026 στη θέση της παλιάς: δηλώσεις και πληρωμές, η διαχείριση της γραμματείας, αποτελέσματα, μητρώο αθλητών από το 2004 και πιστοποιητικά τερματισμού, ελληνικά πρώτα και αγγλικά δίπλα.",
    } as BL,
    stack: ["Astro", "Supabase Postgres", "Piraeus e-POS", "myDATA", "Bilingual"],
    image: "olympus-app",
    clip: { src: "/work/olympus-hero-{lang}", width: 1600, height: 1000, once: true, mobile: { src: "/work/olympus-hero-mobile-{lang}", width: 780, height: 1688 } },
  },
  {
    slug: "divine-forest",
    client: "Divine Forest",
    projectTitle: "Divine Forest",
    seoTitle: {
      en: "Divine Forest, Villa Booking Website",
      el: "Divine Forest, Ιστοσελίδα Κρατήσεων για Βίλες",
    } as BL,
    title: {
      en: "Four villas, booked direct",
      el: "Τέσσερις βίλες, κράτηση χωρίς μεσάζοντα",
    } as BL,
    sector: "hotels",
    service: "booking-systems",
    status: { en: "In development", el: "Σε εξέλιξη" } as BL,
    summary: {
      en: "Divine Forest is four private villas in the forest at Litochoro, under Mount Olympus. They won three golds and a bronze at the Tourism Awards 2025 and score 9.9 on Booking.com. I am building their new site, with its own booking system, due in February 2027.",
      el: "Το Divine Forest είναι τέσσερις ιδιωτικές βίλες μέσα στο δάσος στο Λιτόχωρο, κάτω από τον Όλυμπο. Έχουν τρία χρυσά και ένα χάλκινο στα Tourism Awards 2025 και βαθμολογία 9,9 στο Booking.com. Χτίζω τη νέα τους ιστοσελίδα, με δικό της σύστημα κρατήσεων, για τον Φεβρουάριο του 2027.",
    } as BL,
    challenge: {
      en: "The old site is only in Greek, shows no prices or free dates, and sends every booking to Booking.com, which takes a commission on each stay.",
      el: "Η παλιά ιστοσελίδα είναι μόνο στα ελληνικά, δεν δείχνει τιμές ή ελεύθερες ημερομηνίες και στέλνει κάθε κράτηση στο Booking.com, που κρατά προμήθεια από κάθε διαμονή.",
    } as BL,
    approach: {
      en: [
        "Each villa is named after a tree, so each one gets its own colour and a drawing of that tree, from the opening panels to its own page.",
        "The guest sees free dates and the full price, and books on the site itself. The server sets the price.",
        "The database refuses a double booking, and calendars sync with Booking.com, which stays as a second channel.",
        "Card payment through Piraeus Bank, with the myDATA receipt issued automatically.",
        "Ten languages, with Hebrew laid out right to left.",
        "An admin where the owner changes texts, prices, seasons and bookings.",
      ],
      el: [
        "Κάθε βίλα έχει το όνομα ενός δέντρου, οπότε παίρνει δικό της χρώμα και το σχέδιο του δέντρου της, από τις πρώτες εικόνες ως τη δική της σελίδα.",
        "Ο επισκέπτης βλέπει ελεύθερες ημερομηνίες και τελική τιμή και κλείνει μέσα στο site. Την τιμή την ορίζει ο server.",
        "Η βάση δεν δέχεται διπλή κράτηση, και τα ημερολόγια συγχρονίζονται με το Booking.com, που μένει ως δεύτερο κανάλι.",
        "Πληρωμή με κάρτα μέσω Τράπεζας Πειραιώς, με αυτόματη έκδοση παραστατικού στο myDATA.",
        "Δέκα γλώσσες, με τα εβραϊκά στημένα από δεξιά προς τα αριστερά.",
        "Διαχείριση όπου ο ιδιοκτήτης αλλάζει κείμενα, τιμές, περιόδους και κρατήσεις.",
      ],
    } as BLA,
    outcome: {
      en: [
        "In development: the design, the booking system and the admin are built, and the client is reviewing a private preview.",
        "Ahead: new photography and a 3D tour of a villa.",
        "Launch planned for February 2027.",
      ],
      el: [
        "Σε εξέλιξη: ο σχεδιασμός, το σύστημα κρατήσεων και η διαχείριση έχουν χτιστεί, και ο πελάτης βλέπει μια ιδιωτική προεπισκόπηση.",
        "Μπροστά: νέα φωτογράφιση και τρισδιάστατη περιήγηση σε βίλα.",
        "Προγραμματισμένη έναρξη τον Φεβρουάριο του 2027.",
      ],
    } as BLA,
    stack: ["Astro", "Supabase Postgres", "Piraeus e-POS", "myDATA", "10 languages"],
    image: "divine-forest",
  },
  {
    slug: "blessed-coffee",
    client: "Blessed Coffee",
    projectTitle: "Blessed Coffee",
    seoTitle: {
      en: "Blessed Coffee, Coffee Shop Website",
      el: "Blessed Coffee, Ιστοσελίδα Καφέ Αθήνα",
    } as BL,
    title: {
      en: "Two coffee shops, one source of truth",
      el: "Δύο καφέ, μία πηγή αλήθειας",
    } as BL,
    sector: "food",
    service: "websites",
    live: "https://www.blessed.cafe/",
    summary: {
      en: "Blessed Coffee runs two neighbourhood coffee shops in Athens, the original in Kato Patisia and a new one in Kamatero, serving a Greek-speaking neighbourhood and English-speaking visitors.",
      el: "Το Blessed Coffee έχει δύο καφέ γειτονιάς στην Αθήνα, το πρώτο στα Κάτω Πατήσια και ένα καινούριο στο Καματερό, για μια ελληνόφωνη γειτονιά και αγγλόφωνους επισκέπτες.",
    } as BL,
    challenge: {
      en: "The first site was a React single-page app, so crawlers and AI answer engines that never run JavaScript saw an empty page, and it only knew about one shop. Then a second shop opened. The menu and the hours had to be right in two languages for both, and the same facts were being typed again by hand into replies to Google reviews and into Instagram posts.",
      el: "Το πρώτο site ήταν React single-page app, οπότε οι crawlers και οι μηχανές απαντήσεων AI που δεν τρέχουν ποτέ JavaScript έβλεπαν μια άδεια σελίδα, και ήξερε μόνο ένα κατάστημα. Μετά άνοιξε και δεύτερο. Το μενού και το ωράριο έπρεπε να είναι σωστά και στις δύο γλώσσες για τα δύο καταστήματα, και τα ίδια στοιχεία πληκτρολογούνταν ξανά με το χέρι σε απαντήσεις σε κριτικές Google και σε αναρτήσεις στο Instagram.",
    } as BL,
    approach: {
      en: [
        "Rebuilt as a static Astro site, Greek at the root and English under /en, so every page is complete HTML before a single script runs.",
        "Shops, menu, prices, hours, reviews and jobs live in one facts file. The site, the review replies and the Instagram content all read from it, so a price changes in one place.",
        "One page per shop, with a badge that reads the shop's hours and says whether it is open right now. The shop a visitor picks drives the call button and the e-food, Wolt and Box order links on every page.",
        "The whole menu is on the site: 74 items in 9 categories, every one with its price.",
        "The shop's own painted shutter is the hero, the logo is a thick 3D coin that turns toward the pointer, and the 3D cup loads with three.js only when it scrolls into view. The social posts are rendered from the same cup model.",
        "New Google reviews get a short owner reply drafted by Claude in the reviewer's language. A code check stops any draft with a link, a phone number or a promise of something free before it is posted, and leaves that review to be answered by hand.",
        "83 feed posts, 57 stories and 13 reels rendered from code with real photos only, and every price in them comes from the same facts file.",
      ],
      el: [
        "Ξαναχτίστηκε ως στατικό site σε Astro, ελληνικά στη ρίζα και αγγλικά κάτω από το /en, ώστε κάθε σελίδα να είναι πλήρες HTML πριν τρέξει οποιοδήποτε script.",
        "Καταστήματα, μενού, τιμές, ωράρια, κριτικές και θέσεις εργασίας βρίσκονται σε ένα αρχείο στοιχείων. Το site, οι απαντήσεις στις κριτικές και το περιεχόμενο του Instagram διαβάζουν όλα από εκεί, οπότε μια τιμή αλλάζει σε ένα σημείο.",
        "Μία σελίδα για κάθε κατάστημα, με ένδειξη που διαβάζει το ωράριο και λέει αν είναι ανοιχτό αυτή τη στιγμή. Το κατάστημα που διαλέγει ο επισκέπτης ορίζει το κουμπί κλήσης και τους συνδέσμους παραγγελίας σε e-food, Wolt και Box σε κάθε σελίδα.",
        "Ολόκληρο το μενού είναι στο site: 74 προϊόντα σε 9 κατηγορίες, όλα με την τιμή τους.",
        "Το ζωγραφισμένο ρολό του καταστήματος είναι το hero, το λογότυπο είναι ένα παχύ τρισδιάστατο νόμισμα που γυρίζει προς τον δείκτη, και το τρισδιάστατο ποτήρι φορτώνει με three.js μόνο όταν φτάσει στην οθόνη. Οι αναρτήσεις στα social παράγονται από το ίδιο μοντέλο ποτηριού.",
        "Οι νέες κριτικές στο Google παίρνουν μια σύντομη απάντηση από τον ιδιοκτήτη, που τη συντάσσει το Claude στη γλώσσα του κριτή. Ένας έλεγχος στον κώδικα σταματά κάθε προσχέδιο με σύνδεσμο, τηλέφωνο ή υπόσχεση για κέρασμα πριν δημοσιευτεί, και αφήνει την κριτική να απαντηθεί με το χέρι.",
        "83 αναρτήσεις, 57 stories και 13 reels παράγονται από κώδικα μόνο με πραγματικές φωτογραφίες, και κάθε τιμή σε αυτά έρχεται από το ίδιο αρχείο στοιχείων.",
      ],
    } as BLA,
    outcome: {
      en: [
        "In a Lighthouse run on mobile: 96 for performance on the home page and 100 on the menu and shop pages, 100 for accessibility, no layout shift.",
        "A strict content security policy, with the one inline script allowed by its hash.",
        "Both shops, the menu and the hours are in the served HTML in both languages, readable with JavaScript turned off.",
        "Meta ads for the shop reached about 200,000 impressions in one month, July 2026.",
      ],
      el: [
        "Σε μέτρηση Lighthouse σε κινητό: 96 στην απόδοση της αρχικής και 100 στις σελίδες μενού και καταστημάτων, 100 στην προσβασιμότητα, καμία μετατόπιση διάταξης.",
        "Αυστηρή πολιτική ασφάλειας περιεχομένου (CSP), με το μοναδικό inline script να επιτρέπεται μέσω του hash του.",
        "Και τα δύο καταστήματα, το μενού και το ωράριο βρίσκονται στο HTML που σερβίρεται και στις δύο γλώσσες, αναγνώσιμα με απενεργοποιημένη JavaScript.",
        "Οι διαφημίσεις Meta του καταστήματος έφτασαν περίπου τις 200.000 προβολές σε έναν μήνα, τον Ιούλιο του 2026.",
      ],
    } as BLA,
    boards: [
      {
        image: "blessed/01-cover",
        alt: { en: "Blessed Coffee, site, AI and Instagram for a coffee shop: the home page on desktop and phone", el: "Blessed Coffee, site, AI και Instagram για καφέ: η αρχική σε desktop και κινητό" } as BL,
        caption: { en: "The home page leads with the shop itself: real photos, the logo, and the menu and order buttons.", el: "Η αρχική ξεκινά από το ίδιο το μαγαζί: πραγματικές φωτογραφίες, το λογότυπο και τα κουμπιά για μενού και παραγγελία." } as BL,
      },
      {
        image: "blessed/02-two-shops",
        alt: { en: "Two neighbourhoods, one site: the shops section and the Kamatero shop page on a phone", el: "Δύο γειτονιές, ένα site: η ενότητα των μαγαζιών και η σελίδα του Καματερού στο κινητό" } as BL,
        caption: { en: "Each shop has its own page with address, directions, phone and hours that say whether it is open right now. The shop a visitor picks sets the order and call buttons everywhere.", el: "Κάθε μαγαζί έχει δική του σελίδα με διεύθυνση, οδηγίες, τηλέφωνο και ωράριο που λέει αν είναι ανοιχτό τώρα. Το μαγαζί που διαλέγει ο επισκέπτης ορίζει τα κουμπιά παραγγελίας και κλήσης παντού." } as BL,
      },
      {
        image: "blessed/03-menu",
        alt: { en: "74 items, every one priced: the menu page on desktop and the pastries list on a phone", el: "74 προϊόντα, όλα με τιμή: η σελίδα μενού σε desktop και οι σφολιάτες στο κινητό" } as BL,
        caption: { en: "Nine categories from coffee to cocktails, with two price columns for the two blends, VAT included. A price changes in one file and the site and the posts update together.", el: "Εννέα κατηγορίες από τον καφέ ως τα cocktails, με δύο στήλες τιμών για τα δύο χαρμάνια, με ΦΠΑ. Μια τιμή αλλάζει σε ένα αρχείο και ενημερώνονται site και posts μαζί." } as BL,
      },
      {
        image: "blessed/04-3d-cup",
        alt: { en: "The shop's cup in 3D: a render from the site's model, a close-up of the slogan, and an Instagram post with the same cup", el: "Το ποτήρι του μαγαζιού σε 3D: render από το μοντέλο του site, κοντινό στο slogan και post στο Instagram με το ίδιο ποτήρι" } as BL,
        caption: { en: "The cup turns with the scroll and leans toward the cursor, loading only when it comes into view. The same three.js model renders the Instagram photos, stories and reels.", el: "Το ποτήρι γυρίζει με το scroll και γέρνει προς τον κέρσορα, και φορτώνει μόνο όταν φτάσει στην οθόνη. Το ίδιο μοντέλο three.js βγάζει τις φωτογραφίες, τα stories και τα reels του Instagram." } as BL,
      },
      {
        image: "blessed/05-review-replies",
        alt: { en: "Every review gets a reply, no promises: the code check that blocks links, emails, phone numbers and freebies in AI-drafted replies", el: "Κάθε κριτική παίρνει απάντηση, καμία υπόσχεση: ο έλεγχος σε κώδικα που μπλοκάρει links, email, τηλέφωνα και κεράσματα στις απαντήσεις του AI" } as BL,
        caption: { en: "Claude drafts a short owner reply in the reviewer's language every 15 minutes. Anything with a link, an email, a phone number or a promise is blocked and goes to the owner to answer by hand.", el: "Ο Claude γράφει μια σύντομη απάντηση του ιδιοκτήτη στη γλώσσα του πελάτη, κάθε 15 λεπτά. Ό,τι έχει link, email, τηλέφωνο ή υπόσχεση μπλοκάρεται και πηγαίνει στον ιδιοκτήτη να απαντήσει με το χέρι." } as BL,
      },
      {
        image: "blessed/06-instagram",
        alt: { en: "Posts, stories, reels, from code: six Instagram posts built from the site's data with real photos", el: "Posts, stories, reels από κώδικα: έξι posts του Instagram φτιαγμένα από τα δεδομένα του site με πραγματικές φωτογραφίες" } as BL,
        caption: { en: "83 posts, 57 stories and 13 reels built from the same data as the site, so prices and hours are never typed twice. Real photos of the shop only, no AI images.", el: "83 posts, 57 stories και 13 reels φτιαγμένα από τα ίδια δεδομένα με το site, οπότε τιμές και ώρες δεν γράφονται ποτέ δεύτερη φορά. Μόνο πραγματικές φωτογραφίες του μαγαζιού, καμία AI εικόνα." } as BL,
      },
    ],
    logo: "/logos/blessed.webp",
    stack: ["Astro", "three.js", "Claude API", "Instagram API", "Meta Ads", "Schema.org", "Bilingual"],
    image: "blessed",
    clip: { src: "/work/blessed-shutter", width: 1280, height: 800, once: true, mobile: { src: "/work/blessed-shutter-mobile", width: 780, height: 1688 } },
  },
  {
    slug: "ellie-tattooer",
    client: "Ellie Tattooer",
    projectTitle: "Ellie Tattooer",
    seoTitle: {
      en: "Ellie Tattooer, Portfolio and Shop",
      el: "Ellie Tattooer, Portfolio και Κατάστημα",
    } as BL,
    title: {
      en: "A tattoo portfolio that sells",
      el: "Ένα portfolio τατουάζ που πουλάει",
    } as BL,
    sector: "artists",
    service: "eshop",
    live: "https://www.ellietattooer.com/",
    summary: {
      en: "An American Traditional tattoo artist working out of Ritual Tattoo in Athens, whose work was living entirely inside a social feed that crops it and reorders it.",
      el: "Καλλιτέχνις τατουάζ American Traditional που εργάζεται στο Ritual Tattoo στην Αθήνα, με τη δουλειά της να ζει εξ ολοκλήρου μέσα σε ένα social feed που την κόβει και την αναδιατάσσει.",
    } as BL,
    challenge: {
      en: "A tattoo artist's portfolio is the sales pitch, and a social platform decides how much of it anyone sees. The work needed to be shown at full quality, in an order she controls, next to a way to sell prints and merch without handing a cut of each sale to a marketplace. Her identity is loud and specific, so the site had to look like her flash, not like a shop template.",
      el: "Το portfolio μιας καλλιτέχνιδας τατουάζ είναι η ίδια η πρόταση πώλησης, και μια πλατφόρμα social αποφασίζει πόσο από αυτό βλέπει ο καθένας. Η δουλειά έπρεπε να παρουσιάζεται σε πλήρη ποιότητα, με σειρά που ορίζει η ίδια, δίπλα σε έναν τρόπο να πουλάει prints και merch χωρίς να δίνει ποσοστό κάθε πώλησης σε μια αγορά τρίτων. Η ταυτότητά της είναι έντονη και συγκεκριμένη, οπότε το site έπρεπε να μοιάζει με τα flash της, όχι με template καταστήματος.",
    } as BL,
    approach: {
      en: [
        "A sticker-sheet design taken from her own flash: the stickers on the home page can be picked up and dragged, and settle with spring physics when let go.",
        "A flash wall of 136 pieces at full quality, in the order she sets: 88 in colour and 48 in black and grey, with a filter that reads each piece's palette from its alt text. On a phone the lightbox goes full screen, follows the finger with spring physics, and swipes down to close.",
        "A shop on the same domain selling a poster and a t-shirt, with checkout inside the cart drawer through Stripe, so buying never leaves the site.",
        "Shipping is priced from the real delivery address across five zones in Greece and priced again on the server when the address reaches Stripe. Every price and quantity is set server-side, never taken from the browser.",
        "The print is a limited run of three tracked in Stripe itself, with no database: once the third paid order lands, it switches to sold out on its own.",
        "An orders admin that locks after repeated wrong passwords, and security headers on every response.",
        "TattooParlor schema with the studio's real address, so a search for a tattoo artist in Athens can match the business and not only the name.",
      ],
      el: [
        "Σχεδιασμός σαν φύλλο με αυτοκόλλητα, παρμένος από τα δικά της flash: τα αυτοκόλλητα της αρχικής πιάνονται και σέρνονται, και κάθονται με φυσική ελατηρίου όταν τα αφήσεις.",
        "Ένας τοίχος με 136 τατουάζ σε πλήρη ποιότητα, με τη σειρά που ορίζει η ίδια: 88 έγχρωμα και 48 black and grey, με φίλτρο που διαβάζει την παλέτα κάθε έργου από το κείμενο alt του. Στο κινητό το lightbox ανοίγει σε πλήρη οθόνη, ακολουθεί το δάχτυλο με φυσική ελατηρίου και κλείνει με swipe προς τα κάτω.",
        "Κατάστημα στο ίδιο domain με αφίσα και t-shirt, με πληρωμή μέσα στο καλάθι μέσω Stripe, ώστε η αγορά να μη φεύγει ποτέ από το site.",
        "Τα μεταφορικά υπολογίζονται από την πραγματική διεύθυνση σε πέντε ζώνες στην Ελλάδα και ξαναϋπολογίζονται στον server όταν η διεύθυνση φτάσει στο Stripe. Κάθε τιμή και ποσότητα ορίζεται στον server, ποτέ από τον browser.",
        "Το print είναι περιορισμένη σειρά τριών κομματιών που καταγράφεται στο ίδιο το Stripe, χωρίς βάση δεδομένων: με την τρίτη πληρωμένη παραγγελία γίνεται SOLD OUT από μόνο του.",
        "Admin παραγγελιών που κλειδώνει μετά από επανειλημμένους λάθος κωδικούς, και security headers σε κάθε απάντηση.",
        "Schema TattooParlor με την πραγματική διεύθυνση του στούντιο, ώστε μια αναζήτηση για καλλιτέχνη τατουάζ στην Αθήνα να ταιριάζει την επιχείρηση και όχι μόνο το όνομα.",
      ],
    } as BLA,
    outcome: {
      en: [
        "The portfolio and the shop live on a domain she owns, so no platform decides who sees the work or takes a cut of a sale beyond the card fee.",
        "Prices, stock and shipping are decided on the server, so a tampered request can't buy the print for less.",
      ],
      el: [
        "Το portfolio και το κατάστημα ζουν σε domain που της ανήκει, οπότε καμία πλατφόρμα δεν αποφασίζει ποιος βλέπει τη δουλειά ούτε παίρνει ποσοστό από μια πώληση πέρα από τη χρέωση της κάρτας.",
        "Οι τιμές, το απόθεμα και τα μεταφορικά αποφασίζονται στον server, οπότε ένα πειραγμένο αίτημα δεν μπορεί να αγοράσει το print φθηνότερα.",
      ],
    } as BLA,
    boards: [
      {
        image: "ellie/01-cover",
        alt: { en: "Ellie Tattooer, tattoo portfolio and e-shop: the sticker-sheet home page on desktop and phone", el: "Ellie Tattooer, portfolio και e-shop τατουάζ: η αρχική σαν σελίδα με stickers σε desktop και κινητό" } as BL,
        caption: { en: "The home page in her pink and mint, with the logo and stickers you can pick up and drag.", el: "Η αρχική στο ροζ και το μέντα της, με το λογότυπο και stickers που πιάνεις και σέρνεις." } as BL,
      },
      {
        image: "ellie/02-flash-wall",
        alt: { en: "136 tattoos, filtered by colour: the flash wall on desktop and phone with the colour and black and grey filters", el: "136 τατουάζ, φιλτράρονται κατά χρώμα: ο τοίχος με τα flash σε desktop και κινητό με τα φίλτρα έγχρωμο και black & grey" } as BL,
        caption: { en: "88 in colour and 48 in black and grey, newest first. The filter reads each piece's palette from its description, the same text a screen reader speaks.", el: "88 έγχρωμα και 48 black & grey, τα νεότερα πρώτα. Το φίλτρο διαβάζει την παλέτα κάθε έργου από την περιγραφή του, το ίδιο κείμενο που διαβάζει ένας αναγνώστης οθόνης." } as BL,
      },
      {
        image: "ellie/03-lightbox",
        alt: { en: "The gallery follows the finger: the full-screen lightbox on a phone beside the flash wall", el: "Η γκαλερί ακολουθεί το δάχτυλο: το lightbox σε πλήρη οθόνη στο κινητό δίπλα στον τοίχο" } as BL,
        caption: { en: "Swipe for the next piece, pull down to close. Spring physics carry the finger's momentum and resist at the edges, and the motion steps back when a visitor asks for less.", el: "Σύρεις για το επόμενο, τραβάς προς τα κάτω για να κλείσει. Η φυσική ελατηρίου κρατά την ορμή του δαχτύλου και αντιστέκεται στις άκρες, και η κίνηση μειώνεται όταν ο επισκέπτης ζητά λιγότερη." } as BL,
      },
      {
        image: "ellie/04-design",
        alt: { en: "A site like a sticker sheet: the booking steps and merch section on desktop, and the home page on a phone", el: "Ένα site σαν σελίδα με stickers: τα βήματα για ραντεβού και το merch σε desktop, και η αρχική στο κινητό" } as BL,
        caption: { en: "Logo, cards and buttons are drawn as stickers. Booking a tattoo is three steps and one message on Instagram, and Ellie replies with a date and a price.", el: "Λογότυπο, κάρτες και κουμπιά είναι σχεδιασμένα σαν αυτοκόλλητα. Το ραντεβού είναι τρία βήματα και ένα μήνυμα στο Instagram, και η Ellie απαντά με ημερομηνία και τιμή." } as BL,
      },
      {
        image: "ellie/05-checkout",
        alt: { en: "Shipping comes from the address: the shop with the cart drawer open and a postcode entered, on desktop and phone", el: "Τα μεταφορικά βγαίνουν από τη διεύθυνση: το κατάστημα με ανοιχτό καλάθι και ταχυδρομικό κώδικα, σε desktop και κινητό" } as BL,
        caption: { en: "Checkout happens on the page through Stripe. The server prices every line and works shipping out again from the delivery postcode across five zones in Greece, so the browser never sets a price.", el: "Η πληρωμή γίνεται μέσα στη σελίδα μέσω Stripe. Ο server τιμολογεί κάθε γραμμή και ξαναϋπολογίζει τα μεταφορικά από τον ταχυδρομικό κώδικα σε πέντε ζώνες στην Ελλάδα, οπότε ο browser δεν ορίζει ποτέ τιμή." } as BL,
      },
      {
        image: "ellie/06-stock",
        alt: { en: "Three posters, the fourth can't be sold: the stock check that runs before every payment, and the merch section", el: "Τρεις αφίσες, η τέταρτη δεν πουλιέται: ο έλεγχος αποθέματος πριν από κάθε πληρωμή, και το merch" } as BL,
        caption: { en: "Before each checkout the server counts paid prints in Stripe itself, and at three the poster turns sold out on its own. No database to maintain.", el: "Πριν από κάθε πληρωμή ο server μετρά τα πληρωμένα prints στο ίδιο το Stripe, και στις τρεις η αφίσα γίνεται SOLD OUT μόνη της. Καμία βάση δεδομένων να συντηρείται." } as BL,
      },
    ],
    logo: "/logos/ellietattooer.webp",
    stack: ["Astro", "React islands", "Stripe", "Motion", "Schema.org"],
    image: "ellie",
    clip: { src: "/work/ellie-hero", width: 1600, height: 1000, once: true, mobile: { src: "/work/ellie-hero-mobile", width: 780, height: 1688 } },
  },
  {
    slug: "mastichari-massage",
    client: "Mastichari Massage",
    projectTitle: "Mastichari Massage",
    seoTitle: {
      en: "Mastichari Massage, 10-Language Website",
      el: "Mastichari Massage, Site σε 10 Γλώσσες",
    } as BL,
    title: {
      en: "A massage studio that speaks ten languages",
      el: "Ένα στούντιο μασάζ που μιλάει δέκα γλώσσες",
    } as BL,
    sector: "health",
    service: "websites",
    live: "https://www.mastichari-massage.gr/",
    summary: {
      en: "Konstantinos Fessaras has been a certified massage therapist in Mastichari, Kos, since 2011. Most of his clients are tourists from across Europe, so the site had to meet them in their own language.",
      el: "Ο Κωνσταντίνος Φεσσάρας είναι πιστοποιημένος θεραπευτής μασάζ στο Μαστιχάρι της Κω από το 2011. Οι περισσότεροι πελάτες του είναι τουρίστες από όλη την Ευρώπη, οπότε το site έπρεπε να τους συναντά στη γλώσσα τους.",
    } as BL,
    challenge: {
      en: "A tourist looking for a massage on Kos searches in German, Italian or Russian, often from a phone on the beach, and books with whoever answers first. The old WordPress site was Greek-first, its reviews were scattered, and years of inbound links pointed at URLs that were about to disappear. The business also works on request rather than on a price list, so nothing could quote a price.",
      el: "Ένας τουρίστας που ψάχνει μασάζ στην Κω ψάχνει στα γερμανικά, στα ιταλικά ή στα ρωσικά, συχνά από το κινητό στην παραλία, και κλείνει με όποιον απαντήσει πρώτος. Το παλιό site σε WordPress ήταν πρώτα ελληνικό, οι κριτικές του ήταν σκόρπιες, και χρόνια εισερχόμενων συνδέσμων έδειχναν σε URL που θα εξαφανίζονταν. Επιπλέον η επιχείρηση δουλεύει κατόπιν επικοινωνίας και όχι με τιμοκατάλογο, οπότε τίποτα δεν έπρεπε να αναφέρει τιμή.",
    } as BL,
    approach: {
      en: [
        "171 static pages: real locale routing, /en/, /de/, /ru/ and seven more, with a full hreflang cluster and x-default on every page, so Google sends a German visitor to the German page.",
        "A hand-written title and description for every page in every language, 144 pairs, each within search result limits, rather than one machine-translated template.",
        "A fixed WhatsApp and call bar at the bottom of every page on mobile. No booking form, so nothing to fill in and nothing to spam.",
        "HealthAndBeautyBusiness, Person, Service and FAQPage schema, with his certificates listed by their real dates and protocol numbers, read off the scans. The Person's knowsLanguage lists only the six languages he actually speaks, not the ten the site is written in.",
        "42 client comments in 7 languages recovered from the old site and kept in the language they were written in, each marked with its own lang attribute for screen readers.",
        "A 301 map for every legacy URL, so old inbound links land on the right new page instead of a 404.",
      ],
      el: [
        "171 στατικές σελίδες: πραγματικό locale routing, /en/, /de/, /ru/ και άλλες επτά, με πλήρες σύνολο hreflang και x-default σε κάθε σελίδα, ώστε η Google να στέλνει τον Γερμανό επισκέπτη στη γερμανική σελίδα.",
        "Τίτλος και περιγραφή γραμμένα με το χέρι για κάθε σελίδα σε κάθε γλώσσα, 144 ζεύγη, όλα μέσα στα όρια των αποτελεσμάτων αναζήτησης, αντί για ένα μηχανικά μεταφρασμένο template.",
        "Σταθερή μπάρα WhatsApp και κλήσης στο κάτω μέρος κάθε σελίδας στο κινητό. Καμία φόρμα κράτησης, οπότε τίποτα για συμπλήρωση και τίποτα για spam.",
        "Schema HealthAndBeautyBusiness, Person, Service και FAQPage, με τα πιστοποιητικά του καταχωρημένα με τις πραγματικές ημερομηνίες και αριθμούς πρωτοκόλλου, όπως διαβάζονται στα σαρωμένα έγγραφα. Το knowsLanguage του Person αναφέρει μόνο τις έξι γλώσσες που μιλάει πραγματικά, όχι τις δέκα στις οποίες είναι γραμμένο το site.",
        "42 σχόλια πελατών σε 7 γλώσσες ανακτήθηκαν από το παλιό site και μένουν στη γλώσσα που γράφτηκαν, το καθένα με το δικό του lang attribute για τους αναγνώστες οθόνης.",
        "Χάρτης ανακατευθύνσεων 301 για κάθε παλιό URL, ώστε οι παλιοί εισερχόμενοι σύνδεσμοι να καταλήγουν στη σωστή νέα σελίδα αντί για 404.",
      ],
    } as BLA,
    outcome: {
      en: [
        "Sitemap, robots.txt and a verified Search Console property from launch, with AI crawlers explicitly welcome in robots.txt.",
        "Static HTML with no framework: Lighthouse mobile shows CLS 0, TBT 0ms on the home page and a 1.9s LCP on the contact page.",
        "The Google map loads only when it is needed, which cut its transfer from 735KB to 272KB.",
      ],
      el: [
        "Sitemap, robots.txt και επαληθευμένο Search Console από την πρώτη μέρα, με τους AI crawlers ρητά ευπρόσδεκτους στο robots.txt.",
        "Στατικό HTML χωρίς framework: το Lighthouse στο κινητό δείχνει CLS 0, TBT 0ms στην αρχική και LCP 1,9s στη σελίδα επικοινωνίας.",
        "Ο χάρτης Google φορτώνει μόνο όταν χρειάζεται, κάτι που μείωσε τη μεταφορά του από 735KB σε 272KB.",
      ],
    } as BLA,
    boards: [
      {
        image: "mastichari/01-cover",
        alt: { en: "Mastichari Massage, a site in 10 languages: the home page on desktop, and the German home page on a phone", el: "Mastichari Massage, site σε 10 γλώσσες: η αρχική σε desktop, και η γερμανική αρχική στο κινητό" } as BL,
        caption: { en: "The home page leads with booking on WhatsApp, in the visitor's own language.", el: "Η αρχική ξεκινά με την κράτηση στο WhatsApp, στη γλώσσα του επισκέπτη." } as BL,
      },
      {
        image: "mastichari/02-languages",
        alt: { en: "His clients are tourists, the site speaks their language: the home page in German, Russian and Italian on three phones", el: "Οι πελάτες του είναι τουρίστες, το site μιλά τη γλώσσα τους: η αρχική στα γερμανικά, ρωσικά και ιταλικά σε τρία κινητά" } as BL,
        caption: { en: "171 real pages, not a translation widget: every language has its own pages with its own title and description, so a German visitor finds the German page.", el: "171 κανονικές σελίδες, όχι μετάφραση πάνω στη σελίδα: κάθε γλώσσα έχει τις δικές της σελίδες με δικό της τίτλο και περιγραφή, ώστε ο Γερμανός να βρίσκει τη γερμανική σελίδα." } as BL,
      },
      {
        image: "mastichari/03-booking",
        alt: { en: "One tap to an appointment: the home and contact pages on phones, with the WhatsApp and call bar at the bottom", el: "Ένα πάτημα ως το ραντεβού: η αρχική και η επικοινωνία στο κινητό, με τη μπάρα WhatsApp και κλήσης στο κάτω μέρος" } as BL,
        caption: { en: "WhatsApp and call stay at the bottom of every page in every language. No form and no spam, and on a narrow screen the call button shrinks to an icon instead of being cut off.", el: "Το WhatsApp και η κλήση μένουν στο κάτω μέρος κάθε σελίδας σε κάθε γλώσσα. Καμία φόρμα, κανένα spam, και στη στενή οθόνη το κουμπί κλήσης γίνεται εικονίδιο αντί να κόβεται." } as BL,
      },
      {
        image: "mastichari/04-credentials",
        alt: { en: "His papers, as they are: the training and certificates section with scanned certificates, on desktop and phone", el: "Τα χαρτιά του, όπως είναι: η ενότητα εκπαίδευσης με τα σαρωμένα πιστοποιητικά, σε desktop και κινητό" } as BL,
        caption: { en: "Certificates are shown as scans, with dates and reference numbers exactly as on the document, and every detail was checked against the papers before it went on the site.", el: "Τα πιστοποιητικά δείχνονται σαρωμένα, με ημερομηνίες και αριθμούς πρωτοκόλλου όπως στο έγγραφο, και κάθε στοιχείο ελέγχθηκε με τα χαρτιά πριν μπει στο site." } as BL,
      },
      {
        image: "mastichari/05-reviews",
        alt: { en: "42 client comments in their own language: the reviews section on desktop and phone", el: "42 σχόλια πελατών στη γλώσσα τους: η ενότητα σχολίων σε desktop και κινητό" } as BL,
        caption: { en: "Recovered from the old site and checked one by one, they stay in the language each client wrote them in: English, German, French, Russian, Dutch, Italian and Turkish.", el: "Ανακτήθηκαν από το παλιό site και ελέγχθηκαν ένα ένα, και μένουν στη γλώσσα που τα έγραψε ο κάθε πελάτης: αγγλικά, γερμανικά, γαλλικά, ρωσικά, ολλανδικά, ιταλικά και τουρκικά." } as BL,
      },
      {
        image: "mastichari/06-speed",
        alt: { en: "Fast, even on beach 4G: CLS 0, TBT 0 ms and LCP 1.9 s, beside the massages page", el: "Γρήγορο και στο 4G της παραλίας: CLS 0, TBT 0 ms και LCP 1,9 s, δίπλα στη σελίδα με τα μασάζ" } as BL,
        caption: { en: "Static pages, right-sized modern images, and a map that loads only when it is reached, which alone took the home page from 735 KB to 272 KB. Lighthouse on mobile with a slow network.", el: "Στατικές σελίδες, σύγχρονες εικόνες στο σωστό μέγεθος, και χάρτης που φορτώνει μόνο όταν φτάσεις σε αυτόν, κάτι που μόνο του έριξε την αρχική από 735 KB σε 272 KB. Lighthouse στο κινητό με αργό δίκτυο." } as BL,
      },
    ],
    logo: "/logos/mastichari.webp",
    stack: ["Eleventy", "Fastify", "JavaScript", "10 languages", "Schema.org"],
    image: "mastichari",
    clip: { src: "/work/mastichari-hero-{lang}", width: 1600, height: 1000, once: true, mobile: { src: "/work/mastichari-hero-mobile-{lang}", width: 780, height: 1688 } },
  },
  {
    slug: "those-rambling-fools",
    client: "Those Rambling Fools",
    projectTitle: "Those Rambling Fools",
    seoTitle: {
      en: "Those Rambling Fools, Band Site",
      el: "Those Rambling Fools, Συγκρότημα",
    } as BL,
    title: {
      en: "A band site that plays",
      el: "Ένα site συγκροτήματος που παίζει",
    } as BL,
    sector: "artists",
    service: "websites",
    live: "https://www.thoseramblingfools.com/",
    summary: {
      en: "A band writing original music from Kos, needing somewhere to be heard that is not a streaming profile identical to every other streaming profile.",
      el: "Ένα συγκρότημα που γράφει δική του μουσική από την Κω, με ανάγκη για ένα σημείο όπου να ακούγεται, που να μην είναι ένα προφίλ streaming ίδιο με κάθε άλλο προφίλ streaming.",
    } as BL,
    challenge: {
      en: "Every band has the same links to the same platforms, so the site itself has to be the thing worth visiting. It also has to be a real site underneath the interaction: gigs people can find, a story worth reading, both kept current by the band without calling a developer, and enough structure for a search engine to understand that this is a music group with releases rather than a page of animation.",
      el: "Κάθε συγκρότημα έχει τους ίδιους συνδέσμους προς τις ίδιες πλατφόρμες, οπότε το ίδιο το site πρέπει να είναι αυτό που αξίζει την επίσκεψη. Πρέπει επίσης να είναι πραγματικό site από κάτω: εμφανίσεις που βρίσκει ο κόσμος, μια ιστορία που αξίζει να διαβαστεί, και τα δύο ενημερωμένα από το ίδιο το συγκρότημα χωρίς να καλεί προγραμματιστή, και αρκετή δομή ώστε μια μηχανή αναζήτησης να καταλάβει ότι πρόκειται για μουσικό σχήμα με κυκλοφορίες και όχι για μια σελίδα με animation.",
    } as BL,
    approach: {
      en: [
        "A real turntable as the home screen: the tonearm is drawn in SVG over a photo of the deck and pivots on its printed bearing, with the needle angle worked out from the arm's geometry so it lands on the lead-in and reaches the label.",
        "Seven records: five of the band's LPs at 33⅓ and two 7-inch Mule singles at 45. Each record tints the room while it plays, and the button and needle sounds are synthesized in the browser rather than loaded as files.",
        "The music keeps playing across pages: navigation goes through Astro's view-transition router, so moving to the gigs or the story never reloads the player.",
        "Our Story and Upcoming Gigs are edited by the band from their own admin and rendered on request, while every other page is prerendered. The admin locks out repeated wrong logins and keeps its sessions on the server.",
        "MusicGroup and MusicAlbum schema naming both members and every release, plus a real 1200x630 share image for the pages people share.",
      ],
      el: [
        "Ένα πραγματικό πικάπ ως αρχική οθόνη: ο βραχίονας είναι σχεδιασμένος σε SVG πάνω από φωτογραφία του πικάπ και περιστρέφεται στο τυπωμένο έδρανό του, με τη γωνία της βελόνας να υπολογίζεται από τη γεωμετρία του βραχίονα ώστε να πέφτει στην αρχή του αυλακιού και να φτάνει ως την ετικέτα.",
        "Επτά δίσκοι: πέντε LP του συγκροτήματος στις 33⅓ και δύο 7ιντσα singles των Mule στις 45. Κάθε δίσκος χρωματίζει τον χώρο όσο παίζει, και οι ήχοι των κουμπιών και της βελόνας συντίθενται στον browser αντί να φορτώνονται ως αρχεία.",
        "Η μουσική συνεχίζει να παίζει από σελίδα σε σελίδα: η πλοήγηση περνά από τον router του Astro με view transitions, οπότε η μετάβαση στις εμφανίσεις ή στην ιστορία δεν ξαναφορτώνει ποτέ το player.",
        "Το Our Story και το Upcoming Gigs τα ενημερώνει το συγκρότημα από το δικό του admin και αποδίδονται κατά το αίτημα, ενώ κάθε άλλη σελίδα είναι προκατασκευασμένη. Το admin κλειδώνει μετά από επανειλημμένες λάθος συνδέσεις και κρατά τις συνεδρίες στον server.",
        "Schema MusicGroup και MusicAlbum με ονόματα και των δύο μελών και κάθε κυκλοφορίας, και πραγματική εικόνα κοινοποίησης 1200x630 για τις σελίδες που μοιράζεται ο κόσμος.",
      ],
    } as BLA,
    outcome: {
      en: [
        "Gigs and the band's story are separate, indexable pages the band keeps current themselves.",
        "The interaction sits on top of complete HTML, so a search engine reads the band, its records and its dates without running the player.",
      ],
      el: [
        "Οι εμφανίσεις και η ιστορία του συγκροτήματος είναι ξεχωριστές, ευρετηριάσιμες σελίδες που το συγκρότημα κρατά ενημερωμένες μόνο του.",
        "Η αλληλεπίδραση κάθεται πάνω σε πλήρες HTML, οπότε μια μηχανή αναζήτησης διαβάζει το συγκρότημα, τους δίσκους και τις ημερομηνίες του χωρίς να τρέξει το player.",
      ],
    } as BLA,
    boards: [
      {
        image: "trf/01-cover",
        alt: { en: "Those Rambling Fools, a band site with a turntable: the deck playing on desktop and phone", el: "Those Rambling Fools, site μπάντας με πικάπ: το πικάπ σε desktop και κινητό" } as BL,
        caption: { en: "The home page is the band's turntable, with every record in the crate along the bottom.", el: "Η αρχική είναι το πικάπ της μπάντας, με όλους τους δίσκους στη σειρά από κάτω." } as BL,
      },
      {
        image: "trf/02-tonearm",
        alt: { en: "The needle lands where it should: the deck beside the tonearm code that works out the angle with the law of cosines", el: "Η βελόνα πέφτει εκεί που πρέπει: το πικάπ δίπλα στον κώδικα που υπολογίζει τη γωνία του βραχίονα με τον νόμο των συνημιτόνων" } as BL,
        caption: { en: "The SVG tonearm turns on the real pivot in the photo, and its angle is computed for every point on the record, so the needle starts at the lead-in groove and reaches the label.", el: "Ο βραχίονας σε SVG γυρίζει στον πραγματικό άξονα της φωτογραφίας, και η γωνία του υπολογίζεται για κάθε σημείο του δίσκου, ώστε η βελόνα να ξεκινά στην αρχή του αυλακιού και να φτάνει ως την ετικέτα." } as BL,
      },
      {
        image: "trf/03-records",
        alt: { en: "Every record tints the room: a Mule single spinning on desktop and an LP on a phone", el: "Κάθε δίσκος βάφει το δωμάτιο: ένα single των Mule σε desktop και ένα LP στο κινητό" } as BL,
        caption: { en: "Five LPs at 33⅓ and two 7-inch Mule singles at 45, with the adapter in the centre. While a record plays, the page takes on the colour of its sleeve.", el: "Πέντε LP στις 33⅓ και δύο 7ιντσα singles των Mule στις 45, με τον αντάπτορα στο κέντρο. Όσο παίζει ένας δίσκος, η σελίδα παίρνει το χρώμα του εξωφύλλου του." } as BL,
      },
      {
        image: "trf/04-audio",
        alt: { en: "The music doesn't stop when you change page: a record playing on the deck, then the story page with the record still spinning", el: "Η μουσική δεν σταματά όταν αλλάζεις σελίδα: ένας δίσκος στο πικάπ, και μετά η σελίδα της ιστορίας με τον δίσκο να παίζει ακόμα" } as BL,
        caption: { en: "Navigation never fully reloads the page and the player lives outside it, so the record keeps playing while you read the story or check the gigs.", el: "Η πλοήγηση δεν ξαναφορτώνει ποτέ ολόκληρη τη σελίδα και ο player ζει έξω από αυτήν, οπότε ο δίσκος συνεχίζει όσο διαβάζεις την ιστορία ή βλέπεις τις εμφανίσεις." } as BL,
      },
      {
        image: "trf/05-sound",
        alt: { en: "The click, the motor, the crackle, no sound files: the Web Audio code that synthesizes the needle crackle", el: "Το κλικ, το μοτέρ, το τρίξιμο, κανένα αρχείο ήχου: ο κώδικας Web Audio που συνθέτει το τρίξιμο της βελόνας" } as BL,
        caption: { en: "The deck's buttons and the needle landing are synthesized in the browser, so no sound files load, and their volume follows the player's slider.", el: "Τα κουμπιά του πικάπ και η βελόνα που ακουμπά συντίθενται στον browser, οπότε δεν φορτώνεται κανένα αρχείο ήχου, και η ένταση ακολουθεί το slider του player." } as BL,
      },
      {
        image: "trf/06-admin",
        alt: { en: "The band writes its own pages: the upcoming gigs page on desktop and the Ramblings page on a phone", el: "Η μπάντα γράφει μόνη της: οι επόμενες εμφανίσεις σε desktop και τα Ramblings στο κινητό" } as BL,
        caption: { en: "The band edits its texts and gigs from its own admin. The admin is locked on every page, locks out after wrong passwords, keeps sessions on the server and stores its data on a persistent volume.", el: "Η μπάντα αλλάζει κείμενα και εμφανίσεις από το δικό της admin. Το admin είναι κλειδωμένο σε κάθε σελίδα, κλειδώνει μετά από λάθος κωδικούς, κρατά τις συνεδρίες στον server και τα δεδομένα σε μόνιμο volume." } as BL,
      },
    ],
    logo: "/logos/trf.webp",
    stack: ["Astro", "React islands", "Web Audio", "View Transitions", "Schema.org"],
    image: "trf",
    clip: { src: "/work/trf-hero", width: 1600, height: 1000, once: true, mobile: { src: "/work/trf-hero-mobile", width: 780, height: 1688 } },
  },
];
