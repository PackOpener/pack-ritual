// Round 19: the words and the pure logic for the card show, the garage sale, the estate
// sale, the bulk bin, the flea listings, the auction house, foreign packs, the room's
// furniture, the rival collector, the press and the rest. No DOM here.
// Everything is play money and made up for fun: no real shops, people or papers.

import { makeRng, slabValue, isBasicLand, FBB_LANGS } from './core.js?v=70';

const h32 = (t) => { let h = 2166136261; for (let i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
const pickR = (arr, r) => arr[Math.floor(r() * arr.length)];
export const weekNumber = (t = Date.now()) => Math.floor((t - new Date(t).getTimezoneOffset() * 60000) / (7 * 86400000));
export const dayIndex = (t = Date.now()) => Math.floor((t - new Date(t).getTimezoneOffset() * 60000) / 86400000);
const r2 = (v) => Math.round(v * 100) / 100;

// ---- 14, 15: condition and centering ----------------------------------------------
// Every raw card has a condition and most are centred. Both come from the card's id, so a
// card always looks the same. Near Mint is the most common, Moderately Played the least.
export const CONDITIONS = { NM: { name: 'Near Mint', mult: 1 }, LP: { name: 'Lightly Played', mult: 0.8 }, MP: { name: 'Moderately Played', mult: 0.6 } };
export function condition(id) {
  const v = h32(`${id}:cond`) % 100;
  return v < 62 ? 'NM' : v < 90 ? 'LP' : 'MP';
}
export function offCenter(id) {
  const v = h32(`${id}:ctr`) % 100;
  if (v >= 5) return null;
  return ['60/40', '65/35', '70/30', '75/25', '80/20'][v];
}

// ---- 1, 2, 16: the card show ------------------------------------------------------------
export const DEALERS = [
  { id: 'dale', n: "Big Dale's Cardboard", mood: 0.35, hi: ['Everything on this table is priced to move. Slowly.', 'I do not do bundles. I do not do deals. I do nachos at lunch.'], yes: ['Fine. Take it before I change my mind.', 'You drive a hard bargain. My accountant will hear about this.'], counter: ['Meet me at {price}. That is my final offer until my next final offer.', 'I could do {price}, and I am crying a little.'], no: ['No. Absolutely not. Go look at the other tables, they are worse.', 'I paid more than that for it in 1996.'] },
  { id: 'marjorie', n: 'Mint Condition Marjorie', mood: 0.55, hi: ['Every card was handled with cotton gloves. Mostly.', 'Do not touch the sleeves. Ask and I will hold it up for you.'], yes: ['Lovely. I will wrap it in tissue paper.', 'Deal, as long as you promise it goes in a toploader.'], counter: ['How about {price}? That centring is very nice.', '{price} and I throw in a penny sleeve.'], no: ['That is less than I paid for the sleeve.', 'Oh, sweetie, no.'] },
  { id: 'vic', n: 'Vintage Vic', mood: 0.25, hi: ['These came out of a bank vault. My aunt is a bank.', 'Ask me about my Lotus. Not that one. The other one.'], yes: ['Ugh. Yes. Fine.', 'You are lucky I need gas money.'], counter: ['{price}, and I am not happy about it.', 'I can come down to {price}. Do not tell the other dealers.'], no: ['I am going to pretend you did not say that number.', 'The price is on the sticker. The sticker does not negotiate.'] },
  { id: 'fern', n: 'Old Fern', mood: 0.65, hi: ['Played these at the kitchen table in 1994, kept them in a shoebox since.', 'Every card has a story. Most stories are about my cat.'], yes: ['Sure, dear. Enjoy it.', 'That is fair. Tell your friends about Old Fern.'], counter: ['{price}? My hip needs a new cushion.', 'Let us say {price} and call it a day.'], no: ['Oh no, that one is going to my grandkid otherwise.', 'Not that low, I am afraid.'] },
  { id: 'theo', n: 'Silent Theo', mood: 0.45, hi: ['(points at the price tag)', '(nods slowly)'], yes: ['(a thumbs-up)', '(slides the card across the table)'], counter: ['(writes {price} on a sticky note)', '(holds up fingers that add up to {price})'], no: ['(shakes head)', '(stares into the middle distance)'] },
  { id: 'carol', n: 'Cash Only Carol', mood: 0.4, hi: ['Cash only. Pretend cash counts.', 'No cards, no apps, no promises of future payment.'], yes: ['Cash on the table and it is yours.', 'Deal. Count it out slowly so I can watch.'], counter: ['{price}, cash, right now.', 'I will do {price} if you stop looking at the Mox like that.'], no: ['Nope.', 'Come back with a better number and a smile.'] },
  { id: 'toploader', n: 'Captain Toploader', mood: 0.5, hi: ['Every card double-sleeved and toploaded. Every single one. Even the Islands.', 'Ask me about my sleeve brand. Please. Nobody asks.'], yes: ['Done! Here, have a free toploader. Have three.', 'Excellent. It is already protected, as you can see.'], counter: ['{price}, and the toploader is free.', 'The toploader alone is worth something. {price}.'], no: ['The toploader is worth more than that.', 'Respect the plastic, friend.'] },
  { id: 'binder', n: 'The Binder Twins', mood: 0.5, hi: ['We split the table down the middle. Left side is mine, right side is theirs.', 'Two binders, one dream.'], yes: ['Deal! My twin will be furious.', 'Sold. We will split it fifty-fifty, as always.'], counter: ['My twin says {price}.', 'We talked it over: {price}.'], no: ['My twin says no and I agree.', 'We both said no at the same time. Spooky.'] },
];
// The weekend's tables: each dealer sets out a few singles from the sets that have loaded.
// Prices sit above market, the way show prices do. About one card in 30 carries the
// artist's signature, which makes it worth more.
export function showTables(pool, week = weekNumber()) {
  if (!pool.length) return [];
  const r = makeRng(week * 97 + 11);
  const rares = pool.filter(([c]) => c.r !== 'common' && !isBasicLand(c) && c.p > 0);
  const src = rares.length >= 12 ? rares : pool.filter(([c]) => c.p > 0);
  if (!src.length) return [];
  return DEALERS.map((d) => {
    const n = 3 + Math.floor(r() * 3);
    const cards = [];
    const seen = new Set();
    for (let i = 0; i < n * 4 && cards.length < n; i++) {
      // most tables lean toward the dear stuff
      const [c, code] = r() < 0.3 ? src.slice().sort((a, b) => b[0].p - a[0].p)[Math.floor(r() * Math.min(40, src.length))] : pickR(src, r);
      if (seen.has(c.id)) continue;
      seen.add(c.id);
      const signed = r() < 1 / 30;
      const mark = 1.05 + r() * 0.3;
      cards.push({ c, code, signed, ask: r2(Math.max(1, c.p * mark * (signed ? 1.5 : 1))), cond: condition(c.id) });
    }
    return { d, cards, hello: pickR(d.hi, r) };
  });
}
// A dealer hears an offer. Very low offers get a no; near the asking price a yes; in between a
// counter halfway, more or less, depending on the dealer's mood. Three tries per card.
export function haggle(dealer, ask, offer, tries = 0, rng = Math.random) {
  const pct = offer / ask;
  const fill = (s, price) => s.replace('{price}', price);
  if (tries >= 3) return { kind: 'walk', line: 'The dealer turns around and starts talking to someone else.' };
  if (pct >= 0.97) return { kind: 'yes', price: r2(offer), line: pickR(dealer.yes, rng) };
  if (pct < 0.55) return { kind: 'no', line: pickR(dealer.no, rng) };
  const softness = dealer.mood + (rng() - 0.5) * 0.3;
  if (pct >= 0.88 && rng() < softness) return { kind: 'yes', price: r2(offer), line: pickR(dealer.yes, rng) };
  if (rng() < 0.18) return { kind: 'no', line: pickR(dealer.no, rng) };
  const price = r2(offer + (ask - offer) * (0.65 - softness * 0.4));
  return { kind: 'counter', price, line: (m) => fill(pickR(dealer.counter, rng), m(price)) };
}

// ---- 3: the garage sale shoebox -------------------------------------------------------
export const GARAGE = {
  price: [20, 35, 50, 60],
  signs: ['GARAGE SALE. NO EARLY BIRDS.', 'YARD SALE: TOYS, LAMPS, MYSTERY CARDS', 'MOVING SALE. EVERYTHING MUST GO. EVEN THE CAT. (not the cat)', 'BIG SALE TODAY. CASH. PRETEND CASH OK.'],
  sellers: ['A retired teacher', 'Someone clearing out their old bedroom', 'A family moving across the country', 'A very tired parent', 'A neighbour who "used to play this"'],
  box: ['Shoebox, size 9, smells like basement', 'Cigar box with a rubber band around the cards', 'Lunchbox from 1993, cards inside', 'Tupperware container, lid does not fit'],
  gem: ['Wait. Is that what you think it is?', 'Hold on. Hold ON.', 'Somebody kept a real one in here.', 'The seller has no idea.'],
};
export function shoebox(pool, rng = Math.random) {
  const commons = pool.filter(([c]) => c.r === 'common');
  const base = commons.length ? commons : pool;
  const n = 24 + Math.floor(rng() * 16);
  const out = [];
  for (let i = 0; i < n; i++) out.push(pickR(base, rng));
  const unc = pool.filter(([c]) => c.r === 'uncommon');
  for (let i = 0; i < 3 && unc.length; i++) out.push(pickR(unc, rng));
  let gem = null;
  if (rng() < 1 / 10) {
    const rares = pool.filter(([c]) => c.r === 'rare' && !isBasicLand(c)).sort((a, b) => b[0].p - a[0].p);
    if (rares.length) { gem = rares[Math.floor(rng() * Math.min(rares.length, 25))]; out.push(gem); }
  }
  return { cards: out, gem, price: pickR(GARAGE.price, rng), box: pickR(GARAGE.box, rng), seller: pickR(GARAGE.sellers, rng) };
}

// ---- 4: the estate sale -----------------------------------------------------------
export const ESTATE = {
  intro: ['The family is selling the whole house. The binders are on the dining room table.', 'An old collector moved somewhere sunny and left the binders behind.', 'Everything in the house has a sticker on it. The binders have question marks.'],
  binders: [
    ['A blue three-ring binder', 'Smells like cedar and old coffee.'], ['A leather binder with a broken zip', 'Heavy. Very heavy.'],
    ['A zippered binder covered in stickers', 'One sticker says HANDS OFF.'], ['A photo album full of cards', 'The plastic pages crackle.'],
    ['A binder labelled TAXES 1994', 'It is not taxes.'], ['A pink binder with a unicorn on it', 'Do not judge it by the unicorn.'],
    ['A binder held shut with duct tape', 'The tape is older than you.'], ['A black binder with gold corners', 'Somebody cared about this one.'],
  ],
  tags: ['$', '$$', '$$$'],
};
export function estateBinders(pool, week = weekNumber()) {
  const r = makeRng(week * 31 + 77);
  if (!pool.length) return [];
  return [0, 1, 2].map((i) => {
    const [name, note] = ESTATE.binders[Math.floor(r() * ESTATE.binders.length)];
    const tier = i; // cheap, middling, dear
    const price = [800, 6000, 45000][tier] * (0.8 + r() * 0.5);
    return { id: `w${week}-${i}`, name, note, tier, price: Math.round(price), size: [40, 90, 160][tier] + Math.floor(r() * 30), seed: week * 1000 + i };
  });
}
export function estateContents(pool, b) {
  const r = makeRng(b.seed);
  const out = [];
  const byR = { common: [], uncommon: [], rare: [] };
  for (const x of pool) byR[x[0].r] && byR[x[0].r].push(x);
  const rareP = [0.06, 0.11, 0.18][b.tier];
  for (let i = 0; i < b.size; i++) {
    const v = r();
    const src = v < rareP && byR.rare.length ? byR.rare : v < rareP + 0.25 && byR.uncommon.length ? byR.uncommon : byR.common.length ? byR.common : pool;
    out.push(pickR(src, r));
  }
  // the dear binder nearly always hides something big
  if (b.tier === 2 && byR.rare.length && r() < 0.6) out.push(byR.rare.slice().sort((a, c) => c[0].p - a[0].p)[Math.floor(r() * Math.min(10, byR.rare.length))]);
  return out;
}

// ---- 5: the bulk bin ---------------------------------------------------------------
export const BULK = { each: 0.25, dig: 30, lines: ['Your fingers are grey now. Worth it.', 'Somebody sneezed in this bin in 1997.', 'Every card in here is a common. Mostly.', 'The bin goes all the way down. Further than you think.'] };
export function bulkDig(pool, rng = Math.random) {
  const low = pool.filter(([c]) => c.r !== 'rare' && (c.p || 0) < 15);
  const base = low.length ? low : pool;
  const out = [];
  for (let i = 0; i < BULK.dig; i++) out.push(pickR(base, rng));
  // now and then a rare got thrown in by mistake
  const rares = pool.filter(([c]) => c.r === 'rare');
  if (rares.length && rng() < 0.25) out[Math.floor(rng() * out.length)] = pickR(rares, rng);
  return out;
}

// ---- 6: the flea listings ------------------------------------------------------------
export const FLEA = {
  site: 'FleaBay',
  sellers: ['card_attic_finds', 'grandmas_closet_99', 'totally_legit_cards', 'vintagevaultdeals', 'mtg_estate_lots', 'bestprice4u_cards', 'basementtreasures', 'noreturns_nolowballs', 'shoebox_sam_sells', 'trust_me_cards'],
  titles: [
    '{name} MTG {set} RARE!!! LOOK L@@K', 'vintage magic card {name} old {set} NO RESERVE', '{name} {set} *** MINT *** (see pics)', 'Rare old card {name}, found in attic, not sure what it is',
    '{name} {set} — PSA ready??? (not graded)', '{name} magic the gatherings card 1994 vintage', 'L@@K {name} {set} RARE HTF', '{name} MTG card, one owner, no pets, no smoke',
  ],
  scamTitles: [
    '{name} {set} **PHOTO OF CARD** (read description)', '{name} {set} — PROXY / custom art, playtest only', '{name} {set} ORIGINAL!!! ships from overseas 6-8 weeks', '{name} Collector Box Topper Edition 100% REAL trust me',
  ],
  scamTells: ['Stock photo', 'Seller joined yesterday', 'Ships in 6 to 8 weeks', 'Description says "photo of card"', 'Zero feedback', 'Price too good'],
  arrived: { real: ['It arrived in a bubble mailer with a toploader. Real. You love this site.', 'It came wrapped in a page of the funny papers. Real, though!'], fake: ['A printed photo of the card arrived. On regular paper. Folded.', 'It arrived as a sticker of the card stuck on a basic land.'], proxy: ['A proxy arrived. Nice art, at least.', 'It is a playtest card. The listing did say so, in size 3 font.'] },
};
export function fleaListings(pool, now = Date.now()) {
  const day = dayIndex(now);
  const r = makeRng(day * 53 + Math.floor((now % 86400000) / (3 * 3600000)) * 7 + 1);
  const rares = pool.filter(([c]) => c.r !== 'common' && c.p > 5);
  const src = rares.length ? rares : pool;
  if (!src.length) return [];
  return Array.from({ length: 8 }, (_, i) => {
    const [c, code, short] = pickR(src, r);
    const scam = r() < 0.3;
    const price = r2(Math.max(1, c.p * (scam ? 0.12 + r() * 0.25 : 0.7 + r() * 0.45)));
    const fill = (t) => t.replace('{name}', c.n).replace('{set}', short || code);
    return { id: `${day}-${i}`, c, code, scam, price, title: fill(pickR(scam ? FLEA.scamTitles : FLEA.titles, r)), seller: pickR(FLEA.sellers, r), fb: scam ? Math.floor(r() * 3) : 40 + Math.floor(r() * 4000), tell: scam ? pickR(FLEA.scamTells, r) : '', ends: 1 + Math.floor(r() * 47) };
  });
}

// ---- 7, 8: the auction house --------------------------------------------------------------
export const BIDDERS = ['slabhunter_88', 'cardboard_whale', 'mox_or_bust', 'vintage_vault', 'pop1_or_nothing', 'grandpas_binder', 'grade_chaser', 'old_school_ollie', 'rare_bird_bids', 'dual_land_dreamer', 'sealed_and_slabbed', 'the_auction_owl'];
export const AUCTION = {
  fee: 0.1,
  open: ['The auctioneer clears their throat.', 'Lot coming up. Paddles ready.', 'The room goes quiet. Somebody drops a pretzel.'],
  calls: ['Do I hear {bid}?', '{bid}, in the back!', '{bid} online!', 'I have {bid}, going higher?', '{bid} from the phone bank!'],
  once: 'Going once…', twice: 'Going twice…', sold: 'SOLD to {who} for {bid}!',
  lyle: ['LyleTheCollector: lol', 'LyleTheCollector: sniped. from my mom\'s couch.', 'LyleTheCollector: get good', 'LyleTheCollector: you were never going to win that', 'LyleTheCollector: thank you for warming it up for me'],
  won: ['You won! Nobody else wanted to go higher.', 'Yours! The room claps politely.', 'You won. Lyle is typing an angry message.'],
};
// A slab you list: bidders push the price up in steps and it sells somewhere around its
// graded value, sometimes well above.
export function auctionBids(value, rng = Math.random) {
  const end = value * (0.85 + rng() * 0.5);
  let bid = Math.max(1, Math.round(value * (0.3 + rng() * 0.2)));
  const steps = [];
  let last = '';
  while (bid < end && steps.length < 14) {
    let who = pickR(BIDDERS, rng);
    if (who === last) who = pickR(BIDDERS, rng);
    last = who;
    steps.push({ who, bid });
    bid = Math.round(bid + Math.max(1, (end - bid) * (0.25 + rng() * 0.3)));
  }
  if (!steps.length) steps.push({ who: pickR(BIDDERS, rng), bid: Math.max(1, Math.round(end)) });
  return steps;
}
// Lots up for bids: a few cards from the loaded sets. Lyle snipes about half the time.
export function auctionLots(pool, now = Date.now()) {
  const r = makeRng(dayIndex(now) * 41 + 9);
  const src = pool.filter(([c]) => c.r === 'rare' && c.p > 20);
  if (!src.length) return [];
  return Array.from({ length: 3 }, (_, i) => {
    const [c, code] = pickR(src, r);
    return { id: `${dayIndex(now)}-${i}`, c, code, start: r2(Math.max(1, c.p * (0.5 + r() * 0.2))) };
  });
}

// ---- 9: foreign black-bordered packs --------------------------------------------------
// Germany, France and Italy got Revised with black borders. The cards here are Revised
// cards worn in black borders; their value is an estimate, twice the Revised price.
export const FBB = {
  usd: 304, src: 'Three for One Trading, German pack €280 (sold out), €1 = $1.0855', on: '2026-12-15', mult: 2,
  word: { de: 'Deutsch', fr: 'Français', it: 'Italiano' },
  title: { de: 'Hauptset', fr: 'Édition révisée', it: 'Edizione riveduta' },
  open: { de: 'Ausgezeichnet!', fr: 'Magnifique !', it: 'Bellissimo!' },
};
export const fbbValue = (card) => r2((card && card.p ? card.p : 0) * FBB.mult);
export function addFbb(col, cards, lang) {
  if (!FBB_LANGS[lang]) return;
  for (const c of cards) {
    const o = col.fbb[c.id] || (col.fbb[c.id] = {});
    o[lang] = (o[lang] || 0) + 1;
  }
}
export const fbbCount = (col) => Object.values(col.fbb || {}).reduce((a, o) => a + Object.values(o).reduce((x, y) => x + y, 0), 0);

// ---- 12, 13: the advent calendar and the stocking --------------------------------------
export function adventDoors(now = new Date()) {
  if (now.getMonth() !== 11) return null;
  const y = now.getFullYear();
  const r = makeRng(y * 7 + 24);
  const order = Array.from({ length: 24 }, (_, i) => i + 1);
  for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
  return { y, today: now.getDate(), order };
}
export const isDecember = (now = new Date()) => now.getMonth() === 11;
export const STOCKING = ['A stocking hangs by the fireplace with your name on it. Something pack-shaped is inside.', 'There is a lump of coal in the toe. Above it, a pack.', 'The stocking crinkles when you squeeze it. Wrapper crinkle.'];

// ---- 17, 18: the dupe pile and the bulk buyer -------------------------------------------
export const BULK_BUYER = { each: 0.08, under: 1, name: 'Bulk Barry', lines: ['Bulk Barry counts by weight. Barry has a kitchen scale.', 'Bulk Barry does not look at the cards. Barry looks at the stack.', 'Bulk Barry pays by the thousand. Barry rounds down.'] };

// ---- 20: grail list ---------------------------------------------------------------
export const GRAIL_MAX = 10;

// ---- 21, 22: the population report ------------------------------------------------------
// How many copies of a card VHG has graded at each grade. Dear cards have small numbers, so
// a high grade on one can be the only one: pop 1. Your own slabs are counted in.
export function popReport(card, mySlabs = []) {
  const price = Math.max(1, card.p || 1);
  const base = Math.max(3, Math.round(4000 / Math.sqrt(price)));
  const r = makeRng(h32(`${card.id}:pop`));
  const shape = [0.01, 0.015, 0.03, 0.05, 0.09, 0.15, 0.22, 0.24, 0.16, 0.035];
  const pop = shape.map((f, i) => Math.max(0, Math.round(base * f * (0.6 + r() * 0.8) * (i === 9 && price > 500 ? 0.05 : 1))));
  for (const s of mySlabs) pop[s.g - 1]++;
  return pop;
}
export const higherThan = (pop, g) => pop.slice(g).reduce((a, b) => a + b, 0);

// ---- 23, 24, 25: certificate, timeline, net worth -----------------------------------------
export function recordWorth(col, value, now = Date.now()) {
  if (!col.worth) col.worth = [];
  const last = col.worth[col.worth.length - 1];
  const v = Math.round(value);
  if (last && now - last[0] < 10 * 60000) { last[1] = v; return; }
  col.worth.push([now, v]);
  if (col.worth.length > 200) col.worth.splice(0, col.worth.length - 200);
}

// ---- 26, 27, 28, 29, 31, 32: the room ---------------------------------------------------------
export const FURNITURE = [
  { id: 'lava', name: 'Lava lamp', kind: 'lamp', usd: 40, g: '🛢', note: 'Blobs go up, blobs come down.' },
  { id: 'desk-lamp', name: 'Green banker\'s lamp', kind: 'lamp', usd: 180, g: '💡', note: 'For reading fine print on sleeves.' },
  { id: 'neon', name: 'Neon sign that says RIP', kind: 'lamp', usd: 950, g: '🔆', note: 'It means the packs. Probably.' },
  { id: 'poster-dragon', name: 'Dragon poster', kind: 'poster', usd: 25, g: '🐉', note: 'A big red dragon. Thumbtacks included.' },
  { id: 'poster-wizard', name: 'Wizard poster', kind: 'poster', usd: 25, g: '🧙', note: 'A wizard pointing at you. Encouragingly.' },
  { id: 'poster-chart', name: 'Price chart, framed', kind: 'poster', usd: 300, g: '📈', note: 'One line, going up. Hopefully.' },
  { id: 'rug-shag', name: 'Orange shag rug', kind: 'rug', usd: 120, g: '🟧', note: 'It has seen things.' },
  { id: 'rug-mana', name: 'Five-colour rug', kind: 'rug', usd: 600, g: '🌈', note: 'White, blue, black, red and green.' },
  { id: 'rug-persian', name: 'Very serious rug', kind: 'rug', usd: 45000, g: '🟥', note: 'Hand-knotted. Do not spill soda.' },
  { id: 'shelf-pine', name: 'Pine shelf', kind: 'shelf', usd: 90, g: '🪵', note: 'Holds about forty binders and one plant.' },
  { id: 'shelf-glass', name: 'Glass shelf with lights', kind: 'shelf', usd: 2400, g: '🪟', note: 'The lights are not a shine on the cards. They light the shelf.' },
  { id: 'case', name: 'Glass display case for slabs', kind: 'case', usd: 1500, g: '🗄', note: 'Holds your four best slabs, front and centre.' },
  { id: 'case2', name: 'Second display case', kind: 'case', usd: 2500, g: '🗄', note: 'Four more slabs.' },
  { id: 'case3', name: 'Museum display case', kind: 'case', usd: 25000, g: '🏛', note: 'Velvet inside. Four more slabs.' },
  { id: 'beanbag', name: 'Beanbag chair', kind: 'seat', usd: 60, g: '🛋', note: 'Once you sit down you live there now.' },
  { id: 'throne', name: 'Gaming throne', kind: 'seat', usd: 8000, g: '👑', note: 'Not for gaming. For sitting on, near cards.' },
  { id: 'fridge', name: 'Mini fridge', kind: 'misc', usd: 150, g: '🧊', note: 'Full of soda. Nowhere near the cards.' },
  { id: 'safe', name: 'Card safe', kind: 'misc', usd: 3500, g: '🔒', note: 'Fireproof. Lyle-proof, mostly.' },
  { id: 'plant', name: 'A plant', kind: 'misc', usd: 15, g: '🪴', note: 'It needs water. You will forget.' },
  { id: 'aquarium', name: 'Fish tank', kind: 'misc', usd: 700, g: '🐠', note: 'The fish is named Shivan. It is not a dragon.' },
];
export const THEMES = {
  basement: { name: '90s basement', usd: 0, note: 'Wood panelling, a dehumidifier, a TV with a dial.' },
  dorm: { name: 'Dorm room', usd: 2000, note: 'String lights, a futon, a roommate who is never there.' },
  penthouse: { name: 'Penthouse vault', usd: 2000000, note: 'Floor-to-ceiling windows and a steel door. Very quiet.' },
};
export const CAT = {
  name: 'Mox',
  lines: ['Mox is sitting on the binder. Mox will not be moving.', 'Mox has chosen the Alpha binder as a bed.', 'Mox looked at the Black Lotus and yawned.', 'Mox knocked a penny sleeve off the desk. On purpose.', 'Mox is purring on your trade binder. The trades can wait.', 'Mox sat on the keyboard. Your search is now "gggggggg".'],
  shoo: ['You lift Mox off the binder. Mox comes right back.', 'Mox leaves, offended, and sits on the slab box instead.', 'You offer a treat. Mox takes the treat and stays.', 'Mox slides off slowly, looking at you the whole time.'],
};
export const HOLIDAY = { lights: 'String lights across the shelves', wreath: 'A wreath made of penny sleeves', tree: 'A small tree with toploader ornaments' };

// ---- 30: the guestbook --------------------------------------------------------------
export const GUESTS = ['Lyle', 'Old Fern', 'Captain Toploader', 'Your neighbour', 'A delivery driver', 'Quill Ashby', 'Mint Condition Marjorie', 'Your cousin', 'The binder cat', 'A very lost pizza courier', 'Silent Theo', 'Bulk Barry'];
export const GUEST_LINES = [
  'Great collection! Do not tell Lyle I said that.', 'I touched nothing. Except the beanbag.', 'This room smells like 1994 in the best way.', 'Ten out of ten, would visit again.',
  'You have a lot of Islands. Respect.', 'Came for the slabs, stayed for the soda.', 'I counted the wrappers. You have a problem. A good problem.', 'The cat let me sit down! Historic.',
  'Signing this so the appraiser knows I was here first.', 'Your binder pages are straighter than my life.', 'Who keeps a guestbook in a card room? You. You do. I love it.', 'I am writing this in pencil in case you get famous.',
  'Thanks for the tour. The Lotus waved at me.', 'Delivered a package. Got a tour. Best day.', 'Hi it is me, I signed twice.', '(a drawing of a dragon)',
];

// ---- 33, 34: the rival collector ------------------------------------------------------
export const RIVAL = {
  name: 'Quill Ashby', handle: 'quillpulls', chat: 'QuillPullsPower', c: '#7d4fd6',
  brags: [
    'Just pulled {name} out of a {set} pack. First try. Again.', 'Opened {set} this morning. {name}. In my sleep, basically.', 'Not to brag but {name} from {set}. Okay to brag a little.',
    'Woke up, ripped {set}, got {name}. Normal Tuesday for me.', '{name} from a {set} pack, and I had my eyes closed. Literally.', 'Someone please tell {you} I pulled {name}. I want them to know.',
    'My {set} binder is full. Yours? Asking for me.', 'Sent {name} to VHG. Expecting a 10. Always expecting a 10.',
  ],
  chatLines: [
    'nice pull. I had two of those last week', 'cute. my binder has that card in three conditions', 'is this the stream where the packs are worse than mine', 'I pulled that card already. twice. on stream. with more viewers',
    'GG I guess. not a real GG. a small gg', 'interesting choice to open that set. bold. wrong but bold', 'congrats!! (I have one in a 10)', 'brb opening the same pack to show how it is done',
  ],
  room: ['Quill\'s room is white and very clean. You are asked to take your shoes off.', 'There is a portrait of Quill above the fireplace. Quill is holding a slab in it.', 'Every slab is lit from below like a museum. There is a velvet rope.'],
  host: ['Quill: Do not touch the glass. It is very special glass.', 'Quill: These are my worst cards. The good ones are in the bank.', 'Quill: Oh, that one? I forgot I had that.', 'Quill: You can look. Looking is free. For now.'],
};
export function rivalShelf(pool, now = Date.now()) {
  const day = dayIndex(now);
  const r = makeRng(day * 17 + 3);
  const rares = pool.filter(([c]) => c.r === 'rare' && !isBasicLand(c)).sort((a, b) => b[0].p - a[0].p);
  if (!rares.length) return { cards: [], slabs: [], value: 0 };
  const top = rares.slice(0, Math.max(12, Math.floor(rares.length / 3)));
  const cards = [];
  const seen = new Set();
  for (let i = 0; i < 60 && cards.length < 12; i++) { const x = pickR(top, r); if (!seen.has(x[0].id)) { seen.add(x[0].id); cards.push(x); } }
  const slabs = cards.slice(0, 6).map(([c, code]) => ({ c, code, g: 7 + Math.floor(r() * 4) }));
  const value = Math.round(cards.reduce((a, [c]) => a + c.p, 0) + slabs.reduce((a, s) => a + slabValue(s.c, s.g) - s.c.p, 0) + 1e6 + day % 97 * 12000);
  return { cards, slabs, value };
}
export function rivalBrag(pool, rng = Math.random, you = 'you') {
  const rares = pool.filter(([c]) => c.r === 'rare' && !isBasicLand(c)).sort((a, b) => b[0].p - a[0].p).slice(0, 40);
  if (!rares.length) return null;
  const [c, , short] = pickR(rares, rng);
  return pickR(RIVAL.brags, rng).replace('{name}', c.n).replace('{set}', short || 'old').replace('{you}', you);
}

// ---- 35, 36: Lyle's mom, Lyle's birthday ----------------------------------------------------
export const MOM = {
  call: ['📞 Lyle\'s phone rings. The ringtone is a cartoon theme song.', '📞 Lyle\'s phone buzzes. The screen says MOM with three hearts.', '📞 A phone rings somewhere in Lyle\'s backpack.'],
  talk: [
    ['Lyle', 'MOM. I am in the MIDDLE of a TRADE.'], ['Lyle', 'No, I did not eat the lasagna. Okay I ate some of the lasagna.'], ['Lyle', 'Yes I am wearing a jacket. It is in the car. The car is near me.'],
    ['Lyle', 'It is NOT a toy, it is a COLLECTIBLE.'], ['Lyle', 'Can you tape the game for me? No, the other one.'], ['Lyle', 'I love you too. Yes. I said it. Bye. BYE.'],
    ['Lyle', 'Mom says hi. She says you seem nice and I should "learn from you."'], ['Lyle', 'She wants to know if you want leftovers. There is a lot of lasagna.'],
  ],
  back: ['Sorry. Where were we.', 'Okay. Back to business. Very serious business.', 'That did not happen. Continue.', 'My mom is great. Anyway. The trade.'],
};
export const PARTY = {
  // Lyle's birthday week falls in the middle of December
  start: [11, 14], end: [11, 20],
  invite: 'You are invited to LYLE\'S BIRTHDAY. Bring a card. Not a bad one.',
  events: [
    'The party is in Lyle\'s mom\'s basement. The balloons say "Happy Retirement." They were on sale.', 'Lyle\'s cake is shaped like a booster pack. It is lemon. Lyle hates lemon. Lyle cries a little.',
    'The party game is "guess the price of my binder." Nobody guesses right. Lyle wins, as the host, somehow.', 'Lyle\'s cousin brought a karaoke machine. It only plays one song. It plays it nine times.',
    'Lyle opens a present. It is socks with card backs on them. Lyle puts them on immediately.', 'Lyle\'s mom brings out a tray of tiny hot dogs and tells everyone Lyle was a "very sensitive baby."',
    'The piñata is shaped like a Black Lotus. Nobody will hit it. It feels wrong.', 'Lyle blows out the candles and wishes out loud for a Mox. That ruins it. Everyone knows the rules.',
    'Someone sits on a box of Lyle\'s commons. The commons are fine. Lyle is not.', 'Lyle gives a speech. It is twenty minutes long and mostly about Homelands.',
  ],
  gift: ['Lyle holds your gift up to the light for a very long time.', 'Lyle says "I already have this," then adds it to the binder anyway.', 'Lyle hugs you. It goes on a little long.', 'Lyle puts your card in a toploader, then a second toploader.'],
};
export function isLyleBirthday(now = new Date()) {
  return now.getMonth() === 11 && now.getDate() >= PARTY.start[1] && now.getDate() <= PARTY.end[1];
}

// ---- 37: the insurance appraiser -----------------------------------------------------
export const APPRAISER = {
  name: 'Pat Valentine, Licensed Appraiser (pretend)',
  walk: ['Pat puts on white gloves. Pat puts on a second pair of white gloves.', 'Pat taps the glass of a display case and writes something down.', 'Pat sniffs a binder and nods gravely.', 'Pat measures the room with a tape measure. Nobody knows why.', 'Pat asks if the cat is insured. The cat is not insured.', 'Pat sits on the beanbag and has to be helped up.'],
  notes: ['Strong collection. Some of it is in a shoebox, which is a choice.', 'The cat poses a risk to the binders. Recommend a second cat to distract the first cat.', 'Slabs are in excellent shape. The commons are in a pile, which is fine.', 'Very good. Would appraise again.'],
};

// ---- 38: the buyer who says the card never arrived -------------------------------------------
export const NEVER = {
  claim: ['Hi, the card never arrived. Please refund. Thx.', 'never got it. pls advise. also the box was empty. also there was no box.', 'Item not received. I checked everywhere. Even the fridge.'],
  proof: ['You send a photo of the tracking page and the porch camera clip.', 'You send the tracking number and a polite note.', 'You send a video of you packing it, with timestamps.'],
  found: ['The buyer writes back: "oh. it was in the recycling. my bad 👍"', 'The buyer writes back: "my roommate had it. sorry. great card btw."', 'The buyer writes back: "found it under the doormat. 5 stars."'],
  refund: ['You refund the buyer. They keep the card. You stare at the wall for a while.', 'You refund it to keep the peace. Lyle calls you "soft."'],
};

// ---- 39, 40, 41: the press --------------------------------------------------------------
export const PAPER = {
  name: 'The Daily Cardboard', price: 'Fifty cents',
  heads: [
    'LOCAL COLLECTOR PULLS {name}, SCREAMS', '{name} FOUND IN PACK; NEIGHBOURS REPORT "A LOT OF YELLING"', 'RESIDENT OPENS PACK, FINDS {name}, CALLS MOTHER',
    'CARDBOARD WORTH {price} PULLED IN QUIET SUBURB', '{name}! TOWN STUNNED', 'EXPERTS BAFFLED AS {name} TURNS UP IN ORDINARY PACK',
  ],
  subs: ['Mayor declares "it\'s just a card," is booed.', 'Cat unimpressed, sources say.', 'Lyle declines to comment, then comments for an hour.', 'Weather: cloudy, with a chance of more packs.'],
  side: ['Area cat sits on binder, refuses to move', 'Shoebox found at garage sale, contents "mostly Islands"', 'Opinion: Homelands is good, actually', 'Local dealer "will not do bundles"', 'Lost: one toploader. Reward.'],
};
export const NEWS_TV = {
  name: 'Channel 6 Eyewitness Cardboard Report',
  intro: ['We are live outside the home of a local collector who just pulled something big.', 'Breaking news from the world of old cardboard.', 'Our reporter is on the scene. The scene is your basement.'],
  qs: [
    ['How did it feel when you saw it?', ['I blacked out a little.', 'Honestly? Like I was born for this.', 'I yelled. The neighbours yelled back.']],
    ['What will you do with it?', ['Put it in a toploader and never touch it again.', 'Show it to Lyle, slowly.', 'Frame it next to my diploma.']],
    ['Any advice for young collectors?', ['Sleeve everything. Even the Islands.', 'Do not trust anyone selling a "photo of card."', 'Open packs. Always open packs.']],
  ],
  outro: ['Back to you in the studio, where it is warm.', 'Reporting live from a basement, this has been Channel 6.', 'In other news, a cat sat on a binder. Details at eleven.'],
};
export const MAGAZINE = {
  name: 'Old Cardboard Monthly',
  lines: ['Inside the {title}', '{grade} {name}: the slab everyone is talking about', 'How to sleeve like a pro', 'Is your shoebox worth millions? (No.)', 'Lyle: an interview (we regret it)', 'Ten rugs to put under your binder'],
};

// ---- 42, 43: Hearsay trending and verified whales ---------------------------------------------
export const TRENDING = ['#BlackLotusWatch', '#OpenHomelands', '#SleeveEverything', '#VHGtens', '#WhoKeepsGradingThese', '#ShoeboxFinds', '#ExFedLostItAgain', '#PackSniffing', '#CardShowWeekend', '#LyleWasRight', '#Pop1Club', '#AdventPacks', '#SummerMagicHunt', '#SquareCorners', '#BulkBinDiving', '#FleaBayFails', '#BinderCat', '#FBBseason'];
export const WHALES = ['Binder Baron', 'Old School Archive', 'Sealed Vault Weekly', 'Quill Ashby'];
export function trending(day = dayIndex(), extra = []) {
  const r = makeRng(day * 23 + 5);
  const list = [...extra];
  const pool = TRENDING.slice();
  while (list.length < 5 && pool.length) list.push(pool.splice(Math.floor(r() * pool.length), 1)[0]);
  return list.slice(0, 5).map((t, i) => ({ t, n: Math.round((5 - i) * (800 + r() * 4200)) }));
}

// ---- 44, 45: the bank statement and the tax letter ---------------------------------------------
export const STATEMENT = {
  bank: 'First Pretend Savings',
  silly: [['Penny sleeves (emotional support)', 12.99], ['Toploader subscription you forgot about', 9.99], ['Soda, mini fridge restock', 14.5], ['Late fee on a library book about Magic', 2.25], ['Cat treats (bribes)', 8.75], ['Gas to the card show', 31.2], ['Pizza for Lyle (non-negotiable)', 18.0], ['Rubber bands, assorted', 1.49], ['Card-show nachos', 7.5], ['Replacement beanbag beans', 22.0]],
};
export const TAX = {
  office: 'Department of Pretend Revenue',
  lines: [
    'Our records show you turned cardboard into more cardboard and some of it is worth a lot now.', 'We would like to know how a pack bought for very little became a slab worth very much. We are not mad. We are curious.',
    'Please do not send us cards as payment. Last year somebody sent us 4,000 Islands.', 'This letter is play money talk only. Nothing here is real, and neither is this department.',
  ],
};

// ---- 46, 47, 48, 49, 50: stream extras -------------------------------------------------------
export const CLIP_TITLES = {
  hit: ['THE PULL THAT BROKE CHAT ({name})', 'I can\'t believe I pulled {name} (REAL)', '{name}?!?! (gone wrong) (not clickbait)', 'mom come look ({name})', 'Chat predicted {name} and it HAPPENED', 'the {name} pull, 4K, no commentary, just screaming'],
  grail: ['THE GRAIL. AT LAST. ({name})', 'after {n} packs... {name}', 'GRAIL PULLED, crying edition'],
  low: ['the worst pack ever opened, live', 'I lost {price} in one pack and chat laughed', 'brick after brick (a documentary)'],
  gem: ['VHG 10 REVEAL ({name})', 'GEM MINT and I screamed'],
  lost: ['ExFed lost my {name} (live reaction)', 'where is my card, ExFed (part 1 of ???)'],
};
export const AWARDS = {
  host: 'Your host for tonight: LyleTheCollector, in a rented tuxedo.',
  cats: [
    ['Pull of the Year', 'hit'], ['Biggest Brick', 'brick'], ['Most Packs in One Night', 'night'], ['Best Slab', 'slab'],
    ['The Homelands Award for Patience', 'homie'], ['Clip of the Year', 'clip'], ['The Lyle Award for Being Lyle', 'lyle'],
  ],
  speech: ['I want to thank my binder, my sleeves and the cat.', 'This award goes to everyone who ever opened a pack and got an Island.', 'I did not prepare a speech. I prepared a pack. Can I open it?', 'Thank you, chat. You were all very loud.'],
};
export const fillName = (t, v) => t.replace(/\{(\w+)\}/g, (m, k) => (k in v ? v[k] : m));
export const clipTitle = (kind, v, rng = Math.random) => fillName(pickR(CLIP_TITLES[kind] || CLIP_TITLES.hit, rng), v);
export function addClip(col, clip) {
  if (!col.clips) col.clips = [];
  col.clips.push(clip);
  if (col.clips.length > 60) col.clips.splice(0, col.clips.length - 60);
}
export function addPress(col, item) {
  if (!col.press) col.press = [];
  col.press.push(item);
  if (col.press.length > 60) col.press.splice(0, col.press.length - 60);
}
export { h32, pickR };
