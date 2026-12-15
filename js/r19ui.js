// Round 19: the screens for the card show, garage and estate sales, the bulk bin, FleaBay,
// the auction house, foreign packs, the Collector's Edition box, the advent calendar, the
// stocking, the binder extras, the new Room tabs, the press, the rival and the rest.
// Everything is play money and made up for fun.

import {
  SETS, PACK_SETS, setByCode, imageUrl, isBasicLand, buildPack, addBoxPack, openBox, markFirst, makeRng,
  bankBalance, spendOther, earnOther, slabValue, money, FBB_LANGS, vaultValue,
} from './core.js?v=69';
import {
  weekNumber, dayIndex, CONDITIONS, condition, offCenter, showTables, haggle, GARAGE, shoebox, ESTATE, estateBinders, estateContents,
  BULK, bulkDig, FLEA, fleaListings, AUCTION, BIDDERS, auctionBids, auctionLots, FBB, fbbValue, addFbb, fbbCount,
  adventDoors, isDecember, STOCKING, BULK_BUYER, GRAIL_MAX, popReport, higherThan, recordWorth,
  FURNITURE, THEMES, CAT, HOLIDAY, GUESTS, GUEST_LINES, RIVAL, rivalShelf, rivalBrag, MOM, PARTY, isLyleBirthday,
  APPRAISER, NEVER, PAPER, NEWS_TV, MAGAZINE, WHALES, trending, STATEMENT, TAX, AWARDS, clipTitle, addClip, addPress, fillName, h32, pickR,
} from './r19.js?v=69';

export function installR19(ctx) {
  const { $, $$, esc, toast, askConfirm } = ctx;
  const C = () => ctx.getCol();
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const wait = (ms) => new Promise((res) => setTimeout(res, ctx.fast() ? 0 : ms));
  const bump = (k, n = 1) => { const b = C().bought; b[k] = (b[k] || 0) + n; };
  const thumb = (c, extra = '') => `<span class="n19-th${c.r ? ` r-${c.r}` : ''}${extra}"><img src="${esc(imageUrl(c, 'small'))}" alt="${esc(c.n)}" loading="lazy" decoding="async"></span>`;
  const priceOf = (c) => (typeof c.p === 'number' ? c.p : 0);
  const year = () => new Date().getFullYear();
  const you = () => ({ n: C().title || 'You', h: 'you', c: '#3c7a5a' });

  // ---------- the modal ----------
  const box = document.createElement('div');
  box.className = 'n19-modal';
  box.hidden = true;
  box.innerHTML = '<div class="n19-panel" role="dialog" aria-modal="true" aria-label="Pack Ritual"></div>';
  document.body.appendChild(box);
  const panel = box.firstElementChild;
  let token = 0;
  let onShut = null;
  function modal(html, cls = '') {
    token++;
    panel.className = `n19-panel${cls ? ` ${cls}` : ''}`;
    panel.innerHTML = `${html}<button type="button" class="n19-x" data-n19="close" aria-label="Close">×</button>`;
    box.hidden = false;
    document.body.classList.add('n19-open');
    panel.scrollTop = 0;
    const f = panel.querySelector('[data-n19]:not(.n19-x)') || panel.querySelector('.n19-x');
    if (f) f.focus({ preventScroll: true });
    return token;
  }
  function shut() {
    token++;
    box.hidden = true;
    panel.innerHTML = '';
    document.body.classList.remove('n19-open');
    const fn = onShut; onShut = null;
    if (fn) fn();
  }
  box.addEventListener('click', (e) => { if (e.target === box) shut(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !box.hidden) shut(); });

  // ---------- money ----------
  // Pays play money for something off the pack shelf. When the bank can't cover it the
  // money store opens first.
  function pay(usd, then) {
    if (bankBalance(C()) < usd) { ctx.showMoneyStore(usd, then); return false; }
    spendOther(C(), usd);
    return true;
  }
  function saved() { ctx.save(); recordWorth(C(), worthNow()); }

  // ---------- the pool of cards to sell ----------
  const POOL_SETS = ['lea', 'leb', '2ed', '3ed', 'arn', 'atq', 'leg', 'drk', 'fem', 'hml'];
  let poolCache = null, poolKey = '';
  function pool() {
    const key = PACK_SETS.map((s) => (ctx.setCache.has(s.code) ? s.code : '')).join(',');
    if (poolCache && key === poolKey) return poolCache;
    const out = [];
    for (const s of PACK_SETS) {
      const cards = ctx.setCache.get(s.code);
      if (cards) for (const c of cards) out.push([c, s.code, s.short]);
    }
    poolCache = out; poolKey = key;
    return out;
  }
  function needSets(codes, then) {
    let waiting = 0;
    for (const code of codes) {
      if (ctx.setCache.has(code)) continue;
      waiting++;
      ctx.loadSet(code).then(() => then(), () => {});
    }
    return waiting;
  }
  function addOwned(c, code, n, src) {
    const col = C();
    col.cards[c.id] = (col.cards[c.id] || 0) + n;
    markFirst(col, [c.id]);
    bump(src);
    bump(`set${code}`);
  }
  function addMany(list, src) {
    for (const [c, code] of list) addOwned(c, code, 1, src);
    C().bought[src] -= list.length - 1;
  }
  const loadingHTML = (what) => `<div class="empty"><svg class="spinner" viewBox="0 0 40 40" aria-hidden="true"><use href="#sigil"/></svg><p>Setting up ${esc(what)}…</p></div>`;

  // ---------- what everything is worth ----------
  function worthNow() {
    const col = C();
    let v = bankBalance(col) + vaultValue(col);
    for (const [id, n] of Object.entries(col.cards)) { const c = ctx.cardIndex.get(id); if (c) v += priceOf(c) * n; }
    for (const sl of col.slabs) { const c = ctx.cardIndex.get(sl.c); if (c) v += slabValue(c, sl.g); }
    for (const [id, o] of Object.entries(col.fbb || {})) { const c = ctx.cardIndex.get(id); if (c) v += fbbValue(c) * Object.values(o).reduce((a, b) => a + b, 0); }
    return Math.round(v);
  }
  function cardsWorth() {
    const col = C();
    let v = 0;
    for (const [id, n] of Object.entries(col.cards)) { const c = ctx.cardIndex.get(id); if (c) v += priceOf(c) * n; }
    return v;
  }

  // =====================================================================================
  // THE SHOP: places to buy
  // =====================================================================================
  const SHOP_TABS = [['counter', 'Counter'], ['show', 'Card show'], ['garage', 'Garage sale'], ['estate', 'Estate sale'], ['bulk', 'Bulk bin'], ['flea', 'FleaBay'], ['auction', 'Auction house']];
  let shopTab = 'counter';
  const shopTabsHTML = () => `<div class="seg n19-tabs" role="tablist" aria-label="Places to buy">${SHOP_TABS.map(([k, l]) =>
    `<button type="button" role="tab" data-n19="shoptab" data-k="${k}" aria-selected="${k === shopTab}">${l}</button>`).join('')}</div>`;
  const bankLine = () => { const b = bankBalance(C()); return `<p class="n19-bank">Bank <b class="${b < 0 ? 'neg' : 'pos'}">${b < 0 ? '−' : ''}${money(Math.abs(b), false)}</b> · play money only</p>`; };

  function shopPane() {
    if (needSets(POOL_SETS.slice(0, 7), () => { if (ctx.view() === 'shop') ctx.renderShop(); }) && pool().length < 200) return loadingHTML('the tables');
    const f = { show: showHTML, garage: garageHTML, estate: estateHTML, bulk: bulkHTML, flea: fleaHTML, auction: auctionHTML }[shopTab];
    return f ? `${bankLine()}${f()}` : '';
  }

  // ---- the card show, haggling, the artist's table ----
  let show = null;
  const haggles = new Map();
  function showState() {
    const w = weekNumber();
    if (!show || show.w !== w || show.n !== pool().length) show = { w, n: pool().length, tables: showTables(pool(), w), sold: show && show.w === w ? show.sold : new Set() };
    return show;
  }
  function artistOfWeek() {
    const col = C();
    const counts = new Map();
    for (const id of Object.keys(col.cards)) { const c = ctx.cardIndex.get(id); if (c && c.a && !isBasicLand(c)) counts.set(c.a, (counts.get(c.a) || 0) + 1); }
    const names = [...counts.keys()].sort();
    if (!names.length) return null;
    return names[h32(`artist${weekNumber()}`) % names.length];
  }
  const SIGN_FEE = 25;
  function showHTML() {
    const st = showState();
    const artist = artistOfWeek();
    const col = C();
    const mine = artist ? Object.keys(col.cards).map((id) => ctx.cardIndex.get(id)).filter((c) => c && c.a === artist && !isBasicLand(c)).sort((a, b) => priceOf(b) - priceOf(a)).slice(0, 8) : [];
    return `<div class="n19-sign show"><b>CARD SHOW THIS WEEKEND</b><span>Hall B, the Pretend Convention Centre · free parking · nachos</span></div>
      <p class="src">Eight dealers, a few singles each. Show prices sit a bit above market. You can pay the sticker or haggle: offer less and see what they say. Three offers a card.</p>
      <div class="n19-tables">${st.tables.map((t) => `<section class="n19-table"><h3>${esc(t.d.n)}</h3><p class="n19-say">“${esc(t.hello)}”</p>
        <ul>${t.cards.map((x) => showCardHTML(t, x, st)).join('')}</ul></section>`).join('')}</div>
      ${artist ? `<section class="n19-artist"><h3>Artist's table: ${esc(artist)}</h3>
        <p>${esc(artist)} is signing cards at the show. Bring one of their cards from your binder. ${money(SIGN_FEE)} a signature.</p>
        ${mine.length ? `<ul class="n19-signlist">${mine.map((c) => { const n = col.cards[c.id] || 0, s = (col.signed || {})[c.id] || 0;
          return `<li>${thumb(c)}<span><b>${esc(c.n)}</b><small>${esc((setByCode(ctx.cardSetOf.get(c.id)) || {}).short || '')} · ${s ? `${s} of ${n} signed` : `${n} unsigned`}</small></span>${s < n ? `<button type="button" class="ghost" data-n19="sign" data-id="${esc(c.id)}">Get it signed</button>` : '<span class="n19-chip">All signed</span>'}</li>`; }).join('')}</ul>`
        : '<p class="src">You have none of their cards yet.</p>'}</section>` : ''}`;
  }
  function showCardHTML(t, x, st) {
    const key = `${t.d.id}:${x.c.id}`;
    const hg = haggles.get(key) || { tries: 0 };
    const sold = st.sold.has(key);
    const cond = CONDITIONS[x.cond];
    const offers = [0.7, 0.85, 0.93].map((f) => Math.round(x.ask * f * 100) / 100);
    return `<li class="n19-item${sold ? ' sold' : ''}">${thumb(x.c)}
      <div class="n19-info"><b>${esc(x.c.n)}</b><span>${esc(setByCode(x.code).short)} · <abbr title="${esc(cond.name)}">${x.cond}</abbr>${x.signed ? ' · <span class="n19-chip sig">Signed by the artist</span>' : ''}</span>
        <span>Sticker <b>${money(x.ask)}</b> · market ${priceOf(x.c) ? money(priceOf(x.c)) : 'no price'}</span>
        ${hg.line ? `<span class="n19-say">${esc(t.d.n)}: “${esc(hg.line)}”</span>` : ''}</div>
      <div class="n19-btns">${sold ? '<span class="n19-chip">Sold to you</span>' : `<button type="button" class="ghost" data-n19="showbuy" data-k="${esc(key)}" data-p="${hg.counter || x.ask}">${hg.counter ? `Take it for ${money(hg.counter)}` : `Buy for ${money(x.ask)}`}</button>
        ${hg.walk ? '' : `<span class="n19-offers">${offers.map((o) => `<button type="button" class="link-btn" data-n19="haggle" data-k="${esc(key)}" data-p="${o}">Offer ${money(o)}</button>`).join('')}</span>`}`}</div></li>`;
  }
  function findShow(key) {
    const st = showState();
    for (const t of st.tables) for (const x of t.cards) if (`${t.d.id}:${x.c.id}` === key) return { t, x, st };
    return null;
  }
  function doHaggle(key, offer) {
    const f = findShow(key);
    if (!f) return;
    const hg = haggles.get(key) || { tries: 0 };
    const res = haggle(f.t.d, f.x.ask, offer, hg.tries);
    hg.tries++;
    C().haggles = (C().haggles || 0) + 1;
    if (res.kind === 'yes') { hg.line = res.line; haggles.set(key, hg); buyShow(key, res.price, true); return; }
    if (res.kind === 'counter') { hg.counter = res.price; hg.line = res.line(money); }
    else if (res.kind === 'walk') { hg.walk = true; hg.line = res.line; }
    else hg.line = res.line;
    haggles.set(key, hg);
    saved();
    ctx.renderShop();
  }
  function buyShow(key, price, haggled = false) {
    const f = findShow(key);
    if (!f || f.st.sold.has(key)) return;
    const go = () => {
      if (!pay(price, go)) return;
      f.st.sold.add(key);
      addOwned(f.x.c, f.x.code, 1, 'show');
      if (f.x.signed) C().signed[f.x.c.id] = (C().signed[f.x.c.id] || 0) + 1;
      saved();
      toast(`${f.x.c.n} is in your binder${haggled && price < f.x.ask ? `. You saved ${money(f.x.ask - price)}` : ''}.`);
      ctx.checkBadges(priceOf(f.x.c), true);
      ctx.renderShop();
    };
    go();
  }

  // ---- the garage sale ----
  let garageLast = null;
  function garageHTML() {
    const col = C();
    const day = dayIndex();
    const r = makeRng(day * 13 + 5);
    const sign = pickR(GARAGE.signs, r);
    const deal = shoebox(pool(), makeRng(day * 29 + 3));
    if (col.garage === day) return `<div class="n19-sign garage"><b>${esc(sign)}</b></div><p>You bought today's shoebox. Somebody else is holding a lamp up to the light now. A new sale opens tomorrow.</p>
      ${garageLast ? `<button type="button" class="ghost" data-n19="garageagain">Look through your shoebox again</button>` : ''}`;
    return `<div class="n19-sign garage"><b>${esc(sign)}</b></div>
      <div class="n19-deal"><span class="n19-big" aria-hidden="true">📦</span><div><p><b>${esc(deal.seller)}</b> has a ${esc(deal.box.toLowerCase())} on the card table, between a waffle iron and a box of VHS tapes.</p>
      <p>About ${deal.cards.length} cards. The sticker says <b>${money(deal.price)}</b> for the lot. You can't look inside first. That is the rule of garage sales.</p>
      <button type="button" class="primary" data-n19="garagebuy">Buy the shoebox for ${money(deal.price)}</button></div></div>`;
  }
  function buyGarage() {
    const day = dayIndex();
    if (C().garage === day) return;
    const deal = shoebox(pool(), makeRng(day * 29 + 3));
    const go = () => {
      if (!pay(deal.price, go)) return;
      C().garage = day;
      addMany(deal.cards, 'garage');
      garageLast = deal;
      saved();
      showHaul('The shoebox', `${deal.box}. ${deal.cards.length} cards.`, deal.cards, deal.gem ? `${pickR(GARAGE.gem, Math.random)} A ${deal.gem[0].n} was in there.` : 'Mostly commons. The smell is free.', deal.price);
      ctx.checkBadges(deal.gem ? priceOf(deal.gem[0]) : 0, true);
      ctx.renderShop();
    };
    go();
  }
  // A grid of what came out of a box or binder, dearest first.
  function showHaul(title, sub, list, note, paid) {
    const byId = new Map();
    for (const [c, code] of list) { const o = byId.get(c.id) || { c, code, n: 0 }; o.n++; byId.set(c.id, o); }
    const rows = [...byId.values()].sort((a, b) => priceOf(b.c) - priceOf(a.c));
    const total = list.reduce((a, [c]) => a + priceOf(c), 0);
    modal(`<h2>${esc(title)}</h2><p class="n19-sub">${esc(sub)}</p>${note ? `<p class="n19-note">${esc(note)}</p>` : ''}
      <p class="n19-total">Worth <b>${money(total)}</b> at market${paid != null ? `, for ${money(paid)}` : ''}.</p>
      <div class="n19-grid">${rows.slice(0, 24).map((o) => `<figure>${thumb(o.c, o.c.r === 'rare' ? ' hi' : '')}<figcaption>${esc(o.c.n)}${o.n > 1 ? ` ×${o.n}` : ''}<small>${priceOf(o.c) ? money(priceOf(o.c)) : ''}</small></figcaption></figure>`).join('')}</div>
      ${rows.length > 24 ? `<p class="src">And ${rows.length - 24} more different cards, all in your binder now.</p>` : '<p class="src">All of it is in your binder now.</p>'}
      <div class="row"><button type="button" class="primary" data-n19="close">Done</button></div>`, 'wide');
  }

  // ---- the estate sale ----
  function estateHTML() {
    const col = C();
    const w = weekNumber();
    const list = estateBinders(pool(), w);
    const intro = ESTATE.intro[w % ESTATE.intro.length];
    return `<div class="n19-sign estate"><b>ESTATE SALE · EVERYTHING MUST GO</b><span>This week only</span></div><p>${esc(intro)}</p>
      <div class="n19-binders">${list.map((b) => { const got = col.estate.includes(b.id);
        return `<section class="n19-binder t${b.tier}"><span class="n19-big" aria-hidden="true">📒</span><h3>${esc(b.name)}</h3><p>${esc(b.note)}</p><p class="src">About ${b.size} cards · ${ESTATE.tags[b.tier]}</p>
        ${got ? '<span class="n19-chip">Bought</span>' : `<button type="button" class="primary" data-n19="estatebuy" data-id="${esc(b.id)}">Buy it for ${money(b.price, false)}</button>`}</section>`; }).join('')}</div>
      <p class="src">New binders every week. Nobody knows what is inside, including the family.</p>`;
  }
  function buyEstate(id) {
    const b = estateBinders(pool(), weekNumber()).find((x) => x.id === id);
    if (!b || C().estate.includes(id)) return;
    const go = () => {
      if (!pay(b.price, go)) return;
      const list = estateContents(pool(), b);
      C().estate.push(id);
      addMany(list, 'estate');
      saved();
      const best = list.slice().sort((a, c) => priceOf(c[0]) - priceOf(a[0]))[0];
      showHaul(b.name, b.note, list, best && priceOf(best[0]) > b.price ? `It paid for itself. The ${best[0].n} alone covers it.` : 'Not every binder is a treasure. This one has a lot of Islands.', b.price);
      ctx.checkBadges(best ? priceOf(best[0]) : 0, true);
      ctx.renderShop();
    };
    go();
  }

  // ---- the bulk bin ----
  function bulkHTML() {
    const cost = BULK.each * BULK.dig;
    return `<div class="n19-sign bulk"><b>BULK BIN · ${money(BULK.each)} EACH</b><span>No sorting. No complaining. No sneezing.</span></div>
      <div class="n19-deal"><span class="n19-big" aria-hidden="true">🗑</span><div><p>A long cardboard box of loose cards sits under the counter. Somebody might have tossed a rare in by mistake. It happens about once in four digs.</p>
      <button type="button" class="primary" data-n19="bulkdig">Dig out ${BULK.dig} cards for ${money(cost)}</button></div></div>`;
  }
  function digBulk() {
    const cost = BULK.each * BULK.dig;
    const go = () => {
      if (!pay(cost, go)) return;
      const list = bulkDig(pool());
      addMany(list, 'bulk');
      saved();
      const rare = list.find(([c]) => c.r === 'rare');
      showHaul('From the bulk bin', pick(BULK.lines), list, rare ? `A rare got in there: ${rare[0].n}.` : '', cost);
      ctx.renderShop();
    };
    go();
  }

  // ---- FleaBay ----
  const fleaSold = new Map();
  function fleaHTML() {
    const list = fleaListings(pool());
    return `<div class="n19-flea-head"><b>FleaBay</b><span>Buy it now. Regret it later.</span></div>
      <p class="src">Made-up listings that change every few hours. Some sellers are honest and some are not. Read the small print.</p>
      <ul class="n19-flea">${list.map((l) => { const done = fleaSold.get(l.id);
        return `<li>${thumb(l.c)}<div class="n19-info"><b>${esc(l.title)}</b><span>${esc(l.seller)} (${l.fb}) · ends in ${l.ends}h</span>
          ${l.tell ? `<span class="n19-tell">${esc(l.tell)}</span>` : ''}${done ? `<span class="n19-say">${esc(done)}</span>` : ''}</div>
          <div class="n19-btns"><b>${money(l.price)}</b>${done ? '<span class="n19-chip">Bought</span>' : `<button type="button" class="ghost" data-n19="fleabuy" data-id="${esc(l.id)}">Buy it now</button>`}</div></li>`; }).join('')}</ul>`;
  }
  function buyFlea(id) {
    const l = fleaListings(pool()).find((x) => x.id === id);
    if (!l || fleaSold.has(id)) return;
    const go = () => {
      if (!pay(l.price, go)) return;
      let line;
      if (l.scam) {
        const kind = Math.random() < 0.5 ? 'fake' : 'proxy';
        line = pick(FLEA.arrived[kind]);
        bump('fleascam');
      } else {
        addOwned(l.c, l.code, 1, 'flea');
        line = pick(FLEA.arrived.real);
      }
      fleaSold.set(id, line);
      saved();
      modal(`<h2>${l.scam ? 'The package came.' : 'Your package came!'}</h2><div class="n19-mail">${thumb(l.c, l.scam ? ' fake' : '')}<p>${esc(line)}</p></div>
        <p class="src">${l.scam ? `You paid ${money(l.price)} for this. The seller has stopped answering. The listing said "${esc(l.tell || 'no returns')}".` : `${esc(l.c.n)} is in your binder.`}</p>
        <div class="row"><button type="button" class="primary" data-n19="close">${l.scam ? 'Lesson learned' : 'Nice'}</button></div>`);
      ctx.renderShop();
    };
    go();
  }

  // ---- the auction house ----
  const lotDone = new Map();
  function auctionHTML() {
    const col = C();
    const slabs = col.slabs.map((sl) => ({ sl, c: ctx.cardIndex.get(sl.c) })).filter((x) => x.c).sort((a, b) => slabValue(b.c, b.sl.g) - slabValue(a.c, a.sl.g)).slice(0, 8);
    const lots = auctionLots(pool());
    return `<div class="n19-sign auction"><b>THE PRETEND AUCTION HOUSE</b><span>Paddles up. ${Math.round(AUCTION.fee * 100)}% house fee on every sale.</span></div>
      <h3 class="n19-h">Bid on today's lots</h3>
      <ul class="n19-flea">${lots.map((l) => { const d = lotDone.get(l.id);
        return `<li>${thumb(l.c)}<div class="n19-info"><b>${esc(l.c.n)}</b><span>${esc(setByCode(l.code).short)} · opening bid ${money(l.start)} · market ${money(priceOf(l.c))}</span>${d ? `<span class="n19-say">${esc(d)}</span>` : ''}</div>
          <div class="n19-btns">${d ? '<span class="n19-chip">Closed</span>' : `<button type="button" class="ghost" data-n19="lotbid" data-id="${esc(l.id)}">Join the bidding</button>`}</div></li>`; }).join('') || '<li>No lots today.</li>'}</ul>
      <h3 class="n19-h">Sell a slab</h3>
      ${slabs.length ? `<ul class="n19-flea">${slabs.map(({ sl, c }) => `<li>${thumb(c)}<div class="n19-info"><b>${esc(c.n)}</b><span>VHG ${sl.g} · about ${money(slabValue(c, sl.g))}</span></div>
        <div class="n19-btns"><button type="button" class="ghost" data-n19="auclist" data-id="${esc(sl.id)}">List it</button></div></li>`).join('')}</ul>`
        : '<p class="src">You have no slabs to sell. Send a card to VHG from its page in the binder.</p>'}`;
  }
  async function listSlab(id) {
    const col = C();
    const sl = col.slabs.find((x) => x.id === id);
    const c = sl && ctx.cardIndex.get(sl.c);
    if (!c) return;
    const value = slabValue(c, sl.g);
    const steps = auctionBids(value);
    const my = modal(`<h2>Lot: VHG ${sl.g} ${esc(c.n)}</h2><div class="n19-auc">${thumb(c)}<ol class="n19-calls" id="n19-calls" aria-live="polite"><li>${esc(pick(AUCTION.open))}</li></ol></div><p class="n19-total" id="n19-bid">Waiting for the first paddle…</p>`, 'auc');
    const calls = () => $('#n19-calls');
    const say = (t, cls = '') => { const el = calls(); if (el) { el.insertAdjacentHTML('beforeend', `<li${cls ? ` class="${cls}"` : ''}>${t}</li>`); el.scrollTop = el.scrollHeight; } };
    for (const s of steps) {
      await wait(650);
      if (my !== token) return;
      say(`<b>${esc(s.who)}</b>: ${esc(fillName(pick(AUCTION.calls), { bid: money(s.bid) }))}`);
      const b = $('#n19-bid'); if (b) b.innerHTML = `High bid <b>${money(s.bid)}</b>`;
    }
    const last = steps[steps.length - 1];
    await wait(700); if (my !== token) return; say(esc(AUCTION.once));
    await wait(700); if (my !== token) return; say(esc(AUCTION.twice));
    await wait(700); if (my !== token) return;
    // the sale happens now, even if the window is closed after
    const i = col.slabs.indexOf(sl);
    if (i < 0) return;
    col.slabs.splice(i, 1);
    const net = Math.round(last.bid * (1 - AUCTION.fee) * 100) / 100;
    earnOther(col, net);
    col.auctions = (col.auctions || 0) + 1;
    saved();
    say(esc(fillName(AUCTION.sold, { who: last.who, bid: money(last.bid) })), 'sold');
    const never = ctx.calm() ? false : Math.random() < 0.2;
    panel.insertAdjacentHTML('beforeend', `<p class="n19-note">After the ${Math.round(AUCTION.fee * 100)}% fee you get <b>${money(net)}</b>. It is in your bank.</p>
      <div class="row">${never ? '<button type="button" class="primary" data-n19="never">Check messages</button>' : '<button type="button" class="primary" data-n19="close">Done</button>'}</div>`);
    if (never) panel.dataset.never = JSON.stringify({ n: c.n, v: net, who: last.who });
    ctx.checkBadges(0, true);
    if (ctx.view() === 'shop') ctx.renderShop();
  }
  function neverArrived() {
    let o; try { o = JSON.parse(panel.dataset.never || '{}'); } catch { o = {}; }
    if (!o.n) { shut(); return; }
    modal(`<h2>A message from ${esc(o.who)}</h2><p class="n19-mailtext">${esc(pick(NEVER.claim))}</p>
      <p>They say the ${esc(o.n)} never arrived. You have the tracking number. What do you do?</p>
      <div class="row"><button type="button" class="primary" data-n19="neverproof">Send proof it arrived</button><button type="button" class="ghost" data-n19="neverrefund" data-v="${o.v}">Refund ${money(o.v)}</button></div>`);
  }
  // a lot you bid on: bidders push back, and Lyle might snipe it at the last second
  const lotState = { l: null, price: 0, lead: '', round: 0, my: 0 };
  function bidLot(id) {
    const l = auctionLots(pool()).find((x) => x.id === id);
    if (!l || lotDone.has(id)) return;
    Object.assign(lotState, { l, price: l.start, lead: pick(BIDDERS), round: 0 });
    lotState.my = modal(`<h2>Lot: ${esc(l.c.n)}</h2><div class="n19-auc">${thumb(l.c)}<ol class="n19-calls" id="n19-calls" aria-live="polite"><li>${esc(pick(AUCTION.open))}</li><li><b>${esc(lotState.lead)}</b> opens at ${money(l.start)}.</li></ol></div>
      <p class="n19-total" id="n19-bid">High bid <b>${money(l.start)}</b> · ${esc(lotState.lead)}</p><div class="row" id="n19-lotbtns"></div>`, 'auc');
    lotButtons();
  }
  const nextBid = () => Math.round(lotState.price * 1.1 + 1);
  function lotButtons(on = true) {
    const el = $('#n19-lotbtns');
    if (el) el.innerHTML = on ? `<button type="button" class="primary" data-n19="lotraise">Bid ${money(nextBid())}</button><button type="button" class="ghost" data-n19="lotdrop">Drop out</button>` : '';
  }
  function lotSay(t, cls = '') { const el = $('#n19-calls'); if (el) { el.insertAdjacentHTML('beforeend', `<li${cls ? ` class="${cls}"` : ''}>${t}</li>`); el.scrollTop = el.scrollHeight; } }
  async function lotRaise() {
    const s = lotState, my = s.my;
    const bid = nextBid();
    if (bankBalance(C()) < bid) { ctx.showMoneyStore(bid, null); return; }
    s.price = bid; s.lead = 'you'; s.round++;
    lotSay(`<b>You</b>: ${money(bid)}.`, 'me');
    $('#n19-bid').innerHTML = `High bid <b>${money(bid)}</b> · you`;
    lotButtons(false);
    await wait(900); if (my !== token) return;
    const push = [0.75, 0.55, 0.35, 0.2, 0.1][Math.min(4, s.round - 1)];
    if (Math.random() < push) {
      s.price = Math.round(s.price * (1.05 + Math.random() * 0.1)); s.lead = pick(BIDDERS);
      lotSay(`<b>${esc(s.lead)}</b>: ${money(s.price)}!`);
      $('#n19-bid').innerHTML = `High bid <b>${money(s.price)}</b> · ${esc(s.lead)}`;
      lotButtons();
      return;
    }
    lotSay(esc(AUCTION.once)); await wait(800); if (my !== token) return;
    lotSay(esc(AUCTION.twice)); await wait(800); if (my !== token) return;
    const col = C();
    const l = s.l;
    if (Math.random() < 0.5) {
      const snipe = Math.round(s.price * 1.02 + 1);
      lotSay(`<b>LyleTheCollector</b>: ${money(snipe)} — with one second left.`, 'lyle');
      await wait(700); if (my !== token) return;
      lotSay(esc(fillName(AUCTION.sold, { who: 'LyleTheCollector', bid: money(snipe) })), 'sold');
      lotSay(esc(pick(AUCTION.lyle)), 'lyle');
      col.snipes = (col.snipes || 0) + 1;
      lotDone.set(l.id, `Sniped by Lyle for ${money(snipe)}.`);
    } else {
      spendOther(col, s.price);
      addOwned(l.c, l.code, 1, 'auction');
      lotSay(esc(fillName(AUCTION.sold, { who: 'you', bid: money(s.price) })), 'sold');
      lotSay(esc(pick(AUCTION.won)));
      lotDone.set(l.id, `You won it for ${money(s.price)}.`);
    }
    saved();
    ctx.checkBadges(0, true);
    panel.insertAdjacentHTML('beforeend', '<div class="row"><button type="button" class="primary" data-n19="close">Done</button></div>');
    if (ctx.view() === 'shop') ctx.renderShop();
  }

  // =====================================================================================
  // THE PACKS PAGE: foreign packs, the Collector's Edition box, advent, the stocking
  // =====================================================================================
  function renderPacks() {
    const el = $('#n19-packs');
    if (!el) return;
    if (ctx.shelfMode() !== 'packs') { el.hidden = true; return; }
    el.hidden = false;
    const col = C();
    const ced = setByCode('ced');
    const adv = adventDoors();
    const y = year();
    const fc = fbbCount(col);
    el.innerHTML = `<div class="n19-extras">
      ${adv ? adventHTML(adv) : ''}
      ${isDecember() ? `<div class="n19-x-card stocking"><span class="n19-big" aria-hidden="true">🧦</span><div><b>The stocking</b>
        <p>${col.stocking === y ? 'You emptied your stocking this year. It is just a sock now.' : esc(STOCKING[y % STOCKING.length])}</p>
        ${col.stocking === y ? '' : '<button type="button" class="primary" data-n19="stocking">Reach into the stocking</button>'}</div></div>` : ''}
      <div class="n19-x-card fbb"><span class="n19-flagset" aria-hidden="true"><i class="de"></i><i class="fr"></i><i class="it"></i></span><div><b>Foreign black-bordered packs</b>
        <p>Germany, France and Italy got Revised with black borders. ${money(FBB.usd)} a pack (${esc(FBB.src)}, ${esc(FBB.on)}). The cards here are Revised cards in black borders, valued at twice the Revised price as an estimate.</p>
        <div class="row">${Object.keys(FBB_LANGS).map((l) => `<button type="button" class="ghost" data-n19="fbb" data-l="${l}">${esc(FBB.word[l])}</button>`).join('')}</div>
        ${fc ? `<p class="src">You have ${fc} foreign ${fc === 1 ? 'copy' : 'copies'}. They show on each card's page in the binder.</p>` : ''}</div></div>
      <div class="n19-x-card ced"><span class="n19-cebox" aria-hidden="true"><i>COLLECTOR'S EDITION</i></span><div><b>Collector's Edition box</b>
        <p>One of every card from the first printing, with square corners. It came as a whole set in a box, never in packs. ${money(ced.boxSealed.usd, false)} (${esc(ced.boxSealed.src)}, ${esc(ced.boxSealed.on)}).</p>
        <button type="button" class="ghost" data-n19="ced">Open a Collector's Edition box</button>${(col.boxes || {}).ced ? ` <span class="src">Opened ${col.boxes.ced}</span>` : ''}</div></div>
    </div>`;
  }
  function adventHTML(adv) {
    const col = C();
    const opened = col.advent.y === adv.y ? col.advent.d : [];
    return `<div class="n19-advent"><p class="n19-adv-h"><b>Advent calendar ${adv.y}</b><span>One free pack behind each door, up to today, December ${adv.today}.</span></p>
      <div class="n19-doors">${adv.order.map((n) => { const open = opened.includes(n), ready = n <= adv.today;
        return `<button type="button" class="n19-door${open ? ' open' : ''}${ready ? '' : ' shut'}" data-n19="advent" data-d="${n}" ${!ready || open ? 'disabled' : ''} aria-label="Door ${n}${open ? ', opened' : ready ? '' : ', not yet'}"><b>${n}</b>${open ? `<small>${esc(setByCode(adventSet(adv.y, n)).short)}</small>` : ''}</button>`; }).join('')}</div></div>`;
  }
  const adventSet = (y, n) => { const list = PACK_SETS.filter((s) => s.code !== 'sum'); return list[h32(`adv${y}:${n}`) % list.length].code; };
  function openAdvent(n) {
    const adv = adventDoors();
    if (!adv || n > adv.today) return;
    const col = C();
    if (col.advent.y !== adv.y) col.advent = { y: adv.y, d: [] };
    if (col.advent.d.includes(n)) return;
    ctx.openFree(adventSet(adv.y, n), `Free from door ${n} of the advent calendar`, () => {
      const c2 = C();
      if (c2.advent.y !== adv.y) c2.advent = { y: adv.y, d: [] };
      if (!c2.advent.d.includes(n)) c2.advent.d.push(n);
    });
  }
  function openStocking() {
    const y = year();
    if (C().stocking === y) return;
    const list = PACK_SETS.filter((s) => s.code !== 'sum');
    ctx.openFree(list[h32(`stock${y}`) % list.length].code, 'Free from your stocking', () => { C().stocking = y; });
  }
  // a mini opener for packs that don't open on the stage
  async function openFbb(lang) {
    if (!ctx.setCache.has('3ed')) { modal(loadingHTML('the pack')); try { await ctx.loadSet('3ed'); } catch { modal('<p>The Revised checklist could not be fetched. Try again in a moment.</p>'); return; } }
    const go = () => {
      if (!pay(FBB.usd, go)) return;
      const cards = ctx.setCache.get('3ed');
      const pack = buildPack(cards, '3ed').filter((c) => !c.rulebook);
      const col = C();
      addFbb(col, pack, lang);
      bump('fbb');
      saved();
      const val = pack.reduce((a, c) => a + fbbValue(c), 0);
      modal(`<h2>${esc(FBB.title[lang])} <small>${esc(FBB_LANGS[lang])}, black border</small></h2>
        <p class="n19-sub">${esc(FBB.open[lang])} ${pack.length} cards, worth about <b>${money(val)}</b> at twice the Revised price (an estimate).</p>
        <div class="n19-grid fbb">${pack.slice().sort((a, b) => priceOf(b) - priceOf(a)).map((c) => `<figure>${thumb(c, ` bk${c.r === 'rare' ? ' hi' : ''}`)}<figcaption>${esc(c.n)}<small>${money(fbbValue(c))} · ${lang.toUpperCase()}</small></figcaption></figure>`).join('')}</div>
        <p class="src">Foreign copies are kept apart from your Revised binder. Each card's page lists them.</p>
        <div class="row"><button type="button" class="primary" data-n19="fbb" data-l="${lang}">Open another ${esc(FBB.word[lang])} pack</button><button type="button" class="ghost" data-n19="close">Done</button></div>`, 'wide');
      ctx.checkBadges(0, true);
      renderPacks();
    };
    go();
  }
  async function openCed() {
    const set = setByCode('ced');
    if (!ctx.setCache.has('ced')) { modal(loadingHTML("the Collector's Edition box")); try { await ctx.loadSet('ced'); } catch { modal("<p>The Collector's Edition checklist could not be fetched. Try again in a moment.</p>"); return; } }
    const cards = ctx.setCache.get('ced') || [];
    if (!cards.length) return;
    const go = () => {
      if (bankBalance(C()) < set.boxSealed.usd) { ctx.showMoneyStore(set.boxSealed.usd, go); return; }
      const col = C();
      openBox(col, 'ced');
      addBoxPack(col, cards);
      saved();
      const top = cards.slice().sort((a, b) => priceOf(b) - priceOf(a));
      const val = cards.reduce((a, c) => a + priceOf(c), 0);
      modal(`<h2>Collector's Edition <small>one of every card</small></h2>
        <p class="n19-sub">You slide off the lid. ${cards.length} cards with square corners, in rows. Worth about <b>${money(val, false)}</b> at market, for ${money(set.boxSealed.usd, false)}.</p>
        <div class="n19-grid ced">${top.slice(0, 18).map((c) => `<figure>${thumb(c, ' sq')}<figcaption>${esc(c.n)}<small>${priceOf(c) ? money(priceOf(c)) : ''}</small></figcaption></figure>`).join('')}</div>
        <p class="src">All ${cards.length} are in your Collector's Edition binder now.</p>
        <div class="row"><a class="primary" href="#binder" data-n19="cedbinder">See the binder</a><button type="button" class="ghost" data-n19="close">Done</button></div>`, 'wide');
      ctx.checkBadges(priceOf(top[0]), true);
      renderPacks();
    };
    go();
  }

  // =====================================================================================
  // THE BINDER: condition, centring, signatures, foreign copies, three lists, the cat
  // =====================================================================================
  function zoomInfo(card) {
    const col = C();
    const n = col.cards[card.id] || 0;
    const cond = condition(card.id), oc = offCenter(card.id);
    const signed = (col.signed || {})[card.id] || 0;
    const fbb = (col.fbb || {})[card.id];
    const sq = ctx.cardSetOf.get(card.id) === 'ced';
    return `${n ? `<dt>Condition</dt><dd>${esc(CONDITIONS[cond].name)} (${cond})</dd>
      <dt>Centring</dt><dd>${oc ? `Off-centre, ${oc}` : 'Centred'}</dd>` : ''}
      ${signed ? `<dt>Signed</dt><dd>${signed} ${signed === 1 ? 'copy' : 'copies'} signed by ${esc(card.a || 'the artist')}</dd>` : ''}
      ${sq ? '<dt>Corners</dt><dd>Square, from the Collector\'s Edition</dd>' : ''}
      ${fbb ? `<dt>Foreign</dt><dd>${Object.entries(fbb).map(([l, k]) => `${esc(FBB_LANGS[l])} ×${k}`).join(', ')}, black border, about ${money(fbbValue(card))} each (estimate)</dd>` : ''}`;
  }
  function zoomButtons(card) {
    const col = C();
    const n = col.cards[card.id] || 0;
    const inTrade = col.trade.includes(card.id), inGrail = col.grails.includes(card.id);
    const inDeck = col.deck.filter((x) => x === card.id).length;
    return `<div class="row n19-zoombtns">
      <button type="button" class="ghost" data-n19="grail" data-id="${esc(card.id)}" aria-pressed="${inGrail}">${inGrail ? '♛ On your grail list' : '♔ Add to grail list'}</button>
      ${n ? `<button type="button" class="ghost" data-n19="trade" data-id="${esc(card.id)}" aria-pressed="${inTrade}">${inTrade ? '⇄ In the trade binder' : '⇄ Put in the trade binder'}</button>
      <button type="button" class="ghost" data-n19="deck" data-id="${esc(card.id)}">${inDeck ? `▦ In the deck box ×${inDeck}` : '▦ Put in the deck box'}</button>` : ''}</div>`;
  }
  function toggleList(name, id, btn) {
    const col = C();
    const list = col[name];
    const i = list.indexOf(id);
    const c = ctx.cardIndex.get(id);
    if (i >= 0) list.splice(i, 1);
    else {
      if (name === 'grails' && list.length >= GRAIL_MAX) { toast(`The grail list holds ${GRAIL_MAX} cards. Take one off in the Room first.`); return; }
      list.push(id);
    }
    saved();
    ctx.zoomDirty();
    if (btn) {
      const on = i < 0;
      btn.setAttribute('aria-pressed', String(on));
      btn.textContent = name === 'grails' ? (on ? '♛ On your grail list' : '♔ Add to grail list') : (on ? '⇄ In the trade binder' : '⇄ Put in the trade binder');
    }
    if (c) toast(name === 'grails' ? (i < 0 ? `${c.n} is on your grail list.` : `${c.n} is off your grail list.`) : (i < 0 ? `${c.n} is in your trade binder.` : `${c.n} came out of the trade binder.`));
  }
  function addDeck(id, btn) {
    const col = C();
    const have = col.cards[id] || 0;
    const now = col.deck.filter((x) => x === id).length;
    const c = ctx.cardIndex.get(id);
    if (col.deck.length >= 60) { toast('The deck box holds 60 cards. Take some out in the Room.'); return; }
    if (now >= Math.min(have, isBasicLand(c || {}) ? 60 : 4)) { toast(now >= have ? `All your copies of ${c ? c.n : 'that card'} are in the deck box.` : 'Four copies is plenty, says the deck box.'); return; }
    col.deck.push(id);
    saved();
    if (btn) btn.textContent = `▦ In the deck box ×${now + 1}`;
    toast(`${c ? c.n : 'The card'} is in the deck box. ${col.deck.length} of 60.`);
  }
  let catAway = false, catLine = '';
  function catHTML() {
    const col = C();
    if (!col.decor.cat || catAway) return '';
    if (!catLine) catLine = pick(CAT.lines);
    return `<div class="n19-cat" role="note"><svg viewBox="0 0 120 70" aria-hidden="true"><path d="M8 66c0-22 18-34 46-34 18 0 30 4 38 12l6-18 8 14 6-16 4 22c4 6 4 14 0 20z" fill="#3b3330"/><circle cx="96" cy="44" r="2.4" fill="#e6c24a"/><circle cx="108" cy="44" r="2.4" fill="#e6c24a"/><path d="M8 62c-6-2-8-8-4-12" fill="none" stroke="#3b3330" stroke-width="5" stroke-linecap="round"/></svg>
      <p><b>${esc(CAT.name)}</b> ${esc(catLine)}</p><button type="button" class="ghost" data-n19="shoo">Shoo</button></div>`;
  }

  // =====================================================================================
  // THE ROOM: new tabs
  // =====================================================================================
  const ROOM_TABS = [['decor', 'Decor'], ['trade', 'Trade & deck'], ['grails', 'Grails & pop'], ['timeline', 'Timeline'], ['rival', "Quill's room"], ['press', 'Press'], ['clips', 'Clips & awards']];
  function roomHTML(tab) {
    if (['grails', 'timeline', 'rival', 'trade'].includes(tab)) ctx.loadOwnedSets(() => { if (ctx.view() === 'room') ctx.renderRoom(); });
    if (tab === 'rival' && needSets(POOL_SETS.slice(0, 7), () => { if (ctx.view() === 'room') ctx.renderRoom(); }) && pool().length < 200) return loadingHTML("Quill's room");
    return ({ decor: decorHTML, trade: tradeHTML, grails: grailsHTML, timeline: timelineHTML, rival: rivalHTML, press: pressHTML, clips: clipsHTML })[tab]();
  }

  // ---- decor: furniture, themes, display cases, the cat, guestbook, plaques, holiday ----
  const owns = (id) => C().decor.own.includes(id);
  function sceneHTML() {
    const col = C();
    const d = col.decor;
    const has = FURNITURE.filter((f) => owns(f.id));
    const at = (kind) => has.filter((f) => f.kind === kind);
    const cases = at('case').length;
    const slabs = col.slabs.map((sl) => ({ sl, c: ctx.cardIndex.get(sl.c) })).filter((x) => x.c).sort((a, b) => slabValue(b.c, b.sl.g) - slabValue(a.c, a.sl.g)).slice(0, cases * 4);
    const xmas = isDecember() && d.holiday;
    const glyph = (f) => `<span class="n19-f k-${f.kind}" title="${esc(f.name)}">${f.g}</span>`;
    return `<div class="n19-scene th-${d.theme}${xmas ? ' xmas' : ''}" aria-label="Your room">
      <div class="n19-wall">${xmas ? '<div class="n19-lights" aria-hidden="true"></div>' : ''}<div class="n19-posters">${at('poster').map(glyph).join('')}${xmas ? '<span class="n19-f" title="' + esc(HOLIDAY.wreath) + '">🎄</span>' : ''}</div>
        <div class="n19-plaques">${plaquesHTML(4)}</div></div>
      <div class="n19-cases">${Array.from({ length: cases }, (_, i) => `<div class="n19-case">${slabs.slice(i * 4, i * 4 + 4).map(({ sl, c }) => `<span class="n19-mslab"><img src="${esc(imageUrl(c, 'small'))}" alt="${esc(c.n)}" loading="lazy"><b>${sl.g}</b></span>`).join('') || '<small>Empty</small>'}</div>`).join('')}</div>
      <div class="n19-floor">${at('shelf').map(glyph).join('')}${at('lamp').map(glyph).join('')}${at('seat').map(glyph).join('')}${at('misc').map(glyph).join('')}
        ${at('rug').map((f) => `<span class="n19-rug" title="${esc(f.name)}">${f.g}</span>`).join('')}${d.cat ? '<span class="n19-f cat" title="Mox the cat">🐈‍⬛</span>' : ''}</div>
      <p class="n19-cap">${esc(THEMES[d.theme].name)}${has.length ? ` · ${has.length} ${has.length === 1 ? 'thing' : 'things'} in it` : ' · nothing in it yet'}</p></div>`;
  }
  function plaquesHTML(max = 99) {
    const col = C();
    const got = ctx.BADGES.filter((b) => col.badges[b.id]).sort((a, b) => col.badges[b.id] - col.badges[a.id]).slice(0, max);
    return got.map((b) => `<span class="n19-plaque" title="${esc(ctx.badgeText(b.desc))}">${esc(ctx.badgeText(b.name))}</span>`).join('');
  }
  function decorHTML() {
    const col = C();
    const d = col.decor;
    maybeGuest();
    return `${sceneHTML()}
      <div class="n19-cols">
      <section><h3 class="n19-h">Room theme</h3><div class="n19-themes">${Object.entries(THEMES).map(([k, t]) => { const mine = k === 'basement' || owns(`theme-${k}`);
        return `<button type="button" class="n19-theme th-${k}" data-n19="theme" data-k="${k}" aria-pressed="${d.theme === k}"><b>${esc(t.name)}</b><small>${esc(t.note)}</small><span>${d.theme === k ? 'Your room' : mine ? 'Move back in' : money(t.usd, false)}</span></button>`; }).join('')}</div></section>
      <section><h3 class="n19-h">The cat</h3>${d.cat ? `<p>${esc(CAT.name)} lives here now. ${esc(pick(CAT.lines))}</p>` : `<p>A cat keeps sitting on your porch. It looks at the binders through the window.</p><button type="button" class="ghost" data-n19="cat">Let the cat in</button>`}
        ${isDecember() ? `<h3 class="n19-h">Holiday decorations</h3><label class="switch"><input type="checkbox" data-n19="holiday"${d.holiday ? ' checked' : ''}><span class="knob" aria-hidden="true"></span>${esc(HOLIDAY.lights)}, a wreath and a little tree</label>` : ''}
        <h3 class="n19-h">The insurance appraiser</h3><p>${esc(APPRAISER.name)} will walk through and tell you what it is all worth. Free, for pretend.</p><button type="button" class="ghost" data-n19="appraise">Have the room appraised</button></section>
      </div>
      <h3 class="n19-h">Furniture shop</h3>
      <ul class="n19-furn">${FURNITURE.map((f) => `<li><span class="n19-fg" aria-hidden="true">${f.g}</span><div><b>${esc(f.name)}</b><small>${esc(f.note)}</small></div>
        ${owns(f.id) ? '<span class="n19-chip">In your room</span>' : `<button type="button" class="ghost" data-n19="furn" data-id="${f.id}">${money(f.usd, false)}</button>`}</li>`).join('')}</ul>
      <h3 class="n19-h">Plaques on the wall</h3><div class="n19-plaques big">${plaquesHTML() || '<p class="src">A plaque goes up for every badge you earn.</p>'}</div>
      <h3 class="n19-h">Guestbook</h3>
      <ol class="n19-guest">${col.guest.slice(-12).reverse().map((g) => `<li><b>${esc(g.n)}</b> <span>${esc(g.m)}</span><time>${g.at ? esc(ctx.shortDate(g.at)) : ''}</time></li>`).join('') || '<li>Nobody has signed it yet.</li>'}</ol>
      <button type="button" class="ghost" data-n19="guest">Let someone in to sign it</button>`;
  }
  function maybeGuest(force = false) {
    const col = C();
    const last = col.guest[col.guest.length - 1];
    if (!force && last && Date.now() - last.at < 6 * 3600000) return;
    col.guest.push({ n: pick(GUESTS), m: pick(GUEST_LINES), at: Date.now() });
    if (col.guest.length > 100) col.guest.splice(0, col.guest.length - 100);
    ctx.save();
  }
  function buyFurn(id) {
    const f = FURNITURE.find((x) => x.id === id);
    if (!f || owns(id)) return;
    const go = () => { if (!pay(f.usd, go)) return; C().decor.own.push(id); bump('decor'); saved(); toast(`The ${f.name.toLowerCase()} is in your room.`); ctx.renderRoom(); };
    go();
  }
  function setTheme(k) {
    const t = THEMES[k];
    if (!t) return;
    const col = C();
    const done = () => { col.decor.theme = k; saved(); ctx.renderRoom(); };
    if (k === 'basement' || owns(`theme-${k}`)) { done(); return; }
    askConfirm(`Move into the ${t.name.toLowerCase()} for ${money(t.usd, false)} of play money?`, 'Move in', () => {
      const go = () => { if (!pay(t.usd, go)) return; C().decor.own.push(`theme-${k}`); bump('decor'); C().decor.theme = k; saved(); ctx.renderRoom(); };
      go();
    });
  }
  async function appraise() {
    const col = C();
    const my = modal(`<h2>${esc(APPRAISER.name)}</h2><ol class="n19-calls" id="n19-calls" aria-live="polite"></ol><div id="n19-appr"></div>`);
    for (const line of APPRAISER.walk.slice().sort(() => Math.random() - 0.5).slice(0, 4)) {
      await wait(700); if (my !== token) return;
      const el = $('#n19-calls'); if (el) el.insertAdjacentHTML('beforeend', `<li>${esc(line)}</li>`);
    }
    await wait(700); if (my !== token) return;
    const cards = cardsWorth();
    const slabs = col.slabs.reduce((a, sl) => { const c = ctx.cardIndex.get(sl.c); return a + (c ? slabValue(c, sl.g) : 0); }, 0);
    const fbb = Object.entries(col.fbb || {}).reduce((a, [id, o]) => { const c = ctx.cardIndex.get(id); return a + (c ? fbbValue(c) * Object.values(o).reduce((x, y) => x + y, 0) : 0); }, 0);
    const vault = vaultValue(col);
    const furn = FURNITURE.filter((f) => owns(f.id)).reduce((a, f) => a + f.usd, 0) + Object.entries(THEMES).filter(([k]) => owns(`theme-${k}`)).reduce((a, [, t]) => a + t.usd, 0);
    const total = cards + slabs + fbb + vault + furn;
    col.appraised = (col.appraised || 0) + 1;
    saved();
    const el = $('#n19-appr');
    if (el) el.innerHTML = `<table class="n19-table-v"><tbody>
      <tr><th>Cards in the binders</th><td>${money(cards, false)}</td></tr><tr><th>Slabs</th><td>${money(slabs, false)}</td></tr>
      ${fbb ? `<tr><th>Foreign black-bordered copies (estimate)</th><td>${money(fbb, false)}</td></tr>` : ''}${vault ? `<tr><th>Sealed in the vault</th><td>${money(vault, false)}</td></tr>` : ''}
      <tr><th>Furniture and rooms, at what you paid</th><td>${money(furn, false)}</td></tr><tr class="tot"><th>Insured value</th><td>${money(total, false)}</td></tr></tbody></table>
      <p class="n19-note">${esc(pick(APPRAISER.notes))}</p><div class="row"><button type="button" class="primary" data-n19="close">Thank Pat</button></div>`;
  }

  // ---- trade & deck: the dupe pile, the trade binder, the deck box ----
  function dupePile() {
    const col = C();
    let copies = 0, cards = 0;
    for (const [id, n] of Object.entries(col.cards)) {
      if (n < 2) continue;
      const c = ctx.cardIndex.get(id);
      if (!c || priceOf(c) >= BULK_BUYER.under || (col.prot || {})[id] || col.trade.includes(id) || col.deck.includes(id)) continue;
      copies += n - 1; cards++;
    }
    return { copies, cards };
  }
  function tradeHTML() {
    const col = C();
    const pile = dupePile();
    const pay = Math.round(pile.copies * BULK_BUYER.each * 100) / 100;
    const trade = col.trade.map((id) => ctx.cardIndex.get(id)).filter(Boolean);
    const deck = col.deck.map((id) => ctx.cardIndex.get(id)).filter(Boolean);
    const groups = new Map();
    for (const c of deck) { const g = groups.get(c.id) || { c, n: 0 }; g.n++; groups.set(c.id, g); }
    const deckVal = deck.reduce((a, c) => a + priceOf(c), 0);
    return `<section class="n19-pile"><h3 class="n19-h">The dupe pile</h3>
      <div class="n19-stack" style="--h:${Math.min(120, 6 + pile.copies / 6)}px" aria-hidden="true"></div>
      <p>${pile.copies ? `<b>${pile.copies}</b> spare ${pile.copies === 1 ? 'copy' : 'copies'} of ${pile.cards} cheap cards (under ${money(BULK_BUYER.under)}), not in a sleeve, the trade binder or the deck box.` : 'No cheap spares right now. The pile is just a rubber band.'}</p>
      ${pile.copies ? `<p class="src">${esc(pick(BULK_BUYER.lines))} ${esc(BULK_BUYER.name)} pays ${money(BULK_BUYER.each)} a card and leaves one of each in your binder.</p>
      <button type="button" class="ghost" data-n19="barry">Sell the pile to ${esc(BULK_BUYER.name)} for ${money(pay)}</button>` : ''}</section>
      <section><h3 class="n19-h">Trade binder</h3>
      ${trade.length ? `<div class="n19-tbinder">${trade.map((c) => `<figure>${thumb(c)}<figcaption>${esc(c.n)}<button type="button" class="link-btn" data-n19="trade" data-id="${esc(c.id)}">Take out</button></figcaption></figure>`).join('')}</div>
        <p class="n19-say">Lyle flips through it: “${esc(trade.length > 8 ? 'This is a real trade binder. I respect it. I want all of it.' : 'Kind of thin. Do you have any Homelands?')}”</p>`
      : '<p class="src">Cards you would trade away. Put one in from its page in the binder.</p>'}</section>
      <section><h3 class="n19-h">Deck box <small>${deck.length} of 60</small></h3>
      ${deck.length ? `<div class="n19-fan">${deck.slice(0, 7).map((c, i) => `<span style="--i:${i - Math.min(6, deck.length - 1) / 2}">${thumb(c)}</span>`).join('')}</div>
        <p class="src">A showpiece deck for the shelf, worth ${money(deckVal)}. Not for playing. For looking at.</p>
        <ul class="n19-decklist">${[...groups.values()].map((g) => `<li>${g.n}× ${esc(g.c.n)} <button type="button" class="link-btn" data-n19="deckout" data-id="${esc(g.c.id)}">Take one out</button></li>`).join('')}</ul>`
      : '<p class="src">Build a 60-card showpiece from your binder. Add cards from their page in the binder.</p>'}</section>`;
  }
  function sellBarry() {
    const col = C();
    const pile = dupePile();
    if (!pile.copies) return;
    const v = Math.round(pile.copies * BULK_BUYER.each * 100) / 100;
    askConfirm(`Sell ${pile.copies} cheap spare ${pile.copies === 1 ? 'copy' : 'copies'} to ${BULK_BUYER.name} for ${money(v)}? One of each stays in your binder.`, 'Sell the pile', () => {
      for (const [id, n] of Object.entries(col.cards)) {
        if (n < 2) continue;
        const c = ctx.cardIndex.get(id);
        if (!c || priceOf(c) >= BULK_BUYER.under || (col.prot || {})[id] || col.trade.includes(id) || col.deck.includes(id)) continue;
        col.cards[id] = 1;
      }
      earnOther(col, v);
      bump('barry');
      saved();
      toast(`${BULK_BUYER.name} weighed the pile and paid ${money(v)}.`);
      ctx.renderRoom();
    });
  }

  // ---- grails and the population report ----
  function grailsHTML() {
    const col = C();
    const grails = col.grails.map((id) => ctx.cardIndex.get(id)).filter(Boolean);
    const found = grails.filter((c) => col.cards[c.id] || col.slabs.some((s) => s.c === c.id)).length;
    const slabs = col.slabs.map((sl) => ({ sl, c: ctx.cardIndex.get(sl.c) })).filter((x) => x.c).sort((a, b) => slabValue(b.c, b.sl.g) - slabValue(a.c, a.sl.g)).slice(0, 12);
    return `<section><h3 class="n19-h">Grail list <small>${found} of ${grails.length || GRAIL_MAX} found</small></h3>
      <div class="mini-bar n19-bar"><i style="width:${grails.length ? (found / grails.length) * 100 : 0}%"></i></div>
      <ol class="n19-grails">${Array.from({ length: GRAIL_MAX }, (_, i) => { const c = grails[i];
        if (!c) return `<li class="empty"><span>${i + 1}</span><small>Empty. Add a card from its page in the binder.</small></li>`;
        const got = col.cards[c.id] || col.slabs.some((s) => s.c === c.id);
        return `<li class="${got ? 'got' : ''}"><span>${i + 1}</span>${thumb(c, got ? '' : ' want')}<div><b>${esc(c.n)}</b><small>${esc((setByCode(ctx.cardSetOf.get(c.id)) || {}).short || '')} · ${priceOf(c) ? money(priceOf(c)) : 'no price'} · ${got ? 'Found!' : 'Still hunting'}</small></div>
          <button type="button" class="link-btn" data-n19="grail" data-id="${esc(c.id)}">Remove</button></li>`; }).join('')}</ol></section>
      <section><h3 class="n19-h">Population report</h3>
      <p class="src">How many copies of each card VHG has graded at each grade, yours included. A pop 1 is the only one at that grade with none higher. Made-up numbers, steady from day to day.</p>
      ${slabs.length ? `<ul class="n19-pop">${slabs.map(({ sl, c }) => { const pop = popReport(c, col.slabs.filter((s) => s.c === c.id)); const top = Math.max(...pop, 1);
        const p1 = pop[sl.g - 1] === 1 && higherThan(pop, sl.g) === 0;
        return `<li><div class="n19-poph">${thumb(c)}<b>${esc(c.n)}</b><span>Your VHG ${sl.g}: pop ${pop[sl.g - 1]}, ${higherThan(pop, sl.g)} higher</span>${p1 ? `<span class="n19-chip p1">POP 1</span><button type="button" class="ghost" data-n19="brag" data-id="${esc(sl.id)}">Brag about it</button>` : ''}</div>
          <div class="n19-bars">${pop.map((n, i) => `<span class="${i === sl.g - 1 ? 'me' : ''}" style="--h:${Math.max(2, (n / top) * 100)}%" title="Grade ${i + 1}: ${n}"><i>${n}</i><small>${i + 1}</small></span>`).join('')}</div></li>`; }).join('')}</ul>`
      : '<p class="src">Send a card to VHG and its population report shows here.</p>'}</section>`;
  }
  function brag(id) {
    const col = C();
    const sl = col.slabs.find((s) => s.id === id);
    const c = sl && ctx.cardIndex.get(sl.c);
    if (!c) return;
    ctx.feedPush({ who: you(), html: `My VHG ${sl.g} <b>${esc(c.n)}</b> is <b>POP 1</b>. The only one. None higher. I will be taking questions.`, t: Date.now() });
    setTimeout(() => ctx.feedPush({ who: { n: RIVAL.name, h: RIVAL.handle, c: RIVAL.c }, html: esc(`Pop 1 is just a number. Mine is pop 1 too, in my heart.`), t: Date.now() }), ctx.fast() ? 0 : 4000);
    toast('Posted on Hearsay.');
  }

  // ---- timeline, net worth, certificates ----
  function worthChartHTML() {
    const col = C();
    const pts = col.worth.slice();
    const now = worthNow();
    pts.push([Date.now(), now]);
    if (pts.length < 2) pts.unshift([Date.now() - 3600000, now]);
    const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
    const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    const W = 600, H = 180, pad = 8;
    const sx = (x) => pad + ((x - x0) / Math.max(1, x1 - x0)) * (W - pad * 2);
    const sy = (y) => H - pad - ((y - y0) / Math.max(1, y1 - y0)) * (H - pad * 2);
    const line = pts.map((p) => `${sx(p[0]).toFixed(1)},${sy(p[1]).toFixed(1)}`).join(' ');
    return `<figure class="n19-chart"><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="img" aria-label="Net worth over time, from ${money(ys[0], false)} to ${money(now, false)}">
      <polyline points="${pad},${H - pad} ${line} ${W - pad},${H - pad}" class="area"/><polyline points="${line}" class="ln"/></svg>
      <figcaption><span>Low ${money(y0, false)}</span><b>Now ${money(now, false)}</b><span>High ${money(y1, false)}</span></figcaption></figure>`;
  }
  function timelineHTML() {
    const col = C();
    const ev = [];
    const hist = col.history || [];
    if (hist.length) ev.push({ at: hist[0].at, t: `First opening: a ${setByCode(hist[0].s) ? setByCode(hist[0].s).short : ''} ${hist[0].k === 'starter' ? 'starter deck' : 'pack'}.` });
    for (const h of hist) if (h.best && h.best.p >= 250) ev.push({ at: h.at, t: `Pulled ${h.best.n}, worth ${money(h.best.p)}.`, k: 'pull' });
    for (const b of ctx.BADGES) if (col.badges[b.id]) ev.push({ at: col.badges[b.id], t: `Badge: ${ctx.badgeText(b.name)}.`, k: 'badge' });
    for (const s of col.slabs) if (s.g === 10) { const c = ctx.cardIndex.get(s.c); if (c) ev.push({ at: s.at, t: `A VHG 10 ${c.n} came back from grading.`, k: 'slab' }); }
    for (const p of col.press) ev.push({ at: p.at, t: p.k === 'tv' ? 'Interviewed on Channel 6.' : `Front page: ${p.h}.`, k: 'press' });
    for (const c of col.clips.slice(-10)) ev.push({ at: c.at, t: `Clip saved: “${c.t}”.`, k: 'clip' });
    ev.sort((a, b) => b.at - a.at);
    const certs = PACK_SETS.concat(SETS.filter((s) => s.special)).map((s) => ({ s, p: ctx.progressFor(s.code) })).filter((x) => x.p);
    return `<section><h3 class="n19-h">Net worth</h3>${worthChartHTML()}<p class="src">Bank, cards, slabs, the vault and foreign copies, at today's prices. A point is saved each time it changes.</p></section>
      <section><h3 class="n19-h">Set completion certificates</h3><ul class="n19-certs">${certs.map(({ s, p }) => `<li><b>${esc(s.short)}</b><span>${p.owned} of ${p.total}</span>${p.total && p.owned >= p.total ? `<button type="button" class="ghost" data-n19="cert" data-code="${s.code}">Print the certificate</button>` : `<small>${p.total - p.owned} to go</small>`}</li>`).join('') || '<li>Certificates show here once a set has loaded.</li>'}</ul></section>
      <section><h3 class="n19-h">Collection timeline</h3><ol class="n19-timeline">${ev.slice(0, 40).map((e) => `<li class="k-${e.k || 'x'}"><time>${esc(ctx.shortDate(e.at))}</time><span>${esc(e.t)}</span></li>`).join('') || '<li>Your story starts with the first pack.</li>'}</ol></section>`;
  }
  function certificate(code) {
    const s = setByCode(code);
    const p = ctx.progressFor(code);
    if (!s || !p) return;
    const col = C();
    modal(`<div class="n19-cert" id="n19-cert"><p class="n19-cert-k">Certificate of completion</p><h2>${esc(s.name)}</h2>
      <p>This certifies that <b>${esc(col.title || 'the holder of this collection')}</b> has collected every one of the ${p.total} cards in ${esc(s.name)} (${s.year}).</p>
      <p class="n19-cert-seal" aria-hidden="true">✦</p><p class="n19-cert-sig"><span>Signed, Lyle</span><span>${esc(ctx.shortDate(Date.now()))}</span></p>
      <p class="src">Issued by Pack Ritual for pretend. Lyle insisted on signing it.</p></div>
      <div class="row n19-noprint"><button type="button" class="primary" data-n19="print">Print it</button><button type="button" class="ghost" data-n19="close">Close</button></div>`, 'cert');
  }

  // ---- Quill's room ----
  function rivalHTML() {
    const q = rivalShelf(pool());
    const mine = worthNow();
    const r = makeRng(dayIndex() * 5 + 1);
    return `<div class="n19-rival"><div class="n19-rv-head"><span class="fd-av" style="background:${RIVAL.c}" aria-hidden="true">Q</span><div><b>${esc(RIVAL.name)} <span class="fd-ver" title="Verified">✓</span></b><small>@${esc(RIVAL.handle)} · your rival</small></div></div>
      <p>${esc(pickR(RIVAL.room, r))}</p><p class="n19-say">“${esc(pickR(RIVAL.host, r).replace(/^Quill: /, ''))}”</p>
      <div class="n19-vs"><span>Quill's collection<b>${money(q.value, false)}</b></span><span>Yours<b>${money(mine, false)}</b></span></div>
      <h3 class="n19-h">Quill's display case</h3>
      <div class="n19-rv-slabs">${q.slabs.map((x) => ctx.slabHTML({ id: `Q${h32(x.c.id) % 100000}`, g: x.g }, x.c, setByCode(x.code))).join('')}</div>
      <h3 class="n19-h">Quill's binder, the pages Quill will show you</h3>
      <div class="n19-tbinder">${q.cards.map(([c]) => `<figure>${thumb(c)}<figcaption>${esc(c.n)}</figcaption></figure>`).join('')}</div>
      <button type="button" class="ghost" data-n19="quill">Ask Quill about a card</button></div>`;
  }

  // ---- the press ----
  function bestSlab() {
    const col = C();
    let best = null;
    for (const sl of col.slabs) { const c = ctx.cardIndex.get(sl.c); if (c && (!best || slabValue(c, sl.g) > slabValue(best.c, best.sl.g))) best = { sl, c }; }
    return best;
  }
  function pressHTML() {
    const col = C();
    const b = bestSlab();
    const r = makeRng(dayIndex() * 3 + 2);
    const papers = col.press.slice().reverse();
    return `<div class="n19-cols">
      <section><h3 class="n19-h">Magazine cover</h3>${b ? `<div class="n19-mag"><p class="n19-mag-t">${esc(MAGAZINE.name)}</p>
        <div class="n19-mag-slab">${ctx.slabHTML(b.sl, b.c, setByCode(b.sl.s) || setByCode(ctx.cardSetOf.get(b.c.id)))}</div>
        <ul>${MAGAZINE.lines.slice(0, 4).map((l) => `<li>${esc(fillName(l, { title: col.title || 'binder nobody saw coming', grade: `VHG ${b.sl.g}`, name: b.c.n }))}</li>`).join('')}</ul>
        <p class="n19-mag-f">Issue ${new Date().getMonth() + 1} · ${money(4.99)}</p></div>` : '<p class="src">Your best slab goes on the cover. Send a card to VHG first.</p>'}</section>
      <section><h3 class="n19-h">Clippings</h3>${papers.length ? `<ul class="n19-clips">${papers.slice(0, 12).map((p) => `<li class="${p.k}"><small>${p.k === 'tv' ? esc(NEWS_TV.name) : esc(PAPER.name)} · ${esc(ctx.shortDate(p.at))}</small><b>${esc(p.h)}</b></li>`).join('')}</ul>`
        : `<p class="src">Pull a card worth ${money(1000, false)} or more, or one from your grail list, and the papers will call.</p>`}</section></div>
      <div class="n19-cols">
      <section>${statementHTML(r)}</section><section>${taxHTML()}</section></div>`;
  }
  function statementHTML(r) {
    const col = C();
    const d = new Date();
    const mstart = new Date(d.getFullYear(), d.getMonth(), 1).getTime();
    const month = (col.history || []).filter((h) => h.at >= mstart);
    const spent = month.reduce((a, h) => a + h.cost, 0);
    const silly = STATEMENT.silly.slice().sort(() => r() - 0.5).slice(0, 4);
    return `<div class="n19-stmt"><p class="n19-stmt-h"><b>${esc(STATEMENT.bank)}</b><span>Monthly statement · ${d.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</span></p>
      <table><tbody><tr><td>Sealed product opened (${month.length})</td><td>−${money(spent, false)}</td></tr>
      ${col.spentOther ? `<tr><td>Card shows, sales, auctions and furniture (all time)</td><td>−${money(col.spentOther, false)}</td></tr>` : ''}
      ${col.earnedOther ? `<tr><td>Auction sales and Bulk Barry (all time)</td><td>+${money(col.earnedOther, false)}</td></tr>` : ''}
      ${silly.map(([t, v]) => `<tr class="silly"><td>${esc(t)}</td><td>−${money(v)}</td></tr>`).join('')}
      <tr class="tot"><td>Balance</td><td>${money(bankBalance(col), false)}</td></tr></tbody></table>
      <p class="src">The silly ones were waived. The bank thought they were funny.</p></div>`;
  }
  function taxHTML() {
    const col = C();
    const worth = cardsWorth();
    return `<div class="n19-letter"><p class="n19-stmt-h"><b>${esc(TAX.office)}</b><span>Re: your cardboard</span></p>
      <p>Dear ${esc(col.title || 'Collector')},</p>${TAX.lines.map((l) => `<p>${esc(l)}</p>`).join('')}
      <p>We estimate your cards at <b>${money(worth, false)}</b>. You owe us nothing. We just wanted to say wow.</p><p class="n19-cert-sig"><span>Form 1099-CARDBOARD</span></p></div>`;
  }
  // big pulls: the paper and the TV station call once the stage closes
  let pressQueue = null;
  function onPull(cards, set) {
    const col = C();
    let best = null;
    for (const c of cards) if (!c.rulebook && !c.junk && (!best || priceOf(c) > priceOf(best))) best = c;
    if (!best) return;
    const grail = col.grails.includes(best.id) || cards.find((c) => col.grails.includes(c.id));
    if (grail && typeof grail === 'object') best = grail;
    if (grail) toast(`Grail pulled: ${best.n}! It is ticked off your grail list.`);
    if (priceOf(best) >= 1000 || grail) pressQueue = { c: best, set, grail: !!grail };
  }
  function afterStage() {
    recordWorth(C(), worthNow());
    ctx.save();
    if (!pressQueue) return;
    const q = pressQueue; pressQueue = null;
    const col = C();
    const r = Math.random;
    const head = fillName(pickR(PAPER.heads, r), { name: q.c.n.toUpperCase(), price: money(priceOf(q.c), false) });
    addPress(col, { k: 'paper', h: head, c: q.c.id, p: priceOf(q.c), at: Date.now() });
    saved();
    ctx.checkBadges(0, true);
    ctx.feedPush({ who: ctx.FEED_NEWS[0], html: `<b class="fd-flag">Local</b> ${esc(head)}`, t: Date.now(), kind: 'news' });
    setTimeout(() => newspaper(q, head), ctx.fast() ? 0 : 500);
  }
  function newspaper(q, head) {
    const r = Math.random;
    modal(`<div class="n19-paper"><p class="n19-paper-m">${esc(PAPER.name)}<small>${esc(new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }))} · ${esc(PAPER.price)}</small></p>
      <h2>${esc(head)}</h2><div class="n19-paper-b"><figure>${ctx.cardHTML(q.c, 'normal')}<figcaption>The card, photographed by a neighbour.</figcaption></figure>
      <div><p class="n19-paper-sub">${esc(pickR(PAPER.subs, r))}</p><p>A ${esc(q.set.name)} pack opened this week held a ${esc(q.c.n)}, which sells for about ${money(priceOf(q.c), false)}.${q.grail ? ' It was on the collector\'s grail list.' : ''}</p>
      <p class="n19-paper-side">Also inside: ${esc(pickR(PAPER.side, r))}</p></div></div></div>
      <div class="row"><button type="button" class="primary" data-n19="tv" data-id="${esc(q.c.id)}">Channel 6 is on the phone</button><button type="button" class="ghost" data-n19="close">Not now</button></div>`, 'wide');
  }
  let tvState = null;
  function tvInterview(id) {
    const c = ctx.cardIndex.get(id);
    if (!c) return;
    tvState = { c, i: 0, said: [] };
    tvStep();
  }
  function tvStep() {
    const s = tvState;
    if (s.i >= NEWS_TV.qs.length) {
      const col = C();
      addPress(col, { k: 'tv', h: `Channel 6 interview about ${s.c.n}`, c: s.c.id, p: priceOf(s.c), at: Date.now() });
      saved();
      modal(`<div class="n19-tv"><p class="n19-tv-bug">CH 6 · LIVE</p><h2>${esc(NEWS_TV.name)}</h2>${s.said.map(([q, a]) => `<p><b>Q:</b> ${esc(q)}<br><b>You:</b> ${esc(a)}</p>`).join('')}<p class="n19-note">${esc(pick(NEWS_TV.outro))}</p></div>
        <div class="row"><button type="button" class="primary" data-n19="close">That's a wrap</button></div>`);
      return;
    }
    const [q, answers] = NEWS_TV.qs[s.i];
    modal(`<div class="n19-tv"><p class="n19-tv-bug">CH 6 · LIVE</p><h2>${esc(NEWS_TV.name)}</h2>${s.i === 0 ? `<p>${esc(pick(NEWS_TV.intro))}</p>` : ''}
      <p class="n19-tv-q"><b>Reporter:</b> ${esc(q)}</p><div class="n19-answers">${answers.map((a, i) => `<button type="button" class="ghost" data-n19="tvans" data-i="${i}">${esc(a)}</button>`).join('')}</div></div>`);
  }

  // ---- clips and the awards night ----
  function onClip(o) {
    const col = C();
    const c = o.card;
    const kind = o.kind === 'grail' ? 'grail' : o.kind === 'low' ? 'low' : 'hit';
    const t = clipTitle(kind, { name: c ? c.n : '', price: money(o.price || 0, false), n: (col.history || []).length });
    addClip(col, { t, at: Date.now(), v: Math.floor(o.viewers || 0), p: Math.round((o.price || 0) * 100) / 100, k: kind, ...(c && c.id ? { c: c.id } : {}) });
    ctx.save();
    toast(`Clip saved: “${t}”`);
  }
  function clipsHTML() {
    const col = C();
    const clips = col.clips.slice().reverse();
    return `<section><h3 class="n19-h">Saved clips</h3><p class="src">Chat clips the big moments of a streamed opening. They land here with the titles chat gave them.</p>
      ${clips.length ? `<ul class="n19-cliplist">${clips.map((c) => { const card = c.c && ctx.cardIndex.get(c.c);
        return `<li class="k-${c.k || 'hit'}">${card ? thumb(card) : '<span class="n19-th play" aria-hidden="true">▶</span>'}<div><b>${esc(c.t)}</b><small>${c.v ? `${c.v.toLocaleString('en-US')} watching · ` : ''}${esc(ctx.shortDate(c.at))}</small></div></li>`; }).join('')}</ul>`
        : '<p class="src">No clips yet. Turn on streamer mode on the opening screen and pull something big.</p>'}</section>
      <section class="n19-awards-cta"><h3 class="n19-h">Streamer awards night ${year()}</h3><p>${esc(AWARDS.host)}</p><button type="button" class="primary" data-n19="awards">Start the awards night</button></section>`;
  }
  function awardWinners() {
    const col = C();
    const hist = col.history || [];
    const best = hist.filter((h) => h.best).sort((a, b) => b.best.p - a.best.p)[0];
    const brick = hist.filter((h) => h.cost > 0).sort((a, b) => (a.value - a.cost) - (b.value - b.cost))[0];
    const days = new Map();
    for (const h of hist) { const k = new Date(h.at).toDateString(); days.set(k, (days.get(k) || 0) + 1); }
    const night = [...days.entries()].sort((a, b) => b[1] - a[1])[0];
    const bs = bestSlab();
    const clip = col.clips.slice().sort((a, b) => b.v - a.v)[0];
    const hml = (col.packs.hml || 0) + ((col.boxes || {}).hml || 0);
    return {
      hit: best ? `${best.best.n}, ${money(best.best.p)}` : 'Nobody. Open a pack.',
      brick: brick ? `A ${setByCode(brick.s) ? setByCode(brick.s).short : ''} ${brick.k === 'starter' ? 'deck' : 'pack'}: ${money(brick.cost)} in, ${money(brick.value)} out` : 'No bricks. Suspicious.',
      night: night ? `${night[1]} openings on ${night[0]}` : 'Not yet',
      slab: bs ? `VHG ${bs.sl.g} ${bs.c.n}` : 'No slabs yet',
      homie: hml ? `${hml} Homelands ${hml === 1 ? 'pack' : 'packs'}. HomelandsHomie is crying.` : 'You have not opened Homelands. HomelandsHomie boos.',
      clip: clip ? `“${clip.t}”` : 'No clips yet',
      lyle: `Lyle, for ${col.trades || 0} trades, ${col.snipes || 0} snipes and ${col.moms || 0} calls from his mom.`,
    };
  }
  let awardI = 0;
  function awards(next = false) {
    awardI = next ? awardI + 1 : 0;
    const w = awardWinners();
    const cats = AWARDS.cats;
    if (awardI >= cats.length) {
      modal(`<div class="n19-awards"><p class="n19-aw-k">Streamer awards night ${year()}</p><h2>Thank you and good night</h2><p class="n19-note">“${esc(pick(AWARDS.speech))}”</p>
        <ul>${cats.map(([n, k]) => `<li><b>${esc(n)}</b><span>${esc(w[k])}</span></li>`).join('')}</ul></div><div class="row"><button type="button" class="primary" data-n19="close">Leave the red carpet</button></div>`, 'awards');
      return;
    }
    const [name, key] = cats[awardI];
    modal(`<div class="n19-awards"><p class="n19-aw-k">Streamer awards night ${year()} · ${awardI + 1} of ${cats.length}</p>${awardI === 0 ? `<p>${esc(AWARDS.host)}</p>` : ''}
      <p class="n19-aw-cat">And the award for <b>${esc(name)}</b> goes to…</p><p class="n19-aw-win">${esc(w[key])}</p></div>
      <div class="row"><button type="button" class="primary" data-n19="awardnext">${awardI + 1 < cats.length ? 'Next award' : 'Closing speech'}</button></div>`, 'awards');
  }

  // =====================================================================================
  // CHARACTERS: Lyle's mom, Lyle's birthday, the rival in the feed
  // =====================================================================================
  async function maybeMom(fn, force = false) {
    if (!force && (ctx.calm() || Math.random() > 0.3)) { fn(); return; }
    const col = C();
    col.moms = (col.moms || 0) + 1;
    ctx.save();
    const my = modal(`<h2>${esc(pick(MOM.call))}</h2><ol class="n19-calls" id="n19-calls" aria-live="polite"></ol><div class="row" id="n19-mombtn"></div>`, 'mom');
    for (const [who, line] of MOM.talk.slice().sort(() => Math.random() - 0.5).slice(0, 3)) {
      await wait(900); if (my !== token) { fn(); return; }
      const el = $('#n19-calls'); if (el) el.insertAdjacentHTML('beforeend', `<li><b>${esc(who)}</b> (on the phone): ${esc(line)}</li>`);
    }
    await wait(800); if (my !== token) { fn(); return; }
    const el = $('#n19-calls'); if (el) el.insertAdjacentHTML('beforeend', `<li><b>Lyle</b>: ${esc(pick(MOM.back))}</li>`);
    momThen = fn;
    const b = $('#n19-mombtn'); if (b) b.innerHTML = '<button type="button" class="primary" data-n19="momdone">Back to the trade</button>';
  }
  let momThen = null;
  function partyHTML() {
    if (!isLyleBirthday()) return '';
    const col = C();
    const went = col.party === year();
    return `<div class="n19-party"><b>🎂 ${esc(PARTY.invite)}</b>${went ? '<p class="src">You went. Your ears are still ringing from the karaoke.</p>' : '<button type="button" class="ghost" data-n19="party">Go to the party</button>'}</div>`;
  }
  async function party() {
    const col = C();
    if (col.party === year()) return;
    const my = modal(`<h2>Lyle's birthday party</h2><ol class="n19-calls" id="n19-calls" aria-live="polite"></ol><div class="row" id="n19-partybtn"></div>`, 'party');
    for (const line of PARTY.events.slice().sort(() => Math.random() - 0.5).slice(0, 5)) {
      await wait(1100); if (my !== token) return;
      const el = $('#n19-calls'); if (el) { el.insertAdjacentHTML('beforeend', `<li>${esc(line)}</li>`); el.scrollTop = el.scrollHeight; }
    }
    col.party = year();
    ctx.save();
    const gift = giftCard();
    const b = $('#n19-partybtn');
    if (b) b.innerHTML = gift ? `<button type="button" class="primary" data-n19="gift" data-id="${esc(gift.id)}">Give Lyle a spare ${esc(gift.n)}</button><button type="button" class="ghost" data-n19="close">Sneak out</button>` : '<button type="button" class="primary" data-n19="close">Sneak out</button>';
  }
  function giftCard() {
    const col = C();
    let best = null;
    for (const [id, n] of Object.entries(col.cards)) {
      if (n < 2 || (col.prot || {})[id]) continue;
      const c = ctx.cardIndex.get(id);
      if (c && !isBasicLand(c) && priceOf(c) < 50 && (!best || priceOf(c) > priceOf(best))) best = c;
    }
    return best;
  }
  function giveGift(id) {
    const col = C();
    if ((col.cards[id] || 0) < 2) return;
    col.cards[id]--;
    saved();
    const c = ctx.cardIndex.get(id);
    modal(`<h2>Happy birthday, Lyle</h2><p>${esc(pick(PARTY.gift))}</p><p class="src">Lyle has your spare ${esc(c ? c.n : 'card')} now.</p><div class="row"><button type="button" class="primary" data-n19="close">Go home</button></div>`, 'party');
    if (ctx.view() === 'shop') ctx.renderShop();
  }
  // posts from the rival and the verified whales in Hearsay
  const WHALE_ACCTS = { 'Binder Baron': ['binderbaron', '#8a6420'], 'Old School Archive': ['oldschoolarchive', '#2a4a6a'], 'Sealed Vault Weekly': ['sealedvaultwk', '#5a2a4a'] };
  const WHALE_POSTS = [
    'Just moved {name} into the climate-controlled room. It has its own room now.', 'Bought another sealed box of {set}. For the archive. Not opening it. Ever.',
    'Reminder: {name} in a VHG 9 is a retirement plan. Not financial advice. It is cardboard advice.', 'Our {set} binder is complete again. Somebody borrowed a Plains.',
    'Asked to see {name} in person. Said no. Politely.', 'Weekly market note: {set} is up, {name} is up, our mood is up.',
  ];
  function feedPost() {
    if (Math.random() > 0.35) return null;
    const p = pool();
    if (!p.length) return null;
    const rares = p.filter(([c]) => c.r === 'rare' && !isBasicLand(c) && c.p > 50);
    if (Math.random() < 0.45) {
      const t = rivalBrag(p, Math.random, C().title || 'you');
      return t ? { who: { n: RIVAL.name, h: RIVAL.handle, c: RIVAL.c }, html: esc(t), t: Date.now() } : null;
    }
    const name = pick(Object.keys(WHALE_ACCTS));
    const [c, , short] = pick(rares.length ? rares : p);
    return { who: { n: name, h: WHALE_ACCTS[name][0], c: WHALE_ACCTS[name][1] }, html: esc(fillName(pick(WHALE_POSTS), { name: c.n, set: short })), t: Date.now() };
  }
  const verified = (n) => (WHALES.includes(n) ? '<span class="fd-ver" title="Verified">✓</span>' : '');
  function renderTrending() {
    const el = $('#fd-trend');
    if (!el) return;
    const extra = [];
    if (C().clips.length) extra.push('#ClipOfTheDay');
    el.innerHTML = `<p class="fd-tr-h">Trending in old cardboard</p><ol>${trending(dayIndex(), extra).map((x, i) => `<li><span>${i + 1} · Trending</span><b>${esc(x.t)}</b><small>${x.n.toLocaleString('en-US')} posts</small></li>`).join('')}</ol>`;
  }

  // =====================================================================================
  // one click handler for everything above
  // =====================================================================================
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-n19]');
    if (!b || b.tagName === 'INPUT') return;
    const a = b.dataset.n19, id = b.dataset.id;
    switch (a) {
      case 'close': shut(); break;
      case 'shoptab': shopTab = b.dataset.k; ctx.renderShop(); break;
      case 'haggle': doHaggle(b.dataset.k, Number(b.dataset.p)); break;
      case 'showbuy': buyShow(b.dataset.k, Number(b.dataset.p)); break;
      case 'sign': {
        const col = C();
        const c = ctx.cardIndex.get(id);
        if (!c || ((col.signed || {})[id] || 0) >= (col.cards[id] || 0)) break;
        const go = () => { if (!pay(SIGN_FEE, go)) return; col.signed[id] = (col.signed[id] || 0) + 1; bump('signed'); saved(); toast(`${c.a} signed your ${c.n} in silver marker.`); ctx.renderShop(); };
        go();
        break;
      }
      case 'garagebuy': buyGarage(); break;
      case 'garageagain': if (garageLast) showHaul('Your shoebox', garageLast.box, garageLast.cards, '', garageLast.price); break;
      case 'estatebuy': buyEstate(id); break;
      case 'bulkdig': digBulk(); break;
      case 'fleabuy': buyFlea(id); break;
      case 'auclist': askConfirm('List this slab at the auction house? It sells to the highest bidder, and the house keeps 10%.', 'List it', () => listSlab(id)); break;
      case 'never': neverArrived(); break;
      case 'neverproof': modal(`<h2>Proof sent</h2><p>${esc(pick(NEVER.proof))}</p><p class="n19-mailtext">${esc(pick(NEVER.found))}</p><div class="row"><button type="button" class="primary" data-n19="close">Phew</button></div>`); break;
      case 'neverrefund': { const v = Number(b.dataset.v) || 0; spendOther(C(), v); saved(); modal(`<h2>Refunded</h2><p>${esc(pick(NEVER.refund))}</p><div class="row"><button type="button" class="primary" data-n19="close">Okay</button></div>`); break; }
      case 'lotbid': bidLot(id); break;
      case 'lotraise': lotRaise(); break;
      case 'lotdrop': if (lotState.l) { lotDone.set(lotState.l.id, 'You dropped out.'); shut(); if (ctx.view() === 'shop') ctx.renderShop(); } break;
      case 'fbb': openFbb(b.dataset.l); break;
      case 'ced': askConfirm(`Open a Collector's Edition box for ${money(setByCode('ced').boxSealed.usd, false)} of play money? You get one of every card.`, 'Open it', openCed); break;
      case 'cedbinder': ctx.showBinder('ced'); shut(); break;
      case 'advent': openAdvent(Number(b.dataset.d)); break;
      case 'stocking': openStocking(); break;
      case 'grail': toggleList('grails', id, b.closest('.n19-zoombtns') ? b : null); if (ctx.view() === 'room') ctx.renderRoom(); break;
      case 'trade': toggleList('trade', id, b.closest('.n19-zoombtns') ? b : null); if (ctx.view() === 'room') ctx.renderRoom(); break;
      case 'deck': addDeck(id, b); break;
      case 'deckout': { const col = C(); const i = col.deck.lastIndexOf(id); if (i >= 0) { col.deck.splice(i, 1); saved(); ctx.renderRoom(); } break; }
      case 'shoo': { catAway = Math.random() < 0.5; catLine = pick(CAT.shoo); toast(catLine); if (!catAway) catLine = pick(CAT.lines); ctx.renderBinder(); break; }
      case 'cat': { const col = C(); col.decor.cat = 1; bump('cat'); saved(); toast(`${CAT.name} walks in and sits on the nearest binder.`); ctx.checkBadges(0, true); ctx.renderRoom(); break; }
      case 'theme': setTheme(b.dataset.k); break;
      case 'furn': buyFurn(id); break;
      case 'guest': maybeGuest(true); ctx.renderRoom(); break;
      case 'appraise': appraise(); break;
      case 'barry': sellBarry(); break;
      case 'brag': brag(id); break;
      case 'cert': certificate(b.dataset.code); break;
      case 'print': window.print(); break;
      case 'quill': toast(`Quill: ${pick(RIVAL.chatLines)}`); break;
      case 'tv': tvInterview(id); break;
      case 'tvans': if (tvState) { const [q, ans] = NEWS_TV.qs[tvState.i]; tvState.said.push([q, ans[Number(b.dataset.i)]]); tvState.i++; tvStep(); } break;
      case 'awards': awards(); break;
      case 'awardnext': awards(true); break;
      case 'momdone': { const fn = momThen; momThen = null; shut(); if (fn) fn(); break; }
      case 'party': party(); break;
      case 'gift': giveGift(id); break;
      default: break;
    }
  });
  document.addEventListener('change', (e) => {
    const b = e.target.closest('[data-n19="holiday"]');
    if (!b) return;
    C().decor.holiday = b.checked ? 1 : 0;
    ctx.save();
    ctx.renderRoom();
  });
  // now and then the cat comes back
  setInterval(() => { if (catAway && Math.random() < 0.5) { catAway = false; catLine = ''; } }, 60000);

  return {
    shopTab: () => shopTab, shopTabsHTML, shopPane, renderPacks, zoomInfo, zoomButtons, catHTML, ROOM_TABS, roomHTML,
    partyHTML, maybeMom, onPull, afterStage, onClip, feedPost, verified, renderTrending, worthNow, modal, shut,
    signedMark: (id) => ((C().signed || {})[id] ? '<span class="pk-sig" title="Signed by the artist">✍</span>' : ''),
    test: { listSlab, bidLot, lotRaise, openFbb, openCed, openAdvent, setShopTab: (k) => { shopTab = k; }, momForce: (fn) => maybeMom(fn, true), party, appraise, awards, pressQueue: (q) => { pressQueue = q; } },
  };
}
