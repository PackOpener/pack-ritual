// Pure logic: sets, pack building and the collection. No DOM here, so it can be tested in Node.

// Pack art: the booster front from a post in the r/oldschoolmtg community on Reddit,
// set in a drawn foil wrapper (see img/packs/README.md). Alpha and Beta share one pack;
// Unlimited and Revised add their edition line like the real packs. `tear` is where the top crimp rips off.
export const SETS = [
  { code: 'lea', short: 'Alpha', name: 'Limited Edition Alpha', year: 1993, edition: 'Limited Edition', stamp: null, theme: 'alpha', photo: 'img/packs/alpha.png?v=10', ar: 640 / 1155, tear: 0.07, sealed: { usd: 30950, src: 'TCGplayer market price, via TCG Price Lookup', on: '2026-12-11' },
    box: 'img/starters/alpha.jpg?v=45', rulebook: { pages: 32, cover: 'Bog Wraith' },
    starter: { usd: 45600, src: 'Fanatics Collect auction sale', on: '2023-05-05' },
    boxSealed: { usd: 720000, src: 'Card Kingdom asking price, out of stock', on: '2026-12-11' } },
  { code: 'leb', short: 'Beta', name: 'Limited Edition Beta', year: 1993, edition: 'Limited Edition', stamp: null, theme: 'beta', photo: 'img/packs/alpha.png?v=10', ar: 640 / 1155, tear: 0.07, sealed: { usd: 8922, src: 'PriceCharting, sealed pack', on: '2026-11-23' },
    box: 'img/starters/alpha.jpg?v=45', rulebook: { pages: 40, cover: 'Bog Wraith' },
    starter: { usd: 15600, src: 'Fanatics Collect auction sale', on: '2023-06-09' },
    boxSealed: { usd: 252000, src: 'Card Kingdom asking price, out of stock', on: '2026-10-27' } },
  { code: '2ed', short: 'Unlimited', name: 'Unlimited Edition', year: 1993, edition: 'Unlimited Edition', stamp: 'under', theme: 'unlimited', photo: 'img/packs/unlimited.png?v=10', ar: 640 / 1155, tear: 0.07, sealed: { usd: 3420, src: 'PriceCharting, sealed pack', on: '2026-10-27' },
    box: 'img/starters/unlimited.jpg?v=45', rulebook: { pages: null, cover: null },
    starter: { usd: 14000, src: 'Card Kingdom asking price', on: '2026-12-11' },
    boxSealed: { usd: 108000, src: 'Card Kingdom asking price, out of stock', on: '2026-11-24' } },
  { code: '3ed', short: 'Revised', name: 'Revised Edition', year: 1994, edition: 'Revised Edition', stamp: 'over', theme: 'revised', photo: 'img/packs/revised.png?v=10', ar: 640 / 1155, tear: 0.07, sealed: { usd: 350, src: 'PriceCharting, sealed pack', on: '2026-11-18' },
    box: 'img/starters/revised.jpg?v=45', rulebook: { pages: null, cover: null },
    starter: { usd: 985, src: 'PriceCharting, sealed starter deck', on: '2026-12-11' },
    boxSealed: { usd: 13670, src: 'Average of listings, via MTGStocks', on: '2026-12-11' } },
  // The first expansions. Their packs are drawn (no wrapper photo), with a painting from
  // the set in the window: `art` names the card. Most held 8 cards, 6 commons and 2 from
  // the uncommon sheet, where the cards Scryfall calls rare were printed fewer times.
  // Legends packs held 15 cards like the core sets. None came in starter decks.
  { code: 'arn', short: 'Arabian Nights', name: 'Arabian Nights', year: 1993, edition: 'Arabian Nights', theme: 'arn', drawn: true, black: true, art: 'Juzám Djinn', ink: '#e7c873', bg: ['#3a1747', '#1d0b26'], symbol: 'scimitar',
    layout: [['common', 6], ['upper', 2]], boxPacks: 60, ar: 640 / 1155, tear: 0.07,
    sealed: { usd: 2294, src: 'PriceCharting, sealed pack', on: '2026-12-08' },
    boxSealed: { usd: 137640, src: 'Estimate: 60 sealed packs at the pack price', on: '2026-12-08' } },
  { code: 'atq', short: 'Antiquities', name: 'Antiquities', year: 1994, edition: 'Antiquities', theme: 'atq', drawn: true, black: true, art: "Mishra's Workshop", ink: '#f0d9a0', bg: ['#5a3d1c', '#2b1a0a'], symbol: 'anvil',
    layout: [['common', 6], ['upper', 2]], boxPacks: 60, ar: 640 / 1155, tear: 0.07,
    sealed: { usd: 549, src: 'PriceCharting, sealed pack', on: '2026-12-08' },
    boxSealed: { usd: 44991, src: 'PriceCharting, sealed box', on: '2026-11-28' } },
  { code: 'leg', short: 'Legends', name: 'Legends', year: 1994, edition: 'Legends', theme: 'leg', drawn: true, black: true, art: 'Mana Drain', ink: '#f3e2b0', bg: ['#2d3f6b', '#121b33'], symbol: 'column',
    layout: [['common', 11], ['uncommon', 3], ['rare', 1]], boxPacks: 36, ar: 640 / 1155, tear: 0.07,
    sealed: { usd: 633, src: 'PriceCharting, sealed pack', on: '2026-12-08' },
    boxSealed: { usd: 22788, src: 'Estimate: 36 sealed packs at the pack price', on: '2026-12-08' } },
  { code: 'drk', short: 'The Dark', name: 'The Dark', year: 1994, edition: 'The Dark', theme: 'drk', drawn: true, black: true, art: 'Maze of Ith', ink: '#d9d4c7', bg: ['#2a2a30', '#0c0c10'], symbol: 'moon',
    layout: [['common', 6], ['upper', 2]], boxPacks: 60, ar: 640 / 1155, tear: 0.07,
    sealed: { usd: 91, src: 'PriceCharting, sealed pack', on: '2026-11-22' },
    boxSealed: { usd: 4350, src: 'PriceCharting, sealed box', on: '2026-11-22' } },
  { code: 'fem', short: 'Fallen Empires', name: 'Fallen Empires', year: 1994, edition: 'Fallen Empires', theme: 'fem', drawn: true, black: true, art: 'Hymn to Tourach', ink: '#f1e6c4', bg: ['#2f4a26', '#142010'], symbol: 'crown',
    layout: [['common', 6], ['upper', 2]], boxPacks: 60, ar: 640 / 1155, tear: 0.07,
    sealed: { usd: 11.45, src: 'PriceCharting, sealed pack', on: '2026-11-20' },
    boxSealed: { usd: 535, src: 'PriceCharting, sealed box', on: '2026-11-20' } },
  { code: 'hml', short: 'Homelands', name: 'Homelands', year: 1995, edition: 'Homelands', theme: 'hml', drawn: true, black: true, art: 'Baron Sengir', ink: '#f4e3c3', bg: ['#7a4a22', '#3a200c'], symbol: 'tower',
    layout: [['common', 6], ['upper', 2]], boxPacks: 60, ar: 640 / 1155, tear: 0.07,
    sealed: { usd: 14.24, src: 'PriceCharting, sealed pack', on: '2026-12-05' },
    boxSealed: { usd: 550, src: 'PriceCharting, sealed box', on: '2026-12-05' } },
];
for (const s of SETS) {
  if (!s.layout) s.layout = [['common', 11], ['uncommon', 3], ['rare', 1]];
  if (!s.boxPacks) s.boxPacks = 36;
  if (!('starter' in s)) s.starter = null;
  if (s.code === 'lea' || s.code === 'leb') s.black = true;
}
export const packSize = (set) => set.layout.reduce((a, [, n]) => a + n, 0);
export const boxPacksOf = (code) => (setByCode(code) || {}).boxPacks || 36;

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
// The print sheets, as recorded by the Collation Project (lethe.xyz/mtg/collation):
// each sheet is 11 rows of 11 Scryfall collector numbers, top row first, read left
// to right. Alpha's uncommon sheet was never photographed; like the Collation Project,
// it is taken to be Beta's with Alpha's own cards in the same places.
export const SHEETS = {
  lea: {
    common: '290 111 292 161 294 198 286 17 86 288 76 / 129 291 109 290 293 173 157 227 225 295 197 / 286 295 4 287 288 85 72 108 291 121 98 / 147 292 169 159 210 215 294 287 21 10 286 / 71 73 289 60 131 106 290 293 164 149 292 / 220 203 295 229 287 22 12 59 289 288 55 / 119 130 291 125 150 143 293 294 217 199 295 / 23 286 28 13 79 289 66 290 120 291 122 / 293 158 140 292 213 294 216 30 287 18 24 / 289 68 49 288 105 290 134 145 292 156 177 / 193 294 190 295 37 286 11 288 75 58 289',
    uncommon: '290 117 104 292 176 166 268 185 257 43 5 / 52 57 273 92 132 290 100 138 258 292 160 / 202 218 294 9 251 287 40 61 288 81 54 / 290 127 107 144 293 250 182 238 200 221 295 / 211 267 44 15 286 248 51 48 291 95 128 / 165 151 231 294 224 201 237 39 286 14 269 / 46 289 89 291 110 126 124 270 181 148 292 / 295 205 214 8 253 287 27 91 90 245 180 / 178 292 141 276 294 206 226 286 234 42 34 / 33 77 69 233 97 94 290 112 142 293 153 / 187 188 294 223 255 26 286 20 239 67 74',
    rare: '275 118 252 163 261 191 271 1 284 78 235 / 207 280 36 47 232 93 265 168 195 29 63 / 189 264 6 242 114 162 282 212 16 65 186 / 240 96 277 155 263 219 260 38 87 136 243 / 139 272 62 133 170 194 19 64 288 88 289 / 113 137 230 283 101 175 196 289 3 70 25 / 244 102 247 278 152 154 249 209 31 82 262 / 259 103 281 146 246 222 32 256 53 236 172 / 254 288 266 123 179 279 208 274 35 56 288 / 135 174 204 7 83 116 171 192 41 50 80 / 115 167 228 45 285 241 99 183 184 2 84',
  },
  leb: {
    common: '294 112 299 162 302 199 290 18 87 293 77 / 130 295 110 294 298 174 158 228 226 301 198 / 297 10 4 289 291 86 73 109 296 122 99 / 148 299 170 160 211 216 300 289 22 11 290 / 72 74 292 61 132 107 294 298 165 150 297 / 221 204 301 230 290 23 13 60 292 291 56 / 120 131 295 126 151 144 298 300 218 200 302 / 24 288 29 14 80 292 67 296 121 295 123 / 297 159 141 299 214 300 217 31 289 19 25 / 292 69 50 291 106 296 135 146 299 157 178 / 194 302 191 301 38 288 12 293 76 59 293',
    uncommon: '296 118 105 299 177 167 269 186 258 44 5 / 53 58 274 93 133 294 101 139 259 299 161 / 203 219 302 9 252 289 41 62 293 82 55 / 296 128 108 145 298 251 183 239 201 222 301 / 212 268 45 16 290 249 52 49 295 96 129 / 166 152 232 300 225 202 238 40 288 15 270 / 47 292 90 295 111 127 125 271 182 149 297 / 301 206 215 8 254 289 28 92 91 246 181 / 179 297 142 277 300 207 227 288 235 43 35 / 34 78 70 234 98 95 294 113 143 298 154 / 188 189 302 224 256 27 290 21 240 68 75',
    rare: '276 119 253 164 262 192 272 1 285 79 236 / 208 281 37 48 233 94 266 169 196 30 64 / 190 265 6 243 115 163 283 213 17 66 187 / 241 97 278 156 264 220 261 39 88 137 244 / 140 273 63 134 171 195 20 65 287 89 292 / 114 138 231 284 102 176 197 292 3 71 26 / 245 103 248 279 153 155 250 210 32 83 263 / 260 104 282 147 247 223 33 257 54 237 173 / 255 291 267 124 180 280 209 275 36 57 291 / 136 175 205 7 84 117 172 193 42 51 81 / 116 168 229 46 286 242 100 184 185 2 85',
  },
  '2ed': {
    common: '295 112 297 162 301 199 290 18 87 291 77 / 130 294 110 295 298 174 158 228 226 300 198 / 299 10 4 289 293 86 73 109 296 122 99 / 148 297 170 160 211 216 302 289 22 11 290 / 72 74 292 61 132 107 295 298 165 150 299 / 221 204 300 230 290 23 13 60 292 293 56 / 120 131 294 126 151 144 298 302 218 200 301 / 24 288 29 14 80 292 67 296 121 294 123 / 299 159 141 297 214 302 217 31 289 19 25 / 292 69 50 293 106 296 135 146 297 157 178 / 194 301 191 300 38 288 12 291 76 59 291',
    uncommon: '296 118 105 297 177 167 269 186 258 44 5 / 53 58 274 93 133 295 101 139 259 297 161 / 203 219 301 9 252 289 41 62 291 82 55 / 296 128 108 145 298 251 183 239 201 222 300 / 212 268 45 16 290 249 52 49 294 96 129 / 166 152 232 302 225 202 238 40 288 15 270 / 47 292 90 294 111 127 125 271 182 149 299 / 300 206 215 8 254 289 28 92 91 246 181 / 179 299 142 277 302 207 227 288 235 43 35 / 34 78 70 234 98 95 295 113 143 298 154 / 188 189 301 224 256 27 290 21 240 68 75',
    rare: '276 119 253 164 262 192 272 1 285 79 236 / 208 281 37 48 233 94 266 169 196 30 64 / 190 265 6 243 115 163 283 213 17 66 187 / 241 97 278 156 264 220 261 39 88 137 244 / 140 273 63 134 171 195 20 65 287 89 292 / 114 138 231 284 102 176 197 292 3 71 26 / 245 103 248 279 153 155 250 210 32 83 263 / 260 104 282 147 247 223 33 257 54 237 173 / 255 293 267 124 180 280 209 275 36 57 293 / 136 175 205 7 84 117 172 193 42 51 81 / 116 168 229 46 286 242 100 184 185 2 85',
  },
  '3ed': {
    common: '298 114 301 162 306 200 294 16 87 297 78 / 109 299 112 298 302 175 158 228 226 306 199 / 303 9 293 4 295 86 74 111 300 123 99 / 161 301 75 139 211 215 304 293 21 10 294 / 73 171 296 62 133 107 298 302 167 150 303 / 221 204 305 230 294 22 302 77 296 201 55 / 121 132 299 127 151 144 12 304 217 295 306 / 23 292 28 13 82 296 68 300 122 299 24 / 303 159 142 301 213 304 216 30 293 17 124 / 296 70 49 295 106 136 300 147 301 59 180 / 195 306 190 305 38 292 11 297 76 157 297',
    uncommon: '298 119 105 301 179 169 273 192 261 44 5 / 52 58 279 93 134 298 101 140 262 301 160 / 203 218 304 8 253 293 41 63 297 84 54 / 299 129 110 146 302 252 184 270 202 222 305 / 212 268 45 14 292 278 51 48 299 96 130 / 168 152 235 304 225 191 241 40 292 36 274 / 47 296 90 299 113 128 126 275 183 149 303 / 305 206 214 7 238 293 27 92 91 249 182 / 181 303 143 281 304 207 227 292 239 43 34 / 33 80 71 236 98 95 298 115 145 302 154 / 176 188 306 224 259 26 294 20 242 69 57',
    rare: '280 120 255 165 243 193 276 1 289 81 237 / 208 285 37 79 231 94 248 163 197 29 65 / 97 18 247 245 116 164 287 220 15 67 187 / 266 189 282 156 257 219 264 39 88 131 234 / 141 277 64 135 172 196 19 66 291 89 272 / 108 138 233 288 102 178 198 271 3 72 25 / 256 103 251 283 153 155 254 210 269 31 85 / 6 104 286 148 250 223 32 260 53 240 174 / 258 177 267 125 166 284 209 232 35 56 246 / 137 265 205 263 61 118 173 194 50 42 83 / 229 170 117 46 290 244 100 60 186 185 2',
  },
};

export const RARITY_ORDER = { rare: 0, uncommon: 1, common: 2 };

// What a sealed pack sells for today. These don't update by themselves: each figure
// is a snapshot from the source named, on the date given.
// Many old rares have no US price on Scryfall, only a Cardmarket price in euros.
// Those use this rate (European Central Bank, via Frankfurter, Dec 10, 2026).
export const EUR_USD = { rate: 1.0855, on: '2026-12-10' };

// A few cards trade so rarely that a market price swings with every sale, and Scryfall's
// figure for them is either missing (only a euro price) or a TCGplayer listing price well
// above what copies sell for. These use a fixed price from recent sales instead, dated.
export const PRICE_REF = {
  'b0faa7f2-b547-42c4-a810-839da50dadfe': { usd: 33261, name: 'Alpha Black Lotus' },
  'b3a69a1c-c80f-4413-a6fd-ae54cabbce28': { usd: 24477, name: 'Beta Black Lotus' },
  '4a2e428c-dd25-484c-bbc8-2d6ce10ef42c': { usd: 12598, name: 'Unlimited Black Lotus' },
};
export const PRICE_REF_NOTE = { src: 'PriceCharting ungraded price, from eBay and auction sales', on: '2026-12-03' };
// Euro-only prices are scaled up to US levels only on their first $1,000: for cards worth
// more, the euro price converted as it is already matches US sales.
export const EURO_SCALE_CAP = 1000;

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
  const eur = Number(pr.eur);
  const eu = Number.isFinite(eur) && eur > 0 ? eur : undefined;
  if (Number.isFinite(usd) && usd > 0) return eu ? { p: usd, eu } : { p: usd };
  if (eu) return { p: Math.round(eu * EUR_USD.rate * 100) / 100, pe: true, eu };
  return { p: null };
}

// Most Alpha and Beta rares have no US price on Scryfall, only Cardmarket's in euros,
// and European prices for old cards run below US ones. So a euro-only price is scaled
// by how far US prices sit above the converted euro prices for the cards of the same set
// that have both (the median, among cards worth $20 or more, kept between 0.8 and 1.6).
// Returns the cards with those prices and the factor used.
export function adjustEuroPrices(cards) {
  const ratios = [];
  for (const c of cards) if (!c.pe && typeof c.p === 'number' && c.p >= 20 && c.eu > 0) ratios.push(c.p / (c.eu * EUR_USD.rate));
  ratios.sort((a, b) => a - b);
  let k = 1;
  if (ratios.length >= 8) {
    const m = ratios.length >> 1;
    k = ratios.length % 2 ? ratios[m] : (ratios[m - 1] + ratios[m]) / 2;
    k = Math.min(1.6, Math.max(0.8, Math.round(k * 100) / 100));
  }
  const scale = (base) => Math.min(base, EURO_SCALE_CAP) * k + Math.max(0, base - EURO_SCALE_CAP);
  const out = cards.map((c) => {
    const ref = PRICE_REF[c.id];
    if (ref) { const { pe, ...rest } = c; return { ...rest, p: ref.usd, ref: true }; }
    return c.pe && c.eu > 0 ? { ...c, p: Math.round(scale(c.eu * EUR_USD.rate) * 100) / 100 } : c;
  });
  return { cards: out, k };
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

// ---- Currency ----------------------------------------------------------------
// Every price is kept in US dollars. money() shows it in the currency picked, converted
// at the day's rate. The rates come from the European Central Bank (via Frankfurter);
// this table is used when they can't be fetched.
export const RATES_FALLBACK = {
  on: '2026-12-11', src: 'European Central Bank',
  rates: { AUD: 1.5306, BRL: 5.7373, CAD: 1.4348, CHF: 0.85924, CNY: 6.6806, CZK: 22.639, DKK: 6.9086, EUR: 0.92421, GBP: 0.77177, HKD: 7.8328, HUF: 340.51, IDR: 18391, ILS: 3.3212, INR: 92.42, ISK: 126.43, JPY: 161.2, KRW: 1325.5, MXN: 19.9094, MYR: 4.173, NOK: 9.9131, NZD: 1.8544, PHP: 64.041, PLN: 4.1289, RON: 4.9437, SEK: 10.4238, SGD: 1.2961, THB: 33.96, TRY: 51.207, ZAR: 17.473 },
};
export const CURRENCIES = [
  ['USD', 'US dollar'], ['CAD', 'Canadian dollar'], ['EUR', 'Euro'], ['GBP', 'British pound'], ['AUD', 'Australian dollar'],
  ['NZD', 'New Zealand dollar'], ['JPY', 'Japanese yen'], ['KRW', 'South Korean won'], ['CNY', 'Chinese yuan'], ['HKD', 'Hong Kong dollar'],
  ['SGD', 'Singapore dollar'], ['INR', 'Indian rupee'], ['BRL', 'Brazilian real'], ['MXN', 'Mexican peso'], ['ZAR', 'South African rand'],
  ['CHF', 'Swiss franc'], ['SEK', 'Swedish krona'], ['NOK', 'Norwegian krone'], ['DKK', 'Danish krone'], ['PLN', 'Polish zloty'],
  ['CZK', 'Czech koruna'], ['HUF', 'Hungarian forint'], ['RON', 'Romanian leu'], ['TRY', 'Turkish lira'], ['ILS', 'Israeli shekel'],
  ['ISK', 'Icelandic krona'], ['IDR', 'Indonesian rupiah'], ['MYR', 'Malaysian ringgit'], ['PHP', 'Philippine peso'], ['THB', 'Thai baht'],
];
const NO_CENTS = new Set(['JPY', 'KRW', 'HUF', 'ISK', 'IDR']);
const EURO_LANDS = 'AT BE CY DE EE ES FI FR GR HR IE IT LT LU LV MT NL PT SI SK'.split(' ');
const REGION_CUR = { US: 'USD', CA: 'CAD', GB: 'GBP', AU: 'AUD', NZ: 'NZD', JP: 'JPY', KR: 'KRW', CN: 'CNY', HK: 'HKD', SG: 'SGD', IN: 'INR', BR: 'BRL', MX: 'MXN', ZA: 'ZAR', CH: 'CHF', SE: 'SEK', NO: 'NOK', DK: 'DKK', PL: 'PLN', CZ: 'CZK', HU: 'HUF', RO: 'RON', TR: 'TRY', IL: 'ILS', IS: 'ISK', ID: 'IDR', MY: 'MYR', PH: 'PHP', TH: 'THB' };
// The currency for a browser language like "en-CA" or "fr-FR"; US dollars when unsure.
export function currencyForLocale(lang) {
  const m = /[-_]([A-Za-z]{2})\b/.exec(String(lang || ''));
  const region = m ? m[1].toUpperCase() : '';
  if (EURO_LANDS.includes(region)) return 'EUR';
  return REGION_CUR[region] || 'USD';
}
const CUR = { code: 'USD', rate: 1, on: '', src: '' };
export const currency = () => ({ ...CUR });
// Picks the currency to show, with its rate against one US dollar. Unknown codes fall back to USD.
export function setCurrency(code, rates = RATES_FALLBACK) {
  const r = rates && rates.rates ? Number(rates.rates[code]) : NaN;
  if (code !== 'USD' && !(r > 0)) { Object.assign(CUR, { code: 'USD', rate: 1, on: '', src: '' }); return false; }
  Object.assign(CUR, code === 'USD' ? { code, rate: 1, on: rates.on || '', src: rates.src || '' } : { code, rate: r, on: rates.on || '', src: rates.src || '' });
  return true;
}
const fmtCache = new Map();
function fmt(code, dec) {
  const k = code + dec;
  if (!fmtCache.has(k)) fmtCache.set(k, new Intl.NumberFormat('en-US', { style: 'currency', currency: code, minimumFractionDigits: dec, maximumFractionDigits: dec }));
  return fmtCache.get(k);
}
// A US dollar amount as text in the chosen currency: "$12.50", "CA$17.93", "€11.55", "¥2,015".
export function money(v, cents) {
  if (CUR.code === 'USD') {
    if (cents === undefined) cents = v < 100;
    return '$' + v.toLocaleString('en-US', { minimumFractionDigits: cents ? 2 : 0, maximumFractionDigits: cents ? 2 : 0 });
  }
  const x = v * CUR.rate;
  if (cents === undefined) cents = Math.abs(x) < 100;
  const dec = cents && !NO_CENTS.has(CUR.code) ? 2 : 0;
  return (x < 0 ? '-' : '') + fmt(CUR.code, dec).format(Math.abs(x));
}
// A line saying which currency prices are shown in and at what rate, or '' for US dollars.
export function rateNote() {
  if (CUR.code === 'USD') return '';
  const r = CUR.rate >= 100 ? CUR.rate.toFixed(0) : CUR.rate >= 10 ? CUR.rate.toFixed(2) : CUR.rate.toFixed(4);
  const d = CUR.on ? new Date(CUR.on + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' }) : '';
  return `Shown in ${CUR.code} at 1 USD = ${r} ${CUR.code}${CUR.src ? `, ${CUR.src} rate` : ''}${d ? ` for ${d}` : ''}.`;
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

// The sheet laid out as rows of cards, or null when the card list doesn't match it.
export function sheetGrid(cards, setCode, rarity) {
  const spec = SHEETS[setCode] && SHEETS[setCode][rarity];
  if (!spec) return null;
  const byCn = new Map(cards.map((c) => [c.cn, c]));
  const rows = spec.split('/').map((row) => row.trim().split(/\s+/).map((cn) => byCn.get(cn) || null));
  const fits = (c) => c && (isBasicLand(c) || c.r === rarity);
  return rows.length === 11 && rows.every((row) => row.length === 11 && row.every(fits)) ? rows : null;
}

// Striped collation, the way Alpha to Revised packs were filled (Collation Project,
// "Striped Collation"). Each column of the sheet is a loop read from bottom to top.
// A stripe width of 2 to 5 is chosen, that many cards are taken from each column from
// right to left, then a new width is chosen and the next rows up are taken the same way.
// Packs are cut from this stream one after another, starting anywhere in the pattern.
export function stripeWidth(rng) { return 2 + Math.floor(rng() * 4); }
export function sheetStream(grid, rng = Math.random) {
  const rows = grid.length, cols = grid[0].length;
  let bottom = Math.floor(rng() * rows); // the row a stripe starts on
  let width = stripeWidth(rng);
  let col = Math.floor(rng() * cols); // start somewhere in the middle of a stripe
  let k = Math.floor(rng() * width);
  return function next() {
    const row = (((bottom - k) % rows) + rows) % rows;
    const card = grid[row][cols - 1 - col];
    if (++k === width) {
      k = 0;
      if (++col === cols) { col = 0; bottom -= width; width = stripeWidth(rng); }
    }
    return card;
  };
}

// One stream per sheet. A box shares its streams, so its 36 packs come off the sheets
// one after another, as they did on the line.
export function sheetStreams(cards, setCode, rng = Math.random) {
  const out = {};
  for (const rarity of ['common', 'uncommon', 'rare']) {
    const grid = sheetGrid(cards, setCode, rarity);
    if (grid) out[rarity] = sheetStream(grid, rng);
  }
  return out;
}

// Cuts a product from the sheets: each rarity is a run of cards taken in a row from
// that sheet's stream, so a card can't show up twice in one pack. Only a basic land
// can, because the same land picture is printed several times on a sheet.
// If the card list doesn't match the recorded sheet, cards are drawn from a sheet
// built the old way instead. Each card comes back as a copy with `slot` saying which
// sheet it was cut from, in reveal order: commons, then uncommons, then the rare.
export function cutFromSheets(cards, setCode, layout, rng = Math.random, streams = null) {
  const lands = SHEET_LANDS[setCode] || SHEET_LANDS.leb;
  const st = streams || sheetStreams(cards, setCode, rng);
  const out = [];
  for (const [rarity, count] of layout) {
    let picks;
    if (st[rarity]) {
      picks = Array.from({ length: count }, () => st[rarity]());
    } else {
      let sheet = buildSheet(cards, rarity, lands[rarity]);
      if (!sheet.length) sheet = buildSheet(cards, 'common', lands.common);
      if (!sheet.length) sheet = cards;
      picks = pickDistinct(sheet, count, rng);
    }
    for (const c of picks) out.push({ ...c, slot: rarity });
  }
  return out;
}

// Sets without recorded sheets: each slot draws from its rarity. An 'upper' slot is the
// uncommon sheet of the 8-card expansions, where a card Scryfall calls rare turns up a
// third as often as an uncommon. No card repeats in a pack. Each card's slot is its own
// rarity, and the pack is ordered commons, uncommons, then rares.
export function buildSimple(cards, layout, rng = Math.random) {
  const by = { common: [], uncommon: [], rare: [] };
  for (const c of cards) by[c.r].push(c);
  const upper = [...by.uncommon.flatMap((c) => [c, c, c]), ...by.rare];
  const used = new Set();
  const out = [];
  for (const [slot, count] of layout) {
    const pool = slot === 'upper' ? upper : by[slot];
    const src = pool && pool.length ? pool : cards;
    for (let i = 0; i < count; i++) {
      let c = src[Math.floor(rng() * src.length)];
      for (let t = 0; t < 40 && used.has(c.id); t++) c = src[Math.floor(rng() * src.length)];
      used.add(c.id);
      out.push({ ...c, slot: c.r });
    }
  }
  return out.sort((a, b) => RARITY_ORDER[b.r] - RARITY_ORDER[a.r]);
}
const hasSheets = (setCode) => !!SHEETS[setCode];
export function buildPack(cards, setCode, rng = Math.random) {
  if (hasSheets(setCode)) return cutFromSheets(cards, setCode, PACK_LAYOUT, rng);
  return buildSimple(cards, (setByCode(setCode) || {}).layout || PACK_LAYOUT, rng);
}
export const buildStarter = (cards, setCode, rng = Math.random) => cutFromSheets(cards, setCode, STARTER_LAYOUT, rng);

// A booster box (the display box shops opened) held 36 sealed packs.
export const BOX_PACKS = 36;
export function buildBox(cards, setCode, rng = Math.random) {
  const n = boxPacksOf(setCode);
  if (!hasSheets(setCode)) return Array.from({ length: n }, () => buildPack(cards, setCode, rng));
  const streams = sheetStreams(cards, setCode, rng);
  return Array.from({ length: n }, () => cutFromSheets(cards, setCode, PACK_LAYOUT, rng, streams));
}

// ---- Collection ----------------------------------------------------------

export const COLLECTION_KEY = 'packritual:collection:v1';

export function emptyCollection() {
  return { v: 1, cards: {}, packs: {}, decks: {}, boxes: {}, opened: 0, lastAt: 0, sold: 0, sales: 0, fees: 0, graded: 0, slabs: [], badges: {}, reseals: [], refunds: 0 };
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
  const num = (v) => (Number.isFinite(Number(v)) && Number(v) > 0 ? Math.round(Number(v) * 100) / 100 : 0);
  col.sold = num(raw.sold);
  col.fees = num(raw.fees);
  col.sales = Math.floor(num(raw.sales));
  col.graded = Math.floor(num(raw.graded));
  if (Array.isArray(raw.slabs)) {
    for (const sl of raw.slabs.slice(0, 5000)) {
      if (!sl || typeof sl !== 'object') continue;
      const g = Math.floor(Number(sl.g));
      if (!/^[0-9a-f-]{36}$/i.test(String(sl.c)) || !setByCode(sl.s) || !(g >= 1 && g <= 10)) continue;
      col.slabs.push({ id: String(sl.id).replace(/[^0-9A-Z]/gi, '').slice(0, 16) || 'X', c: String(sl.c), s: sl.s, g, at: Number(sl.at) || 0, fee: num(sl.fee) });
    }
  }
  col.refunds = num(raw.refunds);
  if (Array.isArray(raw.reseals)) {
    for (const x of raw.reseals.slice(0, 2000)) {
      if (!x || typeof x !== 'object' || !setByCode(x.s) || !['pack', 'starter'].includes(x.k)) continue;
      col.reseals.push({ s: x.s, k: x.k, at: Number(x.at) || 0, cost: num(x.cost), back: !!x.back });
    }
  }
  if (raw.badges && typeof raw.badges === 'object') {
    for (const b of BADGES) { const t = Number(raw.badges[b.id]); if (t > 0) col.badges[b.id] = t; }
  }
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

// ---- Resealed packs --------------------------------------------------------
// Now and then a loose pack or a starter deck turns out to have been opened and sealed
// again, with junk inside in place of the real cards. Packs out of a sealed booster box
// never are. The shop refunds what it cost.
export const RESEAL = { odds: 100 }; // one in 100
export const rollResealed = (kind, rng = Math.random) => (kind === 'pack' || kind === 'starter') && rng() < 1 / RESEAL.odds;
// Fills a resealed product: count cards from the junk pile (modern bulk, tokens and basic
// lands from other sets), padded with the set's own basic lands when the pile runs short.
export function buildJunk(junk, lands, count, rng = Math.random) {
  const pile = junk && junk.length ? junk : lands;
  const out = [];
  const left = [...(pile || [])];
  for (let i = 0; i < count; i++) {
    if (!left.length) left.push(...(lands && lands.length ? lands : pile || []));
    if (!left.length) break;
    const k = Math.floor(rng() * left.length);
    out.push({ ...left[k], slot: 'common', r: 'common', junk: true });
    left.splice(k, 1);
  }
  return out;
}
// Counts the product as opened and paid for, keeps none of the junk, and notes it so a
// refund can be asked for. Returns the entry.
export function addResealed(col, setCode, kind, cost, now = Date.now()) {
  if (kind === 'starter') { if (!col.decks) col.decks = {}; col.decks[setCode] = (col.decks[setCode] || 0) + 1; }
  else { col.packs[setCode] = (col.packs[setCode] || 0) + 1; col.opened = Object.values(col.packs).reduce((a, b) => a + b, 0); }
  col.lastAt = now;
  if (!col.reseals) col.reseals = [];
  const entry = { s: setCode, k: kind, at: now, cost: Math.round(cost * 100) / 100, back: false };
  col.reseals.push(entry);
  return entry;
}
// Pays back what a resealed product cost. Returns the amount, or 0 if already refunded.
export function refundResealed(col, entry) {
  if (!entry || entry.back || !(col.reseals || []).includes(entry)) return 0;
  entry.back = true;
  col.refunds = Math.round(((col.refunds || 0) + entry.cost) * 100) / 100;
  return entry.cost;
}

// What was paid for everything opened, at today's sealed values.
export function spentAtSealed(col) {
  let total = 0;
  for (const s of SETS) {
    total += (col.packs[s.code] || 0) * s.sealed.usd
      + (s.starter ? ((col.decks && col.decks[s.code]) || 0) * s.starter.usd : 0)
      + ((col.boxes && col.boxes[s.code]) || 0) * s.boxSealed.usd;
  }
  return total;
}

// A starter deck came out of its box as cards, the rulebook and more cards. The
// app shows the commons first, then the rulebook, then the uncommons and the two
// rares, so the rare still comes last, as in a pack.
export const RULEBOOK = { rulebook: true, id: 'rulebook' };
export function starterOrder(deck) {
  // The cards stay in the order they came off the sheets.
  const commons = deck.filter((c) => c.slot === 'common');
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

// ---- The bank ------------------------------------------------------------
// Opening spends the sealed value of what was opened (at today's prices), sales to the
// shop pay in, and grading fees pay out. The balance can go below zero.
export function bankBalance(col) {
  return Math.round(((col.sold || 0) + (col.refunds || 0) - spentAtSealed(col) - (col.fees || 0)) * 100) / 100;
}

// ---- The card shop ---------------------------------------------------------
// What the shop pays for one copy: one set percentage of the market price, for every
// card. Change SHOP.percent (or pick another rate in the shop) to change it. Never less
// than a cent; a card with no price fetches a cent too.
export const SHOP = { percent: 60, choices: [40, 50, 60, 70, 80] };
export function setShopPercent(n) {
  const v = Math.round(Number(n));
  if (v >= 1 && v <= 100) SHOP.percent = v;
  return SHOP.percent;
}
export function buylistPrice(card) {
  const p = card && typeof card.p === 'number' ? card.p : 0;
  return Math.max(0.01, Math.round(p * SHOP.percent) / 100);
}
// Sells up to n copies of a card, always keeping one in the binder unless keep is 0.
// Returns what the shop paid.
export function sellCopies(col, card, n, keep = 1) {
  const have = col.cards[card.id] || 0;
  const k = Math.max(0, Math.min(n, have - keep));
  if (!k) return 0;
  const paid = Math.round(buylistPrice(card) * k * 100) / 100;
  if (have - k > 0) col.cards[card.id] = have - k; else delete col.cards[card.id];
  col.sold = Math.round(((col.sold || 0) + paid) * 100) / 100;
  col.sales = (col.sales || 0) + k;
  return paid;
}

// ---- VHG: Very Honest Grading ---------------------------------------------
// A card sent off comes back in a slab with a grade from 1 to 10. Thirty-year-old
// cards rarely come back perfect, so the grades lean to the middle. The grade changes
// what the card is worth: a 10 is worth far more than the raw card, a 1 far less.
export const VHG = {
  weights: [3, 5, 8, 11, 14, 17, 18, 13, 8, 3], // grade 1 .. 10
  mult: [0.3, 0.4, 0.5, 0.6, 0.75, 0.9, 1.1, 1.4, 2.5, 6],
  label: ['Poor', 'Good', 'Very Good', 'VG-EX', 'Excellent', 'EX-MT', 'Near Mint', 'NM-MT', 'Mint', 'Gem Mint'],
  note: [
    'We had to ask what this was. Honestly.',
    'It has clearly been loved. A lot. By a dog, maybe.',
    'Corners have retired. The picture is still there.',
    'Played with, and it shows. We say so because we are honest.',
    'A good card that has lived a full life.',
    'Nice, with a few small marks we will not pretend we missed.',
    'Clean. One soft corner kept it from more.',
    'Lovely. We looked hard for a flaw and found a tiny one.',
    'Almost perfect. We argued about it at lunch.',
    'We looked for a flaw for an hour. There is none.',
  ],
  // the fee rises with the card's value, as real grading tiers do
  fee(card) {
    const p = card && typeof card.p === 'number' ? card.p : 0;
    return p < 200 ? 19 : p < 1000 ? 49 : p < 10000 ? 129 : 499;
  },
};
export function rollGrade(rng = Math.random) {
  const total = VHG.weights.reduce((a, b) => a + b, 0);
  let x = rng() * total;
  for (let g = 1; g <= 10; g++) { x -= VHG.weights[g - 1]; if (x < 0) return g; }
  return 10;
}
export function slabValue(card, grade) {
  if (!card || typeof card.p !== 'number') return 0;
  return Math.round(card.p * VHG.mult[grade - 1] * 100) / 100;
}
// What the shop pays for a slab: 80% of its graded value.
export const slabBuyPrice = (card, grade) => Math.max(1, Math.round(slabValue(card, grade) * 0.8 * 100) / 100);
// Takes one copy out of the binder, charges the fee and returns the slab, or null.
export function sendToVHG(col, card, setCode, rng = Math.random, now = Date.now()) {
  if (!(col.cards[card.id] > 0)) return null;
  if (col.cards[card.id] > 1) col.cards[card.id]--; else delete col.cards[card.id];
  const fee = VHG.fee(card);
  col.fees = Math.round(((col.fees || 0) + fee) * 100) / 100;
  col.graded = (col.graded || 0) + 1;
  const slab = { id: String(4100000 + col.graded), c: card.id, s: setCode, g: rollGrade(rng), at: now, fee };
  if (!col.slabs) col.slabs = [];
  col.slabs.push(slab);
  return slab;
}
export function sellSlab(col, slab, card) {
  const i = (col.slabs || []).indexOf(slab);
  if (i < 0) return 0;
  col.slabs.splice(i, 1);
  const paid = slabBuyPrice(card, slab.g);
  col.sold = Math.round(((col.sold || 0) + paid) * 100) / 100;
  col.sales = (col.sales || 0) + 1;
  return paid;
}
// Slabs are kept in large boxes of 50, filled in the order they came back.
export const SLAB_BOX = 50;

// ---- Badges ----------------------------------------------------------------
// Each test gets the stats the app works out: packs, decks, boxes, unique, names (a Set
// of names in the binder or in slabs), bank, sold, sales, slabs, graded, gem, ones,
// best (dearest card pulled in the last opening), complete (sets with every card).
const POWER = ['Black Lotus', 'Ancestral Recall', 'Time Walk', 'Timetwister', 'Mox Pearl', 'Mox Sapphire', 'Mox Jet', 'Mox Ruby', 'Mox Emerald'];
export const BADGES = [
  { id: 'first-pack', name: 'First rip', desc: 'Open your first pack.', test: (s) => s.packs >= 1 },
  { id: 'packs-10', name: 'Getting the hang of it', desc: 'Open 10 packs.', test: (s) => s.packs >= 10 },
  { id: 'packs-100', name: 'Hundred-pack hands', desc: 'Open 100 packs.', test: (s) => s.packs >= 100 },
  { id: 'packs-1000', name: 'The ritual is complete', desc: 'Open 1,000 packs.', test: (s) => s.packs >= 1000 },
  { id: 'deck', name: 'Starter kit', desc: 'Open a starter deck.', test: (s) => s.decks >= 1 },
  { id: 'box', name: 'Whole box', desc: 'Open a booster box.', test: (s) => s.boxes >= 1 },
  { id: 'lotus', name: 'The flower', desc: 'Pull your first Black Lotus.', test: (s) => s.names.has('Black Lotus') },
  { id: 'moxen', name: 'Jewelry box', desc: 'Own all five Moxen.', test: (s) => ['Mox Pearl', 'Mox Sapphire', 'Mox Jet', 'Mox Ruby', 'Mox Emerald'].every((n) => s.names.has(n)) },
  { id: 'power', name: 'Power Nine', desc: 'Own all nine Power cards.', test: (s) => POWER.every((n) => s.names.has(n)) },
  { id: 'hit-1k', name: 'Four figures', desc: 'Pull a card worth {$1000} or more.', test: (s) => s.best >= 1000 },
  { id: 'hit-10k', name: 'Five figures', desc: 'Pull a card worth {$10000} or more.', test: (s) => s.best >= 10000 },
  { id: 'unique-500', name: 'Binder bulging', desc: 'Collect 500 different cards.', test: (s) => s.unique >= 500 },
  { id: 'unique-2000', name: 'Archivist', desc: 'Collect 2,000 different cards.', test: (s) => s.unique >= 2000 },
  { id: 'complete', name: 'Complete set', desc: 'Own every card of a set.', test: (s) => s.complete >= 1 },
  { id: 'lost-10k', name: 'Lost {$10000}', desc: 'Get your bank down to minus {$10000}.', test: (s) => s.bank <= -10000 },
  { id: 'lost-100k', name: 'Lost {$100000}', desc: 'Get your bank down to minus {$100000}.', test: (s) => s.bank <= -100000 },
  { id: 'lost-1m', name: 'Lost a million', desc: 'Get your bank down to minus {$1000000}.', test: (s) => s.bank <= -1000000 },
  { id: 'black', name: 'In the black', desc: 'Have more money in the bank than you spent.', test: (s) => s.bank > 0 },
  { id: 'first-sale', name: 'Open for business', desc: 'Sell a card to the shop.', test: (s) => s.sales >= 1 },
  { id: 'sales-100', name: 'Regular at the counter', desc: 'Sell 100 cards to the shop.', test: (s) => s.sales >= 100 },
  { id: 'first-slab', name: 'Slabbed', desc: 'Get a card back from VHG.', test: (s) => s.graded >= 1 },
  { id: 'gem', name: 'Gem Mint', desc: 'Get a VHG 10.', test: (s) => s.gem >= 1 },
  { id: 'honest', name: 'Very honest', desc: 'Get a VHG 1.', test: (s) => s.ones >= 1 },
  { id: 'slab-box', name: 'Box full of plastic', desc: 'Fill a whole slab box with 50 slabs.', test: (s) => s.slabs >= SLAB_BOX },
  { id: 'resealed', name: 'Resealed!', desc: 'Open a pack or starter deck someone resealed with junk.', test: (s) => s.reseals >= 1 },
  { id: 'refund', name: 'Money back', desc: 'Get a refund on a resealed pack or deck.', test: (s) => s.refunded >= 1 },
  { id: 'homelands', name: 'Finally, Homelands', desc: 'Open a Homelands pack. Someone in chat is very happy.', test: (s) => s.hml >= 1 },
];
// A badge's name or description with its amounts, written {$1000}, in the chosen currency.
export const badgeText = (t) => String(t).replace(/\{\$(\d+)\}/g, (_, n) => money(Number(n), false));
// Awards any badges whose test now passes. Returns the ones that are new.
export function awardBadges(col, stats, now = Date.now()) {
  if (!col.badges) col.badges = {};
  const fresh = [];
  for (const b of BADGES) if (!col.badges[b.id] && b.test(stats)) { col.badges[b.id] = now; fresh.push(b); }
  return fresh;
}
