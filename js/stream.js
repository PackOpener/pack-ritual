// Streamer mode: a pretend live stream around the opening stage. A fake chat reacts to
// every pull, big hits set off screen effects, fake viewers tip toward a goal, a hype
// train builds as you open back to back, a ticker keeps the session's profit and loss,
// chat votes after every opening, and a counter tracks packs since your grail card.
// Everything here is made up for fun: no real people, money or messages.

const KEY = 'packritual:stream:v1';
const TRAIN_MS = 150000;

const NAMES = [
  'ManaBurnMike', 'SwampDweller42', 'tapped_out_tina', 'GoblinGrinder', 'lotus_dreamer', 'OldSchoolOtis',
  'IslandEnjoyer', 'fizzle_queen', 'deckmaster_dan', 'ShuffleSally', 'dual_land_dana', 'PlainsPilgrim',
  'TopdeckTom', 'binder_brain', 'PackSniffer', 'MulliganMo', 'cardboard_cathy', 'RulebookRory',
  'serra_simp', 'ForestFloor99', 'wrapper_smeller', 'sleeve_it_steve', 'counterspell_cal', 'BoltTheBird',
  'scry2_sam', 'mountain_mel', 'TheRealMoxFox', 'ancestral_andy', 'goldborder_gus', 'pack_fresh_pia',
  'llanowar_lou', 'darkritual_dee', 'unsleeved_ursula', 'CraterCrusher', 'wheel_of_wendy', 'shivan_shane',
];
const COLORS = ['#ff8080', '#ffb35c', '#ffe066', '#8be28b', '#6fd6ff', '#a89bff', '#ff8fd6', '#5fe3c0', '#f5b3a3', '#c3e88d', '#9fc5ff', '#ffd29a'];

const L = {
  hello: ['stream is live!!', 'hiii', 'first', 'we are SO back', 'pack opening stream lets gooo', 'got here just in time', 'hi chat hi streamer'],
  idle: ['rip it already', 'chat is this real', 'hydrate', 'the smell of 1993 cardboard', 'w stream', 'who else is here from the clip', 'pls be a lotus', 'sleeve everything', 'streamer is going to pull a land', 'my wallet hurts just watching', 'imagine buying these at a corner store in 1993', 'lurking', 'this is my therapy', 'chat be nice', 'slow roll it', 'hi from the night shift', 'how is this legal', 'the old border hits different', 'do it for the binder', 'one more pack', 'certified cardboard moment', 'I can hear the wrapper through my screen', 'my dad had these and threw them out', 'notifications on for this'],
  open: ['OPEN IT', 'no way we are opening {set}', 'here we go chat', '{set}?? at this price??', 'the wrapper alone costs more than my car', 'rip it rip it rip it', 'slow roll pls', 'chat pray', 'GOOD LUCK'],
  openBox: ['A WHOLE {set} BOX', 'no way, a full box', 'chat they bought the box', 'the box is worth more than my house', '36 packs of pure stress', 'BOX STREAM BOX STREAM'],
  rip: ['ITS HAPPENING', 'careful with the rip!!', 'here we gooo', 'the sound of that tear', 'my heart', 'OMG OMG', 'I cannot watch'],
  land: ['land.', 'LAND GO', 'another land lol', 'basic land enjoyer', 'that is a land', 'land, nice, very rare', 'next'],
  landSlot: ['A LAND IN THE {slot} SLOT', 'a basic as the {slot} LMAO', 'the {slot} slot was a LAND', 'print sheets said no', 'that slot was robbed'],
  filler: ['next', 'ok', 'filler', 'skip', 'mid', 'cute', 'that one is fine', 'I like the art on that one', 'sleeve it anyway'],
  rulebook: ['THE RULEBOOK', 'rulebook pull, very rare', 'read it on stream', 'best card in the deck honestly', 'rulebook is the real hit'],
  good: ['ooh', 'that is a nice one', '{name}!!', 'W', 'sleeve that', '{price} card lets go', 'GOOD PULL', 'not bad at all', 'into the toploader', 'chat that is money'],
  big: ['NO WAY', '{name}!!!!!', 'CLIP IT', 'HOLY', 'chat we are rich', 'SLEEVE IT SLEEVE IT', 'the hands are shaking', '{price} OMG', 'I am literally crying', 'GG', 'mods pin this', 'TOPLOADER NOW', 'SCREAMING', 'LETS GOOOOO', 'I KNEW IT', 'HUGE', 'my jaw is on the floor', 'BIG HIT BIG HIT', 'do not touch it with your bare hands', 'insane pull', 'GRADE IT'],
  bad: ['boo', 'BOOOO', 'unlucky', '{name} lol', 'bulk rare', 'rip', 'worst rare in the set', 'refund', 'booooooo', 'that rare is a coaster', 'L rare', 'chat we tried', 'pain'],
  win: ['PROFIT', 'W PACK', 'up {diff}', 'streamer won??', 'do another one', 'printing money', 'the pack paid for itself', 'GREEN NUMBERS'],
  smallLoss: ['close enough', 'it is about the experience', 'small L', 'down {diff}, could be worse', 'cardboard is cardboard', 'the next one is the one'],
  bigLoss: ['LMAOOO', 'down {diff}', 'the wallet just left the stream', 'chat the streamer is not okay', 'paid {cost} for {value} of cardboard', 'the house always wins', 'just one more pack', 'it is an investment, trust', 'F', 'F in the chat', 'that pack was a robbery', '{diff} for the vibes', 'HAHAHAHA', 'I am crying laughing', 'look at that face', 'emotional damage', 'and they would do it again', 'financial advisor has left the chat', 'the wrapper was the best part'],
  newLow: ['NEW LOW', 'chart only goes down', 'the graph is a ski slope', 'stonks', 'buy the dip, open another'],
  grail: ['THE GRAIL', '{name}!!!!!!!!', 'THEY ACTUALLY DID IT', 'after {since} packs', 'I AM SHAKING', 'HISTORY', 'CLIP CLIP CLIP', 'framed forever', 'grail hunt is OVER', 'I was here'],
  grailMiss: ['no {name} again', '{since} packs and still no {name}', 'the {name} is out there', 'next pack is the {name} pack', '{name} hunt continues'],
  train: ['HYPE TRAIN LEVEL {level}', 'choo choo', 'all aboard', 'the train is not stopping', 'HYPE TRAIN', 'level {level} lets go'],
  goal: ['GOAL MET', 'we did it chat', 'goal smashed', 'chat funded the {goal}'],
  pollMore: ['OPEN ANOTHER', 'another one', 'chat has spoken', 'democracy wins', 'one more', 'the people want more'],
  pollStop: ['NOOOO', 'boo, open another', 'coward', 'fine, take a break', 'streamer will be back'],
};
const TIPS = {
  idle: ['love the stream', 'for the sleeves fund', 'buy yourself a toploader', 'hello from the lurkers', 'for the pack fund', 'keep ripping'],
  big: ['THAT PULL', 'take my money', 'I had to after that', 'for the toploader', 'deserved', 'frame it', 'grade that immediately'],
  loss: ['for the therapy', 'you need this more than me', 'rent money, sorry', 'a small consolation', 'for the next pack, you will get it', 'for your wallet'],
  good: ['nice pull', 'clean hit', 'enjoy'],
};
const GOALS = [
  { name: 'new sleeves', need: 250 }, { name: 'a toploader for every rare', need: 500 }, { name: 'a fireproof card safe', need: 1000 },
  { name: 'a graded slab', need: 2500 }, { name: 'a second binder', need: 5000 }, { name: 'a sealed box of our own', need: 10000 },
];

const pick = (a) => a[Math.floor(Math.random() * a.length)];
const rnd = (a, b) => a + Math.random() * (b - a);
const chance = (p) => Math.random() < p;
const fill = (s, v) => s.replace(/\{(\w+)\}/g, (_, k) => (v[k] != null ? v[k] : ''));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// what counts as a hit grows with the pack's price, up to a cap, so a $500 card
// still gets chat going in a $30,000 Alpha pack
const BIG = (cost) => Math.max(100, Math.min(cost * 0.15, 300));
const GOOD = (cost) => Math.max(15, Math.min(cost * 0.03, 60));
const BAD = (cost) => Math.max(3, Math.min(cost * 0.01, 150));

export function createStream({ stage, inner, store, money, esc, valueOf, isBasicLand, rares, onMore }) {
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
  };
  const save = () => { try { store.setItem(KEY, JSON.stringify({ on: st.on, sound: st.sound, pnl: st.pnl, low: st.low, hist: st.hist, goalIdx: st.goalIdx, goalHave: st.goalHave, grail: st.grail })); } catch { /* ignore */ } };
  const reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  let viewers = Math.round(rnd(900, 2400));
  let train = { level: 0, until: 0 };
  let idleTimer = null, tick = null, pollTimer = null;
  let current = null; // the opening on screen

  // ---------- DOM ----------
  const panel = document.createElement('aside');
  panel.className = 'stream';
  panel.setAttribute('aria-label', 'Pretend live stream');
  panel.innerHTML = `
    <div class="st-head"><span class="st-live">Live</span><span class="st-viewers"></span>
      <button type="button" class="st-mini st-sound"></button></div>
    <div class="st-hud">
      <div class="st-item st-pnl"><span class="st-k">Session P&amp;L</span><b></b><i class="st-delta"></i><svg class="st-spark" viewBox="0 0 100 24" preserveAspectRatio="none" aria-hidden="true"><polyline points=""/></svg><button type="button" class="st-mini st-reset">Reset</button></div>
      <div class="st-item st-train"><span class="st-k">Hype train</span><b></b><span class="st-bar"><i></i></span></div>
      <div class="st-item st-goal"><span class="st-k"></span><b></b><span class="st-bar"><i></i></span></div>
      <div class="st-item st-grail"><span class="st-k">Grail hunt</span><b></b><em></em><button type="button" class="st-mini st-change">Change</button></div>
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
  function line(text, { user = pick(NAMES), cls = '' } = {}) {
    if (!st.on) return;
    const el = document.createElement('div');
    el.className = `st-msg ${cls}`;
    const color = COLORS[NAMES.indexOf(user) % COLORS.length] || pick(COLORS);
    el.innerHTML = cls.includes('sys') ? `<span>${esc(text)}</span>` : `<b style="color:${color}">${esc(user)}</b> <span>${esc(text)}</span>`;
    log.appendChild(el);
    while (log.children.length > 70) log.firstChild.remove();
    log.scrollTop = log.scrollHeight;
  }
  // a run of messages spread over a few seconds, like a chat catching up
  function burst(pool, n, ms, vars = {}, opts = {}) {
    for (let i = 0; i < n; i++) {
      const t = (i === 0 ? 0 : rnd(0, ms));
      setTimeout(() => {
        let s = fill(pick(pool), vars);
        if (opts.caps && chance(0.35)) s = s.toUpperCase();
        if (opts.stretch && chance(0.3)) s = s.replace(/([AOE])\b/, '$1$1$1$1');
        line(s);
      }, t);
    }
  }
  const speed = () => 1 + 0.45 * Math.max(0, train.level - 1);
  function idle() {
    clearTimeout(idleTimer);
    if (!st.on || stage.hidden) return;
    idleTimer = setTimeout(() => {
      if (!st.on || stage.hidden) return;
      line(pick(L.idle));
      viewers = Math.max(300, Math.round(viewers * rnd(0.985, 1.02)));
      if (chance(0.025)) tip(pick(TIPS.idle), Math.round(rnd(1, 10)));
      idle();
    }, rnd(1800, 4200) / speed());
  }

  // ---------- tips and the goal ----------
  const goal = () => GOALS[Math.min(st.goalIdx, GOALS.length - 1)];
  function tip(msg, amt) {
    if (!st.on) return;
    const user = pick(NAMES);
    line(`${user} tipped $${amt}: ${msg}`, { cls: 'sys tip' });
    const el = document.createElement('div');
    el.className = 'fx-alert';
    el.innerHTML = `<b>${esc(user)}</b> tipped <b>$${amt}</b><span>${esc(msg)}</span>`;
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
    for (let i = 0; i < n; i++) setTimeout(() => tip(pick(pool), Math.round(rnd(lo, hi))), 1200 + i * spread);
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
    q('.st-viewers').textContent = `${viewers.toLocaleString('en-US')} watching`;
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
    gl.querySelector('b').textContent = `$${Math.floor(st.goalHave).toLocaleString('en-US')} of $${g.need.toLocaleString('en-US')}`;
    gl.querySelector('i').style.width = `${Math.min(100, (st.goalHave / g.need) * 100)}%`;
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
    const count = reduce ? Math.min(20, n) : n;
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
    shake(isGrail);
    confetti(isGrail ? 220 : 130);
    if (isGrail) setTimeout(() => confetti(160), 900);
    banner(isGrail ? 'Grail pulled!' : 'Huge pull!', c.n, price ? money(price) : '', isGrail ? 'grail' : '');
    play(isGrail ? 'grail' : 'hit');
    viewers = Math.round(viewers * rnd(1.3, 1.6));
    burst(L.big, isGrail ? 22 : 15, 3500, { name: c.n.toUpperCase(), price: price ? money(price) : '' }, { caps: true, stretch: true });
    if (isGrail) burst(L.grail, 10, 3000, { name: c.n.toUpperCase(), since: st.grail.since }, { caps: true });
    tips(TIPS.big, isGrail ? 4 : 2, 10, isGrail ? 200 : 100, 1100);
  }

  // ---------- polls ----------
  function poll() {
    endPoll();
    if (!st.on) return;
    const el = q('.st-poll');
    let a = 0, b = 0;
    const total = Math.round(rnd(250, 900));
    const share = rnd(0.82, 0.97);
    el.hidden = false;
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
      if (name && name !== st.grail.name) { st.grail = { name, since: 0 }; save(); line(`grail hunt: ${name}`, { cls: 'sys' }); burst(['good luck', 'it is in the next pack', 'manifesting', 'the hunt begins'], 3, 1500); }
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

  function apply() {
    stage.classList.toggle('streaming', st.on);
    if (st.on) { hud(); startTicking(); idle(); } else { clearInterval(tick); clearTimeout(idleTimer); endPoll(); fx.innerHTML = ''; }
  }

  const api = {
    get on() { return st.on; },
    setOn(on) {
      st.on = !!on; save();
      if (st.on) { log.innerHTML = ''; line('Stream started', { cls: 'sys' }); burst(L.hello, 5, 2500); }
      apply();
    },
    // the stage was shown, or hidden
    visible() { if (st.on) apply(); },
    close() { endPoll(); clearTimeout(idleTimer); fx.innerHTML = ''; current = null; },
    opening({ set, kind, cost }) {
      endPoll();
      current = { set, kind, cost, grail: false, said: 0 };
      if (!st.on) return;
      idle();
      if (kind === 'box') { burst(L.openBox, 6, 2500, { set: set.short }, { caps: true }); return; }
      board();
      burst(L.open, 4, 2000, { set: set.short }, { caps: true });
      if (chance(0.5)) setTimeout(() => line(fill(pick(L.grailMiss), { name: st.grail.name, since: st.grail.since })), 2500);
      hud();
    },
    ripped() { if (st.on) burst(L.rip, 4, 1500, {}, { caps: true }); },
    card(c, el) {
      if (!current || !st.on) return;
      const cost = current.cost;
      if (c.rulebook) { if (chance(0.7)) burst(L.rulebook, 2, 1200); return; }
      const price = valueOf(c);
      const land = isBasicLand(c);
      if (c.n === st.grail.name) { current.grail = true; bigHit(c, price, el, true); return; }
      if (price >= BIG(cost)) { bigHit(c, price, el, false); return; }
      if (land && c.slot && c.slot !== 'common') { burst(L.landSlot, 5, 2000, { slot: c.slot.toUpperCase() }, { caps: true }); return; }
      if (c.r === 'rare' && !land && price < BAD(cost)) { burst(L.bad, 6, 2200, { name: c.n }, { caps: true }); play('boo'); return; }
      if (!land && price >= GOOD(cost)) {
        if (el) el.classList.add('st-good');
        burst(L.good, 3, 1500, { name: c.n, price: money(price) });
        if (chance(0.25)) tips(TIPS.good, 1, 2, 25, 0);
        return;
      }
      if (land) { if (chance(0.5)) line(pick(L.land)); return; }
      if (chance(0.25)) line(pick(L.filler));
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
        banner('Oof', `−${money(-diff)}`, '', 'loss');
        if (chance(0.6)) tips(TIPS.loss, 1, 1, 20, 0);
      } else {
        burst(L.smallLoss, 4, 2000, vars);
      }
      if (low) {
        setTimeout(() => { burst(L.newLow, 4, 1500, {}, { caps: true }); banner('New low', `−${money(-st.pnl)}`, 'for the session', 'loss low'); play('trombone'); }, 1600);
      }
      if (!cur.grail && chance(0.4)) setTimeout(() => line(fill(pick(L.grailMiss), { name: st.grail.name, since: st.grail.since })), 3000);
      setTimeout(() => { if (current === cur) poll(); }, 2200);
    },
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
