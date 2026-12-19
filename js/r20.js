// Round 20: the town. Its places, people, phone, paper, radio, accessories, insert cards,
// opening rituals, holidays and the words for all of it. No DOM here.
// Everything is play money and made up for fun: no real shops, people, papers or stations.

import { dayIndex, weekNumber, h32, pickR } from './r19.js?v=72';

export { dayIndex, weekNumber };
const hr = (t = new Date()) => t.getHours();
export const isNight = (t = new Date()) => hr(t) >= 21 || hr(t) < 6;
const seeded = (key) => { let s = h32(String(key)) || 1; return () => { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return ((s >>> 0) % 100000) / 100000; }; };
export const daily = (key, arr, day = dayIndex()) => arr[h32(`${key}:${day}`) % arr.length];
export const weekly = (key, arr, wk = weekNumber()) => arr[h32(`${key}:w${wk}`) % arr.length];
export const fill = (t, v) => String(t).replace(/\{(\w+)\}/g, (m, k) => (k in v ? v[k] : m));
export { seeded };

// ---- the people around town ---------------------------------------------------------
export const PEOPLE = {
  pearl: { n: 'Grandma Pearl', h: 'grandma_pearl', c: '#9b5b8a', about: 'Writes every week. Always encloses a card and a five-dollar bill, in play money.' },
  dot: { n: 'Dot', h: 'dot_delivers', c: '#2f6f9f', about: 'The mail carrier. Has opinions about bubble mailers.' },
  sal: { n: 'Sal', h: 'sals_pawn', c: '#7a5a2f', about: 'Runs the pawn shop. Has seen everything twice.' },
  bev: { n: 'Bev', h: 'bev_at_the_diner', c: '#b0533c', about: 'Runs the diner counter. Knows your order. Judges your order.' },
  robin: { n: 'Robin', h: 'cardboard_hour', c: '#5b4fa0', about: 'Hosts Cardboard Hour on KRDB, the town radio station.' },
  jesse: { n: 'Kid Jesse', h: 'jesse_trades', c: '#3c8a5a', about: 'Eleven years old. The most honest trader in town.' },
  fran: { n: 'Fast-Talking Fran', h: 'fran_sells_units', c: '#a0442f', about: 'Auctions off storage units. Speaks at three times normal speed.' },
  mo: { n: 'Mo', h: 'mo_cuts', c: '#465a6e', about: 'The barber. Hears every rumour first.' },
  kyle: { n: 'Kyle', h: 'kyle_not_lyle', c: '#6e7d2f', about: "Lyle's cousin. Collects bottle caps and does not understand any of this." },
  pim: { n: 'Pim', h: 'pim_for_quill', c: '#4a4a7a', about: "Quill Ashby's assistant. Carries the clipboard. Rolls their eyes a lot." },
  mayor: { n: 'Mayor Huxley', h: 'mayor_huxley', c: '#2e5e4e', about: 'The mayor. Wants a card shop on every corner. There is one corner.' },
  pat: { n: 'Pat next door', h: 'pat_and_the_leafblower', c: '#7a6a3a', about: 'Your neighbour. Owns a leaf blower and uses it at the worst moments.' },
  rook: { n: 'Rook', h: 'rook_delivers_pizza', c: '#b3402f', about: 'Delivers pizza. Has delivered to your door so often they have a key. They do not have a key.' },
  quire: { n: 'Ms. Quire', h: 'library_quire', c: '#4f6a8a', about: 'The librarian. Shushes the card show from across town.' },
  verso: { n: 'Mystic Verso', h: 'mystic_verso', c: '#6a3f7a', about: 'Fortune teller. Reads the future in a stack of commons.' },
  penpal: { n: 'The pen pal', h: 'unknown_sender', c: '#555555', about: 'Sends notes with no return address. Nobody knows who.' },
};

// ---- the map ------------------------------------------------------------------------
export const STREETS = ['Sleeve Street', 'Toploader Lane', 'Binder Boulevard', 'Penny Sleeve Way', 'Wrapper Row', 'Booster Avenue', 'Crimp Court', 'Mint Condition Road'];
// open: [from hour, to hour). Most of town keeps long hours so there is always somewhere to go.
export const PLACES = [
  { id: 'laundromat', n: 'Spin Cycle Laundromat', st: 0, who: 'dot', open: [0, 24], blurb: 'Open all night. A basket by the door says LOST AND FOUND: JEANS.', roof: '#6aa0c8' },
  { id: 'thrift', n: 'Second Hand Rose Thrift', st: 1, who: null, open: [8, 20], blurb: 'Racks of sweaters, a wall of mugs and a bin marked GAMES & STUFF.', roof: '#c88a6a' },
  { id: 'pawn', n: "Sal's Pawn & Loan (no loans)", st: 2, who: 'sal', open: [9, 19], blurb: 'Sal took the loans off the sign. Sal only sells things now.', roof: '#a08a4a' },
  { id: 'storage', n: 'U-Store-It Units', st: 3, who: 'fran', open: [8, 18], blurb: 'Rows of orange doors. Fran auctions off the ones nobody paid for.', roof: '#d0773a' },
  { id: 'post', n: 'Post Office', st: 4, who: 'dot', open: [8, 17], blurb: 'Your P.O. box is number 1994. Something new shows up every week.', roof: '#3a6ea8' },
  { id: 'diner', n: 'The Mana Diner', st: 5, who: 'bev', open: [6, 23], blurb: "Lyle's booth is the one by the window. Bev saves it for him.", roof: '#c84a3a' },
  { id: 'swap', n: 'School Gym Swap Meet', st: 6, who: 'jesse', open: [8, 20], blurb: 'Folding tables, kids with binders and a very serious trading code.', roof: '#4a9a6a' },
  { id: 'photo', n: 'Photo Booth', st: 7, who: null, open: [0, 24], blurb: 'Four poses for five dollars. Hold up your best card.', roof: '#8a5aa0' },
  { id: 'frame', n: 'Frame It Right', st: 0, who: null, open: [10, 18], blurb: 'Museum glass, acid-free mats and a framer who uses gloves.', roof: '#8a7a5a' },
  { id: 'print', n: 'Copy & Print', st: 1, who: null, open: [7, 22], blurb: 'Copiers, a laminator and a very old printer named Gus.', roof: '#5a7a8a' },
  { id: 'barber', n: "Mo's Barber Shop", st: 2, who: 'mo', open: [9, 18], blurb: 'Three chairs, two magazines and every rumour in town.', roof: '#b04a6a' },
  { id: 'library', n: 'Public Library Book Sale', st: 3, who: 'quire', open: [9, 20], blurb: 'A dollar a book. People leave the strangest bookmarks.', roof: '#4a6a9a' },
  { id: 'pizza', n: 'Slice of Mana Pizza', st: 4, who: 'rook', open: [11, 24], blurb: 'Every pizza is named after a card. Rook delivers.', roof: '#d05a3a' },
  { id: 'lostfound', n: 'Bus Station Lost & Found', st: 5, who: null, open: [5, 24], blurb: 'A window, a bell and a clerk who has seen it all.', roof: '#6a6a6a' },
  { id: 'recycle', n: 'Recycling Depot', st: 6, who: null, open: [7, 17], blurb: 'People throw out the most amazing things. Gloves recommended.', roof: '#5a8a4a' },
  { id: 'townhall', n: 'Town Hall', st: 7, who: 'mayor', open: [9, 17], blurb: 'Pillars, a flag and a Collector of the Month board.', roof: '#7a8a9a' },
  { id: 'con', n: 'Cardboard Con', st: 0, who: null, open: [9, 19], blurb: 'The town convention. Panels, a cosplay contest and blind-bag pins.', roof: '#a0447a' },
  { id: 'icecream', n: 'Ice Cream Truck', st: 1, who: null, open: [11, 21], blurb: 'Plays a tune you will not get out of your head. Sold here as text only.', roof: '#e08ab0' },
  { id: 'bakesale', n: 'Community Bake Sale', st: 2, who: 'pearl', open: [8, 16], blurb: 'Pies, cookies and, for some reason, a binder.', roof: '#d0a04a' },
  { id: 'antique', n: 'Old Town Antique Mall', st: 3, who: null, open: [10, 18], blurb: 'Booth 42 has sealed packs at antique-mall prices.', roof: '#8a6a4a' },
  { id: 'fortune', n: "Mystic Verso's Parlour", st: 4, who: 'verso', open: [12, 24], blurb: 'A beaded curtain, a crystal ball and a stack of commons.', roof: '#6a3f7a' },
  { id: 'toys', n: 'Toy Barn Clearance', st: 5, who: null, open: [9, 21], blurb: 'The clearance aisle is where accessories go to wait for you.', roof: '#3a8ac8' },
  { id: 'dentist', n: 'Dentist Waiting Room', st: 6, who: null, open: [8, 17], blurb: 'Magazines from 1995. Something is stuck between the pages.', roof: '#9ac8c8' },
  { id: 'lemonade', n: 'Lemonade Stand', st: 7, who: 'jesse', open: [10, 18], blurb: 'Lemonade, fifty cents. One card, two dollars. No refunds.', roof: '#e0d04a' },
  { id: 'curb', n: 'Moving Van on Crimp Court', st: 6, who: 'pat', open: [7, 21], blurb: 'Someone is moving out. A box on the curb says FREE.', roof: '#7a7a9a' },
  { id: 'flood', n: 'Flood Sale at the Hobby Store', st: 0, who: null, open: [10, 19], blurb: 'The basement flooded. Damp cards at damp prices.', roof: '#4a7ab0' },
];
export const placeById = (id) => PLACES.find((p) => p.id === id);
// Ripton keeps late hours: every shop is open from 6 AM to 1 AM, and a few never close.
export const OPENS_AT = 6;
export const isOpen = (p, t = new Date()) => { const h = hr(t); return (p.open[0] === 0 && p.open[1] === 24) || h >= OPENS_AT || h < 1; };

// Cardboard Con runs during the third week of every month.
export const conOn = (t = new Date()) => t.getDate() >= 15 && t.getDate() <= 21;

// ---- outcome tables -------------------------------------------------------------------
// Each row is [weight, words, reward]. A reward is 'c', 'u', 'r' (a card of that rarity),
// 'cash:N' (play money back), 'acc:cat' (an accessory from that kind), 'pack' (a sealed
// pack into the vault) or '' (nothing but a story).
export const TABLES = {
  pockets: [
    [30, 'Just lint. Very soft lint, to be fair.', ''],
    [12, 'A receipt from the card show, folded into a tiny square.', ''],
    [14, 'Some coins. They go in the bank.', 'cash:0.75'],
    [24, 'A card! It went through the wash in a penny sleeve and came out fine.', 'c'],
    [12, 'A card, a little crispy from the dryer.', 'u'],
    [5, 'Inside the back pocket, folded in a sleeve: a rare.', 'r'],
    [3, 'A dice in the coin pocket.', 'acc:dice'],
  ],
  thrift: [
    [20, 'A board game with half the pieces. You leave it.', ''],
    [40, 'In the GAMES & STUFF bin: something worth keeping.', 'acc:any'],
    [20, 'A shoebox with a few cards in it.', 'c'],
    [10, 'A coffee mug with a dragon on it.', 'acc:mugs'],
    [10, 'A T-shirt from a card shop that closed in 1998.', 'acc:shirts'],
  ],
  pobox: [
    [35, 'A padded envelope with no return address. Inside: a card and a note.', 'r'],
    [30, 'A bubble mailer, perfectly packed. A card inside.', 'u'],
    [20, 'A small box with a pin in it.', 'acc:pins'],
    [15, 'A flat envelope with a sticker in it.', 'acc:stickers'],
  ],
  library: [
    [45, 'A book about knitting. The bookmark is a grocery list.', ''],
    [30, 'A paperback fantasy novel. The bookmark is a card.', 'c'],
    [15, 'A dictionary. Somebody used a card to mark the word "mana".', 'u'],
    [7, 'A book on chess openings. The bookmark is a rare in a sleeve.', 'r'],
    [3, 'A cookbook with a bookmark from a card shop.', 'acc:bookmarks'],
  ],
  lostfound: [
    [25, 'Twelve umbrellas, one left glove and a bowling trophy. Nothing for you today.', ''],
    [25, 'Someone left a deck box on the 7:15 bus. Nobody came back for it.', 'acc:deckboxes'],
    [20, 'A sleeve with a card in it, found under seat 14.', 'u'],
    [20, 'A keychain shaped like a tiny toploader.', 'acc:keychains'],
    [10, 'A whole binder page, just the one page, with a rare in it.', 'r'],
  ],
  recycle: [
    [35, 'Cardboard, cardboard and more cardboard. The wrong kind.', ''],
    [35, 'A binder in the blue bin with a few commons still inside.', 'c'],
    [20, 'A binder with uncommons in the back pages.', 'u'],
    [10, 'A whole binder with a rare in the first pocket. Somebody is going to regret this.', 'r'],
  ],
  dentist: [
    [55, 'A magazine called Boats Monthly from 1995. Nothing inside but boats.', ''],
    [30, 'A hobby magazine with a card stuck between pages 12 and 13.', 'c'],
    [15, 'A card used as a bookmark in a puzzle magazine. All the puzzles are done in pen.', 'u'],
  ],
  curb: [
    [30, 'A lamp, a cushion and a box of very old cables.', ''],
    [40, 'A shoebox of commons. FREE, the sign says.', 'c'],
    [20, 'A deck box and a few uncommons.', 'u'],
    [10, 'A binder with a rare in it. Pat waves from next door.', 'r'],
  ],
  icecream: [
    [50, 'You get a cone. There is a napkin under it.', ''],
    [35, 'Under the napkin, somebody left a card.', 'c'],
    [15, 'Under the napkin: a card in a sleeve. The driver shrugs.', 'u'],
  ],
  cocoa: [
    [55, 'The truck is parked for winter. The driver sells you a hot cocoa through the window.', ''],
    [45, 'The driver hands you a cocoa and a card they found in the freezer.', 'c'],
  ],
  pinpack: [[100, 'You open the blind bag. A pin.', 'acc:pins']],
  toys: [
    [30, 'Dice, on clearance.', 'acc:dice'],
    [30, 'A deck box, on clearance.', 'acc:deckboxes'],
    [20, 'A playmat, on clearance.', 'acc:playmats'],
    [20, 'A trading tin, on clearance.', 'acc:tins'],
  ],
};
export function rollTable(name, rng = Math.random) {
  const rows = TABLES[name] || [];
  const tot = rows.reduce((a, r) => a + r[0], 0);
  let x = rng() * tot;
  for (const r of rows) { x -= r[0]; if (x <= 0) return { line: r[1], reward: r[2] }; }
  return { line: rows[0][1], reward: rows[0][2] };
}

// ---- accessories ----------------------------------------------------------------------
export const ACC_KINDS = {
  playmats: 'Playmats', deckboxes: 'Deck boxes', dice: 'Dice', pins: 'Enamel pins', shirts: 'Shop T-shirts', tins: 'Trading tins',
  keychains: 'Keychains', mugs: 'Mugs', hats: 'Hats', stickers: 'Bumper stickers', lanyards: 'Con lanyards', trophies: 'Trophies',
  bookmarks: 'Bookmarks', prints: 'Art prints', charms: 'Lucky charms',
};
const A = (kind, list) => list.map(([id, n, g]) => ({ id: `${kind.slice(0, 3)}-${id}`, kind, n, g }));
export const ACCESSORIES = [
  ...A('playmats', [['felt', 'Green felt playmat', '🟩'], ['stars', 'Night sky playmat', '🌌'], ['dragon', 'Dragon hoard playmat', '🐉'], ['map', 'Old map playmat', '🗺'], ['kitchen', 'Checked tablecloth playmat', '🟥'], ['library', 'Library desk playmat', '📚'], ['sea', 'Stormy sea playmat', '🌊'], ['forest', 'Deep forest playmat', '🌲']]),
  ...A('deckboxes', [['black', 'Plain black deck box', '⬛'], ['red', 'Red deck box', '🟥'], ['blue', 'Blue deck box', '🟦'], ['wood', 'Wooden deck box', '🟫'], ['tin', 'Metal deck box with a hinge', '🔲'], ['glitter', 'Very sparkly deck box (the box, not the cards)', '🟪']]),
  ...A('dice', [['d20', 'Twenty-sided spindown', '🎲'], ['wood', 'Wooden dice', '🎲'], ['huge', 'Enormous foam die', '🎲'], ['tiny', 'Tiny dice, already lost twice', '🎲'], ['metal', 'Heavy metal die', '🎲'], ['old', 'Dice from 1994, worn round', '🎲']]),
  ...A('pins', [['lotus', 'Lotus flower pin', '🌸'], ['mox', 'Five little jewels pin', '💎'], ['dragon', 'Tiny dragon pin', '🐲'], ['sleeve', 'Penny sleeve pin', '📄'], ['slab', 'Tiny slab pin', '🧊'], ['wrapper', 'Torn wrapper pin', '🎁'], ['cat', 'Mox the cat pin', '🐈'], ['lyle', 'Lyle pin (unofficial)', '🧑'], ['homelands', 'I OPENED HOMELANDS pin', '🏠'], ['island', 'Just an Island pin', '🏝'], ['ten', 'VHG 10 pin', '🔟'], ['pizza', 'Pizza slice pin', '🍕']]),
  ...A('shirts', [['shop98', 'Card shop T-shirt, closed 1998', '👕'], ['con', 'Cardboard Con staff shirt', '👕'], ['diner', 'Mana Diner T-shirt', '👕'], ['radio', 'KRDB Cardboard Hour T-shirt', '👕'], ['ritual', 'Pack Ritual T-shirt', '👕'], ['bulk', 'I SURVIVED THE BULK BIN T-shirt', '👕']]),
  ...A('tins', [['round', 'Round cookie tin of cards', '🥫'], ['lunch', 'Metal lunchbox', '🧰'], ['mint', 'Mint tin with a single card', '🥫'], ['big', 'Big holiday tin', '🥫']]),
  ...A('keychains', [['toploader', 'Tiny toploader keychain', '🔑'], ['wrapper', 'Wrapper keychain', '🔑'], ['die', 'Die keychain', '🔑'], ['slab', 'Mini slab keychain', '🔑'], ['cat', 'Cat keychain', '🔑'], ['rabbit', "Rabbit's foot keychain (fake fur)", '🔑']]),
  ...A('mugs', [['dragon', 'Dragon mug', '☕'], ['wizard', 'Wizard mug', '☕'], ['diner', 'Mana Diner mug', '☕'], ['best', "WORLD'S OKAYEST COLLECTOR mug", '☕'], ['krdb', 'KRDB radio mug', '☕'], ['chipped', 'Chipped mug, still good', '☕']]),
  ...A('hats', [['wizard', 'Pointy wizard hat', '🎩'], ['cap', 'Card shop cap', '🧢'], ['beanie', 'Wrapper-pattern beanie', '🧢'], ['crown', 'Paper crown from the diner', '👑'], ['visor', 'Dealer visor', '🧢'], ['party', "Party hat from Lyle's birthday", '🥳']]),
  ...A('stickers', [['brake', 'I BRAKE FOR CARD SHOPS', '🚗'], ['honk', 'HONK IF YOU PULLED A RARE', '🚗'], ['other', 'MY OTHER CAR IS A BINDER', '🚗'], ['sleeve', 'SLEEVE YOUR CARDS', '🚗'], ['krdb', 'KRDB 94.3', '🚗'], ['baby', 'COLLECTOR ON BOARD', '🚗']]),
  ...A('lanyards', [['con1', 'Cardboard Con lanyard', '🎫'], ['vip', 'Cardboard Con VIP lanyard', '🎫'], ['staff', 'Cardboard Con staff lanyard (found)', '🎫'], ['press', 'Cardboard Con press lanyard', '🎫']]),
  ...A('trophies', [['cos3', 'Cosplay contest, third place', '🥉'], ['cos2', 'Cosplay contest, second place', '🥈'], ['cos1', 'Cosplay contest, first place', '🥇'], ['month', 'Collector of the Month', '🏆']]),
  ...A('bookmarks', [['leather', 'Leather bookmark', '🔖'], ['shop', 'Card shop bookmark', '🔖'], ['ribbon', 'Ribbon bookmark', '🔖'], ['library', 'Library bookmark, overdue', '🔖']]),
  ...A('prints', [['dragon', 'Dragon art print', '🖼'], ['forest', 'Forest art print', '🖼'], ['castle', 'Castle art print', '🖼'], ['sea', 'Sea serpent art print', '🖼'], ['desert', 'Desert art print', '🖼'], ['moon', 'Moonlit tower art print', '🖼']]),
  ...A('charms', [['clover', 'Four-leaf clover in resin', '🍀'], ['horseshoe', 'Tiny horseshoe', '🧲'], ['coin', 'Lucky coin', '🪙'], ['acorn', 'Acorn from the park', '🌰'], ['socks', 'Lucky socks', '🧦'], ['feather', 'A feather', '🪶']]),
];
export const accById = (id) => ACCESSORIES.find((a) => a.id === id);
// Picks an accessory of a kind (or any kind) the collector doesn't have yet when there is one.
export function pickAcc(kind, own, rng = Math.random) {
  const pool = ACCESSORIES.filter((a) => (kind === 'any' || a.kind === kind));
  const fresh = pool.filter((a) => !own.includes(a.id));
  return pickR(fresh.length ? fresh : pool, rng);
}
// Prices at the pawn shop and the con.
export const PAWN_CASE = (wk = weekNumber()) => {
  const r = seeded(`pawn${wk}`);
  const out = [];
  while (out.length < 4) { const a = pickR(ACCESSORIES, r); if (!out.some((x) => x.a.id === a.id)) out.push({ a, usd: Math.round(5 + r() * 60) }); }
  return out;
};
export const SAL_LINES = ['Everything in the case is priced. The prices are firm. Firm-ish.', 'I had someone in here yesterday try to pawn a common. A common.', 'No loans. I sell things. That is the whole business now.', 'If it is in the case, it is real. If it is under the counter, ask me twice.', 'I once bought a binder for ten dollars and sold it for twelve. Best day of my life.'];

// ---- the storage unit auction --------------------------------------------------------
export const UNITS = [
  { id: 's', n: 'Small unit, 5 by 5', usd: 150, cards: [8, 20], packs: [0, 1], acc: 1, rare: 0.25 },
  { id: 'm', n: 'Medium unit, 10 by 10', usd: 600, cards: [20, 45], packs: [0, 2], acc: 2, rare: 0.5 },
  { id: 'l', n: 'Large unit, 10 by 20', usd: 2400, cards: [40, 90], packs: [1, 4], acc: 3, rare: 0.85 },
];
export const UNIT_JUNK = ['an exercise bike', 'forty-one lamps', 'a canoe', 'a mannequin wearing a cape', 'a box of VHS tapes about fishing', 'a drum kit with no drums', 'a framed photo of a stranger', 'a mattress, standing up', 'a gumball machine with no gumballs', 'a tuba', 'twelve identical chairs', 'a suit of armour, cardboard'];
export const FRAN_LINES = ['Do I hear one-fifty, one-fifty, one-fifty, sold to the person with the binder!', 'Unit contents are sold as is, where is, what is, who knows!', 'You can look through the door but you cannot step in, step in, step in, no stepping!', 'Last call last call last call, it is yours, congratulations, the lock is your problem!'];
export function unitContents(unit, rng = Math.random) {
  const between = ([a, b]) => a + Math.floor(rng() * (b - a + 1));
  return { cards: between(unit.cards), packs: between(unit.packs), acc: unit.acc, rare: rng() < unit.rare, junk: [pickR(UNIT_JUNK, rng), pickR(UNIT_JUNK, rng)].filter((x, i, a) => a.indexOf(x) === i) };
}

// ---- the diner --------------------------------------------------------------------------
export const MENU = [
  { id: 'fries', n: 'Sleeve of fries', usd: 4 }, { id: 'stack', n: 'The Stack (pancakes, six high)', usd: 9 },
  { id: 'melt', n: 'Tuna melt, crimped edges', usd: 8 }, { id: 'shake', n: 'Five-colour milkshake', usd: 6 },
  { id: 'pie', n: 'Slice of whatever pie Bev made', usd: 5 }, { id: 'coffee', n: 'Bottomless coffee', usd: 2 },
];
export const OVERHEARD = [
  'Booth 2: "I am telling you, the wrapper smell IS the value."', 'Booth 3: "My uncle had a Lotus. Used it as a coaster. I think about it daily."',
  'The counter: "If you sleeve the sleeve, is it double-sleeved or just a thicker sleeve?"', 'Booth 1: "I only open packs on Tuesdays. Tuesdays are lucky." It is a Tuesday. It is not lucky.',
  'Booth 4: "Do you think Quill Ashby sleeps in the vault?"', 'The kitchen: "ORDER UP, ONE STACK, HOLD THE SYRUP, WHO DOES THAT."',
  'Booth 2: "I traded my bike for a binder in 1995. Best and worst day of my life."', 'Booth 5: "Graded a common. Got a 10. Told everyone. Nobody cared. Still happy."',
  'The counter: "Bev, can I pay in commons?" Bev: "No."', 'Lyle\'s booth: "I have an idea for a pack-opening stream where I don\'t open packs, I just talk about them." Kyle: "Why."',
  'Booth 3: "The card show is this weekend. Bring snacks. The good snacks."', 'Booth 1: "I sniffed a pack once and it smelled like my childhood basement. I bought six."',
  'The counter: "Mo says the barber shop rumour is that someone pulled a Beta Lotus at the laundromat."', 'Booth 4: "My kid traded me their lunch for a common. I am not proud. I am a little proud."',
];
export const BEV_LINES = ['Your usual? You don\'t have a usual. I\'m giving you one.', 'Lyle already ate today. Twice.', 'No cards on the table, hon. Syrup is the enemy.', 'Coffee\'s on me. Food\'s on you.', 'You look like somebody who opened a pack this morning.'];

// ---- the swap meet ------------------------------------------------------------------------
export const JESSE_LINES = ['I only trade fair. My dad says fair is the only way that lasts.', 'This one for one of your doubles? Same value, give or take a nickel.', 'I checked the price guide twice. And my mom checked it once.', 'No take-backs, but also no tricks. Handshake?', 'My binder is organised by colour, then by how much I like the art.'];

// ---- the photo booth, frames, the print shop --------------------------------------------
export const POSES = ['Big grin, card held high', 'Serious face, card at chest height', 'Pointing at the card, mouth open', 'Card in front of one eye, like a pirate', 'Thumbs up, card in the other hand', 'Pretending to faint at the card'];
export const BACKDROPS = ['plain blue', 'fake beach', 'stars', 'the card shop wall', 'a dragon backdrop', 'polka dots'];
export const MATS = ['black mat, silver frame', 'cream mat, oak frame', 'navy mat, gold frame', 'red mat, black frame', 'double mat, walnut frame'];
export const PRINT_LINES = ['Gus the printer makes a noise like a dragon and prints it.', 'The laminator is warm. Your card is cooler than it.', 'Gus jammed once. You unjammed it. You and Gus are friends now.'];

// ---- the barber -------------------------------------------------------------------------
export const CUTS = ['The Classic Sleeve', 'The Toploader (flat on top)', 'The Crimp (zig-zag at the back)', 'The Booster (lots of volume)', 'The Mint (just a trim)', 'The Wizard (do not ask)'];
export const MO_GOSSIP = ['Word is somebody pulled a Lotus at the laundromat. Word is wrong, I think.', 'Fran sold a storage unit with nothing but toploaders in it. Forty thousand of them.', 'Quill Ashby got a haircut here once. Paid with a hundred. Asked for a receipt.', 'Bev is making a new pie. Nobody knows what kind. Not even Bev.', 'Lyle came in and asked for "whatever looks good on stream." I gave him a regular haircut.', 'The mayor wants a statue of a booster pack in the park.', 'Dot says the post office is getting a new scale. Dot is excited. It is a scale.', 'Mystic Verso predicted rain. It was sunny. Verso says the sun was emotionally rain.'];

// ---- pizza --------------------------------------------------------------------------------
export const PIZZAS = [
  { id: 'bolt', n: 'The Lightning Bolt (extra hot peppers)', usd: 14 }, { id: 'counter', n: 'The Counterspell (two of everything, cancels out)', usd: 16 },
  { id: 'growth', n: 'The Giant Growth (extra large)', usd: 18 }, { id: 'dark', n: 'The Dark Ritual (black olives, three times)', usd: 13 },
  { id: 'swords', n: 'The Swords (sliced very thin)', usd: 15 }, { id: 'island', n: 'The Island (just cheese, no toppings)', usd: 11 },
];
export const ROOK_LINES = ['Rook hands it over. "Careful, the box is hot. Keep it away from the binder."', 'Rook: "Third time this week. Not judging. A little judging."', 'Rook: "Is that a slab? Can I hold it? I washed my hands. On Monday."', 'Rook: "I put extra napkins in. For the cards. Not on the cards. Near the cards."'];

// ---- town hall --------------------------------------------------------------------------
export const COUNCIL = ['Motion to rename Main Street to Booster Avenue. Passed, 4 to 1. The 1 was Pat.', 'Motion to add a second card shop. Tabled, because nobody brought a table.', 'Motion to ban leaf blowers before noon. Pat walked out.', 'Motion for a statue of a booster pack in the park. Sent to committee. The committee is Lyle.', 'Motion to make Cardboard Con a town holiday. Passed, unanimously, loudly.', 'Motion to put a bench outside the card shop. Passed. The bench is shaped like a binder.'];

// ---- Cardboard Con -----------------------------------------------------------------------
export const PANELS = ['How to Sleeve a Card Without Crying', 'Wrapper Smell: Art or Science? A Debate', 'Ask a Grader Anything (No Refunds)', 'The History of Me Losing Money, by Lyle', 'Binder Feng Shui', 'Is Homelands Good? A Four-Hour Panel', 'Toploaders Through the Ages', 'Pack Weighing: A Love Story'];
export const COSTUMES = ['a booster pack (cardboard, very square)', 'a Black Lotus made of tissue paper', 'Mox the cat', 'a slab with a 10 on the label', 'a giant penny sleeve', 'a wizard with a binder', 'Lyle (Lyle was not happy)', 'the ExFed delivery truck'];

// ---- antique mall, lemonade, flood sale --------------------------------------------------
export const ANTIQUE_LINES = ['A handwritten tag says: OLD CARD PACK, PROBABLY VALUABLE, NO HAGGLING.', 'The booth owner is asleep in a rocking chair. The tag says to leave cash in the tin.', 'Next to the packs: a butter churn and a lamp shaped like a duck.'];
export const LEMON_LINES = ['Kid Jesse: "Lemonade is fifty cents. The card is two dollars. Both are fresh."', 'Kid Jesse: "I picked this card because it looked lonely."', 'Kid Jesse: "My mom made the lemonade. I made the card prices."'];
export const FLOOD_LINES = ['The owner is mopping. "Everything in the damp bin is thirty percent of market. It dried. Mostly."', 'A fan is blowing on a table of cards. They are a little wavy. Still cards.', 'A sign says: WATER DAMAGE SALE. WE ARE FINE. THE CARDS ARE MOSTLY FINE.'];

// ---- the fortune teller -------------------------------------------------------------------
export const COLOURS = { W: 'white', U: 'blue', B: 'black', R: 'red', G: 'green' };
export const VERSO_LINES = ['The commons speak. They say... {pred}.', 'I shuffle, I cut, I see... {pred}.', 'The crystal ball is foggy. No, wait, that is my breath. I see... {pred}.', 'The spirits of 1994 whisper to me: {pred}.'];
export const PREDICTIONS = [
  { k: 'col', v: 'W', t: 'a white card' }, { k: 'col', v: 'U', t: 'a blue card' }, { k: 'col', v: 'B', t: 'a black card' }, { k: 'col', v: 'R', t: 'a red card' }, { k: 'col', v: 'G', t: 'a green card' },
  { k: 'land', t: 'a land' }, { k: 'artifact', t: 'an artifact' }, { k: 'rare5', t: 'a rare worth more than five dollars' },
];

// ---- insert cards ---------------------------------------------------------------------
// The odd extra things found in a pack after the cards. Made up for fun: none of these
// came in real packs.
export const INSERTS = [
  { id: 'rules', n: 'Rules tip card', t: 'TIP: Sleeve your cards. Then sleeve the sleeve. Then go outside.' },
  { id: 'checklist', n: 'Checklist card', t: 'A tiny checklist with boxes. Someone already ticked three of them.' },
  { id: 'club', n: 'Pack Ritual Club card', t: 'JOIN THE CLUB! Membership is free and does nothing.' },
  { id: 'scry', n: 'Scry Monthly subscription card', t: 'Subscribe to Scry Monthly, the made-up magazine. Twelve issues of opinions.' },
  { id: 'collect', n: 'Collect Them All ad card', t: 'COLLECT THEM ALL. Every one. No pressure.' },
  { id: 'blank', n: 'Blank card', t: 'Completely blank on both sides. Possibly the rarest thing you own.' },
  { id: 'coupon', n: '10% off coupon', t: '10% off your next pack at a shop that does not exist. Expired in 1996.' },
  { id: 'winner', n: 'YOU ARE A WINNER card', t: 'You are a winner! Of this card.' },
  { id: 'contest', n: 'Contest entry form', t: 'Draw a dragon and mail it in. Deadline: March 1995.' },
  { id: 'receipt', n: 'Receipt from 1994', t: 'A receipt for one pack and a soda, from a shop called The Dragon\'s Den Games. Somehow inside the pack.' },
  { id: 'gum', n: 'A stick of gum', t: 'A stick of gum. In a Magic pack. Do not chew it.' },
  { id: 'token', n: 'Handwritten token', t: 'A slip of paper that says "1/1 SQUIRREL" in pencil.' },
];
export const INSERT_CHANCE = 1 / 6;

// ---- opening rituals ------------------------------------------------------------------
export const RITUALS = {
  none: { n: 'No ritual', line: '' },
  blow: { n: 'Blow on the pack', line: 'You blew on the pack. For luck. Or dust.' },
  knock: { n: 'Knock three times', line: 'Knock, knock, knock. The pack did not answer.' },
  left: { n: 'Open with your left hand', line: 'Left hand only. It felt wrong in a lucky way.' },
  socks: { n: 'Wear the lucky socks', line: 'Lucky socks on. One of them has a hole. Luckier.' },
  north: { n: 'Face north', line: 'You faced north. Probably. You used the sun.' },
  name: { n: 'Say the card you want out loud', line: 'You said the name out loud. Mox looked at you.' },
  hat: { n: 'Put on the wizard hat', line: 'Wizard hat on. Powers: none. Confidence: high.' },
  upside: { n: 'Open it upside down', line: 'Upside down. The rare is at the front now. Or is it the back.' },
  breath: { n: 'Hold your breath', line: 'You held your breath the whole time. You are a little dizzy.' },
  cat: { n: 'Let the cat pick the pack', line: 'Mox chose this one by sitting on it.' },
};

// ---- pack extras ----------------------------------------------------------------------
export const TEAR = ['Clean tear along the crimp', 'Jagged, but proud', 'Down the middle, on purpose', 'Wrapper fully destroyed', 'Neat little notch, very professional', 'Tore it with your teeth. No judgment.'];
export const WEIGH = ['The kitchen scale says {g} grams. Chat says that means nothing. Chat is right.', '{g} grams on the scale. Heavy? Light? Nobody knows.', 'The scale reads {g} grams. Mox sat on it next. Mox is heavier.'];
export const DOORBELL = [
  'Ding dong. It is Dot with a package. Not for you. For Pat.', 'Pat starts the leaf blower right as you open the pack. You open it anyway.',
  'Rook knocks. You did not order a pizza. Rook leaves anyway, sadly.', 'Your phone buzzes. It is Lyle. It says "ok". Just "ok".',
  'The doorbell rings. Nobody is there. The cat is very interested.', 'Pat waves through the window holding a rake. You wave back with a pack.',
];

// ---- the paper: The Daily Shuffle ----------------------------------------------------
export const PAPER_NAME = 'The Daily Shuffle';
export const HEADLINES = [
  'TOWN DECLARES WRAPPER SMELL "PROBABLY FINE"', 'LOCAL COLLECTOR SLEEVES ENTIRE SOFA', 'MAYOR: "ONE CARD SHOP IS NOT ENOUGH"', 'STORAGE UNIT FULL OF TOPLOADERS SHOCKS AUCTION CROWD',
  'DINER PIE MYSTERY ENTERS THIRD WEEK', 'CARDBOARD CON COSPLAY CONTEST "MOSTLY BOXES"', 'LEAF BLOWER INCIDENT: NEIGHBOURS SPEAK OUT', 'KID TRADER NAMED MOST HONEST PERSON IN TOWN',
  'POST OFFICE GETS NEW SCALE; DOT "THRILLED"', 'LIBRARY FINDS 400 BOOKMARKS, 3 OF THEM CARDS', 'PIZZA NAMED AFTER CARD SELLS OUT', 'LOCAL CAT SITS ON BINDER FOR RECORD NINE HOURS',
];
export const CLASSIFIEDS = [
  'FOR SALE: one binder, slightly haunted. Pages turn by themselves. $20 or best offer.', 'WANTED: anyone who has seen my other sock. It is lucky. Reward: gratitude.',
  'LOST: one toploader, clear, about this big. If found, it is clear. Call Captain Toploader.', 'FOR TRADE: bottle caps for anything. Ask for Kyle.',
  'FREE: forty-one lamps. Pick up at U-Store-It unit 14. Ask Fran.', 'SERVICES: binder organising by colour, by set or by vibe. Very reasonable.',
  'FOR SALE: pack-sniffing kit. One nose not included.', 'WANTED: a booth at the diner that is not Lyle\'s booth. Any booth. Please.',
  'GARAGE SALE Saturday. No cards. Stop asking. (Maybe one box.)', 'MISSED CONNECTION: you, at the card show, holding a Shivan Dragon. Me, crying at the price.',
];
export const COMIC = [
  ['SLEEVE: I got us a new binder!', 'TOPLOADER: Is it bigger?', 'SLEEVE: It is the same size.', 'TOPLOADER: Then why are we celebrating.'],
  ['SLEEVE: Do you think the rare is in this pack?', 'TOPLOADER: There is always a rare in the pack.', 'SLEEVE: Then why do I feel nervous?', 'TOPLOADER: Because it might be a rare you already have.'],
  ['SLEEVE: The cat is on the binder again.', 'TOPLOADER: Move it.', 'SLEEVE: You move it.', 'TOPLOADER: (four hours later) We live here now.'],
  ['SLEEVE: I sniffed the pack.', 'TOPLOADER: And?', 'SLEEVE: It smelled like 1994.', 'TOPLOADER: You were born in 2001.'],
  ['SLEEVE: I got a 10!', 'TOPLOADER: From who?', 'SLEEVE: Very Honest Grading.', 'TOPLOADER: Honestly?', 'SLEEVE: Very.'],
  ['SLEEVE: Lyle wants to trade.', 'TOPLOADER: What does he want?', 'SLEEVE: Everything.', 'TOPLOADER: And what does he offer?', 'SLEEVE: Three commons and a handshake.'],
];
export const HOROSCOPE = [
  ['Sign of the Island', 'A blue card will make you think twice today. Then a third time.'],
  ['Sign of the Mountain', 'Something red is in your future. It might be the pizza.'],
  ['Sign of the Forest', 'Growth is coming. Probably in the size of your bulk pile.'],
  ['Sign of the Swamp', 'A dark choice awaits. Sleeve or no sleeve? Always sleeve.'],
  ['Sign of the Plains', 'Peace and quiet today. Until Pat starts the leaf blower.'],
  ['Sign of the Artifact', 'Avoid colour today. Grey suits you.'],
];
export const LETTERS = [
  'Dear Editor, why does the card shop close at six? Packs do not sleep. Signed, Up Late on Wrapper Row.', 'Dear Editor, I would like to report that my neighbour\'s cat is sitting on my binder. I do not have a cat. Signed, Confused.',
  'Dear Editor, the bench shaped like a binder is very uncomfortable. I love it. Signed, Sitting on Sleeve Street.', 'Dear Editor, please print more comics about the sleeve and the toploader. Signed, Their Biggest Fan (Kyle).',
  'Dear Editor, the diner pie was rhubarb. I am certain. Bev denies it. Signed, A Detective.', 'Dear Editor, who keeps leaving commons in the library books? Thank you. Signed, A Reader.',
];
export const PETS = ['LOST CAT: answers to Lotus. Black, fluffy, unbothered.', 'FOUND CAT: very orange, sitting on a binder outside the card shop. Named it Shivan for now.', 'LOST DOG: named Mox Emerald. Green collar. Likes cheese.', 'LOST PARROT: says "OPEN HOMELANDS". Please return. It is driving us crazy, but we miss it.', 'FOUND HAMSTER: named it Ante. Very fast. Found in a deck box.', 'LOST GOLDFISH: (it is in the tank. We found it. Sorry.)'];
export const BLOTTER = ['10:42 AM. A resident reported a suspicious smell. It was a fresh pack. No action taken.', '2:15 PM. Leaf blower complaint on Crimp Court. Again.', '6:30 PM. A shopper at the card show was found sleeping under a table. They were waiting for prices to drop.', '11:05 PM. Loud cheering reported on Booster Avenue. Someone pulled a rare. Officers congratulated them.', '9:00 AM. A cat was seen entering the card shop. It did not buy anything.', '3:47 PM. Pizza delivery driver reports being asked to hold a slab "just for a photo". No crime. Very sweet.'];
export const COUPONS = [
  { id: 'diner', t: 'Mana Diner: a free coffee with any order.', place: 'diner' }, { id: 'pizza', t: 'Slice of Mana: $2 off a pizza.', place: 'pizza' },
  { id: 'photo', t: 'Photo Booth: one free strip.', place: 'photo' }, { id: 'barber', t: "Mo's: $5 off a haircut.", place: 'barber' },
];
export const RECIPES = [
  ['Pack Day Nachos', 'Chips, cheese, beans and peppers. Eat them in the kitchen, far away from the binder. Wash your hands. Wash them again.'],
  ['Booster Bars', 'Oats, honey and peanut butter, pressed flat and cut into pack-shaped rectangles. Do not wrap them in foil. People will try to open them.'],
  ['Card Show Trail Mix', 'Nuts, raisins and chocolate chips. Takes about one aisle to eat a bag.'],
  ['Bev\'s Mystery Pie', 'Bev will not say. Bev will never say.'],
];
export const WEATHER = {
  winter: [['Snow', 'Snow all day. Good weather for staying in and opening packs.'], ['Bitter cold', 'Cold enough that the wrappers crack. Keep them indoors.'], ['Grey and still', 'Grey sky, no wind. A binder day.'], ['Light flurries', 'A few flakes. Pat is out with a leaf blower anyway.']],
  spring: [['Rain', 'Rain. Keep your cards away from the windows.'], ['Sunny', 'Sunny and mild. The swap meet moves outside.'], ['Windy', 'Windy. Hold onto your penny sleeves.']],
  summer: [['Heat wave', 'Heat wave. The wrappers are sticking together. Keep packs somewhere cool.'], ['Thunderstorm', 'Thunder in the afternoon. The dehumidifier is running.'], ['Perfect', 'Perfect weather. The ice cream truck is out.']],
  fall: [['Crisp', 'Crisp and clear. Leaves everywhere. Pat is very busy.'], ['Drizzle', 'Drizzle. A good day for the library book sale.'], ['Foggy', 'Foggy morning. Mystic Verso says it means something.']],
};
export const season = (t = new Date()) => { const m = t.getMonth(); return m === 11 || m <= 1 ? 'winter' : m <= 4 ? 'spring' : m <= 7 ? 'summer' : 'fall'; };
export const weatherToday = (t = new Date()) => daily('wx', WEATHER[season(t)], dayIndex(t.getTime()));

// ---- the notice board and the calendar ------------------------------------------------
export const NOTICES = [
  'LOST: one wizard hat. Pointy. Call Lyle.', 'BINDER CLUB meets Thursdays at the library. Quiet voices, loud binders.', 'Card show this weekend. Big Dale says the nachos are back.',
  'Piano lessons. Not cards. Sorry. Call Ms. Quire.', 'FREE KITTENS (not really, this is Mox\'s photo, Mox is not free).', 'Swap meet rules: no trades over $50 without a parent present. Signed, Kid Jesse.',
  'KRDB 94.3 is looking for callers. Call in and brag.', 'Cardboard Con needs volunteers. Payment: one lanyard.', 'Has anyone seen a black cat sitting on binders? (It is Mox.)',
  'Lemonade stand opens at ten. Cards, two dollars. Lemonade, fifty cents.', 'The pizza place is naming a pizza after whoever pulls the next Lotus in town.', 'Fran: storage auction Friday. Three units. Bring a flashlight.',
];
export const notices = (wk = weekNumber()) => { const r = seeded(`nb${wk}`); return NOTICES.slice().sort(() => r() - 0.5).slice(0, 4); };
// Recurring days in the town year. m is 0-based.
export const EVENTS = [
  { m: 0, d: 1, n: "New Year's Day", t: 'A free pack on the doorstep, from the town.', id: 'newyear' },
  { m: 1, d: 14, n: "Valentine's Day", t: 'A card from Lyle. A real card. In a sleeve.', id: 'valentine' },
  { m: 2, d: 17, n: "St. Patrick's Day", t: 'A four-leaf clover charm, for luck.', id: 'clover' },
  { m: 3, d: 1, n: "April Fools' Day", t: 'Every pack on the shelf says HOMELANDS. It is a joke. Mostly.', id: 'fools' },
  { m: 3, d: 22, n: 'Spring Cleaning Day', t: 'Binders at the curb all over town.', id: 'spring' },
  { m: 6, d: 15, n: 'Heat Wave Week', t: 'The wrappers stick. The ice cream truck is everywhere.', id: 'heat' },
  { m: 8, d: 2, n: 'Back to School Swap', t: 'The swap meet runs double tables.', id: 'school' },
  { m: 9, d: 31, n: 'Halloween', t: 'Mox wears a costume. Mox does not want to.', id: 'halloween' },
  { m: 10, d: 26, n: 'Thanksgiving week', t: 'Lyle comes over and eats all your snacks.', id: 'thanks' },
  { m: 11, d: 11, n: "Pack Ritual's birthday", t: 'The app turns another year older. Cake in the diner.', id: 'bday' },
  { m: 11, d: 14, n: "Lyle's birthday week", t: 'A terrible party. You are invited.', id: 'lyle' },
  { m: 11, d: 15, n: 'Cardboard Con', t: 'Third week of every month at the convention hall.', id: 'con' },
  { m: 11, d: 31, n: "New Year's Eve", t: 'A countdown pack at midnight.', id: 'nye' },
];
export function upcoming(now = new Date(), n = 5) {
  const y = now.getFullYear();
  const today = new Date(y, now.getMonth(), now.getDate()).getTime();
  const list = EVENTS.map((e) => { let t = new Date(y, e.m, e.d).getTime(); if (t < today) t = new Date(y + 1, e.m, e.d).getTime(); return { ...e, at: t }; });
  // Cardboard Con repeats monthly
  const con = new Date(y, now.getMonth(), 15).getTime();
  const conAt = conOn(now) ? today : con >= today ? con : new Date(y, now.getMonth() + 1, 15).getTime();
  list.find((e) => e.id === 'con').at = conAt;
  return list.sort((a, b) => a.at - b.at).slice(0, n);
}
export const holidayToday = (now = new Date()) => EVENTS.find((e) => e.m === now.getMonth() && e.d === now.getDate() && e.id !== 'con') || null;

// ---- the radio: KRDB 94.3, Cardboard Hour ----------------------------------------------
export const RADIO = {
  station: 'KRDB 94.3', show: 'Cardboard Hour', late: 'Slab Talk After Dark',
  callers: ['Caller from Wrapper Row: "Robin, I sniffed a pack today and I think I could smell the rare."', 'Caller from Sleeve Street: "Long time listener. I just want to say: sleeve your cards."', 'Caller from the diner: "This is Bev. Lyle, your fries are getting cold."', 'Caller from Crimp Court: "Is it a crime to run a leaf blower at 7 AM? Asking for my neighbour. My neighbour is me."', 'Caller from the school: "Hi Robin, it is Kid Jesse. Fair trades only. That is my message."', 'Caller who will not give a name: "I know who the pen pal is." (The line goes dead.)', 'Caller from Booster Avenue: "I opened a pack live on air in my car. It was all commons. I am fine."', 'Caller from the U-Store-It: "Fran here, unit 9 is full of lamps, come get them, please."'],
  ads: ['This hour is brought to you by Second Hand Rose Thrift. We have mugs. So many mugs.', 'Mo\'s Barber Shop. Come for the haircut, stay for the gossip. Mostly the gossip.', 'Slice of Mana Pizza. Try the Counterspell. It cancels your hunger.', 'Copy & Print. Gus the printer misses you.', 'Mystic Verso sees your future. It is on Booster Avenue. Walk-ins welcome.'],
  traffic: ['Traffic: the card show parking lot is full. People are parking on the lawn. The lawn is not happy.', 'Traffic: a slow-moving storage auction crowd on Penny Sleeve Way.', 'Traffic: the ice cream truck has stopped in the middle of Toploader Lane. Everyone is in line.', 'Traffic: a binder fell off a bike on Binder Boulevard. It has been rescued. The cards are fine.'],
  dedications: ['This next one goes out to Mox the cat, from everyone whose binder Mox has sat on.', 'A dedication to Lyle from Bev: "Pay your tab." Here is a song about tabs.', 'For Kid Jesse, the most honest trader in town: a song about handshakes.', 'From Quill Ashby to "everyone with a smaller collection": no song. Just silence.'],
  latenight: ['It is late. The slab talk begins. Tonight\'s question: would you crack a 9 for a chance at a 10?', 'Caller: "I just look at my slabs at night. In the dark. Is that weird?" Robin: "Yes. Keep going."', 'Robin: "Remember, folks: a slab is just a card in a very serious house."', 'Caller: "I dreamt I graded my own cat. 10. Gem mint."'],
  contest: ['Be the tenth caller and win a pack! (You are caller number {n}.)'],
};
export const BRAG_LINES = ['Robin: "Folks, we have a caller with a {card}. On the radio. Wow."', 'Robin: "A {card}! Chat, I mean listeners, are you hearing this?"', 'Robin: "That is a {card}. I am putting it on the town notice board. Not the card. The news."'];

// ---- the phone ------------------------------------------------------------------------
export const TEXTS = {
  pearl: ['Did you get my letter, sweetie? Check the post office!', 'I put a card in with the letter. The person at the shop said it was "a good one". They had a lovely beard.', 'Are you eating? Cards are not food.', 'I saw you on the internet! Or someone like you. Were you on the internet?'],
  lyle: ['ok', 'yo come to the dinr', 'i traded my lunch for a commn', 'did u see my strem', 'happy brithday to ME', 'can i borow the cat', 'whats a toplaoder again', 'BUD i mean FRIEND i mean PAL i pulled a rare', 'dont tell bev'],
  dot: ['Package at the P.O. box. Good packing on this one. Bubble wrap AND a toploader. Proud of whoever sent it.', 'Your box is ready. I weighed it. It weighs about one card.', 'Somebody sent you a letter with a cat stamp. Very nice stamp.'],
  jesse: ['Fair trade at the gym today if you want. My mom says I can trade until five.', 'I have doubles. You have doubles. Let us fix that.'],
  fran: ['UNIT AUCTION TODAY TODAY TODAY come come come', 'Sorry for the caps. Not sorry. AUCTION.'],
  bev: ['Lyle says you are paying his tab. Are you paying his tab?', 'New pie today. No, I will not say what kind.'],
  mayor: ['Reminder: Collector of the Month applications are open at Town Hall.', 'The bench shaped like a binder is installed. You are welcome.'],
  verso: ['I had a vision. You, a pack, a cat. Come see me.', 'The commons are restless. Visit the parlour.'],
  pim: ['Quill wants you to know that Quill has more cards than you. That is the message. Sorry.', 'Quill asked me to text you "lol". So: lol. I do not personally lol.'],
  kyle: ['do u collect bottle caps', 'Lyle says cards are like bottle caps but expensive. Is that true'],
  rook: ['On my way with the pizza you did not order.', 'Is the cat friendly? Asking before I knock.'],
};
export const GROUP_CHAT = { name: 'The Shoebox Crew', who: ['lyle', 'jesse', 'kyle', 'bev'], lines: [
  ['lyle', 'who wants to open packs tonight'], ['bev', 'not in my diner'], ['jesse', 'I will bring my trade binder'], ['kyle', 'can I bring bottle caps'], ['lyle', 'no'],
  ['jesse', 'Kyle can bring bottle caps. Everyone can bring what they love.'], ['bev', 'Lyle you owe me $14'], ['lyle', 'i will pay u in commons'], ['bev', 'No.'],
  ['kyle', 'what is a Mox'], ['jesse', 'A very expensive jewel card. Also the cat.'], ['kyle', 'so the cat is expensive'], ['lyle', 'the cat is priceless'], ['bev', 'the cat sat on my pie'],
] };
export const VOICEMAILS = [
  ['pearl', 'Hello sweetie, it is Grandma. I do not know if this is recording. Hello? Okay. Call me back. Bye. Is it still recording? Bye.'],
  ['fran', 'Fran-here-auction-today-units-three-of-them-bring-cash-bring-friends-bring-a-flashlight-bye!'],
  ['dot', 'Hi, it is Dot from the post office. There is a package. Also I got a new scale. That is all.'],
  ['lyle', '(eleven seconds of chewing) ...oh it is recording. Call me.'],
  ['penpal', '(static) ...check your box... (static)'],
];
export const SPAM = ['We have been trying to reach you about the extended warranty on your toploaders.', 'CONGRATULATIONS! You have won a free penny sleeve. Click nothing to claim.', 'Your binder subscription is about to expire. You do not have a binder subscription.', 'URGENT: your pack has been "pre-searched". Just kidding. This is a scam text. Ignore it.', 'Hi, is this the person with the Lotus? Wrong number? Ok bye.'];
export const REPLIES = ['lol', 'on my way', 'no thank you', 'who is this', '👍', 'tell the cat I said hi'];

// ---- Grandma Pearl's weekly letter -----------------------------------------------------
export const PEARL_LETTERS = [
  'Dear sweetie, the garden is asleep for winter and so is your grandpa. I found this card at the church sale and thought of you. Wear a scarf. Love, Grandma Pearl.',
  'Dear sweetie, I joined a book club. We have not read a book yet. We mostly eat. Here is a card a nice young person at the shop picked out. Love, Grandma.',
  'Dear sweetie, I went to the card show with Fern. Fern knows everybody. I bought you this one because the picture had a pretty bird. Love, Grandma Pearl.',
  'Dear sweetie, I learned what a "slab" is. It sounds like something you put on a sandwich. Here is a card for your binder. Love, Grandma.',
  'Dear sweetie, the mail carrier, Dot, says hello. Dot is very proud of the new scale. Enclosed is a card and five dollars (play money, your cousin explained it). Love, Grandma Pearl.',
  'Dear sweetie, I saw a cat that looked just like your Mox. It was sitting on someone\'s newspaper. Cats are all the same. Here is a card. Love, Grandma.',
];

// ---- the mysterious pen pal ------------------------------------------------------------
export const PENPAL = ['The rare is always at the back. Or the front. Watch the middle.', 'I was at the card show. You did not see me. I saw you.', 'Check under the napkin at the ice cream truck.', 'The fortune teller is not always wrong.', 'Fran has a unit with something special in it. Not this week.', 'The cat knows.', 'I also like the wrapper smell.'];

// ---- Hearsay posts from town -----------------------------------------------------------
export const TOWN_POSTS = {
  pearl: ['Hello is this the internet. I am looking for my grandchild.', 'I posted a photo of my garden but it came out as a photo of my thumb.', 'Does anybody know how to make the letters bigger.'],
  dot: ['Delivery update: 14 bubble mailers today. 13 well packed. 1 was a card taped to a postcard. Please. Please.', 'The new scale is in. It is accurate to one tenth of a gram. I weighed a penny sleeve. It weighs almost nothing. Beautiful.', 'Reminder: toploader inside the mailer, not outside. Outside is just a toploader going on a trip alone.'],
  mayor: ['Proud to announce the binder-shaped bench on Sleeve Street. Sit responsibly.', 'Cardboard Con returns this month. The town will be closed for fun.', 'We are looking into the leaf blower situation. Pat, we see you.'],
  robin: ['Tonight on Cardboard Hour: is it okay to open a pack in the car? Lines are open.', 'Slab Talk After Dark starts at nine. Bring your slabs. Do not bring them to the station.'],
  rook: ['Delivered six pizzas to six people opening packs. Each one had cards on the table. Napkins, people. Napkins.', 'The Counterspell is back on the menu.'],
  pim: ['Quill has asked me to post that Quill is "unbothered". Quill has asked me to post this four times.', 'Today I alphabetised Quill\'s sleeves. Not the cards. The empty sleeves.'],
  verso: ['The commons are clear today: someone in town will pull a red card. Probably several someones.', 'Readings at the parlour until midnight. The crystal ball has been dusted.'],
  bev: ['The pie is not rhubarb. Stop asking.', 'No cards on the counter. I say it with love.'],
  jesse: ['Fair trade tip: if you would not want the trade, do not offer it. That is the whole tip.', 'Organised my binder by how happy each card makes me. Page one is all dragons.'],
  fran: ['UNITS. THREE OF THEM. FRIDAY. FLASHLIGHTS.', 'Sold a unit with forty-one lamps today. The buyer said "finally". I did not ask.'],
};
export const TOWN_TRENDS = ['#BinderBench', '#TheShoeboxCrew', '#CardboardHour', '#WhatPieIsIt', '#LeafBlowerGate', '#FairTradeJesse', '#StorageUnitFinds', '#PolaroidWithMyPull', '#PenPalMystery', '#OpeningRituals'];
export const POLLS = [
  ['Sleeve or no sleeve?', ['Sleeve', 'Double sleeve', 'Triple sleeve', 'Raw, I live dangerously']],
  ['Best pizza at Slice of Mana?', ['Counterspell', 'Lightning Bolt', 'Giant Growth', 'Island (just cheese)']],
  ['What is the diner pie?', ['Rhubarb', 'Apple', 'Mystery', 'Bev will never tell']],
  ['Best opening ritual?', ['Blow on it', 'Knock three times', 'Lucky socks', 'Let the cat pick']],
];
export const HOT_TAKES = ['Hot take: the commons are the real treasure. Lukewarm take: the rares are also good.', 'Hot take: you should open your packs at the kitchen table, not on a couch. Couches eat cards.', 'Hot take: binders should be organised by art, not by number.', 'Hot take: the wrapper is part of the collection. Keep your wrappers.', 'Hot take: Homelands is fine. (This post has been reported 400 times.)'];
export const RUMOURS = ['Rumour: someone found a rare in a library book. (True. It was you, maybe.)', 'Rumour: Fran has a unit with a sealed box in it.', 'Rumour: the pen pal is Bev.', 'Rumour: Quill Ashby has never opened a pack in their life.', 'Rumour: Mystic Verso was right about something once.'];

// ---- chat: town talk in streamer mode -------------------------------------------------
export const CHAT_TOWN = [
  'did you go to the laundromat today', 'check the jeans basket', 'the pizza place has a pizza called Counterspell lmao', 'is grandma pearl watching', 'hi grandma pearl', 'tell Bev I said hi',
  'Fran talks so fast', 'what is in the storage unit', 'go to the swap meet, Jesse is the best', 'Kid Jesse for mayor', 'Mayor Huxley for mayor again', 'the binder bench is real??',
  'what ritual did you do', 'knock three times, it works', 'lucky socks ritual or nothing', 'let Mox pick the pack', 'blow on it for luck', 'i always hold my breath when i open',
  'did you get an insert card', 'the blank card is the rarest thing in the game', 'i got the gum stick one time', 'collect them all insert lol', 'show the polaroid', 'frame that card',
  'Pat is running the leaf blower again', 'Pat and that leaf blower lol', 'leaf blower gate', 'what did the fortune teller say', 'Mystic Verso was right last time', 'Verso is never wrong (Verso is often wrong)',
  'did Dot bring the mail yet', 'check the PO box', 'pen pal mystery when', 'who is the pen pal', 'i think the pen pal is Lyle', 'the pen pal is the cat',
  'KRDB is playing in my kitchen rn', 'call in to cardboard hour', 'caller number 10 wins a pack', 'slab talk after dark is my favourite show', 'Robin has the best radio voice', 'the comic in the paper today was so good',
  'sleeve and toploader comic best comic', 'what is your horoscope', 'sign of the Island here', 'sign of the Swamp gang', 'the classifieds are unhinged today', 'someone is selling a haunted binder',
  'ice cream truck in december??', 'hot cocoa from the ice cream truck hits', 'bake sale binder lets go', 'grandma pearl made the pie', 'antique mall packs are so overpriced lol', 'flood sale cards are wavy but cheap',
  'go to the recycling depot', 'people throw away binders?!', 'library bookmark rare is real', 'the dentist magazine card lmao', 'moving van free box!!', 'lemonade stand card for $2 is the best deal in town',
  'cardboard con this week!!', 'enter the cosplay contest', 'dress up as a booster pack', 'pin blind bags are so addictive', 'got the cat pin', 'need the Homelands pin',
  'what playmat do you have', 'the night sky playmat is so nice', 'show the deck box collection', 'the sparkly deck box is a crime', 'how many pins do you have', 'mug collection when',
  'tell Rook i said hi', 'Rook delivers to my house too', 'the island pizza is just cheese and that is fine', 'Mo the barber knows everything', 'got my haircut at Mo\'s, the toploader cut', 'the crimp haircut is wild',
  'Sal took the loans off the sign lol', 'pawn shop has a trophy in the case', 'thrift store mugs are elite', 'the WORLDS OKAYEST COLLECTOR mug', 'how is the town map so cute', 'it is snowing in town',
  'check your phone', 'Lyle texted you didnt he', 'lyle cant spell', 'the shoebox crew group chat is chaos', 'bev said no', 'kyle and the bottle caps lmao',
  'the spam text about toploader warranty lmao', 'grandma left a voicemail', 'did you reply to grandma', 'reply to grandma!!', 'grandma letter of the week', 'grandma pearl is the best character',
];
export const CHAT_INSERT = ['AN INSERT CARD', 'what insert is it', 'show the insert', 'insert cards are the real pulls', 'i have that insert lol', 'frame the insert'];
export const CHAT_RITUAL = ['the ritual worked', 'the ritual did NOT work', 'try a different ritual', 'ritual stocks rising', 'the ritual is everything', 'i told you to knock three times'];

// ---- collection fun -------------------------------------------------------------------
export const COMPARISONS = [
  { n: 'pizzas from Slice of Mana', usd: 14 }, { n: 'cups of diner coffee', usd: 2 }, { n: 'haircuts at Mo\'s', usd: 15 }, { n: 'lemonades from the stand', usd: 0.5 },
  { n: 'photo booth strips', usd: 5 }, { n: 'small storage units', usd: 150 }, { n: 'pin blind bags', usd: 8 }, { n: 'thrift store mugs', usd: 3 },
];
export const WILL = ['To Mox the cat, I leave the binder Mox has been sitting on. It is Mox\'s anyway.', 'To Lyle, I leave my commons, on the condition that he stops asking.', 'To Kid Jesse, I leave my trade binder, because Jesse trades fair.', 'To Grandma Pearl, I leave a framed card with a pretty bird on it.', 'To Quill Ashby, I leave nothing. Quill has enough.', 'To Bev, I leave the money for Lyle\'s tab.'];
export const AUDIT = ['Mox inspected the binders. Mox sat on one. Audit passed.', 'Mox sniffed the slabs. Mox sneezed. Audit passed with notes.', 'Mox knocked the bulk pile over. The audit is now a reorganisation.', 'Mox walked across the keyboard and approved the collection.'];
export const MUSEUM_LABEL = (c, setName, year) => `${c.n}\n${setName}, ${year}\nCardboard and ink, about 6.3 by 8.8 cm\nOn loan from a private collection (yours).\n${c.a ? `Art by ${c.a}.` : ''}`;
// New furniture and room themes, added to the Room's decor shop.
export const FURNITURE_20 = [
  { id: 'window', name: 'Window with a view', kind: 'poster', usd: 300, g: '🪟', note: 'The view changes with the seasons. Right now: snow.' },
  { id: 'clock', name: 'Wall clock', kind: 'poster', usd: 45, g: '🕰', note: 'Ticks. Loudly. Right when you open a pack.' },
  { id: 'record', name: 'Record player', kind: 'misc', usd: 220, g: '📀', note: 'Plays nothing. It is for looking at.' },
  { id: 'globe', name: 'Desk globe', kind: 'misc', usd: 90, g: '🌍', note: 'Spin it to choose which set to open. Or do not.' },
  { id: 'loupe', name: 'Desk with a magnifying loupe', kind: 'misc', usd: 260, g: '🔍', note: 'For checking corners. And looking smart.' },
  { id: 'calendar', name: 'Wall calendar', kind: 'poster', usd: 12, g: '📅', note: 'Every day says PACK DAY.' },
  { id: 'trophyshelf', name: 'Trophy shelf', kind: 'shelf', usd: 400, g: '🏆', note: 'For the cosplay trophies. And the plaques.' },
  { id: 'pinboard', name: 'Pin board', kind: 'poster', usd: 35, g: '📌', note: 'For enamel pins. Your pins go here.' },
  { id: 'polaroids', name: 'Polaroid wall', kind: 'poster', usd: 20, g: '📸', note: 'Tape your photo booth strips here.' },
  { id: 'framewall', name: 'Framed card wall', kind: 'poster', usd: 150, g: '🖼', note: 'Holds the cards you have framed at Frame It Right.' },
  { id: 'parrot', name: 'A parrot', kind: 'misc', usd: 650, g: '🦜', note: 'Says "OPEN HOMELANDS" every eleven minutes.' },
  { id: 'hamster', name: 'A hamster named Ante', kind: 'misc', usd: 30, g: '🐹', note: 'Lives in a deck box. Happily.' },
  { id: 'cooler', name: 'Snack cooler', kind: 'misc', usd: 70, g: '🧊', note: 'Lyle will find it. Lyle always finds it.' },
  { id: 'radio', name: 'Kitchen radio on KRDB', kind: 'misc', usd: 40, g: '📻', note: 'Always tuned to Cardboard Hour.' },
];
export const THEMES_20 = {
  garage: { name: 'Garage workshop', usd: 1500, note: 'Pegboard walls, a workbench and a car you have to squeeze past.' },
  treehouse: { name: 'Treehouse', usd: 4000, note: 'A rope ladder, a sign that says NO GROWN-UPS and a lot of binders.' },
  library: { name: 'Reading room', usd: 30000, note: 'Wooden shelves to the ceiling and a rolling ladder.' },
};
export const PARROT = ['OPEN HOMELANDS', 'SLEEVE IT', 'IS IT A RARE', 'LYLE LYLE LYLE', 'GOOD BIRD GOOD BIRD', 'NOT THE BINDER'];
