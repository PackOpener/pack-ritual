// Pure logic: sets, pack building and the collection. No DOM here, so it can be tested in Node.

// Pack art: the booster front from a post in the r/oldschoolmtg community on Reddit,
// set in a drawn foil wrapper (see img/packs/README.md). Alpha and Beta share one pack;
// Unlimited and Revised add their edition line like the real packs. `tear` is where the top crimp rips off.
export const SETS = [
  { code: 'lea', short: 'Alpha', name: 'Limited Edition Alpha', year: 1993, edition: 'Limited Edition', stamp: null, theme: 'alpha', photo: 'img/packs/alpha.png?v=10', ar: 640 / 1155, tear: 0.07, sealed: { usd: 30950, src: 'TCGplayer market price, via TCG Price Lookup', on: '2026-12-11' },
    box: 'img/starters/alpha.jpg?v=18', rulebook: { pages: 32, cover: 'Bog Wraith' },
    starter: { usd: 45600, src: 'Fanatics Collect auction sale', on: '2023-05-05' },
    display: 'img/displays/alpha.jpg?v=18', boxSealed: { usd: 720000, src: 'Card Kingdom asking price, out of stock', on: '2026-12-11' } },
  { code: 'leb', short: 'Beta', name: 'Limited Edition Beta', year: 1993, edition: 'Limited Edition', stamp: null, theme: 'beta', photo: 'img/packs/alpha.png?v=10', ar: 640 / 1155, tear: 0.07, sealed: { usd: 8922, src: 'PriceCharting, sealed pack', on: '2026-11-23' },
    box: 'img/starters/alpha.jpg?v=18', rulebook: { pages: 40, cover: 'Bog Wraith' },
    starter: { usd: 15600, src: 'Fanatics Collect auction sale', on: '2023-06-09' },
    display: 'img/displays/alpha.jpg?v=18', boxSealed: { usd: 252000, src: 'Card Kingdom asking price, out of stock', on: '2026-10-27' } },
  { code: '2ed', short: 'Unlimited', name: 'Unlimited Edition', year: 1993, edition: 'Unlimited Edition', stamp: 'under', theme: 'unlimited', photo: 'img/packs/unlimited.png?v=10', ar: 640 / 1155, tear: 0.07, sealed: { usd: 3420, src: 'PriceCharting, sealed pack', on: '2026-10-27' },
    box: 'img/starters/unlimited.jpg?v=18', rulebook: { pages: null, cover: null },
    starter: { usd: 14000, src: 'Card Kingdom asking price', on: '2026-12-11' },
    display: 'img/displays/unlimited.jpg?v=18', boxSealed: { usd: 108000, src: 'Card Kingdom asking price, out of stock', on: '2026-11-24' } },
  { code: '3ed', short: 'Revised', name: 'Revised Edition', year: 1994, edition: 'Revised Edition', stamp: 'over', theme: 'revised', photo: 'img/packs/revised.png?v=10', ar: 640 / 1155, tear: 0.07, sealed: { usd: 350, src: 'PriceCharting, sealed pack', on: '2026-11-18' },
    box: 'img/starters/revised.jpg?v=18', rulebook: { pages: null, cover: null },
    starter: { usd: 985, src: 'PriceCharting, sealed starter deck', on: '2026-12-11' },
    display: 'img/displays/revised.jpg?v=18', boxSealed: { usd: 13670, src: 'Average of listings, via MTGStocks', on: '2026-12-11' } },
];

export const setByCode = (code) => SETS.find((s) => s.code === code);

// A booster held 15 cards cut from three print sheets: 11 from the common sheet,
// 3 from the uncommon sheet and 1 from the rare sheet. A starter deck held 60:
// 45 common-sheet cards, 13 uncommon-sheet cards and 2 rare-sheet cards.
export const PACK_LAYOUT = [
  ['common', 11],
  ['uncommon', 3],
  ['rare', 1],
];
export const STARTER_LAYOUT = [
  ['common', 45],
  ['uncommon', 13],
  ['rare', 2],
];

// Each sheet was 11 x 11 = 121 cards. Every common, uncommon and rare appears once on
// its sheet, and basic lands fill the other slots, so a basic land can turn up in place
// of a common, an uncommon or (before Revised) the rare. Land counts per sheet come from
// the Collation Project (lethe.xyz/mtg/collation); Alpha's uncommon and rare sheets are
// assumed to match Beta's, as that project does.
const BETA_COMMON_LANDS = { Plains: 8, Island: 10, Swamp: 9, Mountain: 10, Forest: 9 };
const BETA_UNCOMMON_LANDS = { Plains: 6, Island: 2, Swamp: 6, Mountain: 6, Forest: 6 };
export const SHEET_LANDS = {
  lea: { common: { Plains: 9, Island: 10, Swamp: 9, Mountain: 9, Forest: 10 }, uncommon: BETA_UNCOMMON_LANDS, rare: { Island: 5 } },
  leb: { common: BETA_COMMON_LANDS, uncommon: BETA_UNCOMMON_LANDS, rare: { Island: 4 } },
  '2ed': { common: BETA_COMMON_LANDS, uncommon: BETA_UNCOMMON_LANDS, rare: { Island: 4 } },
  '3ed': { common: BETA_COMMON_LANDS, uncommon: BETA_UNCOMMON_LANDS, rare: {} },
};
export const RARITY_ORDER = { rare: 0, uncommon: 1, common: 2 };

// What a sealed pack sells for today. These don't update by themselves: each figure
// is a snapshot from the source named, on the date given.
// Many old rares have no US price on Scryfall, only a Cardmarket price in euros.
// Those use this rate (European Central Bank, via Frankfurter, Dec 10, 2026).
export const EUR_USD = { rate: 1.0855, on: '2026-12-10' };

export const SEALED_NOTE = 'Sealed pack values are snapshots and do not update by themselves.';

// Keep only what the app needs from a Scryfall card object.
export function normalizeCard(c) {
  const uris = c.image_uris || (c.card_faces && c.card_faces[0] && c.card_faces[0].image_uris) || {};
  return {
    id: String(c.id),
    n: String(c.name || ''),
    cn: String(c.collector_number || ''),
    r: ['common', 'uncommon', 'rare'].includes(c.rarity) ? c.rarity : 'rare',
    t: String(c.type_line || ''),
    m: String(c.mana_cost || ''),
    a: String(c.artist || ''),
    c: Array.isArray(c.colors) ? c.colors.join('') : '',
    img: String(uris.normal || ''),
    ...priceOf(c),
  };
}

// Scryfall's USD price (TCGplayer market price). When there is none, the Cardmarket
// euro price converted to dollars, marked with pe. p is null when neither exists.
function priceOf(c) {
  const pr = (c && c.prices) || {};
  const usd = Number(pr.usd);
  if (Number.isFinite(usd) && usd > 0) return { p: usd };
  const eur = Number(pr.eur);
  if (Number.isFinite(eur) && eur > 0) return { p: Math.round(eur * EUR_USD.rate * 100) / 100, pe: true };
  return { p: null };
}

// A card's price as text: "$12.50", "≈$400" when converted from euros, or null.
export function priceText(card, copies = 1) {
  if (!card || typeof card.p !== 'number') return null;
  return (card.pe ? '≈' : '') + money(card.p * copies);
}

// Sum of card prices. `unpriced` counts the cards that have no price.
export function sumValue(cards) {
  let total = 0, unpriced = 0;
  for (const c of cards) {
    if (typeof c.p === 'number') total += c.p; else unpriced++;
  }
  return { total: Math.round(total * 100) / 100, unpriced };
}

// Value of what the collection holds of one set, counting every copy.
export function collectionValue(col, cards) {
  let total = 0, unpriced = 0, copies = 0;
  for (const c of cards) {
    const n = col.cards[c.id] || 0;
    if (!n) continue;
    copies += n;
    if (typeof c.p === 'number') total += c.p * n; else unpriced += n;
  }
  return { total: Math.round(total * 100) / 100, unpriced, copies };
}

export function money(v, cents = v < 100) {
  return '$' + v.toLocaleString('en-US', { minimumFractionDigits: cents ? 2 : 0, maximumFractionDigits: cents ? 2 : 0 });
}

// Scryfall image URLs differ only by the size folder, so one URL gives the others.
export function imageUrl(card, size = 'normal') {
  if (!card || !card.img) return '';
  return size === 'normal' ? card.img : card.img.replace('/normal/', `/${size}/`);
}

export const isBasicLand = (card) => /^Basic Land/.test(card.t);

export function colorKey(card) {
  if (card.c && card.c.length > 1) return 'M';
  if (card.c && card.c.length === 1) return card.c;
  if (/Land/.test(card.t)) return 'L';
  return 'A'; // artifacts and other colourless cards
}

export function sortByNumber(cards) {
  return [...cards].sort((a, b) => {
    const na = parseInt(a.cn, 10), nb = parseInt(b.cn, 10);
    if (na !== nb) return (isNaN(na) ? 1e9 : na) - (isNaN(nb) ? 1e9 : nb);
    return a.cn.localeCompare(b.cn) || a.n.localeCompare(b.n);
  });
}

// Small seeded generator, used by tests. The app uses Math.random.
export function makeRng(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pickDistinct(pool, count, rng) {
  const out = [];
  let left = [...pool];
  for (let i = 0; i < count; i++) {
    if (!left.length) left = [...pool]; // tiny pools may repeat
    if (!left.length) break;
    const k = Math.floor(rng() * left.length);
    out.push(left[k]);
    left.splice(k, 1);
  }
  return out;
}

// One print sheet as a list of slots: each card of that rarity once, plus the basic
// lands that shared the sheet, spread evenly over the land's art versions.
export function buildSheet(cards, rarity, lands = {}) {
  const slots = cards.filter((c) => c.r === rarity && !isBasicLand(c));
  const versions = {};
  for (const c of cards) if (isBasicLand(c)) (versions[c.n] = versions[c.n] || []).push(c);
  for (const [name, count] of Object.entries(lands)) {
    const v = versions[name];
    if (!v || !v.length) continue;
    for (let i = 0; i < count; i++) slots.push(v[i % v.length]);
  }
  return slots;
}

// Cuts a product from the sheets. Slots are drawn without repeats, so a card can't show
// up twice in one pack, except a basic land, which fills several slots of a sheet.
// Each card comes back as a copy with `slot` saying which sheet it was cut from.
// Returned in reveal order: commons, then uncommons, then rares last.
export function cutFromSheets(cards, setCode, layout, rng = Math.random) {
  const lands = SHEET_LANDS[setCode] || SHEET_LANDS.leb;
  const out = [];
  for (const [rarity, count] of layout) {
    let sheet = buildSheet(cards, rarity, lands[rarity]);
    if (!sheet.length) sheet = buildSheet(cards, 'common', lands.common);
    if (!sheet.length) sheet = cards;
    const picks = pickDistinct(sheet, count, rng);
    // Lands sit at the front of the commons, the way they were tucked into packs.
    if (rarity === 'common') picks.sort((a, b) => Number(isBasicLand(b)) - Number(isBasicLand(a)));
    for (const c of picks) out.push({ ...c, slot: rarity });
  }
  return out;
}

export const buildPack = (cards, setCode, rng = Math.random) => cutFromSheets(cards, setCode, PACK_LAYOUT, rng);
export const buildStarter = (cards, setCode, rng = Math.random) => cutFromSheets(cards, setCode, STARTER_LAYOUT, rng);

// A booster box (the display box shops opened) held 36 sealed packs.
export const BOX_PACKS = 36;
export function buildBox(cards, setCode, rng = Math.random) {
  return Array.from({ length: BOX_PACKS }, () => buildPack(cards, setCode, rng));
}

// ---- Collection ----------------------------------------------------------

export const COLLECTION_KEY = 'packritual:collection:v1';

export function emptyCollection() {
  return { v: 1, cards: {}, packs: {}, decks: {}, boxes: {}, opened: 0, lastAt: 0 };
}

export function sanitizeCollection(raw) {
  const col = emptyCollection();
  if (!raw || typeof raw !== 'object') return col;
  if (raw.cards && typeof raw.cards === 'object') {
    for (const [id, n] of Object.entries(raw.cards)) {
      const k = Math.floor(Number(n));
      if (/^[0-9a-f-]{36}$/i.test(id) && k > 0) col.cards[id] = Math.min(k, 99999);
    }
  }
  if (raw.packs && typeof raw.packs === 'object') {
    for (const s of SETS) {
      const k = Math.floor(Number(raw.packs[s.code]));
      if (k > 0) col.packs[s.code] = k;
    }
  }
  if (raw.decks && typeof raw.decks === 'object') {
    for (const s of SETS) {
      const k = Math.floor(Number(raw.decks[s.code]));
      if (k > 0) col.decks[s.code] = k;
    }
  }
  if (raw.boxes && typeof raw.boxes === 'object') {
    for (const s of SETS) {
      const k = Math.floor(Number(raw.boxes[s.code]));
      if (k > 0) col.boxes[s.code] = k;
    }
  }
  col.opened = Object.values(col.packs).reduce((a, b) => a + b, 0);
  col.lastAt = Number(raw.lastAt) || 0;
  return col;
}

export function loadCollection(storage) {
  try {
    return sanitizeCollection(JSON.parse(storage.getItem(COLLECTION_KEY) || 'null'));
  } catch {
    return emptyCollection();
  }
}

export function saveCollection(storage, col) {
  try {
    storage.setItem(COLLECTION_KEY, JSON.stringify(col));
    return true;
  } catch {
    return false;
  }
}

// Adds a pack's cards. Returns the ids that were new to the collection.
export function addPack(col, setCode, pack, now = Date.now()) {
  const fresh = addCards(col, pack);
  col.packs[setCode] = (col.packs[setCode] || 0) + 1;
  col.opened = Object.values(col.packs).reduce((a, b) => a + b, 0);
  col.lastAt = now;
  return fresh;
}

// Adds a starter deck's 60 cards. Returns the ids that were new to the collection.
export function addStarter(col, setCode, deck, now = Date.now()) {
  const fresh = addCards(col, deck);
  if (!col.decks) col.decks = {};
  col.decks[setCode] = (col.decks[setCode] || 0) + 1;
  col.lastAt = now;
  return fresh;
}

// Counts a booster box as opened. Its packs' cards go in with addBoxPack, and those
// packs are not counted as loose packs, since the box is what was paid for.
export function openBox(col, setCode, now = Date.now()) {
  if (!col.boxes) col.boxes = {};
  col.boxes[setCode] = (col.boxes[setCode] || 0) + 1;
  col.lastAt = now;
}
export function addBoxPack(col, pack, now = Date.now()) {
  const fresh = addCards(col, pack);
  col.lastAt = now;
  return fresh;
}

function addCards(col, cards) {
  const fresh = new Set();
  for (const card of cards) {
    if (!col.cards[card.id]) fresh.add(card.id);
    col.cards[card.id] = (col.cards[card.id] || 0) + 1;
  }
  return fresh;
}

// What was paid for everything opened, at today's sealed values.
export function spentAtSealed(col) {
  let total = 0;
  for (const s of SETS) {
    total += (col.packs[s.code] || 0) * s.sealed.usd
      + ((col.decks && col.decks[s.code]) || 0) * s.starter.usd
      + ((col.boxes && col.boxes[s.code]) || 0) * s.boxSealed.usd;
  }
  return total;
}

// A starter deck came out of its box as cards, the rulebook and more cards. The
// app shows the commons first, then the rulebook, then the uncommons and the two
// rares, so the rare still comes last, as in a pack.
export const RULEBOOK = { rulebook: true, id: 'rulebook' };
export function starterOrder(deck, rng = Math.random) {
  // Lands are mixed in among the commons here, so the first cards aren't all basics.
  const commons = deck.filter((c) => c.slot === 'common');
  for (let i = commons.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [commons[i], commons[j]] = [commons[j], commons[i]];
  }
  const rest = deck.filter((c) => c.slot !== 'common');
  return [...commons, RULEBOOK, ...rest];
}

export function setProgress(col, cards) {
  const out = { owned: 0, total: cards.length, copies: 0, byRarity: {} };
  for (const r of ['common', 'uncommon', 'rare']) out.byRarity[r] = { owned: 0, total: 0 };
  for (const c of cards) {
    const n = col.cards[c.id] || 0;
    const b = out.byRarity[c.r];
    b.total++;
    if (n) {
      out.owned++;
      b.owned++;
      out.copies += n;
    }
  }
  return out;
}

// A ragged rip line across the pack, as [x%, y%] points from left to right.
// Seeded per set so the same pack always tears the same way.
export function ripPoints(set, steps = 34) {
  let seed = 0;
  for (const ch of set.code) seed = (seed * 31 + ch.charCodeAt(0)) >>> 0;
  const rng = makeRng(seed || 1);
  const base = set.tear * 100;
  const pts = [];
  for (let i = 0; i <= steps; i++) {
    const x = i === 0 ? 0 : i === steps ? 100 : (i / steps) * 100 + (rng() - 0.5) * 1.6;
    const amp = 0.5 + rng() * 1.6;
    const y = base + (i % 2 ? amp : -amp * 0.6) + (rng() - 0.5) * 0.8;
    pts.push([+x.toFixed(2), +y.toFixed(2)]);
  }
  return pts;
}
