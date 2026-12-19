// Pure logic: sets, pack building and the collection. No DOM here, so it can be tested in Node.

// Pack art: the booster front from a post in the r/oldschoolmtg community on Reddit,
// set in a drawn foil wrapper (see img/packs/README.md). Alpha and Beta share one pack;
// Unlimited and Revised add their edition line like the real packs. `tear` is where the top crimp rips off.
export const SETS = [
  { code: 'lea', short: 'Alpha', name: 'Limited Edition Alpha', year: 1993, edition: 'Limited Edition', stamp: null, theme: 'alpha', photo: 'img/packs/alpha.png?v=10', ar: 640 / 1155, tear: 0.07, sealed: { usd: 30950, src: 'TCGplayer market price, via TCG Price Lookup', on: '2026-12-11' },
    box: 'img/starters/alpha.jpg?v=71', rulebook: { pages: 32, cover: 'Bog Wraith' },
    starter: { usd: 45600, src: 'Fanatics Collect auction sale', on: '2023-05-05' },
    boxSealed: { usd: 720000, src: 'Card Kingdom asking price, out of stock', on: '2026-12-11' } },
  { code: 'leb', short: 'Beta', name: 'Limited Edition Beta', year: 1993, edition: 'Limited Edition', stamp: null, theme: 'beta', photo: 'img/packs/alpha.png?v=10', ar: 640 / 1155, tear: 0.07, sealed: { usd: 8922, src: 'PriceCharting, sealed pack', on: '2026-11-23' },
    box: 'img/starters/alpha.jpg?v=71', rulebook: { pages: 40, cover: 'Bog Wraith' },
    starter: { usd: 15600, src: 'Fanatics Collect auction sale', on: '2023-06-09' },
    boxSealed: { usd: 252000, src: 'Card Kingdom asking price, out of stock', on: '2026-10-27' } },
  { code: '2ed', short: 'Unlimited', name: 'Unlimited Edition', year: 1993, edition: 'Unlimited Edition', stamp: 'under', theme: 'unlimited', photo: 'img/packs/unlimited.png?v=10', ar: 640 / 1155, tear: 0.07, sealed: { usd: 3420, src: 'PriceCharting, sealed pack', on: '2026-10-27' },
    box: 'img/starters/unlimited.jpg?v=71', rulebook: { pages: null, cover: null },
    starter: { usd: 14000, src: 'Card Kingdom asking price', on: '2026-12-11' },
    boxSealed: { usd: 108000, src: 'Card Kingdom asking price, out of stock', on: '2026-11-24' } },
  { code: '3ed', short: 'Revised', name: 'Revised Edition', year: 1994, edition: 'Revised Edition', stamp: 'over', theme: 'revised', photo: 'img/packs/revised.png?v=10', ar: 640 / 1155, tear: 0.07, sealed: { usd: 350, src: 'PriceCharting, sealed pack', on: '2026-11-18' },
    box: 'img/starters/revised.jpg?v=71', rulebook: { pages: null, cover: null },
    starter: { usd: 985, src: 'PriceCharting, sealed starter deck', on: '2026-12-11' },
    boxSealed: { usd: 13670, src: 'Average of listings, via MTGStocks', on: '2026-12-11' } },
  // The first expansions. Their packs are drawn (no wrapper photo), with a painting from
  // the set in the window: `art` names the card. Most held 8 cards, 6 commons and 2 from
  // the uncommon sheet, where the cards Scryfall calls rare were printed fewer times.
  // Legends packs held 15 cards like the core sets. None came in starter decks.
  { code: 'arn', short: 'Arabian Nights', name: 'Arabian Nights', year: 1993, edition: 'Arabian Nights', theme: 'arn', drawn: true, black: true, art: 'Juzám Djinn', ink: '#f2cf6b', bg: ['#a24db8', '#6a2381'], woc: 'WOC6501', symbol: 'scimitar',
    layout: [['common', 6], ['upper', 2]], boxPacks: 60, ar: 640 / 1155, tear: 0.07,
    sealed: { usd: 2294, src: 'PriceCharting, sealed pack', on: '2026-12-08' },
    boxSealed: { usd: 137640, src: 'Estimate: 60 sealed packs at the pack price', on: '2026-12-08' } },
  { code: 'atq', short: 'Antiquities', name: 'Antiquities', year: 1994, edition: 'Antiquities', theme: 'atq', drawn: true, black: true, art: "Mishra's Workshop", ink: '#b7372a', bg: ['#cfc8b8', '#9d9586'], woc: 'WOC6502', light: true, symbol: 'anvil',
    layout: [['common', 6], ['upper', 2]], boxPacks: 60, ar: 640 / 1155, tear: 0.07,
    sealed: { usd: 549, src: 'PriceCharting, sealed pack', on: '2026-12-08' },
    boxSealed: { usd: 44991, src: 'PriceCharting, sealed box', on: '2026-11-28' } },
  { code: 'leg', short: 'Legends', name: 'Legends', year: 1994, edition: 'Legends', theme: 'leg', drawn: true, black: true, art: 'Mana Drain', ink: '#f6b23c', bg: ['#4f9fdc', '#2a68a6'], symbol: 'column',
    layout: [['common', 11], ['uncommon', 3], ['rare', 1]], boxPacks: 36, ar: 640 / 1155, tear: 0.07,
    sealed: { usd: 633, src: 'PriceCharting, sealed pack', on: '2026-12-08' },
    boxSealed: { usd: 22788, src: 'Estimate: 36 sealed packs at the pack price', on: '2026-12-08' } },
  { code: 'drk', short: 'The Dark', name: 'The Dark', year: 1994, edition: 'The Dark', theme: 'drk', drawn: true, black: true, art: 'Maze of Ith', ink: '#6e3a82', bg: ['#c4bfcc', '#8f8799'], light: true, symbol: 'moon',
    layout: [['common', 6], ['upper', 2]], boxPacks: 60, ar: 640 / 1155, tear: 0.07,
    sealed: { usd: 91, src: 'PriceCharting, sealed pack', on: '2026-11-22' },
    boxSealed: { usd: 4350, src: 'PriceCharting, sealed box', on: '2026-11-22' } },
  { code: 'fem', short: 'Fallen Empires', name: 'Fallen Empires', year: 1994, edition: 'Fallen Empires', theme: 'fem', drawn: true, black: true, art: 'Hymn to Tourach', ink: '#f3e6c4', bg: ['#c42a30', '#86171c'], symbol: 'crown',
    layout: [['common', 6], ['upper', 2]], boxPacks: 60, ar: 640 / 1155, tear: 0.07,
    sealed: { usd: 11.45, src: 'PriceCharting, sealed pack', on: '2026-11-20' },
    boxSealed: { usd: 535, src: 'PriceCharting, sealed box', on: '2026-11-20' } },
  { code: 'hml', short: 'Homelands', name: 'Homelands', year: 1995, edition: 'Homelands', theme: 'hml', drawn: true, black: true, art: 'Baron Sengir', ink: '#dfe3ea', bg: ['#2f5e35', '#163a1c'], symbol: 'tower',
    layout: [['common', 6], ['upper', 2]], boxPacks: 60, ar: 640 / 1155, tear: 0.07,
    sealed: { usd: 14.24, src: 'PriceCharting, sealed pack', on: '2026-12-05' },
    boxSealed: { usd: 550, src: 'PriceCharting, sealed box', on: '2026-12-05' } },
  // Summer Magic: a 1994 printing of Revised that was mostly recalled for its mistakes, so
  // very few packs exist. It came in the Revised wrapper. No public sale of a sealed pack
  // turned up, so its price is an estimate and says so.
  { code: 'sum', short: 'Summer Magic', name: 'Summer Magic', year: 1994, edition: 'Revised Edition', stamp: 'over', theme: 'revised summer', photo: 'img/packs/revised.png?v=10', ar: 640 / 1155, tear: 0.07,
    sealed: { usd: 6000, src: 'Estimate: no public sale of a sealed pack found', on: '2026-12-15' },
    boxSealed: { usd: 216000, src: 'Estimate: 36 sealed packs at the pack price', on: '2026-12-15' }, rulebook: { pages: null, cover: null } },
  // The Collector's Edition box: one of every card, with square corners and the gold back
  // that says it isn't for tournament play. It came as a whole set in a box, not in packs,
  // so it opens on its own and never shows on the pack shelf.
  { code: 'ced', short: "Collector's Ed.", name: "Collector's Edition", year: 1993, edition: "Collector's Edition", theme: 'ced', special: 'set-box', black: true, photo: 'img/packs/alpha.png?v=10', ar: 640 / 1155, tear: 0.07, boxPacks: 1,
    sealed: { usd: 10241.82, src: 'PriceCharting, sealed box', on: '2026-12-01' },
    boxSealed: { usd: 10241.82, src: 'PriceCharting, sealed box', on: '2026-12-01' }, rulebook: { pages: null, cover: null } },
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

// ---- Market swings ---------------------------------------------------------
// Prices drift from day to day around the real market price. Each set has its own mood,
// the sum of the last two weeks of small daily moves, kept between 80% and 125%. Some
// days a headline moves a group of cards on top of that. Everything comes from the day
// number, so every visit on the same day sees the same prices. The real price stays in b.
export const MARKET = { on: true, window: 14, step: 0.035, low: 0.8, high: 1.25, newsOdds: 0.3 };
export const marketDay = (now = Date.now()) => Math.floor((now - new Date(now).getTimezoneOffset() * 60000) / 86400000);
const fnv = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
const dayRand = (key, day) => makeRng(fnv(`${key}:${day}`))();
const POWER_NAMES = ['Black Lotus', 'Ancestral Recall', 'Time Walk', 'Timetwister', 'Mox Pearl', 'Mox Sapphire', 'Mox Jet', 'Mox Ruby', 'Mox Emerald'];
const DUALS = ['Tundra', 'Underground Sea', 'Badlands', 'Taiga', 'Savannah', 'Scrubland', 'Volcanic Island', 'Bayou', 'Plateau', 'Tropical Island'];
const isLand = (c) => /\bLand\b/.test(c.t) && !/^Basic Land/.test(c.t);
// Each headline says which cards it moves and by how much (lo to hi, picked by the day).
export const NEWS = [
  { id: 'rl-panic', head: 'Reserved List panic: old rares fly off the shelves', test: (c) => c.r === 'rare', lo: 1.12, hi: 1.3 },
  { id: 'lotus-spike', head: 'Lotus spike: a mystery buyer is taking every Black Lotus listed', test: (c) => c.n === 'Black Lotus', lo: 1.2, hi: 1.45 },
  { id: 'duals-cool', head: 'Dual lands cool off after a long run', test: (c) => DUALS.includes(c.n), lo: 0.8, hi: 0.9 },
  { id: 'duals-hot', head: 'Dual lands are back: old-school players restock their decks', test: (c) => DUALS.includes(c.n), lo: 1.12, hi: 1.25 },
  { id: 'dump', head: 'A huge collection hits the market all at once', test: () => true, lo: 0.88, hi: 0.94 },
  { id: 'stream-lotus', head: 'A streamer pulls a Lotus live, and everyone wants Alpha now', test: (c, s) => s === 'lea', lo: 1.1, hi: 1.2 },
  { id: 'beta-auction', head: 'Sealed Beta box sets an auction record, Beta singles follow', test: (c, s) => s === 'leb', lo: 1.08, hi: 1.18 },
  { id: 'moxen', head: 'The Moxen quietly climb all week', test: (c) => /^Mox /.test(c.n), lo: 1.08, hi: 1.18 },
  { id: 'power-fakes', head: 'Counterfeit scare: buyers get nervous about Power', test: (c) => POWER_NAMES.includes(c.n), lo: 0.85, hi: 0.93 },
  { id: 'artifacts', head: 'Old-school tournament announced: artifacts in demand', test: (c) => /Artifact/.test(c.t), lo: 1.08, hi: 1.18 },
  { id: 'creatures', head: 'Creature cards fall out of fashion for a week', test: (c) => /Creature/.test(c.t), lo: 0.88, hi: 0.95 },
  { id: 'legends', head: 'Legends is having a moment', test: (c, s) => s === 'leg', lo: 1.1, hi: 1.22 },
  { id: 'arabian', head: 'Arabian Nights hype week: everyone wants a flying carpet', test: (c, s) => s === 'arn', lo: 1.1, hi: 1.2 },
  { id: 'antiquities', head: 'Antiquities artifacts rally', test: (c, s) => s === 'atq', lo: 1.08, hi: 1.16 },
  { id: 'dark', head: 'The Dark finally gets its time in the light', test: (c, s) => s === 'drk', lo: 1.08, hi: 1.15 },
  { id: 'homelands', head: 'Homelands meme sends prices up, for reasons no one can explain', test: (c, s) => s === 'hml', lo: 1.3, hi: 1.6 },
  { id: 'fallen', head: 'Fallen Empires prices stay exactly where they always were: low', test: (c, s) => s === 'fem', lo: 0.95, hi: 0.98 },
  { id: 'backlog', head: 'Grading backlog: raw cards a little cheaper this week', test: () => true, lo: 0.94, hi: 0.97 },
  { id: 'lands', head: 'Old non-basic lands are in demand', test: (c) => isLand(c), lo: 1.08, hi: 1.2 },
  { id: 'revised', head: 'Revised gets rediscovered by a new wave of collectors', test: (c, s) => s === '3ed', lo: 1.08, hi: 1.18 },
];
// The day's headline, or null on a quiet day.
export function marketNews(day = marketDay()) {
  if (dayRand('news', day) >= MARKET.newsOdds) return null;
  const n = NEWS[Math.floor(dayRand('pick', day) * NEWS.length)];
  return { ...n, mult: Math.round((n.lo + dayRand('size', day) * (n.hi - n.lo)) * 1000) / 1000 };
}
// The set's mood on the day: 1 is the real price.
export function setMood(setCode, day = marketDay()) {
  let sum = 0;
  for (let d = day - MARKET.window + 1; d <= day; d++) sum += (dayRand(setCode, d) - 0.5) * 2 * MARKET.step;
  return Math.round(Math.min(MARKET.high, Math.max(MARKET.low, 1 + sum)) * 1000) / 1000;
}
// What a card's price is multiplied by on the day.
export function marketMult(card, setCode, day = marketDay()) {
  if (!MARKET.on) return 1;
  const news = marketNews(day);
  return setMood(setCode, day) * (news && news.test(card, setCode) ? news.mult : 1);
}
// Moves the cards' prices to the day's market. Safe to run again: it starts from b.
export function applyMarket(cards, setCode, day = marketDay()) {
  for (const c of cards) {
    if (c.b === undefined) c.b = c.p;
    c.p = typeof c.b === 'number' ? Math.max(0.01, Math.round(c.b * marketMult(c, setCode, day) * 100) / 100) : c.b;
  }
  return cards;
}
// How far a set sits from yesterday, as a fraction (0.03 is up 3%).
export const setChange = (setCode, day = marketDay()) => Math.round((setMood(setCode, day) / setMood(setCode, day - 1) - 1) * 1000) / 1000;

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

// Round 19: the card show and the other places to buy, foreign packs, the room's furniture,
// the press clippings and the rest. Each is checked again when a saved collection loads.
export const R19_FIELDS = () => ({ spentOther: 0, earnedOther: 0, fbb: {}, signed: {}, trade: [], deck: [], grails: [], worth: [], decor: { own: [], theme: 'basement', cat: 0, holiday: 1 }, guest: [], press: [], clips: [], advent: { y: 0, d: [] }, stocking: 0, party: 0, garage: 0, estate: [], bought: {}, haggles: 0, snipes: 0, auctions: 0, appraised: 0, moms: 0 });
// Round 20: the town of Ripton. Accessories, insert cards, rituals, the journal, the phone,
// photos, frames and the rest live in t20. Each part is checked again when a collection loads.
export const R20_FIELDS = () => ({ t20: { own: [], ins: {}, d: {}, rit: 'none', photos: [], frames: [], journal: [], fort: null, dry: 0, streak: 0, bestStreak: 0, fr: 0, fw: 0, letters: [], rep: {}, vm: [], cpn: [], cap: [], pins: {}, ritStats: {}, found: 0, spent: 0, seen: 0, dnd: 0, cut: '', cotm: '', audit: '' } });
export function cleanT20(raw) {
  const t = R20_FIELDS().t20;
  if (!raw || typeof raw !== 'object') return t;
  const uuid = (x) => /^[0-9a-f-]{36}$/i.test(String(x));
  const int = (v, max = 1e9) => { const n = Math.floor(Number(v)); return Number.isFinite(n) && n > 0 ? Math.min(n, max) : 0; };
  const str = (v, n) => (typeof v === 'string' ? v.slice(0, n) : '');
  const at = (v) => (Number(v) > 0 ? Number(v) : 0);
  if (Array.isArray(raw.own)) t.own = [...new Set(raw.own.filter((x) => typeof x === 'string' && /^[a-z]{3}-[a-z0-9]{1,12}$/.test(x)))].slice(0, 300);
  for (const k of ['ins', 'pins']) if (raw[k] && typeof raw[k] === 'object') for (const [id, n] of Object.entries(raw[k])) if (/^[a-z]{1,12}$/.test(id) && int(n)) t[k][id] = int(n, 99999);
  if (raw.d && typeof raw.d === 'object') {
    let n = 0;
    for (const [k, v] of Object.entries(raw.d)) {
      if (n > 400 || !/^[a-z0-9:]{1,24}$/.test(k)) continue;
      if (typeof v === 'number' && Number.isFinite(v)) { t.d[k] = Math.trunc(v); n++; } else if (typeof v === 'string' && /^\d{4}-\d{1,2}$/.test(v)) { t.d[k] = v; n++; }
    }
  }
  if (typeof raw.rit === 'string' && /^[a-z]{1,10}$/.test(raw.rit)) t.rit = raw.rit;
  if (Array.isArray(raw.photos)) t.photos = raw.photos.filter((x) => x && uuid(x.c)).slice(0, 40).map((x) => ({ c: String(x.c), pose: str(x.pose, 80), bg: str(x.bg, 40), at: at(x.at) }));
  if (Array.isArray(raw.frames)) t.frames = raw.frames.filter((x) => x && uuid(x.c)).slice(-30).map((x) => ({ c: String(x.c), mat: str(x.mat, 60), at: at(x.at) }));
  if (Array.isArray(raw.journal)) t.journal = raw.journal.filter((x) => x && typeof x.txt === 'string').slice(0, 120).map((x) => ({ at: at(x.at), txt: str(x.txt, 300) }));
  if (raw.fort && typeof raw.fort === 'object' && ['col', 'land', 'artifact', 'rare5'].includes(raw.fort.k)) t.fort = { k: raw.fort.k, v: /^[WUBRG]?$/.test(String(raw.fort.v || '')) ? String(raw.fort.v || '') : '', t: str(raw.fort.t, 60) };
  for (const k of ['dry', 'streak', 'bestStreak', 'fr', 'fw', 'found', 'seen']) t[k] = int(raw[k]);
  t.spent = Number(raw.spent) > 0 ? Math.round(Number(raw.spent) * 100) / 100 : 0;
  t.dnd = raw.dnd ? 1 : 0;
  if (Array.isArray(raw.letters)) t.letters = raw.letters.filter((x) => x && ['pearl', 'penpal'].includes(x.k)).slice(0, 52).map((x) => ({ w: int(x.w), k: x.k, at: at(x.at) }));
  if (raw.rep && typeof raw.rep === 'object') for (const [k, v] of Object.entries(raw.rep)) if (/^[a-z]{1,10}$/.test(k) && Array.isArray(v)) t.rep[k] = v.filter((x) => typeof x === 'string').slice(-8).map((x) => x.slice(0, 40));
  if (Array.isArray(raw.vm)) t.vm = [...new Set(raw.vm.map((x) => Math.floor(Number(x))).filter((x) => x >= 0 && x < 20))];
  if (Array.isArray(raw.cpn)) t.cpn = [...new Set(raw.cpn.filter((x) => typeof x === 'string' && /^[a-z]{1,10}$/.test(x)))].slice(0, 20);
  if (Array.isArray(raw.cap)) t.cap = raw.cap.filter((x) => x && uuid(x.c)).slice(0, 3).map((x) => ({ c: String(x.c), at: at(x.at) }));
  if (raw.ritStats && typeof raw.ritStats === 'object') for (const [k, v] of Object.entries(raw.ritStats)) if (/^[a-z]{1,10}$/.test(k) && v && typeof v === 'object') t.ritStats[k] = { n: int(v.n), sum: Number(v.sum) > 0 ? Math.round(Number(v.sum) * 100) / 100 : 0 };
  t.cut = str(raw.cut, 60);
  t.cotm = typeof raw.cotm === 'string' && /^\d{4}-\d{1,2}$/.test(raw.cotm) ? raw.cotm : '';
  t.audit = str(raw.audit, 160);
  return t;
}
export const FBB_LANGS = { de: 'German', fr: 'French', it: 'Italian' };
export const DECOR_THEMES = ['basement', 'dorm', 'penthouse', 'garage', 'treehouse', 'library'];
export function emptyCollection() {
  return { v: 1, cards: {}, packs: {}, decks: {}, boxes: {}, opened: 0, lastAt: 0, sold: 0, sales: 0, fees: 0, graded: 0, slabs: [], badges: {}, reseals: [], refunds: 0, history: [], errors: [], mp: 0, shady: [], shadySpent: 0, cracked: 0, upgrades: 0, customs: 0, gifts: 0, intro: 0, wish: [], notes: {}, prot: {}, vault: { packs: {}, decks: {} }, vaultAt: 0, trades: 0, first: {}, show: [], covers: {}, attic: 0, miles: {}, sniffs: 0, swaps: 0, replays: 0, title: '', visits: 0, ...R19_FIELDS(), ...R20_FIELDS() };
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
      const x = { id: String(sl.id).replace(/[^0-9A-Z]/gi, '').slice(0, 16) || 'X', c: String(sl.c), s: sl.s, g, at: Number(sl.at) || 0, fee: num(sl.fee) };
      if (TIERS[sl.t]) x.t = sl.t;
      const was = Math.floor(Number(sl.was));
      if (was >= 1 && was <= 10) x.was = was;
      col.slabs.push(x);
    }
  }
  col.refunds = num(raw.refunds);
  if (Array.isArray(raw.reseals)) {
    for (const x of raw.reseals.slice(0, 2000)) {
      if (!x || typeof x !== 'object' || !setByCode(x.s) || !['pack', 'starter'].includes(x.k)) continue;
      col.reseals.push({ s: x.s, k: x.k, at: Number(x.at) || 0, cost: num(x.cost), back: !!x.back });
    }
  }
  col.history = cleanHistory(raw.history, num);
  if (Array.isArray(raw.errors)) {
    for (const x of raw.errors.slice(0, 2000)) {
      if (!x || typeof x !== 'object' || !/^[0-9a-f-]{36}$/i.test(String(x.c)) || !setByCode(x.s) || !misprintKind(x.e)) continue;
      col.errors.push({ c: String(x.c), s: x.s, e: x.e, at: Number(x.at) || 0 });
    }
  }
  col.mp = Math.max(Math.floor(num(raw.mp)), col.errors.length);
  if (Array.isArray(raw.shady)) {
    for (const x of raw.shady.slice(-500)) {
      if (!x || typeof x !== 'object' || !/^[0-9a-f-]{36}$/i.test(String(x.c)) || !setByCode(x.s) || !['fake', 'proxy', 'real'].includes(x.o)) continue;
      col.shady.push({ c: String(x.c), s: x.s, o: x.o, price: num(x.price), at: Number(x.at) || 0 });
    }
  }
  col.shadySpent = num(raw.shadySpent);
  col.customs = num(raw.customs);
  col.cracked = Math.floor(num(raw.cracked));
  col.upgrades = Math.floor(num(raw.upgrades));
  if (raw.badges && typeof raw.badges === 'object') {
    for (const b of BADGES) { const t = Number(raw.badges[b.id]); if (t > 0) col.badges[b.id] = t; }
  }
  // Round 17: play money, the wishlist, notes, sleeves, the sealed vault
  col.gifts = num(raw.gifts);
  col.intro = Number(raw.intro) > 0 ? Number(raw.intro) : 0;
  const uuid = (x) => /^[0-9a-f-]{36}$/i.test(String(x));
  if (Array.isArray(raw.wish)) col.wish = [...new Set(raw.wish.filter(uuid).map(String))].slice(0, 1000);
  if (raw.notes && typeof raw.notes === 'object') {
    for (const [id, t] of Object.entries(raw.notes)) if (uuid(id) && typeof t === 'string' && t.trim()) col.notes[id] = t.slice(0, NOTE_MAX);
  }
  if (raw.prot && typeof raw.prot === 'object') {
    for (const [id, t] of Object.entries(raw.prot)) if (uuid(id) && PROTECT[t]) col.prot[id] = t;
  }
  if (raw.vault && typeof raw.vault === 'object') {
    for (const k of ['packs', 'decks']) {
      const src = raw.vault[k];
      if (!src || typeof src !== 'object') continue;
      for (const st of SETS) {
        const n = Math.floor(Number(src[st.code]));
        if (n > 0 && (k === 'packs' || st.starter)) col.vault[k][st.code] = Math.min(n, 9999);
      }
    }
  }
  col.vaultAt = Number(raw.vaultAt) || 0;
  col.trades = Math.floor(num(raw.trades));
  // Round 18: first pulls, the showcase, binder covers, attic packs, set milestones and the rest
  if (raw.first && typeof raw.first === 'object') {
    for (const [id, t] of Object.entries(raw.first)) { const n = Math.floor(Number(t)); if (uuid(id) && n > 0) col.first[id] = n; }
  }
  if (Array.isArray(raw.show)) for (const id of raw.show) if (uuid(id) && !col.show.includes(id) && col.show.length < SHOW_MAX) col.show.push(String(id));
  if (raw.covers && typeof raw.covers === 'object') {
    for (const st of SETS) if (COVERS[raw.covers[st.code]]) col.covers[st.code] = raw.covers[st.code];
  }
  col.attic = Math.floor(num(raw.attic));
  if (raw.miles && typeof raw.miles === 'object') {
    for (const st of SETS) { const m = Math.floor(Number(raw.miles[st.code])); if (MILESTONES.includes(m)) col.miles[st.code] = m; }
  }
  for (const k of ['sniffs', 'swaps', 'replays', 'visits']) col[k] = Math.floor(num(raw[k]));
  if (typeof raw.title === 'string') col.title = raw.title.replace(/[\u0000-\u001f]/g, '').trim().slice(0, TITLE_MAX);
  sanitizeR19(raw, col, num, uuid);
  return col;
}
const cleanText = (t, max) => (typeof t === 'string' ? t.replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, max) : '');
function sanitizeR19(raw, col, num, uuid) {
  col.spentOther = num(raw.spentOther);
  col.earnedOther = num(raw.earnedOther);
  for (const k of ['stocking', 'party', 'garage', 'haggles', 'snipes', 'auctions', 'appraised', 'moms']) col[k] = Math.floor(num(raw[k]));
  if (raw.fbb && typeof raw.fbb === 'object') {
    for (const [id, v] of Object.entries(raw.fbb)) {
      if (!uuid(id) || !v || typeof v !== 'object') continue;
      const o = {};
      for (const l of Object.keys(FBB_LANGS)) { const n = Math.floor(Number(v[l])); if (n > 0) o[l] = Math.min(n, 9999); }
      if (Object.keys(o).length) col.fbb[id] = o;
    }
  }
  if (raw.signed && typeof raw.signed === 'object') {
    for (const [id, n] of Object.entries(raw.signed)) { const k = Math.floor(Number(n)); if (uuid(id) && k > 0) col.signed[id] = Math.min(k, 999); }
  }
  const ids = (a, max) => (Array.isArray(a) ? a.filter(uuid).map(String).slice(0, max) : []);
  col.trade = [...new Set(ids(raw.trade, 500))];
  col.deck = ids(raw.deck, 60);
  col.grails = [...new Set(ids(raw.grails, 10))];
  if (Array.isArray(raw.worth)) {
    for (const w of raw.worth.slice(-200)) if (Array.isArray(w) && Number(w[0]) > 0 && Number.isFinite(Number(w[1]))) col.worth.push([Number(w[0]), Math.round(Number(w[1]))]);
  }
  if (raw.decor && typeof raw.decor === 'object') {
    if (Array.isArray(raw.decor.own)) col.decor.own = [...new Set(raw.decor.own.filter((x) => typeof x === 'string' && /^[a-z0-9-]{1,24}$/.test(x)))].slice(0, 120);
    if (DECOR_THEMES.includes(raw.decor.theme)) col.decor.theme = raw.decor.theme;
    col.decor.cat = raw.decor.cat ? 1 : 0;
    col.decor.holiday = raw.decor.holiday === 0 ? 0 : 1;
  }
  if (Array.isArray(raw.guest)) {
    for (const g of raw.guest.slice(-100)) if (g && typeof g === 'object' && cleanText(g.n, 40) && cleanText(g.m, 200)) col.guest.push({ n: cleanText(g.n, 40), m: cleanText(g.m, 200), at: Number(g.at) || 0 });
  }
  if (Array.isArray(raw.press)) {
    for (const x of raw.press.slice(-60)) {
      if (!x || typeof x !== 'object' || !['paper', 'tv'].includes(x.k) || !cleanText(x.h, 160)) continue;
      const o = { k: x.k, h: cleanText(x.h, 160), at: Number(x.at) || 0 };
      if (uuid(x.c)) o.c = String(x.c);
      o.p = num(x.p);
      col.press.push(o);
    }
  }
  if (Array.isArray(raw.clips)) {
    for (const x of raw.clips.slice(-60)) {
      if (!x || typeof x !== 'object' || !cleanText(x.t, 120)) continue;
      const o = { t: cleanText(x.t, 120), at: Number(x.at) || 0, v: Math.floor(num(x.v)), p: num(x.p) };
      if (uuid(x.c)) o.c = String(x.c);
      if (['hit', 'grail', 'low', 'gem', 'lost'].includes(x.k)) o.k = x.k;
      col.clips.push(o);
    }
  }
  if (raw.advent && typeof raw.advent === 'object') {
    const y = Math.floor(Number(raw.advent.y));
    if (y > 2000 && y < 3000) {
      col.advent.y = y;
      if (Array.isArray(raw.advent.d)) col.advent.d = [...new Set(raw.advent.d.map(Number).filter((d) => d >= 1 && d <= 24 && Number.isInteger(d)))];
    }
  }
  if (Array.isArray(raw.estate)) col.estate = raw.estate.filter((x) => typeof x === 'string' && /^[a-z0-9-]{1,32}$/.test(x)).slice(-60);
  if (raw.bought && typeof raw.bought === 'object') {
    for (const [k, n] of Object.entries(raw.bought)) if (/^[a-z0-9]{1,16}$/.test(k)) { const v = Math.floor(Number(n)); if (v > 0) col.bought[k] = v; }
  }
  col.t20 = cleanT20(raw.t20);
}

// ---- Round 18 helpers -------------------------------------------------------
export const SHOW_MAX = 9;
export const TITLE_MAX = 40;
export const MILESTONES = [10, 25, 50, 75, 100];
// Binder cover colours: a name and the CSS colour.
export const COVERS = { black: ['Black', '#1d1f24'], oxblood: ['Oxblood', '#5a1f22'], navy: ['Navy', '#1f2c4a'], forest: ['Forest', '#203a2a'], tan: ['Tan', '#a8885a'], purple: ['Purple', '#3d2752'], teal: ['Teal', '#1f4a4a'], cream: ['Cream', '#e6dcc4'] };
// Writes down when each card in `ids` first came into the collection. Cards already noted keep their date.
export function markFirst(col, ids, now = Date.now()) {
  col.first = col.first || {};
  const at = Math.floor(now / 1000);
  for (const id of ids) if (id && !col.first[id]) col.first[id] = at;
}
// Puts a card in the showcase frame or takes it out. Returns true when it is in, false when out,
// and null when the frame is full.
export function toggleShow(col, id) {
  col.show = col.show || [];
  const i = col.show.indexOf(id);
  if (i >= 0) { col.show.splice(i, 1); return false; }
  if (col.show.length >= SHOW_MAX) return null;
  col.show.push(id);
  return true;
}
// A set's completion milestones newly passed. `pct` is 0 to 100.
export function newMilestones(col, code, pct) {
  col.miles = col.miles || {};
  const had = col.miles[code] || 0;
  const hit = MILESTONES.filter((m) => m > had && pct >= m);
  if (hit.length) col.miles[code] = hit[hit.length - 1];
  return hit;
}
// The local calendar day as a number, for once-a-day things.
export const dayNumber = (t = Date.now()) => { const d = new Date(t); return d.getFullYear() * 400 + d.getMonth() * 32 + d.getDate(); };
// True when today's free attic pack has not been opened yet.
export const atticReady = (col, now = Date.now()) => (col.attic || 0) !== dayNumber(now);
// The set for today's attic pack: the same all day.
export function atticSet(now = Date.now()) {
  const r = makeRng(dayNumber(now) * 13 + 5);
  const list = SETS.filter((s) => !s.special);
  return list[Math.floor(r() * list.length)];
}
// The sets with packs to open: everything but the Collector's Edition box.
export const PACK_SETS = SETS.filter((s) => !s.special);
// Drops the card lists from older history lines so the save stays small: the newest
// REPLAY_KEEP lines and the five best openings keep theirs.
export const REPLAY_KEEP = 40;
export function trimReplays(col) {
  const h = col.history || [];
  const best = h.map((e, i) => [e, i]).filter(([e]) => e.ids && e.best).sort((a, b) => b[0].best.p - a[0].best.p).slice(0, 5).map(([, i]) => i);
  for (let i = 0; i < h.length - REPLAY_KEEP; i++) if (h[i].ids && !best.includes(i)) delete h[i].ids;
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
  const fresh = addCards(col, pack, now);
  col.packs[setCode] = (col.packs[setCode] || 0) + 1;
  col.opened = Object.values(col.packs).reduce((a, b) => a + b, 0);
  col.lastAt = now;
  return fresh;
}

// Adds a starter deck's 60 cards. Returns the ids that were new to the collection.
export function addStarter(col, setCode, deck, now = Date.now()) {
  const fresh = addCards(col, deck, now);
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
  const fresh = addCards(col, pack, now);
  col.lastAt = now;
  return fresh;
}

// A misprinted copy goes to the misprints, not the binder.
function addCards(col, cards, now = Date.now()) {
  const fresh = new Set();
  for (const card of cards) {
    if (card.err && misprintKind(card.err) && setByCode(card.es)) {
      if (!col.errors) col.errors = [];
      col.errors.push({ c: card.id, s: card.es, e: card.err, at: now });
      col.mp = (col.mp || 0) + 1;
      continue;
    }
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
  return Math.round(((col.gifts || 0) + (col.sold || 0) + (col.refunds || 0) - spentAtSealed(col) - vaultValue(col) - (col.fees || 0) - (col.shadySpent || 0) - (col.customs || 0) + (col.earnedOther || 0) - (col.spentOther || 0)) * 100) / 100;
}

// ---- Play money ---------------------------------------------------------------
// Everyone starts with ten million pretend dollars. When it runs out, the money store
// hands out more for free. None of it is real money.
export const PLAY_MONEY = { start: 10000000, store: [1000000, 5000000, 10000000] };
// Play money spent or earned anywhere outside the pack shelf: the card show, the
// garage sale, the auction house, the furniture shop and the rest.
export function spendOther(col, usd) {
  const v = Math.round(Number(usd) * 100) / 100;
  if (!(v > 0)) return 0;
  col.spentOther = Math.round(((col.spentOther || 0) + v) * 100) / 100;
  return v;
}
export function earnOther(col, usd) {
  const v = Math.round(Number(usd) * 100) / 100;
  if (!(v > 0)) return 0;
  col.earnedOther = Math.round(((col.earnedOther || 0) + v) * 100) / 100;
  return v;
}
export function giveMoney(col, usd) {
  const v = Math.round(Number(usd) * 100) / 100;
  if (!(v > 0)) return 0;
  col.gifts = Math.round(((col.gifts || 0) + v) * 100) / 100;
  return v;
}

// ---- The sealed vault ---------------------------------------------------------
// Packs and starter decks bought to keep sealed. They count against the bank at today's
// sealed value until they're opened, when they move over to the opened counts instead.
export function vaultValue(col) {
  const v = col.vault || {};
  let total = 0;
  for (const st of SETS) {
    total += ((v.packs && v.packs[st.code]) || 0) * st.sealed.usd + (st.starter ? ((v.decks && v.decks[st.code]) || 0) * st.starter.usd : 0);
  }
  return total;
}
export const vaultCount = (col) => ['packs', 'decks'].reduce((a, k) => a + Object.values((col.vault || {})[k] || {}).reduce((x, y) => x + y, 0), 0);
export function vaultAdd(col, setCode, kind, now = Date.now()) {
  const k = kind === 'starter' ? 'decks' : 'packs';
  const st = setByCode(setCode);
  if (!st || (k === 'decks' && !st.starter)) return false;
  col.vault = col.vault || { packs: {}, decks: {} };
  col.vault[k][setCode] = (col.vault[k][setCode] || 0) + 1;
  if (!col.vaultAt) col.vaultAt = now;
  return true;
}
export function vaultTake(col, setCode, kind, now = Date.now()) {
  const k = kind === 'starter' ? 'decks' : 'packs';
  const n = (col.vault && col.vault[k] && col.vault[k][setCode]) || 0;
  if (!n) return false;
  if (n > 1) col.vault[k][setCode] = n - 1; else delete col.vault[k][setCode];
  col.vaultAt = now;
  return true;
}
// How badly you want to open them: 0 to 100. More sealed product, and more time since you
// last gave in, makes it worse.
export function temptation(col, now = Date.now()) {
  const n = vaultCount(col);
  if (!n) return 0;
  const hours = Math.max(0, (now - (col.vaultAt || now)) / 3600000);
  return Math.min(100, Math.round(18 * Math.log2(1 + n) + hours * 6));
}
export const TEMPTATION = [
  [15, 'Calm. They are just packs.'],
  [35, 'You keep glancing at the shelf.'],
  [55, 'One would not hurt, right?'],
  [75, 'You have picked one up twice now.'],
  [90, 'Your hands are shaking a little.'],
  [101, 'Chat is chanting. The wrappers are whispering.'],
];
export const temptationText = (t) => TEMPTATION.find(([max]) => t < max)[1];

// ---- Wishlist, notes and sleeves ------------------------------------------------
export const NOTE_MAX = 280;
export const PROTECT = { s: 'Penny sleeve', t: 'Toploader' };
export function toggleWish(col, id) {
  col.wish = col.wish || [];
  const i = col.wish.indexOf(id);
  if (i >= 0) col.wish.splice(i, 1); else col.wish.push(id);
  return i < 0;
}
export function setNote(col, id, text) {
  const t = String(text || '').slice(0, NOTE_MAX);
  col.notes = col.notes || {};
  if (t.trim()) col.notes[id] = t; else delete col.notes[id];
}
export function setProtect(col, id, kind) {
  col.prot = col.prot || {};
  if (PROTECT[kind]) col.prot[id] = kind; else delete col.prot[id];
}

// ---- Pull odds --------------------------------------------------------------------
// How many of this card a booster holds on average, from the print sheets where they are
// recorded and from the set's slots otherwise. 1 / that is "about 1 in N packs".
export function pullRate(cards, setCode, card) {
  if (!card || !cards || !cards.length) return 0;
  const st = setByCode(setCode);
  if (SHEETS[setCode]) {
    let rate = 0;
    for (const [rarity, count] of PACK_LAYOUT) {
      const grid = sheetGrid(cards, setCode, rarity);
      if (grid) {
        const hits = grid.flat().filter((c) => c && c.id === card.id).length;
        rate += (count * hits) / 121;
      } else {
        const sheet = buildSheet(cards, rarity, (SHEET_LANDS[setCode] || SHEET_LANDS.leb)[rarity]);
        const hits = sheet.filter((c) => c.id === card.id).length;
        if (sheet.length) rate += (count * hits) / sheet.length;
      }
    }
    return rate;
  }
  const layout = (st && st.layout) || PACK_LAYOUT;
  const by = { common: [], uncommon: [], rare: [] };
  for (const c of cards) by[c.r].push(c);
  let rate = 0;
  for (const [slot, count] of layout) {
    if (slot === 'upper') {
      const size = by.uncommon.length * 3 + by.rare.length;
      const w = card.r === 'uncommon' ? 3 : card.r === 'rare' ? 1 : 0;
      if (size) rate += (count * w) / size;
    } else if (slot === card.r && by[slot].length) rate += count / by[slot].length;
  }
  return rate;
}
export function oddsText(rate) {
  if (!(rate > 0)) return '';
  if (rate >= 0.95) return 'in nearly every pack';
  const n = 1 / rate;
  const r = n < 20 ? Math.round(n) : n < 200 ? Math.round(n / 5) * 5 : Math.round(n / 10) * 10;
  return `about 1 in ${r.toLocaleString('en-US')} packs`;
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
// A cracked slab goes back with its old grade, and the new grade is always one up, the same or one down.
export function regrade(old, rng = Math.random) {
  const g = Math.max(1, Math.min(10, Math.round(Number(old)) || 1));
  return Math.max(1, Math.min(10, g + Math.floor(rng() * 3) - 1));
}
export function sendToVHG(col, card, setCode, rng = Math.random, now = Date.now(), tier = 'regular', was = 0) {
  if (!(col.cards[card.id] > 0)) return null;
  if (!TIERS[tier]) tier = 'regular';
  if (col.cards[card.id] > 1) col.cards[card.id]--; else delete col.cards[card.id];
  const fee = tierFee(card, tier);
  col.fees = Math.round(((col.fees || 0) + fee) * 100) / 100;
  col.graded = (col.graded || 0) + 1;
  const slab = { id: String(4100000 + col.graded), c: card.id, s: setCode, g: was ? regrade(was, rng) : rollGrade(rng), at: now, fee, t: tier };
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

// ---- Misprints ---------------------------------------------------------------
// About one pack in 250 has a card with a printing error. A misprint is kept apart from
// the binder's copies, in the collection room, and is worth the card's price times mult.
export const MISPRINTS = {
  odds: 250,
  kinds: [
    { id: 'miscut', name: 'Miscut', w: 40, mult: 4, note: 'Cut off the line, so a strip of the next card on the sheet shows along one edge.' },
    { id: 'crimp', name: 'Crimped', w: 25, mult: 1.3, note: 'The pack sealer caught it and pressed a wavy line across the card.' },
    { id: 'offcenter', name: 'Off-center', w: 20, mult: 0.6, note: 'The border is thick on one side and almost gone on the other.' },
    { id: 'smear', name: 'Ink smear', w: 12, mult: 0.5, note: 'A streak of ink runs across the picture.' },
    { id: 'inverted', name: 'Upside-down back', w: 3, mult: 8, note: 'The back is printed upside down. Collectors chase these.' },
  ],
};
export const misprintKind = (id) => MISPRINTS.kinds.find((k) => k.id === id) || null;
// One pack in MISPRINTS.odds gets a misprint: returns its kind, or null.
export function rollMisprint(rng = Math.random, force = null) {
  if (force) return misprintKind(force);
  if (force === false) return null;
  if (rng() >= 1 / MISPRINTS.odds) return null;
  const total = MISPRINTS.kinds.reduce((a, k) => a + k.w, 0);
  let x = rng() * total;
  for (const k of MISPRINTS.kinds) { x -= k.w; if (x < 0) return k; }
  return MISPRINTS.kinds[0];
}
// Swaps one card of the pack for a misprinted copy. The rare is likeliest, as the slot
// people look at hardest. The shared card object is never changed.
export function misprintPack(pack, setCode, kind, rng = Math.random) {
  if (!kind || !pack.length) return pack;
  const slots = pack.map((c, i) => (c.rulebook || c.junk ? -1 : i)).filter((i) => i >= 0);
  if (!slots.length) return pack;
  const i = rng() < 0.4 ? slots[slots.length - 1] : slots[Math.floor(rng() * slots.length)];
  const out = [...pack];
  const c = pack[i];
  out[i] = { ...c, err: kind.id, es: setCode, p: typeof c.p === 'number' ? Math.round(c.p * kind.mult * 100) / 100 : c.p };
  return out;
}
export const misprintValue = (card, id) => (card && typeof card.p === 'number' ? Math.round(card.p * (misprintKind(id) || { mult: 1 }).mult * 100) / 100 : 0);
// The shop pays its usual percentage of the misprint's value.
export function sellMisprint(col, entry, card) {
  const i = (col.errors || []).indexOf(entry);
  if (i < 0) return 0;
  col.errors.splice(i, 1);
  const paid = Math.max(0.01, Math.round(misprintValue(card, entry.e) * SHOP.percent) / 100);
  col.sold = Math.round(((col.sold || 0) + paid) * 100) / 100;
  col.sales = (col.sales || 0) + 1;
  return paid;
}

// ---- Pack weighing -----------------------------------------------------------
// The old trick of weighing packs before buying. A pack weighs about 28.4 grams, a little
// more with a big rare inside or a misprint, a lot more with thick modern junk resealed in.
// The noise is bigger than the difference, so it hints and never tells.
export function packWeight(pack, kind = 'pack', rng = Math.random) {
  const cards = pack.filter((c) => !c.rulebook);
  const best = Math.max(0, ...cards.map((c) => (typeof c.p === 'number' && !c.junk ? c.p : 0)));
  const base = kind === 'starter' ? 141.6 : 28.4;
  let g = base + (rng() - 0.5) * (kind === 'starter' ? 0.9 : 0.3);
  if (best >= 1000) g += 0.14; else if (best >= 100) g += 0.07;
  if (cards.some((c) => c.err)) g += 0.05;
  if (cards.some((c) => c.junk)) g += kind === 'starter' ? 3.1 : 0.7;
  const grams = Math.round(g * 100) / 100;
  const diff = grams - base;
  return { grams, base, verdict: diff > 0.32 ? 'way' : diff > 0.09 ? 'heavy' : diff < -0.09 ? 'light' : 'normal' };
}

// ---- VHG service tiers ------------------------------------------------------------
// Value is the cheapest and slowest, Express the dearest and fastest. Every tier grades
// the same way, and ExFed carries them all.
export const TIERS = {
  value: { name: 'Value', mult: 0.6, step: 900, lost: 12, note: 'Cheapest. It waits in a long line.' },
  regular: { name: 'Regular', mult: 1, step: 620, lost: 15, note: 'The usual wait.' },
  express: { name: 'Express', mult: 2.2, step: 280, lost: 10, note: 'Fastest. ExFed drives this one too.' },
};
export const TIER_IDS = Object.keys(TIERS);
export const tierFee = (card, tier = 'regular') => Math.round(VHG.fee(card) * (TIERS[tier] || TIERS.regular).mult);

// Cracks a slab open: the card goes back in the binder and the slab is gone. Returns the
// old grade, or 0 if the slab is not in the collection.
export function crackSlab(col, slab) {
  const i = (col.slabs || []).indexOf(slab);
  if (i < 0) return 0;
  col.slabs.splice(i, 1);
  col.cards[slab.c] = (col.cards[slab.c] || 0) + 1;
  col.cracked = (col.cracked || 0) + 1;
  return slab.g;
}

// ---- Shady sellers ------------------------------------------------------------------
// Now and then a stranger messages with a Power card at a fraction of its price. Most are
// fakes, some are proxies, a few are real. The money is gone either way.
export const SHADY = { odds: 8, gap: 4, pct: [0.08, 0.22], outcomes: [['fake', 60], ['proxy', 30], ['real', 10]] };
const SELLERS = ['totally_legit_cards', 'grandpas_attic_mtg', 'lotus4cheap', 'not_a_scam_99', 'estate_sale_steve', 'mox_outlet', 'vintage_deals_fast', 'cardz_n_stuff', 'real_power_nofake', 'garage_find_guy', 'binder_liquidator', 'quick_cash_cards'];
export function shadyOffer(card, setCode, rng = Math.random) {
  if (!card || typeof card.p !== 'number') return null;
  const pct = SHADY.pct[0] + rng() * (SHADY.pct[1] - SHADY.pct[0]);
  return { c: card.id, s: setCode, n: card.n, price: Math.max(5, Math.round(card.p * pct)), seller: SELLERS[Math.floor(rng() * SELLERS.length)] };
}
export function rollShady(rng = Math.random, force = null) {
  if (force) return force;
  const total = SHADY.outcomes.reduce((a, [, w]) => a + w, 0);
  let x = rng() * total;
  for (const [o, w] of SHADY.outcomes) { x -= w; if (x < 0) return o; }
  return 'fake';
}
// Pays for the offer and returns what came in the mail. A real one goes in the binder.
export function buyShady(col, offer, rng = Math.random, now = Date.now(), force = null) {
  const o = rollShady(rng, force);
  col.shadySpent = Math.round(((col.shadySpent || 0) + offer.price) * 100) / 100;
  if (!col.shady) col.shady = [];
  col.shady.push({ c: offer.c, s: offer.s, o, price: offer.price, at: now });
  if (col.shady.length > 500) col.shady.splice(0, col.shady.length - 500);
  if (o === 'real') col.cards[offer.c] = (col.cards[offer.c] || 0) + 1;
  return o;
}

// ---- Mail day and customs ----------------------------------------------------------
// Booster boxes and parcels from strangers come by mail. Now and then one was shipped from
// abroad and customs asks for a small fee before it is handed over.
export const CUSTOMS = { box: { odds: 5, pct: [0.02, 0.05] }, parcel: { odds: 4, lo: 6, hi: 28 } };
// Returns the fee for a delivery, or 0. value is what the box is worth.
export function customsFee(kind, value, rng = Math.random, force = null) {
  const c = CUSTOMS[kind];
  if (!c) return 0;
  if (force === false || (force === null && rng() >= 1 / c.odds)) return 0;
  const fee = kind === 'box' ? value * (c.pct[0] + rng() * (c.pct[1] - c.pct[0])) : c.lo + rng() * (c.hi - c.lo);
  return Math.max(1, Math.round(fee));
}
export function payCustoms(col, fee) {
  col.customs = Math.round(((col.customs || 0) + fee) * 100) / 100;
  return fee;
}

// ---- Pull history ----------------------------------------------------------------
// One line for each thing opened: what it cost, what came out and the best card. Kept to
// the newest HISTORY_MAX lines.
export const HISTORY_MAX = 500;
const HIST_KINDS = ['pack', 'starter', 'boxpack', 'rest'];
export function historyEntry(setCode, kind, cards, cost, now = Date.now(), extra = {}) {
  let value = 0, best = null;
  for (const c of cards) {
    if (c.rulebook || c.junk) continue;
    const v = typeof c.p === 'number' ? c.p : 0;
    value += v;
    if (!best || v > best.p) best = { c: c.id, n: c.n, p: Math.round(v * 100) / 100 };
  }
  return { s: setCode, k: kind, at: now, cost: Math.round(cost * 100) / 100, value: Math.round(value * 100) / 100, best, ...extra };
}
export function addHistory(col, entry) {
  if (!col.history) col.history = [];
  col.history.push(entry);
  if (col.history.length > HISTORY_MAX) col.history.splice(0, col.history.length - HISTORY_MAX);
  trimReplays(col);
  return entry;
}
// Totals for the history page: spent and pulled, the best card, the luckiest and worst opens.
export function historyStats(col) {
  const h = col.history || [];
  let spent = 0, value = 0, best = null, luckiest = null, worst = null;
  for (const e of h) {
    spent += e.cost;
    value += e.value;
    if (e.best && (!best || e.best.p > best.best.p)) best = e;
    if (!(e.cost > 0)) continue; // a free attic pack is no luck at all
    const net = e.value - e.cost;
    if (!luckiest || net > luckiest.value - luckiest.cost) luckiest = e;
    if (!worst || net < worst.value - worst.cost) worst = e;
  }
  return { count: h.length, spent: Math.round(spent * 100) / 100, value: Math.round(value * 100) / 100, best, luckiest, worst };
}
function cleanHistory(raw, num) {
  const out = [];
  if (!Array.isArray(raw)) return out;
  for (const e of raw.slice(-HISTORY_MAX)) {
    if (!e || typeof e !== 'object' || !setByCode(e.s) || !HIST_KINDS.includes(e.k)) continue;
    const x = { s: e.s, k: e.k, at: Number(e.at) || 0, cost: num(e.cost), value: num(e.value), best: null };
    if (e.best && typeof e.best === 'object' && /^[0-9a-f-]{36}$/i.test(String(e.best.c))) x.best = { c: String(e.best.c), n: String(e.best.n || '').slice(0, 120), p: num(e.best.p) };
    if (e.r) x.r = true;
    if (e.e && misprintKind(e.e)) x.e = e.e;
    const n = Math.floor(Number(e.n));
    if (n > 1 && n <= 100) x.n = n;
    if (Array.isArray(e.ids) && e.ids.length && e.ids.length <= 80 && e.ids.every((id) => /^[0-9a-f-]{36}$/i.test(String(id)))) x.ids = e.ids.map(String);
    out.push(x);
  }
  return out;
}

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
  { id: 'misprint', name: 'Factory error', desc: 'Pull a misprinted card.', test: (s) => s.misprints >= 1 },
  { id: 'cracked', name: 'Crack it open', desc: 'Crack a slab and send the card back to VHG.', test: (s) => s.cracked >= 1 },
  { id: 'upgrade', name: 'Second opinion', desc: 'Get a higher grade after cracking a slab.', test: (s) => s.upgrades >= 1 },
  { id: 'express', name: 'Money is no object', desc: 'Pay for Express grading.', test: (s) => s.express >= 1 },
  { id: 'scammed', name: 'Too good to be true', desc: 'Buy a card from a stranger that turns out fake.', test: (s) => s.fakes >= 1 },
  { id: 'proxy', name: 'Printed at home', desc: 'Buy a card from a stranger that turns out to be a proxy.', test: (s) => s.proxies >= 1 },
  { id: 'real-deal', name: 'It was real?!', desc: 'Buy a cheap card from a stranger that turns out real.', test: (s) => s.realShady >= 1 },
  { id: 'history-100', name: 'Keeping records', desc: 'Have 100 openings in your pull history.', test: (s) => s.history >= 100 },
  { id: 'showcase', name: 'Proud of these', desc: 'Fill all nine spots in the showcase frame.', test: (s) => s.show >= SHOW_MAX },
  { id: 'attic', name: 'Found in the attic', desc: 'Open a free attic pack.', test: (s) => s.attic >= 1 },
  { id: 'sniff', name: 'Smells like 1994', desc: 'Sniff a pack before you open it.', test: (s) => s.sniffs >= 1 },
  { id: 'sniff-25', name: 'Professional sniffer', desc: 'Sniff 25 packs.', test: (s) => s.sniffs >= 25 },
  { id: 'swap', name: 'Fair trade', desc: 'Swap a spare card with Lyle for one you were missing.', test: (s) => s.swaps >= 1 },
  { id: 'replay', name: 'Instant replay', desc: 'Watch one of your openings again.', test: (s) => s.replays >= 1 },
  { id: 'half-set', name: 'Halfway there', desc: 'Collect half of any set.', test: (s) => s.half >= 1 },
  { id: 'wall-5', name: 'Wrapper wall', desc: 'Pin wrappers from five different sets on the wall.', test: (s) => s.wallSets >= 5 },
  { id: 'named', name: 'It needed a name', desc: 'Give your collection a name.', test: (s) => s.named >= 1 },
  { id: 'card-show', name: 'Show floor', desc: 'Buy a card at the card show.', test: (s) => ((s.bought || {}).show || 0) >= 1 },
  { id: 'haggler', name: 'Haggler', desc: 'Talk a dealer down on a price.', test: (s) => s.haggles >= 1 },
  { id: 'gavel', name: 'Going once, going twice', desc: 'Sell a slab at the auction house.', test: (s) => s.auctions >= 1 },
  { id: 'sniped', name: 'Sniped', desc: 'Lose an auction to Lyle in the last second.', test: (s) => s.snipes >= 1 },
  { id: 'square', name: 'Square corners', desc: "Open a Collector's Edition box.", test: (s) => s.ced >= 1 },
  { id: 'abroad', name: 'Ausländisch', desc: 'Open a foreign black-bordered pack.', test: (s) => s.fbb >= 1 },
  { id: 'summer', name: 'Summer of 94', desc: 'Open a Summer Magic pack.', test: (s) => s.sum >= 1 },
  { id: 'advent', name: 'Behind door number one', desc: 'Open a door on the advent calendar.', test: (s) => s.advent >= 1 },
  { id: 'cat', name: 'Supervised', desc: 'Adopt the binder cat.', test: (s) => s.cat >= 1 },
  { id: 'in-print', name: 'In the paper', desc: 'Make the front page.', test: (s) => s.press >= 1 },
  { id: 'homelands', name: 'Finally, Homelands', desc: 'Open a Homelands pack. Someone in chat is very happy.', test: (s) => s.hml >= 1 },
  // Round 20: the town
  { id: 'town', name: 'New in town', desc: 'Visit five places in Ripton.', test: (s) => ((s.bought || {}).visits20 || 0) >= 5 },
  { id: 'town-all', name: 'Know every street', desc: 'Visit every place in Ripton at least once.', test: (s) => (s.placesEver || 0) >= 26 },
  { id: 'town-find', name: 'Lint and luck', desc: 'Find a card somewhere in town.', test: (s) => ((s.bought || {}).towncards || 0) >= 1 },
  { id: 'unit', name: 'Sold to the person with the binder', desc: 'Win a storage unit at the auction.', test: (s) => ((s.bought || {}).units || 0) >= 1 },
  { id: 'pearl', name: 'Love, Grandma', desc: "Pick up one of Grandma Pearl's letters.", test: (s) => ((s.bought || {}).pearl || 0) >= 1 },
  { id: 'penpal', name: 'No return address', desc: 'Get a note from the pen pal.', test: (s) => ((s.bought || {}).penpal || 0) >= 1 },
  { id: 'jesse', name: 'Fair and square', desc: 'Trade with Kid Jesse at the swap meet.', test: (s) => ((s.bought || {}).jesse || 0) >= 1 },
  { id: 'polaroid', name: 'Say cheese', desc: 'Take a strip at the photo booth.', test: (s) => ((s.bought || {}).photos || 0) >= 1 },
  { id: 'framed', name: 'Hung on the wall', desc: 'Have a card framed.', test: (s) => ((s.bought || {}).frames || 0) >= 1 },
  { id: 'haircut', name: 'The Toploader', desc: "Get a haircut at Mo's.", test: (s) => ((s.bought || {}).cuts || 0) >= 1 },
  { id: 'bookworm', name: 'Bookworm', desc: 'Buy ten books at the library sale.', test: (s) => ((s.bought || {}).books || 0) >= 10 },
  { id: 'pizza', name: 'Extra napkins', desc: 'Order three pizzas from Slice of Mana.', test: (s) => ((s.bought || {}).pizza || 0) >= 3 },
  { id: 'cotm', name: 'Collector of the Month', desc: 'Get the plaque at Town Hall.', test: (s) => ((s.bought || {}).cotm || 0) >= 1 },
  { id: 'cosplay', name: 'Dressed as a booster', desc: 'Enter the Cardboard Con cosplay contest.', test: (s) => ((s.bought || {}).cosplay || 0) >= 1 },
  { id: 'pins-5', name: 'Pinned', desc: 'Collect five enamel pins.', test: (s) => (s.t20own || []).filter((x) => x.startsWith('pin-')).length >= 5 },
  { id: 'acc-set', name: 'The full set (of mugs)', desc: 'Complete any set of accessories.', test: (s) => (s.accFull || 0) >= 1 },
  { id: 'insert', name: 'Something extra', desc: 'Find an insert card in a pack.', test: (s) => ((s.bought || {}).inserts || 0) >= 1 },
  { id: 'insert-all', name: 'Every insert', desc: 'Find all twelve insert cards.', test: (s) => (s.insAll || 0) >= 12 },
  { id: 'ritual-10', name: 'Superstitious', desc: 'Open ten packs with a ritual.', test: (s) => ((s.bought || {}).rituals || 0) >= 10 },
  { id: 'verso', name: 'The commons were right', desc: 'Have Mystic Verso predict a pack correctly.', test: (s) => ((s.t20 || {}).fr || 0) >= 1 },
  { id: 'radio', name: 'Long-time listener', desc: 'Call in to Cardboard Hour and brag.', test: (s) => ((s.bought || {}).brags || 0) >= 1 },
  { id: 'tenth', name: 'Tenth caller', desc: 'Win the radio contest.', test: (s) => ((s.bought || {}).radiowin || 0) >= 1 },
  { id: 'doorbell', name: 'Not now, Pat', desc: 'Get interrupted while opening a pack.', test: (s) => ((s.bought || {}).doorbell || 0) >= 1 },
  { id: 'capsule', name: 'See you next year', desc: 'Seal a card in the time capsule.', test: (s) => ((s.bought || {}).capsule || 0) >= 1 },
  { id: 'streak-5', name: 'On a roll', desc: 'Open five good packs in a row.', test: (s) => ((s.t20 || {}).bestStreak || 0) >= 5 },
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
