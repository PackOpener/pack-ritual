import {
  SETS, setByCode, ripPoints, normalizeCard, imageUrl, sortByNumber, buildPack, buildStarter, isBasicLand,
  loadCollection, saveCollection, emptyCollection, sanitizeCollection, addPack, addStarter, setProgress, colorKey,
  sumValue, collectionValue, money, priceText, EUR_USD, spentAtSealed, starterOrder,
  buildBox, openBox, addBoxPack, packSize, adjustEuroPrices, bankBalance, buylistPrice, sellCopies,
  VHG, slabValue, slabBuyPrice, sendToVHG, sellSlab, SLAB_BOX, BADGES, awardBadges,
  CURRENCIES, RATES_FALLBACK, setCurrency, currency, currencyForLocale, rateNote, PRICE_REF_NOTE, EURO_SCALE_CAP,
  SHOP, setShopPercent, rollResealed, buildJunk, addResealed, refundResealed, badgeText, RULEBOOK,
  MARKET, marketDay, marketNews, applyMarket, setMood, setChange, makeRng,
  MISPRINTS, misprintKind, rollMisprint, misprintPack, misprintValue, sellMisprint, packWeight,
  TIERS, TIER_IDS, tierFee, crackSlab, SHADY, shadyOffer, buyShady, customsFee, payCustoms,
  historyEntry, addHistory, historyStats, HISTORY_MAX,
  PLAY_MONEY, giveMoney, vaultValue, vaultCount, vaultAdd, vaultTake, temptation, temptationText,
  PROTECT, NOTE_MAX, toggleWish, setNote, setProtect, pullRate, oddsText, RARITY_ORDER,
  markFirst, toggleShow, SHOW_MAX, TITLE_MAX, COVERS, newMilestones, dayNumber, atticReady, atticSet, PACK_SETS,
} from './core.js?v=75';
import { fbbCount } from './r19.js?v=75';
import { installR19 } from './r19ui.js?v=75';
import { installR20 } from './r20ui.js?v=75';
import { createStream } from './stream.js?v=75';
import { L, TICKER, GUIDE, FEED, FEED_NEWS, FEED_PEOPLE, FEED_PRICES, WISH, FORUM, FORUM_USERS, FORUM_BOARD, LYLE } from './chatlines.js?v=75';
import { SNIFF, ATTIC, MILESTONE, MAIL, VISITORS, VISIT, COTD, HEARSAY_REPLIES, BOARDS, SWAP, HAUL, SHOW_CHAT, DEFAULT_TITLE } from './extras.js?v=75';
L.wish = WISH;

{
  // ---------- small helpers ----------
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  const esc = (s) => String(s).replace(/[&<>"']/g, (ch) => ESC[ch]);
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const store = (() => {
    try {
      const k = '__pr_test__';
      window.localStorage.setItem(k, '1');
      window.localStorage.removeItem(k);
      return window.localStorage;
    } catch {
      const m = new Map();
      return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)), removeItem: (k) => m.delete(k) };
    }
  })();

  const API = 'https://api.scryfall.com';
  const SET_KEY = (code) => `packritual:set:${code}:v4`; // v4: US and euro prices, so euro-only prices can be scaled
  const PREFS_KEY = 'packritual:prefs:v1';
  const MAX_AGE = 1000 * 60 * 60 * 24; // refetch daily so card prices stay current
  const COLOR_KEYS = [
    ['W', 'White', '#f4eed2'], ['U', 'Blue', '#5b93dd'], ['B', 'Black', '#8d8378'], ['R', 'Red', '#e0604a'],
    ['G', 'Green', '#4fa766'], ['M', 'Multicolour', '#d8b46a'], ['A', 'Artifact', '#b3bac1'], ['L', 'Land', '#b48a5f'],
  ];

  // Card lists cached before prices were added are no longer used.
  for (const sc of SETS.map((x) => x.code)) { for (const v of ['v1', 'v2', 'v3']) { try { store.removeItem(`packritual:set:${sc}:${v}`); } catch { /* ignore */ } } }
  let col = loadCollection(store);
  const binder = { set: 'lea', q: '', owned: 'all', rarity: '', colors: new Set(), layout: 'pages', page: -1, sort: 'number', artist: '', artistPage: '' };
  const slabView = { box: -1 };
  // when each set's card prices were fetched, and the factor its euro-only prices were scaled by
  const priceAt = new Map();
  const euroK = new Map();
  const cardIndex = new Map();
  const cardSetOf = new Map(); // card id to its set code
  let turnDir = 0;
  let lastSpread = null; // the pages shown last, so a turn can flip the old page over
  const prefs = { packValue: false, binderValue: false, shelf: 'packs', market: true, feed: true, mode: 1, modeSeen: false };
  // The four modes: 1 Simple (packs and the binder), 2 Collector (money, slabs, the shop),
  // 3 Streamer (the stream and its chat, the feed) and 4 Full (the town and everything else).
  const lvl = () => prefs.mode || 1;
  const packVal = () => prefs.packValue && lvl() >= 2;
  const binderVal = () => prefs.binderValue && lvl() >= 2;
  const setCache = new Map();
  // Alpha and Beta have black borders, so their card corners are drawn black too
  const blackIds = new Set();
  const bk = (c) => (c && blackIds.has(c.id) ? ' bk' : '') + (c && cardSetOf.get(c.id) === 'ced' ? ' sq' : '');
  const setLoads = new Map();
  let forceReseal = false; // tests can force the next pack or deck to be resealed
  let forceMisprint = null, forceCustoms = null, calm = false; // calm: tests turn off the random surprises // and the next misprint, or customs on the next box

  // ---------- card data from Scryfall ----------
  async function fetchSetFromScryfall(code, onProgress) {
    let url = `${API}/cards/search?q=${encodeURIComponent('e:' + code)}&unique=prints&order=set`;
    const out = [];
    for (let page = 0; url && page < 12; page++) {
      const res = await fetch(url, { headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error(`Scryfall answered ${res.status}`);
      const json = await res.json();
      for (const c of json.data || []) out.push(normalizeCard(c));
      if (onProgress) onProgress(out.length, json.total_cards || out.length);
      url = json.has_more && typeof json.next_page === 'string' && json.next_page.startsWith(API + '/') ? json.next_page : null;
      if (url) await sleep(120); // Scryfall asks for a short pause between requests
    }
    if (!out.length) throw new Error('No cards came back');
    return out;
  }

  function loadSet(code, onProgress) {
    if (setCache.has(code)) return Promise.resolve(setCache.get(code));
    if (setLoads.has(code)) return setLoads.get(code);
    const finish = (cards, t) => {
      const adj = adjustEuroPrices(cards);
      const sorted = applyMarket(sortByNumber(adj.cards), code, marketDay());
      euroK.set(code, adj.k);
      priceAt.set(code, t || Date.now());
      for (const c of sorted) { cardIndex.set(c.id, c); cardSetOf.set(c.id, code); }
      if ((setByCode(code) || {}).black) for (const c of sorted) blackIds.add(c.id);
      setCache.set(code, sorted);
      setTimeout(pinCotd, 0);
      return sorted;
    };
    const p = (async () => {
      let cached = null;
      try { cached = JSON.parse(store.getItem(SET_KEY(code)) || 'null'); } catch { cached = null; }
      const usable = cached && Array.isArray(cached.cards) && cached.cards.length > 50;
      if (usable && Date.now() - cached.t < MAX_AGE) return finish(cached.cards, cached.t);
      try {
        const cards = await fetchSetFromScryfall(code, onProgress);
        try { store.setItem(SET_KEY(code), JSON.stringify({ t: Date.now(), cards })); } catch { /* storage full: keep in memory */ }
        return finish(cards, Date.now());
      } catch (err) {
        if (usable) return finish(cached.cards, cached.t);
        throw err;
      }
    })();
    setLoads.set(code, p);
    p.then(() => { setLoads.delete(code); onSetLoaded(code); }, () => setLoads.delete(code));
    return p;
  }

  function preload(url, ms = 15000) {
    return new Promise((resolve) => {
      if (!url) return resolve(false);
      const img = new Image();
      let done = false;
      const fin = (ok) => { if (!done) { done = true; resolve(ok); } };
      img.onload = () => fin(true);
      img.onerror = () => fin(false);
      setTimeout(() => fin(false), ms);
      img.src = url;
    });
  }

  // ---------- exchange rates ----------
  // Prices are kept in US dollars and shown in the currency picked. The day's rates come
  // from the European Central Bank (via Frankfurter), with a second free source if that
  // fails, and a built-in table if both do. They're kept for a day.
  const RATES_KEY = 'packritual:rates:v1';
  let rates = RATES_FALLBACK;
  try {
    const c = JSON.parse(store.getItem(RATES_KEY) || 'null');
    if (c && c.rates && c.rates.CAD > 0 && c.on) rates = c;
  } catch { /* use the built-in table */ }
  async function fetchRates() {
    const tries = [
      async () => {
        const res = await fetch('https://api.frankfurter.dev/v1/latest?base=USD');
        if (!res.ok) throw new Error(String(res.status));
        const j = await res.json();
        return { on: String(j.date), src: 'European Central Bank', rates: j.rates };
      },
      async () => {
        const res = await fetch('https://open.er-api.com/v6/latest/USD');
        if (!res.ok) throw new Error(String(res.status));
        const j = await res.json();
        if (j.result !== 'success') throw new Error('no rates');
        return { on: new Date(j.time_last_update_unix * 1000).toISOString().slice(0, 10), src: 'ExchangeRate-API', rates: j.rates };
      },
    ];
    for (const t of tries) {
      try {
        const r = await t();
        const clean = {};
        for (const [code] of CURRENCIES) { const v = Number(r.rates[code]); if (v > 0) clean[code] = v; }
        if (!(clean.CAD > 0 && clean.EUR > 0) || !/^\d{4}-\d\d-\d\d$/.test(r.on)) continue;
        return { on: r.on, src: r.src, rates: clean, t: Date.now() };
      } catch { /* try the next source */ }
    }
    return null;
  }
  async function refreshRates() {
    if (rates.t && Date.now() - rates.t < MAX_AGE) return;
    const r = await fetchRates();
    if (!r) return;
    rates = r;
    try { store.setItem(RATES_KEY, JSON.stringify(r)); } catch { /* ignore */ }
    if (currency().code !== 'USD') applyCurrency(currency().code, false);
  }

  // ---------- junk for resealed packs ----------
  // A page of recent bulk: tokens, basic lands and cheap commons from the last few years.
  const JUNK_KEY = 'packritual:junk:v1';
  let junkPile = null;
  async function loadJunk() {
    if (junkPile) return junkPile;
    try {
      const c = JSON.parse(store.getItem(JUNK_KEY) || 'null');
      if (c && Array.isArray(c.cards) && c.cards.length > 30 && Date.now() - c.t < MAX_AGE * 7) return (junkPile = c.cards);
    } catch { /* fetch it */ }
    try {
      const q = '(t:token or t:basic or (r:c usd<0.1)) year>=2021 -is:digital';
      const page = 1 + Math.floor(Math.random() * 8);
      const res = await fetch(`${API}/cards/search?q=${encodeURIComponent(q)}&order=released&dir=desc&unique=cards&page=${page}`, { headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error(String(res.status));
      const json = await res.json();
      const cards = (json.data || []).map(normalizeCard).filter((c) => c.img);
      if (cards.length < 30) throw new Error('too few');
      junkPile = cards;
      try { store.setItem(JUNK_KEY, JSON.stringify({ t: Date.now(), cards })); } catch { /* keep in memory */ }
      return cards;
    } catch {
      return [];
    }
  }

  // ---------- shared UI ----------

  // A pack is a photo of the real sealed wrapper, cut in two along a ragged rip line:
  // the strip above the line flies off when the pack is torn open.
  const ripCache = new Map();
  function rip(set) {
    if (!ripCache.has(set.code)) {
      const pts = ripPoints(set);
      const line = pts.map(([x, y]) => `${x}% ${y}%`);
      const back = [...line].reverse();
      ripCache.set(set.code, {
        top: `polygon(0% 0%, 100% 0%, ${back.join(', ')})`,
        body: `polygon(${line.join(', ')}, 100% 100%, 0% 100%)`,
        path: 'M' + pts.map(([x, y]) => `${x} ${y}`).join(' L'),
      });
    }
    return ripCache.get(set.code);
  }

  function packHTML(set, extra = '') {
    const cut = rip(set);
    const ph = photoFor(set);
    const style = `--ar:${ph.ar.toFixed(4)};--tear:${(set.tear * 100).toFixed(1)}%;--photo:url('${ph.src}')`;
    return `<div class="pack ${set.theme}${set.drawn ? ' drawn' : ''}${badPhotos.has(ph.src) ? ' nophoto' : ''}" data-set="${set.code}" style="${style}" role="img" aria-label="Sealed ${esc(set.name)} booster pack">
      <div class="seg-top" style="clip-path:${cut.top}"></div>
      <div class="seg-body" style="clip-path:${cut.body}"></div>
      <div class="no-photo-label">${esc(set.short)}<small>Booster pack</small></div>
      <div class="shine"></div>
      <svg class="rip" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path class="rip-halo" d="${cut.path}" vector-effect="non-scaling-stroke"/>
        <path class="rip-guide" d="${cut.path}" pathLength="100" vector-effect="non-scaling-stroke"/>
        <path class="rip-cut" d="${cut.path}" pathLength="100" vector-effect="non-scaling-stroke"/>
      </svg>${extra}
    </div>`;
  }

  // A starter deck is a box drawn in 3D: the printed front, the Magic logo down the
  // side, a lid that flips open, all under cellophane with a gold tear strip just
  // above the Magic logo. The deck inside has its own cellophane.
  // A booster box is drawn after the real 1993 display box: a long low box in the
  // brown of the card back (gold for Revised), the Magic logo and Booster Pack on the front
  // between Fireball and Obsianus Golem, the pack count down the side, and on the lid the
  // card back in a window between two more paintings: Serra Angel, and Crusade on the
  // Alpha, Beta and Unlimited boxes or Pirate Ship on Revised. Shrink-wrapped, cut along the top.
  const CELLO_CUT = 'M0 7 L12 7.4 L25 6.6 L38 7.3 L50 6.7 L63 7.4 L76 6.6 L88 7.2 L100 6.8';
  const ART = {
    fireball: 'https://cards.scryfall.io/art_crop/front/a/2/a285ab2e-836e-45b0-894e-574f733cf3db.jpg?1783948625',
    golem: 'https://cards.scryfall.io/art_crop/front/e/9/e9ed6669-e340-46d5-906b-e24e76464e75.jpg?1783948600',
    serra: 'https://cards.scryfall.io/art_crop/front/5/6/5669f9c8-2e94-47e2-a551-7efff317fb34.jpg?1783948647',
    crusade: 'https://cards.scryfall.io/art_crop/front/2/d/2d5fbd9d-48bf-4600-8ca4-2ce2ca48128e.jpg?1783948653',
    ship: 'https://cards.scryfall.io/art_crop/front/9/2/925ce0a7-ae09-4220-9e67-314dbc231c94.jpg?1783948641',
    side: 'https://cards.scryfall.io/art_crop/front/a/2/a231e0b8-b3e3-4f4a-8baa-c56626b01685.jpg?1783948647',
  };
  // Expansion boxes use paintings from their own set.
  const BOX_ART = {
    arn: ['Serendib Efreet', 'City of Brass', 'Bazaar of Baghdad', 'Library of Alexandria'],
    atq: ['Su-Chi', "Mishra's Factory", 'Candelabra of Tawnos', "Urza's Mine"],
    leg: ['Moat', 'The Abyss', 'Mirror Universe', 'Nicol Bolas'],
    drk: ['Preacher', 'Blood Moon', 'City of Shadows', 'Elves of Deep Shadow'],
    fem: ['Order of the Ebon Hand', 'Thallid', 'Goblin Grenade', 'Icatian Javelineers'],
    hml: ['Autumn Willow', 'Serra Aviary', "Ihsan's Shade", "Feroz's Ban"],
  };
  // A painting from a set by card name: from the loaded card list when there is one,
  // otherwise Scryfall's own image link for that name.
  function artUrl(set, name) {
    const cards = setCache.get(set.code);
    const c = cards && cards.find((x) => x.n === name);
    if (c) return imageUrl(c, 'art_crop');
    return `${API}/cards/named?exact=${encodeURIComponent(name)}&set=${set.code}&format=image&version=art_crop`;
  }
  function boxArt(set) {
    if (set.drawn) {
      const [a, b, c, d] = BOX_ART[set.code] || [set.art, set.art, set.art, set.art];
      return { left: artUrl(set, a), right: artUrl(set, b), lidL: artUrl(set, c), lidR: artUrl(set, d), side: artUrl(set, set.art) };
    }
    return { left: ART.fireball, right: ART.golem, lidL: ART.serra, lidR: set.code === '3ed' ? ART.ship : ART.crusade, side: ART.side };
  }
  function displayPrint(set) {
    if (set.drawn) return { ed: `<small class="bx-ed">${esc(set.name)} Expansion Set</small>`, code: set.woc ? `<small class="bx-code">${set.woc}</small>` : '', lines: '<span>New cards to add to your Magic: The Gathering decks</span>', drawn: true };
    const early = set.code === 'lea' || set.code === 'leb';
    return {
      ed: early ? '' : `<small class="bx-ed">${esc(set.edition)}</small>`,
      code: early ? '<small class="bx-code">WOC6500</small>' : set.code === '3ed' ? '<small class="bx-code">WOC6700</small>' : '',
      lines: early ? '<span>Each player must have a deck</span><span>Collect all 300 cards</span>' : '<span>Each player must have a deck</span>',
    };
  }
  function boxHTML(set, extra = '', display = false) {
    const ph = photoFor(set);
    const tint = display && set.drawn ? `--c1:${set.bg[0]};--c2:${set.bg[1]};--bink:${set.ink};` : '';
    const open = `<div class="sbox ${display ? 'dbox ' : ''}${display && set.drawn ? 'drawn ' : ''}${display && set.light ? 'light ' : ''}${set.theme}" data-set="${set.code}" style="${tint}${display ? '' : `--front:url('${set.box}');`}--pack:url('${ph.src}')" role="img" aria-label="Sealed ${esc(set.name)} ${display ? 'booster box' : 'starter deck'}">`;
    if (!display) {
      return `${open}
      <div class="sbox-3d">
        <div class="face back"></div>
        <div class="deck"><div class="d-front"><i class="d-cello"></i></div><div class="d-top"></div></div>
        <div class="face side plate"></div><div class="face top plate"></div><div class="face front plate"></div>
        <div class="face side"><div class="side-logo"><b>Magic</b><span>The Gathering</span></div><i class="strip"></i><div class="cello"></div></div>
        <div class="face top"><div class="cello"></div></div>
        <div class="face front"><div class="cello"></div><i class="strip"></i>${extra}</div>
      </div>
    </div>`;
    }
    const p = displayPrint(set);
    const art = boxArt(set);
    const early = set.code === 'lea' || set.code === 'leb';
    return `${open}
      <div class="sbox-3d">
        <div class="face back"></div>
        <div class="deck"><div class="d-front"></div><div class="d-top"></div></div>
        <div class="face side plate"></div><div class="face top plate"></div><div class="face front plate"></div>
        <div class="face side"><div class="bx bx-side">
          <div class="bx-sidetext"><em class="bx-bp">Booster Pack</em>${p.ed}<span>${packSize(set)} cards per pack</span><span>${set.boxPacks} packs per display box</span>${p.code}</div>
          <i class="bx-art" style="--art:url('${art.side}')"></i>
        </div><div class="cello"></div></div>
        <div class="face top"><div class="bx bx-top">
          <i class="bx-art bx-lidl" style="--art:url('${art.lidL}')"></i>
          <i class="bx-art bx-lidr" style="--art:url('${art.lidR}')"></i>
          <div class="bx-col bx-coll"><i class="bx-gg">GG</i><span>A Fantasy Card Game</span><span>Collectible Trading Cards</span></div>
          <div class="bx-window"><i class="bx-cardback"></i></div>
          <div class="bx-col bx-colr"><span>Each player must have a deck</span>${early ? '<span>Collect all 300 cards</span>' : ''}<i class="bx-woc">Wizards<br>of the Coast</i></div>
          <div class="bx-lidlogo"><b class="bx-logo">Magic</b><span class="bx-tg">The Gathering</span></div>
        </div><div class="cello"></div></div>
        <div class="face front"><div class="bx bx-front">
          <i class="bx-art" style="--art:url('${art.left}')"></i>
          <div class="bx-mid"><b class="bx-logo">Magic</b><span class="bx-tg">The Gathering</span>${p.drawn ? '' : '<em class="bx-bp">Booster Pack</em>'}${p.ed}${p.code}<div class="bx-lines">${p.lines}</div></div>
          <i class="bx-art" style="--art:url('${art.right}')"></i>
        </div><div class="cello"></div>
          <svg class="rip" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <path class="rip-halo" d="${CELLO_CUT}" vector-effect="non-scaling-stroke"/>
            <path class="rip-guide" d="${CELLO_CUT}" pathLength="100" vector-effect="non-scaling-stroke"/>
            <path class="rip-cut" d="${CELLO_CUT}" pathLength="100" vector-effect="non-scaling-stroke"/>
          </svg>${extra}
        </div>
      </div>
    </div>`;
  }

  // The rulebook sits in the middle of the deck. Alpha's and Beta's had Bog Wraith on the cover.
  function rulebookHTML(set) {
    const cards = setCache.get(set.code) || [];
    const coverCard = set.rulebook.cover && cards.find((c) => c.n === set.rulebook.cover);
    const art = coverCard ? imageUrl(coverCard, 'art_crop') : '';
    return `<div class="card rulebook" role="img" aria-label="The ${esc(set.short)} rulebook">
      <div class="rb">
        <div class="rb-logo">Magic</div>
        <div class="rb-sub">The Gathering</div>
        <div class="rb-art">${art ? `<img src="${esc(art)}" alt="" draggable="false">` : '<svg viewBox="0 0 40 40" aria-hidden="true"><use href="#sigil"/></svg>'}</div>
        <div class="rb-title">Rulebook</div>
        <div class="rb-ed">${esc(set.edition)}${set.rulebook.pages ? ` · ${set.rulebook.pages} pages` : ''}</div>
      </div>
    </div>`;
  }

  // If a wrapper photo can't load, the pack falls back to a plain labelled wrapper.
  const badPhotos = new Set();
  function photoFor(set) {
    return { src: set.drawn ? `img/packs/${set.code}.svg?v=75` : set.photo, ar: set.ar };
  }
  function checkPhotos() {
    for (const url of new Set(SETS.map((s) => photoFor(s).src))) {
      preload(url).then((ok) => {
        if (ok) return;
        badPhotos.add(url);
        for (const s of SETS.filter((x) => photoFor(x).src === url)) {
          document.querySelectorAll(`.pack[data-set="${s.code}"]`).forEach((el) => el.classList.add('nophoto'));
        }
      });
    }
  }

  function tilt(el, e, strength = 1) {
    const b = el.getBoundingClientRect();
    const x = Math.min(1, Math.max(0, (e.clientX - b.left) / b.width));
    const y = Math.min(1, Math.max(0, (e.clientY - b.top) / b.height));
    el.style.setProperty('--ry', `${((x - 0.5) * 18 * strength).toFixed(2)}deg`);
    el.style.setProperty('--rx', `${((0.5 - y) * 12 * strength).toFixed(2)}deg`);
    el.style.setProperty('--sx', (x * 100).toFixed(1));
    el.style.setProperty('--sy', (y * 100).toFixed(1));
  }
  function untilt(el) {
    for (const p of ['--rx', '--ry', '--sx', '--sy']) el.style.removeProperty(p);
  }

  let toastTimer = 0;
  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2600);
  }

  const deckCount = () => Object.values(col.decks || {}).reduce((a, b) => a + b, 0);
  const boxCount = () => Object.values(col.boxes || {}).reduce((a, b) => a + b, 0);
  function updateTally() {
    const unique = Object.keys(col.cards).length;
    const decks = deckCount();
    const boxes = boxCount();
    const parts = [];
    if (col.opened) parts.push(`<b>${col.opened}</b> ${col.opened === 1 ? 'pack' : 'packs'}`);
    if (decks) parts.push(`<b>${decks}</b> starter ${decks === 1 ? 'deck' : 'decks'}`);
    if (boxes) parts.push(`<b>${boxes}</b> booster ${boxes === 1 ? 'box' : 'boxes'}`);
    const bank = bankBalance(col);
    const bankText = lvl() >= 2 ? ` · Bank <b class="${bank < 0 ? 'neg' : 'pos'}">${bank < 0 ? '−' : ''}${money(Math.abs(bank), false)}</b>` : '';
    $('#tally').innerHTML = parts.length
      ? `${parts.join(' · ')} opened · <b>${unique}</b> different cards${bankText}`
      : `Nothing opened yet${col.sold || col.fees || col.gifts ? bankText : ''}`;
  }

  function progressFor(code) {
    const cards = setCache.get(code);
    return cards ? setProgress(col, cards) : null;
  }

  // ---------- Packs view ----------
  const shelf = $('#shelf');

  const HERO = {
    packs: ['Choose a booster', 'The first printings of Magic and its first expansions, 1993 to 1995. Alpha, Beta, Unlimited, Revised and Legends packs hold 15 cards: 11 commons, 3 uncommons and 1 rare. The other expansions hold 8: 6 commons and 2 from the uncommon sheet, where the rarest cards hide.'],
    starters: ['Choose a starter deck', 'A shrink-wrapped box of 60 cards: 45 commons, 13 uncommons and 2 rares, cut from the same print sheets as the packs, with the rulebook tucked in the middle. Only the four core sets came in starter decks.'],
    boxes: ['Choose a booster box', 'A shrink-wrapped display box of sealed packs, the way shops got them: 36 packs for the core sets and Legends, 60 for the smaller expansions. Open the packs one at a time, or all the rest at once.'],
  };
  const SHELF = {
    packs: { kind: 'pack', noun: 'pack', open: 'Open a pack' },
    starters: { kind: 'starter', noun: 'starter deck', open: 'Open a starter deck' },
    boxes: { kind: 'box', noun: 'booster box', open: 'Open a booster box' },
  };
  function renderShelf() {
    const starters = prefs.shelf !== 'packs';
    const sh = SHELF[prefs.shelf];
    $('#packs-title').textContent = HERO[prefs.shelf][0];
    $('#packs-intro').textContent = HERO[prefs.shelf][1];
    $$('#mode-seg [data-mode]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.mode === prefs.shelf)));
    shelf.classList.toggle('boxes', starters);
    shelf.classList.toggle('displays', prefs.shelf === 'boxes');
    $('.shelf-nav.prev').setAttribute('aria-label', `Previous ${sh.noun}`);
    $('.shelf-nav.next').setAttribute('aria-label', `Next ${sh.noun}`);
    shelf.innerHTML = PACK_SETS.filter((s) => prefs.shelf !== 'starters' || s.starter).map((s) => `
      <div class="slot" data-slot="${s.code}">
        ${prefs.shelf === 'boxes' ? boxHTML(s, '', true) : starters ? boxHTML(s) : packHTML(s)}
        <div class="meta"><strong>${esc(s.short)}</strong><span data-meta></span></div>
        <div class="mini-bar" aria-hidden="true"><i data-bar style="width:0"></i></div>
        <button type="button" class="primary" data-open="${s.code}" data-kind="${sh.kind}">${sh.open}</button>
        ${sh.kind !== 'box' ? `<button type="button" class="link-btn vault-btn need-4" data-vault="${s.code}" data-kind="${sh.kind}">Keep one sealed in the vault</button>` : ''}
      </div>`).join('');
    updateShelfMeta();
  }
  $('#mode-seg').addEventListener('click', (e) => {
    const b = e.target.closest('[data-mode]');
    if (!b || b.dataset.mode === prefs.shelf) return;
    prefs.shelf = b.dataset.mode;
    savePrefs();
    renderShelf();
    shelf.scrollLeft = 0;
  });

  function updateShelfMeta() {
    renderAttic();
    for (const s of SETS) {
      const slot = shelf.querySelector(`[data-slot="${s.code}"]`);
      if (!slot) continue;
      const p = progressFor(s.code);
      const packs = ({ starters: col.decks, boxes: col.boxes, packs: col.packs }[prefs.shelf] || {})[s.code] || 0;
      const opened = packs ? `${packs} opened` : 'Not opened yet';
      slot.querySelector('[data-meta]').textContent = p ? `${p.owned} of ${p.total} collected · ${opened}` : `${s.year} · ${opened}`;
      slot.querySelector('[data-bar]').style.width = p ? `${((p.owned / p.total) * 100).toFixed(1)}%` : '0';
    }
  }

  shelf.addEventListener('click', (e) => {
    const vb = e.target.closest('[data-vault]');
    if (vb) { buyForVault(vb.dataset.vault, vb.dataset.kind); return; }
    const btn = e.target.closest('[data-open]');
    const pack = e.target.closest('.pack, .sbox');
    const code = btn ? btn.dataset.open : pack ? pack.dataset.set : null;
    const kind = btn ? btn.dataset.kind : pack && pack.classList.contains('dbox') ? 'box' : pack && pack.classList.contains('sbox') ? 'starter' : 'pack';
    if (code) openStage(code, kind);
  });
  shelf.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    const pack = e.target.closest('.pack, .sbox');
    if (pack) tilt(pack, e);
  });
  shelf.addEventListener('pointerout', (e) => {
    const pack = e.target.closest('.pack, .sbox');
    if (pack && !pack.contains(e.relatedTarget)) untilt(pack);
  });
  $$('.shelf-nav').forEach((b) => b.addEventListener('click', () => {
    const slot = shelf.querySelector('.slot');
    const step = slot ? slot.getBoundingClientRect().width + 24 : 260;
    shelf.scrollBy({ left: b.classList.contains('next') ? step : -step, behavior: 'smooth' });
  }));

  // ---------- Opening stage ----------
  const stage = $('#stage');
  const inner = $('#stage-inner');
  let run = null;

  // ---------- Value tracking on the opening stage ----------
  const valueToggle = $('#value-toggle');
  const valueBar = $('#value-bar');
  // What the thing being opened sells for sealed: a pack or a starter deck.
  function product(r) {
    if (r.kind === 'box') return { noun: 'booster box', ...r.set.boxSealed };
    return r.kind === 'starter' ? { noun: 'starter deck', ...r.set.starter } : { noun: 'pack', ...r.set.sealed };
  }
  // What the box's opened packs have pulled so far.
  const boxPulled = (b) => sumValue(b.packs.filter((_, i) => b.done[i]).flat()).total;
  const cardsOnly = (list) => list.filter((c) => !c.rulebook);
  function updateValueBar(r = run) {
    valueToggle.checked = prefs.packValue;
    if (!r || !packVal()) { valueBar.hidden = true; valueBar.innerHTML = ''; return; }
    valueBar.hidden = false;
    const set = r.set;
    const pr = product(r);
    if (r.box && (r.phase === 'reveal' || r.phase === 'sealed')) {
      const b = r.box;
      const box = { noun: 'booster box', ...set.boxSealed };
      const c = r.phase === 'reveal' && r.seq[r.idx];
      const sofar = boxPulled(b) - (r.phase === 'reveal' ? sumValue(r.pack).total - sumValue(r.seq.slice(0, r.idx + 1)).total : 0);
      valueBar.innerHTML = `<span>${c ? `This card <b>${priceText(c) || 'no price'}</b>` : `Pack ${r.boxIdx + 1} of ${r.set.boxPacks}`}</span>
        <span>Box so far <b>${money(sofar)}</b> of ${money(box.usd)}</span>`;
    } else if (r.phase === 'box') {
      valueBar.hidden = true;
    } else if (r.phase === 'reveal' && r.seq) {
      const v = sumValue(cardsOnly(r.seq.slice(0, r.idx + 1)));
      const c = r.seq[r.idx];
      valueBar.innerHTML = `<span>${c.rulebook ? 'The rulebook <b>not priced</b>' : `This card <b>${priceText(c) || 'no price'}</b>`}</span>
        <span>Pulled so far <b>${money(v.total)}</b> of ${money(pr.usd)}</span>`;
    } else if (r.phase === 'summary') {
      valueBar.hidden = true;
    } else {
      valueBar.innerHTML = `<span>Sealed ${esc(set.short)} ${pr.noun} <b>${money(pr.usd)}</b></span><span class="src">${esc(pr.src)}, ${esc(dateText(pr.on))}</span>`;
    }
  }
  function agoText(t) {
    const m = Math.round((Date.now() - t) / 60000);
    if (m < 2) return 'just now';
    if (m < 60) return `${m} minutes ago`;
    const h = Math.round(m / 60);
    return h < 24 ? `${h} ${h === 1 ? 'hour' : 'hours'} ago` : 'over a day ago';
  }
  function euroText(code) {
    const k = euroK.get(code) || 1;
    const pct = Math.round(Math.abs(k - 1) * 100);
    return `Prices marked ≈ have no US price, so they are Cardmarket euro prices at 1 EUR = ${EUR_USD.rate} USD${pct ? `, ${k > 1 ? 'raised' : 'lowered'} ${pct}% on the first ${EURO_SCALE_CAP.toLocaleString('en-US')} USD to match US prices for this set` : ''}.`;
  }
  function priceNote(code, cards) {
    const t = priceAt.get(code);
    const ref = cards.some((c) => c.ref);
    const rn = rateNote();
    return `Card prices from Scryfall (TCGplayer market price)${t ? `, updated ${agoText(t)}` : ''}.${cards.some((c) => c.pe) ? ` ${euroText(code)}` : ''}${ref ? ` Black Lotus uses a fixed price from recent sales (${PRICE_REF_NOTE.src}, ${dateText(PRICE_REF_NOTE.on)}).` : ''}${rn ? ` ${rn}` : ''}`;
  }
  function dateText(iso) {
    const d = new Date(iso + 'T12:00:00Z');
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
  }
  // ---------- Streamer mode ----------
  const costOf = (r) => (r.box ? r.set.boxSealed.usd / r.set.boxPacks : product(r).usd);
  let r19fast = false;
  const r19 = installR19({
    $, $$, esc, toast: (m) => toast(m), askConfirm: (...a) => askConfirm(...a), getCol: () => col,
    save: () => { saveCollection(store, col); updateTally(); },
    setCache, cardIndex, cardSetOf, loadSet: (c) => loadSet(c), loadOwnedSets: (fn) => loadOwnedSets(fn),
    showMoneyStore: (n, fn) => showMoneyStore(n, fn), checkBadges: (b, q) => checkBadges(b, q), feedPush: (o) => feedPush(o), FEED_NEWS,
    renderShop: () => { if (view === 'shop') renderShop(); }, renderRoom: () => { if (view === 'room') renderRoom(); }, renderBinder: () => { if (view === 'binder') renderBinder(); },
    view: () => view, shelfMode: () => prefs.shelf, progressFor: (c) => progressFor(c), BADGES, badgeText,
    slabHTML: (a, b, c, d) => slabHTML(a, b, c, d), cardHTML: (a, b) => cardHTML(a, b), shortDate: (t) => shortDate(t),
    calm: () => calm, fast: () => r19fast, zoomDirty: () => { zoomDirty = true; },
    showBinder: (code) => { binder.set = code; binder.page = -1; if (location.hash === '#binder') renderBinder(); else location.hash = '#binder'; },
    openFree: (code, label, done) => { freeNext = { label, done }; openStage(code, 'pack'); },
  });
  const r20 = installR20({
    $, esc, toast: (m) => toast(m), getCol: () => col,
    save: () => { saveCollection(store, col); updateTally(); },
    setCache, cardIndex, cardSetOf, loadSet: (c) => loadSet(c), loadOwnedSets: (fn) => loadOwnedSets(fn),
    showMoneyStore: (n, fn) => showMoneyStore(n, fn), checkBadges: (b, q) => checkBadges(b, q), feedPush: (o) => feedPush(o),
    renderRoom: () => { if (view === 'room') renderRoom(); }, view: () => view,
  });
  const stream = createStream({
    stage, inner, store, money, esc, isBasicLand,
    valueOf: (c) => (typeof c.p === 'number' ? c.p : 0),
    // the rares of the set on screen, dearest first, to pick a grail from
    rares: async () => {
      if (!run) return [];
      const cards = await loadSet(run.set.code);
      const seen = new Set();
      return cards.filter((c) => c.r === 'rare' && !isBasicLand(c)).sort((a, b) => (b.p || 0) - (a.p || 0))
        .map((c) => c.n).filter((n) => !seen.has(n) && seen.add(n));
    },
    // the chat poll voted to open another: press the button that does it
    onMore: () => { const b = $('#again') || $('#box-next'); if (b) b.click(); },
    memory: () => memory(),
    // chat for grading, mail day and sellers goes to the side panel of the zoom view
    miniTarget: (b) => {
      if (b.closest && b.closest('#zoom')) { $('#zoom').classList.add('chatting'); return $('#zoom-chat'); }
      if (!stage.hidden && stage.querySelector('.st-log')) return stage.querySelector('.st-log');
      return b;
    },
    onChange: () => syncStreamControls(),
    onPick: (code) => openStage(code, 'pack'),
    pickSets: () => PACK_SETS,
    onClip: (o) => r19.onClip(o),
  });
  const streamToggle = $('#stream-toggle');
  const zoomStreamToggle = $('#zoom-stream-toggle');
  function syncStreamControls() {
    streamToggle.checked = stream.on;
    zoomStreamToggle.checked = stream.on;
    document.querySelectorAll('.zoom-stream .st-size button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.size === stream.size)));
    if (!stream.on) { $('#zoom').classList.remove('chatting'); $('#zoom-chat').innerHTML = ''; }
  }
  syncStreamControls();
  streamToggle.addEventListener('change', () => stream.setOn(streamToggle.checked));
  zoomStreamToggle.addEventListener('change', () => stream.setOn(zoomStreamToggle.checked));
  document.querySelectorAll('.zoom-stream .st-size button').forEach((b) => b.addEventListener('click', () => stream.setSize(b.dataset.size)));
  // the stream switch shows in the zoom view for slabs, grading, mail and sellers
  new MutationObserver(() => { $('#zoom').classList.toggle('chatty', !!$('#zoom-card .mini-chat, #zoom-card .slab, #zoom-card #zoom-vhg, #zoom-card .mail')); }).observe($('#zoom-card'), { childList: true });

  valueToggle.addEventListener('change', () => {
    prefs.packValue = valueToggle.checked;
    savePrefs();
    updateValueBar();
    if (run && run.phase === 'summary') showSummary(run);
    if (run && run.phase === 'box') showBox(run);
  });

  let atticNext = false;
  let freeNext = null; // a free pack from the advent calendar or the stocking
  function openStage(code, kind = 'pack', fromBox = null, fromVault = false) {
    const set = setByCode(code);
    if (!set) return;
    const attic = atticNext && kind === 'pack' && !fromBox && !fromVault && atticReady(col);
    atticNext = false;
    const free = !attic && freeNext && kind === 'pack' && !fromBox && !fromVault ? freeNext : null;
    freeNext = null;
    if (fromVault && !((col.vault || {})[kind === 'starter' ? 'decks' : 'packs'] || {})[code]) return;
    if (run && run.kind === 'box' && run !== fromBox) finishBox(run);
    const starter = kind === 'starter';
    const boxed = kind === 'box';
    const r = { set, kind: boxed ? 'box' : starter ? 'starter' : 'pack', size: starter ? 'normal' : 'large', pack: null, seq: null, ready: false, torn: false, idx: 0, fresh: null, loaded: 0, total: 0, progress: 0, error: null, phase: 'sealed' };
    if (fromVault) r.vault = true;
    if (attic) r.attic = true;
    if (free) r.free = free;
    if (lvl() < 2) r.simple = true; // Simple mode: no money, so opening costs nothing
    // play money: when the bank can't cover it, the money store opens first
    if (!fromBox && !fromVault && !attic && !free && !r.simple && bankBalance(col) < costOf(r)) {
      showMoneyStore(costOf(r), () => openStage(code, kind));
      return;
    }
    if (fromBox) {
      // a pack out of an open booster box: its cards were cut when the box was
      r.box = fromBox;
      r.boxIdx = fromBox.pick != null && !fromBox.done[fromBox.pick] ? fromBox.pick : fromBox.done.indexOf(false);
      fromBox.pick = null;
      r.pack = fromBox.packs[r.boxIdx];
      r.seq = r.pack;
    }
    run = r;
    stage.hidden = false;
    stage.setAttribute('aria-label', boxed ? 'Opening a booster box' : starter ? 'Opening a starter deck' : 'Opening a pack');
    document.body.classList.add('locked');
    stream.visible();
    stream.opening({ set, kind: r.box ? 'boxpack' : r.kind, cost: costOf(r) });
    if (attic) setTimeout(() => stream.chat(ATTIC.chat, 6, 2500, {}, { caps: true }), 1200);
    showcaseChat();
    const news = MARKET.on ? marketNews() : null;
    if (news && !calm && Math.random() < 0.3) setTimeout(() => stream.news(news.head), 2500);
    prepare(r);
    if (boxed && r.simple) { sealedStage(r); return; }
    if (boxed) {
      // a booster box comes in the mail first
      r.fee = customsFee('box', set.boxSealed.usd, Math.random, forceCustoms ?? (calm || lvl() < 2 ? false : null));
      forceCustoms = null;
      if (r.fee) { payCustoms(col, r.fee); saveCollection(store, col); updateTally(); }
      inner.innerHTML = mailHTML({ title: `Your ${set.short} booster box is here`, from: r.fee ? 'A card shop overseas' : 'Your card shop', fee: r.fee });
      bindMail(inner, { fee: r.fee, onOpen: () => { if (r === run) sealedStage(r); } });
      $('#stage-close').focus({ preventScroll: true });
      return;
    }
    sealedStage(r);
  }
  function sealedStage(r) {
    const set = r.set, fromBox = r.box;
    const starter = r.kind === 'starter', boxed = r.kind === 'box';
    const guides = '<div class="tear-guide"></div><div class="tear-zone"></div>';
    const weigh = boxed || lvl() < 4 ? '' : `<button type="button" class="ghost" id="btn-weigh">Weigh it first</button><button type="button" class="ghost" id="btn-sniff">Sniff it</button>
        <div class="sniff" id="sniff" hidden></div>
        <div class="scale" id="scale" hidden><div class="sc-read"><b>0.00</b><span>g</span></div><p class="sc-verdict"></p><div class="mini-chat" id="scale-chat" aria-hidden="true"></div></div>`;
    inner.innerHTML = (starter || boxed)
      ? `${boxHTML(set, guides, boxed)}
        <p class="hint" id="hint">${boxed ? '<b>Swipe across the top</b> to tear the cellophane' : '<b>Pull the gold strip</b> to take off the cellophane'}</p>
        <div class="row tear-row"><button type="button" class="ghost" id="btn-tear">${boxed ? 'Tap to open' : 'Pull the strip'}</button>${boxed ? '' : '<button type="button" class="ghost" id="btn-unwrap" hidden>Unwrap the deck</button>'}${weigh}</div>`
      : `${fromBox ? `<p class="box-pack-label">Pack ${r.boxIdx + 1} of ${set.boxPacks} from your ${esc(set.short)} box</p>` : `<p class="box-pack-label set-label">${esc(set.name)}</p>`}${packHTML(set, guides)}
        <p class="hint" id="hint"><b>Swipe across the top</b> to tear it open</p>
        <div class="row tear-row"><button type="button" class="ghost" id="btn-tear">Tap to open</button>${weigh}</div>`;
    bindTear(r);
    const wb = $('#btn-weigh');
    if (wb) wb.addEventListener('click', () => weighPack(r));
    const sn = $('#btn-sniff');
    if (sn) sn.addEventListener('click', () => sniffPack(r));
    if (r.free) $('#hint').insertAdjacentHTML('beforebegin', `<p class="box-pack-label attic-label">${esc(r.free.label)}</p>`);
    if (r.attic) $('#hint').insertAdjacentHTML('beforebegin', `<p class="box-pack-label attic-label">Free from the attic: ${esc(r.atticFind || 'found in a box upstairs')}</p>`);
    updateValueBar(r);
    $('#stage-close').focus({ preventScroll: true });
  }

  // A basic land shows as a land, and says so when it took an uncommon or rare slot.
  function slotChips(c) {
    if (!isBasicLand(c)) return `<span class="chip ${c.r}">${c.r}</span>`;
    return `<span class="chip common">basic land</span>${c.slot && c.slot !== 'common' ? `<span class="chip ${c.slot}">${c.slot} slot</span>` : ''}`;
  }

  function closeStage() {
    if (run && run.box) finishBox(run.box);
    else if (run && run.kind === 'box') finishBox(run);
    run = null;
    updateValueBar(null);
    stream.close();
    stage.hidden = true;
    inner.innerHTML = '';
    document.body.classList.remove('locked');
    updateShelfMeta();
    if (view === 'binder') renderBinder();
    r19.afterStage();
  }

  async function prepare(r) {
    r.error = null;
    try {
      const cards = await loadSet(r.set.code, (n, t) => { r.loaded = n; r.total = t; updateLoading(r); });
      if (r !== run) return;
      if (r.kind === 'box') {
        r.packs = buildBox(cards, r.set.code).map((pk) => misprintPack(pk, r.set.code, rollMisprint(Math.random, forceMisprint ?? (calm || lvl() < 2 ? false : null))));
        forceMisprint = null;
        r.done = r.packs.map(() => false);
        r.ready = true;
        if (r.opened) startBox(r);
        return;
      }
      if (r.resealed === undefined) r.resealed = !r.box && forceReseal !== 'never' && (forceReseal === true || (lvl() >= 2 && rollResealed(r.kind)));
      if (r.box) {
        // already cut when the box was opened
      } else if (r.resealed) {
        // someone got here first: the real cards are gone and junk took their place
        const junk = await loadJunk();
        if (r !== run) return;
        const n = r.kind === 'starter' ? 60 : packSize(r.set);
        r.pack = buildJunk(junk, cards.filter(isBasicLand), n);
        r.seq = r.kind === 'starter' ? [...r.pack.slice(0, 30), RULEBOOK, ...r.pack.slice(30)] : r.pack;
      } else if (r.kind === 'starter') {
        r.pack = misprintPack(buildStarter(cards, r.set.code), r.set.code, rollMisprint(Math.random, forceMisprint ?? (calm || lvl() < 2 ? false : null)));
        r.seq = starterOrder(r.pack);
        forceMisprint = null;
      } else {
        r.pack = misprintPack(buildPack(cards, r.set.code), r.set.code, rollMisprint(Math.random, forceMisprint ?? (calm || lvl() < 2 ? false : null)));
        r.seq = r.pack;
        forceMisprint = null;
      }
      // A pack waits for all 15 pictures. A deck waits for its first few and fetches the rest as you go.
      const first = r.kind === 'starter' ? cardsOnly(r.seq).slice(0, 8) : r.pack;
      let done = 0;
      await Promise.all(first.map((c) => preload(imageUrl(c, r.size)).then(() => { done++; r.progress = done / first.length; updateLoading(r); })));
      if (r.kind === 'starter') {
        (async () => { for (const c of cardsOnly(r.seq).slice(8)) { if (r !== run) return; await preload(imageUrl(c, r.size)); } })();
      }
      if (r !== run) return;
      r.ready = true;
      if (r.opened) startReveal(r);
    } catch (err) {
      if (r !== run) return;
      r.error = err;
      if (r.opened) showError(r);
      else if ($('#hint')) $('#hint').textContent = 'The cards could not be fetched yet. You can still try to open it.';
    }
  }

  function bindTear(r) {
    const packEl = $('.pack, .sbox', inner);
    const zone = $('.tear-zone', packEl);
    const cut = $('.rip-cut', packEl);
    let active = false, startX = 0, best = 0;
    const width = () => packEl.getBoundingClientRect().width;
    // a pack's rip line grows as you swipe; a starter box's gold strip pulls away
    const setCut = (p) => { if (cut) cut.style.strokeDashoffset = String(100 - p * 100); packEl.style.setProperty('--pull', String(p)); };
    const ease = (t) => { if (cut) cut.style.transition = t; packEl.style.setProperty('--pull-t', t ? '.3s' : '0s'); };

    zone.addEventListener('pointerdown', (e) => {
      if (r.torn) return;
      active = true;
      startX = e.clientX;
      ease('none');
      packEl.classList.add('tearing');
      try { zone.setPointerCapture(e.pointerId); } catch { /* ignore */ }
      e.preventDefault();
    });
    zone.addEventListener('pointermove', (e) => {
      if (!active) return;
      best = Math.max(best, Math.min(1, Math.abs(e.clientX - startX) / (width() * 0.78)));
      setCut(best);
      if (best >= 1) { active = false; tear(r); }
    });
    const release = () => {
      if (!active) return;
      active = false;
      if (best > 0.72) { tear(r); return; }
      best = 0;
      ease('stroke-dashoffset .3s');
      setCut(0);
      packEl.classList.remove('tearing');
    };
    zone.addEventListener('pointerup', release);
    zone.addEventListener('pointercancel', release);

    packEl.addEventListener('pointermove', (e) => { if (!active && !r.torn && e.pointerType === 'mouse') tilt(packEl, e, 0.6); });
    packEl.addEventListener('pointerleave', () => untilt(packEl));
    $('#btn-tear').addEventListener('click', () => {
      if (r.torn) return;
      ease('stroke-dashoffset .35s ease-in');
      setCut(1);
      setTimeout(() => tear(r), 360);
    });
    // the deck inside a starter box comes out in its own cellophane: tap it to unwrap
    const unwrapBtn = $('#btn-unwrap');
    if (unwrapBtn) {
      unwrapBtn.addEventListener('click', () => unwrapDeck(r));
      packEl.addEventListener('click', () => { if (r.deckOut) unwrapDeck(r); });
    }
  }

  function tear(r) {
    if (r.torn || r !== run) return;
    r.torn = true;
    const packEl = $('.pack, .sbox', inner);
    const cut = $('.rip-cut', packEl);
    if (cut) cut.style.strokeDashoffset = '0';
    packEl.style.setProperty('--pull', '1');
    const label = $('.box-pack-label', inner);
    if (label) label.classList.add('fade');
    untilt(packEl);
    packEl.classList.add('torn');
    stream.ripped();
    const btn = $('#btn-tear');
    if (btn) btn.hidden = true;
    const wb = $('#btn-weigh');
    if (wb) wb.hidden = true;
    $('#hint').textContent = '';
    // a starter box keeps its hint and button rows, so the box doesn't jump as it opens
    const unwrapBtn = $('#btn-unwrap');
    if (unwrapBtn) { $('#hint').innerHTML = '&nbsp;'; unwrapBtn.style.visibility = 'hidden'; unwrapBtn.hidden = false; }
    // A box sheds its cellophane, then the lid flips up and the deck slides out.
    const boxy = r.kind === 'starter' || r.kind === 'box';
    if (boxy) setTimeout(() => { if (r === run) packEl.classList.add('open'); }, 600);
    if (r.kind === 'starter') {
      // the deck rises out still in its cellophane, and waits for a tap
      setTimeout(() => {
        if (r !== run || r.unwrapped) return;
        r.deckOut = true;
        packEl.classList.add('deck-out');
        $('#hint').innerHTML = '<b>Tap the deck</b> to take off its cellophane';
        const b = $('#btn-unwrap');
        if (b) b.style.visibility = '';
      }, 2100);
      return;
    }
    setTimeout(() => {
      if (r !== run) return;
      r.opened = true;
      if (r.ready) (r.kind === 'box' ? startBox : startReveal)(r);
      else if (r.error) showError(r);
      else showLoading(r);
    }, boxy ? 2300 : 950);
  }

  function unwrapDeck(r) {
    if (!r.deckOut || r.unwrapped || r !== run) return;
    r.unwrapped = true;
    const packEl = $('.sbox', inner);
    packEl.classList.add('bare');
    $('#hint').innerHTML = '&nbsp;';
    const b = $('#btn-unwrap');
    if (b) b.style.visibility = 'hidden';
    setTimeout(() => {
      if (r !== run) return;
      r.opened = true;
      if (r.ready) startReveal(r);
      else if (r.error) showError(r);
      else showLoading(r);
    }, 750);
  }

  function showLoading(r) {
    inner.innerHTML = `<div class="loading">
      <svg class="spinner" viewBox="0 0 40 40" aria-hidden="true"><use href="#sigil"/></svg>
      <span id="load-text">Shuffling the cards…</span>
      <div class="progress"><i id="load-bar"></i></div></div>`;
    updateLoading(r);
  }

  function updateLoading(r) {
    const text = $('#load-text'), bar = $('#load-bar');
    if (!text || !bar) return;
    if (!r.pack) {
      text.textContent = r.total ? `Fetching the ${r.set.short} card list… ${r.loaded} of ${r.total}` : `Fetching the ${r.set.short} card list…`;
      bar.style.width = r.total ? `${(r.loaded / r.total) * 40}%` : '8%';
    } else {
      text.textContent = r.kind === 'starter' ? 'Unwrapping your deck…' : r.kind === 'box' ? 'Unpacking the box…' : 'Laying out your cards…';
      bar.style.width = `${40 + r.progress * 60}%`;
    }
  }

  function showError(r) {
    inner.innerHTML = `<div class="loading" role="alert">
      <p>The cards could not be fetched from Scryfall. Check the connection and try again.</p>
      <div class="row"><button type="button" class="primary" id="retry">Try again</button></div></div>`;
    $('#retry').addEventListener('click', () => { showLoading(r); prepare(r); });
  }

  function cardHTML(c, size = 'large') {
    return `<div class="card r-${c.r}${bk(c)}${mpClass(c)}"><img src="${esc(imageUrl(c, size))}" alt="${esc(c.n)}" draggable="false"></div>`;
  }

  function startReveal(r) {
    if (!r.fresh) {
      if (r.vault) vaultTake(col, r.set.code, r.kind);
      if (r.resealed) {
        r.fresh = new Set();
        r.entry = addResealed(col, r.set.code, r.kind, product(r).usd);
      } else if (r.box) {
        r.fresh = addBoxPack(col, r.pack);
        r.box.done[r.boxIdx] = true;
        for (const id of r.fresh) r.box.fresh.add(id);
      } else {
        r.fresh = r.kind === 'starter' ? addStarter(col, r.set.code, r.pack) : addPack(col, r.set.code, r.pack);
      }
      const mp = r.pack.find((c) => c.err);
      const ids = r.resealed ? [] : r.seq.filter((c) => !c.rulebook && !c.junk).map((c) => c.id);
      markFirst(col, ids);
      if (r.attic) { col.attic = dayNumber(); col.gifts = (col.gifts || 0) + costOf(r); }
      if (r.free) { col.gifts = (col.gifts || 0) + costOf(r); if (r.free.done) r.free.done(); }
      if (r.simple && !r.box) col.gifts = (col.gifts || 0) + costOf(r);
      addHistory(col, historyEntry(r.set.code, r.box ? 'boxpack' : r.kind, r.pack, r.attic || r.free || r.simple ? 0 : costOf(r), Date.now(), { ...(r.resealed ? { r: true } : {}), ...(mp ? { e: mp.err } : {}), ...(ids.length && ids.length <= 80 ? { ids } : {}) }));
      if (!saveCollection(store, col)) toast('This browser would not save the collection.');
      updateTally();
      checkBadges(r.resealed ? 0 : Math.max(0, ...r.pack.map((c) => (typeof c.p === 'number' ? c.p : 0))));
      checkMilestones(r.set);
      if (!r.resealed && lvl() >= 4) { r19.onPull(r.pack, r.set); r20.onPull(r.pack, r.set, r.weight && r.weight.grams); }
    }
    r.idx = 0;
    r.phase = 'reveal';
    if (r.resealed) stream.resealed();
    const noun = r.kind === 'starter' ? 'deck' : 'pack';
    inner.innerHTML = `<div class="reveal${r.resealed ? ' resealed' : ''}">
        ${r.resealed ? `<div class="reseal-flag" role="alert"><b>Resealed!</b><span>Someone opened this ${noun}, kept the cards and sealed it again with junk inside.</span></div>` : ''}
        <div class="stack enter" id="stack"></div>
        <div class="card-info" id="card-info" aria-live="polite"></div>
        <p class="reveal-hint" id="reveal-hint">Tap the card, or swipe it away, for the next one</p>
        ${r.seq.length <= 16 ? `<div class="pips" id="pips" aria-hidden="true">${r.seq.map((c) => `<i class="pip ${esc(c.slot || c.r)}"></i>`).join('')}</div>` : ''}
        <div class="counter"><span id="count"></span><button type="button" class="link-btn" id="btn-skip">Show all ${r.pack.length}</button></div>
      </div>`;
    const stack = $('#stack');
    // Cards come out in order: commons, then uncommons, then the rare. A deck has its rulebook in the middle.
    r.els = r.seq.map((c) => {
      const wrap = document.createElement('div');
      wrap.innerHTML = c.rulebook ? rulebookHTML(r.set) : cardHTML(c, r.size);
      return stack.appendChild(wrap.firstElementChild);
    });
    layoutStack(r);
    bindStack(r, stack);
    $('#btn-skip').addEventListener('click', () => showSummary(r));
  }

  // ---------- Pull odds and the wishlist ----------
  const wished = (id) => (col.wish || []).includes(id);
  function oddsFor(c, code) {
    const cards = setCache.get(code);
    return cards ? oddsText(pullRate(cards, code, cardIndex.get(c.id) || c)) : '';
  }
  function oddsChip(c, code) {
    const t = oddsFor(c, code);
    return t && !/every pack/.test(t) && (c.slot || c.r) !== 'common' ? `<span class="chip odds" title="How often this card turns up in a booster">${esc(t.replace(/^about /, ''))}</span>` : '';
  }
  // A card from the wishlist turns up: chat goes wild and it comes off the list.
  function wishHit(r, c) {
    if (!c || c.junk || c.rulebook || !wished(c.id)) return;
    r.wished = r.wished || new Set();
    if (r.wished.has(c.id)) return;
    r.wished.add(c.id);
    toggleWish(col, c.id);
    saveCollection(store, col);
    stream.wish(c.n);
    toast(`${c.n} was on your wishlist. Crossed off!`);
    feedPush({ who: FEED_PEOPLE[Math.floor(Math.random() * FEED_PEOPLE.length)], html: `Just watched someone pull <b>${esc(c.n)}</b> right off their wishlist. Chat lost it.`, t: Date.now() });
  }

  function layoutStack(r) {
    r.els.forEach((el, i) => {
      const d = i - r.idx;
      if (d < 0) return;
      el.style.zIndex = String(100 - i);
      el.dataset.depth = d === 0 ? 'top' : String(Math.min(d, 3));
      el.hidden = d > 3;
    });
    const c = r.seq[r.idx];
    const n = cardsOnly(r.seq.slice(0, r.idx + 1)).length;
    const pips = $('#pips');
    if (pips) [...pips.children].forEach((pip, i) => { pip.classList.toggle('seen', i < r.idx); pip.classList.toggle('now', i === r.idx); });
    $('#count').textContent = c.rulebook ? `Halfway through the deck` : `${n} of ${r.pack.length}`;
    $('#card-info').innerHTML = c.rulebook
      ? `<div class="name">The rulebook</div><div class="chips"><span class="chip">${r.set.rulebook.pages ? `${r.set.rulebook.pages} pages` : 'tucked in the middle'}</span></div>`
      : `<div class="name">${esc(c.n)}</div><div class="chips">${slotChips(c)}${misprintChip(c)}${r.fresh.has(c.id) && !c.err ? '<span class="chip new">New</span>' : ''}${(r.wished && r.wished.has(c.id)) || wished(c.id) ? '<span class="chip wish">Wishlist</span>' : ''}${c.junk ? '' : oddsChip(c, r.set.code)}</div>`;
    if (r.said !== r.idx) { r.said = r.idx; stream.card(c, r.els[r.idx], r.seq[r.idx + 1]); if (c.err && !r.mpSaid) { r.mpSaid = true; announceMisprint(c); } wishHit(r, c); }
    if (r.idx === r.seq.length - 1) $('#btn-skip').textContent = r.kind === 'starter' ? 'See the whole deck' : 'See the whole pack';
    updateValueBar(r);
  }

  function advance(r, dir = 'l') {
    if (r !== run || !r.els) return;
    const el = r.els[r.idx];
    if (r.idx === r.seq.length - 1) { showSummary(r); return; }
    el.style.transform = '';
    el.classList.add(dir === 'r' ? 'gone-r' : 'gone-l');
    el.dataset.depth = 'gone';
    r.idx++;
    const rh = $('#reveal-hint');
    if (rh) rh.classList.add('fade');
    layoutStack(r);
    setTimeout(() => { el.hidden = true; }, 500);
  }

  function bindStack(r, stack) {
    let drag = null;
    stack.addEventListener('pointerdown', (e) => {
      const el = e.target.closest('[data-depth="top"]');
      if (!el) return;
      drag = { el, x: e.clientX, y: e.clientY, dx: 0 };
      try { el.setPointerCapture(e.pointerId); } catch { /* ignore */ }
    });
    stack.addEventListener('pointermove', (e) => {
      if (!drag) return;
      drag.dx = e.clientX - drag.x;
      const dy = e.clientY - drag.y;
      if (Math.abs(drag.dx) > 6) {
        stack.classList.add('dragging');
        drag.el.style.transform = `translate(${drag.dx}px, ${dy * 0.25}px) rotate(${drag.dx / 18}deg)`;
      }
    });
    const end = () => {
      if (!drag) return;
      const { el, dx } = drag;
      drag = null;
      stack.classList.remove('dragging');
      if (Math.abs(dx) < 8) { el.style.transform = ''; advance(r, 'l'); return; }
      if (Math.abs(dx) > 70) { advance(r, dx > 0 ? 'r' : 'l'); return; }
      el.style.transform = '';
    };
    stack.addEventListener('pointerup', end);
    stack.addEventListener('pointercancel', () => { if (drag) { drag.el.style.transform = ''; drag = null; stack.classList.remove('dragging'); } });
  }

  function resultHTML(r) {
    if (!packVal()) return '';
    if (r.box) {
      const v = sumValue(r.pack);
      return `<div class="result box-run">
        <div class="res-row"><span>Cards in this pack</span><b>${money(v.total)}</b></div>
        <div class="res-row"><span>Box so far, ${r.box.done.filter(Boolean).length} of ${r.set.boxPacks} packs</span><b>${money(boxPulled(r.box))}</b></div>
        <div class="res-row"><span>Sealed booster box</span><b>${money(r.set.boxSealed.usd)}</b></div>
      </div>`;
    }
    const v = sumValue(r.pack);
    const pr = product(r);
    const cost = pr.usd;
    const diff = Math.round((v.total - cost) * 100) / 100;
    const win = diff >= 0;
    return `<div class="result ${win ? 'win' : 'loss'}">
      <div class="res-head">${win ? 'Win' : 'Loss'} <b>${win ? '+' : '−'}${money(Math.abs(diff))}</b></div>
      <div class="res-row"><span>Cards in this ${r.kind === 'starter' ? 'deck' : 'pack'}</span><b>${money(v.total)}</b></div>
      <div class="res-row"><span>Sealed ${pr.noun}</span><b>${money(cost)}</b></div>
      <p class="src">${priceNote(r.set.code, r.pack)}${v.unpriced ? ` ${v.unpriced === 1 ? '1 card has no price, so it counts' : `${v.unpriced} cards have no price, so they count`} as ${money(0, false)}.` : ''} Sealed value: ${esc(pr.src)}, ${esc(dateText(pr.on))}.</p>
    </div>`;
  }

  function refundHTML(r) {
    const e = r.entry;
    const noun = r.kind === 'starter' ? 'starter deck' : 'pack';
    if (!e) return '';
    return e.back
      ? `<p><b>Refunded.</b> The shop gave you ${money(e.cost)} back for the resealed ${noun}. None of the junk went in your binder.</p>`
      : `<p>This ${noun} was opened and sealed again before you bought it. None of the junk goes in your binder, and the shop will give back what it cost.</p>
        <button type="button" class="primary" id="refund">Get your ${money(e.cost)} back</button>`;
  }

  function showSummary(r) {
    if (r !== run) return;
    r.els = null;
    r.phase = 'summary';
    updateValueBar(r);
    if (!r.summed) {
      r.summed = true;
      stream.done({ cards: cardsOnly(r.pack), unseen: r.seq.slice((r.said ?? -1) + 1), cost: costOf(r) });
      if (!r.mpSaid) { const mp = r.pack.find((c) => c.err); if (mp) { r.mpSaid = true; announceMisprint(mp); } }
      if (lvl() >= 4) maybeShady();
    }
    const starter = r.kind === 'starter';
    const newCount = new Set(r.pack.filter((c) => r.fresh.has(c.id)).map((c) => c.id)).size;
    const p = progressFor(r.set.code);
    // Same order the cards came out in, with the rulebook where it sat in the deck.
    const b = r.box;
    const left = b ? b.done.filter((d) => !d).length : 0;
    inner.innerHTML = `<div class="summary">
      <h2>${b ? `Pack ${r.boxIdx + 1} of ${r.set.boxPacks} from your ${esc(r.set.short)} box` : `Your ${r.resealed ? 'resealed ' : ''}${esc(r.set.short)} ${starter ? 'starter deck' : 'pack'}`}</h2>
      ${r.resealed ? `<div class="refund-box" id="refund-box">${refundHTML(r)}</div>` : `<p class="sub">${newCount ? `${newCount} new for your binder${newCount <= 4 ? `: ${[...new Set(r.pack.filter((c) => r.fresh.has(c.id)).map((c) => c.n))].map(esc).join(', ')}` : ''}` : 'No new cards this time'}${p ? ` · ${p.owned} of ${p.total} ${esc(r.set.short)} cards collected` : ''}</p>
      <p class="sub hint-vhg">${lvl() >= 2 ? 'Tap a card to see it larger, or to send it to VHG for grading.' : 'Tap a card to see it larger.'}</p>`}
      ${resultHTML(r)}${r.resealed || lvl() < 4 ? '' : r20.summaryHTML()}
      <div class="pull-grid">${r.seq.map((c, k) => c.rulebook ? `
        <div class="pull rb-tile" style="animation-delay:${Math.min(k, 24) * 35}ms">${rulebookHTML(r.set)}</div>` : `
        <button type="button" class="pull${c.junk ? ' junk' : ''}${c.err ? ' misprint' : ''}" data-id="${esc(c.id)}"${c.err ? ' data-mp="1"' : ''}${c.junk ? ' disabled' : ''} style="animation-delay:${Math.min(k, 24) * 35}ms" aria-label="${esc(c.n)}${c.err ? ', misprint' : ''}">
          ${c.err ? '<span class="badge mpb">Misprint</span>' : r.fresh.has(c.id) ? '<span class="badge">New</span>' : ''}${starter ? `<div class="card r-${c.r}${bk(c)}${mpClass(c)}"><img src="${esc(imageUrl(c, 'normal'))}" alt="${esc(c.n)}" draggable="false" loading="lazy" decoding="async"></div>` : cardHTML(c, 'large')}${packVal() ? `<span class="price">${priceText(c) || '—'}</span>` : ''}
        </button>`).join('')}</div>
      ${b ? `<div class="row sum-actions">
        ${left ? '<button type="button" class="primary" id="box-next">Open the next pack</button>' : '<button type="button" class="primary" id="box-back">See how the box did</button>'}
        ${left ? `<button type="button" class="ghost" id="box-back">Back to the box (${left} left)</button>` : ''}
      </div></div>` : `<div class="row sum-actions">
        <button type="button" class="primary" id="again">Open another ${esc(r.set.short)} ${starter ? 'starter deck' : 'pack'}</button>
        <button type="button" class="ghost" id="choose">Choose something else</button>
        <button type="button" class="ghost" id="to-binder">See the binder</button>
        <button type="button" class="ghost need-3" id="to-forum">See what the forum says</button>
      </div></div>`}`;
    $('.pull-grid', inner).addEventListener('click', (e) => {
      const b = e.target.closest('.pull');
      const c = b && r.pack.find((x) => x.id === b.dataset.id && !!x.err === !!b.dataset.mp);
      if (c && c.err) showMisprintZoom(c);
      else if (c && !c.junk) showZoom(cardIndex.get(c.id) || c, r.set);
    });
    const rb = $('#refund-box', inner);
    if (rb) rb.addEventListener('click', (e) => {
      if (!e.target.closest('#refund')) return;
      const amt = refundResealed(col, r.entry);
      if (!amt) return;
      saveCollection(store, col);
      updateTally();
      rb.innerHTML = refundHTML(r);
      toast(`The shop gave you ${money(amt)} back.`);
      stream.refund(amt);
      checkBadges();
    });
    if (b) {
      const next = $('#box-next');
      if (next) next.addEventListener('click', () => openStage(r.set.code, 'pack', b));
      $('#box-back').addEventListener('click', () => { run = b; showBox(b); });
      return;
    }
    $('#again').addEventListener('click', () => openStage(r.set.code, r.kind));
    $('#again').focus({ preventScroll: true });
    $('#to-forum').addEventListener('click', () => showForum(r.forum || (r.forum = historyEntry(r.set.code, r.kind, r.pack, costOf(r), Date.now()))));
    $('#choose').addEventListener('click', () => { closeStage(); location.hash = '#packs'; });
    $('#to-binder').addEventListener('click', () => {
      binder.set = r.set.code;
      binder.page = -1;
      savePrefs();
      closeStage();
      if (location.hash === '#binder') route(); else location.hash = '#binder';
    });
  }

  // ---------- Booster box ----------
  // Once the lid is off the box counts as opened. Its 36 packs are opened one at a
  // time from here, or all the rest at once.
  function startBox(r) {
    if (!r.counted) {
      r.counted = true;
      r.fresh = new Set();
      openBox(col, r.set.code);
      if (r.simple) col.gifts = (col.gifts || 0) + r.set.boxSealed.usd;
      if (!saveCollection(store, col)) toast('This browser would not save the collection.');
      updateTally();
      checkBadges();
    }
    showBox(r);
  }

  function openRest(b) {
    const rest = b.packs.filter((_, i) => !b.done[i]);
    stream.bulk(rest, b.set.boxSealed.usd / b.set.boxPacks);
    if (rest.length) {
      const all = rest.flat();
      const mp = all.find((c) => c.err);
      addHistory(col, historyEntry(b.set.code, rest.length === 1 ? 'boxpack' : 'rest', all, b.simple ? 0 : (b.set.boxSealed.usd / b.set.boxPacks) * rest.length, Date.now(), { ...(rest.length > 1 ? { n: rest.length } : {}), ...(mp ? { e: mp.err } : {}) }));
    }
    let best = 0;
    b.packs.forEach((pack, i) => {
      if (b.done[i]) return;
      for (const id of addBoxPack(col, pack)) b.fresh.add(id);
      for (const c of pack) if (typeof c.p === 'number' && c.p > best) best = c.p;
      b.done[i] = true;
    });
    if (!saveCollection(store, col)) toast('This browser would not save the collection.');
    updateTally();
    checkBadges(best);
  }

  // Closing the stage with packs still sealed in an open box puts them in the binder.
  function finishBox(b) {
    if (!b.counted) return;
    const left = b.done.filter((d) => !d).length;
    if (!left) return;
    openRest(b);
    toast(`The other ${left} ${left === 1 ? 'pack' : 'packs'} from the box went into your binder.`);
  }

  const rareOf = (pack) => pack[pack.length - 1];
  function boxResultHTML(b) {
    if (!packVal()) return '';
    const pulled = boxPulled(b);
    const pr = product(b);
    const all = b.done.every(Boolean);
    if (!all) {
      return `<div class="result box-run">
        <div class="res-row"><span>Pulled so far</span><b>${money(pulled)}</b></div>
        <div class="res-row"><span>Sealed booster box</span><b>${money(pr.usd)}</b></div>
        <p class="src">Sealed value: ${esc(pr.src)}, ${esc(dateText(pr.on))}.</p>
      </div>`;
    }
    const diff = Math.round((pulled - pr.usd) * 100) / 100;
    const win = diff >= 0;
    const cards = b.packs.flat();
    const v = sumValue(cards);
    return `<div class="result ${win ? 'win' : 'loss'}">
      <div class="res-head">${win ? 'Win' : 'Loss'} <b>${win ? '+' : '−'}${money(Math.abs(diff))}</b></div>
      <div class="res-row"><span>Cards in all ${b.set.boxPacks} packs</span><b>${money(pulled)}</b></div>
      <div class="res-row"><span>Sealed booster box</span><b>${money(pr.usd)}</b></div>
      <p class="src">${priceNote(b.set.code, cards)}${v.unpriced ? ` ${v.unpriced === 1 ? '1 card has no price, so it counts' : `${v.unpriced} cards have no price, so they count`} as ${money(0, false)}.` : ''} Sealed value: ${esc(pr.src)}, ${esc(dateText(pr.on))}.</p>
    </div>`;
  }

  function showBox(b) {
    if (b !== run) return;
    b.phase = 'box';
    b.els = null;
    updateValueBar(b);
    const n = b.done.filter(Boolean).length;
    const all = n === b.set.boxPacks;
    const ph = photoFor(b.set);
    const p = progressFor(b.set.code);
    inner.innerHTML = `<div class="summary box-view">
      <h2>Your ${esc(b.set.short)} booster box</h2>
      <p class="sub">${all ? `All ${b.set.boxPacks} packs opened` : n ? `${n} of ${b.set.boxPacks} packs opened` : `${b.set.boxPacks} sealed packs`}${b.fresh.size ? ` · ${b.fresh.size} new for your binder` : ''}${p && n ? ` · ${p.owned} of ${p.total} ${esc(b.set.short)} cards collected` : ''}</p>
      ${boxResultHTML(b)}
      <div class="row">
        ${all ? `<button type="button" class="primary" id="again">Open another ${esc(b.set.short)} booster box</button>
          <button type="button" class="ghost" id="choose">Choose something else</button>
          <button type="button" class="ghost" id="to-binder">See the binder</button>`
        : `<button type="button" class="primary" id="box-next">${n ? 'Open the next pack' : 'Open the first pack'}</button>
          <button type="button" class="ghost" id="box-rest">Open all ${n ? 'the rest' : b.set.boxPacks} at once</button>`}
      </div>
      ${all ? `<p class="sub">The rare from each pack, best first. Tap one to see it larger.</p>` : ''}
      <div class="box-grid${all ? ' done' : ''}" style="--ar:${ph.ar.toFixed(4)}">${(all ? sortedRares(b) : b.packs.map((pk, i) => ({ pk, i }))).map(({ pk, i }) => b.done[i] ? `
        <button type="button" class="bslot opened" data-i="${i}" aria-label="Pack ${i + 1}: ${esc(rareOf(pk).n)}">
          <div class="card r-${rareOf(pk).r}${bk(rareOf(pk))}"><img src="${esc(imageUrl(rareOf(pk), 'normal'))}" alt="" draggable="false" loading="lazy" decoding="async"></div>
          ${packVal() ? `<span class="price">${priceText(rareOf(pk)) || '—'}</span>` : ''}
        </button>` : `
        <button type="button" class="bslot" data-i="${i}" aria-label="Pack ${i + 1}, sealed"><span class="mpack" style="background-image:url('${esc(ph.src)}')"></span></button>`).join('')}</div>
    </div>`;
    $('.box-grid', inner).addEventListener('click', (e) => {
      const el = e.target.closest('.bslot');
      if (!el) return;
      const i = Number(el.dataset.i);
      if (b.done[i]) { showZoom(rareOf(b.packs[i]), b.set); return; }
      b.pick = i;
      openStage(b.set.code, 'pack', b);
    });
    if (all) {
      $('#again').addEventListener('click', () => openStage(b.set.code, 'box'));
      $('#choose').addEventListener('click', () => { closeStage(); location.hash = '#packs'; });
      $('#to-binder').addEventListener('click', () => {
        binder.set = b.set.code;
        binder.page = -1;
        savePrefs();
        closeStage();
        if (location.hash === '#binder') route(); else location.hash = '#binder';
      });
    } else {
      $('#box-next').addEventListener('click', () => openStage(b.set.code, 'pack', b));
      $('#box-rest').addEventListener('click', () => { openRest(b); showBox(b); });
    }
  }
  function sortedRares(b) {
    return b.packs.map((pk, i) => ({ pk, i }))
      .sort((x, y) => (sumValue([rareOf(y.pk)]).total - sumValue([rareOf(x.pk)]).total) || x.i - y.i);
  }

  $('#stage-close').addEventListener('click', closeStage);

  // ---------- Zoom ----------
  const zoom = $('#zoom');
  let zoomReturn = null;
  function showZoom(card, set) {
    const n = col.cards[card.id] || 0;
    zoomReturn = document.activeElement;
    $('#zoom-card').innerHTML = `${cardHTML(card, 'large')}
      <div class="details">
        <h3>${esc(card.n)}</h3>
        <div class="chips" style="justify-content:flex-start"><span class="chip ${card.r}">${card.r}</span></div>
        <dl>
          <dt>Set</dt><dd>${esc(set.name)}</dd>
          <dt>Number</dt><dd>${esc(card.cn)}</dd>
          <dt>Type</dt><dd>${esc(card.t)}</dd>
          <dt>Artist</dt><dd>${esc(card.a)}</dd>
          <dt>In binder</dt><dd>${n} ${n === 1 ? 'copy' : 'copies'}</dd>
          ${n ? `<dt>First pulled</dt><dd>${(col.first || {})[card.id] ? esc(shortDate(col.first[card.id] * 1000)) : 'Before records began'}</dd>` : ''}
          <dt class="need-2">Price</dt><dd class="need-2">${priceText(card) ? `${priceText(card)}${card.pe ? ' (Cardmarket euro price, converted and scaled to US prices)' : ''}` : 'No price on Scryfall'}</dd>
          ${oddsFor(card, set.code) ? `<dt>Pull odds</dt><dd>${esc(oddsFor(card, set.code).replace(/^a/, 'A'))}</dd>` : ''}
          ${lvl() >= 4 ? r19.zoomInfo(card) : ''}
        </dl>
        <div class="row zoom-stars"><button type="button" class="ghost wish-btn" id="zoom-wish" aria-pressed="${wished(card.id)}">${wished(card.id) ? '★ On your wishlist' : '☆ Add to wishlist'}</button>
        ${n || shown(card.id) ? `<button type="button" class="ghost show-btn need-4" id="zoom-show" aria-pressed="${shown(card.id)}">${shown(card.id) ? '▣ In the showcase' : '□ Put in the showcase'}</button>` : ''}</div>
        ${lvl() >= 4 ? r19.zoomButtons(card) : ''}
        ${n ? `<div class="keep-in need-2"><p class="vhg-h">Keep it in</p><div class="seg" role="group" aria-label="Keep it in">
          ${[['', 'Nothing'], ['s', PROTECT.s], ['t', PROTECT.t]].map(([k, label]) => `<button type="button" data-prot="${k}" aria-pressed="${(col.prot || {})[card.id] === k || (!k && !(col.prot || {})[card.id])}">${label}</button>`).join('')}</div></div>
        <label class="note-box"><span class="vhg-h">Your note</span><textarea id="zoom-note" maxlength="${NOTE_MAX}" rows="2" placeholder="Where you pulled it, who you traded it from, anything">${esc((col.notes || {})[card.id] || '')}</textarea></label>` : ''}
        ${n && lvl() >= 2 ? `<div class="vhg-offer need-2">
          <p class="vhg-h">Send to VHG</p>
          <div class="tiers">${tierButtons(card, 'zoom-vhg')}</div>
          <p class="src">Very Honest Grading takes one copy out of your binder, grades it from 1 to 10 and sends it back in a slab. Every tier grades the same way; the dearer ones are faster. The fee comes out of your bank.</p>
        </div>` : ''}
        <button type="button" class="ghost" id="zoom-close">Close</button>
      </div>`;
    zoom.hidden = false;
    for (const b of $$('[data-tier]', $('#zoom-card'))) b.addEventListener('click', () => gradeCard(card, set, b.dataset.tier));
    $('#zoom-wish').addEventListener('click', (e) => {
      const on = toggleWish(col, card.id);
      saveCollection(store, col);
      zoomDirty = true;
      e.currentTarget.setAttribute('aria-pressed', String(on));
      e.currentTarget.textContent = on ? '★ On your wishlist' : '☆ Add to wishlist';
      toast(on ? `${card.n} is on your wishlist. ${lvl() >= 3 ? 'Chat will know' : 'You will see'} if it turns up.` : `${card.n} is off your wishlist.`);
    });
    for (const b of $$('[data-prot]', $('#zoom-card'))) b.addEventListener('click', () => {
      setProtect(col, card.id, b.dataset.prot);
      saveCollection(store, col);
      zoomDirty = true;
      $$('[data-prot]', $('#zoom-card')).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    });
    const showBtn = $('#zoom-show');
    if (showBtn) showBtn.addEventListener('click', (e) => {
      const on = toggleShow(col, card.id);
      if (on === null) { toast(`The showcase holds ${SHOW_MAX} cards. Take one out first, in the Room.`); return; }
      saveCollection(store, col);
      zoomDirty = true;
      e.currentTarget.setAttribute('aria-pressed', String(on));
      e.currentTarget.textContent = on ? '▣ In the showcase' : '□ Put in the showcase';
      toast(on ? `${card.n} is in the showcase frame. See it in the Room.` : `${card.n} came out of the showcase.`);
      checkBadges(0, true);
      if (view === 'room') renderRoom();
    });
    const note = $('#zoom-note');
    if (note) note.addEventListener('input', () => { setNote(col, card.id, note.value); saveCollection(store, col); zoomDirty = true; });
    $('#zoom-close').focus({ preventScroll: true });
  }

  // ---------- VHG: Very Honest Grading ----------
  let gradeToken = 0;
  const GRADE_STEPS = ['Checking the corners', 'Measuring the centering', 'Looking at the surface under a lamp', 'Arguing about it', 'Sealing it in plastic'];
  // the three tier buttons; the Regular one keeps the id given
  function tierButtons(card, regId) {
    return TIER_IDS.map((t) => `<button type="button" class="${t === 'regular' ? 'primary' : 'ghost'} tier" data-tier="${t}"${t === 'regular' ? ` id="${regId}"` : ''}>
      <b>${TIERS[t].name}</b><span>${money(tierFee(card, t), false)}</span><small>${esc(TIERS[t].note)}</small></button>`).join('');
  }
  function gradeCard(card, set, tier = 'regular', cracked = 0) {
    const slab = sendToVHG(col, card, set.code, Math.random, Date.now(), tier, cracked);
    if (!slab) { toast('That card is no longer in your binder.'); return; }
    if (cracked) {
      slab.was = cracked;
      if (slab.g > cracked) col.upgrades = (col.upgrades || 0) + 1;
    }
    const T = TIERS[slab.t];
    if (!saveCollection(store, col)) toast('This browser would not save the collection.');
    updateTally();
    const token = ++gradeToken;
    const steps = slab.t === 'value' ? ['Waiting in the Value line', 'Still in the line', ...GRADE_STEPS] : GRADE_STEPS;
    $('#zoom-card').innerHTML = `<div class="vhg-wait" role="status">
      <div class="vhg-mark">VHG</div>
      <p class="vhg-name">Very Honest Grading</p>
      <p>Looking at your ${esc(card.n)}…</p>
      <div class="progress"><i class="vhg-bar"></i></div>
      <p class="vhg-step" id="vhg-step">${steps[0]}</p>
      <p class="vhg-tier">${esc(T.name)} service${cracked ? ` · cracked from a VHG ${cracked}` : ''}</p>
      <div class="mini-chat" id="vhg-chat" aria-hidden="true"></div>
      <div class="exfed" id="exfed" hidden></div>
    </div>`;
    const chat = $('#vhg-chat');
    if (cracked) {
      stream.mini(chat, cracked >= 9 ? L.crackGem : L.crack, 6, 2200, { old: cracked }, { caps: true });
      stream.chat(cracked >= 9 ? L.crackGem : L.crack, 6, 2500, { old: cracked }, { caps: true });
    } else stream.mini(chat, L.grading, 2, 1200);
    if (slab.t === 'express') { stream.mini(chat, L.tierExpress, 2, 1500); stream.chat(L.tierExpress, 3, 2000); }
    if (slab.t === 'value') { stream.mini(chat, L.tierValue, 2, 1500); stream.chat(L.tierValue, 3, 2000); }
    // now and then the courier "loses" the card on the way; it always turns up
    const lost = forceLost === null ? Math.random() < 1 / T.lost : forceLost;
    const lostAt = 1 + Math.floor(Math.random() * 3);
    const alive = () => token === gradeToken && !zoom.hidden;
    let i = 1;
    let scared = false;
    const tick = () => {
      if (!alive()) return;
      if (lost && !scared && i === lostAt) { scared = true; exFedLost(card, alive, tick); return; }
      if (i < steps.length) { $('#vhg-step').textContent = steps[i++]; if (Math.random() < 0.6) stream.mini(chat, L.grading, 1.4, T.step); setTimeout(tick, T.step); return; }
      setTimeout(() => {
        if (!alive()) return;
        // the slab comes back by mail
        const root = $('#zoom-card');
        root.innerHTML = mailHTML({ title: 'VHG sent your slab back', from: 'Very Honest Grading' });
        bindMail(root, { onOpen: () => { if (alive()) { showSlabResult(slab, card, set); checkBadges(); } } });
      }, 250);
    };
    setTimeout(tick, T.step);
  }
  let forceLost = null;
  function exFedLost(card, alive, resume) {
    const wait = $('.vhg-wait');
    const box = $('#exfed');
    if (!wait || !box) { resume(); return; }
    wait.classList.add('paused');
    $('#vhg-step').textContent = 'Out for delivery to the grading room';
    box.innerHTML = `<div class="exfed-card" role="alertdialog" aria-modal="false" aria-labelledby="exfed-h" aria-describedby="exfed-p">
      <div class="exfed-logo" aria-hidden="true"><b>Ex</b><i>Fed</i></div>
      <h3 id="exfed-h">Sorry, ExFed lost it!</h3>
      <p id="exfed-p">Your ${esc(card.n)} fell off the truck somewhere between here and the grading room. We are very sorry for your loss.</p>
      <button type="button" class="primary" id="exfed-ok">OK</button>
    </div>`;
    box.hidden = false;
    stream.lost(card.n);
    const ok = $('#exfed-ok');
    ok.focus({ preventScroll: true });
    ok.addEventListener('click', () => {
      if (!alive()) return;
      box.innerHTML = `<div class="exfed-card found" role="status">
        <div class="exfed-logo" aria-hidden="true"><b>Ex</b><i>Fed</i></div>
        <h3>Just kidding!</h3>
        <p>It was under the driver's seat the whole time. Your ${esc(card.n)} is back on its way to be graded.</p>
      </div>`;
      stream.found(card.n);
      setTimeout(() => {
        if (!alive()) return;
        box.hidden = true;
        box.innerHTML = '';
        wait.classList.remove('paused');
        resume();
      }, 1800);
    }, { once: true });
  }
  function gradeClass(g) { return g === 10 ? 'gem' : g >= 8 ? 'high' : g <= 3 ? 'low' : 'mid'; }
  // the short grade words printed on a slab label
  const GRADE_WORD = ['POOR', 'GOOD', 'VG', 'VG-EX', 'EX', 'EX-MT', 'NM', 'NM-MT', 'MINT', 'GEM MT'];
  // a made-up barcode that is always the same for the same certificate number
  function barcodeSVG(id) {
    let h = 2166136261;
    for (const ch of String(id)) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619) >>> 0; }
    let x = 0; let bars = '';
    for (let k = 0; k < 34; k++) {
      h = Math.imul(h ^ (h >>> 13), 1103515245) + 12345 >>> 0;
      const w = 1 + (h % 3); const gap = 1 + ((h >>> 5) % 2);
      bars += `<rect x="${x}" y="0" width="${w}" height="10"/>`;
      x += w + gap;
    }
    return `<svg class="lb-bar" viewBox="0 0 ${x} 10" preserveAspectRatio="none" aria-hidden="true">${bars}</svg>`;
  }
  function slabHTML(sl, card, set, big = false) {
    return `<div class="slab ${gradeClass(sl.g)}${big ? ' big' : ''}">
      <div class="slab-head">
        <div class="slab-label">
          <div class="lb-main">
            <div class="lb-l">
              <span class="lb-set">${set.year} Magic ${esc(set.short)}</span>
              <span class="sl-n">${esc(card.n)}</span>
              <span class="lb-var">${esc(card.r)}${card.a ? ` · ${esc(card.a)}` : ''}</span>
            </div>
            <div class="lb-r">
              <span class="lb-num">#${esc(card.cn)}</span>
              <span class="lb-word">${GRADE_WORD[sl.g - 1]}</span>
              <span class="sl-g"><b>${sl.g}</b></span>
            </div>
          </div>
          <div class="lb-foot">
            ${barcodeSVG(sl.id)}
            <span class="lb-cert">${esc(sl.id)}</span>
            <span class="lb-logo">VHG<small>Very Honest Grading</small></span>
          </div>
        </div>
      </div>
      <div class="slab-well"><div class="card r-${card.r}${bk(card)}"><img src="${esc(imageUrl(card, big ? 'large' : 'normal'))}" alt="${esc(card.n)}" draggable="false" loading="lazy" decoding="async"></div></div>
    </div>`;
  }
  function showSlabResult(sl, card, set) {
    const raw = typeof card.p === 'number' ? card.p : null;
    $('#zoom-card').innerHTML = `${slabHTML(sl, card, set, true)}
      <div class="details">
        <h3>VHG ${sl.g} · ${esc(VHG.label[sl.g - 1])}</h3>
        ${sl.was ? `<p class="crack-res ${sl.g > sl.was ? 'up' : sl.g < sl.was ? 'down' : ''}">Was a ${sl.was}, now a ${sl.g}. ${sl.g > sl.was ? 'The crack paid off.' : sl.g < sl.was ? 'The crack did not pay off.' : 'Same grade, new slab.'}</p>` : ''}
        <p class="vhg-note">“${esc(VHG.note[sl.g - 1])}”</p>
        <dl>
          <dt>Card</dt><dd>${esc(card.n)}, ${esc(set.name)}</dd>
          <dt>Raw card</dt><dd>${raw === null ? 'No price' : priceText(card)}</dd>
          <dt>In this slab</dt><dd>${raw === null ? 'No price' : money(slabValue(card, sl.g))}</dd>
          <dt>Fee paid</dt><dd>${money(sl.fee, false)} (${esc(TIERS[sl.t || 'regular'].name)})</dd>
        </dl>
        <div class="mini-chat" id="res-chat" aria-hidden="true"></div>
        <div class="row left">
          <button type="button" class="primary" id="zoom-slabs">See your slabs</button>
          <button type="button" class="ghost" id="zoom-close">Close</button>
        </div>
      </div>`;
    $('#zoom-slabs').addEventListener('click', () => {
      closeZoom();
      if (!stage.hidden) closeStage();
      slabView.box = Math.floor((col.slabs.indexOf(sl)) / SLAB_BOX);
      if (location.hash === '#slabs') route(); else location.hash = '#slabs';
    });
    const rc = $('#res-chat');
    const gv = { grade: sl.g, old: sl.was || '', up: sl.was ? sl.g - sl.was : '', down: sl.was ? sl.was - sl.g : '' };
    const gp = sl.g >= 8 ? L.gradeHigh : sl.g <= 4 ? L.gradeLow : L.gradeMid;
    const cp = sl.was ? (sl.g > sl.was ? L.crackUp : sl.g < sl.was ? L.crackDown : L.crackSame) : null;
    stream.mini(rc, cp || gp, 6, 2400, gv, { caps: sl.g >= 9 || (sl.was && sl.g !== sl.was) });
    stream.chat(cp || gp, 8, 3000, gv, { caps: true });
    $('#zoom-slabs').focus({ preventScroll: true });
  }
  function showSlabZoom(sl) {
    const card = cardIndex.get(sl.c);
    const set = setByCode(sl.s);
    if (!card || !set) return;
    zoomReturn = document.activeElement;
    const pays = slabBuyPrice(card, sl.g);
    $('#zoom-card').innerHTML = `${slabHTML(sl, card, set, true)}
      <div class="details">
        <h3>${esc(card.n)}</h3>
        <p class="vhg-note">VHG ${sl.g}, ${esc(VHG.label[sl.g - 1])}: “${esc(VHG.note[sl.g - 1])}”</p>
        <dl>
          <dt>Set</dt><dd>${esc(set.name)}</dd>
          <dt>Serial</dt><dd>#${esc(sl.id)}</dd>
          <dt>Graded</dt><dd>${sl.at ? esc(new Date(sl.at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })) : '—'}</dd>
          <dt>Raw card</dt><dd>${priceText(card) || 'No price'}</dd>
          <dt>In this slab</dt><dd>${typeof card.p === 'number' ? money(slabValue(card, sl.g)) : 'No price'}</dd>
          <dt>Fee paid</dt><dd>${money(sl.fee, false)}${sl.t ? ` (${esc(TIERS[sl.t].name)})` : ''}</dd>
          ${sl.was ? `<dt>Before</dt><dd>Cracked from a VHG ${sl.was}</dd>` : ''}
        </dl>
        <div class="vhg-offer crack-offer">
          <p class="vhg-h">Crack it and resubmit</p>
          <div class="tiers">${tierButtons(card, 'zoom-crack')}</div>
          <p class="src">The slab is broken open and the card goes back to VHG for a new grade. It comes back one grade up, the same, or one grade down.</p>
        </div>
        <div class="vhg-offer crack-keep">
          <p class="vhg-h">Crack it and keep the card</p>
          <p class="src">The slab is broken open and the card goes back in your binder as a raw card. No fee.</p>
          <button type="button" class="ghost" id="zoom-crack-keep">Crack it, back to the binder</button>
        </div>
        <div class="row left">
          ${pays > 0 ? `<button type="button" class="ghost" id="zoom-sell-slab">Sell to the shop for ${money(pays)}</button>` : ''}
          <button type="button" class="ghost" id="zoom-close">Close</button>
        </div>
      </div>`;
    zoom.hidden = false;
    for (const b of $$('[data-tier]', $('#zoom-card'))) b.addEventListener('click', () => {
      const t = b.dataset.tier;
      askConfirm(`Crack the VHG ${sl.g} ${card.n} and send it back for ${TIERS[t].name} grading for ${money(tierFee(card, t), false)}? The old slab is gone for good.`, 'Crack it', () => {
        const old = crackSlab(col, sl);
        if (!old) return;
        zoom.hidden = false;
        gradeCard(card, set, t, old);
        if (view === 'slabs') renderSlabs();
      }, true);
    });
    $('#zoom-crack-keep').addEventListener('click', () => askConfirm(`Crack the VHG ${sl.g} ${card.n} and put the card back in your binder? The slab is gone for good.`, 'Crack it', () => {
      if (!crackSlab(col, sl)) return;
      if (!saveCollection(store, col)) toast('This browser would not save the collection.');
      closeZoom();
      updateTally();
      toast(`${card.n} is back in your binder.`);
      route();
      checkBadges();
    }));
    const sell = $('#zoom-sell-slab');
    if (sell) sell.addEventListener('click', () => askConfirm(`Sell your VHG ${sl.g} ${card.n} to the shop for ${money(pays)}? The slab leaves your collection.`, 'Sell it', () => {
      const paid = sellSlab(col, sl, card);
      saveCollection(store, col);
      closeZoom();
      updateTally();
      toast(`Sold the slab for ${money(paid)}.`);
      renderSlabs();
      checkBadges();
    }));
    $('#zoom-close').focus({ preventScroll: true });
  }
  let zoomDirty = false;
  function closeZoom() {
    gradeToken++;
    replayToken++;
    if (zoomDirty) { zoomDirty = false; if (view === 'binder') renderBinder(); }
    zoom.hidden = true;
    $('#zoom-card').innerHTML = '';
    zoom.classList.remove('chatting');
    $('#zoom-chat').innerHTML = '';
    if (zoomReturn && zoomReturn.focus) zoomReturn.focus({ preventScroll: true });
  }
  zoom.addEventListener('click', (e) => {
    if (e.target === zoom || e.target.id === 'zoom-close') closeZoom();
  });

  // ---------- Binder ----------
  const SORTS = [['number', 'Card number'], ['name', 'Name'], ['color', 'Colour'], ['rarity', 'Rarity'], ['value', 'Value'], ['artist', 'Artist']];
  try {
    const p = JSON.parse(store.getItem(PREFS_KEY) || '{}');
    if (setByCode(p.set)) binder.set = p.set;
    if (['grid', 'pages', 'missing', 'list', 'artists'].includes(p.layout)) binder.layout = p.layout;
    if (SORTS.some(([k]) => k === p.sort)) binder.sort = p.sort;
    if (p.feed === false) prefs.feed = false;
    prefs.packValue = p.packValue === true;
    prefs.binderValue = p.binderValue === true;
    if (p.shelf === 'starters' || p.shelf === 'boxes') prefs.shelf = p.shelf;
    if (CURRENCIES.some(([c]) => c === p.currency)) prefs.currency = p.currency;
    if (SHOP.choices.includes(Number(p.shopPct))) setShopPercent(p.shopPct);
    if (p.market === false) prefs.market = false;
    if ([1, 2, 3, 4].includes(p.mode)) prefs.mode = p.mode;
    prefs.modeSeen = p.modeSeen === true;
  } catch { /* defaults */ }
  if (!prefs.currency) prefs.currency = currencyForLocale((navigator.languages && navigator.languages[0]) || navigator.language);
  setCurrency(prefs.currency, rates);
  MARKET.on = prefs.market !== false;
  function savePrefs() {
    try {
      store.setItem(PREFS_KEY, JSON.stringify({ set: binder.set, layout: binder.layout, packValue: prefs.packValue, binderValue: prefs.binderValue, shelf: prefs.shelf, currency: prefs.currency, shopPct: SHOP.percent, market: MARKET.on, sort: binder.sort, feed: prefs.feed, mode: prefs.mode, modeSeen: prefs.modeSeen }));
    } catch { /* ignore */ }
  }
  const wide = window.matchMedia('(min-width: 860px)');

  $('#f-colors').innerHTML = COLOR_KEYS.map(([k, label, bg]) =>
    `<button type="button" data-color="${k}" aria-pressed="false" title="${label}" aria-label="${label}" style="background:${bg}">${k}</button>`).join('');

  function renderSetTabs() {
    $('#set-tabs').innerHTML = SETS.map((s) => {
      const p = progressFor(s.code);
      const pct = p ? (p.owned / p.total) * 100 : 0;
      return `<button type="button" class="set-tab" role="tab" data-set="${s.code}" aria-selected="${s.code === binder.set}">
        <strong>${esc(s.short)}</strong>
        <span>${p ? `${p.owned} / ${p.total} · ${Math.floor(pct)}%` : `${col.packs[s.code] || 0} packs`}</span>
        <div class="mini-bar" aria-hidden="true"><i style="width:${pct.toFixed(1)}%"></i></div>
      </button>`;
    }).join('');
  }

  // Value of the binder: this set, and every set together once their prices have loaded.
  const binderToggle = $('#binder-value');
  binderToggle.checked = prefs.binderValue;
  binderToggle.addEventListener('change', () => {
    prefs.binderValue = binderToggle.checked;
    savePrefs();
    renderBinder();
  });
  function binderValueHTML(set, cards) {
    if (!binderVal()) return '';
    const here = collectionValue(col, cards);
    let all = 0, unpriced = 0, waiting = 0;
    const spent = spentAtSealed(col);
    for (const s of SETS) {
      const list = setCache.get(s.code);
      if (!list) { if (col.packs[s.code] || (col.decks || {})[s.code] || (col.boxes || {})[s.code]) { waiting++; loadSet(s.code).then(() => { if (binderVal() && !$('#view-binder').hidden) renderBinder(); }).catch(() => {}); } continue; }
      const v = collectionValue(col, list);
      all += v.total; unpriced += v.unpriced;
    }
    const diff = all - spent;
    return `<div class="value-stats">
      <span>${esc(set.short)} cards <b>${money(here.total)}</b></span>
      <span>Whole binder <b>${waiting ? '…' : money(all)}</b></span>
      ${spent && !waiting ? `<span>${(col.opened ? 1 : 0) + (deckCount() ? 1 : 0) + (boxCount() ? 1 : 0) > 1 ? 'Everything opened' : boxCount() ? 'Boxes' : deckCount() ? 'Decks' : 'Packs'} at sealed value <b>${money(spent)}</b></span><span class="${diff >= 0 ? 'win' : 'loss'}">${diff >= 0 ? 'Up' : 'Down'} <b>${money(Math.abs(diff))}</b></span>` : ''}
      ${unpriced ? `<span class="src">${unpriced} ${unpriced === 1 ? 'card has' : 'cards have'} no price</span>` : ''}
      <span class="src">${priceNote(set.code, cards)}</span>
    </div>`;
  }

  function filtered(cards) {
    const q = binder.q.trim().toLowerCase();
    return cards.filter((c) => {
      const n = col.cards[c.id] || 0;
      if (binder.owned === 'owned' && !n) return false;
      if (binder.owned === 'missing' && n) return false;
      if (binder.owned === 'dupes' && n < 2) return false;
      if (binder.rarity && c.r !== binder.rarity) return false;
      if (binder.owned === 'wish' && !wished(c.id)) return false;
      if (binder.colors.size && !binder.colors.has(colorKey(c))) return false;
      if (binder.artist && c.a !== binder.artist) return false;
      if (q && !c.n.toLowerCase().includes(q) && !String(c.a || '').toLowerCase().includes(q)) return false;
      return true;
    }).sort(binderSort());
  }
  function binderSort() {
    const num = (c) => parseInt(c.cn, 10) || 0;
    const byNum = (a, b) => num(a) - num(b) || String(a.cn).localeCompare(String(b.cn));
    switch (binder.sort) {
      case 'name': return (a, b) => a.n.localeCompare(b.n) || byNum(a, b);
      case 'color': return (a, b) => COLOR_ORDER.indexOf(colorKey(a)) - COLOR_ORDER.indexOf(colorKey(b)) || byNum(a, b);
      case 'rarity': return (a, b) => RARITY_ORDER[a.r] - RARITY_ORDER[b.r] || byNum(a, b);
      case 'value': return (a, b) => (typeof b.p === 'number' ? b.p : -1) - (typeof a.p === 'number' ? a.p : -1) || byNum(a, b);
      case 'artist': return (a, b) => String(a.a).localeCompare(String(b.a)) || a.n.localeCompare(b.n);
      default: return byNum;
    }
  }
  const COLOR_ORDER = ['W', 'U', 'B', 'R', 'G', 'M', 'C', 'L'];
  function pocketMarks(c) {
    return `${wished(c.id) ? '<span class="pk-wish" title="On your wishlist">★</span>' : ''}${(col.notes || {})[c.id] ? '<span class="pk-note" title="Has a note">✎</span>' : ''}${r19.signedMark(c.id)}`;
  }

  function pocketHTML(c) {
    const n = col.cards[c.id] || 0;
    if (!n) {
      return `<button type="button" class="pocket" data-id="${esc(c.id)}" aria-label="Missing: ${esc(c.n)}"><span class="num">${esc(c.cn)}</span><span class="nm">${esc(c.n)}</span><span class="rar ${c.r}" title="${c.r}"></span>${pocketMarks(c)}</button>`;
    }
    const pr = (col.prot || {})[c.id];
    return `<button type="button" class="pocket owned${bk(c)}${pr ? ` prot-${pr}` : ''}" data-id="${esc(c.id)}" aria-label="${esc(c.n)}, ${n} ${n === 1 ? 'copy' : 'copies'}${pr ? `, in a ${PROTECT[pr].toLowerCase()}` : ''}">${pocketMarks(c)}
      <img src="${esc(imageUrl(c, 'normal'))}" alt="" loading="lazy" decoding="async">${n > 1 ? `<span class="qty">×${n}</span>` : ''}${binderVal() && priceText(c, n) ? `<span class="price">${priceText(c, n)}</span>` : ''}</button>`;
  }

  function renderBinder() {
    renderSetTabs();
    const set = setByCode(binder.set);
    const body = $('#binder-body');
    const stats = $('#binder-stats');
    const cards = setCache.get(set.code);
    if (!cards) {
      stats.innerHTML = '';
      body.innerHTML = `<div class="empty"><svg class="spinner" viewBox="0 0 40 40" aria-hidden="true"><use href="#sigil"/></svg><p>Fetching the ${esc(set.short)} checklist…</p></div>`;
      loadSet(set.code).catch(() => {
        if (binder.set !== set.code) return;
        body.innerHTML = `<div class="empty" role="alert"><p>The ${esc(set.short)} checklist could not be fetched from Scryfall.</p><button type="button" class="primary" id="binder-retry">Try again</button></div>`;
        $('#binder-retry').addEventListener('click', renderBinder);
      });
      return;
    }
    const p = setProgress(col, cards);
    const br = p.byRarity;
    const rbar = (label, o) => o.total ? `<div class="rbar"><span>${label}</span><div class="mini-bar"><i style="width:${((o.owned / o.total) * 100).toFixed(1)}%"></i></div><b>${o.owned}/${o.total}</b></div>` : '';
    stats.innerHTML = `<span class="big">${p.owned} / ${p.total}</span>
      <span>${((p.owned / p.total) * 100).toFixed(1)}% of ${esc(set.name)}${p.owned === p.total ? ' · <b class="done">Complete</b>' : ` · <b>${p.total - p.owned}</b> missing`}</span>
      <div class="rbars">${rbar('Rares', br.rare)}${rbar('Uncommons', br.uncommon)}${rbar('Commons', br.common)}</div>
      <span><b>${p.copies}</b> cards in all · <b>${col.packs[set.code] || 0}</b> ${(col.packs[set.code] || 0) === 1 ? 'pack' : 'packs'}${(col.decks || {})[set.code] ? ` and <b>${col.decks[set.code]}</b> starter ${col.decks[set.code] === 1 ? 'deck' : 'decks'}` : ''}${(col.boxes || {})[set.code] ? ` and <b>${col.boxes[set.code]}</b> booster ${col.boxes[set.code] === 1 ? 'box' : 'boxes'}` : ''} opened</span>
      ${binderValueHTML(set, cards)}`;

    if (binder.layout !== 'pages') lastSpread = null;
    if (binder.layout === 'artists') { body.innerHTML = binder.artistPage ? artistPageHTML(binder.artistPage) : artistsHTML(); return; }
    if (binder.layout === 'missing') { body.innerHTML = missingHTML(set, cards); return; }
    if (binder.layout === 'list') { body.innerHTML = checklistHTML(set, cards, p); return; }
    const list = filtered(cards);
    const pill = binder.artist ? `<p class="artist-pill">Cards by <b>${esc(binder.artist)}</b><button type="button" class="link-btn" id="artist-clear">Show every artist</button></p>` : '';
    if (!list.length) {
      body.innerHTML = `${lvl() >= 4 ? r19.catHTML() : ''}${pill}<div class="empty"><p>No cards match these filters.</p>${p.owned ? '' : `<button type="button" class="primary" data-open="${set.code}">Open a ${esc(set.short)} pack</button>`}</div>`;
      return;
    }
    if (binder.layout === 'grid') {
      body.innerHTML = `${lvl() >= 4 ? r19.catHTML() : ''}${pill}<div class="grid-all">${list.map(pocketHTML).join('')}</div>`;
      return;
    }
    const perPage = 9;
    const pagesPerSpread = wide.matches ? 2 : 1;
    const per = perPage * pagesPerSpread;
    const spreads = Math.ceil(list.length / per);
    // page -1 is the closed front cover and page `spreads` the back cover
    binder.page = Math.min(Math.max(-1, binder.page), spreads);
    const dir = turnDir;
    turnDir = 0;
    let inner;
    let label;
    let leaf = null;
    if (binder.page === -1) {
      inner = `<div class="bcover front${dir ? ' swing' : ''}${coverStyle(set.code) ? ' tinted' : ''}" id="cover" role="button" tabindex="0" aria-label="Open the ${esc(set.short)} binder"${coverStyle(set.code)}>
        <div class="bc-face"><b class="bc-logo">Magic</b><span class="bc-tg">The Gathering</span><span class="bc-set">${esc(set.name)}</span><small>${p.owned} of ${p.total} cards</small><em>Tap to open</em></div></div>`;
      label = 'Front cover';
    } else if (binder.page === spreads) {
      inner = `<div class="bcover back${dir ? ' swing' : ''}${coverStyle(set.code) ? ' tinted' : ''}" id="cover" role="button" tabindex="0" aria-label="Back to the last page"${coverStyle(set.code)}>
        <div class="bc-face"><span class="bc-mark">${esc(col.title || DEFAULT_TITLE)}</span></div></div>`;
      label = 'Back cover';
    } else {
      const start = binder.page * per;
      const pages = [];
      for (let k = 0; k < pagesPerSpread; k++) {
        const slice = list.slice(start + k * perPage, start + (k + 1) * perPage);
        if (!slice.length && k > 0) { pages.push('<div class="page" aria-hidden="true"></div>'); continue; }
        pages.push(`<div class="page">${slice.map(pocketHTML).join('')}</div>`);
      }
      const firstPage = binder.page * pagesPerSpread + 1;
      const totalPages = Math.ceil(list.length / perPage);
      label = pagesPerSpread === 2 ? `Pages ${firstPage}–${Math.min(firstPage + 1, totalPages)} of ${totalPages}` : `Page ${firstPage} of ${totalPages}`;
      const prev = lastSpread;
      lastSpread = { set: set.code, page: binder.page, pages, single: pagesPerSpread === 1, n: list.length };
      leaf = dir && prev && prev.set === set.code && prev.page === binder.page - dir && prev.single === lastSpread.single && prev.n === list.length && !reduceMotion() ? { dir, old: prev.pages } : null;
      inner = `<div class="cover" id="cover"><div class="spread ${pagesPerSpread === 1 ? 'single' : ''}${leaf ? '' : dir > 0 ? ' turn-f' : dir < 0 ? ' turn-b' : ''}">${pages.join('')}</div></div>`;
    }
    if (binder.page < 0 || binder.page >= spreads) lastSpread = null;
    body.innerHTML = `${lvl() >= 4 ? r19.catHTML() : ''}${pill}${inner}
      <div class="pager"><button type="button" id="pg-prev" aria-label="Previous page" ${binder.page === -1 ? 'disabled' : ''}>‹</button>
      <span>${label}</span>
      <button type="button" id="pg-next" aria-label="Next page" ${binder.page >= spreads ? 'disabled' : ''}>›</button></div>
      ${binder.page === -1 ? `<div class="cover-pick" role="group" aria-label="Binder colour"><span>Binder colour</span>${Object.entries(COVERS).map(([k, [name, c]]) =>
        `<button type="button" data-cover="${k}" style="--sw:${c}" aria-pressed="${col.covers[set.code] === k}" title="${name}" aria-label="${name}"></button>`).join('')}
        <button type="button" class="link-btn" data-cover="" ${col.covers[set.code] ? '' : 'hidden'}>Plain brown</button></div>` : ''}`;
    $('#pg-prev').addEventListener('click', () => turn(-1));
    $('#pg-next').addEventListener('click', () => turn(1));
    bindSwipe($('#cover'));
    if (leaf) flipLeaf(leaf.dir, leaf.old, lastSpread.pages, lastSpread.single);
  }

  const reduceMotion = () => !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  // A page turn like a real binder: the sheet lifts at the rings and swings over to the other side.
  // The old page stays under it until the sheet lands, then the new pages are just there.
  function flipLeaf(dir, oldPages, newPages, single) {
    const spread = $('#cover .spread');
    if (!spread) return;
    const face = (h, cls) => `<div class="lf-face ${cls}">${h}</div>`;
    const blank = '<div class="page sheet-back" aria-hidden="true"></div>';
    let html;
    if (single) {
      html = dir > 0
        ? `<div class="leaf one fwd" aria-hidden="true">${face(oldPages[0], 'front')}${face(blank, 'back')}</div>`
        : `<div class="under one" aria-hidden="true">${oldPages[0]}</div><div class="leaf one bwd" aria-hidden="true">${face(newPages[0], 'front')}${face(blank, 'back')}</div>`;
    } else {
      html = dir > 0
        ? `<div class="under left" aria-hidden="true">${oldPages[0]}</div><div class="leaf right" aria-hidden="true">${face(oldPages[1], 'front')}${face(newPages[0], 'back')}</div>`
        : `<div class="under right" aria-hidden="true">${oldPages[1]}</div><div class="leaf left" aria-hidden="true">${face(oldPages[0], 'front')}${face(newPages[1], 'back')}</div>`;
    }
    spread.insertAdjacentHTML('beforeend', html);
    spread.classList.add('flipping');
    const done = () => { spread.querySelectorAll('.leaf, .under').forEach((x) => x.remove()); spread.classList.remove('flipping'); };
    const lf = spread.querySelector('.leaf');
    lf.addEventListener('animationend', done, { once: true });
    setTimeout(done, 1400);
  }

  // Artists across every set you've opened, with how many of their cards you have.
  function artistGroups() {
    const map = new Map();
    for (const st of SETS) {
      const cards = setCache.get(st.code);
      if (!cards) continue;
      for (const c of cards) {
        if (!c.a || isBasicLand(c)) continue;
        const g = map.get(c.a) || { name: c.a, total: 0, owned: 0, cards: [] };
        g.total++;
        if (col.cards[c.id]) g.owned++;
        g.cards.push([st, c]);
        map.set(c.a, g);
      }
    }
    return [...map.values()].sort((a, b) => b.owned - a.owned || b.total - a.total || a.name.localeCompare(b.name));
  }
  function artistsHTML() {
    loadOwnedSets(() => { if (view === 'binder' && binder.layout === 'artists' && !binder.artistPage) renderBinder(); });
    const groups = artistGroups();
    if (!groups.length) return '<div class="empty"><p>Fetching the sets…</p></div>';
    return `<p class="src artists-note">Every artist in the sets loaded so far, with how many of their cards you have. Tap one to see their page.</p>
      <ul class="artists">${groups.map((g) => {
        const thumbs = g.cards.filter(([, c]) => col.cards[c.id]).slice(0, 3);
        return `<li><button type="button" class="artist" data-artist="${esc(g.name)}">
          <span class="ar-thumbs">${thumbs.map(([, c]) => `<img src="${esc(imageUrl(c, 'normal'))}" alt="" loading="lazy" decoding="async">`).join('') || '<i></i>'}</span>
          <b>${esc(g.name)}</b><span>${g.owned} of ${g.total}</span><span class="mini-bar"><i style="width:${((g.owned / g.total) * 100).toFixed(1)}%"></i></span></button></li>`;
      }).join('')}</ul>`;
  }
  function artistPageHTML(name) {
    const g = artistGroups().find((x) => x.name === name);
    if (!g) { binder.artistPage = ''; return artistsHTML(); }
    const bySet = SETS.map((st) => [st, g.cards.filter(([s]) => s === st).map(([, c]) => c)]).filter(([, l]) => l.length);
    return `<div class="artist-page"><button type="button" class="link-btn" id="artists-back">‹ All artists</button>
      <h2>${esc(name)}</h2><p class="src">${g.owned} of ${g.total} cards in your collection</p>
      ${bySet.map(([st, l]) => `<h3 class="miss-h">${esc(st.name)} <span>${l.filter((c) => col.cards[c.id]).length} of ${l.length}</span></h3>
        <div class="grid-all">${l.map((c) => pocketHTML(c).replace('data-id=', `data-artcard="${esc(st.code)}|${esc(c.id)}" data-x=`)).join('')}</div>`).join('')}</div>`;
  }

  // The set's checklist, printed like the folded sheet that came in a starter deck.
  // A box is ticked for every card you own.
  function checklistHTML(set, cards, p) {
    const num = (c) => parseInt(c.cn, 10) || 0;
    const list = cards.slice().sort((a, b) => num(a) - num(b) || String(a.cn).localeCompare(String(b.cn)) || a.n.localeCompare(b.n));
    const R = { rare: 'R', uncommon: 'U', common: 'C' };
    const items = list.map((c) => {
      const n = col.cards[c.id] || 0;
      const inner = `<span class="ps-box" aria-hidden="true">${n ? '✓' : ''}</span><span class="ps-n">${esc(c.cn)}</span><span class="ps-name">${esc(c.n)}</span>${n > 1 ? `<span class="ps-x">×${n}</span>` : ''}<span class="ps-r">${R[c.r] || ''}</span>`;
      return n
        ? `<li><button type="button" class="ps-item owned" data-id="${esc(c.id)}" aria-label="${esc(c.n)}, owned">${inner}</button></li>`
        : `<li><span class="ps-item" aria-label="${esc(c.n)}, missing">${inner}</span></li>`;
    }).join('');
    return `<article class="poster" aria-label="${esc(set.name)} checklist">
      <header class="ps-head"><p class="ps-kicker">Card checklist</p><h2>${esc(set.name)}</h2>
        <p class="ps-sub">${p.total} cards · ${esc(String(set.year || ''))}</p>
        <p class="ps-got">You have <b>${p.owned}</b> of <b>${p.total}</b>${p.owned === p.total ? ' · every box is ticked' : ''}</p></header>
      <ol class="ps-list">${items}</ol>
      <footer class="ps-foot"><span>R rare · U uncommon · C common</span><button type="button" class="ghost" id="ps-print">Print it</button></footer>
    </article>`;
  }

  // Every card still missing from the set, rarest first, with what it would cost to finish.
  function missingHTML(set, cards) {
    const q = binder.q.trim().toLowerCase();
    const miss = cards.filter((c) => !col.cards[c.id] && (!binder.rarity || c.r === binder.rarity)
      && (!binder.colors.size || binder.colors.has(colorKey(c))) && (!q || c.n.toLowerCase().includes(q)));
    if (!cards.some((c) => !col.cards[c.id])) {
      return `<div class="empty"><p><b>Complete.</b> You own every card in ${esc(set.name)}.</p></div>`;
    }
    if (!miss.length) return '<div class="empty"><p>No missing cards match these filters.</p></div>';
    const cost = sumValue(miss);
    const groups = ['rare', 'uncommon', 'common'].map((r) => [r, miss.filter((c) => c.r === r).sort((a, b) => (b.p || 0) - (a.p || 0))]).filter(([, l]) => l.length);
    const name = { rare: 'Rares', uncommon: 'Uncommons', common: 'Commons' };
    return `<div class="missing">
      <p class="miss-total">${miss.length} ${miss.length === 1 ? 'card' : 'cards'} missing · <b>${money(cost.total)}</b> to buy them at market prices${cost.unpriced ? ` (${cost.unpriced} without a price)` : ''} <button type="button" class="link-btn" id="copy-missing">Copy the list</button></p>
      ${groups.map(([r, l]) => `<h3 class="miss-h">${name[r]} <span>${l.length}</span></h3>
        <ul class="miss-list">${l.map((c) => `<li><button type="button" class="star" data-wish="${esc(c.id)}" aria-pressed="${wished(c.id)}" aria-label="Wishlist ${esc(c.n)}">${wished(c.id) ? '★' : '☆'}</button><span class="rar ${c.r}"></span><span class="num">${esc(c.cn)}</span><span class="nm">${esc(c.n)}</span><span class="pr">${priceText(c) || '—'}</span></li>`).join('')}</ul>`).join('')}
    </div>`;
  }

  function turn(d) {
    turnDir = d;
    binder.page += d;
    renderBinder();
  }

  function bindSwipe(el) {
    let x0 = null;
    el.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') x0 = e.clientX; });
    el.addEventListener('pointerup', (e) => {
      if (x0 === null) return;
      const dx = e.clientX - x0;
      x0 = null;
      if (Math.abs(dx) > 60) {
        const next = $(dx < 0 ? '#pg-next' : '#pg-prev');
        if (next && !next.disabled) turn(dx < 0 ? 1 : -1);
      }
    });
  }

  $('#set-tabs').addEventListener('click', (e) => {
    const t = e.target.closest('[data-set]');
    if (!t) return;
    binder.set = t.dataset.set;
    binder.page = -1;
    savePrefs();
    renderBinder();
  });
  $('#binder-body').addEventListener('click', (e) => {
    const open = e.target.closest('[data-open]');
    if (open) { openStage(open.dataset.open); return; }
    const cov = e.target.closest('.bcover');
    if (cov) { turn(cov.classList.contains('front') ? 1 : -1); return; }
    if (e.target.closest('#ps-print')) { window.print(); return; }
    const cv = e.target.closest('[data-cover]');
    if (cv) { if (cv.dataset.cover) col.covers[binder.set] = cv.dataset.cover; else delete col.covers[binder.set]; saveCollection(store, col); renderBinder(); return; }
    if (e.target.closest('#copy-missing')) { copyList(missingNames(), 'missing list'); return; }
    if (e.target.closest('#artist-clear')) { binder.artist = ''; binder.page = 0; renderBinder(); return; }
    const ar = e.target.closest('[data-artist]');
    if (ar) { binder.artistPage = ar.dataset.artist; renderBinder(); window.scrollTo({ top: 0 }); return; }
    if (e.target.closest('#artists-back')) { binder.artistPage = ''; renderBinder(); return; }
    const ac = e.target.closest('[data-artcard]');
    if (ac) { const [code, id] = ac.dataset.artcard.split('|'); const c = (setCache.get(code) || []).find((x) => x.id === id); if (c) showZoom(c, setByCode(code)); return; }
    const wb = e.target.closest('[data-wish]');
    if (wb) { const on = toggleWish(col, wb.dataset.wish); saveCollection(store, col); wb.setAttribute('aria-pressed', String(on)); wb.textContent = on ? '★' : '☆'; return; }
    const p = e.target.closest('.pocket[data-id], .ps-item.owned');
    const cards = setCache.get(binder.set);
    const c = p && cards && cards.find((x) => x.id === p.dataset.id);
    if (c) showZoom(c, setByCode(binder.set));
  });
  $('#binder-body').addEventListener('keydown', (e) => {
    const cov = e.target.closest && e.target.closest('.bcover');
    if (!cov || (e.key !== 'Enter' && e.key !== ' ')) return;
    e.preventDefault();
    turn(cov.classList.contains('front') ? 1 : -1);
    const again = $('#pg-next');
    if (again) again.focus();
  });
  $('#f-search').addEventListener('input', (e) => { binder.q = e.target.value; binder.page = 0; renderBinder(); });
  $('#f-owned').addEventListener('change', (e) => { binder.owned = e.target.value; binder.page = 0; renderBinder(); });
  $('#f-rarity').addEventListener('change', (e) => { binder.rarity = e.target.value; binder.page = 0; renderBinder(); });
  const sortSel = $('#f-sort');
  sortSel.innerHTML = SORTS.map(([k, label]) => `<option value="${k}"${k === binder.sort ? ' selected' : ''}>Sort: ${label}</option>`).join('');
  sortSel.addEventListener('change', (e) => { binder.sort = e.target.value; binder.page = 0; savePrefs(); renderBinder(); });
  $('#f-colors').addEventListener('click', (e) => {
    const b = e.target.closest('[data-color]');
    if (!b) return;
    const k = b.dataset.color;
    if (binder.colors.has(k)) binder.colors.delete(k); else binder.colors.add(k);
    b.setAttribute('aria-pressed', String(binder.colors.has(k)));
    binder.page = 0;
    renderBinder();
  });
  $$('.seg [data-layout]').forEach((b) => b.addEventListener('click', () => {
    binder.layout = b.dataset.layout;
    $$('.seg [data-layout]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    savePrefs();
    renderBinder();
  }));
  $$('.seg [data-layout]').forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.layout === binder.layout)));
  wide.addEventListener('change', () => { if (!$('#view-binder').hidden) renderBinder(); });

  // Export, import and reset
  $('#btn-export').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(col, null, 1)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'pack-ritual-collection.json';
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  });
  $('#file-import').addEventListener('change', async (e) => {
    const file = e.target.files && e.target.files[0];
    e.target.value = '';
    if (!file) return;
    try {
      const next = sanitizeCollection(JSON.parse(await file.text()));
      const count = Object.keys(next.cards).length;
      if (!count) { toast('That file has no cards in it.'); return; }
      col = next;
      saveCollection(store, col);
      updateTally();
      checkBadges();
      renderBinder();
      updateShelfMeta();
      toast(`Imported ${count} different cards.`);
    } catch {
      toast('That file could not be read as a collection.');
    }
  });
  const confirmBox = $('#confirm');
  let onConfirm = null;
  function askConfirm(text, yes, fn, danger = false) {
    $('#confirm-text').textContent = text;
    $('#confirm-yes').textContent = yes;
    $('#confirm-yes').classList.toggle('danger', danger);
    onConfirm = fn;
    confirmBox.hidden = false;
    $('#confirm-no').focus();
  }
  $('#btn-reset').addEventListener('click', () => {
    askConfirm(`Empty the binder? This removes all ${Object.keys(col.cards).length} different cards, your slabs, badges, bank and the pack, deck and box counts from this browser.`, 'Reset', () => {
      col = emptyCollection();
      saveCollection(store, col);
      updateTally();
      renderBinder();
      updateShelfMeta();
      toast('The binder is empty again.');
      lyle = null;
      if (lvl() >= 2) showIntro();
    }, true);
  });
  $('#confirm-no').addEventListener('click', () => { confirmBox.hidden = true; onConfirm = null; });
  $('#confirm-yes').addEventListener('click', () => {
    confirmBox.hidden = true;
    const fn = onConfirm;
    onConfirm = null;
    if (fn) fn();
  });

  // ---------- Market swings ----------
  const pct = (x) => `${x >= 0 ? '▲' : '▼'} ${Math.abs(x * 100).toFixed(1)}%`;
  function marketNote(code) {
    if (!MARKET.on) return '';
    const m = setMood(code);
    return ` Today's market has ${esc(setByCode(code).short)} ${m >= 1 ? 'up' : 'down'} ${Math.abs((m - 1) * 100).toFixed(1)}% on the real price.`;
  }
  function setMarket(on) {
    MARKET.on = !!on;
    prefs.market = MARKET.on;
    savePrefs();
    for (const [code, cards] of setCache) applyMarket(cards, code, marketDay());
    renderTicker();
  }
  // ---------- Hearsay: a made-up hobby feed on the left ----------
  // Headlines and the day's price moves sit beside posts from pretend collectors.
  // New posts pop in at the top now and then. Nothing scrolls on its own, so nothing stops on hover.
  const feedEl = $('#feed');
  const feedList = $('#feed-list');
  const feedTab = $('#feed-tab');
  const feedPop = $('#feed-pop');
  const feedWide = window.matchMedia('(min-width: 1180px)');
  let feedOpen = feedWide.matches && prefs.feed !== false;
  let feedUnread = 0;
  let feedTimer = 0;
  let popTimer = 0;
  let feedSeq = 0;
  const feedPick = (arr, r = Math.random) => arr[Math.floor(r() * arr.length)];
  function feedAgo(t) {
    const m = Math.max(0, Math.round((Date.now() - t) / 60000));
    if (m < 1) return 'now';
    if (m < 60) return `${m}m`;
    return `${Math.floor(m / 60)}h`;
  }
  function feedCounts(r) {
    const n = (k) => Math.floor(r() * r() * k);
    return `<span title="Replies">💬 ${n(40)}</span><span title="Passed on">⟳ ${n(90)}</span><span title="Hearts">♥ ${n(400)}</span>`;
  }
  // A post: who wrote it, when, and its body (already escaped HTML).
  function feedPostHTML(o, r = Math.random) {
    const who = o.who;
    return `<li class="fd-post${o.kind ? ` fd-${o.kind}` : ''}" data-t="${o.t}">
      <span class="fd-av" style="background:${who.c}" aria-hidden="true">${esc(who.n[0])}</span>
      <div class="fd-body"><p class="fd-by"><b>${esc(who.n)}${r19.verified(who.n)}</b><span>@${esc(who.h)}</span><time>${feedAgo(o.t)}</time></p>
      <p class="fd-text">${o.html}</p>
      <p class="fd-counts">${feedCounts(r)}</p></div></li>`;
  }
  function feedRandomPost(r = Math.random, t = Date.now()) {
    if (r() < 0.3) return { who: feedPick(FEED_NEWS, r), html: esc(feedPick(TICKER, r)), t, kind: 'news' };
    return { who: feedPick(FEED_PEOPLE, r), html: esc(feedPick(FEED, r)), t };
  }
  function feedSetsHTML(day) {
    return `<span class="fd-sets">${PACK_SETS.map((s) => { const c = setChange(s.code, day); return `<span class="${c >= 0 ? 'up' : 'down'}">${esc(s.short)} ${pct(c)}</span>`; }).join('')}</span>`;
  }
  function renderTicker() {
    if (!feedList) return;
    const day = marketDay();
    const now = Date.now();
    const news = MARKET.on ? marketNews(day) : null;
    const rng = makeRng(day * 7 + 3);
    const posts = [];
    if (news) posts.push({ who: FEED_NEWS[0], html: `<b class="fd-flag">Market</b> ${esc(news.head)}`, t: now - 9 * 60000, kind: 'news' });
    if (MARKET.on) posts.push({ who: FEED_PRICES, html: `Today's set moves${feedSetsHTML(day)}`, t: now - 24 * 60000, kind: 'prices' });
    for (let i = 0; i < 12; i++) posts.push(feedRandomPost(rng, now - (35 + i * (8 + Math.floor(rng() * 14))) * 60000));
    posts.sort((x, y) => y.t - x.t);
    feedList.innerHTML = posts.map((o) => feedPostHTML(o, rng)).join('');
    pinCotd();
    r19.renderTrending();
  }
  // The card of the day stays pinned at the top of Hearsay once a set has loaded.
  function pinCotd() {
    if (!feedList || feedList.querySelector('.fd-pin')) return;
    const cotd = cardOfTheDay();
    if (!cotd) return;
    feedList.insertAdjacentHTML('afterbegin', feedPostHTML({ who: FEED_NEWS[0], html: `<b class="fd-flag">Card of the day</b> ${esc(cotd.text.replace(/^Card of the day(: | is )/, ''))}`, t: Date.now() - 3 * 3600000, kind: 'pin' }));
  }
  function feedRefreshTimes() {
    feedList.querySelectorAll('.fd-post').forEach((li) => { const tm = li.querySelector('time'); if (tm) tm.textContent = feedAgo(Number(li.dataset.t)); });
  }
  function feedShowing() { return feedOpen; }
  function feedBusy() { return !$('#stage').hidden || !$('#zoom').hidden || document.body.classList.contains('locked'); }
  function feedPopUp(o) {
    if (!feedPop || feedShowing() || feedBusy() || lvl() < 3) return;
    feedPop.innerHTML = `<span class="fd-av" style="background:${o.who.c}" aria-hidden="true">${esc(o.who.n[0])}</span><span><b>${esc(o.who.n)}</b> ${o.html}</span>`;
    feedPop.hidden = false;
    requestAnimationFrame(() => feedPop.classList.add('show'));
    clearTimeout(popTimer);
    popTimer = setTimeout(() => { feedPop.classList.remove('show'); setTimeout(() => { if (!feedPop.classList.contains('show')) feedPop.hidden = true; }, 400); }, 6500);
  }
  // Adds one new post at the top. A gentle slide, never a flash.
  function feedPush(o = feedRandomPost()) {
    if (!feedList) return;
    const pin = feedList.firstElementChild && feedList.firstElementChild.classList.contains('fd-pin') ? feedList.firstElementChild : null;
    if (pin) pin.insertAdjacentHTML('afterend', feedPostHTML(o));
    else feedList.insertAdjacentHTML('afterbegin', feedPostHTML(o));
    const li = pin ? pin.nextElementSibling : feedList.firstElementChild;
    li.classList.add('fd-new');
    setTimeout(() => li.classList.remove('fd-new'), 2500);
    while (feedList.children.length > 40) feedList.lastElementChild.remove();
    feedRefreshTimes();
    if (!feedShowing()) { feedUnread++; syncFeed(); feedPopUp(o); }
    feedSeq++;
  }
  function feedLoop() {
    clearTimeout(feedTimer);
    feedTimer = setTimeout(() => { if (!document.hidden) feedPush(r20.feedPost() || r19.feedPost() || feedRandomPost()); feedLoop(); }, 16000 + Math.random() * 16000);
  }
  function syncFeed() {
    document.body.classList.toggle('feed-open', feedOpen && lvl() >= 3);
    document.body.classList.toggle('feed-wide', feedWide.matches);
    feedTab.setAttribute('aria-expanded', String(feedOpen));
    $('#feed-count').textContent = feedUnread ? String(feedUnread) : '';
    const head = $('header.top');
    if (head) document.documentElement.style.setProperty('--head-h', `${head.offsetHeight}px`);
  }
  function setFeed(open) {
    feedOpen = !!open;
    if (feedOpen) { feedUnread = 0; feedPop.classList.remove('show'); feedPop.hidden = true; feedRefreshTimes(); }
    if (feedWide.matches) { prefs.feed = feedOpen; savePrefs(); }
    syncFeed();
  }
  feedTab.addEventListener('click', () => setFeed(true));
  $('#feed-close').addEventListener('click', () => setFeed(false));
  feedPop.addEventListener('click', () => setFeed(true));
  const onFeedWide = () => { feedOpen = feedWide.matches && prefs.feed !== false; syncFeed(); };
  if (feedWide.addEventListener) feedWide.addEventListener('change', onFeedWide);
  window.addEventListener('resize', () => syncFeed());
  // the header grows a row when a mode adds tabs, so the feed below it moves too
  if (window.ResizeObserver) new ResizeObserver(() => syncFeed()).observe($('header.top'));
  syncFeed();
  feedLoop();
  setInterval(() => { if (!document.hidden && feedShowing()) feedRefreshTimes(); }, 60000);

  // ---------- Mail day ----------
  // Booster boxes, slabs back from VHG and parcels from strangers come in a box to open.
  function mailHTML(o) {
    return `<div class="mail" id="mail">
      <p class="mail-title">${esc(o.title)}</p>
      <div class="mbox"><div class="mb-lid"><i></i><i></i></div><div class="mb-body">
        <span class="mb-label"><small>From</small>${esc(o.from)}<small>To</small>The collector</span>
        ${o.fee ? `<span class="mb-customs">Customs<b>${money(o.fee, false)}</b><small>paid on delivery</small></span>` : ''}
        <span class="mb-fragile">Fragile</span></div><div class="mb-peanuts" aria-hidden="true"></div></div>
      ${o.fee ? `<p class="mail-note">This one was shipped from abroad, so customs added a ${money(o.fee, false)} fee. It came out of your bank.</p>` : ''}
      <button type="button" class="primary" id="mail-open">Open the box</button>
      <div class="mini-chat" id="mail-chat" aria-hidden="true"></div>
    </div>`;
  }
  function bindMail(root, o) {
    const btn = $('#mail-open', root);
    const box = $('.mbox', root);
    const chat = $('#mail-chat', root);
    stream.mini(chat, L.mail, 3, 1600);
    stream.mail();
    if (o.fee) { stream.mini(chat, L.customs, 3, 2000, { fee: money(o.fee) }); stream.customs(o.fee); }
    btn.focus({ preventScroll: true });
    let done = false;
    const open = () => {
      if (done) return;
      done = true;
      btn.disabled = true;
      box.classList.add('open');
      const pn = $('.mb-peanuts', root);
      for (let i = 0; i < 46; i++) {
        const p = document.createElement('i');
        p.style.setProperty('--dx', `${Math.round((Math.random() - 0.5) * 340)}px`);
        p.style.setProperty('--dy', `${Math.round(-60 - Math.random() * 170)}px`);
        p.style.setProperty('--r', `${Math.round((Math.random() - 0.5) * 900)}deg`);
        p.style.animationDelay = `${Math.round(Math.random() * 250)}ms`;
        pn.appendChild(p);
      }
      stream.mini(chat, L.mail, 2, 800, {}, { caps: true });
      setTimeout(() => o.onOpen(), 1000);
    };
    btn.addEventListener('click', open);
    box.addEventListener('click', open);
  }

  // ---------- Pack weighing ----------
  function weighPack(r) {
    if (r.torn || r.weighing) return;
    const btn = $('#btn-weigh');
    if (!r.pack) {
      r.weighing = true;
      if (btn) { btn.disabled = true; btn.textContent = 'Warming up the scale…'; }
      const wait = setInterval(() => {
        if (r !== run || r.torn) { clearInterval(wait); return; }
        if (r.pack) { clearInterval(wait); r.weighing = false; weighPack(r); }
        else if (r.error) { clearInterval(wait); if (btn) btn.textContent = 'The scale needs the cards first'; }
      }, 150);
      return;
    }
    r.weighing = true;
    r.weight = r.weight || packWeight(r.pack, r.kind);
    const w = r.weight;
    if (btn) btn.hidden = true;
    const sc = $('#scale');
    sc.hidden = false;
    const read = $('.sc-read b', sc);
    const t0 = performance.now();
    const step = (t) => {
      if (r !== run) return;
      const k = Math.min(1, (t - t0) / 1100);
      read.textContent = (w.grams * (1 - Math.pow(1 - k, 3)) + (k < 1 ? (Math.random() - 0.5) * 0.4 : 0)).toFixed(2);
      if (k < 1) { requestAnimationFrame(step); return; }
      read.textContent = w.grams.toFixed(2);
      const say = { way: 'Way too heavy. Something is off.', heavy: 'A little heavy. Interesting…', light: 'A little light. Hmm.', normal: 'Right on average. The scale won\'t say.' }[w.verdict];
      $('.sc-verdict', sc).textContent = `${say} A sealed ${r.kind === 'starter' ? 'deck' : 'pack'} weighs about ${w.base.toFixed(1)} g.`;
      sc.classList.add(`sc-${w.verdict}`);
      r.weighing = false;
    };
    requestAnimationFrame(step);
    stream.weigh(w);
    const pool = { way: L.weighWay, heavy: L.weighHeavy, light: L.weighLight, normal: L.weighNormal }[w.verdict];
    const chat = $('#scale-chat');
    stream.mini(chat, L.weigh, 3, 1100, { grams: w.grams.toFixed(2) });
    setTimeout(() => stream.mini(chat, pool, 4, 1800, { grams: w.grams.toFixed(2) }), 1200);
  }

  // ---------- Misprints ----------
  const mpClass = (c) => (c && c.err ? ` mp mp-${c.err}` : '');
  function misprintChip(c) {
    const k = c && c.err && misprintKind(c.err);
    return k ? `<span class="chip mpchip">Misprint: ${esc(k.name.toLowerCase())}</span>` : '';
  }
  function announceMisprint(c) {
    const k = misprintKind(c.err);
    if (!k) return;
    stream.misprint(c, k);
    toast(`Misprint! A ${k.name.toLowerCase()} ${c.n}. It goes to your collection room.`);
  }
  function showMisprintZoom(c) {
    const k = misprintKind(c.err);
    const set = setByCode(c.es);
    zoomReturn = document.activeElement;
    $('#zoom-card').innerHTML = `${cardHTML(c, 'large')}
      <div class="details">
        <h3>${esc(c.n)}</h3>
        <div class="chips" style="justify-content:flex-start">${misprintChip(c)}</div>
        <p class="vhg-note">${esc(k.note)}</p>
        <dl>
          <dt>Set</dt><dd>${esc(set.name)}</dd>
          <dt>Normal copy</dt><dd>${typeof c.b === 'number' || typeof (cardIndex.get(c.id) || {}).p === 'number' ? money((cardIndex.get(c.id) || {}).p || 0) : 'No price'}</dd>
          <dt>This misprint</dt><dd>${priceText(c) || 'No price'}</dd>
        </dl>
        <p class="src">Misprints are kept apart from your binder copies, on the misprint shelf in your collection room.</p>
        <button type="button" class="ghost" id="zoom-close">Close</button>
      </div>`;
    zoom.hidden = false;
    $('#zoom-close').focus({ preventScroll: true });
  }

  // ---------- Shady sellers ----------
  let shadyWait = SHADY.gap;
  let forceShady = null;
  const POWER_SET = new Set(['Black Lotus', 'Ancestral Recall', 'Time Walk', 'Timetwister', 'Mox Pearl', 'Mox Sapphire', 'Mox Jet', 'Mox Ruby', 'Mox Emerald']);
  function shadyCard() {
    const lotus = [], power = [], big = [];
    for (const [code, cards] of setCache) {
      for (const c of cards) {
        if (typeof c.p !== 'number') continue;
        if (c.n === 'Black Lotus') lotus.push([c, code]);
        else if (POWER_SET.has(c.n)) power.push([c, code]);
        else if (c.r === 'rare' && c.p >= 800) big.push([c, code]);
      }
    }
    const pool = lotus.length && Math.random() < 0.6 ? lotus : power.length ? power : lotus.length ? lotus : big;
    return pool.length ? pool[Math.floor(Math.random() * pool.length)] : null;
  }
  function maybeShady() {
    if (forceShady === null) {
      if (calm) return;
      if (--shadyWait > 0 || Math.random() >= 1 / SHADY.odds) return;
    }
    const pickd = shadyCard();
    if (!pickd) return;
    shadyWait = SHADY.gap;
    const offer = shadyOffer(pickd[0], pickd[1]);
    const force = forceShady;
    forceShady = null;
    setTimeout(() => showShady(offer, force), 1600);
  }
  const SHADY_MSG = [
    'hey, saw your opening. got a {name} from my grandpa\'s attic. need it gone today, {price}. no refunds lol',
    'yo! {name} for {price}?? estate sale find, 100% real, trust me. friends and family payment only',
    'psst. {name}. {price}. don\'t ask where it came from. first come first served',
    'hi friend!! selling my {name}, moving house, only {price}. pictures later, very busy',
    'got a {name} you might like. {price}, final offer, my cousin says it\'s real',
  ];
  function showShady(offer, force) {
    const dm = $('#dm');
    if (!dm || !dm.hidden) return;
    const msg = SHADY_MSG[Math.floor(Math.random() * SHADY_MSG.length)].replace('{name}', offer.n).replace('{price}', money(offer.price, false));
    dm.innerHTML = `<div class="dm-card" role="dialog" aria-modal="false" aria-labelledby="dm-who">
      <div class="dm-head"><span class="dm-av" aria-hidden="true">?</span><div><b id="dm-who">${esc(offer.seller)}</b><small>New message · 0 reviews · joined today</small></div>
        <button type="button" class="dm-x" id="dm-no-x" aria-label="Close">×</button></div>
      <p class="dm-msg">${esc(msg)}</p>
      <p class="dm-market">A real ${esc(offer.n)} goes for about ${money(cardIndex.get(offer.c) ? cardIndex.get(offer.c).p : offer.price * 8, false)}.</p>
      <div class="mini-chat" id="dm-chat" aria-hidden="true"></div>
      <div class="row left"><button type="button" class="primary" id="dm-buy">Buy it for ${money(offer.price, false)}</button><button type="button" class="ghost" id="dm-no">No thanks</button></div>
    </div>`;
    dm.hidden = false;
    stream.chat(L.shady, 5, 3000, {}, { caps: true });
    stream.mini($('#dm-chat'), L.shady, 4, 2500);
    const close = () => { dm.hidden = true; dm.innerHTML = ''; };
    const no = () => { stream.chat(L.shadyNo, 4, 2000); close(); };
    $('#dm-no').addEventListener('click', no);
    $('#dm-no-x').addEventListener('click', no);
    $('#dm-buy').addEventListener('click', () => {
      close();
      const o = buyShady(col, offer, Math.random, Date.now(), force && force.outcome);
      const fee = customsFee('parcel', offer.price, Math.random, force ? !!force.customs : calm ? false : null);
      if (fee) payCustoms(col, fee);
      saveCollection(store, col);
      updateTally();
      stream.chat(L.shadyBuy, 6, 2500, {}, { caps: true });
      zoomReturn = document.activeElement;
      const root = $('#zoom-card');
      root.innerHTML = mailHTML({ title: `A parcel from ${offer.seller}`, from: offer.seller, fee });
      zoom.hidden = false;
      bindMail(root, { fee, onOpen: () => shadyReveal(offer, o) });
    });
  }
  function shadyReveal(offer, o) {
    const card = cardIndex.get(offer.c) || { id: offer.c, n: offer.n, r: 'rare', img: '' };
    const word = { fake: 'Fake', proxy: 'Proxy', real: 'Real!' }[o];
    const what = {
      fake: `It's a fake. The back is the wrong blue and the name is spelled wrong. It goes in the cabinet of shame in your collection room.`,
      proxy: `It's a proxy: a printed stand-in, with PROXY in small letters on the back. Fine for the kitchen table. It goes in the cabinet of shame.`,
      real: `It's real! The stranger had no idea what it was worth. It's in your binder now.`,
    }[o];
    $('#zoom-card').innerHTML = `<div class="shady-card sh-${o}">${cardHTML(card, 'large')}<span class="sh-stamp">${word}</span></div>
      <div class="details">
        <h3>${esc(offer.n)}: ${word}</h3>
        <p class="vhg-note">${esc(what)}</p>
        <dl><dt>Paid</dt><dd>${money(offer.price, false)}</dd><dt>From</dt><dd>${esc(offer.seller)}</dd></dl>
        <div class="mini-chat" id="sh-chat" aria-hidden="true"></div>
        <div class="row left"><a class="primary" href="#room" id="sh-room">See the collection room</a><button type="button" class="ghost" id="zoom-close">Close</button></div>
      </div>`;
    const pool = { fake: L.shadyFake, proxy: L.shadyProxy, real: L.shadyReal }[o];
    stream.mini($('#sh-chat'), pool, 6, 2600, {}, { caps: true });
    stream.chat(pool, 9, 3000, {}, { caps: true, stretch: o === 'real' });
    $('#sh-room').addEventListener('click', () => { closeZoom(); if (!stage.hidden) closeStage(); roomView.tab = 'shelves'; });
    $('#zoom-close').focus({ preventScroll: true });
    checkBadges();
  }

  // ---------- Regulars' memories ----------
  function memory() {
    const h = col.history || [];
    const out = {};
    const goods = h.filter((e) => e.best && e.best.p >= 20).sort((a, b) => b.best.p - a.best.p).slice(0, 6);
    if (goods.length) {
      const e = goods[Math.floor(Math.random() * goods.length)];
      out.good = { name: e.best.n, set: setByCode(e.s).short, price: money(e.best.p), when: agoText(e.at) };
    }
    const bads = h.filter((e) => e.cost - e.value > 20).sort((a, b) => (b.cost - b.value) - (a.cost - a.value)).slice(0, 5);
    if (bads.length) {
      const e = bads[Math.floor(Math.random() * bads.length)];
      out.bad = { set: setByCode(e.s).short, loss: money(e.cost - e.value), when: agoText(e.at) };
    }
    const slabs = col.slabs.filter((s) => cardIndex.has(s.c));
    if (slabs.length) { const s = slabs[Math.floor(Math.random() * slabs.length)]; out.slab = { name: cardIndex.get(s.c).n, grade: s.g }; }
    return Object.keys(out).length ? out : null;
  }

  // ---------- The collection room ----------
  const roomView = { tab: 'shelves' };
  const ROOM_TABS = [['shelves', 'Shelves'], ['showcase', 'Showcase'], ['vault', 'Vault'], ['museum', 'Museum'], ['wall', 'Wrapper wall'], ['stats', 'Stats'], ['hunt', 'Hunt board'], ['history', 'Pull history'], ['forum', 'Forum'], ['mail', 'Mailbag'], ['guide', 'Price guide'], ...r19.ROOM_TABS, ...r20.ROOM_TABS];
  const shortDate = (t) => new Date(t).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  function renderRoom() {
    const body = $('#room-body');
    if (!body) return;
    loadOwnedSets(() => { if (view === 'room') renderRoom(); });
    const tab = ROOM_TABS.some(([k]) => k === roomView.tab) ? roomView.tab : 'shelves';
    body.innerHTML = `<div class="seg room-tabs" role="tablist" aria-label="Collection room">${ROOM_TABS.map(([k, label]) =>
      `<button type="button" role="tab" data-room="${k}" aria-selected="${k === tab}">${label}</button>`).join('')}</div>
      <div class="room-pane">${r20.ROOM_TABS.some(([k]) => k === tab) ? r20.roomHTML(tab) : r19.ROOM_TABS.some(([k]) => k === tab) ? r19.roomHTML(tab) : ({ museum: museumHTML, history: historyHTML, guide: guideHTML, vault: vaultHTML, forum: forumListHTML, showcase: showcaseHTML, wall: wallHTML, stats: statsHTML, hunt: huntHTML, mail: mailbagHTML }[tab] || shelvesHTML)()}</div>`;
  }
  const SPINE = { lea: '#20232a', leb: '#2a2620', '2ed': '#e9e1cf', '3ed': '#d8cfb8', arn: '#8a4a1f', atq: '#6b5a3a', leg: '#5a2a4a', drk: '#2b2b38', fem: '#3a4a5a', hml: '#4a5a3a', sum: '#d9c48a', ced: '#14161b' };
  function shelvesHTML() {
    const owned = SETS.filter((s) => setCache.get(s.code) && setProgress(col, setCache.get(s.code)).owned);
    const spines = owned.map((s) => {
      const p = setProgress(col, setCache.get(s.code));
      const w = 26 + Math.min(40, Math.round(p.owned / 8));
      const pc = Math.round((p.owned / p.total) * 100);
      return `<a class="spine" href="#binder" data-binder="${s.code}" style="--sp:${(COVERS[col.covers[s.code]] || [])[1] || SPINE[s.code] || '#333'};--w:${w}px" title="${esc(s.name)}: ${p.owned} of ${p.total}">
        <span class="sp-name">${esc(s.short)}</span><span class="sp-pc">${pc}%</span><i style="height:${pc}%"></i></a>`;
    }).join('');
    const boxes = SETS.filter((s) => (col.boxes || {})[s.code]).map((s) => `<span class="rm-box${s.light ? ' light' : ''}" style="${rmBoxTint(s)}" title="${esc(s.name)} booster box"><b>${esc(s.short)}</b><small>× ${col.boxes[s.code]}</small></span>`).join('');
    const slabBoxes = Math.ceil(col.slabs.length / SLAB_BOX);
    const wrappers = col.opened + deckCount();
    const pile = Math.min(60, Math.round(Math.sqrt(wrappers) * 3));
    const mps = (col.errors || []).map((e, i) => {
      const c = cardIndex.get(e.c);
      if (!c) return '';
      const k = misprintKind(e.e);
      const val = misprintValue(c, e.e);
      return `<li class="mp-item"><div class="card r-${c.r}${bk(c)}${mpClass({ err: e.e })}"><img src="${esc(imageUrl(c, 'normal'))}" alt="${esc(c.n)}" loading="lazy"></div>
        <b>${esc(c.n)}</b><span>${esc(k.name)} · ${money(val)}</span>
        <button type="button" class="ghost" data-sell-mp="${i}">Sell for ${money(Math.max(0.01, Math.round(val * SHOP.percent) / 100))}</button></li>`;
    }).join('');
    const shame = (col.shady || []).filter((x) => x.o !== 'real').slice(-24).reverse().map((x) => {
      const c = cardIndex.get(x.c);
      return `<li class="shame-item sh-${x.o}"><div class="shady-card sh-${x.o}">${c ? cardHTML(c, 'normal') : '<div class="card"></div>'}<span class="sh-stamp">${x.o === 'fake' ? 'Fake' : 'Proxy'}</span></div>
        <span>${esc(c ? c.n : 'A Power card')}<small>Paid ${money(x.price, false)}, ${esc(shortDate(x.at))}</small></span></li>`;
    }).join('');
    return `<div class="room-shelves">
      ${visitorHTML()}
      <section class="shelf-row"><h3>Binders</h3><div class="spines">${spines || '<p class="src">Your binders go here once you open some packs.</p>'}</div></section>
      <section class="shelf-row"><h3>Display boxes, slab boxes and wrappers</h3><div class="rm-things">
        ${boxes || ''}
        ${slabBoxes ? Array.from({ length: Math.min(slabBoxes, 12) }, (_, i) => `<span class="rm-slabbox"><b>VHG</b><small>Box ${i + 1}</small></span>`).join('') : ''}
        <span class="rm-wrappers" title="${wrappers} torn wrappers">${Array.from({ length: pile }, (_, i) => `<i style="--a:${(i * 47) % 360}deg;--x:${(i * 37) % 100}%;--y:${Math.floor(i / 6) * 4}px"></i>`).join('')}<small>${wrappers} torn ${wrappers === 1 ? 'wrapper' : 'wrappers'}</small></span>
        ${!boxes && !slabBoxes && !wrappers ? '<p class="src">Empty for now.</p>' : ''}
      </div></section>
      <section class="shelf-row"><h3>Misprints <span>${(col.errors || []).length}</span></h3>
        ${mps ? `<ul class="mp-grid">${mps}</ul>` : `<p class="src">About one pack in ${MISPRINTS.odds} has a card with a printing error: a miscut, a crimp, an off-center print, an ink smear, or rarest of all, an upside-down back. They go here.</p>`}</section>
      <section class="shelf-row"><h3>The cabinet of shame <span>${(col.shady || []).filter((x) => x.o !== 'real').length}</span></h3>
        ${shame ? `<ul class="shame-grid">${shame}</ul>` : '<p class="src">Fakes and proxies bought from strangers end up here. Empty, for now.</p>'}</section>
    </div>`;
  }
  function museumHTML() {
    const ex = col.slabs.filter((s) => cardIndex.has(s.c)).map((s) => ({ s, c: cardIndex.get(s.c), v: slabValue(cardIndex.get(s.c), s.g) }))
      .sort((a, b) => b.v - a.v || b.s.g - a.s.g).slice(0, 6);
    if (!ex.length) return `<div class="empty"><p>The museum opens with your first slab. Send a card to VHG from a pack or your binder.</p></div>`;
    const day = marketDay();
    let all = 0, today = 0;
    for (const e of ex) {
      const days = Math.max(1, Math.floor((Date.now() - (e.s.at || Date.now())) / 86400000) + 1);
      const draw = 2 + Math.log10(e.v + 10) * 3 + e.s.g;
      all += Math.round(days * draw);
      today += Math.round(draw * (0.6 + makeRng(day * 31 + Number(e.s.id) % 997)() * 0.8));
    }
    return `<div class="museum">
      <div class="mu-head"><b>The ${esc(col.title || TITLE_NAME)} Collection</b><span>Visitors today <b>${today.toLocaleString('en-US')}</b></span><span>All time <b>${(all + today).toLocaleString('en-US')}</b></span></div>
      <div class="mu-hall">${ex.map((e, i) => `<figure class="exhibit${i === 0 ? ' star' : ''}">
        <button type="button" class="slab-btn" data-slab="${esc(e.s.id)}" aria-label="VHG ${e.s.g} ${esc(e.c.n)}">${slabHTML(e.s, e.c, setByCode(e.s.s))}</button>
        <figcaption class="plaque"><b>${esc(e.c.n)}</b><span>${esc(setByCode(e.s.s).name)}, ${setByCode(e.s.s).year}</span><span>VHG ${e.s.g}, ${esc(VHG.label[e.s.g - 1])}</span><span>Appraised at ${money(e.v)}</span><small>On display since ${esc(shortDate(e.s.at || Date.now()))}</small></figcaption>
      </figure>`).join('')}</div>
      <p class="src">Your six most valuable slabs are on display. Visitor numbers are made up, like the rest of the fame.</p>
    </div>`;
  }
  const TITLE_NAME = 'Pack Ritual';
  const KIND_WORD = { pack: 'pack', starter: 'starter deck', boxpack: 'pack from a box', rest: 'rest of a box' };
  function historyHTML() {
    const h = col.history || [];
    const st = historyStats(col);
    if (!h.length) return `<div class="empty"><p>Every pack, deck and box you open from now on is written down here, with what it cost and the best card in it.</p><a class="primary" href="#packs">Open a pack</a></div>`;
    const line = (e) => `${esc(setByCode(e.s).short)} ${KIND_WORD[e.k]}${e.n ? ` (${e.n} packs)` : ''}, ${esc(shortDate(e.at))}`;
    const older = col.opened + deckCount() > h.length && h.length < HISTORY_MAX;
    return `<div class="hist">
      <div class="binder-stats"><span class="big">${st.count} ${st.count === 1 ? 'opening' : 'openings'}</span>
        <span>Paid at sealed prices <b>${money(st.spent, false)}</b></span><span>Cards pulled, at market <b>${money(st.value, false)}</b></span></div>
      <div class="hist-tops">
        ${st.best && st.best.best ? `<div class="ht"><small>Best hit</small><b>${esc(st.best.best.n)}</b><span>${money(st.best.best.p)} · ${line(st.best)}</span></div>` : ''}
        ${st.luckiest ? `<div class="ht up"><small>Luckiest opening</small><b>${money(st.luckiest.value)} from ${money(st.luckiest.cost)}</b><span>${line(st.luckiest)}</span></div>` : ''}
        ${st.worst ? `<div class="ht down"><small>Roughest opening</small><b>${money(st.worst.value)} from ${money(st.worst.cost)}</b><span>${line(st.worst)}</span></div>` : ''}
      </div>
      ${haulHTML()}
      ${reelHTML()}
      <p class="src">Sealed old product almost always costs more than the cards inside. Nobody opens these to make money back.${older ? ' The history starts from the day it was added, so earlier openings are not listed.' : ''} Openings from now on can be replayed; older ones only kept their best card.</p>
      <ol class="hist-list">${h.map((e, i) => [e, i]).reverse().slice(0, 150).map(([e, i]) => `<li class="${e.r ? 'rs' : ''}">
        <span class="hl-when">${esc(shortDate(e.at))}</span>
        <span class="hl-what">${esc(setByCode(e.s).short)} ${KIND_WORD[e.k]}${e.n ? ` (${e.n} packs)` : ''}${e.r ? ' · <em>resealed</em>' : ''}${e.e ? ' · <em>misprint</em>' : ''}</span>
        <span class="hl-best">${e.best ? `${esc(e.best.n)} <small>${money(e.best.p)}</small>` : '—'}</span>
        <span class="hl-val">${money(e.value)} <small>${e.cost > 0 ? `from ${money(e.cost)}` : 'free from the attic'}</small></span>${e.ids ? `<button type="button" class="link-btn hl-replay" data-replay="${i}">Replay</button>` : ''}</li>`).join('')}</ol>
    </div>`;
  }
  function guideHTML() {
    const now = new Date();
    const day = marketDay();
    const issue = (now.getFullYear() - 1994) * 12 + now.getMonth() + 1;
    const rng = makeRng(issue * 13 + 5);
    const pickR = (a) => a[Math.floor(rng() * a.length)];
    const fillR = (t, v) => t.replace(/\{(\w+)\}/g, (_, k) => (v[k] != null ? v[k] : '')).replace(/\b([Aa]) (?=[AEIOU])/g, '$1n ');
    // the month's movers, from each card's market price now and thirty days ago
    const rows = [];
    for (const [code, cards] of setCache) {
      for (const c of cards) {
        if (typeof c.b !== 'number' || c.b < 20 || c.r !== 'rare') continue;
        const at = (d) => { const n = marketNews(d); return setMood(code, d) * (n && n.test(c, code) ? n.mult : 1); };
        // each card drifts a little on its own, so a set's cards don't all move by the same amount
        let hsh = issue;
        for (let i = 0; i < c.n.length; i++) hsh = (hsh * 31 + c.n.charCodeAt(i)) >>> 0;
        const own = (makeRng(hsh)() - 0.5) * 0.14;
        rows.push({ c, code, ch: (at(day) / at(day - 30)) * (1 + own) - 1 });
      }
    }
    rows.sort((a, b) => b.ch - a.ch);
    const seen = new Set();
    const uniq = rows.filter((r) => !seen.has(r.c.n) && seen.add(r.c.n));
    // at most two cards from one set in each list
    const spread = (list) => { const per = {}; return list.filter((r) => (per[r.code] = (per[r.code] || 0) + 1) <= 2).slice(0, 5); };
    const hot = spread(uniq.filter((r) => r.ch > 0.005)), cold = spread(uniq.filter((r) => r.ch < -0.005).reverse());
    const mover = (r) => `<li><b>${esc(r.c.n)}</b><span>${esc(setByCode(r.code).short)}</span><span class="${r.ch >= 0 ? 'up' : 'down'}">${pct(r.ch)}</span><span>${money(r.c.p)}</span></li>`;
    // letters and roasts, built from the collection
    const h = col.history || [];
    const st = historyStats(col);
    const roasts = [];
    const R = GUIDE.roasts;
    if (st.worst && st.worst.cost - st.worst.value > 5) roasts.push(fillR(pickR(R.worst), { cost: money(st.worst.cost), value: money(st.worst.value), set: setByCode(st.worst.s).short }));
    if (st.best && st.best.best && st.best.best.p >= 50) roasts.push(fillR(pickR(R.best), { name: st.best.best.n, price: money(st.best.best.p), set: setByCode(st.best.s).short }));
    const bad = (col.shady || []).filter((x) => x.o !== 'real');
    if (bad.length) { const x = bad[bad.length - 1]; roasts.push(fillR(pickR(R.shady), { name: (cardIndex.get(x.c) || { n: 'Black Lotus' }).n, price: money(x.price, false) })); }
    if ((col.fees || 0) >= 100) roasts.push(fillR(pickR(R.fees), { fees: money(col.fees, false) }));
    if (col.cracked) roasts.push(fillR(pickR(R.cracked), { cracked: col.cracked }));
    if ((col.reseals || []).length) roasts.push(fillR(pickR(R.reseal), { reseals: col.reseals.length }));
    if (col.mp) roasts.push(pickR(R.misprint));
    const low = col.slabs.filter((s) => s.g <= 3 && cardIndex.has(s.c));
    if (low.length) roasts.push(fillR(pickR(R.low), { grade: low[0].g, name: cardIndex.get(low[0].c).n }));
    if (!roasts.length) roasts.push(pickR(R.none));
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1).getTime();
    const month = h.filter((e) => e.at >= monthStart);
    const bestMonth = month.filter((e) => e.best).sort((a, b) => b.best.p - a.best.p)[0];
    return `<article class="guide">
      <header class="gd-mast"><b>The Binder Report</b><span>Issue ${issue} · ${esc(now.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }))}</span><small>The monthly price guide for old cardboard</small></header>
      <h3 class="gd-cover">${esc(pickR(GUIDE.covers))}</h3>
      ${uniq.length ? `<div class="gd-cols"><section><h4>Hot this month</h4><ol class="gd-list">${hot.map(mover).join('')}</ol></section>
        <section><h4>Cooling off</h4><ol class="gd-list">${cold.map(mover).join('')}</ol></section></div>` : '<p class="src">The price lists fill in once your sets are loaded.</p>'}
      ${MARKET.on ? '' : '<p class="src">Daily price swings are turned off in the shop, so these are this month\'s pretend moves only.</p>'}
      <section class="gd-you"><h4>Your month</h4><p>${month.length ? `${month.length} ${month.length === 1 ? 'opening' : 'openings'} so far this month.${bestMonth ? ` Best pull: ${esc(bestMonth.best.n)} at ${money(bestMonth.best.p)}.` : ''}` : 'Nothing opened yet this month. The binder misses you.'}</p></section>
      <section class="gd-roast"><h4>Letters and roasts</h4>${roasts.slice(0, 4).map((t) => `<blockquote>${esc(t)}</blockquote>`).join('')}</section>
      <footer class="gd-fill">${[pickR(GUIDE.fillers), pickR(GUIDE.fillers)].filter((v, i, a) => a.indexOf(v) === i).map((t) => `<p>${esc(t)}</p>`).join('')}</footer>
    </article>`;
  }
  $('#room-body').addEventListener('click', (e) => {
    const t = e.target.closest('[data-room]');
    if (t) { roomView.tab = t.dataset.room; renderRoom(); return; }
    const vo = e.target.closest('[data-vault-open]');
    if (vo) { openStage(vo.dataset.vaultOpen, vo.dataset.kind, null, true); return; }
    const ft = e.target.closest('[data-thread]');
    if (ft) { const h = (col.history || [])[Number(ft.dataset.thread)]; if (h) showForum(h); return; }
    const op = e.target.closest('[data-open]');
    if (op) { openStage(op.dataset.open, op.dataset.kind || 'pack'); return; }
    const bd = e.target.closest('[data-board]');
    if (bd) { roomView.board = bd.dataset.board; renderRoom(); return; }
    const bt = e.target.closest('[data-bthread]');
    if (bt) { const [b, i] = bt.dataset.bthread.split('|'); showBoardThread(b, Number(i)); return; }
    const rp = e.target.closest('[data-replay]');
    if (rp) { const h = (col.history || [])[Number(rp.dataset.replay)]; if (h) showReplay(h); return; }
    const sc = e.target.closest('[data-showcard]');
    if (sc) { const c = cardIndex.get(sc.dataset.showcard); if (c) showZoom(c, setByCode(c.set || cardSet(c.id))); return; }
    if (e.target.closest('#visit-again')) { roomView.visit = (roomView.visit || 0) + 1; renderRoom(); return; }
    if (e.target.closest('#copy-wish')) { copyList(wishNames(), 'want list'); return; }
    if (e.target.closest('#title-save')) { saveTitle(); return; }
    const sp = e.target.closest('[data-binder]');
    if (sp) { binder.set = sp.dataset.binder; binder.page = -1; savePrefs(); return; }
    const sl = e.target.closest('[data-slab]');
    if (sl) { const x = col.slabs.find((s) => s.id === sl.dataset.slab); if (x) showSlabZoom(x); return; }
    const mp = e.target.closest('[data-sell-mp]');
    if (mp) {
      const entry = col.errors[Number(mp.dataset.sellMp)];
      const c = entry && cardIndex.get(entry.c);
      if (!c) return;
      askConfirm(`Sell your ${misprintKind(entry.e).name.toLowerCase()} ${c.n} to the shop? It leaves your collection room.`, 'Sell it', () => {
        const paid = sellMisprint(col, entry, c);
        saveCollection(store, col);
        updateTally();
        toast(`Sold the misprint for ${money(paid)}.`);
        renderRoom();
      });
    }
  });


  // ---------- Ten million dollars and the money store ----------
  // Play money only. The intro hands out the first ten million; the store hands out more.
  const moneyBox = $('#money');
  let moneyThen = null;
  function bigMoney(usd) { return money(usd, false); }
  function showIntro(again = false) {
    moneyThen = null;
    $('#money-panel').innerHTML = `<div class="bill" aria-hidden="true"><span>10,000,000</span><b>PLAY MONEY</b><span>10,000,000</span></div>
      <h2 id="money-title">You have been given 10 million dollars.</h2>
      <p class="mn-lead">Obviously you are going to rip old Magic cards with that money.</p>
      <p class="src">It's play money. Nothing on this site costs real money, and if it runs out the money store gives you more.</p>
      <div class="row"><button type="button" class="primary" id="intro-take">${again ? 'Take another 10 million' : 'Take the money'}</button>${again ? '<button type="button" class="ghost" id="money-close">Keep what I have</button>' : ''}</div>`;
    moneyBox.hidden = false;
    $('#intro-take').addEventListener('click', () => {
      giveMoney(col, PLAY_MONEY.start);
      col.intro = col.intro || Date.now();
      saveCollection(store, col);
      updateTally();
      moneyBox.hidden = true;
      toast(`${bigMoney(PLAY_MONEY.start)} is in your bank. Go rip some packs.`);
      feedPush({ who: FEED_NEWS[0], html: 'Local collector handed ten million dollars. Sources say every cent is going into packs from 1993.', t: Date.now(), kind: 'news' });
      if (view === 'shop') renderShop();
    });
    const c = $('#money-close');
    if (c) c.addEventListener('click', () => { moneyBox.hidden = true; });
    $('#intro-take').focus({ preventScroll: true });
  }
  function showMoneyStore(need = 0, then = null) {
    moneyThen = then;
    const bank = bankBalance(col);
    $('#money-panel').innerHTML = `<p class="mn-kicker">The money store</p>
      <h2 id="money-title">${need ? "You're out of money." : 'Need more money?'}</h2>
      <p class="mn-lead">${need ? `That costs ${bigMoney(need)} and your bank has ${bank < 0 ? '−' : ''}${bigMoney(Math.abs(bank))}. Luckily, money here is free.` : 'Money here is free. Take as much as you like.'}</p>
      <div class="mn-stacks">${PLAY_MONEY.store.map((v, i) => `<button type="button" class="mn-stack" data-gift="${v}"><span class="mn-pile" style="--h:${(i + 1) * 9}px" aria-hidden="true"></span><b>${bigMoney(v)}</b><small>Free</small></button>`).join('')}</div>
      <p class="src">Play money only. Nothing here is real.</p>
      <div class="row"><button type="button" class="ghost" id="money-close">Not now</button></div>`;
    moneyBox.hidden = false;
    $('#money-close').addEventListener('click', () => { moneyBox.hidden = true; moneyThen = null; });
    for (const b of $$('[data-gift]', moneyBox)) b.addEventListener('click', () => {
      const got = giveMoney(col, Number(b.dataset.gift));
      saveCollection(store, col);
      updateTally();
      moneyBox.hidden = true;
      toast(`Here's ${bigMoney(got)}. Spend it on cardboard.`);
      if (view === 'shop') renderShop();
      const fn = moneyThen;
      moneyThen = null;
      if (fn && bankBalance(col) >= need) fn();
    });
    $$('[data-gift]', moneyBox)[0].focus({ preventScroll: true });
  }

  // ---------- The sealed vault ----------
  function buyForVault(code, kind) {
    const st = setByCode(code);
    if (!st) return;
    const price = kind === 'starter' ? (st.starter || {}).usd : st.sealed.usd;
    if (!price) return;
    if (bankBalance(col) < price) { showMoneyStore(price, () => buyForVault(code, kind)); return; }
    if (!vaultAdd(col, code, kind)) return;
    saveCollection(store, col);
    updateTally();
    toast(`A sealed ${st.short} ${kind === 'starter' ? 'starter deck' : 'pack'} went into the vault for ${money(price, false)}.`);
  }
  function vaultHTML() {
    const n = vaultCount(col);
    const t = temptation(col);
    const items = [];
    for (const st of SETS) {
      const p = (col.vault.packs || {})[st.code] || 0;
      const d = (col.vault.decks || {})[st.code] || 0;
      if (p) items.push(`<li class="vt-item"><div class="vt-art">${packHTML(st)}</div><b>${esc(st.short)} pack</b><span>× ${p} · ${money(st.sealed.usd * p, false)}</span>
        <button type="button" class="ghost" data-vault-open="${st.code}" data-kind="pack">Open one</button></li>`);
      if (d) items.push(`<li class="vt-item deck"><div class="vt-art">${boxHTML(st)}</div><b>${esc(st.short)} starter deck</b><span>× ${d} · ${money(st.starter.usd * d, false)}</span>
        <button type="button" class="ghost" data-vault-open="${st.code}" data-kind="starter">Open one</button></li>`);
    }
    return `<div class="vault">
      <div class="tempt"><p class="vhg-h">Temptation</p><div class="tempt-bar" role="meter" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${t}" aria-label="Temptation"><i style="width:${t}%"></i></div>
        <p class="tempt-text">${n ? esc(temptationText(t)) : 'Nothing sealed in here yet, so nothing to resist.'}</p></div>
      ${items.length ? `<ul class="vt-list">${items.join('')}</ul><p class="src">Sealed product counts against your bank at today's sealed price. Opening one costs nothing more.</p>`
        : '<p class="src">Buy a pack or starter deck to keep sealed from the Packs page: tap Keep one sealed in the vault under it. The longer they sit here, the harder it gets.</p>'}
    </div>`;
  }

  // ---------- Lyle, at the counter ----------
  // A regular at the card shop who offers you terrible trades for your best card.
  let lyle = null;
  const pickOf = (arr) => arr[Math.floor(Math.random() * arr.length)];
  function bestRawCard() {
    let best = null;
    for (const st of SETS) {
      const cards = setCache.get(st.code);
      if (!cards) continue;
      for (const c of cards) if (col.cards[c.id] && typeof c.p === 'number' && (!best || c.p > best.c.p)) best = { c, st };
    }
    return best;
  }
  function newLyleOffer() {
    const b = bestRawCard();
    lyle = b ? { id: b.c.id, code: b.st.code, junk: pickOf(LYLE.junk), say: '', hello: pickOf(LYLE.hello) } : { empty: true, hello: pickOf(LYLE.hello), say: pickOf(LYLE.empty) };
    if (b) lyle.say = pickOf(LYLE.offer).replace('{junk}', lyle.junk).replace('{name}', b.c.n);
  }
  const LYLE_SVG = `<svg class="ly-face" viewBox="0 0 120 120" aria-hidden="true">
    <path d="M18 120c2-26 18-40 42-40s40 14 42 40z" fill="#5a6b4a"/><path d="M44 84c4 8 28 8 32 0" fill="none" stroke="#3e4b33" stroke-width="3"/>
    <ellipse cx="60" cy="52" rx="28" ry="31" fill="#e9c6a1"/><path d="M33 44c0-22 54-26 54 0-6-10-46-12-54 0z" fill="#4a3526"/>
    <path d="M35 62c4 22 46 22 50 0-4 14-46 14-50 0z" fill="#6b4a33"/>
    <circle cx="48" cy="50" r="9" fill="none" stroke="#222" stroke-width="3"/><circle cx="72" cy="50" r="9" fill="none" stroke="#222" stroke-width="3"/><path d="M57 50h6" stroke="#222" stroke-width="3"/>
    <circle cx="48" cy="51" r="2.5" fill="#222"/><circle cx="72" cy="51" r="2.5" fill="#222"/><path d="M52 69q8 4 16 0" fill="none" stroke="#7a3d2a" stroke-width="2.5" stroke-linecap="round"/>
    <g class="ly-stink" fill="none" stroke="#8fae5a" stroke-width="2.5" stroke-linecap="round"><path d="M10 60q6-6 0-12t0-12"/><path d="M104 66q6-6 0-12t0-12"/><path d="M98 98q6-6 0-12"/></g></svg>`;
  function lyleHTML() {
    if (!lyle) newLyleOffer();
    const c = lyle.id ? (setCache.get(lyle.code) || []).find((x) => x.id === lyle.id) : null;
    const still = c && col.cards[c.id];
    return `<section class="lyle" aria-label="Lyle, at the counter">${LYLE_SVG}
      <div class="ly-talk"><p class="ly-name">Lyle <small>at the counter, as always</small></p>
        <p class="ly-bubble"><em>${esc(lyle.hello)}</em> ${esc(lyle.done || lyle.say)}</p>
        ${still && !lyle.done ? `<div class="row ly-btns"><button type="button" class="ghost" id="ly-yes">Trade him the ${esc(c.n)}</button><button type="button" class="ghost" id="ly-no">No thanks</button></div>`
          : `<div class="row ly-btns"><button type="button" class="ghost" id="ly-again">See what Lyle wants now</button></div>`}
        ${swapHTML()}
        ${r19.partyHTML()}
      </div></section>`;
  }
  function bindLyle() {
    const yes = $('#ly-yes'), no = $('#ly-no'), again = $('#ly-again');
    if (again) again.addEventListener('click', () => { newLyleOffer(); renderShop(); });
    bindSwap();
    if (no) no.addEventListener('click', () => { lyle.done = pickOf(LYLE.no); renderShop(); });
    if (yes) yes.addEventListener('click', () => {
      const cards = setCache.get(lyle.code) || [];
      const c = cards.find((x) => x.id === lyle.id);
      if (!c || !col.cards[c.id]) return;
      r19.maybeMom(() => askConfirm(`Trade your ${c.n} to Lyle for ${lyle.junk}? You get three random commons from the set. You do not get the card back.`, 'Trade it', () => {
        if (col.cards[c.id] > 1) col.cards[c.id]--; else delete col.cards[c.id];
        const commons = cards.filter((x) => x.r === 'common' && !isBasicLand(x));
        const got = Array.from({ length: 3 }, () => pickOf(commons.length ? commons : cards));
        for (const g of got) col.cards[g.id] = (col.cards[g.id] || 0) + 1;
        col.trades = (col.trades || 0) + 1;
        saveCollection(store, col);
        updateTally();
        lyle.done = `${pickOf(LYLE.yes)} You got ${got.map((g) => g.n).join(', ')}.`;
        toast(`Lyle has your ${c.n} now.`);
        feedPush({ who: FEED_PEOPLE[Math.floor(Math.random() * FEED_PEOPLE.length)], html: `Somebody at my shop just traded a <b>${esc(c.n)}</b> to the counter guy for ${esc(lyle.junk)}. I need to sit down.`, t: Date.now() });
        renderShop();
      }, true));
    });
  }

  // ---------- The Old Mana Boards: a fake 1990s forum ----------
  // A thread about a pack: its best card, what it cost and what was inside.
  function forumVars(h) {
    const st = setByCode(h.s) || SETS[0];
    return { set: st.short, name: (h.best && h.best.n) || 'a common', price: money((h.best && h.best.p) || 0), value: money(h.value || 0), cost: money(h.cost || 0, false) };
  }
  const fillIn = (t, v) => t.replace(/\{(\w+)\}/g, (m, k) => (k in v ? v[k] : m)).replace(/\b([Aa]) (?=[AEIOU])/g, '$1n ');
  function forumThread(h) {
    const rng = makeRng(Math.floor((h.at || 1) / 1000) % 2147483647);
    const pick = (arr) => arr[Math.floor(rng() * arr.length)];
    const v = forumVars(h);
    const users = FORUM_USERS.slice().sort(() => rng() - 0.5);
    const free = !(h.cost > 0);
    const posts = [{ u: users[0], t: free ? fillIn('A cousin found a sealed {set} pack in the attic and gave it away for free. It got opened. Best card was {name}. Free is the best price.', v) : fillIn(pick(FORUM.op), v) }];
    const n = 5 + Math.floor(rng() * 5);
    const used = new Set();
    for (let i = 1; i < n; i++) {
      let t = pick(FORUM.reply);
      for (let k = 0; k < 6 && used.has(t); k++) t = pick(FORUM.reply);
      used.add(t);
      posts.push({ u: users[1 + ((i - 1) % (users.length - 1))], t: fillIn(t, v), q: i > 2 && rng() < 0.3 ? posts[Math.floor(rng() * posts.length)] : null });
    }
    if (rng() < 0.5) posts.push({ u: FORUM_USERS.find((x) => x.n === 'ModeratorMo'), t: fillIn(pick(FORUM.mod), v), mod: true });
    const title = fillIn(pick(FORUM.title), v);
    return { title: free ? fillIn('Attic find: a sealed {set} pack, opened for free', v) : title, posts, views: 40 + Math.floor(rng() * 4000) };
  }
  function forumDate(at, i) {
    const d = new Date(at || Date.now());
    d.setFullYear(1997);
    d.setMinutes(d.getMinutes() + i * 17);
    return d.toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' });
  }
  function showForum(h) {
    const th = forumThread(h);
    zoomReturn = document.activeElement;
    $('#zoom-card').innerHTML = `<div class="forum">
      <div class="fm-top"><b>${esc(FORUM_BOARD)}</b><span>Est. 1995 · Best viewed at 800 x 600</span></div>
      <p class="fm-crumbs">Forum index › Pulls and Trades › <b>${esc(th.title)}</b></p>
      <table class="fm-table"><tbody>${th.posts.map((p, i) => `<tr class="${p.mod ? 'fm-mod' : ''}">
        <td class="fm-user"><b>${esc(p.u.n)}</b><small>${p.mod ? 'Moderator' : p.u.p > 5000 ? 'Elder Dragon' : p.u.p > 1000 ? 'Regular' : 'Newbie'}</small><small>Joined: ${esc(p.u.j)}</small><small>Posts: ${p.u.p.toLocaleString('en-US')}</small></td>
        <td class="fm-post"><p class="fm-meta">Posted: ${esc(forumDate(h.at, i))}${i ? ` · Re: ${esc(th.title)}` : ''}</p>
          ${p.q ? `<blockquote><b>${esc(p.q.u.n)} wrote:</b> ${esc(p.q.t)}</blockquote>` : ''}<p>${esc(p.t)}</p><p class="fm-sig">${esc(p.u.sig)}</p></td></tr>`).join('')}</tbody></table>
      <p class="fm-foot">${th.views.toLocaleString('en-US')} views · All times are made up · Everyone here is made up too</p>
      <button type="button" class="ghost" id="zoom-close">Close</button></div>`;
    zoom.hidden = false;
    $('#zoom-close').focus({ preventScroll: true });
  }
  function forumListHTML() {
    if (roomView.board && roomView.board !== 'pulls') return boardHTML(roomView.board);
    const list = (col.history || []).map((h, i) => [h, i]).filter(([h]) => h.best).slice(-15).reverse();
    const index = forumIndexHTML();
    if (!list.length) return `${index}<div class="empty"><p>Pulls and Trades talks about your packs once you open some. The other boards are open now.</p></div>`;
    return `${index}<div class="forum-list"><p class="fm-top"><b>${esc(FORUM_BOARD)}</b><span>Pulls and Trades</span></p><ul>${list.map(([h, i]) => {
      const th = forumThread(h);
      return `<li><button type="button" data-thread="${i}"><b>${esc(th.title)}</b><span>${th.posts.length - 1} replies · ${th.views.toLocaleString('en-US')} views · ${esc(shortDate(h.at))}</span></button></li>`;
    }).join('')}</ul></div>`;
  }

  // ---------- Round 18: the showcase, the wrapper wall, stats, the hunt, the mailbag and more ----------
  const shown = (id) => (col.show || []).includes(id);
  const cardSet = (id) => cardSetOf.get(id);
  function coverStyle(code) {
    const c = COVERS[(col.covers || {})[code]];
    return c ? ` style="--cv:${c[1]}"` : '';
  }
  // Copies lines of text, or shows them to copy by hand where the browser will not.
  function copyList(lines, label) {
    if (!lines.length) { toast(`The ${label} is empty.`); return; }
    const text = lines.join('\n');
    const fallback = () => {
      zoomReturn = document.activeElement;
      $('#zoom-card').innerHTML = `<div class="copy-box"><h3>Your ${esc(label)}</h3><textarea readonly rows="12">${esc(text)}</textarea><button type="button" class="ghost" id="zoom-close">Close</button></div>`;
      zoom.hidden = false;
      $('.copy-box textarea').select();
    };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(() => toast(`Copied the ${label}: ${lines.length} ${lines.length === 1 ? 'line' : 'lines'}.`), fallback);
    else fallback();
  }
  function missingNames() {
    const cards = setCache.get(binder.set) || [];
    const st = setByCode(binder.set);
    return cards.filter((c) => !col.cards[c.id] && !isBasicLand(c)).map((c) => `${c.n} (${st.short} #${c.cn}, ${c.r})`);
  }
  function wishNames() {
    return (col.wish || []).map((id) => cardIndex.get(id)).filter(Boolean).map((c) => `${c.n} (${setByCode(cardSet(c.id)).short})`);
  }

  // Sniff it: three made-up scent notes and a verdict, before the rip.
  function sniffPack(r) {
    const box = $('#sniff');
    if (!box || r !== run) return;
    const pick = (a) => a[Math.floor(Math.random() * a.length)];
    const notes = [];
    while (notes.length < 3) { const n = pick(SNIFF.notes); if (!notes.includes(n)) notes.push(n); }
    box.innerHTML = `<p class="sn-h">The ${esc(r.set.short)} ${r.kind === 'starter' ? 'deck' : 'pack'}, sniffed</p>
      <dl><dt>${esc(pick(SNIFF.top))}</dt><dd>${esc(notes[0])}</dd><dt>${esc(pick(SNIFF.heart))}</dt><dd>${esc(notes[1])}</dd><dt>${esc(pick(SNIFF.base))}</dt><dd>${esc(notes[2])}</dd></dl>
      <p class="sn-v">${esc(pick(SNIFF.verdicts))}</p>`;
    box.hidden = false;
    col.sniffs = (col.sniffs || 0) + 1;
    saveCollection(store, col);
    stream.chat(SNIFF.chat, 6, 2500, {}, { caps: true });
    checkBadges(0, true);
  }

  // Set milestones: 10, 25, 50, 75 and 100 percent of a set.
  function checkMilestones(set) {
    const p = progressFor(set.code);
    if (!p || !p.total) return;
    const hit = newMilestones(col, set.code, (p.owned / p.total) * 100);
    if (!hit.length) return;
    saveCollection(store, col);
    const m = hit[hit.length - 1];
    const line = MILESTONE[m][Math.floor(Math.random() * MILESTONE[m].length)];
    toast(`${m}% of ${set.name} collected. ${line}`);
    setTimeout(() => stream.chat(MILESTONE.chat, 8, 3000, {}, { caps: true }), 2500);
    feedPush({ who: FEED_PEOPLE[Math.floor(Math.random() * FEED_PEOPLE.length)], html: `Someone just hit <b>${m}%</b> of ${esc(set.name)}. ${esc(line)}`, t: Date.now() });
    checkBadges(0, true);
  }

  // Chat brings up a card from your showcase now and then.
  function showcaseChat() {
    const list = (col.show || []).map((id) => cardIndex.get(id)).filter(Boolean);
    if (!list.length || Math.random() > 0.25) return;
    const c = list[Math.floor(Math.random() * list.length)];
    setTimeout(() => stream.chat(SHOW_CHAT, 2, 2500, { name: c.n }), 4000);
  }

  // Card of the day: one card you own, the same all day.
  function cardOfTheDay() {
    const owned = [];
    for (const st of SETS) for (const c of setCache.get(st.code) || []) if (col.cards[c.id] && !isBasicLand(c)) owned.push([c, st]);
    if (!owned.length) return null;
    const rng = makeRng(dayNumber() * 7 + 11);
    const [c, st] = owned[Math.floor(rng() * owned.length)];
    const t = COTD[Math.floor(rng() * COTD.length)];
    const since = (col.first || {})[c.id] ? shortDate(col.first[c.id] * 1000) : 'before records began';
    const text = t.replace(/\{(\w+)\}/g, (m, k) => ({ name: c.n, set: st.name, n: col.cards[c.id], artist: c.a || 'someone', price: priceText(c) || 'no price', rarity: c.r, since }[k] ?? m));
    return { c, st, text };
  }

  // The showcase frame: nine favourite cards, and a name for the collection.
  function showcaseHTML() {
    const list = (col.show || []).map((id) => cardIndex.get(id)).filter(Boolean);
    const slots = Array.from({ length: SHOW_MAX }, (_, i) => list[i]);
    const cotd = cardOfTheDay();
    return `<div class="showcase">
      <div class="sc-title"><label for="title-in">Your collection's name</label>
        <div class="row"><input id="title-in" type="text" maxlength="${TITLE_MAX}" value="${esc(col.title || '')}" placeholder="The ${esc(DEFAULT_TITLE)} Collection"><button type="button" class="ghost" id="title-save">Save the name</button></div></div>
      <h3 class="sc-name">${esc(col.title || `The ${DEFAULT_TITLE} Collection`)}</h3>
      <div class="sc-frame">${slots.map((c) => c ? `<button type="button" class="sc-slot" data-showcard="${esc(c.id)}" aria-label="${esc(c.n)}">
          <div class="card r-${c.r}${bk(c)}"><img src="${esc(imageUrl(c, 'normal'))}" alt="" loading="lazy"></div>
          <span class="sc-plaque"><b>${esc(c.n)}</b><small>${esc(setByCode(cardSet(c.id)).short)} · ${priceText(c) || '—'}</small></span></button>`
        : '<div class="sc-slot empty"><span>Empty spot</span></div>').join('')}</div>
      <p class="src">${list.length ? `${list.length} of ${SHOW_MAX} spots filled.` : 'The frame is empty.'} Open any card you own and choose <b>Put in the showcase</b> to frame it here. Tap a framed card to look at it, or to take it out of the frame.</p>
      ${cotd ? `<section class="cotd"><div class="card r-${cotd.c.r}${bk(cotd.c)}"><img src="${esc(imageUrl(cotd.c, 'normal'))}" alt="${esc(cotd.c.n)}" loading="lazy"></div>
        <div><p class="vhg-h">Card of the day</p><p>${esc(cotd.text.replace(/^Card of the day(: | is )/, ""))}</p><button type="button" class="link-btn" data-showcard="${esc(cotd.c.id)}">Look at it</button></div></section>` : ''}
    </div>`;
  }
  function saveTitle() {
    const inp = $('#title-in');
    if (!inp) return;
    col.title = inp.value.replace(/[\u0000-\u001f]/g, '').trim().slice(0, TITLE_MAX);
    saveCollection(store, col);
    toast(col.title ? `Your collection is now ${col.title}.` : 'Your collection has its old name back.');
    checkBadges(0, true);
    renderRoom();
  }

  // A friend drops by the Room and says something about it.
  function visitorHTML() {
    const rng = makeRng(Math.floor(Date.now() / 3600000) * 5 + (roomView.visit || 0) * 97);
    const pick = (a) => a[Math.floor(rng() * a.length)];
    const who = pick(VISITORS);
    const show = (col.show || []).map((id) => cardIndex.get(id)).filter(Boolean);
    const sets = SETS.map((st) => [st, setCache.get(st.code) && setProgress(col, setCache.get(st.code))]).filter(([, p]) => p && p.owned);
    const wrappers = col.opened + deckCount();
    const opts = [];
    if (show.length) opts.push(pick(VISIT.show).replace('{name}', pick(show).n)); else opts.push(pick(VISIT.noShow));
    if (sets.length) { const [st, p] = pick(sets); opts.push(pick(VISIT.binder).replace(/\{set\}/g, st.short).replace('{owned}', p.owned.toLocaleString('en-US'))); }
    if (wrappers > 5) opts.push(pick(VISIT.wrappers).replace('{n}', wrappers.toLocaleString('en-US')));
    if (col.slabs.length > 2) opts.push(pick(VISIT.slabs).replace('{n}', col.slabs.length));
    opts.push(pick(who.n === 'Lyle' ? VISIT.lyle : VISIT.general));
    const said = pick(opts);
    return `<section class="visitor"><span class="fd-av" style="background:${who.c}" aria-hidden="true">${esc(who.n[0])}</span>
      <p><b>${esc(who.n)}</b> dropped by. <q>${esc(said)}</q></p><button type="button" class="link-btn" id="visit-again">Someone else stops in</button></section>`;
  }

  // The wrapper wall: a torn wrapper pinned up for every set opened.
  function wallHTML() {
    const firstAt = {};
    for (const e of col.history || []) if (!firstAt[e.s] || e.at < firstAt[e.s]) firstAt[e.s] = e.at;
    const tiles = SETS.map((st) => {
      const n = (col.packs[st.code] || 0) + ((col.decks || {})[st.code] || 0);
      return n ? `<figure class="wall-tile"><div class="wall-pack" aria-hidden="true">${packHTML(st)}<i class="wall-tear"></i><i class="wall-pin"></i></div>
        <figcaption><b>${esc(st.short)}</b><span>${n.toLocaleString('en-US')} torn</span>${firstAt[st.code] ? `<small>First on the wall ${esc(shortDate(firstAt[st.code]))}</small>` : ''}</figcaption></figure>`
        : `<figure class="wall-tile empty"><div class="wall-pack ghosted" aria-hidden="true"></div><figcaption><b>${esc(st.short)}</b><span>No wrapper yet</span></figcaption></figure>`;
    }).join('');
    const sets = SETS.filter((st) => (col.packs[st.code] || 0) + ((col.decks || {})[st.code] || 0)).length;
    return `<div class="wall"><p class="wall-head"><b>${sets} of ${SETS.length}</b> sets on the wall · ${(col.opened + deckCount()).toLocaleString('en-US')} wrappers in all</p><div class="wall-grid">${tiles}</div>
      <p class="src">Every set gets one wrapper pinned up, with a count of how many you have torn.</p></div>`;
  }

  // Stats: what the collection is made of.
  function statsHTML() {
    const COLOR_NAMES = { W: ['White', '#e8e1c8'], U: ['Blue', '#5a8ac6'], B: ['Black', '#5a5560'], R: ['Red', '#c65a4a'], G: ['Green', '#5a9a5a'], M: ['Multicolour', '#c8a64a'], A: ['Artifact', '#9a9aa6'], L: ['Land', '#8a6a4a'] };
    const colors = {}, rar = { common: 0, uncommon: 0, rare: 0 }, artists = new Map();
    let unique = 0, copies = 0, most = null, dear = null, value = 0;
    for (const st of SETS) for (const c of setCache.get(st.code) || []) {
      const n = col.cards[c.id];
      if (!n) continue;
      unique++; copies += n;
      const k = colorKey(c);
      colors[k] = (colors[k] || 0) + 1;
      if (!isBasicLand(c)) rar[c.r] = (rar[c.r] || 0) + 1;
      if (c.a) artists.set(c.a, (artists.get(c.a) || 0) + 1);
      if (!isBasicLand(c) && (!most || n > most.n)) most = { c, n, st };
      if (typeof c.p === 'number') { value += c.p * n; if (!dear || c.p > dear.c.p) dear = { c, st }; }
    }
    if (!unique) return '<div class="empty"><p>Stats show up once there are cards in your binders.</p><a class="primary" href="#packs">Open a pack</a></div>';
    const bars = (obj, names) => {
      const max = Math.max(...Object.values(obj), 1);
      return Object.entries(obj).sort((a, b) => b[1] - a[1]).map(([k, v]) => `<div class="sx-row"><span>${esc(names ? names[k][0] : k)}</span><div class="mini-bar"><i style="width:${((v / max) * 100).toFixed(1)}%;${names ? `background:${names[k][1]}` : ''}"></i></div><b>${v.toLocaleString('en-US')}</b></div>`).join('');
    };
    const topArt = [...artists.entries()].sort((a, b) => b[1] - a[1]).slice(0, 6);
    const h = col.history || [];
    const avg = h.length ? h.reduce((s, e) => s + e.value, 0) / h.length : 0;
    return `<div class="stats-room">
      <div class="binder-stats"><span class="big">${unique.toLocaleString('en-US')} different cards</span><span><b>${copies.toLocaleString('en-US')}</b> cards in all</span><span>Worth about <b>${money(value, false)}</b> at market</span></div>
      <div class="st-grid">
        <section><h4>By colour</h4>${bars(colors, COLOR_NAMES)}</section>
        <section><h4>By rarity</h4>${bars(rar)}</section>
        <section><h4>Favourite artists</h4>${topArt.map(([a, n]) => `<div class="sx-row"><span>${esc(a)}</span><b>${n}</b></div>`).join('')}</section>
        <section><h4>Odds and ends</h4>
          ${dear ? `<p>Dearest card: <button type="button" class="link-btn" data-showcard="${esc(dear.c.id)}">${esc(dear.c.n)}</button> (${esc(dear.st.short)}, ${priceText(dear.c)})</p>` : ''}
          ${most ? `<p>Most copies: <button type="button" class="link-btn" data-showcard="${esc(most.c.id)}">${esc(most.c.n)}</button> × ${most.n}</p>` : ''}
          ${h.length ? `<p>Average opening pulls ${money(avg)} in cards</p>` : ''}
          <p>Packs sniffed: ${(col.sniffs || 0).toLocaleString('en-US')} · Swaps with Lyle: ${col.swaps || 0} · Replays watched: ${col.replays || 0}</p>
          <p>Showcase: ${(col.show || []).length} of ${SHOW_MAX} · Wishlist: ${(col.wish || []).length}</p></section>
      </div></div>`;
  }

  // The hunt board: wishlist cards with their pull odds and what it might take to find one.
  function huntHTML() {
    const list = (col.wish || []).map((id) => [cardIndex.get(id), cardSet(id)]).filter(([c, code]) => c && code);
    if (!list.length) return `<div class="empty"><p>Nothing on the hunt yet. Open any card and choose <b>Add to wishlist</b>, or star cards on a binder's Missing page.</p></div>`;
    const rows = list.map(([c, code]) => {
      const st = setByCode(code);
      const rate = pullRate(setCache.get(code), code, c);
      const packs = rate > 0 ? Math.max(1, Math.round(1 / rate)) : 0;
      const cost = packs * (st.sealed ? st.sealed.usd : 0);
      return { c, st, rate, packs, cost };
    }).sort((a, b) => (a.packs || 1e9) - (b.packs || 1e9));
    return `<div class="hunt">
      <p class="hunt-head"><b>${rows.length}</b> ${rows.length === 1 ? 'card' : 'cards'} on the hunt <button type="button" class="link-btn" id="copy-wish">Copy the want list</button></p>
      <ul class="hunt-list">${rows.map((x) => `<li><button type="button" class="hunt-card" data-showcard="${esc(x.c.id)}"><div class="card r-${x.c.r}${bk(x.c)}"><img src="${esc(imageUrl(x.c, 'normal'))}" alt="" loading="lazy"></div></button>
        <div><b>${esc(x.c.n)}</b><span>${esc(x.st.name)} · ${esc(x.c.r)} · ${priceText(x.c) || 'no price'}</span>
        <span>${x.rate ? `${esc(oddsText(x.rate).replace(/^a/, 'A'))}. On average that is ${x.packs.toLocaleString('en-US')} ${x.packs === 1 ? 'pack' : 'packs'}${x.cost ? `, about ${money(x.cost, false)} at today's sealed price` : ''}.` : 'Not in boosters.'}</span>
        ${col.cards[x.c.id] ? '<em>Already in your binder</em>' : ''}</div>
        ${x.st.sealed ? `<button type="button" class="ghost" data-open="${x.st.code}" data-kind="pack">Open a ${esc(x.st.short)} pack</button>` : ''}</li>`).join('')}</ul>
      <p class="src">Odds come from how the set's print sheets were laid out. Luck does not read the odds.</p></div>`;
  }

  // The mailbag: letters from made-up viewers about your openings.
  function mailbagHTML() {
    const h = (col.history || []).filter((e) => e.best && !e.r);
    const recent = h.slice(-30).sort((a, b) => b.best.p - a.best.p).slice(0, 5);
    const letters = recent.map((e) => {
      const rng = makeRng(Math.floor(e.at / 1000) % 2147483647);
      const pick = (a) => a[Math.floor(rng() * a.length)];
      const st = setByCode(e.s);
      const body = pick(MAIL.about).replace(/\{(\w+)\}/g, (m, k) => ({ set: st.short, kind: KIND_WORD[e.k].replace('pack from a box', 'box pack'), name: e.best.n, price: money(e.best.p), cost: money(e.cost) }[k] ?? m));
      return { from: pick(MAIL.from), body, sign: pick(MAIL.sign), at: e.at };
    });
    const rng = makeRng(dayNumber() * 3 + 1);
    const pick = (a) => a[Math.floor(rng() * a.length)];
    letters.push({ from: pick(MAIL.from), body: pick(MAIL.general), sign: pick(MAIL.sign), at: Date.now() });
    return `<div class="mailbag"><p class="src">Letters to ${esc(col.title || `the ${DEFAULT_TITLE} collection`)}. Everyone who writes in is made up.</p>
      ${letters.map((l) => `<article class="letter"><p class="lt-date">${esc(shortDate(l.at))}</p><p>Dear ${esc(col.title || 'collector')},</p><p>${esc(l.body)}</p><p class="lt-sign">${esc(l.sign)},<br><b>${esc(l.from)}</b></p></article>`).join('')}
      ${recent.length ? '' : '<p class="src">More letters come in once you open some packs.</p>'}</div>`;
  }

  // Pull history extras: today's haul and the five best rips.
  function haulHTML() {
    const start = new Date(); start.setHours(0, 0, 0, 0);
    const today = (col.history || []).filter((e) => e.at >= start.getTime());
    if (!today.length) return '';
    const spent = today.reduce((s, e) => s + e.cost, 0), value = today.reduce((s, e) => s + e.value, 0);
    const best = today.filter((e) => e.best).sort((a, b) => b.best.p - a.best.p)[0];
    const word = HAUL[Math.min(HAUL.length - 1, Math.floor(Math.log2(today.length + 1) / 1.6))];
    return `<section class="haul"><h4>Today's haul</h4><p>${esc(word)} ${today.length} ${today.length === 1 ? 'opening' : 'openings'}, ${money(spent, false)} at sealed prices, ${money(value, false)} in cards.${best ? ` Best pull: <b>${esc(best.best.n)}</b> at ${money(best.best.p)}.` : ''}</p></section>`;
  }
  function reelHTML() {
    const top = (col.history || []).map((e, i) => [e, i]).filter(([e]) => e.ids && e.best).sort((a, b) => b[0].best.p - a[0].best.p).slice(0, 5);
    if (!top.length) return '';
    return `<section class="reel"><h4>Highlight reel</h4><ol>${top.map(([e, i]) => `<li><b>${esc(e.best.n)}</b><span>${money(e.best.p)} · ${esc(setByCode(e.s).short)} ${KIND_WORD[e.k]}, ${esc(shortDate(e.at))}</span><button type="button" class="ghost" data-replay="${i}">Replay</button></li>`).join('')}</ol></section>`;
  }

  // Replay: flip through an old opening again, card by card. Changes nothing in the binder.
  let replayToken = 0;
  function showReplay(h) {
    const token = ++replayToken;
    zoomReturn = document.activeElement;
    const st = setByCode(h.s);
    $('#zoom-card').innerHTML = `<div class="replay"><p class="rp-head">Loading the replay…</p><button type="button" class="ghost" id="zoom-close">Close</button></div>`;
    zoom.hidden = false;
    loadSet(h.s).then(() => {
      if (token !== replayToken || zoom.hidden) return;
      const cards = (h.ids || []).map((id) => cardIndex.get(id)).filter(Boolean);
      if (!cards.length) { $('.rp-head').textContent = 'The cards in this opening could not be found.'; return; }
      col.replays = (col.replays || 0) + 1;
      saveCollection(store, col);
      checkBadges(0, true);
      let i = 0;
      const bestId = h.best && h.best.c;
      $('#zoom-card').innerHTML = `<div class="replay">
        <p class="rp-head">Replay · ${esc(st.name)} ${KIND_WORD[h.k]}, ${esc(shortDate(h.at))}</p>
        <div class="rp-stage" id="rp-stage"></div>
        <p class="rp-info" id="rp-info" aria-live="polite"></p>
        <div class="row"><button type="button" class="primary" id="rp-next">Next card</button><button type="button" class="ghost" id="rp-all">Show all ${cards.length}</button><button type="button" class="ghost" id="zoom-close">Close</button></div>
        <div class="mini-chat" id="rp-chat" aria-hidden="true"></div></div>`;
      const chat = $('#rp-chat');
      stream.mini(chat, L.open, 6, 1400, { set: st.short }, { caps: true });
      let bestSeen = false;
      const cheerBest = (c) => { if (bestSeen) return; bestSeen = true; stream.mini(chat, L.rareHit, 10, 2500, { card: c.n, name: c.n, price: priceText(c) || '' }, { caps: true }); };
      const showOne = () => {
        const c = cards[i];
        $('#rp-stage').innerHTML = `<div class="rp-card">${cardHTML(c, 'large')}</div>`;
        $('#rp-info').innerHTML = `<b>${esc(c.n)}</b> <span class="chip ${c.r}">${c.r}</span> ${priceText(c) ? `<span class="chip">${priceText(c)}</span>` : ''} <small>${i + 1} of ${cards.length}</small>`;
        if (c.id === bestId) cheerBest(c);
        else if (c.r !== 'common' && Math.random() < 0.5) stream.mini(chat, L.unc, 2, 1500, { card: c.n, name: c.n });
        $('#rp-next').textContent = i === cards.length - 1 ? 'See them all' : 'Next card';
      };
      const showAll = () => {
        $('#rp-stage').innerHTML = `<div class="rp-grid">${cards.map((c) => `<div class="rp-small${c.id === bestId ? ' best' : ''}">${cardHTML(c, 'normal')}</div>`).join('')}</div>`;
        $('#rp-info').innerHTML = h.best ? `Best card: <b>${esc(h.best.n)}</b> at ${money(h.best.p)} · ${money(h.value)} in cards ${h.cost > 0 ? `from ${money(h.cost)}` : 'from a free attic pack'}` : '';
        $('#rp-next').hidden = true; $('#rp-all').hidden = true;
        const b = cards.find((c) => c.id === bestId);
        if (b) cheerBest(b);
      };
      $('#rp-next').addEventListener('click', () => { if (i >= cards.length - 1) showAll(); else { i++; showOne(); } });
      $('#rp-all').addEventListener('click', showAll);
      showOne();
      $('#rp-next').focus({ preventScroll: true });
    }, () => { if (token === replayToken) $('.rp-head').textContent = 'The set could not be fetched for the replay.'; });
  }

  // Lyle's swaps: one of your spares for a card you are missing from the same set.
  let swapOffer = null;
  function newSwap() {
    const options = [];
    for (const st of SETS) {
      const cards = setCache.get(st.code);
      if (!cards) continue;
      const spares = cards.filter((c) => (col.cards[c.id] || 0) > 1 && !isBasicLand(c) && !(col.prot || {})[c.id] && !shown(c.id));
      const missing = cards.filter((c) => !col.cards[c.id] && !isBasicLand(c));
      if (spares.length && missing.length) options.push({ st, spares, missing });
    }
    if (!options.length) { swapOffer = { none: pickOf(SWAP.none) }; return; }
    const o = pickOf(options);
    const have = pickOf(o.spares);
    // Lyle wants a fair swap: a missing card that is close in price to the spare
    const near = o.missing.slice().sort((a, b) => Math.abs((a.p || 0) - (have.p || 0)) - Math.abs((b.p || 0) - (have.p || 0))).slice(0, 4);
    const want = pickOf(near);
    swapOffer = { code: o.st.code, have: have.id, want: want.id, say: pickOf(SWAP.ask).replace(/\{have\}/g, have.n).replace(/\{want\}/g, want.n) };
  }
  function swapHTML() {
    if (!swapOffer) return `<div class="row ly-btns ly-swap"><button type="button" class="ghost" id="ly-swap">Ask Lyle about a swap</button></div>`;
    const cards = setCache.get(swapOffer.code) || [];
    const have = cards.find((c) => c.id === swapOffer.have), want = cards.find((c) => c.id === swapOffer.want);
    const ok = have && want && (col.cards[have.id] || 0) > 1 && !col.cards[want.id];
    return `<div class="ly-swapbox"><p class="ly-bubble">${esc(swapOffer.done || swapOffer.none || swapOffer.say)}</p>
      ${ok && !swapOffer.done ? `<div class="ly-pair"><span>${cardHTML(have, 'normal')}<small>Your spare ${esc(have.n)}</small></span><b aria-hidden="true">⇄</b><span>${cardHTML(want, 'normal')}<small>Lyle's ${esc(want.n)}</small></span></div>
      <div class="row ly-btns"><button type="button" class="ghost" id="ly-swap-yes">Swap</button><button type="button" class="ghost" id="ly-swap-no">No thanks</button></div>`
      : `<div class="row ly-btns"><button type="button" class="ghost" id="ly-swap">Ask about another swap</button></div>`}</div>`;
  }
  function bindSwap() {
    const ask = $('#ly-swap'), yes = $('#ly-swap-yes'), no = $('#ly-swap-no');
    if (ask) ask.addEventListener('click', () => { loadOwnedSets(() => {}); newSwap(); renderShop(); });
    if (no) no.addEventListener('click', () => { swapOffer.done = pickOf(SWAP.no); renderShop(); });
    if (yes) yes.addEventListener('click', () => {
      const cards = setCache.get(swapOffer.code) || [];
      const have = cards.find((c) => c.id === swapOffer.have), want = cards.find((c) => c.id === swapOffer.want);
      if (!have || !want || (col.cards[have.id] || 0) < 2 || col.cards[want.id]) return;
      r19.maybeMom(() => {
      if ((col.cards[have.id] || 0) < 2 || col.cards[want.id]) return;
      col.cards[have.id]--;
      col.cards[want.id] = 1;
      markFirst(col, [want.id]);
      col.swaps = (col.swaps || 0) + 1;
      saveCollection(store, col);
      swapOffer.done = pickOf(SWAP.yes).replace(/\{have\}/g, have.n);
      toast(`${want.n} is in your ${setByCode(swapOffer.code).short} binder now.`);
      checkBadges(0, true);
      checkMilestones(setByCode(swapOffer.code));
      renderShop();
      });
    });
  }

  // The forum's other boards.
  function forumIndexHTML() {
    return `<div class="forum-list fm-index"><p class="fm-top"><b>${esc(FORUM_BOARD)}</b><span>Forum index</span></p><ul>
      <li><button type="button" data-board="pulls"${!roomView.board || roomView.board === 'pulls' ? ' aria-current="true"' : ''}><b>Pulls and Trades</b><span>What came out of your packs, and what everyone thinks of it.</span></button></li>
      ${BOARDS.map((b) => `<li><button type="button" data-board="${b.id}"${roomView.board === b.id ? ' aria-current="true"' : ''}><b>${esc(b.name)}</b><span>${esc(b.desc)} · ${b.threads.length} threads</span></button></li>`).join('')}</ul></div>`;
  }
  function boardHTML(id) {
    const b = BOARDS.find((x) => x.id === id);
    if (!b) { roomView.board = 'pulls'; return forumListHTML(); }
    return `${forumIndexHTML()}<div class="forum-list"><p class="fm-top"><b>${esc(FORUM_BOARD)}</b><span>${esc(b.name)}</span></p><ul>${b.threads.map((t, i) => {
      const r = makeRng(id.length * 101 + i * 7 + 3);
      return `<li><button type="button" data-bthread="${b.id}|${i}"><b>${esc(t.t)}</b><span>${t.posts.length} ${t.posts.length === 1 ? "reply" : "replies"} · ${(60 + Math.floor(r() * 3000)).toLocaleString('en-US')} views</span></button></li>`;
    }).join('')}</ul></div>`;
  }
  function showBoardThread(id, i) {
    const b = BOARDS.find((x) => x.id === id);
    const t = b && b.threads[i];
    if (!t) return;
    const rng = makeRng(id.length * 31 + i * 17 + 5);
    const users = FORUM_USERS.slice().sort(() => rng() - 0.5);
    const at = new Date(1997, Math.floor(rng() * 12), 1 + Math.floor(rng() * 27), 20).getTime();
    zoomReturn = document.activeElement;
    $('#zoom-card').innerHTML = `<div class="forum">
      <div class="fm-top"><b>${esc(FORUM_BOARD)}</b><span>Est. 1995 · Best viewed at 800 x 600</span></div>
      <p class="fm-crumbs">Forum index › ${esc(b.name)} › <b>${esc(t.t)}</b></p>
      <table class="fm-table"><tbody>${[t.t, ...t.posts].map((p, k) => { const u = /^Moderator/.test(p) ? FORUM_USERS.find((x) => x.n === 'ModeratorMo') || users[0] : users[k % users.length]; return `<tr class="${u.n === 'ModeratorMo' ? 'fm-mod' : ''}">
        <td class="fm-user"><b>${esc(u.n)}</b><small>${u.n === 'ModeratorMo' ? 'Moderator' : u.p > 5000 ? 'Elder Dragon' : u.p > 1000 ? 'Regular' : 'Newbie'}</small><small>Joined: ${esc(u.j)}</small><small>Posts: ${u.p.toLocaleString('en-US')}</small></td>
        <td class="fm-post"><p class="fm-meta">Posted: ${esc(forumDate(at, k))}${k ? ` · Re: ${esc(t.t)}` : ''}</p><p>${esc(p.replace(/^Moderator( note)?: /, ''))}</p><p class="fm-sig">${esc(u.sig)}</p></td></tr>`; }).join('')}</tbody></table>
      <p class="fm-foot">All times are made up · Everyone here is made up too</p>
      <button type="button" class="ghost" id="zoom-close">Close</button></div>`;
    zoom.hidden = false;
    $('#zoom-close').focus({ preventScroll: true });
  }

  // Hearsay: tap a post to read the replies under it.
  if (feedList) feedList.addEventListener('click', (e) => {
    const li = e.target.closest('.fd-post');
    if (!li || e.target.closest('a, button')) return;
    const open = li.querySelector('.fd-replies');
    if (open) { open.remove(); li.classList.remove('fd-open'); return; }
    const rng = makeRng(Number(li.dataset.t) % 2147483647 || 7);
    const n = 2 + Math.floor(rng() * 3);
    const used = new Set();
    const rows = [];
    for (let k = 0; k < n; k++) {
      let t = HEARSAY_REPLIES[Math.floor(rng() * HEARSAY_REPLIES.length)];
      for (let j = 0; j < 5 && used.has(t); j++) t = HEARSAY_REPLIES[Math.floor(rng() * HEARSAY_REPLIES.length)];
      used.add(t);
      const who = FEED_PEOPLE[Math.floor(rng() * FEED_PEOPLE.length)];
      rows.push(`<li><b>${esc(who.n)}</b> <span>${esc(t)}</span></li>`);
    }
    li.querySelector('.fd-body').insertAdjacentHTML('beforeend', `<ul class="fd-replies">${rows.join('')}</ul>`);
    li.classList.add('fd-open');
  });

  // The attic pack on the Packs page: free, once a day.
  function renderAttic() {
    r19.renderPacks();
    r20.renderToday();
    const box = $('#attic');
    if (!box) return;
    if (prefs.shelf !== 'packs') { box.hidden = true; return; }
    box.hidden = false;
    const st = atticSet();
    if (!atticReady(col)) { box.innerHTML = `<p class="attic-done">You opened today's attic pack. Someone will find another one tomorrow.</p>`; return; }
    const rng = makeRng(dayNumber() * 3 + 7);
    const find = ATTIC.finds[Math.floor(rng() * ATTIC.finds.length)], who = ATTIC.who[Math.floor(rng() * ATTIC.who.length)];
    box.innerHTML = `<div class="attic-card"><span class="attic-icon" aria-hidden="true">⌂</span><p><b>Found in the attic:</b> ${esc(who)} found a sealed ${esc(st.name)} pack ${esc(find)} and gave it to you. It is free. One a day.</p>
      <button type="button" class="primary" id="attic-open" data-find="${esc(`${who} found it ${find}`)}">Open the attic pack</button></div>`;
  }
  document.addEventListener('click', (e) => {
    const b = e.target.closest('#attic-open');
    if (!b || !atticReady(col)) return;
    atticNext = true;
    openStage(atticSet().code, 'pack');
    if (run && run.attic) { run.atticFind = b.dataset.find; const l = $('.attic-label'); if (l) l.textContent = `Free from the attic: ${b.dataset.find}`; }
    renderAttic();
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target && e.target.id === 'title-in') saveTitle(); });

  // ---------- routing and keys ----------
  const VIEWS = ['packs', 'binder', 'slabs', 'room', 'town', 'shop', 'badges'];
  const VIEW_LVL = { slabs: 2, shop: 2, room: 4, town: 4, badges: 4 };
  const viewOk = (v) => lvl() >= (VIEW_LVL[v] || 1);
  let view = 'packs';
  function route() {
    const h = location.hash.slice(1);
    const was = view;
    view = VIEWS.includes(h) && viewOk(h) ? h : 'packs';
    if (was !== view && !zoom.hidden) { zoomReturn = null; closeZoom(); }
    if (was !== view && document.documentElement.scrollTop > 0) document.documentElement.scrollTop = 0;
    for (const v of VIEWS) $(`#view-${v}`).hidden = v !== view;
    $$('.tabs a').forEach((a) => {
      if (a.dataset.view === view) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    if (view === 'binder') renderBinder();
    else if (view === 'slabs') renderSlabs();
    else if (view === 'shop') renderShop();
    else if (view === 'badges') renderBadges();
    else if (view === 'room') renderRoom();
    else if (view === 'town') r20.renderTown();
    else updateShelfMeta();
  }
  window.addEventListener('hashchange', route);

  function onSetLoaded(code) {
    updateShelfMeta();
    // drawn packs on the shelf take their painting from the loaded card list
    const ds = setByCode(code);

    if (view === 'binder') renderBinder();
    else if (view === 'slabs') renderSlabs();
    else if (view === 'shop') renderShop();
    else if (view === 'badges') renderBadges();
    else if (view === 'room') renderRoom();
    checkBadges(0, true);
  }

  // Loads every set the collection could hold cards from. Returns how many are still loading.
  function loadOwnedSets(onDone) {
    let waiting = 0;
    for (const s of SETS) {
      if (setCache.has(s.code)) continue;
      const has = col.packs[s.code] || (col.decks || {})[s.code] || (col.boxes || {})[s.code] || col.slabs.some((x) => x.s === s.code) || (col.bought || {})[`set${s.code}`] || (s.code === '3ed' && Object.keys(col.fbb || {}).length);
      if (!has) continue;
      waiting++;
      loadSet(s.code).then(onDone, () => {});
    }
    return waiting;
  }

  // ---------- Slabs ----------
  function renderSlabs() {
    const body = $('#slabs-body');
    const slabs = col.slabs;
    if (!slabs.length) {
      body.innerHTML = `<div class="empty"><p>No slabs yet. After opening a pack, or in your binder, tap a card and choose Send to VHG.</p><a class="primary" href="#packs">Open a pack</a></div>`;
      return;
    }
    if (loadOwnedSets(() => {}) && slabs.some((sl) => !cardIndex.has(sl.c))) {
      body.innerHTML = '<div class="empty"><svg class="spinner" viewBox="0 0 40 40" aria-hidden="true"><use href="#sigil"/></svg><p>Fetching your slabbed cards…</p></div>';
      return;
    }
    const boxes = Math.ceil(slabs.length / SLAB_BOX);
    if (slabView.box < 0 || slabView.box >= boxes) slabView.box = boxes - 1;
    let total = 0, fees = 0;
    const grades = Array(10).fill(0);
    for (const sl of slabs) { const c = cardIndex.get(sl.c); if (c) total += slabValue(c, sl.g); fees += sl.fee; grades[sl.g - 1]++; }
    const avg = slabs.reduce((a, x) => a + x.g, 0) / slabs.length;
    const shown = slabs.slice(slabView.box * SLAB_BOX, (slabView.box + 1) * SLAB_BOX);
    body.innerHTML = `<div class="binder-stats">
        <span class="big">${slabs.length} ${slabs.length === 1 ? 'slab' : 'slabs'}</span>
        <span>Worth <b>${money(total)}</b> graded</span>
        <span>Grading fees paid <b>${money(fees, false)}</b></span>
        <span>Average grade <b>${avg.toFixed(1)}</b></span>
        <span>Gem Mint 10s <b>${grades[9]}</b></span>
      </div>
      <div class="slab-boxes" role="tablist" aria-label="Slab boxes">${Array.from({ length: boxes }, (_, i) => {
        const n = Math.min(SLAB_BOX, slabs.length - i * SLAB_BOX);
        return `<button type="button" class="slab-box" role="tab" data-box="${i}" aria-selected="${i === slabView.box}">
          <span class="sb-lid"></span><span class="sb-face"><b>VHG</b><span>Box ${i + 1}</span><small>${n} of ${SLAB_BOX}</small></span>
          <span class="sb-fill" style="--fill:${((n / SLAB_BOX) * 100).toFixed(0)}%"></span></button>`;
      }).join('')}</div>
      <div class="slab-case"><p class="case-title">Box ${slabView.box + 1} · ${shown.length} of ${SLAB_BOX} slabs</p>
        <div class="slab-grid">${shown.map((sl) => {
          const c = cardIndex.get(sl.c), st = setByCode(sl.s);
          return c && st ? `<button type="button" class="slab-btn" data-slab="${esc(sl.id)}" aria-label="VHG ${sl.g} ${esc(c.n)}">${slabHTML(sl, c, st)}</button>` : '';
        }).join('')}</div></div>`;
  }
  $('#slabs-body').addEventListener('click', (e) => {
    const bx = e.target.closest('[data-box]');
    if (bx) { slabView.box = Number(bx.dataset.box); renderSlabs(); return; }
    const b = e.target.closest('[data-slab]');
    const sl = b && col.slabs.find((x) => x.id === b.dataset.slab);
    if (sl) showSlabZoom(sl);
  });

  // ---------- The card shop ----------
  function shopRows() {
    const rows = [];
    for (const s of SETS) {
      const cards = setCache.get(s.code);
      if (!cards) continue;
      for (const c of cards) {
        const n = col.cards[c.id] || 0;
        if (n > 1) rows.push({ c, s, extra: n - 1, each: buylistPrice(c) });
      }
    }
    return rows.sort((a, b) => b.each - a.each || b.extra - a.extra);
  }
  function renderShop() {
    const body = $('#shop-body');
    if (r19.shopTab() !== 'counter') { body.innerHTML = `${r19.shopTabsHTML()}${r19.shopPane()}`; return; }
    const waiting = loadOwnedSets(() => {});
    const bank = bankBalance(col);
    const rows = shopRows();
    const all = rows.reduce((a, r) => a + r.each * r.extra, 0);
    const copies = rows.reduce((a, r) => a + r.extra, 0);
    const SHOW = 150;
    body.innerHTML = `${r19.shopTabsHTML()}<div class="bank ${bank < 0 ? 'neg' : 'pos'}">
        <div class="bank-main"><span>Bank</span><b>${bank < 0 ? '−' : ''}${money(Math.abs(bank), false)}</b></div>
        <div class="bank-parts">
          <span>Spent on sealed product <b>${money(spentAtSealed(col), false)}</b></span>
          <span>Sold to the shop <b>${money(col.sold || 0, false)}</b></span>
          <span>Grading fees <b>${money(col.fees || 0, false)}</b></span>
          ${col.refunds ? `<span>Refunds for resealed packs <b>${money(col.refunds, false)}</b></span>` : ''}
          ${col.shadySpent ? `<span>Paid to strangers <b>${money(col.shadySpent, false)}</b></span>` : ''}
          ${col.customs ? `<span>Customs fees <b>${money(col.customs, false)}</b></span>` : ''}
          ${vaultCount(col) ? `<span>Sealed in the vault <b>${money(vaultValue(col), false)}</b></span>` : ''}
          ${col.spentOther ? `<span>Shows, sales, auctions and furniture <b>${money(col.spentOther, false)}</b></span>` : ''}
          ${col.earnedOther ? `<span>Auctions and Bulk Barry <b>${money(col.earnedOther, false)}</b></span>` : ''}
          ${col.gifts ? `<span>Free money <b>${money(col.gifts, false)}</b></span>` : ''}
        </div>
        <div class="bank-btns"><button type="button" class="ghost" id="to-money">Visit the money store</button><button type="button" class="link-btn" id="see-intro">See the intro again</button></div>
      </div>
      ${lyleHTML()}
      <div class="market-box">
        <label class="switch"><input type="checkbox" id="market-on"${MARKET.on ? ' checked' : ''}><span class="knob" aria-hidden="true"></span>Daily price swings</label>
        <p class="src">${MARKET.on ? `Prices drift a little from day to day around the real market price, up to about 20% either way, and some days a headline moves a group of cards.${marketNews() ? ` Today: ${esc(marketNews().head)}.` : ' No big news today.'}` : 'Off: every price is the real market price.'}</p>
      </div>
      <div class="shop-rate">
        <label for="shop-pct">The shop pays</label>
        <select id="shop-pct">${SHOP.choices.map((n) => `<option value="${n}"${n === SHOP.percent ? ' selected' : ''}>${n}%</option>`).join('')}</select>
        <span>of market price for every card</span>
      </div>
      <p class="src shop-note">It always leaves one copy of each card in your binder, and pays at least ${money(0.01)} a card. Slabs sell from the Slabs page. ${esc(priceSourceNote())}</p>
      ${resealHTML()}
      ${waiting ? '<p class="src">Still fetching some of your sets, so more duplicates may appear.</p>' : ''}
      ${rows.length ? `<div class="shop-head">
          <span><b>${copies}</b> duplicate ${copies === 1 ? 'copy' : 'copies'} of <b>${rows.length}</b> ${rows.length === 1 ? 'card' : 'cards'}</span>
          <button type="button" class="primary" id="sell-all">Sell every duplicate for ${money(all)}</button>
        </div>
        <ul class="shop-list">${rows.slice(0, SHOW).map((r) => `<li>
          <img src="${esc(imageUrl(r.c, 'normal'))}" alt="" loading="lazy" decoding="async">
          <div class="sh-info"><b>${esc(r.c.n)}</b><span>${esc(r.s.short)} · ${r.c.r} · ${r.extra} extra</span><span>Market ${priceText(r.c) || 'no price'} · shop pays <b>${money(r.each)}</b> each</span></div>
          <div class="sh-btns"><button type="button" class="ghost" data-sell="${esc(r.c.id)}" data-n="1">Sell 1</button>${r.extra > 1 ? `<button type="button" class="ghost" data-sell="${esc(r.c.id)}" data-n="${r.extra}">Sell ${r.extra}</button>` : ''}</div>
        </li>`).join('')}</ul>
        ${rows.length > SHOW ? `<p class="src">And ${rows.length - SHOW} more cards with duplicates, mostly bulk. Selling every duplicate includes them.</p>` : ''}`
      : `<div class="empty"><p>No duplicates to sell yet. Open some more packs.</p><a class="primary" href="#packs">Open a pack</a></div>`}`;
    $('#to-money').addEventListener('click', () => showMoneyStore(0));
    $('#see-intro').addEventListener('click', () => showIntro(true));
    bindLyle();
    const btn = $('#sell-all');
    if (btn) btn.addEventListener('click', () => askConfirm(`Sell ${copies} duplicate ${copies === 1 ? 'copy' : 'copies'} to the shop for ${money(all)}? One copy of each card stays in your binder.`, 'Sell them', () => {
      let paid = 0;
      for (const r of shopRows()) paid += sellCopies(col, r.c, r.extra);
      saveCollection(store, col);
      updateTally();
      toast(`The shop paid ${money(paid)}.`);
      renderShop();
      checkBadges();
    }));
  }
  function priceSourceNote() {
    const rn = rateNote();
    return `Market prices from Scryfall (TCGplayer market price)${MARKET.on ? ', moved by the day\'s pretend market swing' : ''}.${rn ? ` ${rn}` : ''}`;
  }
  // Resealed packs and decks that haven't been refunded yet.
  function resealHTML() {
    const open = (col.reseals || []).filter((x) => !x.back);
    if (!open.length) return '';
    return `<div class="reseal-list"><h3>Resealed, waiting for a refund</h3><ul>${open.map((x) => {
      const set = setByCode(x.s);
      const i = col.reseals.indexOf(x);
      return `<li><span>${esc(set.short)} ${x.k === 'starter' ? 'starter deck' : 'pack'}, opened ${esc(new Date(x.at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }))}</span><button type="button" class="ghost" data-refund="${i}">Refund ${money(x.cost)}</button></li>`;
    }).join('')}</ul></div>`;
  }
  $('#shop-body').addEventListener('change', (e) => {
    if (e.target.id === 'market-on') { setMarket(e.target.checked); renderShop(); return; }
    if (e.target.id !== 'shop-pct') return;
    setShopPercent(e.target.value);
    savePrefs();
    renderShop();
  });
  $('#shop-body').addEventListener('click', (e) => {
    const rf = e.target.closest('[data-refund]');
    if (rf) {
      const amt = refundResealed(col, col.reseals[Number(rf.dataset.refund)]);
      if (!amt) return;
      saveCollection(store, col);
      updateTally();
      toast(`The shop gave you ${money(amt)} back.`);
      renderShop();
      checkBadges();
      return;
    }
    const b = e.target.closest('[data-sell]');
    if (!b) return;
    const c = cardIndex.get(b.dataset.sell);
    if (!c) return;
    const n = Number(b.dataset.n) || 1;
    const paid = sellCopies(col, c, n);
    if (!paid) return;
    saveCollection(store, col);
    updateTally();
    toast(`Sold ${n} ${c.n} for ${money(paid)}.`);
    renderShop();
    checkBadges();
  });

  // ---------- Badges ----------
  function badgeStats(best = 0) {
    let packs = col.opened;
    for (const s of SETS) packs += ((col.boxes || {})[s.code] || 0) * s.boxPacks;
    const names = new Set();
    let complete = 0;
    for (const s of SETS) {
      const cards = setCache.get(s.code);
      if (!cards || !cards.length) continue;
      let all = true;
      for (const c of cards) { if (col.cards[c.id]) names.add(c.n); else all = false; }
      if (all) complete++;
    }
    for (const sl of col.slabs) { const c = cardIndex.get(sl.c); if (c) names.add(c.n); }
    return {
      packs, decks: deckCount(), boxes: boxCount(), unique: Object.keys(col.cards).length, names,
      bank: bankBalance(col), sold: col.sold || 0, sales: col.sales || 0, slabs: col.slabs.length, graded: col.graded || 0,
      gem: col.slabs.filter((x) => x.g === 10).length, ones: col.slabs.filter((x) => x.g === 1).length,
      best, complete, hml: (col.packs.hml || 0) + ((col.boxes || {}).hml || 0),
      reseals: (col.reseals || []).length, refunded: (col.reseals || []).filter((x) => x.back).length,
      misprints: col.mp || 0, cracked: col.cracked || 0, upgrades: col.upgrades || 0, express: col.slabs.filter((x) => x.t === 'express').length,
      fakes: (col.shady || []).filter((x) => x.o === 'fake').length, proxies: (col.shady || []).filter((x) => x.o === 'proxy').length,
      realShady: (col.shady || []).filter((x) => x.o === 'real').length, history: (col.history || []).length,
      show: (col.show || []).length, attic: col.attic ? 1 : 0, sniffs: col.sniffs || 0, swaps: col.swaps || 0, replays: col.replays || 0,
      half: Object.values(col.miles || {}).filter((m) => m >= 50).length,
      wallSets: SETS.filter((st) => (col.packs[st.code] || 0) + ((col.decks || {})[st.code] || 0) > 0).length, named: col.title ? 1 : 0,
      bought: col.bought || {}, haggles: col.haggles || 0, auctions: col.auctions || 0, snipes: col.snipes || 0, ced: (col.boxes || {}).ced || 0,
      ...r20.stats(), fbb: fbbCount(col), sum: (col.packs.sum || 0) + ((col.boxes || {}).sum || 0), advent: (col.advent || { d: [] }).d.length, cat: (col.decor || {}).cat ? 1 : 0, press: (col.press || []).length,
    };
  }
  function checkBadges(best = 0, quiet = false) {
    if (lvl() < 4) return; // badges belong to the full mode; switching to it catches them up
    const fresh = awardBadges(col, badgeStats(best));
    if (!fresh.length) return;
    saveCollection(store, col);
    if (view === 'badges') renderBadges();
    if (quiet && fresh.length > 1) { toast(`${fresh.length} badges earned. See Badges.`); return; }
    toast(fresh.length === 1 ? `Badge earned: ${badgeText(fresh[0].name)}` : `${fresh.length} badges earned: ${fresh.map((b) => badgeText(b.name)).join(', ')}`);
  }
  function renderBadges() {
    const got = BADGES.filter((b) => col.badges[b.id]).sort((a, b) => col.badges[b.id] - col.badges[a.id]);
    const left = BADGES.filter((b) => !col.badges[b.id]);
    const card = (b, on) => `<li class="badge-tile${on ? ' on' : ''}">
      <span class="bd-icon" aria-hidden="true">${on ? '★' : '☆'}</span>
      <div><b>${esc(badgeText(b.name))}</b><span>${esc(badgeText(b.desc))}</span>${on ? `<small>Earned ${esc(new Date(col.badges[b.id]).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }))}</small>` : ''}</div>
    </li>`;
    $('#badges-body').innerHTML = `<p class="badge-count"><b>${got.length}</b> of ${BADGES.length} earned</p>
      ${got.length ? `<ul class="badge-grid">${got.map((b) => card(b, true)).join('')}</ul>` : ''}
      ${left.length ? `<h3 class="miss-h">Still to earn <span>${left.length}</span></h3><ul class="badge-grid">${left.map((b) => card(b, false)).join('')}</ul>` : ''}`;
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!confirmBox.hidden) { confirmBox.hidden = true; onConfirm = null; return; }
      if (!zoom.hidden) { closeZoom(); return; }
      if (!stage.hidden) { closeStage(); return; }
    }
    if (!zoom.hidden || !confirmBox.hidden) return;
    if (!stage.hidden && run) {
      if (run.els && (e.key === ' ' || e.key === 'Enter' || e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
        if (e.target.closest && e.target.closest('button') && e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        e.preventDefault();
        advance(run, e.key === 'ArrowRight' ? 'r' : 'l');
      } else if (!run.torn && (e.key === 'Enter' || e.key === ' ') && !(e.target.closest && e.target.closest('button'))) {
        e.preventDefault();
        $('#btn-tear').click();
      }
      return;
    }
    if (view === 'binder' && binder.layout === 'pages' && !(e.target.matches && e.target.matches('input, select'))) {
      if (e.key === 'ArrowRight' && $('#pg-next') && !$('#pg-next').disabled) turn(1);
      if (e.key === 'ArrowLeft' && $('#pg-prev') && !$('#pg-prev').disabled) turn(-1);
    }
  });

  // ---------- currency picker ----------
  const curPick = $('#currency');
  curPick.innerHTML = CURRENCIES.map(([c, name]) => `<option value="${c}" title="${esc(name)}">${c}</option>`).join('');
  curPick.value = currency().code;
  function applyCurrency(code, save = true) {
    setCurrency(code, rates);
    prefs.currency = currency().code;
    curPick.value = prefs.currency;
    if (save) savePrefs();
    updateTally();
    route();
    if (run) {
      updateValueBar();
      if (run.phase === 'summary') showSummary(run);
      else if (run.phase === 'box') showBox(run);
    }
  }
  curPick.addEventListener('change', () => applyCurrency(curPick.value));

  // ---------- modes ----------
  const MODES = [
    [1, 'Simple', 'Just packs and your binder. No money, no chat, nothing else.'],
    [2, 'Collector', 'Adds play money and prices, VHG slabs, and buying and selling at the card shop.'],
    [3, 'Streamer', 'Adds the pretend live stream with its chat, and the Hearsay feed.'],
    [4, 'Full', 'Everything: the town of Ripton, your room, badges and all the surprises.'],
  ];
  const modeBtn = $('#mode-btn');
  const modeMenu = $('#mode-menu');
  function renderModeMenu() {
    modeMenu.innerHTML = MODES.map(([n, name, blurb]) => `<button type="button" data-lvl="${n}" aria-pressed="${n === lvl()}"><span class="mm-n" aria-hidden="true">${n}</span><b>${name}</b><small>${blurb}</small></button>`).join('')
      + '<p class="mm-foot">Every mode shares the same binder. Switch any time.</p>';
  }
  function setModeMenu(open) {
    modeMenu.hidden = !open;
    modeBtn.setAttribute('aria-expanded', String(open));
    if (!open) return;
    renderModeMenu();
    const cur = modeMenu.querySelector('[aria-pressed="true"]');
    if (cur) cur.focus({ preventScroll: true });
  }
  modeBtn.addEventListener('click', () => setModeMenu(modeMenu.hidden));
  modeMenu.addEventListener('click', (e) => {
    const b = e.target.closest('[data-lvl]');
    if (!b) return;
    setModeMenu(false);
    applyMode(Number(b.dataset.lvl), true);
    modeBtn.focus({ preventScroll: true });
  });
  document.addEventListener('click', (e) => { if (!modeMenu.hidden && !e.target.closest('.mode-pick')) setModeMenu(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !modeMenu.hidden) { setModeMenu(false); modeBtn.focus(); } });
  function renderModeNote() {
    const box = $('#mode-note');
    if (prefs.modeSeen) { box.hidden = true; box.innerHTML = ''; return; }
    box.hidden = false;
    box.innerHTML = `<p><b>New: four modes, one binder.</b> You are in ${MODES[lvl() - 1][1]} mode${lvl() === 1 ? ', just packs and your binder' : ''}. The Mode button at the top adds money and slabs, the stream, or the whole town. Your cards are the same in every mode.</p>
      <div class="row"><button type="button" class="primary" id="mode-note-ok">Got it</button><button type="button" class="ghost" id="mode-note-pick">See the modes</button></div>`;
  }
  document.addEventListener('click', (e) => {
    if (e.target.closest('#mode-note-ok')) { prefs.modeSeen = true; savePrefs(); renderModeNote(); return; }
    if (e.target.closest('#mode-note-pick')) { e.stopPropagation(); setModeMenu(true); }
  });
  function applyMode(m, user = false) {
    const was = lvl();
    prefs.mode = [1, 2, 3, 4].includes(m) ? m : 1;
    const now = lvl();
    for (const k of [1, 2, 3, 4]) document.body.classList.toggle(`m${k}`, k === now);
    $('#mode-name').textContent = MODES[now - 1][1];
    modeBtn.setAttribute('aria-label', `Mode: ${MODES[now - 1][1]}. Change mode`);
    if (user) { prefs.modeSeen = true; savePrefs(); }
    if (now < 3 && stream.on) stream.setOn(false);
    if (user && now === 3 && was !== 3 && !stream.on) stream.setOn(true);
    if (now < 3) { feedUnread = 0; feedPop.classList.remove('show'); feedPop.hidden = true; }
    syncFeed();
    if (now >= 4 && was < 4) checkBadges(0, true);
    updateTally();
    renderModeNote();
    if (!modeMenu.hidden) renderModeMenu();
    if (user && was !== now) {
      toast(`${MODES[now - 1][1]} mode. Same binder as always.`);
      if (now >= 2 && !col.intro) setTimeout(() => { if (!col.intro && moneyBox.hidden) showIntro(); }, 300);
    }
    if (!viewOk(view) || !viewOk(location.hash.slice(1))) { if (location.hash && location.hash !== '#packs') location.hash = '#packs'; else route(); }
    else route();
  }
  applyMode(prefs.mode);

  // ---------- start ----------
  if (!col.intro && lvl() >= 2) setTimeout(() => { if (!col.intro && moneyBox.hidden) showIntro(); }, 300);
  renderTicker();
  renderShelf();
  checkPhotos();
  updateTally();
  route();
  refreshRates();
  // Fetch the checklists in the background, one after another, so the binder is ready.
  (async () => {
    await sleep(800);
    for (const s of SETS) {
      try { await loadSet(s.code); } catch { /* the binder will offer a retry */ }
      await sleep(250);
    }
  })();

  // Expose a tiny hook for automated tests.
  window.__packRitual = { setMode: (m, user = false) => applyMode(m, user), get mode() { return lvl(); }, get collection() { return col; }, setCache, attic: () => { atticNext = true; }, renderRoom, roomView, advance: () => run && advance(run), state: () => run, euroK, checkBadges, reseal(on = true) { forceReseal = on; }, lost(on = true) { forceLost = on; }, applyCurrency,
    misprint(kind = 'miscut') { forceMisprint = kind; }, calm(on = true) { calm = on; }, customs(on = true) { forceCustoms = on; },
    shady(outcome = 'fake', customs = false) { forceShady = { outcome, customs }; maybeShady(); }, stream, setMarket, renderRoom, feedPush, setFeed, get feedUnread() { return feedUnread; }, showIntro, showMoneyStore, showForum, lyleOffer: () => lyle, bank: () => bankBalance(col), r19, r20, r19fast(on = true) { r19fast = on; }, free(code, label = 'Free') { freeNext = { label }; openStage(code, 'pack'); }, closeStage: () => closeStage() };
}
function rmBoxTint(s) {
  const bg = s.bg || (s.code === 'rev' || s.code === '3ed' ? ['#c99a3e', '#8a6420'] : ['#8a4f2e', '#5a2f18']);
  return `background:linear-gradient(160deg,${bg[0]},${bg[1]});color:${s.ink || '#f6ead0'}`;
}

