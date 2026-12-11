// Pure logic: sets, pack building and the collection. No DOM here, so it can be tested in Node.

export const SETS = [
  { code: 'lea', short: 'Alpha', name: 'Limited Edition Alpha', year: 1993, edition: 'Limited Edition', feature: 'Shivan Dragon', theme: 'alpha' },
  { code: 'leb', short: 'Beta', name: 'Limited Edition Beta', year: 1993, edition: 'Limited Edition', feature: 'Serra Angel', theme: 'beta' },
  { code: '2ed', short: 'Unlimited', name: 'Unlimited Edition', year: 1993, edition: 'Unlimited Edition', feature: 'Lord of the Pit', theme: 'unlimited' },
  { code: '3ed', short: 'Revised', name: 'Revised Edition', year: 1994, edition: 'Revised Edition', feature: 'Sengir Vampire', theme: 'revised' },
];

export const setByCode = (code) => SETS.find((s) => s.code === code);

// A booster from these sets held 15 cards: 11 commons (basic lands came from the
// common sheet), 3 uncommons and 1 rare.
export const PACK_LAYOUT = [
  ['common', 11],
  ['uncommon', 3],
  ['rare', 1],
];
export const RARITY_ORDER = { rare: 0, uncommon: 1, common: 2 };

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
  };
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

// Returns 15 cards in reveal order: commons, then uncommons, then the rare last.
export function buildPack(cards, rng = Math.random) {
  const pools = { common: [], uncommon: [], rare: [] };
  for (const c of cards) (pools[c.r] || pools.rare).push(c);
  const pack = [];
  for (const [rarity, count] of PACK_LAYOUT) {
    let pool = pools[rarity];
    if (!pool.length) pool = pools.common.length ? pools.common : cards;
    const picks = pickDistinct(pool, count, rng);
    // Lands sit at the front of the commons, the way they were tucked into packs.
    if (rarity === 'common') picks.sort((a, b) => Number(isBasicLand(b)) - Number(isBasicLand(a)));
    pack.push(...picks);
  }
  return pack;
}

// ---- Collection ----------------------------------------------------------

export const COLLECTION_KEY = 'packritual:collection:v1';

export function emptyCollection() {
  return { v: 1, cards: {}, packs: {}, opened: 0, lastAt: 0 };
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
  const fresh = new Set();
  for (const card of pack) {
    if (!col.cards[card.id]) fresh.add(card.id);
    col.cards[card.id] = (col.cards[card.id] || 0) + 1;
  }
  col.packs[setCode] = (col.packs[setCode] || 0) + 1;
  col.opened = Object.values(col.packs).reduce((a, b) => a + b, 0);
  col.lastAt = now;
  return fresh;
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
