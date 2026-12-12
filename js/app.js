import {
  SETS, setByCode, ripPoints, normalizeCard, imageUrl, sortByNumber, buildPack, buildStarter, isBasicLand,
  loadCollection, saveCollection, emptyCollection, sanitizeCollection, addPack, addStarter, setProgress, colorKey,
  sumValue, collectionValue, money, priceText, EUR_USD, spentAtSealed, starterOrder,
  BOX_PACKS, buildBox, openBox, addBoxPack,
} from './core.js?v=41';
import { createStream } from './stream.js?v=41';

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
  const SET_KEY = (code) => `packritual:set:${code}:v3`; // v3: card prices, with euro fallback
  const PREFS_KEY = 'packritual:prefs:v1';
  const MAX_AGE = 1000 * 60 * 60 * 24; // refetch daily so card prices stay current
  const COLOR_KEYS = [
    ['W', 'White', '#f4eed2'], ['U', 'Blue', '#5b93dd'], ['B', 'Black', '#8d8378'], ['R', 'Red', '#e0604a'],
    ['G', 'Green', '#4fa766'], ['M', 'Multicolour', '#d8b46a'], ['A', 'Artifact', '#b3bac1'], ['L', 'Land', '#b48a5f'],
  ];

  // Card lists cached before prices were added are no longer used.
  for (const sc of ['lea', 'leb', '2ed', '3ed']) { try { store.removeItem(`packritual:set:${sc}:v1`); store.removeItem(`packritual:set:${sc}:v2`); } catch { /* ignore */ } }
  let col = loadCollection(store);
  const binder = { set: 'lea', q: '', owned: 'all', rarity: '', colors: new Set(), layout: 'pages', page: -1 };
  let turnDir = 0;
  const prefs = { packValue: false, binderValue: false, shelf: 'packs' };
  const setCache = new Map();
  // Alpha and Beta have black borders, so their card corners are drawn black too
  const blackIds = new Set();
  const bk = (c) => (c && blackIds.has(c.id) ? ' bk' : '');
  const setLoads = new Map();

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
    const finish = (cards) => {
      const sorted = sortByNumber(cards);
      if (code === 'lea' || code === 'leb') for (const c of sorted) blackIds.add(c.id);
      setCache.set(code, sorted);
      return sorted;
    };
    const p = (async () => {
      let cached = null;
      try { cached = JSON.parse(store.getItem(SET_KEY(code)) || 'null'); } catch { cached = null; }
      const usable = cached && Array.isArray(cached.cards) && cached.cards.length > 50;
      if (usable && Date.now() - cached.t < MAX_AGE) return finish(cached.cards);
      try {
        const cards = await fetchSetFromScryfall(code, onProgress);
        try { store.setItem(SET_KEY(code), JSON.stringify({ t: Date.now(), cards })); } catch { /* storage full: keep in memory */ }
        return finish(cards);
      } catch (err) {
        if (usable) return finish(cached.cards);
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
    return `<div class="pack ${set.theme}${badPhotos.has(set.photo) ? ' nophoto' : ''}" data-set="${set.code}" style="${style}" role="img" aria-label="Sealed ${esc(set.name)} booster pack">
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
  const boxArt = (set) => ({ left: ART.fireball, right: ART.golem, lidL: ART.serra, lidR: set.code === '3ed' ? ART.ship : ART.crusade, side: ART.side });
  function displayPrint(set) {
    const early = set.code === 'lea' || set.code === 'leb';
    return {
      ed: early ? '' : `<small class="bx-ed">${esc(set.edition)}</small>`,
      code: early ? '<small class="bx-code">WOC6500</small>' : set.code === '3ed' ? '<small class="bx-code">WOC6700</small>' : '',
      lines: early ? '<span>Each player must have a deck</span><span>Collect all 300 cards</span>' : '<span>Each player must have a deck</span>',
    };
  }
  function boxHTML(set, extra = '', display = false) {
    const ph = photoFor(set);
    const open = `<div class="sbox ${display ? 'dbox ' : ''}${set.theme}" data-set="${set.code}" style="${display ? '' : `--front:url('${set.box}');`}--pack:url('${ph.src}')" role="img" aria-label="Sealed ${esc(set.name)} ${display ? 'booster box' : 'starter deck'}">`;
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
          <div class="bx-sidetext"><em class="bx-bp">Booster Pack</em>${p.ed}<span>15 cards per pack</span><span>36 packs per display box</span>${p.code}</div>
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
          <div class="bx-mid"><b class="bx-logo">Magic</b><span class="bx-tg">The Gathering</span><em class="bx-bp">Booster Pack</em>${p.ed}${p.code}<div class="bx-lines">${p.lines}</div></div>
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
    return { src: set.photo, ar: set.ar };
  }
  function checkPhotos() {
    for (const url of new Set(SETS.map((s) => s.photo))) {
      preload(url).then((ok) => {
        if (ok) return;
        badPhotos.add(url);
        for (const s of SETS.filter((x) => x.photo === url)) {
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
    $('#tally').innerHTML = parts.length
      ? `${parts.join(' · ')} opened · <b>${unique}</b> different cards`
      : 'Nothing opened yet';
  }

  function progressFor(code) {
    const cards = setCache.get(code);
    return cards ? setProgress(col, cards) : null;
  }

  // ---------- Packs view ----------
  const shelf = $('#shelf');

  const HERO = {
    packs: ['Choose a booster', 'The four first printings of Magic, 1993 and 1994. Every pack holds 15 cards: 11 commons, 3 uncommons and 1 rare, cut from the print sheets, so a basic land can turn up in any of those spots.'],
    starters: ['Choose a starter deck', 'A shrink-wrapped box of 60 cards: 45 commons, 13 uncommons and 2 rares, cut from the same print sheets as the packs, with the rulebook tucked in the middle.'],
    boxes: ['Choose a booster box', `A shrink-wrapped display box of ${BOX_PACKS} sealed packs, the way shops got them. Open the packs one at a time, or all the rest at once.`],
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
    shelf.innerHTML = SETS.map((s) => `
      <div class="slot" data-slot="${s.code}">
        ${prefs.shelf === 'boxes' ? boxHTML(s, '', true) : starters ? boxHTML(s) : packHTML(s)}
        <div class="meta"><strong>${esc(s.short)}</strong><span data-meta></span></div>
        <div class="mini-bar" aria-hidden="true"><i data-bar style="width:0"></i></div>
        <button type="button" class="primary" data-open="${s.code}" data-kind="${sh.kind}">${sh.open}</button>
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
    if (!r || !prefs.packValue) { valueBar.hidden = true; valueBar.innerHTML = ''; return; }
    valueBar.hidden = false;
    const set = r.set;
    const pr = product(r);
    if (r.box && (r.phase === 'reveal' || r.phase === 'sealed')) {
      const b = r.box;
      const box = { noun: 'booster box', ...set.boxSealed };
      const c = r.phase === 'reveal' && r.seq[r.idx];
      const sofar = boxPulled(b) - (r.phase === 'reveal' ? sumValue(r.pack).total - sumValue(r.seq.slice(0, r.idx + 1)).total : 0);
      valueBar.innerHTML = `<span>${c ? `This card <b>${priceText(c) || 'no price'}</b>` : `Pack ${r.boxIdx + 1} of ${BOX_PACKS}`}</span>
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
  function dateText(iso) {
    const d = new Date(iso + 'T12:00:00Z');
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
  }
  // ---------- Streamer mode ----------
  const costOf = (r) => (r.box ? r.set.boxSealed.usd / BOX_PACKS : product(r).usd);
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
  });
  const streamToggle = $('#stream-toggle');
  streamToggle.checked = stream.on;
  streamToggle.addEventListener('change', () => stream.setOn(streamToggle.checked));

  valueToggle.addEventListener('change', () => {
    prefs.packValue = valueToggle.checked;
    savePrefs();
    updateValueBar();
    if (run && run.phase === 'summary') showSummary(run);
    if (run && run.phase === 'box') showBox(run);
  });

  function openStage(code, kind = 'pack', fromBox = null) {
    const set = setByCode(code);
    if (!set) return;
    if (run && run.kind === 'box' && run !== fromBox) finishBox(run);
    const starter = kind === 'starter';
    const boxed = kind === 'box';
    const r = { set, kind: boxed ? 'box' : starter ? 'starter' : 'pack', size: starter ? 'normal' : 'large', pack: null, seq: null, ready: false, torn: false, idx: 0, fresh: null, loaded: 0, total: 0, progress: 0, error: null, phase: 'sealed' };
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
    const guides = '<div class="tear-guide"></div><div class="tear-zone"></div>';
    inner.innerHTML = (starter || boxed)
      ? `${boxHTML(set, guides, boxed)}
        <p class="hint" id="hint">${boxed ? '<b>Swipe across the top</b> to tear the cellophane' : '<b>Pull the gold strip</b> to take off the cellophane'}</p>
        <button type="button" class="ghost" id="btn-tear">${boxed ? 'Tap to open' : 'Pull the strip'}</button>
        ${boxed ? '' : '<button type="button" class="ghost" id="btn-unwrap" hidden>Unwrap the deck</button>'}`
      : `${fromBox ? `<p class="box-pack-label">Pack ${r.boxIdx + 1} of ${BOX_PACKS} from your ${esc(set.short)} box</p>` : ''}${packHTML(set, guides)}
        <p class="hint" id="hint"><b>Swipe across the top</b> to tear it open</p>
        <button type="button" class="ghost" id="btn-tear">Tap to open</button>`;
    bindTear(r);
    updateValueBar(r);
    stream.visible();
    stream.opening({ set, kind: r.box ? 'boxpack' : r.kind, cost: costOf(r) });
    $('#stage-close').focus({ preventScroll: true });
    prepare(r);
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
    if (!$('#view-binder').hidden) renderBinder();
  }

  async function prepare(r) {
    r.error = null;
    try {
      const cards = await loadSet(r.set.code, (n, t) => { r.loaded = n; r.total = t; updateLoading(r); });
      if (r !== run) return;
      if (r.kind === 'box') {
        r.packs = buildBox(cards, r.set.code);
        r.done = r.packs.map(() => false);
        r.ready = true;
        if (r.opened) startBox(r);
        return;
      }
      if (r.box) {
        // already cut when the box was opened
      } else if (r.kind === 'starter') {
        r.pack = buildStarter(cards, r.set.code);
        r.seq = starterOrder(r.pack);
      } else {
        r.pack = buildPack(cards, r.set.code);
        r.seq = r.pack;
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
      else $('#hint').textContent = 'The cards could not be fetched yet. You can still try to open it.';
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
    return `<div class="card r-${c.r}${bk(c)}"><img src="${esc(imageUrl(c, size))}" alt="${esc(c.n)}" draggable="false"></div>`;
  }

  function startReveal(r) {
    if (!r.fresh) {
      if (r.box) {
        r.fresh = addBoxPack(col, r.pack);
        r.box.done[r.boxIdx] = true;
        for (const id of r.fresh) r.box.fresh.add(id);
      } else {
        r.fresh = r.kind === 'starter' ? addStarter(col, r.set.code, r.pack) : addPack(col, r.set.code, r.pack);
      }
      if (!saveCollection(store, col)) toast('This browser would not save the collection.');
      updateTally();
    }
    r.idx = 0;
    r.phase = 'reveal';
    inner.innerHTML = `<div class="reveal">
        <div class="stack enter" id="stack"></div>
        <div class="card-info" id="card-info" aria-live="polite"></div>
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
    $('#count').textContent = c.rulebook ? `Halfway through the deck` : `${n} of ${r.pack.length}`;
    $('#card-info').innerHTML = c.rulebook
      ? `<div class="name">The rulebook</div><div class="chips"><span class="chip">${r.set.rulebook.pages ? `${r.set.rulebook.pages} pages` : 'tucked in the middle'}</span></div>`
      : `<div class="name">${esc(c.n)}</div><div class="chips">${slotChips(c)}${r.fresh.has(c.id) ? '<span class="chip new">New</span>' : ''}</div>`;
    if (r.said !== r.idx) { r.said = r.idx; stream.card(c, r.els[r.idx], r.seq[r.idx + 1]); }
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
    if (!prefs.packValue) return '';
    if (r.box) {
      const v = sumValue(r.pack);
      return `<div class="result box-run">
        <div class="res-row"><span>Cards in this pack</span><b>${money(v.total)}</b></div>
        <div class="res-row"><span>Box so far, ${r.box.done.filter(Boolean).length} of ${BOX_PACKS} packs</span><b>${money(boxPulled(r.box))}</b></div>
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
      <p class="src">Card prices from Scryfall today.${r.pack.some((c) => c.pe) ? ` Prices marked ≈ are Cardmarket euro prices at 1 EUR = $${EUR_USD.rate} (${esc(dateText(EUR_USD.on))}).` : ''}${v.unpriced ? ` ${v.unpriced === 1 ? '1 card has no price, so it counts' : `${v.unpriced} cards have no price, so they count`} as $0.` : ''} Sealed value: ${esc(pr.src)}, ${esc(dateText(pr.on))}.</p>
    </div>`;
  }

  function showSummary(r) {
    if (r !== run) return;
    r.els = null;
    r.phase = 'summary';
    updateValueBar(r);
    if (!r.summed) {
      r.summed = true;
      stream.done({ cards: cardsOnly(r.pack), unseen: r.seq.slice((r.said ?? -1) + 1), cost: costOf(r) });
    }
    const starter = r.kind === 'starter';
    const newCount = new Set(r.pack.filter((c) => r.fresh.has(c.id)).map((c) => c.id)).size;
    const p = progressFor(r.set.code);
    // Same order the cards came out in, with the rulebook where it sat in the deck.
    const b = r.box;
    const left = b ? b.done.filter((d) => !d).length : 0;
    inner.innerHTML = `<div class="summary">
      <h2>${b ? `Pack ${r.boxIdx + 1} of ${BOX_PACKS} from your ${esc(r.set.short)} box` : `Your ${esc(r.set.short)} ${starter ? 'starter deck' : 'pack'}`}</h2>
      <p class="sub">${newCount ? `${newCount} new for your binder` : 'No new cards this time'}${p ? ` · ${p.owned} of ${p.total} ${esc(r.set.short)} cards collected` : ''}</p>
      ${resultHTML(r)}
      <div class="pull-grid">${r.seq.map((c, k) => c.rulebook ? `
        <div class="pull rb-tile" style="animation-delay:${Math.min(k, 24) * 35}ms">${rulebookHTML(r.set)}</div>` : `
        <button type="button" class="pull" data-id="${esc(c.id)}" style="animation-delay:${Math.min(k, 24) * 35}ms" aria-label="${esc(c.n)}">
          ${r.fresh.has(c.id) ? '<span class="badge">New</span>' : ''}${starter ? `<div class="card r-${c.r}${bk(c)}"><img src="${esc(imageUrl(c, 'normal'))}" alt="${esc(c.n)}" draggable="false" loading="lazy" decoding="async"></div>` : cardHTML(c, 'large')}${prefs.packValue ? `<span class="price">${priceText(c) || '—'}</span>` : ''}
        </button>`).join('')}</div>
      ${b ? `<div class="row">
        ${left ? '<button type="button" class="primary" id="box-next">Open the next pack</button>' : '<button type="button" class="primary" id="box-back">See how the box did</button>'}
        ${left ? `<button type="button" class="ghost" id="box-back">Back to the box (${left} left)</button>` : ''}
      </div></div>` : `<div class="row">
        <button type="button" class="primary" id="again">Open another ${esc(r.set.short)} ${starter ? 'starter deck' : 'pack'}</button>
        <button type="button" class="ghost" id="choose">Choose something else</button>
        <button type="button" class="ghost" id="to-binder">See the binder</button>
      </div></div>`}`;
    $('.pull-grid', inner).addEventListener('click', (e) => {
      const b = e.target.closest('.pull');
      const c = b && r.pack.find((x) => x.id === b.dataset.id);
      if (c) showZoom(c, r.set);
    });
    if (b) {
      const next = $('#box-next');
      if (next) next.addEventListener('click', () => openStage(r.set.code, 'pack', b));
      $('#box-back').addEventListener('click', () => { run = b; showBox(b); });
      return;
    }
    $('#again').addEventListener('click', () => openStage(r.set.code, r.kind));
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
      if (!saveCollection(store, col)) toast('This browser would not save the collection.');
      updateTally();
    }
    showBox(r);
  }

  function openRest(b) {
    stream.bulk(b.packs.filter((_, i) => !b.done[i]), b.set.boxSealed.usd / BOX_PACKS);
    b.packs.forEach((pack, i) => {
      if (b.done[i]) return;
      for (const id of addBoxPack(col, pack)) b.fresh.add(id);
      b.done[i] = true;
    });
    if (!saveCollection(store, col)) toast('This browser would not save the collection.');
    updateTally();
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
    if (!prefs.packValue) return '';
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
      <div class="res-row"><span>Cards in all ${BOX_PACKS} packs</span><b>${money(pulled)}</b></div>
      <div class="res-row"><span>Sealed booster box</span><b>${money(pr.usd)}</b></div>
      <p class="src">Card prices from Scryfall today.${cards.some((c) => c.pe) ? ` Prices marked ≈ are Cardmarket euro prices at 1 EUR = $${EUR_USD.rate} (${esc(dateText(EUR_USD.on))}).` : ''}${v.unpriced ? ` ${v.unpriced === 1 ? '1 card has no price, so it counts' : `${v.unpriced} cards have no price, so they count`} as $0.` : ''} Sealed value: ${esc(pr.src)}, ${esc(dateText(pr.on))}.</p>
    </div>`;
  }

  function showBox(b) {
    if (b !== run) return;
    b.phase = 'box';
    b.els = null;
    updateValueBar(b);
    const n = b.done.filter(Boolean).length;
    const all = n === BOX_PACKS;
    const ph = photoFor(b.set);
    const p = progressFor(b.set.code);
    inner.innerHTML = `<div class="summary box-view">
      <h2>Your ${esc(b.set.short)} booster box</h2>
      <p class="sub">${all ? `All ${BOX_PACKS} packs opened` : n ? `${n} of ${BOX_PACKS} packs opened` : `${BOX_PACKS} sealed packs`}${b.fresh.size ? ` · ${b.fresh.size} new for your binder` : ''}${p && n ? ` · ${p.owned} of ${p.total} ${esc(b.set.short)} cards collected` : ''}</p>
      ${boxResultHTML(b)}
      <div class="row">
        ${all ? `<button type="button" class="primary" id="again">Open another ${esc(b.set.short)} booster box</button>
          <button type="button" class="ghost" id="choose">Choose something else</button>
          <button type="button" class="ghost" id="to-binder">See the binder</button>`
        : `<button type="button" class="primary" id="box-next">${n ? 'Open the next pack' : 'Open the first pack'}</button>
          <button type="button" class="ghost" id="box-rest">Open all ${n ? 'the rest' : BOX_PACKS} at once</button>`}
      </div>
      ${all ? `<p class="sub">The rare from each pack, best first. Tap one to see it larger.</p>` : ''}
      <div class="box-grid${all ? ' done' : ''}" style="--ar:${ph.ar.toFixed(4)}">${(all ? sortedRares(b) : b.packs.map((pk, i) => ({ pk, i }))).map(({ pk, i }) => b.done[i] ? `
        <button type="button" class="bslot opened" data-i="${i}" aria-label="Pack ${i + 1}: ${esc(rareOf(pk).n)}">
          <div class="card r-${rareOf(pk).r}${bk(rareOf(pk))}"><img src="${esc(imageUrl(rareOf(pk), 'normal'))}" alt="" draggable="false" loading="lazy" decoding="async"></div>
          ${prefs.packValue ? `<span class="price">${priceText(rareOf(pk)) || '—'}</span>` : ''}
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
          ${prefs.packValue || prefs.binderValue ? `<dt>Price</dt><dd>${priceText(card) ? `${priceText(card)}${card.pe ? ' (Cardmarket, converted from euros)' : ''}` : 'No price on Scryfall'}</dd>` : ''}
        </dl>
        <button type="button" class="ghost" id="zoom-close">Close</button>
      </div>`;
    zoom.hidden = false;
    $('#zoom-close').focus({ preventScroll: true });
  }
  function closeZoom() {
    zoom.hidden = true;
    $('#zoom-card').innerHTML = '';
    if (zoomReturn && zoomReturn.focus) zoomReturn.focus({ preventScroll: true });
  }
  zoom.addEventListener('click', (e) => {
    if (e.target === zoom || e.target.id === 'zoom-close') closeZoom();
  });

  // ---------- Binder ----------
  try {
    const p = JSON.parse(store.getItem(PREFS_KEY) || '{}');
    if (setByCode(p.set)) binder.set = p.set;
    if (p.layout === 'grid' || p.layout === 'pages') binder.layout = p.layout;
    prefs.packValue = p.packValue === true;
    prefs.binderValue = p.binderValue === true;
    if (p.shelf === 'starters' || p.shelf === 'boxes') prefs.shelf = p.shelf;
  } catch { /* defaults */ }
  function savePrefs() {
    try {
      store.setItem(PREFS_KEY, JSON.stringify({ set: binder.set, layout: binder.layout, packValue: prefs.packValue, binderValue: prefs.binderValue, shelf: prefs.shelf }));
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
        <span>${p ? `${p.owned} / ${p.total}` : `${col.packs[s.code] || 0} packs`}</span>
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
    if (!prefs.binderValue) return '';
    const here = collectionValue(col, cards);
    let all = 0, unpriced = 0, waiting = 0;
    const spent = spentAtSealed(col);
    for (const s of SETS) {
      const list = setCache.get(s.code);
      if (!list) { if (col.packs[s.code] || (col.decks || {})[s.code] || (col.boxes || {})[s.code]) { waiting++; loadSet(s.code).then(() => { if (prefs.binderValue && !$('#view-binder').hidden) renderBinder(); }).catch(() => {}); } continue; }
      const v = collectionValue(col, list);
      all += v.total; unpriced += v.unpriced;
    }
    const diff = all - spent;
    return `<div class="value-stats">
      <span>${esc(set.short)} cards <b>${money(here.total)}</b></span>
      <span>Whole binder <b>${waiting ? '…' : money(all)}</b></span>
      ${spent && !waiting ? `<span>${(col.opened ? 1 : 0) + (deckCount() ? 1 : 0) + (boxCount() ? 1 : 0) > 1 ? 'Everything opened' : boxCount() ? 'Boxes' : deckCount() ? 'Decks' : 'Packs'} at sealed value <b>${money(spent)}</b></span><span class="${diff >= 0 ? 'win' : 'loss'}">${diff >= 0 ? 'Up' : 'Down'} <b>${money(Math.abs(diff))}</b></span>` : ''}
      ${unpriced ? `<span class="src">${unpriced} ${unpriced === 1 ? 'card has' : 'cards have'} no price</span>` : ''}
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
      if (binder.colors.size && !binder.colors.has(colorKey(c))) return false;
      if (q && !c.n.toLowerCase().includes(q)) return false;
      return true;
    });
  }

  function pocketHTML(c) {
    const n = col.cards[c.id] || 0;
    if (!n) {
      return `<div class="pocket" aria-label="Missing: ${esc(c.n)}"><span class="num">${esc(c.cn)}</span><span class="nm">${esc(c.n)}</span><span class="rar ${c.r}" title="${c.r}"></span></div>`;
    }
    return `<button type="button" class="pocket owned${bk(c)}" data-id="${esc(c.id)}" aria-label="${esc(c.n)}, ${n} ${n === 1 ? 'copy' : 'copies'}">
      <img src="${esc(imageUrl(c, 'normal'))}" alt="" loading="lazy" decoding="async">${n > 1 ? `<span class="qty">×${n}</span>` : ''}${prefs.binderValue && priceText(c, n) ? `<span class="price">${priceText(c, n)}</span>` : ''}</button>`;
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
    stats.innerHTML = `<span class="big">${p.owned} / ${p.total}</span>
      <span>${((p.owned / p.total) * 100).toFixed(1)}% of ${esc(set.name)}</span>
      <span>Rares <b>${br.rare.owned}/${br.rare.total}</b></span>
      <span>Uncommons <b>${br.uncommon.owned}/${br.uncommon.total}</b></span>
      <span>Commons <b>${br.common.owned}/${br.common.total}</b></span>
      <span><b>${p.copies}</b> cards in all · <b>${col.packs[set.code] || 0}</b> packs${(col.decks || {})[set.code] ? ` and <b>${col.decks[set.code]}</b> starter ${col.decks[set.code] === 1 ? 'deck' : 'decks'}` : ''}${(col.boxes || {})[set.code] ? ` and <b>${col.boxes[set.code]}</b> booster ${col.boxes[set.code] === 1 ? 'box' : 'boxes'}` : ''} opened</span>
      ${binderValueHTML(set, cards)}`;

    const list = filtered(cards);
    if (!list.length) {
      body.innerHTML = `<div class="empty"><p>No cards match these filters.</p>${p.owned ? '' : `<button type="button" class="primary" data-open="${set.code}">Open a ${esc(set.short)} pack</button>`}</div>`;
      return;
    }
    if (binder.layout === 'grid') {
      body.innerHTML = `<div class="grid-all">${list.map(pocketHTML).join('')}</div>`;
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
    if (binder.page === -1) {
      inner = `<div class="bcover front${dir ? ' swing' : ''}" id="cover" role="button" tabindex="0" aria-label="Open the ${esc(set.short)} binder">
        <div class="bc-face"><b class="bc-logo">Magic</b><span class="bc-tg">The Gathering</span><span class="bc-set">${esc(set.name)}</span><small>${p.owned} of ${p.total} cards</small><em>Tap to open</em></div></div>`;
      label = 'Front cover';
    } else if (binder.page === spreads) {
      inner = `<div class="bcover back${dir ? ' swing' : ''}" id="cover" role="button" tabindex="0" aria-label="Back to the last page">
        <div class="bc-face"><span class="bc-mark">Pack Ritual</span></div></div>`;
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
      inner = `<div class="cover" id="cover"><div class="spread ${pagesPerSpread === 1 ? 'single' : ''}${dir > 0 ? ' turn-f' : dir < 0 ? ' turn-b' : ''}">${pages.join('')}</div></div>`;
    }
    body.innerHTML = `${inner}
      <div class="pager"><button type="button" id="pg-prev" aria-label="Previous page" ${binder.page === -1 ? 'disabled' : ''}>‹</button>
      <span>${label}</span>
      <button type="button" id="pg-next" aria-label="Next page" ${binder.page >= spreads ? 'disabled' : ''}>›</button></div>`;
    $('#pg-prev').addEventListener('click', () => turn(-1));
    $('#pg-next').addEventListener('click', () => turn(1));
    bindSwipe($('#cover'));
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
    const p = e.target.closest('.pocket.owned');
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
      renderBinder();
      updateShelfMeta();
      toast(`Imported ${count} different cards.`);
    } catch {
      toast('That file could not be read as a collection.');
    }
  });
  const confirmBox = $('#confirm');
  $('#btn-reset').addEventListener('click', () => {
    $('#confirm-text').textContent = `Empty the binder? This removes all ${Object.keys(col.cards).length} different cards and the pack, deck and box counts from this browser.`;
    confirmBox.hidden = false;
    $('#confirm-no').focus();
  });
  $('#confirm-no').addEventListener('click', () => { confirmBox.hidden = true; });
  $('#confirm-yes').addEventListener('click', () => {
    confirmBox.hidden = true;
    col = emptyCollection();
    saveCollection(store, col);
    updateTally();
    renderBinder();
    updateShelfMeta();
    toast('The binder is empty again.');
  });

  // ---------- routing and keys ----------
  function route() {
    const view = location.hash === '#binder' ? 'binder' : 'packs';
    $('#view-packs').hidden = view !== 'packs';
    $('#view-binder').hidden = view !== 'binder';
    $$('.tabs a').forEach((a) => {
      if (a.dataset.view === view) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    if (view === 'binder') renderBinder(); else updateShelfMeta();
  }
  window.addEventListener('hashchange', route);

  function onSetLoaded(code) {
    updateShelfMeta();
    if (!$('#view-binder').hidden) renderBinder();
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!confirmBox.hidden) { confirmBox.hidden = true; return; }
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
    if (!$('#view-binder').hidden && binder.layout === 'pages' && !(e.target.matches && e.target.matches('input, select'))) {
      if (e.key === 'ArrowRight' && $('#pg-next') && !$('#pg-next').disabled) turn(1);
      if (e.key === 'ArrowLeft' && $('#pg-prev') && !$('#pg-prev').disabled) turn(-1);
    }
  });

  // ---------- start ----------
  renderShelf();
  checkPhotos();
  updateTally();
  route();
  // Fetch the four checklists in the background, one after another, so the binder is ready.
  (async () => {
    await sleep(800);
    for (const s of SETS) {
      try { await loadSet(s.code); } catch { /* the binder will offer a retry */ }
      await sleep(250);
    }
  })();

  // Expose a tiny hook for automated tests.
  window.__packRitual = { get collection() { return col; }, setCache, advance: () => run && advance(run), state: () => run };
}
