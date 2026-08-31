/**
 * Single source of truth for every piece of copy on the site.
 * The build reads this, renders static HTML, and ships no data to the client.
 */

/** Every concept build lives under one static deployment. */
const WORKS = 'https://new-biolumin.vercel.app';

export const site = {
  name: 'Ahmed Ramadan',
  role: 'Web Developer & Designer',
  title: 'Ahmed Ramadan — Web Developer & Designer',
  description:
    'Web developer and designer. I take businesses with no website — or a website that is quietly losing them customers — and build them one that works: fast, bilingual, and made for how people actually buy.',
  ogDescription:
    'Cafés, storefronts and retail brands. I replace the missing website, or the bad one, with something built for how people actually buy.',
  url: 'https://ahmed-ramadan.vercel.app',
  locale: 'en',
  phone: '+20 122 156 2446',
  phoneTel: '+201221562446',
  whatsapp: 'https://wa.me/201221562446',
  works: WORKS,
  ogImage: '/og.png',
  timezone: 'Africa/Cairo',
  availability: 'Taking new projects',
  location: 'Egypt — Working remote',
  year: 2026,
};

export const nav = [
  { id: 'capabilities', label: 'Services' },
  { id: 'work', label: 'Work' },
  { id: 'brands', label: 'Brands' },
  { id: 'about', label: 'About' },
];

export const hero = {
  headline: ['Web design', '& development', 'for business'],
  lede: 'Most of the businesses I work with had no website at all — or one that was quietly costing them customers. I replace it with a site built around the one question their customers actually arrive with, in Arabic and English, hand-built to stay fast years after launch.',
  facts: [
    { k: 'Status', v: 'Taking new projects' },
    { k: 'Local time', v: '—:—:—', clock: true },
    { k: 'Discipline', v: 'Design · Build · Launch' },
    { k: 'Live builds', v: '12 sites · 4 sectors' },
  ],
};

export const marquee = [
  'Web Design',
  'Front-End Development',
  'Arabic / RTL',
  'WooCommerce',
  'Next.js Commerce',
  'Core Web Vitals',
  'Brand Identity',
  'Landing Pages',
  'WhatsApp Ordering',
];

export const position = {
  lead: 'A website is not a brochure. It is the first employee your customer ever meets — and most small businesses have one that is either missing entirely or asleep at the desk.',
  body: 'I have spent this year rebuilding exactly that: cafés whose only address was an Instagram bio, a sportswear shop losing orders to a form nobody could read on a phone, a clothing store whose site took eleven seconds to show a product. Every one of them got a site designed from the one true thing about that business — not from a template with their logo dropped in. Four of my clients are cafés, and no two of their sites look remotely alike, because they are not selling the same thing.',
  stats: [
    { v: '12', k: 'Sites designed and<br>built end to end' },
    { v: '2', k: 'Languages on every<br>build — Arabic and English' },
    { v: '0', k: 'Trackers, and no<br>monthly platform fee' },
    { v: '100%', k: 'Hand-built — no template,<br>no page builder' },
  ],
};

export const capabilities = [
  {
    n: '01',
    title: 'Web Design',
    body: 'Every design starts from one true thing about the business and builds the whole page around it. Layout, type, colour and photography chosen for what you sell — not lifted from a theme and recoloured.',
    tags: ['Art direction', 'Type systems', 'Layout & grid', 'Arabic typography'],
  },
  {
    n: '02',
    title: 'Front-End Development',
    body: 'I write the site by hand. No page builder, no plugin stack that breaks on the next update — which is why these pages hold their speed on a mid-range phone on mobile data, which is what your customers are actually holding.',
    tags: ['HTML · CSS · JS', 'React & Next.js', 'Responsive', 'Accessibility'],
  },
  {
    n: '03',
    title: 'Stores & Ordering',
    body: 'Storefronts that finish the sale: cart, checkout, delivery zones and stock. Built for how people here really pay — cash on delivery, Instapay, wallets, KNET, card — and for the ones who would rather just send a WhatsApp message.',
    tags: ['WooCommerce', 'Next.js commerce', 'Paymob · Instapay', 'WhatsApp orders'],
  },
  {
    n: '04',
    title: 'Brand & Bilingual Content',
    body: 'The identity and the words, not just the page. Real Egyptian and Gulf Arabic rather than translated textbook copy, with a genuine right-to-left flip and a typeface chosen to sit beside the Latin one.',
    tags: ['Identity', 'Tone of voice', 'AR / EN copy', 'True RTL'],
  },
];

export const work = [
  {
    idx: '01',
    year: '2026',
    client: 'Biolumin — Egypt',
    href: 'https://biolumin-eg.vercel.app',
    live: true,
    title: 'A bilingual luxury storefront with its own command centre',
    outcome:
      'A one-of-one fashion label needed a shop, not a catalogue. Built on Next.js and Postgres: drop countdowns, single-edition stock that locks the moment someone buys, a thirty-minute cart hold, Egyptian governorate shipping zones, and Paymob card or Instapay with proof-of-transfer upload. Behind it, a full admin centre the owner runs without me.',
    tags: ['Next.js · Prisma', 'Arabic / English', 'Paymob · Instapay', 'Admin dashboard'],
    stats: [
      { v: 'One-of-one', k: 'Stock that cannot be double-sold' },
      { v: '5 zones', k: 'Governorate shipping rates' },
      { v: 'Self-served', k: 'Owner runs it without a developer' },
    ],
  },
  {
    idx: '02',
    year: '2026',
    client: 'Coffee Wizard — Mansoura & Alexandria',
    href: WORKS + '/coffee-wizard/index.html',
    live: true,
    title: 'A printed menu turned into the whole website',
    outcome:
      'Their board already had an identity — three inks, two typefaces, heavy black outlines. So the site was built from it rather than around it. All 171 items live in one JSON file the shop edits itself, opening as a full-screen menu with group tabs and a category rail. The signature chimney is configurable on the page and writes its own WhatsApp order.',
    tags: ['171 items', 'Full RTL flip', 'Chimney builder', 'JSON-driven menu'],
    stats: [
      { v: '171 items', k: 'Five groups, twenty-five categories' },
      { v: '2 branches', k: 'Hours and maps per location' },
      { v: '24 checks', k: 'Every control tested in a browser' },
    ],
  },
  {
    idx: '03',
    year: '2026',
    client: 'Vova Cafe — Cairo',
    href: WORKS + '/sites/vova-cafe.html',
    live: true,
    title: 'The site answers the question a broken site never does',
    outcome:
      'Vova had a website that no longer worked. The replacement leads with the only thing a customer standing outside actually wants: are you open right now. The headline reads the clock in Africa/Cairo, counts the minutes to closing, and highlights today on a week board that updates itself — nobody has to remember to change it.',
    tags: ['Live open/closed', 'Risograph design', 'Week board', 'WhatsApp delivery'],
    stats: [
      { v: 'Live clock', k: 'Africa/Cairo, checked every 30s' },
      { v: '7 days', k: 'Each with its own hours and special' },
      { v: 'No app', k: 'Order without an account or minimum' },
    ],
  },
  {
    idx: '04',
    year: '2026',
    client: 'Goat Café & Workspace — Cairo',
    href: WORKS + '/sites/goat-workspace.html',
    live: true,
    title: 'Two businesses in one building, one site with two rooms',
    outcome:
      'A café and a coworking space share an address and were losing both audiences to a single confused page. One switch now flips the whole site: the palette inverts, the headline changes, the sections swap. A clickable floor plan lets you pick where you want to sit before you leave the house.',
    tags: ['Dual-mode site', 'Floor plan', 'Palette inversion', 'AR / EN'],
    stats: [
      { v: '1 switch', k: 'Café and workspace, one page' },
      { v: 'Floor plan', k: 'Clickable, drawn in SVG' },
      { v: '2 audiences', k: 'Neither one buried under the other' },
    ],
  },
  {
    idx: '05',
    year: '2026',
    client: 'DNA Coffeeshop — Cairo',
    href: WORKS + '/sites/dna-coffeeshop.html',
    live: true,
    title: 'If the name is DNA, the product is transparency',
    outcome:
      'Every bean on the shelf published like a lab specimen: origin, process, roast level, and a six-axis flavour radar drawn per lot. Filters by process and roast rebuild the shelf live, so a customer who only drinks washed light roast finds their bag in two taps instead of a phone call.',
    tags: ['Flavour radar', 'Live filtering', 'SVG drawn', 'Arabic / English'],
    stats: [
      { v: '6 axes', k: 'Flavour profile per lot' },
      { v: '2 filters', k: 'Process and roast, rebuilt live' },
      { v: '0 images', k: 'Every graphic drawn at runtime' },
    ],
  },
  {
    idx: '06',
    year: '2026',
    client: 'Origo Cafe — Cairo',
    href: WORKS + '/sites/origo-cafe.html',
    live: true,
    title: 'Origo means origin, so the site is a map of where it came from',
    outcome:
      'Six suppliers plotted at their true bearing and distance from Cairo — Fayoum at 95 km, Huila at 11,300 km — on an origin dial drawn in SVG. The menu stops being a price list and becomes the reason the coffee costs what it costs, which is the argument a specialty café has to win.',
    tags: ['Origin dial', 'True bearings', 'Supplier map', 'AR / EN'],
    stats: [
      { v: '6 origins', k: 'Plotted at real bearing' },
      { v: '95–11,300 km', k: 'From Fayoum to Huila' },
      { v: 'One idea', k: 'The whole page built on it' },
    ],
  },
  {
    idx: '07',
    year: '2026',
    client: 'ElCoach Store — Egypt',
    href: WORKS + '/sites/elcoach.html',
    live: true,
    title: 'Sportswear organised by discipline, with the kit priced as you build it',
    outcome:
      'Gear arranged the way an athlete shops — by what they train, not by product category. A kit builder prices a three-piece set in EGP, tells you exactly how far you are from free delivery, and writes the whole order into WhatsApp. Plus the sizing and delivery numbers an Egyptian buyer needs before agreeing to cash on delivery.',
    tags: ['Kit builder', 'EGP pricing', 'Cash on delivery', 'WhatsApp checkout'],
    stats: [
      { v: '3-piece', k: 'Set priced as you build it' },
      { v: 'Free-delivery', k: 'Gap shown before you commit' },
      { v: 'By discipline', k: 'Not by product category' },
    ],
  },
  {
    idx: '08',
    year: '2026',
    client: 'White Store — Egypt',
    href: WORKS + '/sites/white-store.html',
    live: true,
    title: 'A shop called White gets a page made of paper',
    outcome:
      'No card grid. Products run as a typographic index, with a drawn garment plate pinned beside the list that follows your scroll on a phone. The one true story the shop had — Giza cotton bought at the mill — leads the page instead of sitting in a paragraph nobody scrolls to.',
    tags: ['Editorial layout', 'Typographic index', 'Sticky plate', 'AR / EN'],
    stats: [
      { v: 'Giza cotton', k: 'The one story, told first' },
      { v: 'Index, not grid', k: 'Products read like a contents page' },
      { v: 'Drawn', k: 'Garment plates in SVG, no photoshoot' },
    ],
  },
];

export const brands = {
  lede: 'Some clients need more than a page. Identity, voice, storefront and the software underneath, built as one thing rather than four separate briefs — and kept building afterwards.',
  feature: {
    href: 'https://qxmedia.sa/',
    eyebrow: 'Ongoing · Riyadh, KSA',
    name: 'QX Media',
    body: 'A Saudi marketing house with an audience in two languages and a site that had to prove it. I built the bilingual Arabic/English presence on a custom WordPress theme — no bought template — along with the brand system and the tone of voice running through everything they publish. Still building with them.',
    tags: ['Web design', 'Custom WordPress', 'Bilingual AR/EN', 'Brand system', 'Content', 'SEO'],
    statsLabel: 'What the brand runs at today',
    stats: [
      { v: '120+', k: 'Clients across KSA & the Gulf' },
      { v: '38M+', k: 'Ad impressions a year' },
      { v: '4.6x', k: 'Average return on ad spend' },
      { v: '96%', k: 'Client retention' },
    ],
    meta: ['Role — Web design & development', 'Build — WordPress, custom theme', 'Languages — AR / EN'],
    note: 'Certified partner of Google, Meta, TikTok and Snap.',
  },
  collection: {
    name: 'The 965 Collection',
    meta: 'Kuwait · three storefronts, one group · Arabic-first',
    items: [
      {
        href: 'https://965toys.com',
        eyebrow: 'Toys & play',
        mark: '965',
        markAccent: 'toys',
        body: 'An Arabic-first toy store for Kuwait: 25+ categories, shop-by-age from 0 to 9+, and fourteen licensed brands. KNET or cash on delivery, 24-hour nationwide delivery, and ordering straight through WhatsApp.',
        tags: ['WooCommerce', 'Shop by age', 'KNET · COD', 'WhatsApp'],
        domain: '965toys.com',
      },
      {
        href: 'https://965gym.com',
        eyebrow: 'Fitness equipment',
        mark: '965',
        markAccent: 'gym',
        body: 'Home and commercial fitness: racks, weights and flooring, martial-arts gear, cardio and smart trainers. Ten category groups, plus a gym design and fit-out service with certified warranty.',
        tags: ['WooCommerce', '10 categories', 'Gym fit-out', 'Warranty'],
        domain: '965gym.com',
      },
      {
        href: 'https://965play.com',
        eyebrow: 'Gaming & PC',
        mark: '965',
        markAccent: 'play',
        body: 'PlayStation, Xbox and Nintendo alongside custom gaming PC builds — components, peripherals, monitors, game cards and collectibles. Bilingual storefront with Google sign-in and live configuration.',
        tags: ['Custom builds', 'Bilingual', 'Google auth', 'Wishlist'],
        domain: '965play.com',
      },
    ],
  },
};

export const process = [
  {
    n: '01',
    t: 'Start from what you already have',
    d: 'I open your current site on a phone, on mobile data, and try to do the thing your customer came to do. Usually that is enough to find the two or three reasons they leave. If there is no site at all, we start from what people ask you on WhatsApp all day.',
  },
  {
    n: '02',
    t: 'Design from the business, not a template',
    d: 'One true thing about you leads the page. For a café that is whether you are open; for a specialty roaster it is where the beans came from; for a shop it is the fabric. Everything else arranges itself behind that, which is why none of my sites look like each other.',
  },
  {
    n: '03',
    t: 'Build it by hand, ship it in weeks',
    d: 'Written by hand and tested in a real browser at every screen width, in both languages, before it goes anywhere near your customers. You see it live on a link you can send to anyone, and you tell me what is wrong while it is still cheap to change.',
  },
  {
    n: '04',
    t: 'Hand it over so you can run it',
    d: 'Your menu, your prices, your hours — in one short list your team edits without calling me. No monthly platform fee, no plugin that expires. You own the site, the code, and the domain, and I am still here when you want the next thing.',
  },
];

export const about = {
  lead: "I'm Ahmed — I build the website the business was told it did not need.",
  paragraphs: [
    'Web development and web design is what I studied and what I do, and I do both halves on purpose. A designer who cannot build it hands over a picture; a developer who cannot design it builds whatever the picture said. Doing both means the idea survives all the way to the thing your customer loads on their phone.',
    'Most of my clients are small businesses in Egypt and the Gulf — cafés, a roaster, a sportswear shop, a clothing store, a fashion label, a marketing house in Riyadh and three storefronts in Kuwait. Almost none of them arrived with a working website. Several arrived with something worse than nothing: a page that loaded slowly, broke on a phone, and quietly told people the business was closed.',
    'So the standard I hold is simple and a little unfashionable. Every page is written by hand. Every one works in Arabic and English with a real right-to-left flip, not a translated copy. Nothing depends on a plugin that expires or a platform that raises its price. When I hand a site over, it keeps running — and the person who owns it can change the menu without asking me.',
  ],
  quote:
    '“A website has one job: answer the question the customer walked in with. Most of them never get asked what it is.”',
  figure: { caption: 'FIG. 01 — THE SHAPE OF A PAGE', coords: 'ARABIC / ENGLISH — ONE LAYOUT' },
  facts: [
    { k: 'Based', v: 'Egypt' },
    { k: 'Working', v: 'Remote, worldwide' },
    { k: 'Languages', v: 'Arabic · English' },
    { k: 'Discipline', v: 'Web Development & Web Design' },
  ],
  pledge: {
    label: 'What you get, every time',
    title: 'The terms are the same for a café as for a fashion label',
    detail:
      'Scope and price agreed before I start, a live link you can share while it is being built, and full ownership at the end — the code, the content and the domain are yours.',
    badges: [
      { label: 'Fixed price, agreed first', accent: true },
      { label: 'You own everything' },
      { label: 'Arabic & English included' },
      { label: 'No monthly platform fee' },
      { label: 'Tested on real phones' },
      { label: 'Editable without me' },
    ],
  },
};

export const stack = [
  {
    name: 'Design',
    items: [
      'Figma · design systems',
      'Type scales & hierarchy',
      'Grid & layout systems',
      'Arabic & Latin typography',
      'Brand identity · logo',
      'Art direction',
    ],
  },
  {
    name: 'Build',
    items: [
      'HTML · CSS · JavaScript',
      'React · Next.js',
      'Tailwind · vanilla CSS',
      'SVG & Canvas graphics',
      'Responsive & fluid layout',
      'Accessibility · WCAG',
    ],
  },
  {
    name: 'Stores & CMS',
    items: [
      'WordPress · WooCommerce',
      'Next.js commerce',
      'Prisma · PostgreSQL',
      'Paymob · Instapay · KNET',
      'Cart, checkout & shipping',
      'Admin dashboards',
    ],
  },
  {
    name: 'Ship & keep fast',
    items: [
      'Core Web Vitals',
      'SEO & structured data',
      'Bilingual AR/EN, true RTL',
      'Vercel · static hosting',
      'No trackers, no bloat',
      'Handover documentation',
    ],
  },
];

export const contact = {
  eyebrow: 'Currently taking new projects',
  headline: "Send me the site that isn't working",
  body: 'Or tell me you have none at all — that is often the easier start. Send the link, or just the name of the business, and I will tell you honestly what I would change first and what it would take.',
  linkLabel: 'Seven concept builds — cafés, retail and a coworking space, all live',
};
