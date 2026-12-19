// Streamer mode: a pretend live stream around the opening stage. A fake chat reacts to
// every pull, big hits set off screen effects, fake viewers tip toward a goal, a hype
// train builds as you open back to back, a ticker keeps the session's profit and loss,
// chat votes after every opening, and a counter tracks packs since your grail card.
// Everything here is made up for fun: no real people, money or messages.

const KEY = 'packritual:stream:v1';
const TRAIN_MS = 150000;

import { L, TIPS, PREFIX, SUFFIX, REGULARS, HOMIE, makeName, genIdle, FRIENDS, UNLOCKS, TABLES, EMOTES, TITLES, TROLLS, SPONSOR, RIVAL_CHAT } from './chatlines.js?v=73';

const COLORS = ['#ff8080', '#ffb35c', '#ffe066', '#8be28b', '#6fd6ff', '#a89bff', '#ff8fd6', '#5fe3c0', '#f5b3a3', '#c3e88d', '#9fc5ff', '#ffd29a', '#ffa3c2', '#b0f0a0', '#80e0ff', '#d0b0ff'];
// how big the pretend audience is. vol is how many messages a reaction sends (1 is a
// quiet stream), idle is the gap between messages in ms, tipN and tipAmt scale how many
// tips land and how big, idleTip is the chance of a stray tip per message, fx scales
// confetti, and homie is the gap between the Homelands regular's messages
const SIZES = {
  small: { label: 'Small', short: 'S', views: [25, 140], vol: 1, idle: [1800, 4500], tipN: 0.5, tipAmt: 0.4, idleTip: 0.012, fx: 0.5, homie: [40000, 80000] },
  medium: { label: 'Medium', short: 'M', views: [250, 800], vol: 4, idle: [450, 1300], tipN: 0.75, tipAmt: 0.7, idleTip: 0.005, fx: 0.8, homie: [22000, 45000] },
  large: { label: 'Large', short: 'L', views: [900, 2400], vol: 10, idle: [120, 480], tipN: 1, tipAmt: 1, idleTip: 0.0025, fx: 1, homie: [14000, 32000] },
  chaos: { label: 'Chaos', short: 'Chaos', views: [25000, 90000], vol: 26, idle: [25, 90], tipN: 3, tipAmt: 3, idleTip: 0.006, fx: 2.5, homie: [5000, 12000] },
};
// a fractional count rounds up or down at random, so 0.3 means a message 30% of the time
const some = (x) => Math.floor(x) + (Math.random() < x % 1 ? 1 : 0);
const hash = (t) => { let h = 0; for (let i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) | 0; return Math.abs(h); };

const GOALS = [
  { name: 'new sleeves', need: 250 }, { name: 'a toploader for every rare', need: 500 }, { name: 'a fireproof card safe', need: 1000 },
  { name: 'a graded slab', need: 2500 }, { name: 'a second binder', need: 5000 }, { name: 'a sealed box of our own', need: 10000 },
];

const pick = (a) => a[Math.floor(Math.random() * a.length)];
const rnd = (a, b) => a + Math.random() * (b - a);
const chance = (p) => Math.random() < p;
const fill = (s, v) => s.replace(/\{(\w+)\}/g, (_, k) => (v[k] != null ? v[k] : '')).replace(/\b1 packs\b/g, '1 pack').replace(/\b([Aa]) (?=[AEIOU])/g, '$1n ');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// what counts as a hit grows with the pack's price, up to a cap, so a $500 card
// still gets chat going in a $30,000 Alpha pack
const BIG = (cost) => Math.max(100, Math.min(cost * 0.15, 300));
const GOOD = (cost) => Math.max(15, Math.min(cost * 0.03, 60));
const BAD = (cost) => Math.max(3, Math.min(cost * 0.01, 150));

export function createStream({ stage, inner, store, money, esc, valueOf, isBasicLand, rares, onMore, memory = () => null, miniTarget = (b) => b, onChange = () => {}, onPick = null, pickSets = () => [], onClip = () => {} }) {
  const saved = (() => { try { return JSON.parse(store.getItem(KEY)) || {}; } catch { return {}; } })();
  const st = {
    on: saved.on === true,
    sound: saved.sound !== false,
    pnl: Number(saved.pnl) || 0,
    low: Number(saved.low) || 0,
    hist: Array.isArray(saved.hist) ? saved.hist.slice(-30).map(Number) : [0],
    goalIdx: Number(saved.goalIdx) || 0,
    goalHave: Number(saved.goalHave) || 0,
    grail: saved.grail && typeof saved.grail.name === 'string' ? { name: saved.grail.name, since: Number(saved.grail.since) || 0 } : { name: 'Black Lotus', since: 0 },
    size: Object.prototype.hasOwnProperty.call(SIZES, saved.size) ? saved.size : 'large',
    subs: Math.max(0, Math.floor(Number(saved.subs) || 0)),
    table: Object.prototype.hasOwnProperty.call(TABLES, saved.table) ? saved.table : 'felt',
  };
  const S = () => SIZES[st.size];
  const save = () => { try { store.setItem(KEY, JSON.stringify({ on: st.on, sound: st.sound, pnl: st.pnl, low: st.low, hist: st.hist, goalIdx: st.goalIdx, goalHave: st.goalHave, grail: st.grail, size: st.size, subs: st.subs, table: st.table })); } catch { /* ignore */ } };
  const reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  let viewers = Math.round(rnd(...SIZES[st.size].views));
  let train = { level: 0, until: 0 };
  let idleTimer = null, tick = null, pollTimer = null;
  let current = null; // the opening on screen
  const crowd = REGULARS.slice();
  while (crowd.length < 420) crowd.push(makeName(pick, chance));
  const recentUsers = [];
  const recentText = [];
  let packsSeen = 0;
  const who = () => (recentUsers.length > 4 && chance(0.35) ? pick(recentUsers) : pick(crowd));
  const ctx = (vars) => ({ viewers: viewers.toLocaleString('en-US'), packs: packsSeen || 1, user: pick(recentUsers.length ? recentUsers : crowd), set: current && current.set ? current.set.short : 'this set', ...vars });

  // ---------- DOM ----------
  const panel = document.createElement('aside');
  panel.className = 'stream';
  panel.setAttribute('aria-label', 'Pretend live stream');
  panel.innerHTML = `
    <div class="st-head"><span class="st-live">Live</span><span class="st-viewers"><b></b> <span>watching</span></span>
      <span class="st-size" role="group" aria-label="Stream size">${Object.entries(SIZES).map(([k, z]) => `<button type="button" data-size="${k}" title="${z.label} stream" aria-label="${z.label}"><span class="lg">${z.label}</span><span class="sm">${z.short}</span></button>`).join('')}</span>
      <button type="button" class="st-mini st-sound"></button></div>
    <div class="st-hud">
      <div class="st-item st-pnl"><span class="st-k">Session P&amp;L</span><b></b><i class="st-delta"></i><svg class="st-spark" viewBox="0 0 100 24" preserveAspectRatio="none" aria-hidden="true"><polyline points=""/></svg><button type="button" class="st-mini st-reset">Reset</button></div>
      <div class="st-item st-train"><span class="st-k">Hype train</span><b></b><span class="st-bar"><i></i></span></div>
      <div class="st-item st-goal"><span class="st-k"></span><b></b><span class="st-bar"><i></i></span></div>
      <div class="st-item st-grail"><span class="st-k">Grail hunt</span><b></b><em></em><button type="button" class="st-mini st-change">Change</button></div>
      <div class="st-item st-subs"><span class="st-k">Subs</span><b></b><span class="st-bar"><i></i></span><em></em>
        <label class="st-table" hidden><span>Table</span><select aria-label="Table look"></select></label></div>
    </div>
    <div class="st-poll" hidden></div>
    <div class="st-log" aria-hidden="true"></div>`;
  stage.appendChild(panel);
  const fx = document.createElement('div');
  fx.className = 'fx';
  fx.setAttribute('aria-hidden', 'true');
  stage.appendChild(fx);
  const q = (s) => panel.querySelector(s);
  const log = q('.st-log');

  // ---------- sound ----------
  let ac = null;
  function audio() {
    if (!st.sound) return null;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    try { ac = ac || new AC(); if (ac.state === 'suspended') ac.resume(); return ac; } catch { return null; }
  }
  function tone(a, { f, f2, t0, d, type = 'sine', vol = 0.12, vib = 0 }) {
    const o = a.createOscillator(), g = a.createGain(), lp = a.createBiquadFilter();
    lp.type = 'lowpass'; lp.frequency.value = type === 'sawtooth' ? 1300 : 6000;
    o.type = type;
    o.frequency.setValueAtTime(f, a.currentTime + t0);
    if (f2) o.frequency.linearRampToValueAtTime(f2, a.currentTime + t0 + d);
    if (vib) {
      const lfo = a.createOscillator(), lg = a.createGain();
      lfo.frequency.value = 6; lg.gain.value = vib;
      lfo.connect(lg); lg.connect(o.frequency);
      lfo.start(a.currentTime + t0); lfo.stop(a.currentTime + t0 + d);
    }
    g.gain.setValueAtTime(0.0001, a.currentTime + t0);
    g.gain.exponentialRampToValueAtTime(vol, a.currentTime + t0 + 0.03);
    g.gain.setValueAtTime(vol, a.currentTime + t0 + d * 0.75);
    g.gain.exponentialRampToValueAtTime(0.0001, a.currentTime + t0 + d);
    o.connect(lp); lp.connect(g); g.connect(a.destination);
    o.start(a.currentTime + t0); o.stop(a.currentTime + t0 + d + 0.05);
  }
  const sounds = {
    // wah, wah, wah, waaah
    trombone(a) { [[294, 0, 0.42], [277, 0.45, 0.42], [262, 0.9, 0.42]].forEach(([f, t0, d]) => tone(a, { f, t0, d, type: 'sawtooth', vol: 0.1 })); tone(a, { f: 247, f2: 220, t0: 1.35, d: 1.3, type: 'sawtooth', vol: 0.1, vib: 7 }); },
    hit(a) { [523, 659, 784, 1047, 1319].forEach((f, i) => tone(a, { f, t0: i * 0.08, d: 0.5, type: 'triangle', vol: 0.09 })); },
    grail(a) { [392, 523, 659, 784, 1047, 1319, 1568].forEach((f, i) => tone(a, { f, t0: i * 0.09, d: 0.9, type: 'triangle', vol: 0.09 })); tone(a, { f: 1047, t0: 0.7, d: 1.6, type: 'sine', vol: 0.07, vib: 9 }); },
    tip(a) { tone(a, { f: 1175, t0: 0, d: 0.25, vol: 0.08 }); tone(a, { f: 1568, t0: 0.11, d: 0.4, vol: 0.08 }); },
    boo(a) { tone(a, { f: 180, f2: 120, t0: 0, d: 0.6, type: 'sawtooth', vol: 0.06 }); },
  };
  const play = (name) => { const a = audio(); if (a) { try { sounds[name](a); } catch { /* ignore */ } } };

  // ---------- chat ----------
  function line(text, { user = who(), cls = '' } = {}) {
    if (!st.on) return;
    const el = document.createElement('div');
    el.className = `st-msg ${cls}`;
    const color = COLORS[hash(user) % COLORS.length];
    if (!cls && user !== HOMIE.name) { recentUsers.push(user); if (recentUsers.length > 40) recentUsers.shift(); }
    el.innerHTML = cls.includes('sys') ? `<span>${esc(text)}</span>` : `${tag(user)}<b style="color:${color}">${esc(user)}</b> <span>${rich(text)}</span>`;
    log.appendChild(el);
    while (log.children.length > 140) log.firstChild.remove();
    log.scrollTop = log.scrollHeight;
  }
  // emote words like :RipHype: show as small badges once emotes are unlocked
  const has = (id) => UNLOCKS.some((u) => u.id === id && st.subs >= u.at);
  const EMO = Object.keys(EMOTES);
  function rich(text) {
    const t = esc(text);
    if (!has('emotes')) return t;
    return t.replace(/:([A-Za-z]+):/g, (m, k) => (EMOTES[k] ? `<i class="emo" style="--ec:${EMOTES[k].c}" title="${k}">${EMOTES[k].g}<span>${k}</span></i>` : m));
  }
  // the regulars wear a star; with titles unlocked, some viewers wear a title
  function tag(user) {
    if (FRIENDS.includes(user)) return '<em class="st-reg" title="Regular">★</em>';
    if (has('titles') && hash(user) % 4 === 0) return `<em class="st-title">${esc(TITLES[hash(user + 't') % TITLES.length])}</em>`;
    return '';
  }
  // one chat message from a pool: blanks filled, sometimes dressed up, never a repeat of the last few
  function say(pool, vars = {}, opts = {}) {
    let text = '';
    const speaker = opts.user || who();
    const others = (recentUsers.length ? recentUsers : crowd).filter((u) => u !== speaker);
    vars = { user: pick(others.length ? others : crowd), ...vars };
    for (let tries = 0; tries < 4; tries++) {
      const raw = typeof pool === 'function' ? pool() : pick(pool);
      text = fill(raw, ctx(vars));
      if (/\{\w+\}/.test(raw) && /\{\w+\}/.test(text)) continue;
      if (!recentText.includes(text.toLowerCase())) break;
    }
    if (chance(0.1)) text = pick(PREFIX) + text;
    if (chance(0.22)) text += pick(SUFFIX);
    if (opts.caps && chance(0.35)) text = text.toUpperCase();
    if (opts.stretch && chance(0.3)) text = text.replace(/([AOE])\b/, '$1$1$1$1');
    if (text.length < 14 && chance(0.06)) text = `${text} ${text} ${text}`;
    if (has('emotes') && chance(0.2)) text += ` :${pick(EMO)}:`;
    recentText.push(text.toLowerCase()); if (recentText.length > 60) recentText.shift();
    line(text, { user: speaker });
  }
  // a run of messages spread over a few seconds, like a chat catching up
  function burst(pool, n, ms, vars = {}, opts = {}) {
    const count = some(n * S().vol * rnd(0.8, 1.2));
    const span = ms * 2;
    for (let i = 0; i < count; i++) {
      setTimeout(() => say(pool, vars, opts), i === 0 ? 0 : rnd(0, span) * (0.4 + 0.6 * (i / count)));
    }
  }
  // the mood of the opening sets how fast chat runs: it builds before the rip, settles
  // while the commons come out, picks up at the uncommons and peaks at the rare
  let mood = 1, moodTimer = null;
  function setMood(m, back = 0) {
    clearTimeout(moodTimer);
    const up = m > mood;
    mood = m;
    if (up) idle();
    if (back) moodTimer = setTimeout(() => setMood(1), back);
  }
  const speed = () => (1 + 0.45 * Math.max(0, train.level - 1)) * mood;
  function idle() {
    clearTimeout(idleTimer);
    if (!st.on || stage.hidden) return;
    idleTimer = setTimeout(() => {
      if (!st.on || stage.hidden) return;
      if (chance(0.035)) remember();
      else if (chance(0.007)) troll();
      else if (chance(0.006)) say(RIVAL_CHAT.lines, {}, { user: RIVAL_CHAT.user });
      else say(chance(0.45) ? () => genIdle(pick, chance) : L.idle);
      viewers = Math.max(Math.round(S().views[0] * 0.6), Math.round(viewers * rnd(0.9985, 1.002)));
      if (chance(S().idleTip)) tip(pick(TIPS.idle), Math.round(rnd(1, 10)));
      if (st.size === 'chaos' && chance(0.0015)) raid();
      idle();
    }, rnd(...S().idle) / speed());
  }
  // a troll says something rude-ish and a mod times them out a moment later
  function troll() {
    if (!st.on) return;
    const t = pick(TROLLS.names);
    line(pick(TROLLS.lines), { user: t });
    setTimeout(() => {
      line(`${pick(TROLLS.mods)} timed out ${t} for ${pick(TROLLS.lengths)}`, { cls: 'sys mod' });
      burst(TROLLS.chat, 3, 2000);
    }, rnd(700, 1800));
  }
  // a word from the pretend sleeve company paying for the stream
  function sponsor() {
    if (!st.on || stage.hidden) return;
    banner('This rip is brought to you by', SPONSOR.name, pick(SPONSOR.tags), 'sponsor');
    line(`Sponsor read: ${pick(SPONSOR.reads)}`, { cls: 'sys sponsor' });
    burst(SPONSOR.chat, 4, 2500);
  }
  // a regular brings up a pull from the history: a big hit, a painful loss or a slab
  function remember(delay = 0) {
    setTimeout(() => {
      if (!st.on || stage.hidden) return;
      const m = memory();
      const user = pick(FRIENDS);
      if (!m) { say(L.idle, {}, { user }); return; }
      const kinds = [];
      if (m.good) kinds.push(() => say(L.remember, m.good, { user }));
      if (m.bad) kinds.push(() => say(L.remBad, m.bad, { user }));
      if (m.slab) kinds.push(() => say(L.remSlab, m.slab, { user }));
      if (!kinds.length) { say(L.idle, {}, { user }); return; }
      pick(kinds)();
      if (chance(0.5)) setTimeout(() => burst(L.good.filter((t) => !/\{/.test(t)), 0.2, 2000), 1500);
    }, delay);
  }
  // pretend subscribers: they come in as packs are opened, and each milestone unlocks something
  function addSubs(n) {
    n = Math.max(0, Math.round(n));
    if (!n) return;
    const before = st.subs;
    st.subs += n;
    if (st.on && !stage.hidden) {
      if (n <= 2) for (let i = 0; i < n; i++) setTimeout(() => line(`${who()} subscribed`, { cls: 'sys sub' }), i * 700);
      else line(`${n} new subs`, { cls: 'sys sub' });
      if (chance(0.5)) burst(L.subs, 0.6, 1500);
    }
    for (const u of UNLOCKS) {
      if (before < u.at && st.subs >= u.at) {
        if (u.table) st.table = u.table;
        setTimeout(() => {
          applyTable();
          if (!st.on || stage.hidden) return;
          banner('Unlocked!', u.name, `${u.at} subs`, 'win');
          line(`Unlocked at ${u.at} subs: ${u.note}`, { cls: 'sys tip' });
          burst(L.unlock, 3, 2500, { unlock: u.name }, { caps: true });
          confetti(70);
          play('tip');
        }, 1200);
      }
    }
    save(); hud();
  }
  function applyTable() { stage.dataset.table = st.table; }
  // chaos only: another pretend channel sends its whole audience over
  function raid() {
    const from = makeName(pick, chance);
    const n = Math.round(rnd(800, 9000));
    viewers += n;
    line(`${from} is raiding with ${n.toLocaleString('en-US')} viewers`, { cls: 'sys tip' });
    banner('Raid!', from, `${n.toLocaleString('en-US')} viewers`, 'win');
    confetti(60);
    play('tip');
    burst(L.hello, 2, 2500, {}, { caps: true });
    hud();
  }
  // the Homelands regular pipes up now and then, and chat answers back
  let homieTimer = null;
  function homie(pool = HOMIE.idle, delay = rnd(400, 1600)) {
    setTimeout(() => {
      if (!st.on || stage.hidden) return;
      say(pool, {}, { user: HOMIE.name });
      if (chance(0.55)) setTimeout(() => burst(HOMIE.replies, 0.25, 2500), rnd(700, 1800));
    }, delay);
  }
  // and tips far more than anyone else, always asking for Homelands or Fallen Empires
  function homieTip(delay = 0) {
    setTimeout(() => {
      if (!st.on || stage.hidden) return;
      tip(pick(HOMIE.tips), pick([1, 2, 3, 5, 5, 5, 10, 10, 19, 20, 25, 50]), HOMIE.name);
      if (chance(0.5)) setTimeout(() => burst(HOMIE.replies, 0.3, 2500), 1500);
    }, delay);
  }
  // the day the streamer finally opens Homelands or Fallen Empires
  function homieJoy(set) {
    const v = { set: set.short };
    const live = () => st.on && !stage.hidden;
    [300, 1300, 2500, 4100, 6200, 8600].forEach((d, i) => setTimeout(() => { if (live()) say(HOMIE.joy, v, { user: HOMIE.name, caps: i < 3 }); }, d));
    setTimeout(() => { if (live()) tip(pick(HOMIE.joyTips).replace(/\{set\}/g, set.short), pick([50, 100, 100, 250]), HOMIE.name); }, 3400);
    setTimeout(() => { if (live()) burst(HOMIE.joyChat, 1.2, 3000, v); }, 1800);
    setTimeout(() => { if (live()) confetti(40); }, 700);
  }
  function homieLoop() {
    clearTimeout(homieTimer);
    if (!st.on || stage.hidden) return;
    homieTimer = setTimeout(() => { if (chance(0.45)) homieTip(); else homie(HOMIE.idle, 0); homieLoop(); }, rnd(...S().homie));
  }

  // ---------- tips and the goal ----------
  const goal = () => GOALS[Math.min(st.goalIdx, GOALS.length - 1)];
  function tip(msg, amt, user = who()) {
    if (!st.on) return;
    amt = Math.max(1, Math.round(amt * S().tipAmt));
    line(`${user} tipped ${money(amt, false)}: ${msg}`, { cls: 'sys tip' });
    const el = document.createElement('div');
    el.className = 'fx-alert';
    // tips that land together stack down the screen instead of piling up
    const up = fx.querySelectorAll('.fx-alert');
    if (up.length >= 3) up[0].remove();
    el.style.marginTop = `${Math.min(up.length, 2) * 84}px`;
    el.innerHTML = `<b>${esc(user)}</b> tipped <b>${esc(money(amt, false))}</b><span>${esc(msg)}</span>`;
    fx.appendChild(el);
    setTimeout(() => el.remove(), 4300);
    play('tip');
    st.goalHave += amt;
    const g = goal();
    if (st.goalHave >= g.need) {
      st.goalHave -= g.need;
      setTimeout(() => {
        burst(L.goal, 5, 2000, { goal: g.name }, { caps: true });
        confetti(60);
        if (st.goalIdx < GOALS.length - 1) st.goalIdx++;
        else st.goalHave = 0;
        hud(); save();
      }, 900);
    }
    hud(); save();
  }
  function tips(pool, n, lo, hi, spread) {
    const count = some(n * S().tipN);
    for (let i = 0; i < count; i++) setTimeout(() => tip(pick(pool), Math.round(rnd(lo, hi))), 1200 + i * spread);
  }

  // ---------- hype train ----------
  function board() {
    const now = Date.now();
    train.level = now < train.until ? Math.min(5, train.level + 1) : 1;
    train.until = now + TRAIN_MS;
    if (train.level >= 2) setTimeout(() => burst(L.train, 3 + train.level, 2500, { level: train.level }, { caps: true }), 600);
  }

  // ---------- the overlay ----------
  function hud() {
    log.classList.toggle('fast', st.size === 'chaos');
    q('.st-viewers b').textContent = viewers.toLocaleString('en-US');
    panel.querySelectorAll('.st-size button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.size === st.size)));
    q('.st-sound').textContent = st.sound ? 'Sound on' : 'Sound off';
    q('.st-sound').setAttribute('aria-pressed', String(st.sound));
    const p = q('.st-pnl');
    p.classList.toggle('up', st.pnl >= 0);
    p.classList.toggle('down', st.pnl < 0);
    p.querySelector('b').textContent = `${st.pnl < 0 ? '−' : '+'}${money(Math.abs(st.pnl))}`;
    const h = st.hist.length > 1 ? st.hist : [0, ...st.hist];
    const mn = Math.min(...h, 0), mx = Math.max(...h, 0), span = mx - mn || 1;
    p.querySelector('polyline').setAttribute('points', h.map((v, i) => `${(i / (h.length - 1)) * 100},${22 - ((v - mn) / span) * 20}`).join(' '));
    const left = Math.max(0, train.until - Date.now());
    const tr = q('.st-train');
    tr.querySelector('b').textContent = left ? `Level ${train.level}` : 'Waiting';
    tr.querySelector('i').style.width = `${(left / TRAIN_MS) * 100}%`;
    tr.classList.toggle('hot', !!left && train.level >= 3);
    const g = goal();
    const gl = q('.st-goal');
    gl.querySelector('.st-k').textContent = `Goal: ${g.name}`;
    gl.querySelector('b').textContent = `${money(Math.floor(st.goalHave), false)} of ${money(g.need, false)}`;
    gl.querySelector('i').style.width = `${Math.min(100, (st.goalHave / g.need) * 100)}%`;
    const sb = q('.st-subs');
    const next = UNLOCKS.find((u) => st.subs < u.at);
    const prev = [...UNLOCKS].reverse().find((u) => st.subs >= u.at);
    sb.querySelector('b').textContent = st.subs.toLocaleString('en-US');
    sb.querySelector('em').textContent = next ? `next: ${next.name} at ${next.at}` : 'everything unlocked';
    sb.querySelector('i').style.width = next ? `${Math.min(100, ((st.subs - (prev ? prev.at : 0)) / (next.at - (prev ? prev.at : 0))) * 100)}%` : '100%';
    const tables = ['felt', ...UNLOCKS.filter((u) => u.table && st.subs >= u.at).map((u) => u.table)];
    const tl = sb.querySelector('.st-table');
    tl.hidden = tables.length < 2;
    const sel = tl.querySelector('select');
    if (sel.options.length !== tables.length) sel.innerHTML = tables.map((t) => `<option value="${t}">${esc(TABLES[t])}</option>`).join('');
    if (document.activeElement !== sel) sel.value = st.table;
    const gr = q('.st-grail');
    if (!gr.querySelector('select')) {
      gr.querySelector('b').textContent = st.grail.name;
      gr.querySelector('em').textContent = `${st.grail.since} ${st.grail.since === 1 ? 'pack' : 'packs'} since`;
    }
  }
  function startTicking() {
    clearInterval(tick);
    tick = setInterval(() => { if (st.on && !stage.hidden) hud(); }, 1000);
  }

  // ---------- screen effects ----------
  function confetti(n) {
    const count = reduce ? Math.min(20, n) : Math.min(700, Math.round(n * S().fx));
    const box = document.createElement('div');
    box.className = 'fx-confetti';
    for (let i = 0; i < count; i++) {
      const s = document.createElement('i');
      s.style.left = `${rnd(0, 100)}%`;
      s.style.background = pick(['#ffd54a', '#ff6b6b', '#6fd6ff', '#8be28b', '#ff8fd6', '#fff3c4', '#b18cff']);
      s.style.setProperty('--dx', `${rnd(-120, 120)}px`);
      s.style.setProperty('--r', `${rnd(-720, 720)}deg`);
      s.style.animationDuration = `${rnd(1.6, 3.2)}s`;
      s.style.animationDelay = `${rnd(0, 0.6)}s`;
      if (chance(0.4)) s.style.borderRadius = '50%';
      box.appendChild(s);
    }
    fx.appendChild(box);
    setTimeout(() => box.remove(), 4200);
  }
  function banner(top, name, sub, cls = '') {
    const el = document.createElement('div');
    el.className = `fx-banner ${cls}`;
    el.innerHTML = `<span class="fx-top">${esc(top)}</span>${name ? `<b>${esc(name)}</b>` : ''}${sub ? `<span class="fx-sub">${esc(sub)}</span>` : ''}`;
    fx.appendChild(el);
    setTimeout(() => el.remove(), 3400);
  }
  function flash(cls = '') {
    if (reduce) return;
    const el = document.createElement('div');
    el.className = `fx-flash ${cls}`;
    fx.appendChild(el);
    setTimeout(() => el.remove(), 1300);
  }
  function shake(strong) {
    if (reduce) return;
    inner.classList.remove('fx-shake', 'fx-shake2');
    void inner.offsetWidth;
    inner.classList.add(strong ? 'fx-shake2' : 'fx-shake');
    setTimeout(() => inner.classList.remove('fx-shake', 'fx-shake2'), 1100);
  }
  function bigHit(c, price, el, isGrail) {
    if (el) el.classList.add('st-hit');
    flash(isGrail ? 'gold' : '');
    if (isGrail || S().fx >= 0.8) shake(isGrail);
    if (st.size === 'chaos') chaosBlast(isGrail);
    confetti(isGrail ? 220 : 130);
    if (isGrail) setTimeout(() => confetti(160), 900);
    banner(isGrail ? 'Grail pulled!' : 'Huge pull!', c.n, price ? money(price) : '', isGrail ? 'grail' : '');
    try { onClip({ kind: isGrail ? 'grail' : 'hit', card: c, price, viewers, since: st.grail.since }); } catch { /* ignore */ }
    play(isGrail ? 'grail' : 'hit');
    viewers = Math.round(viewers * rnd(1.3, 1.6));
    addSubs((isGrail ? 8 : 3) * Math.sqrt(S().vol) * rnd(0.7, 1.3));
    burst(L.big, isGrail ? 22 : 15, 3500, { name: c.n.toUpperCase(), price: price ? money(price) : '' }, { caps: true, stretch: true });
    if (isGrail) burst(L.grail, 10, 3000, { name: c.n.toUpperCase(), since: st.grail.since }, { caps: true });
    tips(TIPS.big, isGrail ? 4 : 2, 10, isGrail ? 200 : 100, 1100);
    if (chance(0.5)) homie(HOMIE.hit, rnd(3000, 6000));
  }

  // chaos only: the effects keep coming in waves and the whole screen cycles colour
  function chaosBlast(isGrail) {
    const waves = isGrail ? 6 : 4;
    for (let i = 1; i <= waves; i++) {
      setTimeout(() => { flash(i % 2 ? 'gold' : ''); shake(true); confetti(80); }, i * 550);
    }
    if (!reduce) {
      inner.classList.remove('fx-chaos');
      void inner.offsetWidth;
      inner.classList.add('fx-chaos');
      setTimeout(() => inner.classList.remove('fx-chaos'), 3600);
    }
    setTimeout(() => banner(isGrail ? 'Chat has lost it' : 'Chat is melting', '', '', 'win'), 3600);
  }

  // ---------- polls ----------
  // chat votes on which set to open next; the winner opens when the vote ends, unless
  // you pick one yourself first
  function setPoll() {
    endPoll();
    if (!st.on || !onPick) return false;
    const sets = pickSets().slice();
    if (sets.length < 3) return false;
    const opts = [];
    while (opts.length < 3) { const x = sets.splice(Math.floor(Math.random() * sets.length), 1)[0]; opts.push(x); }
    const el = q('.st-poll');
    const votes = [0, 0, 0];
    const lean = [rnd(0.6, 1.4), rnd(0.6, 1.4), rnd(0.6, 1.4)];
    const hml = opts.findIndex((o) => o.code === 'hml' || o.code === 'fem');
    if (hml >= 0) lean[hml] += 0.5; // the Homelands regular campaigns
    const total = Math.max(6, Math.round(viewers * rnd(0.25, 0.5)));
    el.hidden = false;
    el.innerHTML = `<div class="st-pq">Chat poll: what should I open next?</div>${opts.map((o, i) => `<button type="button" class="st-opt" data-i="${i}"><span>${esc(o.short)}</span><b>0%</b><i></i></button>`).join('')}`;
    burst(TROLLS.vote, 4, 1800, { a: opts[0].short.toUpperCase(), b: opts[1].short.toUpperCase(), c: opts[2].short.toUpperCase() }, { caps: true });
    if (hml >= 0) homie(HOMIE.poll, rnd(800, 2000));
    const draw = () => {
      const t = votes.reduce((a, b) => a + b, 0) || 1;
      el.querySelectorAll('.st-opt').forEach((b, i) => { b.querySelector('b').textContent = `${Math.round((votes[i] / t) * 100)}%`; b.querySelector('i').style.width = `${(votes[i] / t) * 100}%`; });
    };
    let n = 0;
    const go = (i) => { endPoll(); burst(L.pollMore, 5, 1500, {}, { caps: true }); onPick(opts[i].code); };
    pollTimer = setInterval(() => {
      n++;
      const add = Math.round(total / 16 * rnd(0.6, 1.4));
      const lt = lean.reduce((a, b) => a + b, 0);
      for (let k = 0; k < add; k++) { let v = Math.random() * lt; let j = 0; while (j < 2 && v > lean[j]) { v -= lean[j]; j++; } votes[j]++; }
      draw();
      if (n >= 16) {
        clearInterval(pollTimer); pollTimer = null;
        const win = votes.indexOf(Math.max(...votes));
        const t = votes.reduce((a, b) => a + b, 0) || 1;
        el.querySelector('.st-pq').textContent = `Chat voted: ${opts[win].short}, ${Math.round((votes[win] / t) * 100)}%. Tap it to open.`;
        el.classList.add('done');
        el.querySelectorAll('.st-opt').forEach((b, i) => b.classList.toggle('win', i === win));
        burst(L.pollMore, 4, 1500, {}, { caps: true });
      }
    }, 500);
    el.querySelectorAll('.st-opt').forEach((btn) => btn.addEventListener('click', () => go(Number(btn.dataset.i))));
    return true;
  }
  function poll() {
    if (onPick && chance(0.5) && setPoll()) return;
    endPoll();
    if (!st.on) return;
    const el = q('.st-poll');
    let a = 0, b = 0;
    const total = Math.max(4, Math.round(viewers * rnd(0.25, 0.5)));
    const share = rnd(0.82, 0.97);
    el.hidden = false;
    if (chance(0.5)) homie(HOMIE.poll, rnd(1200, 3000));
    el.innerHTML = `<div class="st-pq">Chat poll: open another or stop?</div>
      <button type="button" class="st-opt" data-v="more"><span>Open another</span><b>0</b><i></i></button>
      <button type="button" class="st-opt" data-v="stop"><span>Stop</span><b>0</b><i></i></button>`;
    const draw = () => {
      const t = a + b || 1;
      const [o1, o2] = el.querySelectorAll('.st-opt');
      o1.querySelector('b').textContent = `${Math.round((a / t) * 100)}%`;
      o1.querySelector('i').style.width = `${(a / t) * 100}%`;
      o2.querySelector('b').textContent = `${Math.round((b / t) * 100)}%`;
      o2.querySelector('i').style.width = `${(b / t) * 100}%`;
    };
    let n = 0;
    pollTimer = setInterval(() => {
      n++;
      const add = Math.round(total / 16 * rnd(0.6, 1.4));
      const more = Math.round(add * share);
      a += more; b += add - more;
      draw();
      if (n >= 16) {
        clearInterval(pollTimer); pollTimer = null;
        el.querySelector('.st-pq').textContent = `Chat voted: open another, ${Math.round((a / (a + b)) * 100)}%`;
        el.classList.add('done');
        burst(L.pollMore, 4, 1500, {}, { caps: true });
      }
    }, 500);
    el.querySelectorAll('.st-opt').forEach((btn) => btn.addEventListener('click', () => {
      const more = btn.dataset.v === 'more';
      endPoll();
      if (more) { burst(L.pollMore, 5, 1500, {}, { caps: true }); onMore(); }
      else { burst(L.pollStop, 5, 1800, {}); play('boo'); }
    }));
  }
  function endPoll() {
    clearInterval(pollTimer); pollTimer = null;
    const el = q('.st-poll');
    el.hidden = true; el.innerHTML = ''; el.classList.remove('done');
  }

  // ---------- profit and loss ----------
  function book(value, cost) {
    const diff = Math.round((value - cost) * 100) / 100;
    st.pnl = Math.round((st.pnl + diff) * 100) / 100;
    st.hist.push(st.pnl);
    if (st.hist.length > 30) st.hist.shift();
    const d = q('.st-delta');
    d.textContent = `${diff < 0 ? '▼ −' : '▲ +'}${money(Math.abs(diff))}`;
    d.className = `st-delta ${diff < 0 ? 'down' : 'up'} pop`;
    let low = false;
    if (st.pnl < 0 && st.pnl < st.low) { st.low = st.pnl; low = true; }
    save(); hud();
    return { diff, low };
  }

  // ---------- grail ----------
  function pickGrail() {
    const gr = q('.st-grail');
    if (gr.querySelector('select')) return;
    const sel = document.createElement('select');
    sel.setAttribute('aria-label', 'Pick your grail card');
    sel.innerHTML = `<option>${esc(st.grail.name)}</option>`;
    gr.querySelector('b').replaceWith(sel);
    gr.querySelector('em').textContent = '';
    Promise.resolve(rares()).then((list) => {
      const names = [...new Set([st.grail.name, ...list])];
      sel.innerHTML = names.map((n) => `<option${n === st.grail.name ? ' selected' : ''}>${esc(n)}</option>`).join('');
    }).catch(() => {});
    const done = () => {
      if (!sel.isConnected) return;
      const name = sel.value;
      if (name && name !== st.grail.name) { st.grail = { name, since: 0 }; save(); line(`grail hunt: ${name}`, { cls: 'sys' }); burst(L.grailPick, 0.6, 1500); }
      const b = document.createElement('b');
      sel.replaceWith(b);
      hud();
    };
    sel.addEventListener('change', done);
    sel.addEventListener('blur', done);
    sel.focus();
  }

  // ---------- wiring ----------
  q('.st-sound').addEventListener('click', () => { st.sound = !st.sound; save(); hud(); });
  q('.st-reset').addEventListener('click', () => { st.pnl = 0; st.low = 0; st.hist = [0]; q('.st-delta').textContent = ''; save(); hud(); line('P&L reset. Fresh start, chat', { cls: 'sys' }); });
  q('.st-change').addEventListener('click', pickGrail);
  q('.st-table select').addEventListener('change', (e) => { if (TABLES[e.target.value]) { st.table = e.target.value; applyTable(); save(); line(`Table: ${TABLES[st.table]}`, { cls: 'sys' }); } });
  panel.querySelectorAll('.st-size button').forEach((b) => b.addEventListener('click', () => {
    const k = b.dataset.size;
    if (k === st.size) return;
    st.size = k; save();
    viewers = Math.round(rnd(...S().views));
    line(`Stream size: ${S().label}`, { cls: 'sys' });
    burst(L.hello, 1, 2000);
    if (k === 'chaos') { burst(L.hello, 1.5, 2500, {}, { caps: true, stretch: true }); confetti(80); }
    hud();
    idle();
    if (current) homieLoop();
    onChange();
  }));

  function apply() {
    applyTable();
    stage.classList.toggle('streaming', st.on);
    if (st.on) { hud(); startTicking(); idle(); } else { clearInterval(tick); clearTimeout(idleTimer); endPoll(); fx.innerHTML = ''; }
  }

  const api = {
    get on() { return st.on; },
    setOn(on) {
      st.on = !!on; save();
      if (st.on) { log.innerHTML = ''; line('Stream started', { cls: 'sys' }); burst(L.hello, 5, 2500); }
      apply();
      onChange();
    },
    get size() { return st.size; },
    setSize(k) { const b = panel.querySelector(`.st-size button[data-size="${k}"]`); if (b) b.click(); },
    // the stage was shown, or hidden
    visible() { if (st.on) apply(); },
    close() { endPoll(); clearTimeout(idleTimer); clearTimeout(homieTimer); clearTimeout(moodTimer); mood = 1; fx.innerHTML = ''; current = null; },
    opening({ set, kind, cost }) {
      endPoll();
      current = { set, kind, cost, grail: false, said: 0 };
      if (!st.on) return;
      idle();
      homieLoop();
      if (set.code === 'hml' || set.code === 'fem') homieJoy(set);
      if (chance(0.35)) homie(HOMIE.idle, rnd(1500, 4000));
      if (chance(0.3)) homieTip(rnd(5000, 9000));
      addSubs(some(rnd(0.2, 1.2) * Math.sqrt(S().vol)));
      if (chance(0.18)) remember(rnd(3500, 7000));
      if (chance(0.12)) setTimeout(sponsor, rnd(1500, 3500));
      if (kind === 'box') { burst(L.openBox, 6, 2500, { set: set.short }, { caps: true }); return; }
      board();
      setMood(2.2);
      burst(L.open, 4, 2000, { set: set.short }, { caps: true });
      packsSeen++;
      if (chance(0.5)) setTimeout(() => burst(L.grailMiss, 0.3, 1500, { name: st.grail.name, since: st.grail.since }), 2500);
      hud();
    },
    ripped() { if (st.on) { setMood(2.6); burst(L.rip, 5, 1500, {}, { caps: true }); } },
    card(c, el, next) {
      if (!current || !st.on) return;
      const cost = current.cost;
      if (c.rulebook) { if (chance(0.7)) burst(L.rulebook, 2, 1200); return; }
      if (current.resealed) { if (c.junk && chance(0.7)) burst(L.junk, 0.8, 1500, { name: c.n, set: current.set.short }); return; }
      const price = valueOf(c);
      const land = isBasicLand(c);
      const slot = c.slot || c.r;
      const nextRare = next && !next.rulebook && (next.slot || next.r) === 'rare' && slot !== 'rare';
      if (slot === 'rare') { setMood(3.2, 14000); burst(L.rareHit, 1.5, 1500, { name: c.n }); }
      else if (slot === 'uncommon') { setMood(1.6); burst(L.unc, 0.8, 1500, { name: c.n }); }
      else if (current.kind !== 'starter') setMood(0.5);
      // the rare is next: chat builds before the flip
      if (nextRare && current.kind !== 'starter') { setMood(2.4); setTimeout(() => { if (current && st.on) burst(L.rareUp, 2, 2500, {}, { caps: true }); }, 900); }
      if (c.n === st.grail.name) { current.grail = true; bigHit(c, price, el, true); return; }
      if (price >= BIG(cost)) { bigHit(c, price, el, false); return; }
      if (land && c.slot && c.slot !== 'common') { burst(L.landSlot, 5, 2000, { slot: c.slot.toUpperCase() }, { caps: true }); return; }
      if (c.r === 'rare' && !land && price < BAD(cost)) { burst(L.bad, 6, 2200, { name: c.n }, { caps: true }); play('boo'); if (chance(0.6)) homie(HOMIE.react); return; }
      if (!land && price >= GOOD(cost)) {
        if (el) el.classList.add('st-good');
        burst(L.good, 3, 1500, { name: c.n, price: money(price) });
        if (chance(0.25)) tips(TIPS.good, 1, 2, 25, 0);
        if (st.size === 'chaos') { confetti(25); flash(); }
        return;
      }
      if (land) { burst(L.land, slot === 'common' ? 0.2 : 0.5, 1500); return; }
      if (slot === 'common') burst(L.filler, 0.15, 1500);
    },
    // the opening is over: unseen holds any cards skipped past with Show all
    async done({ cards, unseen, cost }) {
      if (!current) return;
      const cur = current;
      if (st.on) {
        // a big hit or the grail hiding in the skipped cards still gets its moment
        const best = unseen.filter((c) => !c.rulebook).sort((x, y) => valueOf(y) - valueOf(x));
        const grail = unseen.find((c) => c.n === st.grail.name);
        if (grail) { cur.grail = true; bigHit(grail, valueOf(grail), null, true); await sleep(1500); }
        else if (best[0] && valueOf(best[0]) >= BIG(cost)) { bigHit(best[0], valueOf(best[0]), null, false); await sleep(1500); }
      }
      if (st.on) setMood(2, 12000);
      const value = cards.reduce((s, c) => s + valueOf(c), 0);
      st.grail.since = cur.grail ? 0 : st.grail.since + 1;
      const { diff, low } = book(value, cost);
      if (!st.on || current !== cur) return;
      const vars = { diff: money(Math.abs(diff)), cost: money(cost), value: money(value) };
      if (diff >= 0) {
        burst(L.win, 6, 2500, vars, { caps: true });
        banner('Profit', `+${money(diff)}`, '', 'win');
        confetti(50);
      } else if (-diff > cost * 0.4 && -diff > 20) {
        burst(L.bigLoss, 9, 3500, vars, { caps: true, stretch: true });
        if (chance(0.6)) homie(HOMIE.react, rnd(1500, 3500));
        banner('Oof', `−${money(-diff)}`, '', 'loss');
        if (chance(0.6)) tips(TIPS.loss, 1, 1, 20, 0);
      } else {
        burst(L.smallLoss, 4, 2000, vars);
      }
      if (low) {
        setTimeout(() => { burst(L.newLow, 4, 1500, {}, { caps: true }); banner('New low', `−${money(-st.pnl)}`, 'for the session', 'loss low'); play('trombone'); try { onClip({ kind: 'low', price: -st.pnl, viewers }); } catch { /* ignore */ } }, 1600);
      }
      if (!cur.grail && chance(0.4)) setTimeout(() => burst(L.grailMiss, 0.4, 1500, { name: st.grail.name, since: st.grail.since }), 3000);
      setTimeout(() => { if (current === cur) poll(); }, 2200);
    },
    // the first card shows the pack was resealed with junk
    resealed() {
      if (!current) return;
      current.resealed = true;
      if (!st.on) return;
      setMood(3.4, 15000);
      flash('');
      shake(true);
      banner('Resealed!', 'Someone swapped the cards', 'There is junk inside', 'loss');
      play('boo');
      burst(L.resealed, 12, 4000, { set: current.set.short }, { caps: true, stretch: true });
      setTimeout(() => { if (st.on) homie(HOMIE.react, 0); }, 2000);
      if (chance(0.5)) tips(TIPS.loss, 1, 2, 20, 0);
    },
    // the shop gave the money back for a resealed product
    refund(amount) {
      if (!st.on || stage.hidden) return;
      burst(L.refund, 5, 2500, { amount: money(amount) }, { caps: true });
      banner('Refund', `+${money(amount)}`, 'from the shop', 'win');
      confetti(40);
    },
    // a card on its way to grading goes "missing" (it is a joke), then turns up
    lost(name) {
      if (!st.on || stage.hidden) return;
      setMood(3, 9000);
      shake(true);
      play('boo');
      burst(L.lost, 12, 3500, { card: name }, { caps: true, stretch: true });
    },
    found(name) {
      if (!st.on || stage.hidden) return;
      burst(L.found, 8, 2500, { card: name }, { caps: true });
      confetti(30);
    },
    // the pack went on the scale before the rip
    weigh(w) {
      if (!st.on || stage.hidden) return;
      setMood(2.4, 8000);
      burst(L.weigh, 4, 1800, { grams: w.grams.toFixed(2) });
      const pool = { way: L.weighWay, heavy: L.weighHeavy, light: L.weighLight, normal: L.weighNormal }[w.verdict];
      setTimeout(() => { if (st.on && !stage.hidden) burst(pool, w.verdict === 'normal' ? 3 : 6, 2200, { grams: w.grams.toFixed(2) }, { caps: w.verdict !== 'normal' }); }, 1300);
    },
    // a factory error came out of the pack
    misprint(card, kind) {
      if (!st.on || stage.hidden) return;
      setMood(3.2, 12000);
      flash('gold');
      shake(false);
      banner('Misprint!', kind.name, card.n, 'grail');
      confetti(90);
      play('hit');
      addSubs(2 * Math.sqrt(S().vol));
      burst(L.misprint, 12, 3500, { kind: kind.name.toLowerCase(), name: card.n }, { caps: true, stretch: true });
    },
    // the day's market headline, when a pack is opened on a news day
    news(head) {
      if (!st.on || stage.hidden || !head) return;
      line(`Market news: ${head}`, { cls: 'sys' });
      burst(L.market, 2, 2500, { head });
    },
    // a delivery box arrived; customs may want a fee
    wish(name) { if (st.on && !stage.hidden) { setMood(3); burst(L.wish, 14, 3000, { name }, { caps: true }); play('hit'); } },
    mail() { if (st.on && !stage.hidden) burst(L.mail, 5, 2500, {}, { caps: true }); },
    customs(fee) { if (st.on && !stage.hidden) { burst(L.customs, 6, 2500, { fee: money(fee) }, { caps: true }); play('boo'); } },
    // chat for a moment outside the pack stage (grading, cracking, mail day, the seller's message).
    // It follows the stream switch and size, and app.js decides where it shows (the side panel).
    mini(box0, pool, n, ms, vars = {}, opts = {}) {
      if (!st.on || !box0 || !pool || !pool.length) return;
      const box = miniTarget(box0);
      if (!box) return;
      const count = Math.max(1, Math.round(n * Math.sqrt(S().vol / 10) * rnd(0.8, 1.3)));
      for (let i = 0; i < count; i++) {
        setTimeout(() => {
          if (!box.isConnected) return;
          let raw = '';
          for (let k = 0; k < 6; k++) { raw = pick(pool); if (!(raw.match(/\{(\w+)\}/g) || []).some((b) => vars[b.slice(1, -1)] == null && b !== '{user}')) break; raw = ''; }
          if (!raw) return;
          let text = fill(raw, { user: pick(crowd), ...vars });
          if (opts.caps && chance(0.3)) text = text.toUpperCase();
          if (chance(0.15)) text += pick(SUFFIX);
          const user = pick(crowd);
          const el = document.createElement('div');
          el.className = 'mc-msg';
          el.innerHTML = `<b style="color:${COLORS[hash(user) % COLORS.length]}">${esc(user)}</b> <span>${rich(text)}</span>`;
          box.appendChild(el);
          const cap = box === log ? 140 : 40;
          while (box.children.length > cap) box.firstChild.remove();
          box.scrollTop = box.scrollHeight;
        }, i === 0 ? rnd(0, 300) : rnd(0, ms));
      }
    },
    // any pool, when the stream is on screen
    chat(pool, n, ms, vars = {}, opts = {}) { if (st.on && !stage.hidden && pool) burst(pool, n, ms, vars, opts); },
    get subs() { return st.subs; },
    troll,
    sponsor,
    setPoll,
    say(text, user) { line(text, { user }); },
    addSubs,
    // a box's last packs opened all at once
    bulk(packs, costEach) {
      if (!packs.length) return;
      const all = packs.flat().filter((c) => !c.rulebook);
      const value = all.reduce((s, c) => s + valueOf(c), 0);
      const grail = all.find((c) => c.n === st.grail.name);
      st.grail.since = grail ? 0 : st.grail.since + packs.length;
      const { diff, low } = book(value, costEach * packs.length);
      if (!st.on) return;
      const best = all.slice().sort((x, y) => valueOf(y) - valueOf(x))[0];
      if (grail) bigHit(grail, valueOf(grail), null, true);
      else if (best && valueOf(best) >= BIG(costEach)) bigHit(best, valueOf(best), null, false);
      setTimeout(() => {
        const vars = { diff: money(Math.abs(diff)), cost: money(costEach * packs.length), value: money(value) };
        burst(diff >= 0 ? L.win : L.bigLoss, 7, 3000, vars, { caps: true });
        if (low) { banner('New low', `−${money(-st.pnl)}`, 'for the session', 'loss low'); play('trombone'); }
      }, 1500);
    },
  };
  apply();
  return api;
}
