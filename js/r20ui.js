// Round 20: the screens for the town of Ripton, its places and people, the phone, the
// paper, the radio, the Odds & ends, Journal and Tools rooms, and the extras after a pack.
// Everything is play money and made up for fun.

import { PACK_SETS, setByCode, imageUrl, isBasicLand, markFirst, bankBalance, spendOther, earnOther, money } from './core.js?v=70';
import { FURNITURE, THEMES } from './r19.js?v=70';
import { L } from './chatlines.js?v=70';
import {
  dayIndex, weekNumber, isNight, daily, weekly, fill, seeded, PEOPLE, STREETS, PLACES, placeById, isOpen, conOn, rollTable,
  ACC_KINDS, ACCESSORIES, accById, pickAcc, PAWN_CASE, SAL_LINES, UNITS, FRAN_LINES, unitContents, MENU, OVERHEARD, BEV_LINES,
  JESSE_LINES, POSES, BACKDROPS, MATS, PRINT_LINES, CUTS, MO_GOSSIP, PIZZAS, ROOK_LINES, COUNCIL, PANELS, COSTUMES, ANTIQUE_LINES,
  LEMON_LINES, FLOOD_LINES, COLOURS, VERSO_LINES, PREDICTIONS, INSERTS, INSERT_CHANCE, RITUALS, TEAR, WEIGH, DOORBELL,
  PAPER_NAME, HEADLINES, CLASSIFIEDS, COMIC, HOROSCOPE, LETTERS, PETS, BLOTTER, COUPONS, RECIPES, weatherToday, season,
  notices, upcoming, holidayToday, RADIO, BRAG_LINES, TEXTS, GROUP_CHAT, VOICEMAILS, SPAM, REPLIES, PEARL_LETTERS, PENPAL,
  TOWN_POSTS, TOWN_TRENDS, POLLS, HOT_TAKES, RUMOURS, CHAT_TOWN, CHAT_INSERT, CHAT_RITUAL, COMPARISONS, WILL, AUDIT, MUSEUM_LABEL,
  FURNITURE_20, THEMES_20, PARROT,
} from './r20.js?v=70';

export const TOWN_NAME = 'Ripton';

export function installR20(ctx) {
  const { $, esc, toast } = ctx;
  const C = () => ctx.getCol();
  const T = () => C().t20;
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const bump = (k, n = 1) => { const b = C().bought; b[k] = (b[k] || 0) + n; };
  const priceOf = (c) => (typeof c.p === 'number' ? c.p : 0);
  const today = () => dayIndex();
  const m = (usd) => money(usd, false);
  const thumb = (c) => `<span class="n19-th r-${c.r}"><img src="${esc(imageUrl(c, 'small'))}" alt="${esc(c.n)}" loading="lazy" decoding="async"></span>`;
  const setShort = (id) => (setByCode(ctx.cardSetOf.get(id)) || {}).short || '';

  // ---------- the room shop gets the new furniture and themes ----------
  for (const f of FURNITURE_20) if (!FURNITURE.some((x) => x.id === f.id)) FURNITURE.push(f);
  for (const [k, t] of Object.entries(THEMES_20)) if (!THEMES[k]) THEMES[k] = t;
  // ---------- chat in streamer mode talks about the town ----------
  if (L && L.idle && !L.idle.includes(CHAT_TOWN[0])) { L.idle.push(...CHAT_TOWN, ...CHAT_RITUAL); if (L.good) L.good.push(...CHAT_INSERT); }

  // ---------- the modal ----------
  const box = document.createElement('div');
  box.className = 'n19-modal n20-modal';
  box.hidden = true;
  box.innerHTML = '<div class="n19-panel" role="dialog" aria-modal="true" aria-label="Ripton"></div>';
  document.body.appendChild(box);
  const panel = box.firstElementChild;
  let current = null; // what the modal shows, so it can be drawn again after a change
  function modal(html, cls = '') {
    panel.className = `n19-panel n20-panel${cls ? ` ${cls}` : ''}`;
    panel.innerHTML = `${html}<button type="button" class="n19-x" data-n20="close" aria-label="Close">×</button>`;
    box.hidden = false;
    document.body.classList.add('n19-open');
  }
  function redraw() { if (current && !box.hidden) { const y = panel.scrollTop; current(); panel.scrollTop = y; } }
  function shut() { box.hidden = true; panel.innerHTML = ''; current = null; document.body.classList.remove('n19-open', 'n20-printing'); if (ctx.view() === 'town') renderTown(); }
  box.addEventListener('click', (e) => { if (e.target === box) shut(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !box.hidden) shut(); });
  window.addEventListener('hashchange', () => { if (!box.hidden) shut(); });

  // ---------- money ----------
  function pay(usd, then) {
    if (usd <= 0) return true;
    const t = T();
    if (bankBalance(C()) < usd) { ctx.showMoneyStore(usd, then); return false; }
    spendOther(C(), usd);
    t.spent = Math.round(((t.spent || 0) + usd) * 100) / 100;
    return true;
  }
  const save = () => { ctx.save(); ctx.checkBadges(0, true); };

  // ---------- cards from town ----------
  const POOL_SETS = ['lea', 'leb', '2ed', '3ed', 'arn', 'atq', 'leg'];
  function pool() {
    const out = [];
    for (const s of PACK_SETS) { const cards = ctx.setCache.get(s.code); if (cards) for (const c of cards) out.push([c, s.code]); }
    return out;
  }
  function needSets(then) {
    let waiting = 0;
    for (const code of POOL_SETS) { if (ctx.setCache.has(code)) continue; waiting++; ctx.loadSet(code).then(() => then(), () => {}); }
    return waiting;
  }
  function randomCard(rar, rng = Math.random) {
    const p = pool().filter(([c]) => c.r === rar && !(rar === 'rare' && isBasicLand(c)));
    return p.length ? p[Math.floor(rng() * p.length)] : null;
  }
  function giveCard(c, code, src = 'town') {
    const col = C();
    col.cards[c.id] = (col.cards[c.id] || 0) + 1;
    markFirst(col, [c.id]);
    bump(src); bump(`set${code}`); bump('towncards');
    T().found = (T().found || 0) + 1;
  }
  function giveAcc(kind) {
    const t = T();
    const a = pickAcc(kind, t.own);
    if (t.own.includes(a.id)) return { a, dupe: true };
    t.own.push(a.id);
    bump('acc');
    return { a, dupe: false };
  }
  function givePack() {
    const sets = PACK_SETS.filter((s) => !['ced', 'sum'].includes(s.code));
    const s = pick(sets);
    const v = C().vault.packs;
    v[s.code] = (v[s.code] || 0) + 1;
    bump('townpacks');
    return s;
  }
  // Turns a table's reward into the thing itself and the words that show it.
  function reward(rw, where) {
    const t = T();
    if (!rw) return '';
    if (rw.startsWith('cash:')) { const v = Number(rw.slice(5)); earnOther(C(), v); return `<p class="n20-got">+${m(v)} into the bank.</p>`; }
    if (rw.startsWith('acc:')) { const { a, dupe } = giveAcc(rw.slice(4)); return `<p class="n20-got"><span class="n20-g">${a.g}</span> ${esc(a.n)}${dupe ? ' (you already have one; it goes in the drawer)' : ', added to Odds & ends'}.</p>`; }
    if (rw === 'pack') { const s = givePack(); return `<p class="n20-got">A sealed ${esc(s.short)} pack, into your vault.</p>`; }
    const rar = { c: 'common', u: 'uncommon', r: 'rare' }[rw];
    const got = rar && randomCard(rar);
    if (!got) return '<p class="n20-got">It was a card, but too smudged to make out. Try again once the town has loaded.</p>';
    giveCard(got[0], got[1]);
    t.pins = t.pins || {};
    if (where) t.pins[where] = (t.pins[where] || 0) + 1;
    return `<div class="n20-card">${thumb(got[0])}<p><b>${esc(got[0].n)}</b><small>${esc(setShort(got[0].id) || got[1])} · ${esc(got[0].r)} · ${m(priceOf(got[0]))}</small><span>Added to your binder.</span></p></div>`;
  }
  // ---------- once a day, once a week ----------
  const usedToday = (k) => T().d[k] === today();
  const usedWeek = (k) => T().d[k] === -weekNumber();
  const markDay = (k) => { T().d[k] = today(); visited(k.split(':')[0]); };
  const markWeek = (k) => { T().d[k] = -weekNumber(); visited(k.split(':')[0]); };
  function visited(id) { const t = T(); if (t.d[`v:${id}`] !== today()) { t.d[`v:${id}`] = today(); bump('visits20'); } }
  const visitsToday = () => PLACES.filter((p) => T().d[`v:${p.id}`] === today()).length;

  // =====================================================================================
  // THE TOWN
  // =====================================================================================
  function population() {
    const col = C();
    return Object.values(col.cards).reduce((a, b) => a + b, 0) + col.slabs.length;
  }
  function placeTile(p) {
    const open = isOpen(p) && (p.id !== 'con' || conOn());
    const pins = (T().pins || {})[p.id] || 0;
    const sign = p.id === 'con' && !conOn() ? 'Third week of the month' : open ? 'Open' : 'Closed · opens 6 AM';
    return `<button type="button" class="n20-place${open ? '' : ' shut'}" data-n20="place" data-id="${p.id}" style="--roof:${p.roof}">
      <span class="n20-roof" aria-hidden="true"></span><b>${esc(p.n)}</b><small>${esc(sign)}</small>${pins ? `<span class="n20-pin" title="Cards found here">${pins} found</span>` : ''}${T().d[`v:${p.id}`] === today() ? '<span class="n20-been">Visited today</span>' : ''}</button>`;
  }
  function townHTML() {
    const now = new Date();
    const night = isNight(now);
    const [wx, wxt] = weatherToday(now);
    const hol = holidayToday(now);
    const unread = phoneUnread();
    const snow = season(now) === 'winter' && /Snow|flurries/i.test(wx);
    const streets = STREETS.map((st, i) => ({ st, places: PLACES.filter((p) => p.st === i) })).filter((x) => x.places.length);
    return `<div class="n20-town${night ? ' night' : ''}${snow ? ' snow' : ''}">
      <div class="n20-top">
        <div class="n20-sign"><small>Welcome to</small><b>${TOWN_NAME}</b><span>Population: ${population().toLocaleString('en-US')} cards</span></div>
        <div class="n20-wx"><b>${esc(wx)}</b><span>${esc(wxt)}</span><small>${now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}${night ? ' · most shops are closed for the night' : ''}</small></div>
        <div class="n20-gadgets">
          <button type="button" class="ghost" data-n20="phone">Phone${unread ? ` <span class="n20-unread">${unread}</span>` : ''}</button>
          <button type="button" class="ghost" data-n20="paper">${esc(PAPER_NAME)}</button>
          <button type="button" class="ghost" data-n20="radio">${esc(RADIO.station)}</button>
        </div>
      </div>
      ${hol ? `<p class="n20-hol"><b>${esc(hol.n)}.</b> ${esc(hol.t)}${['newyear', 'clover', 'valentine', 'nye'].includes(hol.id) && !usedToday(`hol:${hol.id}`) ? ' <button type="button" class="ghost" data-n20="holiday">Collect it</button>' : ''}</p>` : ''}
      <div class="n20-cols">
        <div class="n20-map" aria-label="Map of ${TOWN_NAME}">${streets.map(({ st, places }) => `<section class="n20-street"><h3>${esc(st)}</h3><div class="n20-places">${places.map(placeTile).join('')}</div></section>`).join('')}</div>
        <aside class="n20-side">
          <section class="n20-board"><h3>Notice board</h3><ul>${notices().map((n) => `<li>${esc(n)}</li>`).join('')}</ul></section>
          <section><h3>Coming up in town</h3><ul class="n20-cal">${upcoming(now).map((e) => `<li><time>${new Date(e.at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</time><b>${esc(e.n)}</b><span>${esc(e.t)}</span></li>`).join('')}</ul></section>
          <section><h3>Today</h3><p>You have been to ${visitsToday()} of ${PLACES.length} places today. ${T().found ? `You have found ${T().found} ${T().found === 1 ? 'card' : 'cards'} around town so far.` : 'Cards turn up in the strangest places.'}</p>
            <p class="src">Pins on the map show where you have found cards.</p></section>
        </aside>
      </div></div>`;
  }
  function renderTown() {
    const el = $('#town-body');
    if (!el) return;
    if (needSets(() => { if (ctx.view() === 'town') renderTown(); }) && pool().length < 100) { el.innerHTML = `<div class="empty"><svg class="spinner" viewBox="0 0 40 40" aria-hidden="true"><use href="#sigil"/></svg><p>Walking into ${TOWN_NAME}…</p></div>`; return; }
    el.innerHTML = townHTML();
  }

  // ---------- a place ----------
  function placeHead(p) {
    const who = p.who ? PEOPLE[p.who] : null;
    return `<p class="n20-street-k">${esc(STREETS[p.st])}</p><h2 class="n19-h2">${esc(p.n)}</h2>
      <p>${esc(p.blurb)}</p>${who ? `<p class="n20-who"><b style="color:${who.c}">${esc(who.n)}</b> ${esc(who.about)}</p>` : ''}${bankLine()}`;
  }
  const bankLine = () => { const b = bankBalance(C()); return `<p class="n19-bank">Bank <b class="${b < 0 ? 'neg' : 'pos'}">${b < 0 ? '−' : ''}${m(Math.abs(b))}</b> · play money only</p>`; };
  let lastResult = '';
  const btn = (p, a, label, dis = false, extra = '') => `<button type="button" class="${dis ? 'ghost' : 'primary'}" data-n20="act" data-p="${p}" data-a="${a}"${extra}${dis ? ' disabled' : ''}>${esc(label)}</button>`;
  const res = () => (lastResult ? `<div class="n20-res" role="status">${lastResult}</div>` : '');
  function openPlace(id) {
    const p = placeById(id);
    if (!p) return;
    lastResult = '';
    current = () => modal(placeHTML(p), 'wide');
    visited(id);
    ctx.save();
    current();
  }
  function placeHTML(p) {
    const open = isOpen(p) && (p.id !== 'con' || conOn());
    if (!open) {
      const why = p.id === 'con' ? 'Cardboard Con runs in the third week of every month. The hall is empty right now except for one person sweeping up lanyards.' : 'It is closed for the night. The sign on the door says it opens at 6 AM. Ripton keeps late hours, but not that late.';
      return `${placeHead(p)}<p class="n20-closed">${esc(why)}</p>`;
    }
    return `${placeHead(p)}${(BODY[p.id] || (() => ''))(p)}${res()}`;
  }
  const once = (p, a, label, cost, per = 'day') => {
    const k = `${p}:${a}`;
    const done = per === 'week' ? usedWeek(k) : usedToday(k);
    return btn(p, a, done ? `${label} (again ${per === 'week' ? 'next week' : 'tomorrow'})` : `${label}${cost ? ` · ${m(cost)}` : ''}`, done);
  };
  const BODY = {
    laundromat: () => `<p>Dot does laundry here on Tuesdays. The basket of forgotten jeans is by the door.</p>${once('laundromat', 'pockets', 'Check the jeans pockets', 0)}`,
    thrift: () => `<p>The GAMES & STUFF bin is three dollars a dig. You can dig three times a day.</p>${btn('thrift', 'bin', (T().d['thrift:n'] || 0) >= 3 && usedToday('thrift:bin') ? 'Dig again tomorrow' : `Dig in the bin · ${m(3)}`, (T().d['thrift:n'] || 0) >= 3 && usedToday('thrift:bin'))}`,
    pawn: () => `<p class="n20-q">Sal: "${esc(daily('sal', SAL_LINES))}"</p><ul class="n20-shop">${PAWN_CASE().map(({ a, usd }) => `<li><span class="n20-g">${a.g}</span><b>${esc(a.n)}</b><small>${esc(ACC_KINDS[a.kind])}</small>${T().own.includes(a.id) ? '<span class="n19-chip">You have it</span>' : `<button type="button" class="ghost" data-n20="act" data-p="pawn" data-a="buy" data-id="${a.id}" data-usd="${usd}">${m(usd)}</button>`}</li>`).join('')}</ul><p class="src">The case changes every week.</p>`,
    storage: () => {
      const wk = weekNumber();
      return `<p class="n20-q">Fran: "${esc(weekly('fran', FRAN_LINES))}"</p><p>Three units go up this week. You bid blind. Whatever is inside is yours, along with ${'some'} things you did not want.</p>
        <ul class="n20-units">${UNITS.map((u) => { const k = `storage:${u.id}`; const done = usedWeek(k); return `<li><b>${esc(u.n)}</b><small>Unit ${100 + (h(`${wk}${u.id}`) % 400)} · ${done ? 'You won this one' : `Opening bid ${m(u.usd)}`}</small>${done ? '<span class="n19-chip">Sold to you</span>' : `<button type="button" class="ghost" data-n20="act" data-p="storage" data-a="bid" data-id="${u.id}">Bid ${m(u.usd)}</button>`}</li>`; }).join('')}</ul>`;
    },
    post: () => {
      const wk = weekNumber();
      return `<p>P.O. box 1994. Dot waves from behind the counter.</p>
        <div class="n20-acts">${once('post', 'pobox', 'Open the P.O. box', 0, 'week')}${once('post', 'pearl', "Pick up Grandma Pearl's letter", 0, 'week')}${once('post', 'penpal', 'Check for a note from the pen pal', 0, 'week')}</div>
        <p class="src">Grandma's letters and the pen pal's notes are kept in your phone. Week ${wk % 52 + 1} of the year in the post office's book.</p>`;
    },
    diner: () => `<p class="n20-q">Bev: "${esc(daily('bev', BEV_LINES))}"</p><ul class="n20-shop">${MENU.map((x) => `<li><b>${esc(x.n)}</b><button type="button" class="ghost" data-n20="act" data-p="diner" data-a="order" data-id="${x.id}">${couponFor('diner') && x.id === 'coffee' ? 'Free with coupon' : m(x.usd)}</button></li>`).join('')}</ul><p class="src">Order something and you will hear what the next booth is talking about. ${new Date().getMonth() === 11 ? 'Hot chocolate is on the house in December.' : ''}</p>`,
    swap: () => {
      const o = swapOffer();
      if (!o) return `<p class="n20-q">Kid Jesse: "${esc(daily('jesse', JESSE_LINES))}"</p><p>Jesse only trades for doubles. Come back when you have a card you own two of.</p>`;
      if (usedToday('swap:trade')) return `<p class="n20-q">Kid Jesse: "One trade a day. Those are the rules. I wrote the rules."</p>`;
      return `<p class="n20-q">Kid Jesse: "${esc(daily('jesse', JESSE_LINES))}"</p>
        <div class="n20-trade"><div>${thumb(o.give[0])}<small>Your double</small><b>${esc(o.give[0].n)}</b><span>${m(priceOf(o.give[0]))}</span></div><span aria-hidden="true">⇄</span><div>${thumb(o.get[0])}<small>Jesse's card</small><b>${esc(o.get[0].n)}</b><span>${m(priceOf(o.get[0]))}</span></div></div>
        <div class="n20-acts">${btn('swap', 'trade', 'Shake on it')}${btn('swap', 'pass', 'No thanks', true).replace(' disabled', '')}</div>`;
    },
    photo: () => {
      const best = bestOwned();
      return `<p>Hold up your best card. Four poses, one strip.</p>${best ? `<div class="n20-card">${thumb(best)}<p><b>${esc(best.n)}</b><small>Your most valuable card</small></p></div>` : '<p>You will need a card to hold up first.</p>'}
        ${best ? btn('photo', 'snap', couponFor('photo') ? 'Take a strip (coupon: free)' : `Take a strip · ${m(5)}`) : ''}<p class="src">Your strips go in your phone's photos and on the polaroid wall.</p>`;
    },
    frame: () => {
      const c = frameCandidate();
      return `<p>Museum glass, a mat and a frame for one card, ready for the framed card wall in your room. ${m(25)} each.</p>${c ? `<div class="n20-card">${thumb(c)}<p><b>${esc(c.n)}</b><small>Your best card that is not framed yet</small></p></div>${btn('frame', 'frame', `Frame it · ${m(25)}`)}` : '<p>Every card you would frame is already framed, or you have none yet.</p>'}
        ${(T().frames || []).length ? `<p class="src">${T().frames.length} framed so far.</p>` : ''}`;
    },
    print: () => `<p class="n20-q">${esc(daily('gus', PRINT_LINES))}</p><div class="n20-acts">${btn('print', 'id', `Print a collector ID card · ${m(10)}`)}${btn('print', 'biz', `Print business cards · ${m(10)}`)}${btn('print', 'want', `Print a want-list sign · ${m(4)}`)}</div>`,
    barber: () => `<p class="n20-q">Mo: "${esc(daily('mo', MO_GOSSIP))}"</p>${once('barber', 'cut', 'Get a haircut', couponFor('barber') ? 10 : 15)}${T().cut ? `<p class="src">Your current haircut: ${esc(T().cut)}.</p>` : ''}`,
    library: () => `<p>Books are a dollar. Ms. Quire stamps each one. You can buy five a day.</p>${btn('library', 'book', (T().d['library:n'] || 0) >= 5 && usedToday('library:book') ? 'Come back tomorrow' : `Buy a book · ${m(1)}`, (T().d['library:n'] || 0) >= 5 && usedToday('library:book'))}`,
    pizza: () => `<p class="n20-q">${esc(daily('rook', ROOK_LINES))}</p><ul class="n20-shop">${PIZZAS.map((x) => `<li><b>${esc(x.n)}</b><button type="button" class="ghost" data-n20="act" data-p="pizza" data-a="order" data-id="${x.id}">${m(x.usd - (couponFor('pizza') ? 2 : 0))}</button></li>`).join('')}</ul>`,
    lostfound: () => `<p>The clerk rings the bell before you can.</p>${once('lostfound', 'ask', 'Ask if anything turned up', 0)}`,
    recycle: () => `<p>The blue bins are full. Gloves are by the gate.</p>${once('recycle', 'dig', 'Look through the paper bins', 0)}`,
    townhall: () => {
      const col = C();
      const uniq = Object.keys(col.cards).length;
      const month = `${new Date().getFullYear()}-${new Date().getMonth()}`;
      const got = T().cotm === month;
      return `<p class="n20-q">Mayor Huxley: "Every collector in ${TOWN_NAME} is a collector of the month, in their heart. But only one gets the plaque."</p>
        <h3 class="n19-h">Collector of the Month</h3><p>Show the mayor at least 100 different cards and the plaque is yours for this month.</p>
        ${got ? '<span class="n19-chip">You are Collector of the Month</span>' : btn('townhall', 'cotm', uniq >= 100 ? 'Apply' : `Apply (you have ${uniq} of 100 different cards)`, uniq < 100)}
        <h3 class="n19-h">Last council meeting</h3><p>${esc(weekly('council', COUNCIL))}</p>`;
    },
    con: () => {
      const month = `${new Date().getFullYear()}-${new Date().getMonth()}`;
      return `<p>Badges at the door. Someone dressed as a slab waves you in.</p>
        <div class="n20-acts">${btn('con', 'lanyard', T().d.lanyard === month ? 'You have this month\'s lanyard' : 'Pick up a lanyard (free)', T().d.lanyard === month)}${once('con', 'panel', 'Sit in on a panel', 0)}${btn('con', 'pins', `Buy a blind-bag pin · ${m(8)}`)}${once('con', 'cosplay', 'Enter the cosplay contest', 0)}</div>
        <p class="src">Panel today: ${esc(daily('panel', PANELS))}</p>`;
    },
    icecream: () => (season() === 'winter' ? `<p>Parked for winter. The driver leans out with a thermos.</p>${once('icecream', 'cocoa', 'Buy a hot cocoa', 2)}` : `<p>The truck plays its song. Every flavour is named after a colour of mana.</p>${once('icecream', 'cone', 'Buy a cone', 3)}`),
    bakesale: () => `<p class="n20-q">Grandma Pearl: "The cookies are a dollar. The binder is forty. The pie is not for sale, it is for me."</p><div class="n20-acts">${btn('bakesale', 'cookie', `Buy a cookie · ${m(1)}`)}${once('bakesale', 'binder', 'Buy the binder on the table', 40, 'week')}</div>`,
    antique: () => {
      const offers = antiqueOffers();
      return `<p class="n20-q">${esc(weekly('antq', ANTIQUE_LINES))}</p><ul class="n20-shop">${offers.map((o) => `<li><b>Sealed ${esc(o.s.short)} pack</b><small>Antique-mall price, about a third over market</small>${usedWeek(`antique:${o.s.code}`) ? '<span class="n19-chip">Bought</span>' : `<button type="button" class="ghost" data-n20="act" data-p="antique" data-a="buy" data-id="${o.s.code}">${m(o.usd)}</button>`}</li>`).join('')}</ul><p class="src">Packs bought here go into your vault, sealed.</p>`;
    },
    fortune: () => {
      const f = T().fort;
      return `<p>A beaded curtain. Mystic Verso shuffles a stack of commons and does not look up.</p>${f ? `<p class="n20-q">Mystic Verso: "${esc(fill(pick(VERSO_LINES), { pred: `your next pack holds ${f.t}` }))}"</p><p class="src">Open a pack and you will find out if Verso was right.</p>` : once('fortune', 'read', 'Have your next pack read', 10)}
        <p class="src">Verso's record so far: ${T().fr || 0} right, ${T().fw || 0} wrong.</p>`;
    },
    toys: () => `<p>The clearance aisle. Everything has three stickers on it.</p>${btn('toys', 'clear', `Grab something from clearance · ${m(6)}`)}`,
    dentist: () => `<p>Nobody is here to see the dentist. Everyone is here for the magazines.</p>${once('dentist', 'wait', 'Flip through a magazine', 0)}`,
    lemonade: () => {
      const o = lemonCard();
      return `<p class="n20-q">${esc(daily('lemon', LEMON_LINES))}</p><div class="n20-acts">${btn('lemonade', 'drink', `Lemonade · ${m(0.5)}`)}</div>
        ${o ? `<div class="n20-card">${thumb(o[0])}<p><b>${esc(o[0].n)}</b><small>Today's card · market ${m(priceOf(o[0]))}</small></p></div>${once('lemonade', 'card', "Buy today's card", 2)}` : ''}`;
    },
    curb: () => `<p class="n20-q">Pat leans on a rake: "They're moving to the city. Said take whatever's in the free box."</p>${once('curb', 'box', 'Look in the free box', 0, 'week')}`,
    flood: () => {
      const list = floodCards();
      return `<p class="n20-q">${esc(daily('flood', FLOOD_LINES))}</p><ul class="n20-shop">${list.map(([c], i) => `<li>${thumb(c)}<b>${esc(c.n)}</b><small>Damp, wavy, ${m(priceOf(c))} dry</small>${usedToday(`flood:${i}`) ? '<span class="n19-chip">Yours</span>' : `<button type="button" class="ghost" data-n20="act" data-p="flood" data-a="buy" data-id="${i}">${m(Math.max(0.25, Math.round(priceOf(c) * 30) / 100))}</button>`}</li>`).join('')}</ul>`;
    },
  };
  const h = (s) => { let x = 2166136261; for (let i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 16777619); } return x >>> 0; };
  const couponFor = (place) => (T().cpn || []).includes(COUPONS.find((c) => c.place === place)?.id);
  const useCoupon = (place) => { const id = (COUPONS.find((c) => c.place === place) || {}).id; T().cpn = (T().cpn || []).filter((x) => x !== id); };
  function bestOwned() {
    let best = null;
    for (const id of Object.keys(C().cards)) { const c = ctx.cardIndex.get(id); if (c && (!best || priceOf(c) > priceOf(best))) best = c; }
    return best;
  }
  function frameCandidate() {
    const framed = new Set((T().frames || []).map((f) => f.c));
    const list = Object.keys(C().cards).map((id) => ctx.cardIndex.get(id)).filter((c) => c && !framed.has(c.id) && !isBasicLand(c)).sort((a, b) => priceOf(b) - priceOf(a));
    return list[0] || null;
  }
  function swapOffer() {
    const col = C();
    const dupes = Object.entries(col.cards).filter(([, n]) => n >= 2).map(([id]) => ctx.cardIndex.get(id)).filter((c) => c && priceOf(c) > 0.1);
    if (!dupes.length) return null;
    const r = seeded(`swap${today()}`);
    const give = dupes[Math.floor(r() * dupes.length)];
    const p = pool().filter(([c]) => !col.cards[c.id] && priceOf(c) > 0 && Math.abs(priceOf(c) - priceOf(give)) <= Math.max(0.5, priceOf(give) * 0.15));
    if (!p.length) return null;
    const get = p[Math.floor(r() * p.length)];
    return { give: [give, ctx.cardSetOf.get(give.id)], get };
  }
  function antiqueOffers() {
    const r = seeded(`antq${weekNumber()}`);
    const sets = PACK_SETS.filter((s) => s.sealed && s.sealed.usd && !['ced'].includes(s.code));
    const out = [];
    while (out.length < Math.min(2, sets.length)) { const s = sets[Math.floor(r() * sets.length)]; if (!out.some((o) => o.s.code === s.code)) out.push({ s, usd: Math.round(s.sealed.usd * 1.33 * 100) / 100 }); }
    return out;
  }
  function lemonCard() {
    const r = seeded(`lemon${today()}`);
    const p = pool().filter(([c]) => c.r !== 'rare' || r() < 0.2).filter(([c]) => priceOf(c) > 0);
    return p.length ? p[Math.floor(r() * p.length)] : null;
  }
  function floodCards() {
    const r = seeded(`flood${today()}`);
    const p = pool().filter(([c]) => priceOf(c) >= 1 && !isBasicLand(c));
    const out = [];
    for (let i = 0; i < 40 && out.length < 5 && p.length; i++) { const x = p[Math.floor(r() * p.length)]; if (!out.includes(x)) out.push(x); }
    return out;
  }

  // ---------- doing things in a place ----------
  function act(p, a, el) {
    if (p === 'radio') { radioAct(a); return; }
    const t = T();
    const go = () => act(p, a, el);
    const tbl = (name, key, cost = 0, per = 'day') => {
      if (key && (per === 'week' ? usedWeek(key) : usedToday(key))) return;
      if (!pay(cost, go)) return;
      const out = rollTable(name);
      if (key) (per === 'week' ? markWeek : markDay)(key);
      lastResult = `<p>${esc(out.line)}</p>${reward(out.reward, p)}`;
    };
    switch (`${p}:${a}`) {
      case 'laundromat:pockets': tbl('pockets', 'laundromat:pockets'); break;
      case 'thrift:bin': {
        if (t.d['thrift:bin'] !== today()) t.d['thrift:n'] = 0;
        if ((t.d['thrift:n'] || 0) >= 3) return;
        if (!pay(3, go)) return;
        t.d['thrift:n'] = (t.d['thrift:n'] || 0) + 1; markDay('thrift:bin');
        const out = rollTable('thrift'); lastResult = `<p>${esc(out.line)}</p>${reward(out.reward, p)}`; break;
      }
      case 'pawn:buy': {
        const id = el.dataset.id; const usd = Number(el.dataset.usd); const acc = accById(id);
        if (!acc || t.own.includes(id)) return;
        if (!pay(usd, go)) return;
        t.own.push(id); bump('acc'); visited('pawn');
        lastResult = `<p class="n20-q">Sal: "Good eye. No returns."</p><p class="n20-got"><span class="n20-g">${acc.g}</span> ${esc(acc.n)}, added to Odds & ends.</p>`; break;
      }
      case 'storage:bid': {
        const u = UNITS.find((x) => x.id === el.dataset.id); const k = `storage:${u.id}`;
        if (!u || usedWeek(k)) return;
        if (!pay(u.usd, go)) return;
        markWeek(k); bump('units');
        const got = unitContents(u);
        const cards = [];
        for (let i = 0; i < got.cards; i++) { const c = randomCard(Math.random() < 0.8 ? 'common' : 'uncommon'); if (c) { giveCard(c[0], c[1], 'unit'); cards.push(c[0]); } }
        if (got.rare) { const c = randomCard('rare'); if (c) { giveCard(c[0], c[1], 'unit'); cards.push(c[0]); } }
        const packs = []; for (let i = 0; i < got.packs; i++) packs.push(givePack().short);
        const accs = []; for (let i = 0; i < got.acc; i++) { const x = giveAcc('any'); if (!x.dupe) accs.push(x.a); }
        const top = cards.slice().sort((x, y) => priceOf(y) - priceOf(x)).slice(0, 4);
        const worth = cards.reduce((s, c) => s + priceOf(c), 0);
        lastResult = `<p class="n20-q">Fran: "SOLD! The door's yours, good luck, goodbye!"</p><p>You roll up the door. Inside: ${esc(got.junk.join(' and '))}. And behind those…</p>
          <p class="n20-got">${cards.length} cards worth about ${m(worth)}${packs.length ? `, ${packs.length} sealed ${packs.length === 1 ? 'pack' : 'packs'} (${esc(packs.join(', '))}) for the vault` : ''}${accs.length ? `, and ${accs.map((x) => `${x.g} ${esc(x.n)}`).join(', ')}` : ''}.</p>
          <div class="n20-row">${top.map((c) => thumb(c)).join('')}</div>`;
        break;
      }
      case 'post:pobox': tbl('pobox', 'post:pobox', 0, 'week'); bump('pobox'); break;
      case 'post:pearl': {
        if (usedWeek('post:pearl')) return;
        markWeek('post:pearl'); bump('pearl');
        const letter = PEARL_LETTERS[weekNumber() % PEARL_LETTERS.length];
        t.letters = [{ w: weekNumber(), k: 'pearl', at: Date.now() }, ...(t.letters || [])].slice(0, 52);
        earnOther(C(), 5);
        lastResult = `<blockquote class="n20-letter">${esc(letter)}</blockquote><p class="n20-got">+${m(5)} from Grandma, into the bank.</p>${reward(Math.random() < 0.3 ? 'r' : 'u', 'post')}`;
        break;
      }
      case 'post:penpal': {
        if (usedWeek('post:penpal')) return;
        markWeek('post:penpal'); bump('penpal');
        t.letters = [{ w: weekNumber(), k: 'penpal', at: Date.now() }, ...(t.letters || [])].slice(0, 52);
        lastResult = `<blockquote class="n20-letter penpal">${esc(PENPAL[weekNumber() % PENPAL.length])}</blockquote><p class="src">No return address. The stamp has a cat on it.</p>`;
        break;
      }
      case 'diner:order': {
        const item = MENU.find((x) => x.id === el.dataset.id);
        const free = item.id === 'coffee' && couponFor('diner');
        if (!free && !pay(item.usd, go)) return;
        if (free) useCoupon('diner');
        visited('diner'); bump('diner');
        lastResult = `<p>Bev brings the ${esc(item.n.toLowerCase())}.${free ? ' The coupon covers it.' : ''}</p><p class="n20-q">${esc(pick(OVERHEARD))}</p>${Math.random() < 0.12 ? `<p>Somebody left a card on the next table.</p>${reward('c', 'diner')}` : ''}`;
        break;
      }
      case 'swap:trade': {
        const o = swapOffer();
        if (!o || usedToday('swap:trade')) return;
        const col = C();
        col.cards[o.give[0].id] -= 1;
        giveCard(o.get[0], o.get[1], 'swap');
        markDay('swap:trade'); bump('jesse');
        lastResult = `<p class="n20-q">Kid Jesse: "Pleasure doing business. Firm handshake. Good."</p><p class="n20-got">You traded one ${esc(o.give[0].n)} for ${esc(o.get[0].n)}.</p>`;
        break;
      }
      case 'swap:pass': lastResult = '<p class="n20-q">Kid Jesse: "No problem. A no is a fair answer too."</p>'; markDay('swap:trade'); break;
      case 'photo:snap': {
        const best = bestOwned(); if (!best) return;
        const free = couponFor('photo');
        if (!free && !pay(5, go)) return;
        if (free) useCoupon('photo');
        const ph = { c: best.id, pose: pick(POSES), bg: pick(BACKDROPS), at: Date.now() };
        t.photos = [ph, ...(t.photos || [])].slice(0, 40); bump('photos'); visited('photo');
        lastResult = `<p>Flash, flash, flash, flash. The strip slides out still warm.</p>${polaroid(ph)}`;
        break;
      }
      case 'frame:frame': {
        const c = frameCandidate(); if (!c) return;
        if (!pay(25, go)) return;
        t.frames = [...(t.frames || []), { c: c.id, mat: pick(MATS), at: Date.now() }].slice(-30); bump('frames'); visited('frame');
        lastResult = `<p>The framer turns it to the light: "Lovely." ${esc(c.n)} is framed, ${esc(t.frames[t.frames.length - 1].mat)}, and on its way to your room.</p>`;
        break;
      }
      case 'print:id': if (!pay(10, go)) return; bump('prints'); visited('print'); printable(idCardHTML()); return;
      case 'print:biz': if (!pay(10, go)) return; bump('prints'); visited('print'); printable(bizHTML()); return;
      case 'print:want': if (!pay(4, go)) return; bump('prints'); visited('print'); printable(wantHTML()); return;
      case 'barber:cut': {
        if (usedToday('barber:cut')) return;
        const cost = couponFor('barber') ? 10 : 15;
        if (!pay(cost, go)) return;
        if (cost === 10) useCoupon('barber');
        markDay('barber:cut'); bump('cuts');
        t.cut = pick(CUTS);
        lastResult = `<p>Snip, snip. Mo spins the chair around. You have ${esc(t.cut)}.</p><p class="n20-q">Mo: "${esc(pick(MO_GOSSIP))}"</p>`;
        break;
      }
      case 'library:book': {
        if (t.d['library:book'] !== today()) t.d['library:n'] = 0;
        if ((t.d['library:n'] || 0) >= 5) return;
        if (!pay(1, go)) return;
        t.d['library:n'] = (t.d['library:n'] || 0) + 1; markDay('library:book'); bump('books');
        const out = rollTable('library'); lastResult = `<p>${esc(out.line)}</p>${reward(out.reward, p)}<p class="src">Ms. Quire: "Shh."</p>`; break;
      }
      case 'pizza:order': {
        const z = PIZZAS.find((x) => x.id === el.dataset.id);
        const cost = z.usd - (couponFor('pizza') ? 2 : 0);
        if (!pay(cost, go)) return;
        if (couponFor('pizza')) useCoupon('pizza');
        bump('pizza'); visited('pizza');
        lastResult = `<p>One ${esc(z.n)}, on its way.</p><p class="n20-q">${esc(pick(ROOK_LINES))}</p>`;
        break;
      }
      case 'lostfound:ask': tbl('lostfound', 'lostfound:ask'); break;
      case 'recycle:dig': tbl('recycle', 'recycle:dig'); break;
      case 'dentist:wait': tbl('dentist', 'dentist:wait'); break;
      case 'curb:box': tbl('curb', 'curb:box', 0, 'week'); break;
      case 'icecream:cone': tbl('icecream', 'icecream:cone', 3); break;
      case 'icecream:cocoa': tbl('cocoa', 'icecream:cocoa', 2); break;
      case 'toys:clear': tbl('toys', null, 6); visited('toys'); break;
      case 'con:pins': tbl('pinpack', null, 8); visited('con'); bump('pinbags'); break;
      case 'con:lanyard': {
        const month = `${new Date().getFullYear()}-${new Date().getMonth()}`;
        if (t.d.lanyard === month) return;
        t.d.lanyard = month; visited('con');
        lastResult = `<p>The volunteer hands you a lanyard without looking up.</p>${reward('acc:lanyards', p)}`; break;
      }
      case 'con:panel': {
        if (usedToday('con:panel')) return;
        markDay('con:panel'); bump('panels');
        lastResult = `<p>You sit in the back row of "${esc(daily('panel', PANELS))}". Someone asks a question that is really a story. It goes on for a while.</p>`; break;
      }
      case 'con:cosplay': {
        if (usedToday('con:cosplay')) return;
        markDay('con:cosplay'); bump('cosplay');
        const costume = pick(COSTUMES); const place = 1 + Math.floor(Math.random() * 5);
        let trophy = '';
        if (place <= 3) { const id = `tro-cos${place}`; if (!t.own.includes(id)) { t.own.push(id); bump('acc'); } trophy = `<p class="n20-got">${accById(id).g} ${esc(accById(id).n)}, added to Odds & ends.</p>`; }
        lastResult = `<p>You go as ${esc(costume)}. The judges confer. You come ${['first', 'second', 'third', 'fourth', 'fifth'][place - 1]}.</p>${trophy}`; break;
      }
      case 'bakesale:cookie': if (!pay(1, go)) return; visited('bakesale'); lastResult = `<p>${esc(pick(['Oatmeal raisin. Grandma Pearl winks.', 'Chocolate chip, still warm.', 'A cookie shaped like a booster pack. It even has a crimp.', 'Sugar cookie with five colours of sprinkles.']))}</p>`; break;
      case 'bakesale:binder': {
        if (usedWeek('bakesale:binder')) return;
        if (!pay(40, go)) return;
        markWeek('bakesale:binder'); bump('bakebinder');
        let out = '';
        for (let i = 0; i < 9; i++) { const c = randomCard(i === 0 && Math.random() < 0.35 ? 'rare' : i < 3 ? 'uncommon' : 'common'); if (c) { giveCard(c[0], c[1], 'bake'); out += thumb(c[0]); } }
        lastResult = `<p class="n20-q">Grandma Pearl: "It was in the church basement. Nobody claimed it."</p><p>One page, nine pockets:</p><div class="n20-row">${out}</div>`; break;
      }
      case 'antique:buy': {
        const o = antiqueOffers().find((x) => x.s.code === el.dataset.id);
        if (!o || usedWeek(`antique:${o.s.code}`)) return;
        if (!pay(o.usd, go)) return;
        markWeek(`antique:${o.s.code}`); bump('antique');
        C().vault.packs[o.s.code] = (C().vault.packs[o.s.code] || 0) + 1;
        lastResult = `<p>You leave the money in the tin. The owner snores approvingly. A sealed ${esc(o.s.short)} pack is in your vault.</p>`; break;
      }
      case 'fortune:read': {
        if (t.fort || usedToday('fortune:read')) return;
        if (!pay(10, go)) return;
        markDay('fortune:read'); bump('fortune');
        const pr = pick(PREDICTIONS);
        t.fort = { k: pr.k, v: pr.v || '', t: pr.t };
        lastResult = `<p class="n20-q">Mystic Verso: "${esc(fill(pick(VERSO_LINES), { pred: `your next pack holds ${pr.t}` }))}"</p>`; break;
      }
      case 'dentist:none': break;
      case 'lemonade:drink': if (!pay(0.5, go)) return; visited('lemonade'); bump('lemonade'); lastResult = '<p>Very sour. Very good. Kid Jesse gives you a thumbs-up.</p>'; break;
      case 'lemonade:card': {
        if (usedToday('lemonade:card')) return;
        const o = lemonCard(); if (!o) return;
        if (!pay(2, go)) return;
        markDay('lemonade:card'); giveCard(o[0], o[1], 'lemon');
        lastResult = `<p>Kid Jesse slides it across in a penny sleeve.</p><p class="n20-got">${esc(o[0].n)} is in your binder. Market price ${m(priceOf(o[0]))}.</p>`; break;
      }
      case 'flood:buy': {
        const i = Number(el.dataset.id); const o = floodCards()[i]; const k = `flood:${i}`;
        if (!o || usedToday(k)) return;
        if (!pay(Math.max(0.25, Math.round(priceOf(o[0]) * 30) / 100), go)) return;
        markDay(k); giveCard(o[0], o[1], 'flood');
        lastResult = `<p>It is a little wavy, but it is yours. ${esc(o[0].n)} is in your binder.</p>`; break;
      }
      case 'townhall:cotm': {
        const month = `${new Date().getFullYear()}-${new Date().getMonth()}`;
        if (t.cotm === month || Object.keys(C().cards).length < 100) return;
        t.cotm = month; bump('cotm'); visited('townhall');
        if (!t.own.includes('tro-month')) t.own.push('tro-month');
        lastResult = `<p class="n20-q">Mayor Huxley: "Congratulations! Your name goes on the board. In chalk. We will update it next month."</p><p class="n20-got">🏆 Collector of the Month, added to Odds & ends.</p>`; break;
      }
      default: return;
    }
    save();
    redraw();
  }

  // ---------- printables ----------
  function printable(html) {
    current = () => modal(`<div class="n20-printable">${html}</div><div class="n20-acts n20-noprint"><button type="button" class="primary" data-n20="print">Print it</button><button type="button" class="ghost" data-n20="close">Done</button></div>`, 'cert');
    current();
    save();
  }
  function idCardHTML() {
    const col = C();
    const best = bestOwned();
    const since = (col.history || []).reduce((a, x) => Math.min(a, x.at || Infinity), Infinity);
    return `<div class="n20-idcard"><p class="n20-id-k">${TOWN_NAME} Collectors' Registry</p><h2>${esc(col.title || 'A Collector')}</h2>
      <dl><dt>Cards</dt><dd>${population().toLocaleString('en-US')}</dd><dt>Different cards</dt><dd>${Object.keys(col.cards).length.toLocaleString('en-US')}</dd><dt>Slabs</dt><dd>${col.slabs.length}</dd>
      <dt>Collecting since</dt><dd>${Number.isFinite(since) ? new Date(since).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : 'Today'}</dd><dt>Best card</dt><dd>${best ? esc(best.n) : 'Not yet'}</dd><dt>Haircut</dt><dd>${esc(T().cut || 'Unknown')}</dd></dl>
      <p class="n20-id-foot">No. ${String(h(col.title || 'x') % 100000).padStart(5, '0')} · Valid wherever cards are loved. Not valid as ID.</p></div>`;
  }
  function bizHTML() {
    const col = C();
    const name = esc(col.title || 'A Collector');
    const one = `<div class="n20-biz"><b>${name}</b><span>Collector of old cardboard</span><small>Buying · Not selling · Just looking</small><small>Find me at the Mana Diner, Lyle's booth</small></div>`;
    return `<div class="n20-bizsheet">${one.repeat(8)}</div>`;
  }
  function wantHTML() {
    const col = C();
    const wants = (col.wish || []).map((id) => ctx.cardIndex.get(id)).filter(Boolean).slice(0, 12);
    return `<div class="n20-want"><h2>WANTED</h2><p>${esc(col.title || 'A local collector')} is looking for:</p><ul>${wants.length ? wants.map((c) => `<li>${esc(c.n)}</li>`).join('') : '<li>Anything old, anything weird</li><li>A Black Lotus (a person can dream)</li><li>Doubles to trade with Kid Jesse</li>'}</ul><p>Ask at the Mana Diner. Ask Bev. Bev will know.</p></div>`;
  }
  function polaroid(ph) {
    const c = ctx.cardIndex.get(ph.c);
    if (!c) return '';
    return `<figure class="n20-polaroid bg-${BACKDROPS.indexOf(ph.bg)}"><div class="n20-pol-img">${thumb(c)}</div><figcaption>${esc(ph.pose)}<small>${esc(c.n)} · ${new Date(ph.at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</small></figcaption></figure>`;
  }

  // =====================================================================================
  // THE PHONE
  // =====================================================================================
  // Each day a few people text. The thread for each person is built from the last week.
  function textsFor(day) {
    const out = [];
    for (const who of Object.keys(TEXTS)) {
      const always = who === 'lyle';
      if (!always && h(`${who}:${day}`) % 4 !== 0) continue;
      out.push({ who, t: TEXTS[who][h(`${who}t${day}`) % TEXTS[who].length], day });
    }
    if (h(`spam${day}`) % 3 === 0) out.push({ who: 'spam', t: SPAM[h(`sp${day}`) % SPAM.length], day });
    return out;
  }
  function phoneUnread() {
    const t = T();
    if (t.dnd) return 0;
    return t.seen === today() ? 0 : textsFor(today()).length;
  }
  let phoneTab = 'texts';
  let thread = null;
  function openPhone() {
    T().seen = today();
    ctx.save();
    current = () => modal(phoneHTML(), 'n20-phone-p');
    current();
  }
  const personName = (who) => (who === 'lyle' ? 'Lyle' : who === 'spam' ? 'Unknown number' : (PEOPLE[who] || {}).n || who);
  function phoneHTML() {
    const t = T();
    const tabs = [['texts', 'Messages'], ['group', GROUP_CHAT.name], ['voice', 'Voicemail'], ['photos', 'Photos'], ['letters', 'Letters']];
    const head = `<div class="n20-phone-top"><b>${new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}</b><label class="switch"><input type="checkbox" data-n20="dnd"${t.dnd ? ' checked' : ''}><span class="knob" aria-hidden="true"></span>Do not disturb</label></div>
      <div class="seg n19-tabs" role="tablist" aria-label="Phone">${tabs.map(([k, l]) => `<button type="button" role="tab" data-n20="ptab" data-k="${k}" aria-selected="${k === phoneTab}">${esc(l)}</button>`).join('')}</div>`;
    let body = '';
    if (phoneTab === 'texts') {
      const days = Array.from({ length: 7 }, (_, i) => today() - i);
      const all = days.flatMap((d) => textsFor(d));
      if (thread) {
        const mine = (t.rep || {})[thread] || [];
        const msgs = all.filter((x) => x.who === thread).reverse();
        body = `<button type="button" class="ghost" data-n20="thread" data-k="">‹ All messages</button><h3 class="n19-h">${esc(personName(thread))}</h3>
          <ol class="n20-bubbles">${msgs.map((x) => `<li class="them">${esc(x.t)}<small>${x.day === today() ? 'Today' : `${today() - x.day}d ago`}</small></li>`).join('')}${mine.map((x) => `<li class="me">${esc(x)}</li>`).join('')}</ol>
          ${thread !== 'spam' ? `<div class="n20-replies">${REPLIES.map((r, i) => `<button type="button" class="ghost" data-n20="reply" data-i="${i}">${esc(r)}</button>`).join('')}</div>` : '<p class="src">This is a made-up spam text. There is nothing to reply to.</p>'}`;
      } else {
        const latest = new Map();
        for (const x of all) if (!latest.has(x.who)) latest.set(x.who, x);
        body = `<ul class="n20-threads">${[...latest.values()].map((x) => `<li><button type="button" data-n20="thread" data-k="${x.who}"><b>${esc(personName(x.who))}</b><span>${esc(x.t)}</span><small>${x.day === today() ? 'Today' : `${today() - x.day}d ago`}</small></button></li>`).join('')}</ul>`;
      }
    } else if (phoneTab === 'group') {
      const n = 6 + (today() % (GROUP_CHAT.lines.length - 5));
      body = `<ol class="n20-bubbles group">${GROUP_CHAT.lines.slice(0, n).map(([who, line]) => `<li class="them"><b>${esc(personName(who))}</b>${esc(line)}</li>`).join('')}</ol><p class="src">More of the chat shows up every day.</p>`;
    } else if (phoneTab === 'voice') {
      body = `<ul class="n20-vm">${VOICEMAILS.map(([who, line], i) => `<li><b>${esc(personName(who))}</b><span>${(t.vm || []).includes(i) ? esc(line) : '<i>Not played yet</i>'}</span>${(t.vm || []).includes(i) ? '' : `<button type="button" class="ghost" data-n20="vm" data-i="${i}">Play</button>`}</li>`).join('')}</ul>`;
    } else if (phoneTab === 'photos') {
      body = (t.photos || []).length ? `<div class="n20-pols">${t.photos.map(polaroid).join('')}</div>` : '<p>No photos yet. The photo booth is on Penny Sleeve Way... no, Mint Condition Road.</p>';
    } else {
      const list = t.letters || [];
      body = list.length ? `<ul class="n20-letters">${list.map((x) => `<li><b>${x.k === 'pearl' ? 'Grandma Pearl' : 'The pen pal'}</b><blockquote>${esc(x.k === 'pearl' ? PEARL_LETTERS[x.w % PEARL_LETTERS.length] : PENPAL[x.w % PENPAL.length])}</blockquote><small>${new Date(x.at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</small></li>`).join('')}</ul>` : '<p>No letters yet. They come to your P.O. box at the post office, once a week.</p>';
    }
    return `<div class="n20-phone">${head}<div class="n20-phone-body">${body}</div></div>`;
  }

  // =====================================================================================
  // THE PAPER
  // =====================================================================================
  function mySign() {
    const n = { W: 0, U: 0, B: 0, R: 0, G: 0, A: 0 };
    for (const [id, k] of Object.entries(C().cards)) { const c = ctx.cardIndex.get(id); if (!c) continue; if (!c.c) n.A += k; else for (const x of c.c) n[x] = (n[x] || 0) + k; }
    const top = Object.entries(n).sort((a, b) => b[1] - a[1])[0];
    return { W: 4, U: 0, B: 3, R: 1, G: 2, A: 5 }[top && top[1] ? top[0] : 'U'];
  }
  function openPaper() {
    bump('papers20');
    ctx.save();
    current = () => modal(paperHTML(), 'wide n20-paper-p');
    current();
  }
  function paperHTML() {
    const d = today();
    const r = seeded(`paper${d}`);
    const take = (arr, n) => arr.slice().sort(() => r() - 0.5).slice(0, n);
    const head = HEADLINES[d % HEADLINES.length];
    const best = (C().press || []).slice(-1)[0];
    const comic = COMIC[d % COMIC.length];
    const [wx, wxt] = weatherToday();
    const sign = mySign();
    const [rn, rt] = RECIPES[weekNumber() % RECIPES.length];
    const clipped = T().cpn || [];
    return `<div class="n20-paper"><p class="n20-mast">${esc(PAPER_NAME)}<small>${new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })} · ${TOWN_NAME}'s only paper · 25¢</small></p>
      <h2 class="n20-head">${esc(head)}</h2>${best ? `<p class="src">Also: your own front page, "${esc(best.h)}", is still pinned up at the diner.</p>` : ''}
      <div class="n20-paper-cols">
        <section><h3>Weather</h3><p><b>${esc(wx)}.</b> ${esc(wxt)}</p>
          <h3>Comics: Sleeve &amp; Toploader</h3><ol class="n20-comic">${comic.map((x) => `<li>${esc(x)}</li>`).join('')}</ol>
          <h3>Horoscopes</h3><ul class="n20-horo">${HOROSCOPE.map(([s, tx], i) => `<li${i === sign ? ' class="mine"' : ''}><b>${esc(s)}${i === sign ? ' (yours, going by your binder)' : ''}</b> ${esc(tx)}</li>`).join('')}</ul></section>
        <section><h3>Classifieds</h3><ul class="n20-small">${take(CLASSIFIEDS, 4).map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
          <h3>Letters to the editor</h3><ul class="n20-small">${take(LETTERS, 2).map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
          <h3>Lost and found pets</h3><ul class="n20-small">${take(PETS, 2).map((x) => `<li>${esc(x)}</li>`).join('')}</ul></section>
        <section><h3>Police blotter</h3><ul class="n20-small">${take(BLOTTER, 3).map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
          <h3>Coupons</h3><ul class="n20-coupons">${COUPONS.map((c) => `<li class="${clipped.includes(c.id) ? 'clipped' : ''}"><span>${esc(c.t)}</span>${clipped.includes(c.id) ? '<small>Clipped</small>' : `<button type="button" class="ghost" data-n20="clip" data-id="${c.id}">Clip it</button>`}</li>`).join('')}</ul>
          <h3>Recipe of the week: ${esc(rn)}</h3><p class="n20-small">${esc(rt)}</p></section>
      </div></div>`;
  }

  // =====================================================================================
  // THE RADIO
  // =====================================================================================
  function openRadio() {
    current = () => modal(radioHTML(), 'n20-radio-p');
    current();
  }
  let radioLog = [];
  function radioHTML() {
    const night = isNight();
    const d = today();
    const hour = new Date().getHours();
    const lines = night
      ? [RADIO.latenight[(d + hour) % RADIO.latenight.length], RADIO.latenight[(d + hour + 1) % RADIO.latenight.length]]
      : [RADIO.callers[(d + hour) % RADIO.callers.length], RADIO.ads[(d + hour) % RADIO.ads.length], RADIO.traffic[(d + hour) % RADIO.traffic.length], RADIO.dedications[(d + hour) % RADIO.dedications.length]];
    return `<div class="n20-radio"><p class="n20-dial"><b>${esc(RADIO.station)}</b><span>${esc(night ? RADIO.late : RADIO.show)}</span><small>with Robin</small></p>
      <ul class="n20-onair">${lines.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
      ${radioLog.length ? `<ul class="n20-onair mine">${radioLog.map((x) => `<li>${x}</li>`).join('')}</ul>` : ''}
      <div class="n20-acts">${once('radio', 'brag', 'Call in and brag about your best card', 0)}${once('radio', 'contest', 'Call for the tenth-caller contest', 0)}</div>
      <p class="src">Text only. No sound, as promised.</p></div>`;
  }
  function radioAct(a) {
    const t = T();
    if (a === 'brag') {
      if (usedToday('radio:brag')) return;
      const best = bestOwned();
      markDay('radio:brag'); bump('brags');
      radioLog.push(best ? esc(fill(pick(BRAG_LINES), { card: best.n })) : 'Robin: "You... have no cards? Brave of you to call. Thank you, caller."');
      if (best) ctx.feedPush({ who: { n: 'KRDB 94.3', h: 'cardboard_hour', c: PEOPLE.robin.c }, html: esc(`On air just now: a caller from ${TOWN_NAME} with a ${best.n}. Robin was speechless for a full second.`), t: Date.now() });
    } else if (a === 'contest') {
      if (usedToday('radio:contest')) return;
      markDay('radio:contest');
      const n = 1 + Math.floor(Math.random() * 12);
      if (n === 10) { const s = givePack(); bump('radiowin'); radioLog.push(`Robin: "WE HAVE OUR TENTH CALLER!" You win a sealed ${esc(s.short)} pack. It is in your vault.`); }
      else radioLog.push(`Robin: "You are caller number ${n}. So close. ${n < 10 ? 'Too early' : 'Too late'}! Try again tomorrow."`);
    }
    void t;
    save();
    redraw();
  }

  // =====================================================================================
  // ROOM TABS: Odds & ends, Journal, Tools
  // =====================================================================================
  const ROOM_TABS = [['odds', 'Odds & ends'], ['journal', 'Journal'], ['tools', 'Collector tools']];
  function roomHTML(tab) {
    if (tab === 'journal') return journalHTML();
    if (tab === 'tools') return toolsHTML();
    return oddsHTML();
  }
  function oddsHTML() {
    const t = T();
    const kinds = Object.keys(ACC_KINDS);
    const full = kinds.filter((k) => ACCESSORIES.filter((a) => a.kind === k).every((a) => t.own.includes(a.id)));
    const ins = t.ins || {};
    const insGot = INSERTS.filter((x) => ins[x.id]).length;
    return `<p class="src">Things you have picked up around ${TOWN_NAME}, and the extra bits found in packs. ${t.own.length} of ${ACCESSORIES.length} accessories so far${full.length ? `, with ${full.length} complete ${full.length === 1 ? 'set' : 'sets'}` : ''}.</p>
      <div class="n20-kinds">${kinds.map((k) => { const list = ACCESSORIES.filter((a) => a.kind === k); const got = list.filter((a) => t.own.includes(a.id)).length;
        return `<section class="n20-kind${got === list.length ? ' full' : ''}"><h3>${esc(ACC_KINDS[k])}<small>${got} of ${list.length}${got === list.length ? ' · complete' : ''}</small></h3><ul>${list.map((a) => `<li class="${t.own.includes(a.id) ? 'got' : ''}" title="${esc(t.own.includes(a.id) ? a.n : 'Not found yet')}"><span>${t.own.includes(a.id) ? a.g : '?'}</span><small>${t.own.includes(a.id) ? esc(a.n) : 'Not found yet'}</small></li>`).join('')}</ul></section>`; }).join('')}</div>
      <h3 class="n19-h">Insert cards <small>${insGot} of ${INSERTS.length}</small></h3><p class="src">About one pack in six has an odd extra bit of paper in it. Made up for fun.</p>
      <ul class="n20-inserts">${INSERTS.map((x) => `<li class="${ins[x.id] ? 'got' : ''}"><b>${ins[x.id] ? esc(x.n) : '???'}</b><span>${ins[x.id] ? esc(x.t) : 'Not found yet'}</span>${ins[x.id] > 1 ? `<small>×${ins[x.id]}</small>` : ''}</li>`).join('')}</ul>
      <h3 class="n19-h">Polaroid wall</h3>${(t.photos || []).length ? `<div class="n20-pols">${t.photos.slice(0, 12).map(polaroid).join('')}</div>` : '<p class="src">Take a strip at the photo booth in town.</p>'}
      <h3 class="n19-h">Framed card wall</h3>${(t.frames || []).length ? `<div class="n20-frames">${t.frames.map((f) => { const c = ctx.cardIndex.get(f.c); return c ? `<figure class="n20-frame"><div>${thumb(c)}</div><figcaption>${esc(c.n)}<small>${esc(f.mat)}</small></figcaption></figure>` : ''; }).join('')}</div>` : '<p class="src">Frame It Right, on Sleeve Street, frames one card at a time.</p>'}
      ${(t.own || []).includes('mis-parrot') || C().decor.own.includes('parrot') ? `<p class="n20-q">The parrot says: "${esc(daily('parrot', PARROT))}"</p>` : ''}`;
  }
  function journalHTML() {
    const t = T();
    const j = t.journal || [];
    const rit = Object.entries(t.ritStats || {}).map(([k, v]) => ({ k, n: v.n, avg: v.n ? v.sum / v.n : 0 })).filter((x) => RITUALS[x.k]).sort((a, b) => b.avg - a.avg);
    return `<div class="n20-jtop"><label>Opening ritual <select data-n20="ritual">${Object.entries(RITUALS).map(([k, r]) => `<option value="${k}"${(t.rit || 'none') === k ? ' selected' : ''}>${esc(r.n)}</option>`).join('')}</select></label>
      <p>Dry spell: <b>${t.dry || 0}</b> ${t.dry === 1 ? 'pack' : 'packs'} since a card worth ${m(5)} or more · Best lucky streak: <b>${t.bestStreak || 0}</b> · Mystic Verso: ${t.fr || 0} right, ${t.fw || 0} wrong</p></div>
      ${rit.length ? `<h3 class="n19-h">Ritual report</h3><p class="src">Which ritual has the best average pull. Rituals do nothing, of course. Probably.</p><ol class="n20-rit">${rit.map((x) => `<li><b>${esc(RITUALS[x.k].n)}</b><span>${x.n} ${x.n === 1 ? 'pack' : 'packs'} · best card averages ${m(x.avg)}</span></li>`).join('')}</ol>` : ''}
      <h3 class="n19-h">Opening journal</h3>${j.length ? `<ol class="n20-journal">${j.slice(0, 40).map((x) => `<li><time>${new Date(x.at).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })}</time><span>${esc(x.txt)}</span></li>`).join('')}</ol>` : '<p class="src">Every pack you open from now on gets a line here: the ritual, the scale, the tear and the best card.</p>'}`;
  }
  // ---- collector tools ----
  function ownedCards() { return Object.entries(C().cards).map(([id, n]) => [ctx.cardIndex.get(id), n]).filter(([c]) => c); }
  function toolsHTML() {
    if (ctx.loadOwnedSets(() => { if (ctx.view() === 'room') ctx.renderRoom(); })) return `<div class="empty"><svg class="spinner" viewBox="0 0 40 40" aria-hidden="true"><use href="#sigil"/></svg><p>Getting your binders out…</p></div>`;
    const col = C();
    const t = T();
    const own = ownedCards();
    const total = own.reduce((a, [, n]) => a + n, 0);
    const worth = own.reduce((a, [c, n]) => a + priceOf(c) * n, 0);
    const hist = col.history || [];
    const first = hist.reduce((a, x) => Math.min(a, x.at || Infinity), Infinity);
    const days = Number.isFinite(first) ? Math.max(1, Math.ceil((Date.now() - first) / 86400000)) : 0;
    const artists = new Map(); const colours = { W: 0, U: 0, B: 0, R: 0, G: 0, none: 0 }; const sets = new Map(); const letters = new Set(); const nums = new Map();
    for (const [c, n] of own) {
      if (c.a && !isBasicLand(c)) artists.set(c.a, (artists.get(c.a) || 0) + n);
      if (!c.c) colours.none += n; else for (const x of c.c) colours[x] += n;
      const s = ctx.cardSetOf.get(c.id); sets.set(s, (sets.get(s) || 0) + n);
      const L0 = (c.n[0] || '').toUpperCase(); if (/[A-Z]/.test(L0)) letters.add(L0);
      if (c.cn) nums.set(c.cn, (nums.get(c.cn) || 0) + n);
    }
    const fav = [...artists.entries()].sort((a, b) => b[1] - a[1])[0];
    const heavy = [...sets.entries()].sort((a, b) => b[1] - a[1])[0];
    const lucky = [...nums.entries()].sort((a, b) => b[1] - a[1])[0];
    const commons = own.filter(([c]) => c.r === 'common' && !isBasicLand(c)).sort((a, b) => b[1] - a[1]).slice(0, 10);
    const longest = own.map(([c]) => c).sort((a, b) => b.n.length - a.n.length)[0];
    const yr = new Date().getFullYear();
    const thisYear = hist.filter((x) => new Date(x.at).getFullYear() === yr);
    const byDay = [0, 0, 0, 0, 0, 0, 0]; for (const x of hist) byDay[new Date(x.at).getDay()]++;
    const bestDay = byDay.indexOf(Math.max(...byDay));
    const best = bestOwned();
    const colTot = Object.values(colours).reduce((a, b) => a + b, 0) || 1;
    const capsule = t.cap || [];
    const missing = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').filter((x) => !letters.has(x));
    const bestSet = best && setByCode(ctx.cardSetOf.get(best.id));
    return `<div class="n20-tools">
      <section><h3 class="n19-h">Your collection in numbers</h3><dl class="n20-dl">
        <dt>Cards</dt><dd>${total.toLocaleString('en-US')}</dd><dt>Collecting for</dt><dd>${days ? `${days} ${days === 1 ? 'day' : 'days'}` : 'Not started'}</dd>
        <dt>Cards per day</dt><dd>${days ? (total / days).toFixed(1) : '0'}</dd><dt>Favourite artist</dt><dd>${fav ? `${esc(fav[0])} (${fav[1]})` : '—'}</dd>
        <dt>Heaviest set</dt><dd>${heavy ? `${esc((setByCode(heavy[0]) || {}).short || heavy[0])} (${heavy[1]})` : '—'}</dd><dt>Lucky number</dt><dd>${lucky ? `#${esc(lucky[0])} (${lucky[1]} cards)` : '—'}</dd>
        <dt>Longest name</dt><dd>${longest ? esc(longest.n) : '—'}</dd><dt>Best day to open</dt><dd>${hist.length ? ['Sundays', 'Mondays', 'Tuesdays', 'Wednesdays', 'Thursdays', 'Fridays', 'Saturdays'][bestDay] : '—'}</dd></dl></section>
      <section><h3 class="n19-h">Colour mix</h3><div class="n20-bars">${Object.entries(colours).map(([k, v]) => `<div class="n20-bar c-${k}"><span>${k === 'none' ? 'Colourless' : COLOURS[k]}</span><i style="width:${Math.round((v / colTot) * 100)}%"></i><small>${Math.round((v / colTot) * 100)}%</small></div>`).join('')}</div></section>
      <section><h3 class="n19-h">What your cards could buy in ${TOWN_NAME}</h3><ul class="n20-small">${COMPARISONS.map((x) => `<li><b>${Math.floor(worth / x.usd).toLocaleString('en-US')}</b> ${esc(x.n)}</li>`).join('')}</ul><p class="src">Play money, and you would never sell them anyway.</p></section>
      <section><h3 class="n19-h">Alphabet challenge</h3><p>${letters.size} of 26 letters. ${missing.length ? `Still missing a card starting with ${missing.slice(0, 8).join(', ')}${missing.length > 8 ? '…' : ''}.` : 'Every letter! Even Q.'}</p></section>
      <section><h3 class="n19-h">Your most-owned commons</h3><ol class="n20-small">${commons.map(([c, n]) => `<li>${esc(c.n)} <small>×${n}</small></li>`).join('') || '<li>No commons yet.</li>'}</ol></section>
      <section><h3 class="n19-h">${yr} in review</h3><p>${thisYear.length ? `Your pull history logs ${thisYear.length} openings this year, ${m(thisYear.reduce((a, x) => a + (x.value || 0), 0))} pulled in all, and the best card was worth ${m(Math.max(0, ...thisYear.map((x) => (x.best ? x.best.p : 0))))}.` : 'Nothing opened this year yet.'}</p></section>
      ${best ? `<section><h3 class="n19-h">Museum label</h3><pre class="n20-label">${esc(MUSEUM_LABEL(best, bestSet ? bestSet.name : '', bestSet ? bestSet.year || '' : ''))}</pre></section>` : ''}
      <section><h3 class="n19-h">Time capsule</h3><p>Seal one copy of a card for a year. It leaves your binder and comes back next year. You can open it early, but where is the fun in that.</p>
        ${capsule.length ? `<ul class="n20-small">${capsule.map((x, i) => { const c = ctx.cardIndex.get(x.c); const ready = Date.now() - x.at >= 365 * 86400000; return c ? `<li>${esc(c.n)}, sealed ${new Date(x.at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} <button type="button" class="ghost" data-n20="capopen" data-i="${i}">${ready ? 'Open it' : 'Open early'}</button></li>` : ''; }).join('')}</ul>` : ''}
        ${best && capsule.length < 3 ? `<button type="button" class="ghost" data-n20="capseal">Seal a ${esc(randomCapsuleName())} in the capsule</button>` : ''}</section>
      <section><h3 class="n19-h">Printables</h3><div class="n20-acts"><button type="button" class="ghost" data-n20="printid">Collector ID card</button><button type="button" class="ghost" data-n20="printbiz">Business cards</button><button type="button" class="ghost" data-n20="printwant">Want-list sign</button></div></section>
      <section><h3 class="n19-h">The collection's will</h3><ol class="n20-small">${WILL.map((x) => `<li>${esc(x)}</li>`).join('')}</ol><p class="src">Signed, witnessed by the cat. Not a real will.</p></section>
      <section><h3 class="n19-h">The cat's audit</h3><p>${esc(t.audit || 'Mox has not audited the collection yet.')}</p><button type="button" class="ghost" data-n20="audit">Ask Mox to audit it</button></section>
    </div>`;
  }
  let capPick = null;
  function randomCapsuleName() {
    const own = ownedCards().filter(([c]) => !isBasicLand(c)).sort((a, b) => priceOf(b[0]) - priceOf(a[0])).slice(0, 25);
    if (!own.length) return 'card';
    capPick = own[today() % own.length][0];
    return capPick.n;
  }

  // =====================================================================================
  // AFTER A PACK
  // =====================================================================================
  let note = null;
  function onPull(cards, set, grams) {
    const col = C();
    const t = T();
    const real = cards.filter((c) => !c.rulebook && !c.junk);
    if (!real.length) return;
    const best = real.reduce((a, c) => (priceOf(c) > priceOf(a) ? c : a), real[0]);
    const r = Math.random;
    const lines = [];
    // first pack of the day
    if (t.d.first !== today()) { t.d.first = today(); lines.push(`First pack of the day. ${pick(['Good morning to you and to this pack.', 'The day has begun properly now.', 'A strong start.', 'Mox watches from the windowsill.'])}`); }
    // the ritual
    const rit = RITUALS[t.rit] || RITUALS.none;
    if (rit.line) { lines.push(rit.line); bump('rituals'); }
    t.ritStats = t.ritStats || {};
    const rs = t.ritStats[t.rit || 'none'] || { n: 0, sum: 0 };
    rs.n++; rs.sum = Math.round((rs.sum + priceOf(best)) * 100) / 100;
    t.ritStats[t.rit || 'none'] = rs;
    // the kitchen scale and the tear
    const g = grams ? Number(grams).toFixed(1) : null;
    if (g) lines.push(fill(pick(WEIGH), { g }));
    const tear = pick(TEAR); const score = 5 + Math.floor(r() * 6);
    lines.push(`Tear: ${tear}, ${score}/10.`);
    // dry spells and streaks
    if (priceOf(best) >= 5) { if ((t.dry || 0) >= 10) lines.push(`That ends a dry spell of ${t.dry} packs.`); t.dry = 0; t.streak = (t.streak || 0) + 1; t.bestStreak = Math.max(t.bestStreak || 0, t.streak); if (t.streak >= 3) lines.push(`${t.streak} good packs in a row. A lucky streak.`); }
    else { t.dry = (t.dry || 0) + 1; t.streak = 0; if (t.dry >= 5 && t.dry % 5 === 0) lines.push(`Dry spell: ${t.dry} packs without a card worth ${m(5)}.`); }
    // Mystic Verso's reading
    if (t.fort) {
      const f = t.fort;
      const hit = f.k === 'col' ? real.some((c) => (c.c || '').includes(f.v)) : f.k === 'land' ? real.some((c) => /Land/.test(c.t)) : f.k === 'artifact' ? real.some((c) => /Artifact/.test(c.t)) : real.some((c) => c.r === 'rare' && priceOf(c) > 5);
      if (hit) { t.fr = (t.fr || 0) + 1; lines.push(`Mystic Verso said ${f.t}. Verso was right.`); } else { t.fw = (t.fw || 0) + 1; lines.push(`Mystic Verso said ${f.t}. Verso was wrong. Verso will say it was emotionally right.`); }
      t.fort = null;
    }
    // the doorbell
    if (!t.dnd && r() < 1 / 8) { lines.push(pick(DOORBELL)); bump('doorbell'); }
    // an insert card
    let ins = null;
    if (r() < INSERT_CHANCE) { ins = pick(INSERTS); t.ins = t.ins || {}; t.ins[ins.id] = (t.ins[ins.id] || 0) + 1; bump('inserts'); }
    // the journal
    const txt = `${set.short}: ${rit.n === 'No ritual' ? 'no ritual' : rit.n.toLowerCase()}, ${g} g, ${tear.toLowerCase()}. Best card ${best.n} (${m(priceOf(best))}).${ins ? ` Found the ${ins.n.toLowerCase()}.` : ''}`;
    t.journal = [{ at: Date.now(), txt }, ...(t.journal || [])].slice(0, 120);
    note = { lines, ins };
    void col;
  }
  function summaryHTML() {
    if (!note) return '';
    const n = note; note = null;
    return `<div class="n20-after">${n.lines.map((x) => `<p>${esc(x)}</p>`).join('')}${n.ins ? `<div class="n20-insert"><small>Also in the pack</small><b>${esc(n.ins.n)}</b><span>${esc(n.ins.t)}</span></div>` : ''}</div>`;
  }

  // =====================================================================================
  // HEARSAY POSTS FROM TOWN, AND THE PACKS PAGE STRIP
  // =====================================================================================
  function feedPost() {
    if (Math.random() > 0.3) return null;
    const roll = Math.random();
    if (roll < 0.15) { const [q, opts] = pick(POLLS); const r = seeded(q + today()); const v = opts.map(() => Math.floor(r() * 100) + 5); const tot = v.reduce((a, b) => a + b, 0);
      return { who: { n: 'Hearsay Polls', h: 'hearsay_polls', c: '#5a6a9a' }, html: `<b>${esc(q)}</b><span class="n20-poll">${opts.map((o, i) => `<span><i style="width:${Math.round((v[i] / tot) * 100)}%"></i>${esc(o)} <small>${Math.round((v[i] / tot) * 100)}%</small></span>`).join('')}</span>`, t: Date.now() }; }
    if (roll < 0.25) return { who: { n: 'Hot Takes Only', h: 'hot_takes_only', c: '#b0533c' }, html: esc(pick(HOT_TAKES)), t: Date.now() };
    if (roll < 0.35) return { who: { n: 'Ripton Rumour Mill', h: 'ripton_rumours', c: '#6a6a6a' }, html: esc(pick(RUMOURS)), t: Date.now() };
    if (roll < 0.42) return { who: { n: 'Ripton Weather', h: 'ripton_weather', c: '#3a7ab0' }, html: esc(`${weatherToday()[0]}. ${weatherToday()[1]}`), t: Date.now() };
    if (roll < 0.47) return { who: { n: 'Ripton Lost Pets', h: 'ripton_pets', c: '#8a6a3a' }, html: esc(pick(PETS)), t: Date.now() };
    if (roll < 0.52 && conOn()) return { who: { n: 'Cardboard Con', h: 'cardboard_con', c: '#a0447a' }, html: esc(`Cardboard Con is on this week! Today's panel: "${daily('panel', PANELS)}". Pins at the door.`), t: Date.now() };
    if (roll < 0.58) return { who: { n: 'Hearsay Trending', h: 'trending', c: '#444' }, html: esc(`Trending in ${TOWN_NAME}: ${pick(TOWN_TRENDS)}`), t: Date.now() };
    const who = pick(Object.keys(TOWN_POSTS));
    const p = PEOPLE[who];
    return { who: { n: p.n, h: p.h, c: p.c }, html: esc(pick(TOWN_POSTS[who])), t: Date.now() };
  }
  // A town find, posted to Hearsay by the town account.
  function postFind(c) { ctx.feedPush({ who: { n: 'Ripton Finds', h: 'ripton_finds', c: '#3c7a5a' }, html: esc(`Someone just found a ${c.n} in ${TOWN_NAME}. Where? They are not saying.`), t: Date.now() }); }
  void postFind;
  function todayHTML() {
    const [wx] = weatherToday();
    const unread = phoneUnread();
    const t = T();
    return `<div class="n20-today"><span>${TOWN_NAME} today: ${esc(wx.toLowerCase())}${conOn() ? ', Cardboard Con is on' : ''}${unread ? `, ${unread} new ${unread === 1 ? 'text' : 'texts'} on your phone` : ''}.</span>
      <label>Ritual <select data-n20="ritual">${Object.entries(RITUALS).map(([k, r]) => `<option value="${k}"${(t.rit || 'none') === k ? ' selected' : ''}>${esc(r.n)}</option>`).join('')}</select></label>
      <a href="#town">Go to town</a></div>`;
  }
  function renderToday() {
    const el = $('#n20-today');
    if (el) el.innerHTML = todayHTML();
  }

  // =====================================================================================
  // CLICKS
  // =====================================================================================
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-n20]');
    if (!b || b.tagName === 'SELECT' || (b.tagName === 'INPUT')) return;
    const k = b.dataset.n20;
    const t = T();
    if (k === 'close') { shut(); return; }
    if (k === 'place') { openPlace(b.dataset.id); return; }
    if (k === 'act') { act(b.dataset.p, b.dataset.a, b); return; }
    if (k === 'phone') { thread = null; phoneTab = 'texts'; openPhone(); return; }
    if (k === 'paper') { openPaper(); return; }
    if (k === 'radio') { radioLog = []; openRadio(); return; }
    if (k === 'ptab') { phoneTab = b.dataset.k; thread = null; redraw(); return; }
    if (k === 'thread') { thread = b.dataset.k || null; redraw(); return; }
    if (k === 'reply') { if (!thread) return; t.rep = t.rep || {}; t.rep[thread] = [...(t.rep[thread] || []), REPLIES[Number(b.dataset.i)]].slice(-8); bump('replies'); save(); redraw(); return; }
    if (k === 'vm') { const i = Number(b.dataset.i); t.vm = [...new Set([...(t.vm || []), i])]; bump('voicemail'); save(); redraw(); return; }
    if (k === 'clip') { const id = b.dataset.id; t.cpn = [...new Set([...(t.cpn || []), id])]; bump('coupons'); save(); redraw(); return; }
    if (k === 'print') { document.body.classList.add('n20-printing'); window.print(); setTimeout(() => document.body.classList.remove('n20-printing'), 500); return; }
    if (k === 'printid') { printable(idCardHTML()); return; }
    if (k === 'printbiz') { printable(bizHTML()); return; }
    if (k === 'printwant') { printable(wantHTML()); return; }
    if (k === 'holiday') {
      const hol = holidayToday(); if (!hol || usedToday(`hol:${hol.id}`)) return;
      markDay(`hol:${hol.id}`); bump('holiday');
      if (hol.id === 'clover') { if (!t.own.includes('cha-clover')) t.own.push('cha-clover'); toast('A four-leaf clover charm, added to Odds & ends.'); }
      else { const s = givePack(); toast(`A sealed ${s.short} pack, into your vault. Happy ${hol.n}!`); }
      save(); renderTown(); return;
    }
    if (k === 'audit') { t.audit = pick(AUDIT); bump('audits'); save(); ctx.renderRoom(); return; }
    if (k === 'capseal') {
      const c = capPick; const col = C();
      if (!c || !col.cards[c.id] || (t.cap || []).length >= 3) return;
      col.cards[c.id] -= 1; if (col.cards[c.id] <= 0) delete col.cards[c.id];
      t.cap = [...(t.cap || []), { c: c.id, at: Date.now() }]; bump('capsule');
      toast(`${c.n} is sealed in the time capsule until next year.`); save(); ctx.renderRoom(); return;
    }
    if (k === 'capopen') {
      const i = Number(b.dataset.i); const x = (t.cap || [])[i]; if (!x) return;
      const col = C(); col.cards[x.c] = (col.cards[x.c] || 0) + 1; t.cap.splice(i, 1);
      const c = ctx.cardIndex.get(x.c); toast(`${c ? c.n : 'The card'} is back in your binder.`); save(); ctx.renderRoom(); return;
    }
  });
  document.addEventListener('change', (e) => {
    const s = e.target.closest('[data-n20]');
    if (!s) return;
    const t = T();
    if (s.dataset.n20 === 'ritual') { t.rit = RITUALS[s.value] ? s.value : 'none'; ctx.save(); toast(s.value === 'none' ? 'No ritual. Bold.' : `Ritual set: ${RITUALS[t.rit].n.toLowerCase()}.`); document.querySelectorAll('select[data-n20="ritual"]').forEach((x) => { x.value = t.rit; }); return; }
    if (s.dataset.n20 === 'dnd') { t.dnd = s.checked ? 1 : 0; ctx.save(); redraw(); }
  });

  // test hooks
  const test = { act: (p, a, data = {}) => act(p, a, { dataset: data }), openPlace, openPhone, openPaper, openRadio, shut, giveAcc, onPull, summaryHTML, feedPost, swapOffer };
  // what the badges need to know
  function stats() {
    const t = T();
    const kinds = Object.keys(ACC_KINDS);
    return {
      t20: t, t20own: t.own,
      accFull: kinds.filter((k) => ACCESSORIES.filter((a) => a.kind === k).every((a) => t.own.includes(a.id))).length,
      insAll: INSERTS.filter((x) => (t.ins || {})[x.id]).length,
      placesEver: PLACES.filter((p) => t.d[`v:${p.id}`]).length,
    };
  }
  return { renderTown, ROOM_TABS, roomHTML, onPull, summaryHTML, feedPost, renderToday, stats, test };
}
