/* =========================================================
   WHERE IS BRYSA MELBEY?  —  Game engine
   ========================================================= */
(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const stage = $('#stage'), root = $('#root'), corner = $('#corner'), irisEl = $('#iris');
const IMG = n => `assets/img/${n}.jpg`;
const wait = ms => new Promise(r => setTimeout(r, ms));
const rnd = a => a[Math.floor(Math.random() * a.length)];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const CITY = Object.fromEntries(CITIES.map(c => [c.id, c]));
const DET = Object.fromEntries(DETECTIVES.map(d => [d.id, d]));
const ALIAS = Object.fromEntries(ALIASES.map(a => [a.id, a]));
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday', 'Monday'];
const sfx = (n, ...a) => SFX.sfx(n, ...a);

/* ---------- stage scaling ---------- */
function fit() { const s = Math.min(innerWidth / 1600, innerHeight / 900); stage.style.transform = `scale(${s})`; }
addEventListener('resize', fit); fit();

/* ---------- persistence ---------- */
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } },
};
const profiles = () => store.get('wibm_profiles', {});
function rankOf(solved) { let r = 0; RANKS.forEach((k, i) => { if (solved >= k.need) r = i; }); return r; }

/* ---------- global state ---------- */
let KEYS = {};
let loops = [];
let G = { det: null, C: null, lastFame: null };
let busy = false;

addEventListener('keydown', e => {
  if (e.repeat && !['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) return;
  if ((e.key === 'm' || e.key === 'M') && !KEYS.__noM) { toggleMute(); return; }
  const h = KEYS[e.key] || KEYS[e.key.toLowerCase()] || KEYS['*'];
  if (typeof h === 'function') { e.preventDefault(); h(e); }
});
function stopLoops() { loops.forEach(l => l.stop = true); loops = []; }
function loop(fn) { const L = { stop: false }; loops.push(L); let last = performance.now(); const f = t => { if (L.stop) return; const dt = Math.min(0.05, (t - last) / 1000); last = t; fn(dt, t / 1000); requestAnimationFrame(f); }; requestAnimationFrame(f); return L; }
function screen(id, html) { stopLoops(); SFX.hush(); typer.cancel(); root.innerHTML = `<div class="screen" id="${id}">${html}</div>`; return $('#' + id); }

/* ---------- iris transition ---------- */
async function iris(fn) {
  irisEl.innerHTML = `<div class="irisgem">${ART.gem(90)}</div>`;
  irisEl.className = 'closing'; sfx('whoosh', 0.6); await wait(520);
  await fn(); await wait(80);
  irisEl.className = 'opening'; await wait(620); irisEl.className = ''; irisEl.innerHTML = '';
}

/* ---------- typewriter ---------- */
const typer = {
  job: null,
  cancel() { if (this.job) { this.job.cancelled = true; this.job.res && this.job.res(); this.job = null; } },
  finish() { if (this.job) { this.job.skip = true; } },
  run(el, html, speed = 22) {
    this.cancel();
    return new Promise(res => {
      const job = { cancelled: false, skip: false, res }; this.job = job;
      const toks = html.match(/<[^>]+>|&[a-z#0-9]+;|[\s\S]/g) || [];
      let i = 0, out = '', n = 0;
      const step = () => {
        if (job.cancelled) return;
        if (job.skip) { el.innerHTML = html; this.job = null; return res(); }
        let c = 0;
        while (i < toks.length && c < 1) { const t = toks[i++]; out += t; if (t[0] !== '<') c++; }
        el.innerHTML = out + '<span style="opacity:.6">\u258d</span>';
        if (++n % 2 === 0) sfx('type');
        if (i >= toks.length) { el.innerHTML = html; this.job = null; return res(); }
        const ch = toks[i - 1]; setTimeout(step, /[.!?]/.test(ch) ? speed * 6 : /[,;:]/.test(ch) ? speed * 3 : speed);
      };
      step();
    });
  },
};

/* ---------- corner controls ---------- */
function renderCorner() {
  corner.innerHTML = `<button id="cMute" title="Mute (M)">${SFX.S.muted ? ART.ICONS.mute : ART.ICONS.sound}</button><button id="cSet" title="Settings">${ART.ICONS.gear}</button>`;
  $('#cMute').onclick = () => toggleMute();
  $('#cSet').onclick = () => { sfx('click'); openSettings(); };
}
function toggleMute() { SFX.init(); SFX.toggleMute(); renderCorner(); toast(SFX.S.muted ? 'Sound off' : 'Sound on'); }
function toast(t, ms = 1600) { const d = document.createElement('div'); d.className = 'toast'; d.innerHTML = t; stage.appendChild(d); setTimeout(() => d.remove(), ms); }

function openSettings() {
  if ($('.overlay.settings')) return;
  const prevKeys = KEYS;
  const ov = document.createElement('div'); ov.className = 'overlay settings';
  ov.innerHTML = `<div class="modal panel"><h2>Settings</h2>
    <div class="slider"><label>Master</label><input type="range" min="0" max="1" step="0.05" id="sMaster" value="${SFX.S.master}"></div>
    <div class="slider"><label>Music</label><input type="range" min="0" max="1" step="0.05" id="sMusic" value="${SFX.S.music}"></div>
    <div class="slider"><label>Sound FX</label><input type="range" min="0" max="1" step="0.05" id="sSfx" value="${SFX.S.sfx}"></div>
    <div class="toggle"><span>Chief's voice (speech)</span><button class="btn small" id="sVoice">${SFX.S.voice ? 'ON' : 'OFF'}</button></div>
    <div class="toggle"><span>Mute everything <span class="key">M</span></span><button class="btn small" id="sMute">${SFX.S.muted ? 'MUTED' : 'SOUND ON'}</button></div>
    <div class="toggle"><span>Hall of Fame</span><button class="btn small red" id="sReset">Reset scores</button></div>
    <div class="row"><button class="btn gold" id="sClose">Done</button></div></div>`;
  stage.appendChild(ov);
  const close = () => { ov.remove(); KEYS = prevKeys; sfx('click'); };
  $('#sMaster', ov).oninput = e => SFX.setVol('master', +e.target.value);
  $('#sMusic', ov).oninput = e => SFX.setVol('music', +e.target.value);
  $('#sSfx', ov).oninput = e => { SFX.setVol('sfx', +e.target.value); sfx('ding'); };
  $('#sVoice', ov).onclick = e => { SFX.setVoice(!SFX.S.voice); e.target.textContent = SFX.S.voice ? 'ON' : 'OFF'; sfx('click'); };
  $('#sMute', ov).onclick = e => { toggleMute(); e.target.textContent = SFX.S.muted ? 'MUTED' : 'SOUND ON'; };
  let armed = false;
  $('#sReset', ov).onclick = e => { if (!armed) { armed = true; e.target.textContent = 'Click again to confirm'; return; } store.set('wibm_fame', []); e.target.textContent = 'Scores cleared'; sfx('stamp'); };
  $('#sClose', ov).onclick = close;
  ov.addEventListener('click', e => { if (e.target === ov) close(); });
  KEYS = { Escape: close, Enter: close };
}

/* ---------- preload ---------- */
function preload(onProg) {
  const names = new Set(['title_keyart', 'hq', 'gem', 'crime_scene', 'arrest', 'escape', 'chief', 'city_greatwall']);
  CITIES.forEach(c => names.add(c.img)); DETECTIVES.forEach(d => names.add(d.img)); Object.values(WITNESSES).forEach(w => names.add(w.img));
  const list = [...names]; let done = 0;
  return Promise.all(list.map(n => new Promise(r => { const im = new Image(); im.onload = im.onerror = () => { done++; onProg(done / list.length); r(); }; im.src = IMG(n); })));
}

/* =========================================================
   BOOT
   ========================================================= */
function boot() {
  const el = screen('boot', `${ART.gem(220)}
    <div class="h-display" style="font-size:56px;text-align:center;line-height:1.1">WHERE IS<br><span style="color:#ff4d6a;text-shadow:0 4px 0 #3a0010,0 0 24px rgba(255,60,90,.55)">BRYSA</span> <span style="color:#2ee88a;text-shadow:0 4px 0 #002a14,0 0 24px rgba(40,255,140,.5)">MELBEY?</span></div>
    <div class="agency">${AGENCY.short} AGENCY \u2022 CASE FILES</div>
    <div class="press" id="press">Loading case files\u2026 0%</div>
    <div class="note">Best with sound on \uD83C\uDFA7 \u2022 Mouse or keyboard \u2022 Press <span class="key">M</span> to mute</div>`);
  let ready = false;
  preload(p => { const e = $('#press'); if (e) e.textContent = `Loading case files\u2026 ${Math.round(p * 100)}%`; }).then(() => { ready = true; const e = $('#press'); if (e) e.textContent = 'Click or press any key to begin'; });
  const go = () => { if (!ready || busy) return; busy = true; SFX.init(); sfx('gem'); renderCorner(); iris(() => { busy = false; title(); }); };
  el.onclick = go; KEYS = { '*': go };
}

/* =========================================================
   TITLE
   ========================================================= */
function title() {
  const el = screen('title', `
    <div class="bg kenburns" style="background-image:url(${IMG('title_keyart')})"><div class="glint" style="left:59.3%;top:25.6%"><i></i><i></i><i></i><i></i></div></div>
    <canvas class="fx" width="1600" height="900"></canvas>
    <div class="shade"></div>
    <div class="logo"><div class="where">WHERE IS</div>
      <div class="name"><span data-t="BRYSA">BRYSA</span><span data-t="MELBEY?">MELBEY?</span></div>
      <div class="md">\u2014 Brysa Melbey, M.D. has stolen the Garnet Emerald \u2014</div></div>
    <div class="menu">
      <button class="btn" data-a="new">\uD83D\uDD0D&nbsp; New Case</button>
      <button class="btn" data-a="fame">\uD83C\uDFC6&nbsp; Hall of Fame</button>
      <button class="btn" data-a="how">\u2753&nbsp; How to Play</button>
      <button class="btn" data-a="set">\u2699\uFE0F&nbsp; Settings</button>
    </div>
    <div class="title-foot">A ${AGENCY.short} AGENCY MYSTERY \u2022 ${AGENCY.long.toUpperCase()}</div>`);
  SFX.play('title');
  const btns = $$('.menu .btn', el); let f = 0;
  const act = a => { sfx('click'); if (a === 'new') iris(selectDetective); else if (a === 'fame') iris(() => fame()); else if (a === 'how') iris(howTo); else openSettings(); };
  const setF = i => { f = (i + btns.length) % btns.length; btns.forEach((b, j) => b.classList.toggle('focus', j === f)); };
  btns.forEach((b, i) => { b.onclick = () => act(b.dataset.a); b.onmouseenter = () => { sfx('hover'); setF(i); }; });
  KEYS = { ArrowDown: () => { setF(f + 1); sfx('hover'); }, ArrowUp: () => { setF(f - 1); sfx('hover'); }, Enter: () => act(btns[f].dataset.a), ' ': () => act(btns[f].dataset.a) };
  setF(0);
  const cv = $('canvas', el), cx = cv.getContext('2d');
  const drops = Array.from({ length: 140 }, () => ({ x: Math.random() * 1700, y: Math.random() * 900, v: 600 + Math.random() * 500, l: 10 + Math.random() * 18 }));
  const motes = Array.from({ length: 40 }, () => ({ x: 900 + Math.random() * 300, y: 150 + Math.random() * 200, vx: (Math.random() - .5) * 20, vy: -10 - Math.random() * 20, r: 1 + Math.random() * 2.5, c: Math.random() < .5 ? '255,70,100' : '60,255,150', a: Math.random() }));
  loop((dt) => {
    cx.clearRect(0, 0, 1600, 900);
    cx.strokeStyle = 'rgba(170,200,255,.25)'; cx.lineWidth = 1.2; cx.beginPath();
    drops.forEach(d => { d.y += d.v * dt; d.x -= d.v * dt * 0.18; if (d.y > 900) { d.y = -20; d.x = Math.random() * 1700; } cx.moveTo(d.x, d.y); cx.lineTo(d.x + d.l * 0.18, d.y - d.l); });
    cx.stroke();
    motes.forEach(m => { m.x += m.vx * dt; m.y += m.vy * dt; m.a += dt * 0.4; if (m.a > 1 || m.y < 60) { m.x = 900 + Math.random() * 300; m.y = 200 + Math.random() * 150; m.a = 0; }
      const al = Math.sin(m.a * Math.PI); cx.fillStyle = `rgba(${m.c},${al * 0.8})`; cx.shadowColor = `rgba(${m.c},1)`; cx.shadowBlur = 10; cx.beginPath(); cx.arc(m.x, m.y, m.r, 0, 7); cx.fill(); });
    cx.shadowBlur = 0;
  });
}

/* =========================================================
   HOW TO PLAY
   ========================================================= */
function howTo() {
  screen('how', `<div class="bg" style="background-image:url(${IMG('hq')});filter:blur(4px) brightness(.45)"></div>
    <div class="screen-title">HOW TO PLAY</div>
    <div class="screen-sub">You are a ${AGENCY.short} detective. Catch Brysa Melbey, M.D. before the deadline!</div>
    <div class="howto-grid">
      <div class="panel how">${ART.ICONS.investigate}<div class="hn">1</div><div class="ht">Investigate</div><p>Every city has 3 places to visit. Witnesses share clues about where Melbey went next \u2014 but you must <b>answer their question</b> to crack each clue. Each visit costs game hours.</p></div>
      <div class="panel how">${ART.ICONS.plane}<div class="hn">2</div><div class="ht">Depart by Plane</div><p>Use your clues to pick the right next city. If nobody has seen Melbey, you took a wrong turn \u2014 fly back and try again. A shadowy sighting means you\u2019re hot on the trail!</p></div>
      <div class="panel how">${ART.ICONS.computer}<div class="hn">3</div><div class="ht">Crime Computer</div><p>Melbey hides behind one of 8 cover identities. Enter the disguise clues you collect (coat, hobby, snack, ride, item) to get an <b>arrest warrant</b>.</p></div>
      <div class="panel how">${ART.ICONS.clock}<div class="hn">4</div><div class="ht">Beat the Clock</div><p>The case starts Monday at 9:00 AM. Flights and questioning use up hours, and you sleep from 11 PM to 7 AM. Catch Melbey before the deadline!</p></div>
      <div class="panel how">${ART.ICONS.notebook}<div class="hn">5</div><div class="ht">Case File</div><p>All your clues are saved in your Case File, along with an <b>Almanac</b> of every city. Stuck on a clue? Look it up!</p></div>
      <div class="panel how"><svg viewBox="0 0 64 64"><path fill="currentColor" d="M32 4l8 18 20 2-15 13 5 20-18-11-18 11 5-20L4 24l20-2z"/></svg><div class="hn">6</div><div class="ht">Make the Arrest</div><p>In the final city, Melbey is hiding at one location. Find the hideout with the <b>right warrant</b> to make the arrest. Faster cases and more correct answers = a higher score!</p></div>
    </div>
    <button class="btn back-btn" id="bk">\u25C0 Back</button>`);
  const back = () => { sfx('click'); iris(title); };
  $('#bk').onclick = back; KEYS = { Escape: back, Enter: back, Backspace: back };
}

/* =========================================================
   DETECTIVE SELECT
   ========================================================= */
function selectDetective() {
  const P = profiles();
  const el = screen('select', `<div class="bg" style="background-image:url(${IMG('hq')});filter:blur(3px) brightness(.5)"></div><div class="vignette"></div>
    <div class="screen-title">CHOOSE YOUR DETECTIVE</div>
    <div class="screen-sub">Six top agents of the ${AGENCY.short} Agency. Who\u2019s taking the case?</div>
    <div class="det-grid">${DETECTIVES.map((d, i) => { const s = (P[d.id] || {}).solved || 0; const r = RANKS[rankOf(s)];
      return `<div class="det-card" data-i="${i}" style="--c:${d.color};animation-delay:${i * 0.08}s"><img src="${IMG(d.img)}" alt="${d.name}"><div class="stripe"></div>
      <div class="info"><div class="nm">${d.name}</div><div class="tg">${d.tag}</div><div class="rk"><span>\u2605 ${r.name}</span><span>${s} case${s === 1 ? '' : 's'}</span></div></div></div>`; }).join('')}</div>
    <button class="btn back-btn" id="bk">\u25C0 Back</button>`);
  const cards = $$('.det-card', el); let f = 0;
  const setF = i => { f = (i + cards.length) % cards.length; cards.forEach((c, j) => c.classList.toggle('focus', j === f)); };
  const pick = i => { if (busy) return; busy = true; sfx('promo'); G.det = DETECTIVES[i]; setTimeout(() => { busy = false; iris(briefing); }, 350); };
  cards.forEach((c, i) => { c.onclick = () => pick(i); c.onmouseenter = () => { setF(i); sfx('hover'); }; });
  const back = () => { sfx('click'); iris(title); };
  $('#bk').onclick = back;
  KEYS = { ArrowRight: () => { setF(f + 1); sfx('hover'); }, ArrowLeft: () => { setF(f - 1); sfx('hover'); }, Enter: () => pick(f), ' ': () => pick(f), Escape: back };
  setF(0);
}

/* =========================================================
   CASE GENERATION
   ========================================================= */
function newCase() {
  const regions = shuffle(Object.keys(REGIONS));
  const extra = rnd(regions.filter(r => r !== regions[5]));
  const seq = regions.concat([extra]);
  const used = new Set(); const route = seq.map(r => { const c = rnd(CITIES.filter(c => c.region === r && !used.has(c.id))); used.add(c.id); return c.id; });
  const alias = rnd(ALIASES);
  const P = profiles(); const solved = (P[G.det.id] || {}).solved || 0; const rank = rankOf(solved);
  const cats = shuffle(TRAIT_CATS.map(c => c.id)); cats.push(rnd(cats.slice(0, 3)));
  const slots = {};
  for (let i = 0; i < 6; i++) {
    const next = CITY[route[i + 1]];
    const dests = shuffle(next.clues).slice(0, 2).map(q => ({ type: 'dest', q }));
    const cat = cats[i], ci = TRAIT_CATS.findIndex(c => c.id === cat), vi = alias.code[ci];
    const tq = rnd(TRAIT_CLUES[cat][vi]);
    slots[route[i]] = shuffle([...dests, { type: 'trait', cat, val: TRAIT_CATS[ci].vals[vi], q: tq }]);
  }
  G.C = {
    route, stage: 0, cur: route[0], prev: null, alias: alias.id, rank, solvedBefore: solved,
    time: 0, deadline: RANKS[rank].deadline, slots, visits: {}, conn: {}, notes: [], log: [], traits: {},
    correct: 0, wrong: 0, flightsGood: 0, flightsBad: 0, warrant: null, sel: {}, computes: 0,
    hideout: Math.floor(Math.random() * 3), startReal: Date.now(), museum: CITY[route[0]].museum, over: false,
  };
  return G.C;
}
const C = () => G.C;
const onTrack = () => C().cur === C().route[C().stage];
const isFinal = () => onTrack() && C().stage === 6;

/* ---------- time ---------- */
function clockOf(t) { const abs = 9 + t; return { day: Math.floor(abs / 24), h: Math.floor(abs % 24), m: Math.round((abs % 1) * 60) % 60 }; }
function fmtTime(t) { const { h, m } = clockOf(t); const hh = ((h + 11) % 12) + 1; return `${hh}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`; }
function fmtDay(t) { return DAYS[clockOf(t).day] || 'Monday'; }
function advance(h) {
  const c = C(); let slept = false, rem = h;
  while (rem > 0) {
    const hod = (9 + c.time) % 24;
    if (hod >= 23 || hod < 7) { c.time += (hod >= 23 ? 24 - hod + 7 : 7 - hod); slept = true; continue; }
    const untilBed = 23 - hod;
    if (rem < untilBed) { c.time += rem; rem = 0; }
    else { c.time += untilBed; rem -= untilBed; c.time += 8; slept = true; }
  }
  return slept;
}
function hoursLeft() { return Math.max(0, C().deadline - C().time); }
function distKm(a, b) { const R = 6371, toR = Math.PI / 180; const dLat = (b.lat - a.lat) * toR, dLon = (b.lon - a.lon) * toR;
  const x = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * toR) * Math.cos(b.lat * toR) * Math.sin(dLon / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(x)); }
function travelHours(a, b) { return clamp(Math.round(1 + distKm(a, b) / 2000), 2, 8); }

/* =========================================================
   BRIEFING
   ========================================================= */
function briefing() {
  const c = newCase(); const start = CITY[c.route[0]]; const d = G.det; const rk = RANKS[c.rank];
  const dl = { day: fmtDay(c.deadline), time: fmtTime(c.deadline) };
  const lines = [
    { t: `Detective <b>${d.name}</b>! Thank goodness you\u2019re here. Grab a coffee \u2014 we\u2019ve got a big one.`, say: `Detective ${d.name}! Thank goodness you're here. We've got a big one.` },
    { t: `<b>FLASH!</b> The priceless <em>Garnet Emerald</em> \u2014 a gem the size of a baseball, half ruby red and half emerald green \u2014 has been stolen from the <b>${start.museum}</b> in <b>${start.name}, ${start.country}</b>!`, say: `Flash! The priceless Garnet Emerald has been stolen from the ${start.museum} in ${start.name}!`, show: 'gem' },
    { t: `The thief left a calling card signed <em>\u201CBrysa Melbey, M.D.\u201D</em> Nobody has ever seen Melbey\u2019s face. Not a photo. Not a sketch. Nothing but a long coat, a wide hat\u2026 and a shadow.`, say: `The thief left a calling card. Brysa Melbey, M.D. Nobody has ever seen Melbey's face.`, show: 'scene' },
    { t: `Melbey travels under one of <b>8 cover identities</b>. Collect clues about the disguise, then use the <em>Crime Computer</em> to get an <b>arrest warrant</b>. No warrant, no arrest!`, say: `Melbey travels under one of eight cover identities. Use the Crime Computer to get an arrest warrant.`, show: 'shadow' },
    { t: `Follow the trail across <b>Egypt, China, India, Greece, the Middle East, and the U.S.A.</b> You must make the arrest by <b>${dl.day}, ${dl.time}</b>. Good luck, ${rk.name}. The world is counting on you!`, say: `You must make the arrest by ${dl.day}, ${dl.time}. Good luck, ${rk.name}!` },
  ];
  const el = screen('brief', `<div class="bg" style="background-image:url(${IMG('hq')})"></div><div class="vignette"></div>
    <img class="chief" src="${IMG('chief')}" alt="The Chief">
    <div class="panel dossier"><div class="transmission">INCOMING TRANSMISSION \u2022 ${AGENCY.short} HQ</div>
      <div class="speaker">THE CHIEF</div><div class="dialog" id="dlg"></div></div>
    <div class="brief-visual" id="vis"></div>
    <div class="next-row"><span class="hint">Click or press <span class="key">Enter</span> to continue \u2022 <span class="key">Esc</span> to skip</span><button class="btn gold" id="nx">Next \u25B6</button></div>`);
  SFX.play('brief'); sfx('ring');
  let i = -1, typing = false, started = false;
  const vis = $('#vis');
  const show = async () => {
    i++;
    if (i >= lines.length) return begin();
    const L = lines[i];
    if (L.show === 'gem') vis.innerHTML = `<div class="polaroid sq"><img src="${IMG('gem')}"><span>The Garnet Emerald</span></div>`;
    if (L.show === 'scene') vis.insertAdjacentHTML('beforeend', `<div class="polaroid" style="transform:rotate(-4deg)"><img src="${IMG('crime_scene')}"><span>Crime scene</span></div>`);
    if (L.show === 'shadow') vis.insertAdjacentHTML('beforeend', `<div class="polaroid" style="transform:rotate(5deg)"><div style="width:150px;height:190px;background:radial-gradient(circle at 50% 30%,#4a5578,#141a2e);display:flex;justify-content:center;padding-top:8px">${ART.melbey('stand')}</div><span>Suspect</span></div>`);
    if (L.show) sfx('page');
    $('#nx').textContent = i === lines.length - 1 ? 'Take the case! \u25B6' : 'Next \u25B6';
    SFX.say(L.say);
    typing = true; await typer.run($('#dlg'), L.t, 20); typing = false;
  };
  const next = () => { if (!started) return; if (typing) { typer.finish(); return; } sfx('click'); show(); };
  const begin = () => { if (busy) return; busy = true; SFX.hush(); sfx('promo'); iris(async () => { busy = false; await arriveInit(c.route[0]); }); };
  el.onclick = e => { if (!e.target.closest('button') || e.target.closest('#nx')) next(); };
  KEYS = { Enter: next, ' ': next, Escape: begin };
  setTimeout(() => { started = true; show(); }, 900);
}
async function arriveInit(id) { arrive(id, { first: true }); }

/* =========================================================
   CITY SCREEN
   ========================================================= */
function hudHTML() {
  const c = C(), city = CITY[c.cur], reg = REGIONS[city.region], d = G.det;
  return `<div class="hud">
    <div class="loc"><div class="cn">${city.name}</div><div class="ct"><span class="chip" style="background:${reg.color}">${reg.name}</span>${city.country}</div></div>
    <div class="clock"><div class="face"><i class="hh"></i><i class="mh"></i></div><div><div class="tt" id="hT">${fmtTime(c.time)}</div><div class="dd" id="hD">${fmtDay(c.time)}</div></div></div>
    <div class="deadline" id="hDL"><div class="lbl"><span>Time left</span><span id="hL"></span></div><div class="bar"><i id="hB"></i></div></div>
    <div class="warrant-pill ${c.warrant ? 'on' : ''}" id="hW">${c.warrant ? '\u2714 Warrant: ' + ALIAS[c.warrant].name : 'No warrant yet'}</div>
    <div class="me" style="--c:${d.color}"><img src="${IMG(d.img)}"><div><div class="n">${d.name}</div><div class="r">\u2605 ${RANKS[c.rank].name}</div></div></div>
  </div>`;
}
let shownTime = 0;
function updateHUD(animate = true) {
  const c = C(); if (!$('#hT')) return;
  const target = c.time, from = animate ? shownTime : target;
  const set = t => {
    const { h, m } = clockOf(t);
    $('#hT') && ($('#hT').textContent = fmtTime(t)); $('#hD') && ($('#hD').textContent = fmtDay(t));
    const hh = $('.clock .hh'), mh = $('.clock .mh');
    if (hh) hh.style.transform = `rotate(${(h % 12 + m / 60) * 30}deg)`; if (mh) mh.style.transform = `rotate(${m * 6}deg)`;
  };
  const left = Math.max(0, c.deadline - target);
  $('#hL').textContent = `${Math.floor(left)} hrs`; $('#hB').style.width = `${(left / c.deadline) * 100}%`;
  $('#hDL').classList.toggle('low', left <= 24);
  const w = $('#hW'); if (w) { w.className = 'warrant-pill' + (c.warrant ? ' on' : ''); w.innerHTML = c.warrant ? '\u2714 Warrant: ' + ALIAS[c.warrant].name : 'No warrant yet'; }
  if (from === target) { set(target); shownTime = target; todOverlay(); return; }
  const t0 = performance.now(), dur = Math.min(1400, 300 + (target - from) * 120);
  const L = { stop: false }; loops.push(L);
  const f = now => { if (L.stop) return; const k = Math.min(1, (now - t0) / dur); set(from + (target - from) * (1 - (1 - k) ** 3)); if (k < 1) requestAnimationFrame(f); else { shownTime = target; todOverlay(); } };
  requestAnimationFrame(f); if (target - from >= 1) sfx('tick');
}
function todOverlay() {
  const t = $('.scene .tod'), st = $('.scene .stars'); if (!t) return;
  const h = (9 + C().time) % 24;
  let bg = 'transparent', stars = 0;
  if (h >= 17 && h < 19) bg = 'linear-gradient(180deg,rgba(255,120,40,.18),rgba(120,20,80,.18))';
  else if (h >= 19 || h < 6) { bg = 'linear-gradient(180deg,rgba(6,10,50,.55),rgba(10,10,40,.35))'; stars = 1; }
  else if (h < 8) bg = 'linear-gradient(180deg,rgba(255,170,120,.18),transparent)';
  t.style.background = bg; if (st) st.style.opacity = stars;
}
function timeChip(h, x = 560, y = 160) { const d = document.createElement('div'); d.className = 'timechip'; d.style.left = x + 'px'; d.style.top = y + 'px'; d.textContent = `+${h} hr${h === 1 ? '' : 's'}`; stage.appendChild(d); setTimeout(() => d.remove(), 1700); }
async function spend(h, chipXY) {
  const c = C(); const before = c.time;
  const slept = advance(h);
  if (chipXY !== false) timeChip(h, ...(chipXY || []));
  if (slept) await sleepScene(before);
  updateHUD(true);
  if (c.time >= c.deadline) { await wait(600); loseTimeout(); return false; }
  if (c.deadline - c.time <= 24 && !c.warned24) { c.warned24 = true; sfx('alarm'); toast('\u23F0 Less than 24 hours left!', 2400); }
  return true;
}
function sleepScene(before) {
  return new Promise(res => {
    const d = document.createElement('div'); d.className = 'sleep';
    d.innerHTML = `<div class="moon">\uD83C\uDF19</div><div class="t">Lights out, detective\u2026</div><div class="s">You sleep at the hotel until 7:00 AM ${fmtDay(C().time)}.</div>
      <div class="zzz" style="left:57%;top:28%;font-size:40px">Z</div><div class="zzz" style="left:59%;top:24%;font-size:30px;animation-delay:.8s">z</div><div class="zzz" style="left:61%;top:22%;font-size:22px;animation-delay:1.6s">z</div>`;
    stage.appendChild(d); sfx('sleep');
    setTimeout(() => { d.style.transition = 'opacity .5s'; d.style.opacity = 0; setTimeout(() => { d.remove(); res(); }, 500); }, 2400);
  });
}

const VISIT_COST = [1, 2, 3];
let cityUI = null;
function arrive(id, opts = {}) {
  const c = C(); const city = CITY[id];
  if (!opts.revisit) {
    c.prev = opts.from || c.prev; c.cur = id;
    if (c.route[c.stage + 1] === id) c.stage++;
    if (!c.conn[id]) c.conn[id] = connectionsFor(id);
  }
  const reg = REGIONS[city.region];
  const el = screen('city', `${hudHTML()}
    <div class="scene"><div class="bg kenburns" style="background-image:url(${IMG(city.img)})"></div><div class="stars"></div><div class="tod"></div>
      <canvas class="fx" width="1064" height="592"></canvas><div class="ribbon">${city.name.toUpperCase()}, ${city.country.toUpperCase()}</div></div>
    <div class="side panel" id="side"></div>
    <div class="actions">
      <button class="act" data-a="inv" style="--c:#3fe0d0"><span class="key">1</span>${ART.ICONS.investigate}Investigate<span class="sub">Question witnesses</span></button>
      <button class="act" data-a="dep" style="--c:#ffcc4d"><span class="key">2</span>${ART.ICONS.plane}Depart<span class="sub">Fly to a new city</span></button>
      <button class="act" data-a="cc" style="--c:#2ee88a"><span class="key">3</span>${ART.ICONS.computer}Crime Computer<span class="sub">Get a warrant</span></button>
      <button class="act" data-a="nb" style="--c:#ff7aa8"><span class="key">4</span>${ART.ICONS.notebook}Case File<span class="sub">Clues &amp; almanac</span></button>
    </div>`);
  shownTime = c.time; updateHUD(false);
  SFX.play(isFinal() ? 'chase' : reg.music, 1.2);
  sceneFX($('.scene canvas', el), reg.fx);
  const acts = $$('.act', el); let f = 0, mode = 'report', kbd = false;
  const setF = (i, k) => { if (k) kbd = true; f = (i + 4) % 4; acts.forEach((a, j) => a.classList.toggle('focus', kbd && j === f)); };
  const doAct = a => {
    if (busy) return; sfx('click');
    if (a === 'inv') { mode = mode === 'inv' ? 'report' : 'inv'; mode === 'inv' ? sideInvestigate() : sideReport(); acts[0].classList.toggle('active', mode === 'inv'); }
    else if (a === 'dep') iris(departScreen);
    else if (a === 'cc') iris(computerScreen);
    else if (a === 'nb') caseFile();
  };
  acts.forEach((b, i) => { b.onclick = () => doAct(b.dataset.a); b.onmouseenter = () => { kbd = false; setF(i); sfx('hover'); }; });
  const setKeys = () => {
    KEYS = { '1': () => doAct('inv'), '2': () => doAct('dep'), '3': () => doAct('cc'), '4': () => doAct('nb'), i: () => doAct('inv'), d: () => doAct('dep'), c: () => doAct('cc'), n: () => doAct('nb'),
      ArrowRight: () => { setF(kbd ? f + 1 : 0, true); sfx('hover'); }, ArrowLeft: () => { setF(kbd ? f - 1 : 3, true); sfx('hover'); }, Enter: () => kbd && doAct(acts[f].dataset.a),
      a: () => mode === 'inv' && pickLoc(0), b: () => mode === 'inv' && pickLoc(1), e: null, Escape: () => { if (mode === 'inv') doAct('inv'); } };
    KEYS.A = KEYS.a; KEYS.B = KEYS.b;
  };
  let pickLoc = () => { };
  function sideReport() {
    mode = 'report'; acts[0].classList.remove('active');
    const side = $('#side');
    let report;
    if (opts.first && !c.visits[id]) report = `<b>Day 1.</b> You arrive in ${city.name}, scene of the crime. ${city.desc}<br><br>The display case at the <b>${city.museum}</b> is empty. Time to ask around!`;
    else report = city.desc;
    side.innerHTML = `<h3>${ART.ICONS.museum ? '\uD83D\uDCCD' : ''} CITY REPORT</h3><div class="report" id="rep"></div>
      <div class="facts">${city.info.map(x => '\u2022 ' + x).join('<br>')}</div>`;
    typer.run($('#rep'), report, 12);
    setKeys();
  }
  function sideInvestigate() {
    typer.cancel();
    const side = $('#side'); const v = c.visits[id] || [];
    side.innerHTML = `<h3>\uD83D\uDD0E INVESTIGATE</h3><div style="color:var(--muted);font-size:16px;margin:-4px 0 12px">Who do you want to question? <span class="key">A</span> <span class="key">B</span> <span class="key">C</span></div>
      ${city.locs.map((L, i) => { const w = WITNESSES[L.w]; const done = v.includes(i);
        return `<div class="loc-card ${done ? 'done' : ''}" data-i="${i}"><img src="${IMG(w.img)}"><span class="ico">${ART.ICONS[L.i] || '\uD83D\uDCCD'}</span><div><div class="ln">${L.n}</div><div class="lw">${w.name} \u2022 ${w.role}</div></div><div class="cost">${done ? '\u2714 visited' : '\u23F1 ' + VISIT_COST[i] + ' hr' + (VISIT_COST[i] > 1 ? 's' : '')}</div></div>`; }).join('')}
      <div class="facts">Each visit costs time. Wrong answers to a witness\u2019s question cost an extra hour.</div>`;
    const cards = $$('.loc-card', side);
    pickLoc = i => { if (busy) return; sfx('click'); interview(i); };
    cards.forEach((cd, i) => { cd.onclick = () => pickLoc(i); cd.onmouseenter = () => sfx('hover'); });
    setKeys(); KEYS.c = () => pickLoc(2); KEYS.C = KEYS.c; KEYS['3'] = () => doAct('cc');
  }
  cityUI = { back: () => { mode = 'inv'; acts[0].classList.add('active'); sideInvestigate(); } };
  sideReport();
  setF(0);
  if (opts.revisit && opts.openInv) { mode = 'inv'; acts[0].classList.add('active'); sideInvestigate(); }

  // arrival effects
  if (!opts.revisit) {
    if (opts.from && onTrack() && !opts.back) {
      setTimeout(() => sighting(isFinal()), 1400);
    }
    if (isFinal() && !opts.revisit) setTimeout(() => banner(C().warrant ? '\uD83D\uDEA8 Melbey is in this city! Find the hideout!' : '\uD83D\uDEA8 Melbey is here! Get a WARRANT before you find the hideout!'), 2600);
    else if (opts.from && !onTrack() && !opts.back) setTimeout(() => {}, 0);
  }
}
function banner(t) { const s = $('.scene'); if (!s) return; const b = document.createElement('div'); b.className = 'alert-banner'; b.innerHTML = t; s.appendChild(b); sfx('siren'); setTimeout(() => b.remove(), 4200); }
function sighting(final) {
  const s = $('.scene'); if (!s) return;
  const d = document.createElement('div'); d.className = 'sighting ' + (final ? 'peek' : 'dash');
  d.style.left = final ? 'auto' : '0'; if (final) d.style.right = '30px';
  d.innerHTML = ART.melbey(final ? 'stand' : 'run'); s.appendChild(d); sfx('sting');
  const cap = document.createElement('div'); cap.className = 'alert-banner'; cap.style.background = 'rgba(10,20,46,.88)'; cap.style.borderColor = 'var(--teal)';
  cap.innerHTML = rnd(SIGHT_LINES); s.appendChild(cap);
  setTimeout(() => { d.remove(); cap.remove(); }, 3200);
}
function sceneFX(cv, kind) {
  if (!cv) return; const cx = cv.getContext('2d'), W = 1064, H = 592;
  const N = { dust: 60, lantern: 18, petal: 40, sparkle: 50 }[kind] || 30;
  const P = Array.from({ length: N }, () => spawn(true));
  function spawn(init) {
    const p = { x: Math.random() * W, y: init ? Math.random() * H : (kind === 'lantern' ? H + 30 : -20), a: Math.random() * 6.28, s: Math.random() };
    if (kind === 'dust') { p.vx = 10 + Math.random() * 25; p.vy = (Math.random() - .5) * 6; p.r = .6 + Math.random() * 1.8; }
    else if (kind === 'lantern') { p.vx = (Math.random() - .5) * 8; p.vy = -10 - Math.random() * 14; p.r = 6 + Math.random() * 7; }
    else if (kind === 'petal') { p.vx = 12 + Math.random() * 20; p.vy = 18 + Math.random() * 22; p.r = 3 + Math.random() * 4; p.col = rnd(['#ff9f1c', '#ffd166', '#ff5d8f', '#f72585']); }
    else { p.vx = (Math.random() - .5) * 6; p.vy = -4 - Math.random() * 6; p.r = .8 + Math.random() * 1.8; }
    return p;
  }
  const birds = Array.from({ length: 5 }, (_, i) => ({ x: -100 - i * 40, y: 80 + Math.random() * 80, v: 60 + Math.random() * 30, ph: Math.random() * 6 }));
  loop((dt, t) => {
    cx.clearRect(0, 0, W, H);
    P.forEach((p, i) => {
      p.x += p.vx * dt; p.y += p.vy * dt; p.a += dt * 2;
      if (p.y < -40 || p.y > H + 40 || p.x > W + 30 || p.x < -30) P[i] = spawn(false);
      if (kind === 'dust') { cx.fillStyle = `rgba(255,225,170,${.25 + .2 * Math.sin(p.a)})`; cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 7); cx.fill(); }
      else if (kind === 'lantern') { const g = cx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 3); g.addColorStop(0, 'rgba(255,190,90,.9)'); g.addColorStop(.3, 'rgba(255,90,40,.5)'); g.addColorStop(1, 'rgba(255,60,20,0)'); cx.fillStyle = g; cx.beginPath(); cx.arc(p.x + Math.sin(p.a) * 3, p.y, p.r * 3, 0, 7); cx.fill(); }
      else if (kind === 'petal') { cx.save(); cx.translate(p.x + Math.sin(p.a) * 10, p.y); cx.rotate(p.a); cx.fillStyle = p.col; cx.globalAlpha = .8; cx.beginPath(); cx.ellipse(0, 0, p.r, p.r * .5, 0, 0, 7); cx.fill(); cx.restore(); }
      else { const al = .5 + .5 * Math.sin(p.a * 2); cx.fillStyle = `rgba(255,255,255,${al * .7})`; cx.fillRect(p.x - p.r * 2, p.y - .4, p.r * 4, .8); cx.fillRect(p.x - .4, p.y - p.r * 2, .8, p.r * 4); }
    });
    cx.strokeStyle = 'rgba(20,20,30,.7)'; cx.lineWidth = 2;
    birds.forEach(b => { b.x += b.v * dt; if (b.x > W + 60) { b.x = -60 - Math.random() * 600; b.y = 60 + Math.random() * 100; }
      const w = Math.sin(t * 8 + b.ph) * 6; cx.beginPath(); cx.moveTo(b.x - 9, b.y - w); cx.quadraticCurveTo(b.x - 4, b.y - 2, b.x, b.y); cx.quadraticCurveTo(b.x + 4, b.y - 2, b.x + 9, b.y - w); cx.stroke(); });
  });
}

/* =========================================================
   INTERVIEW
   ========================================================= */
async function interview(i) {
  const c = C(), id = c.cur, city = CITY[id], L = city.locs[i], w = WITNESSES[L.w];
  const visited = (c.visits[id] || []).includes(i);
  if (!visited) {
    busy = true;
    const ok = await spend(VISIT_COST[i], [1300, 300 + i * 110]);
    busy = false; if (!ok) return;
    (c.visits[id] = c.visits[id] || []).push(i);
  }
  const final = isFinal();
  if (final && i === c.hideout && !visited) { return finale(); }
  typer.cancel();
  const ov = document.createElement('div'); ov.className = 'interview';
  ov.innerHTML = `<div class="ibg" style="background-image:url(${IMG(L.bg || city.img)})"></div>
    <img class="wit talk" src="${IMG(w.img)}" alt="${w.name}">
    <div class="nameplate"><div class="n">${w.name}</div><div class="r">${w.role}</div></div>
    <div class="locplate">${ART.ICONS[L.i] || '\uD83D\uDCCD'} ${L.n}</div>
    <div class="bubble"><div class="greet">${rnd(w.hi)}</div><div id="say"></div></div>
    <div id="qa"></div>`;
  $('#city').appendChild(ov); sfx('page');
  const prevKeys = KEYS; let closing = false;
  const close = () => { if (closing || typer.job) { typer.finish(); return; } closing = true; sfx('click'); ov.style.transition = 'opacity .25s'; ov.style.opacity = 0; setTimeout(() => { ov.remove(); cityUI && cityUI.back(); }, 250); };
  const closeBtn = (label = 'Continue \u25B6') => { const qa = $('#qa', ov); qa.insertAdjacentHTML('beforeend', `<button class="btn gold close-x">${label}</button>`); $('.close-x', ov).onclick = close; KEYS = {}; setTimeout(() => { KEYS = { Enter: close, ' ': close, Escape: close }; }, 350); };
  KEYS = { Enter: () => typer.finish(), ' ': () => typer.finish() };
  const sayEl = $('#say', ov);

  // --- wrong city ---
  if (!onTrack()) {
    const line = c.wrongLines?.[id + i] || rnd(WRONG_CITY_LINES);
    c.wrongLines = c.wrongLines || {}; c.wrongLines[id + i] = line;
    if (!visited) c.log.push({ city: id, type: 'none' });
    await typer.run(sayEl, line);
    $('#qa', ov).innerHTML = `<div class="result neutral"><div class="rt">\uD83E\uDD14 Dead end</div><div class="rf">No one here has seen Melbey. You may have taken a wrong turn \u2014 check your clues and consider flying back to <b>${c.prev ? CITY[c.prev].name : 'the last city'}</b>.</div></div>`;
    return closeBtn();
  }
  // --- final city (non-hideout) ---
  if (final) {
    const hide = city.locs[c.hideout];
    if (i === c.hideout) {
      await typer.run(sayEl, `You already searched here\u2026 Melbey slipped away?! No \u2014 wait. Check the hideout again!`);
      return closeBtn();
    }
    const isGag = i === Math.max(...[0, 1, 2].filter(k => k !== c.hideout));
    const warn = rnd(FINAL_WARN_LINES);
    await typer.run(sayEl, `${warn} I think I saw them slip into the <b>${hide.n}</b>!`);
    let extra = '';
    if (isGag) { const g = rnd(GAGS); extra = `<div class="rn">${g.ico} ${g.t}</div>`; sfx('boing'); }
    $('#qa', ov).innerHTML = `<div class="result bad"><div class="rt">\uD83D\uDEA8 Melbey is close!</div><div class="rf">The hideout must be the <b>${hide.n}</b>. ${c.warrant ? 'You have a warrant \u2014 go!' : '<b>Get a warrant from the Crime Computer first!</b>'}</div>${extra}</div>`;
    sfx('alarm');
    if (!c.notes.find(n => n.city === id && n.hide)) c.notes.push({ city: id, hide: true, text: `Melbey is hiding at the ${hide.n}!`, ok: true });
    return closeBtn();
  }
  // --- on-track clue ---
  const slot = c.slots[id][i];
  const isTrait = slot.type === 'trait';
  const say = slot.q[0], qText = slot.q[1];
  const correct = isTrait ? slot.val : slot.q[2][0];
  const opts = isTrait ? shuffle(TRAIT_CATS.find(t => t.id === slot.cat).vals) : shuffle(slot.q[2]);
  const fact = isTrait ? slot.q[2] : slot.q[3];
  const next = CITY[c.route[c.stage + 1]];
  const decoded = isTrait ? `Melbey\u2019s ${TRAIT_CATS.find(t => t.id === slot.cat).label.toLowerCase()}: <b>${slot.val}</b> ${ART.TRAIT_ICON[slot.val] || ''}` : `\u201C${correct}\u201D \u2192 points to <b>${next.name}, ${next.country}</b>`;
  await typer.run(sayEl, say);
  const prior = slot.answered;
  if (prior) {
    $('#qa', ov).innerHTML = `<div class="result ${prior.ok ? 'good' : 'neutral'}"><div class="rt">\uD83D\uDCD3 Already in your Case File</div><div class="rn">${decoded}</div></div>`;
    return closeBtn();
  }
  const qa = $('#qa', ov);
  qa.innerHTML = `<div class="quiz"><div class="q"><span class="badge">${isTrait ? 'DISGUISE CLUE' : 'DESTINATION CLUE'}</span>${qText}</div>
    <div class="opts">${opts.map((o, k) => `<button class="opt" data-k="${k}"><span class="L">${'ABCD'[k]}</span>${isTrait ? (ART.TRAIT_ICON[o] || '') + ' ' : ''}${o}</button>`).join('')}</div></div>`;
  const ob = $$('.opt', qa); let f = -1, done = false;
  const setF = k => { f = (k + 4) % 4; ob.forEach((b, j) => b.classList.toggle('focus', j === f)); };
  const answer = async k => {
    if (done) return; done = true;
    const pick = opts[k], ok = pick === correct;
    ob.forEach((b, j) => { if (opts[j] === correct) b.classList.add('right'); else if (j === k) b.classList.add('wrong'); else b.classList.add('dim'); });
    sfx(ok ? 'correct' : 'wrong');
    if (ok) c.correct++; else c.wrong++;
    slot.answered = { ok };
    c.log.push({ city: id, type: slot.type, q: qText, pick, correct, ok, fact });
    c.notes.push({ city: id, from: w.name, type: slot.type, text: decoded, raw: say, ok });
    if (isTrait) c.traits[slot.cat] = slot.val;
    await wait(1100);
    if (!ok) { const alive = await spend(1, [1000, 420]); if (!alive) return; }
    qa.innerHTML = `<div class="result ${ok ? 'good' : 'bad'}"><div class="rt">${ok ? '\u2714 Correct!' : '\u2718 Not quite \u2014 it\u2019s ' + correct}</div>
      <div class="rf">${fact}</div><div class="rn">\uD83D\uDCD3 Added to Case File: ${decoded}${ok ? '' : ' <span style="opacity:.7">(+1 hr to sort it out)</span>'}</div></div>`;
    if (ok) sfx('ding');
    closeBtn();
  };
  ob.forEach((b, k) => { b.onclick = () => answer(k); b.onmouseenter = () => { setF(k); sfx('hover'); }; });
  KEYS = { a: () => answer(0), b: () => answer(1), c: () => answer(2), d: () => answer(3), A: () => answer(0), B: () => answer(1), C: () => answer(2), D: () => answer(3),
    '1': () => answer(0), '2': () => answer(1), '3': () => answer(2), '4': () => answer(3),
    ArrowRight: () => setF(f + 1), ArrowLeft: () => setF(f - 1), ArrowDown: () => setF(f + 2), ArrowUp: () => setF(f - 2), Enter: () => f >= 0 && answer(f) };
}

/* =========================================================
   WORLD MAP / DEPARTURE
   ========================================================= */
let WORLD = null;
function worldCanvas() {
  if (WORLD) return WORLD;
  const cv = document.createElement('canvas'); cv.width = 3600; cv.height = 1800; const x = cv.getContext('2d');
  const g = x.createLinearGradient(0, 0, 0, 1800); g.addColorStop(0, '#06142e'); g.addColorStop(.5, '#0a2350'); g.addColorStop(1, '#06142e');
  x.fillStyle = g; x.fillRect(0, 0, 3600, 1800);
  x.strokeStyle = 'rgba(120,190,255,.08)'; x.lineWidth = 2;
  for (let lo = 0; lo <= 3600; lo += 150) { x.beginPath(); x.moveTo(lo, 0); x.lineTo(lo, 1800); x.stroke(); }
  for (let la = 0; la <= 1800; la += 150) { x.beginPath(); x.moveTo(0, la); x.lineTo(3600, la); x.stroke(); }
  const path = pts => { x.beginPath(); x.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) x.lineTo(pts[i], pts[i + 1]); x.closePath(); };
  // glow coastlines
  x.save(); x.shadowColor = 'rgba(80,200,255,.6)'; x.shadowBlur = 18; x.fillStyle = '#1c3a5e';
  WORLD_POLYS.forEach(([r, p]) => { path(p); x.fill(); }); x.restore();
  WORLD_POLYS.forEach(([r, p]) => {
    path(p);
    if (r) { const col = REGIONS[r].color; x.fillStyle = col + '66'; x.fill(); x.strokeStyle = col; x.lineWidth = 2.2; x.stroke(); }
    else { x.fillStyle = '#21406a'; x.fill(); x.strokeStyle = 'rgba(150,210,255,.35)'; x.lineWidth = 1.2; x.stroke(); }
  });
  WORLD = cv; return cv;
}
const wx = c => (c.lon + 180) * 10, wy = c => (90 - c.lat) * 10;
function connectionsFor(id) {
  const c = C(); const city = CITY[id];
  const onT = id === c.route[c.stage] || id === c.route[c.stage + 1];
  let opts = [];
  const idx = c.route.indexOf(id);
  if (idx >= 0 && idx < 6 && (id === c.route[c.stage] || id === c.route[c.stage + 1])) {
    const nxt = CITY[c.route[idx + 1]];
    const pool = shuffle(CITIES.filter(k => k.region !== city.region && k.region !== nxt.region && !c.route.slice(0, idx + 1).includes(k.id)));
    const regs = new Set(); const dec = [];
    for (const k of pool) { if (dec.length >= 3) break; if (!regs.has(k.region)) { regs.add(k.region); dec.push(k.id); } }
    opts = shuffle([nxt.id, ...dec]);
  } else {
    const back = c.route[c.stage];
    if (back === id) return shuffle(CITIES.filter(k => !c.route.includes(k.id))).slice(0, 4).map(k => k.id);
    const pool = shuffle(CITIES.filter(k => k.id !== id && k.id !== back && k.region !== city.region && !c.route.includes(k.id)));
    const regs = new Set([CITY[back].region]); const dec = [];
    for (const k of pool) { if (dec.length >= 3) break; if (!regs.has(k.region)) { regs.add(k.region); dec.push(k.id); } }
    opts = shuffle([back, ...dec]);
  }
  return opts;
}
function departScreen() {
  const c = C(), here = CITY[c.cur];
  if (!c.conn[c.cur] || isFinal()) c.conn[c.cur] = c.conn[c.cur] || connectionsFor(c.cur);
  const dests = c.conn[c.cur].map(id => CITY[id]);
  const el = screen('map', `<canvas class="world" width="1600" height="900"></canvas>
    <div class="map-head"><div class="t">\u2708 DEPARTURES \u2014 ${here.name.toUpperCase()}</div><div class="s">Where did Melbey go? Pick a flight. Current time: <b>${fmtDay(c.time)} ${fmtTime(c.time)}</b> \u2022 ${Math.floor(hoursLeft())} hrs left</div></div>
    <div class="dest-list panel">${dests.map((d, i) => `<button class="dest" data-i="${i}" style="--c:${REGIONS[d.region].color}"><span class="dot"></span><div><div class="dn"><span class="key">${i + 1}</span> ${d.name}</div><div class="dc">${d.country}</div></div><div class="dh">${travelHours(here, d)} hrs</div></button>`).join('')}</div>
    <button class="btn back-btn" id="bk">\u25C0 Stay (Esc)</button>`);
  SFX.play('travel', 1);
  const cv = $('canvas.world', el), x = cv.getContext('2d'), W = worldCanvas();
  const pts = [here, ...dests];
  const bx = pts.map(wx), by = pts.map(wy);
  const fitCam = (xs, ys, padX = 260, padY = 230) => { const minx = Math.min(...xs), maxx = Math.max(...xs), miny = Math.min(...ys), maxy = Math.max(...ys);
    const s = Math.min(1600 / (maxx - minx + padX * 2), 760 / (maxy - miny + padY * 2), 2.4); return { cx: (minx + maxx) / 2, cy: (miny + maxy) / 2 + 40 / s, s }; };
  let cam = fitCam(bx, by), camT = cam;
  let hover = -1, flight = null, t0 = 0;
  const trail = [];
  const clouds = Array.from({ length: 14 }, () => ({ x: Math.random() * 3600, y: 200 + Math.random() * 1300, r: 60 + Math.random() * 120, v: 8 + Math.random() * 10 }));
  const toS = (X, Y) => [(X - cam.cx) * cam.s + 800, (Y - cam.cy) * cam.s + 450];
  const visited = new Set(Object.keys(c.visits));
  loop((dt, t) => {
    cam = { cx: cam.cx + (camT.cx - cam.cx) * Math.min(1, dt * 3), cy: cam.cy + (camT.cy - cam.cy) * Math.min(1, dt * 3), s: cam.s + (camT.s - cam.s) * Math.min(1, dt * 3) };
    x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = '#04102a'; x.fillRect(0, 0, 1600, 900);
    x.setTransform(cam.s, 0, 0, cam.s, 800 - cam.cx * cam.s, 450 - cam.cy * cam.s);
    x.drawImage(W, 0, 0);
    // route so far
    x.setLineDash([10, 10]); x.lineWidth = 3 / cam.s * 1.4; x.strokeStyle = 'rgba(255,204,77,.5)';
    for (let i = 0; i < c.stage; i++) { const a = CITY[c.route[i]], b = CITY[c.route[i + 1]]; arc(x, wx(a), wy(a), wx(b), wy(b)); x.stroke(); }
    x.setLineDash([]);
    clouds.forEach(cl => { cl.x += cl.v * dt; if (cl.x > 3700) cl.x = -200; const g = x.createRadialGradient(cl.x, cl.y, 0, cl.x, cl.y, cl.r); g.addColorStop(0, 'rgba(255,255,255,.07)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.beginPath(); x.arc(cl.x, cl.y, cl.r, 0, 7); x.fill(); });
    x.setTransform(1, 0, 0, 1, 0, 0);
    // dotted options
    if (!flight) dests.forEach((d, i) => {
      const [ax, ay] = toS(wx(here), wy(here)), [bx2, by2] = toS(wx(d), wy(d));
      x.save(); x.setLineDash([8, 10]); x.lineDashOffset = -t * 30; x.lineWidth = i === hover ? 4 : 2; x.strokeStyle = i === hover ? REGIONS[d.region].color : 'rgba(255,255,255,.35)'; arc(x, ax, ay, bx2, by2); x.stroke(); x.restore();
    });
    // city markers
    const mark = (cty, col, lab, big) => { const [sx, sy] = toS(wx(cty), wy(cty)); const p = 1 + .25 * Math.sin(t * 4);
      x.fillStyle = col; x.shadowColor = col; x.shadowBlur = 16; x.beginPath(); x.arc(sx, sy, (big ? 9 : 7) * p, 0, 7); x.fill(); x.shadowBlur = 0;
      x.strokeStyle = '#fff'; x.lineWidth = 2; x.beginPath(); x.arc(sx, sy, big ? 14 : 11, 0, 7); x.stroke();
      x.font = `700 ${big ? 24 : 20}px Fredoka`; x.textAlign = 'center'; x.lineWidth = 5; x.strokeStyle = 'rgba(0,0,0,.85)'; x.strokeText(lab, sx, sy - 22); x.fillStyle = '#fff'; x.fillText(lab, sx, sy - 22); };
    dests.forEach((d, i) => mark(d, REGIONS[d.region].color, d.name, i === hover));
    mark(here, '#ffcc4d', '\u2605 ' + here.name, true);
    if (flight) {
      const k = Math.min(1, (performance.now() - t0) / flight.dur), e = k < .5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2;
      const A = [wx(here), wy(here)], B = [wx(flight.d), wy(flight.d)];
      const M = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2 - Math.hypot(B[0] - A[0], B[1] - A[1]) * .25];
      const q = u => [(1 - u) ** 2 * A[0] + 2 * (1 - u) * u * M[0] + u * u * B[0], (1 - u) ** 2 * A[1] + 2 * (1 - u) * u * M[1] + u * u * B[1]];
      const P = q(e), P2 = q(Math.min(1, e + .01));
      trail.push(P); if (trail.length > 400) trail.shift();
      x.lineWidth = 4; x.strokeStyle = 'rgba(255,204,77,.85)'; x.setLineDash([12, 8]); x.beginPath(); trail.forEach((p, i) => { const [sx, sy] = toS(...p); i ? x.lineTo(sx, sy) : x.moveTo(sx, sy); }); x.stroke(); x.setLineDash([]);
      const [sx, sy] = toS(...P), [sx2, sy2] = toS(...P2);
      x.save(); x.translate(sx, sy); x.rotate(Math.atan2(sy2 - sy, sx2 - sx)); const sc = 1.3 + Math.sin(e * Math.PI) * .7; x.scale(sc, sc);
      x.shadowColor = 'rgba(0,0,0,.5)'; x.shadowBlur = 14; x.shadowOffsetY = 18; x.fillStyle = '#fff'; x.fill(new Path2D(ART.PLANE_PATH)); x.restore();
      camT = { cx: P[0], cy: P[1], s: Math.max(.7, cam.s) };
      const fl = $('#fclock'); if (fl) { fl.textContent = `${fmtDay(flight.t0 + flight.h * e)} ${fmtTime(flight.t0 + flight.h * e)}`; }
      if (k >= 1 && !flight.done) { flight.done = true; flight.res(); }
    }
    // vignette
    const vg = x.createRadialGradient(800, 450, 300, 800, 450, 950); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.6)'); x.fillStyle = vg; x.fillRect(0, 0, 1600, 900);
  });
  const btns = $$('.dest', el);
  const setH = i => { hover = i; btns.forEach((b, j) => b.classList.toggle('focus', j === i)); if (i >= 0) { const d = dests[i]; camT = fitCam([wx(here), wx(d)], [wy(here), wy(d)], 360, 300); camT.s = Math.min(camT.s, 1.6); } else camT = fitCam(bx, by); };
  const fly = async i => {
    if (flight || busy) return; busy = true; const d = dests[i]; const h = travelHours(here, d);
    sfx('click'); el.querySelector('.dest-list').style.display = 'none'; $('#bk').style.display = 'none'; $('.map-head', el).style.display = 'none';
    el.insertAdjacentHTML('beforeend', `<div class="flight-label"><div class="a">${here.name.toUpperCase()} \u2192 ${d.country.toUpperCase()}</div><div class="b">\u2708 ${d.name}</div></div><div class="flight-clock clock"><div><div class="tt" id="fclock"></div><div class="dd">${h} hour flight</div></div></div>`);
    sfx('jet');
    await new Promise(res => { flight = { d, h, dur: 2600 + h * 220, res, t0: c.time }; t0 = performance.now(); });
    sfx('land');
    const wasNext = d.id === c.route[c.stage + 1];
    const wasBack = d.id === c.route[c.stage];
    const fromWrongCity = !onTrack();
    const alive = await spend(h, false);
    busy = false; if (!alive) return;
    if (wasNext && !fromWrongCity) c.flightsGood++;
    else if (!wasNext && !wasBack) c.flightsBad++;
    iris(() => arrive(d.id, { from: c.cur, back: wasBack }));
  };
  btns.forEach((b, i) => { b.onclick = () => fly(i); b.onmouseenter = () => { setH(i); sfx('hover'); }; b.onmouseleave = () => setH(-1); });
  const back = () => { if (flight) return; sfx('click'); iris(() => arrive(c.cur, { revisit: true })); };
  $('#bk').onclick = back;
  KEYS = { '1': () => fly(0), '2': () => fly(1), '3': () => fly(2), '4': () => fly(3), ArrowRight: () => { setH((hover + 1) % 4); sfx('hover'); }, ArrowLeft: () => { setH((hover + 3) % 4); sfx('hover'); }, Enter: () => hover >= 0 && fly(hover), Escape: back };
}
function arc(x, ax, ay, bx, by) { const mx = (ax + bx) / 2, my = (ay + by) / 2 - Math.hypot(bx - ax, by - ay) * .25; x.beginPath(); x.moveTo(ax, ay); x.quadraticCurveTo(mx, my, bx, by); }

/* =========================================================
   CRIME COMPUTER
   ========================================================= */
function matches(sel) { return ALIASES.filter(a => TRAIT_CATS.every((t, i) => sel[t.id] === undefined || a.code[i] === sel[t.id])); }
function computerScreen() {
  const c = C();
  const el = screen('computer', `<div class="crt"></div>
    <div class="cc-title">C.L.U.E. CRIME COMPUTER</div><div class="cc-sub">ENTER DISGUISE CLUES \u2022 \u2191\u2193 SELECT \u2022 \u2190\u2192 CHANGE \u2022 ENTER = COMPUTE (1 HR)</div>
    <div class="traits">${TRAIT_CATS.map((t, i) => `<div class="trait" data-i="${i}"><div class="tl">${t.label.toUpperCase()}</div><div class="tv"><button data-d="-1">\u25C0</button><div class="val" id="tv${i}"></div><button data-d="1">\u25B6</button></div></div>`).join('')}</div>
    <div class="cc-notes" id="ccn"></div>
    <div class="suspects">${ALIASES.map(a => `<div class="sus" data-id="${a.id}">${ART.dossier(COAT_HEX[TRAIT_CATS[0].vals[a.code[0]]])}<div class="an">${a.name}</div><div class="at">${a.code.map((v, i) => ART.TRAIT_ICON[TRAIT_CATS[i].vals[v]]).join('')}</div></div>`).join('')}</div>
    <div class="cc-actions"><button class="cc-btn" id="ccGo">COMPUTE \u25B6</button><button class="cc-btn" id="ccClr">CLEAR</button><div class="cc-out" id="cco"></div><button class="cc-btn" id="ccBk">EXIT</button></div>`);
  SFX.play('computer', .8); sfx('beep');
  const notes = c.notes.filter(n => n.type === 'trait');
  $('#ccn').innerHTML = notes.length ? '<b>DISGUISE CLUES IN CASE FILE:</b><br>' + notes.map(n => `\u2022 ${n.text} <span style="opacity:.6">(${CITY[n.city].name})</span>`).join('<br>') : '<b>NO DISGUISE CLUES YET.</b><br>Witnesses sometimes describe what Melbey wore, ate, carried, or rode. Keep investigating!';
  let f = 0;
  const rows = $$('.trait', el);
  const render = () => {
    TRAIT_CATS.forEach((t, i) => { const v = c.sel[t.id]; const e = $('#tv' + i); e.textContent = v === undefined ? '? UNKNOWN ?' : `${ART.TRAIT_ICON[t.vals[v]] || ''} ${t.vals[v]}`; e.classList.toggle('unk', v === undefined); });
    rows.forEach((r, j) => r.classList.toggle('sel', j === f));
    const m = matches(c.sel).map(a => a.id);
    $$('.sus', el).forEach(s => { const on = m.includes(s.dataset.id); s.classList.toggle('out', !on); s.classList.toggle('match', on && m.length === 1); });
  };
  const cyc = (i, d) => { const t = TRAIT_CATS[i]; let v = c.sel[t.id]; v = v === undefined ? (d > 0 ? 0 : 3) : v + d; if (v > 3 || v < 0) delete c.sel[t.id]; else c.sel[t.id] = v; f = i; sfx('beep'); render(); };
  rows.forEach((r, i) => { $$('button', r).forEach(b => b.onclick = () => cyc(i, +b.dataset.d)); r.onclick = e => { if (!e.target.closest('button')) { f = i; render(); } }; });
  let computing = false;
  const compute = async () => {
    if (computing) return; computing = true; sfx('compute');
    const out = $('#cco'); out.textContent = 'COMPUTING';
    for (let k = 0; k < 6; k++) { await wait(220); out.textContent += '.'; }
    const alive = await spend(1, [900, 760]); if (!alive) return;
    const m = matches(c.sel);
    if (Object.keys(c.sel).length === 0) { out.innerHTML = 'NO DATA ENTERED. ENTER AT LEAST ONE CLUE.'; sfx('wrong'); }
    else if (m.length === 0) { out.innerHTML = 'NO MATCH. DOUBLE-CHECK YOUR CLUES!'; sfx('wrong'); }
    else if (m.length > 1) { out.innerHTML = `${m.length} SUSPECTS MATCH. NEED MORE CLUES.`; sfx('beep'); }
    else {
      c.warrant = m[0].id; c.computes++; out.innerHTML = `WARRANT ISSUED: ${m[0].name.toUpperCase()}`;
      const st = document.createElement('div'); st.className = 'stamp'; st.innerHTML = `WARRANT ISSUED<small>${m[0].name}</small>`; el.appendChild(st); sfx('stamp');
      setTimeout(() => sfx('promo'), 300);
    }
    computing = false;
  };
  const back = () => { if (computing) return; sfx('click'); iris(() => arrive(c.cur, { revisit: true })); };
  $('#ccGo').onclick = compute; $('#ccBk').onclick = back; $('#ccClr').onclick = () => { c.sel = {}; sfx('beep'); render(); };
  KEYS = { ArrowUp: () => { f = (f + 4) % 5; sfx('hover'); render(); }, ArrowDown: () => { f = (f + 1) % 5; sfx('hover'); render(); }, ArrowLeft: () => cyc(f, -1), ArrowRight: () => cyc(f, 1), Enter: compute, Escape: back };
  render();
}

/* =========================================================
   CASE FILE
   ========================================================= */
function caseFile(tab = 'clues') {
  const c = C(); const prevKeys = KEYS;
  const ov = document.createElement('div'); ov.className = 'overlay';
  ov.innerHTML = `<div class="notebook"><button class="nb-close" title="Close (Esc)">\u2715</button>
    <div class="nb-tabs">${[['clues', 'Clues'], ['dis', 'Disguise'], ['alm', 'Almanac'], ['stat', 'Case Status']].map(([k, n]) => `<button class="nb-tab" data-t="${k}">${n}</button>`).join('')}</div><div class="nb-body" id="nbb"></div></div>`;
  stage.appendChild(ov); sfx('page');
  const body = $('#nbb', ov);
  const show = t => {
    tab = t; $$('.nb-tab', ov).forEach(b => b.classList.toggle('on', b.dataset.t === t));
    if (t === 'clues') {
      const byCity = {}; c.notes.forEach(n => (byCity[n.city] = byCity[n.city] || []).push(n));
      const order = [...new Set(c.notes.map(n => n.city))];
      body.innerHTML = `<h2>Clue Notebook</h2>` + (order.length ? order.map(id => `<h4>${CITY[id].name}, ${CITY[id].country}</h4>` + byCity[id].map(n => `<div class="clue">${n.from ? `<i>${n.from}:</i> ` : ''}<span class="${n.ok ? 'solved' : 'raw'}">${n.text}</span></div>`).join('')).join('') : '<p>No clues yet. Investigate locations to question witnesses!</p>')
        + (Object.keys(c.visits).filter(k => !c.notes.some(n => n.city === k)).length ? `<h4>Dead ends</h4><div class="clue raw">No sightings in: ${Object.keys(c.visits).filter(k => !c.notes.some(n => n.city === k)).map(k => CITY[k].name).join(', ')}</div>` : '');
    } else if (t === 'dis') {
      body.innerHTML = `<h2>Melbey\u2019s Disguise</h2><p>Melbey is wearing one of 8 cover identities. Enter these into the Crime Computer for a warrant.</p>
        <div class="tr-grid">${TRAIT_CATS.map(tc => { const v = c.traits[tc.id]; return `<div class="tr-box"><b>${tc.label}</b><div class="v">${v ? (ART.TRAIT_ICON[v] || '') + ' ' + v : '?'}</div></div>`; }).join('')}</div>
        <p><b>Warrant:</b> ${c.warrant ? ALIAS[c.warrant].name : 'not issued yet'}</p>`;
    } else if (t === 'alm') {
      body.innerHTML = `<h2>World Almanac</h2><div class="alm-grid">${CITIES.map(k => `<div class="alm"><img src="${IMG(k.img)}" loading="lazy"><b>${k.name}</b>, ${k.country}<br>${k.info.map(x => '\u2022 ' + x).join('<br>')}</div>`).join('')}</div>`;
    } else {
      const mins = Math.floor((Date.now() - c.startReal) / 60000);
      body.innerHTML = `<h2>Case Status</h2><p>Detective: <b>${G.det.name}</b> (${RANKS[c.rank].name})<br>Stolen: the Garnet Emerald, from the ${c.museum}<br>
        Time now: <b>${fmtDay(c.time)} ${fmtTime(c.time)}</b><br>Deadline: <b>${fmtDay(c.deadline)} ${fmtTime(c.deadline)}</b> (${Math.floor(hoursLeft())} hrs left)<br>
        Cities on the trail: <b>${c.stage + 1}</b> of 7<br>Questions: <b>${c.correct}</b> correct, <b>${c.wrong}</b> wrong<br>Real time on case: <b>${mins} min</b></p>
        <p style="margin-top:14px">Trail: ${c.route.slice(0, c.stage + 1).map(id => CITY[id].name).join(' \u2192 ')} \u2192 ?</p>`;
    }
  };
  const close = () => { ov.remove(); KEYS = prevKeys; sfx('page'); };
  $('.nb-close', ov).onclick = close; ov.onclick = e => { if (e.target === ov) close(); };
  $$('.nb-tab', ov).forEach(b => b.onclick = () => { sfx('page'); show(b.dataset.t); });
  const tabs = ['clues', 'dis', 'alm', 'stat'];
  KEYS = { Escape: close, '4': close, n: close, ArrowRight: () => show(tabs[(tabs.indexOf(tab) + 1) % 4]), ArrowLeft: () => show(tabs[(tabs.indexOf(tab) + 3) % 4]) };
  show(tab);
}

/* =========================================================
   FINALE
   ========================================================= */
function cine(html) { const d = document.createElement('div'); d.className = 'cine'; d.innerHTML = html; root.appendChild(d); return d; }
async function finale() {
  const c = C(); c.over = true; c.endReal = Date.now(); busy = true;
  const city = CITY[c.cur], hide = city.locs[c.hideout];
  typer.cancel(); SFX.play('chase', .3); KEYS = {};
  // 1: chase
  const d1 = cine(`<div class="cbg" style="background-image:url(${IMG(hide.bg || city.img)});filter:brightness(.55) saturate(1.2)"></div><div class="bars"></div>
    <div class="chase-runner">${ART.melbey('run')}</div>
    <div class="cap"><div class="big">THE ${hide.n.toUpperCase()}!</div><div class="small">A figure in a long coat bolts for the exit\u2026</div></div>`);
  sfx('sting'); setTimeout(() => sfx('whoosh'), 500);
  let skip = false; const skipBtn = () => { const b = document.createElement('button'); b.className = 'btn small skip'; b.textContent = 'Skip \u25B6'; b.onclick = () => skip = true; return b; };
  d1.appendChild(skipBtn()); KEYS = { Enter: () => skip = true, Escape: () => skip = true, ' ': () => skip = true };
  const pause = async ms => { const t = Date.now(); while (Date.now() - t < ms && !skip) await wait(50); skip = false; };
  await pause(2600);
  const right = c.warrant === c.alias;
  if (!right) { busy = false; d1.remove(); return loseScreen(c.warrant ? 'wrong' : 'none'); }
  // 2: arrest
  SFX.stopMusic(.4); sfx('siren');
  const d2 = cine(`<div class="cbg" style="background-image:url(${IMG('arrest')})"></div><div class="police"></div><div class="flash"></div><div class="bars"></div>
    <div class="cap"><div class="big">GOTCHA, MELBEY!</div><div class="small">${G.det.name} makes the arrest at the ${hide.n} in ${city.name}!</div><div class="quote">${rnd(MELBEY_ARREST_QUOTES)}</div></div>`);
  d2.appendChild(skipBtn()); d1.remove();
  setTimeout(() => sfx('cuffs'), 900); setTimeout(() => SFX.play('victory'), 1400);
  SFX.say('Gotcha, Melbey! Case closed!');
  await pause(5200);
  // 3: gem recovered
  const d3 = cine(`<div class="cbg" style="background-image:url(${IMG('gem')});animation:kb 10s ease-out forwards;filter:brightness(.9)"></div><div class="flash"></div><div class="bars"></div>
    <canvas class="fx" width="1600" height="900" style="position:absolute;inset:0;z-index:3"></canvas>
    <div class="cap"><div class="big">THE GARNET EMERALD IS SAFE!</div><div class="small">Returned to the ${c.museum}. The ${AGENCY.short} Agency salutes you!</div></div>`);
  d3.appendChild(skipBtn()); d2.remove(); sfx('gem');
  const cv = $('canvas', d3), x = cv.getContext('2d');
  const sp = Array.from({ length: 90 }, () => ({ x: 800, y: 420, vx: (Math.random() - .5) * 900, vy: (Math.random() - .7) * 800, l: 1 + Math.random(), c: Math.random() < .5 ? '255,70,100' : '60,255,150' }));
  loop(dt => { x.clearRect(0, 0, 1600, 900); sp.forEach(p => { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 400 * dt; p.l -= dt * .5; if (p.l > 0) { x.fillStyle = `rgba(${p.c},${Math.min(1, p.l)})`; x.beginPath(); x.arc(p.x, p.y, 4, 0, 7); x.fill(); } }); });
  sfx('sparkle');
  await pause(3800);
  busy = false;
  iris(scoreScreen);
}
function loseScreen(why) {
  const c = C(); c.over = true;
  const msg = why === 'time' ? 'TIME\u2019S UP!' : 'MELBEY ESCAPED!';
  const sub = why === 'time' ? `The deadline passed. Melbey vanished with the Garnet Emerald\u2026 for now.`
    : why === 'wrong' ? `Your warrant was for <b>${ALIAS[c.warrant].name}</b> \u2014 but Melbey was disguised as <b>${ALIAS[c.alias].name}</b>! The judge tore up the warrant.`
      : `You found the hideout \u2014 but you had no warrant! Melbey (disguised as <b>${ALIAS[c.alias].name}</b>) strolled right past you.`;
  screen('lose', `<div class="cine"><div class="cbg" style="background-image:url(${IMG('escape')})"></div><div class="bars"></div>
    <div class="cap"><div class="big" style="color:#ff6b81">${msg}</div><div class="small">${sub}</div><div class="quote">${rnd(MELBEY_ESCAPE_QUOTES)}</div>
    <div style="display:flex;gap:16px;justify-content:center;margin-top:26px"><button class="btn gold" id="again">\uD83D\uDD0D New Case</button><button class="btn" id="rv">\uD83D\uDCDA Review Questions</button><button class="btn" id="ttl">Title</button></div></div></div>`);
  SFX.play('lose'); sfx('poof');
  const again = () => { sfx('click'); iris(briefing); };
  $('#again').onclick = again; $('#ttl').onclick = () => iris(title); $('#rv').onclick = () => iris(() => review(() => loseScreen(why)));
  KEYS = { Enter: again, Escape: () => iris(title) };
}
function loseTimeout() { busy = false; $$('.overlay').forEach(o => o.remove()); iris(() => loseScreen('time')); }

/* =========================================================
   SCORE
   ========================================================= */
function computeScore() {
  const c = C(); const mins = ((c.endReal || Date.now()) - c.startReal) / 60000;
  const total = c.correct + c.wrong; const acc = total ? c.correct / total : 0;
  const rows = [
    ['Melbey captured!', 2000, 'Case solved bonus'],
    ['Correct answers', c.correct * 250, `${c.correct} \u00D7 250`],
    ['Wrong answers', -c.wrong * 75, `${c.wrong} \u00D7 \u221275`],
    ['Accuracy bonus', Math.round(acc * 1500), `${Math.round(acc * 100)}% correct`],
    ['Smart flights', c.flightsGood * 200, `${c.flightsGood} \u00D7 200`],
    ['Wrong turns', -c.flightsBad * 150, `${c.flightsBad} \u00D7 \u2212150`],
    ['Speed bonus', Math.round(clamp((40 - mins) / 30, 0, 1) * 3000), `${Math.floor(mins)} min ${Math.round((mins % 1) * 60)} s real time`],
    ['Game hours left', Math.round(hoursLeft()) * 15, `${Math.round(hoursLeft())} hrs \u00D7 15`],
    ['Rank bonus', c.rank * 250, RANKS[c.rank].name],
  ];
  return { rows, total: Math.max(0, rows.reduce((s, r) => s + r[1], 0)), mins };
}
function scoreScreen() {
  const c = C(); const S = computeScore();
  const P = profiles(); const pr = P[G.det.id] = P[G.det.id] || { solved: 0 };
  const before = rankOf(pr.solved); pr.solved++; const after = rankOf(pr.solved); store.set('wibm_profiles', P);
  const el = screen('score', `<div class="bg" style="background-image:url(${IMG('hq')});filter:blur(4px) brightness(.4)"></div>
    <div class="screen-title">CASE CLOSED!</div><div class="screen-sub">${G.det.name} recovered the Garnet Emerald from Brysa Melbey, M.D. (alias \u201C${ALIAS[c.alias].name}\u201D)</div>
    <div class="card panel">${S.rows.map((r, i) => `<div class="sb-row" style="animation-delay:${.2 + i * .18}s"><div>${r[0]} <span class="d">${r[2]}</span></div><div class="v">${r[1] >= 0 ? '+' : ''}${r[1].toLocaleString()}</div></div>`).join('')}
      <div class="sb-total"><span>TOTAL</span><span class="v" id="tot">0</span></div></div>
    <div class="initials panel"><h2 style="font-family:Bungee;font-size:28px;color:var(--teal)">ENTER YOUR INITIALS</h2>
      <div style="color:var(--muted);font-size:17px">Type 2 letters, or use \u2191\u2193 and \u2190\u2192</div>
      <div class="init-wrap">${[0, 1].map(i => `<div class="init" data-i="${i}"><button data-d="1">\u25B2</button><div class="ch" id="ch${i}">A</div><button data-d="-1">\u25BC</button></div>`).join('')}</div>
      <button class="btn gold" id="save">\uD83C\uDFC6 Save to Hall of Fame</button>
      ${after > before ? `<div class="promo"><div class="badge">${RANKS[after].badge}</div><div>PROMOTED to <b>${RANKS[after].name}</b>!<br><span style="font-size:16px;color:var(--muted)">Next case: ${RANKS[after].deadline}-hour deadline</span></div></div>` : `<div class="promo" style="border-color:var(--line);background:none"><div>Rank: <b>${RANKS[after].name}</b> \u2022 Cases solved: ${pr.solved}</div></div>`}
      <button class="btn small" id="rv" style="margin-top:14px">\uD83D\uDCDA Review questions</button>
    </div>`);
  SFX.play('fame', 1.5);
  if (after > before) setTimeout(() => sfx('promo'), 2400);
  setTimeout(() => { const t0 = performance.now(); const L = loop(() => { const k = Math.min(1, (performance.now() - t0) / 1400); const e = $('#tot'); if (e) e.textContent = Math.round(S.total * k).toLocaleString(); if (k >= 1) L.stop = true; }); sfx('ding'); }, 300 + S.rows.length * 180);
  const ini = [0, 0]; let f = 0, saved = false;
  const render = () => { [0, 1].forEach(i => { $('#ch' + i).textContent = String.fromCharCode(65 + ini[i]); $$('.init', el)[i].classList.toggle('on', i === f); }); };
  $$('.init', el).forEach((n, i) => $$('button', n).forEach(b => b.onclick = () => { f = i; ini[i] = (ini[i] + +b.dataset.d + 26) % 26; sfx('type'); render(); }));
  const save = () => {
    if (saved) return; saved = true; sfx('promo');
    const F = store.get('wibm_fame', []);
    const entry = { ini: ini.map(v => String.fromCharCode(65 + v)).join(''), score: S.total, det: G.det.id, mins: Math.round(S.mins * 10) / 10, acc: `${c.correct}/${c.correct + c.wrong}`, date: new Date().toISOString().slice(0, 10), id: Date.now() };
    F.push(entry); F.sort((a, b) => b.score - a.score); store.set('wibm_fame', F.slice(0, 50)); G.lastFame = entry.id;
    iris(() => fame(entry.id));
  };
  $('#save').onclick = save; $('#rv').onclick = () => { sfx('click'); iris(() => review(scoreScreenAgain)); };
  function scoreScreenAgain() { pr.solved--; store.set('wibm_profiles', P); scoreScreen(); }
  KEYS = { ArrowUp: () => { ini[f] = (ini[f] + 1) % 26; sfx('type'); render(); }, ArrowDown: () => { ini[f] = (ini[f] + 25) % 26; sfx('type'); render(); },
    ArrowLeft: () => { f = 0; render(); }, ArrowRight: () => { f = 1; render(); }, Enter: save, Backspace: () => { f = 0; render(); },
    '*': e => { if (/^[a-z]$/i.test(e.key)) { ini[f] = e.key.toUpperCase().charCodeAt(0) - 65; sfx('type'); if (f === 0) f = 1; render(); } } };
  KEYS.__noM = true;
  render();
}

/* =========================================================
   HALL OF FAME
   ========================================================= */
function fame(hl) {
  const F = store.get('wibm_fame', []);
  screen('fame', `<div class="bg kenburns" style="background-image:url(${IMG('title_keyart')});filter:blur(5px) brightness(.35)"></div>
    <div class="screen-title">\uD83C\uDFC6 HALL OF FAME</div><div class="screen-sub">The ${AGENCY.short} Agency\u2019s greatest Melbey-catchers</div>
    <div class="fame-table panel">${F.length ? `<div class="fame-row head"><div>#</div><div>Initials</div><div></div><div>Detective</div><div>Score</div><div>Time</div><div>Correct</div></div>` +
      F.slice(0, 10).map((e, i) => { const d = DET[e.det] || DETECTIVES[0]; return `<div class="fame-row ${e.id === hl ? 'me' : ''}" style="animation-delay:${i * .07}s"><div class="pos">${i + 1}</div><div class="ini">${e.ini}</div><img src="${IMG(d.img)}"><div>${d.name}</div><div class="sc">${e.score.toLocaleString()}</div><div>${e.mins} min</div><div>${e.acc}</div></div>`; }).join('')
      : `<div class="empty">No captures yet. Will you be the first to catch Brysa Melbey?</div>`}</div>
    <div style="position:absolute;bottom:40px;left:0;right:0;display:flex;gap:16px;justify-content:center"><button class="btn gold" id="nc">\uD83D\uDD0D New Case</button><button class="btn" id="tt">Title Screen</button></div>`);
  if (SFX.current !== 'fame') SFX.play('fame', 1);
  if (hl) sfx('sparkle');
  const nc = () => { sfx('click'); iris(G.det ? briefing : selectDetective); };
  $('#nc').onclick = nc; $('#tt').onclick = () => { sfx('click'); iris(title); };
  KEYS = { Enter: nc, Escape: () => iris(title) };
}
function review(back) {
  const c = C(); const L = c.log.filter(l => l.q);
  screen('review', `<div class="bg" style="background-image:url(${IMG('hq')});filter:blur(5px) brightness(.35)"></div>
    <div class="screen-title">\uD83D\uDCDA STUDY REVIEW</div><div class="screen-sub">Every question from this case \u2014 ${c.correct} correct, ${c.wrong} wrong</div>
    <div class="review-list panel">${L.length ? L.map((l, i) => `<div class="rv"><div class="rq">${i + 1}. ${l.q} <span style="color:var(--muted);font-weight:400">(${CITY[l.city].name})</span></div>
      <div>${l.ok ? `<span class="ok">\u2714 ${l.correct}</span>` : `<span class="no">\u2718 ${l.pick}</span> \u2192 <span class="ok">${l.correct}</span>`}</div><div class="ff">${l.fact}</div></div>`).join('') : '<div class="empty">No questions answered.</div>'}</div>
    <button class="btn back-btn" id="bk">\u25C0 Back</button>`);
  const b = () => { sfx('click'); iris(back); };
  $('#bk').onclick = b; KEYS = { Escape: b, Enter: b };
}

/* ---------- test hooks & start ---------- */
window.__WIBM = { get G() { return G; }, get C() { return G.C; }, CITY, ALIAS, go: { title, selectDetective, briefing, arrive, departScreen, computerScreen, caseFile, finale, scoreScreen, fame, loseScreen, interview }, advance, onTrack, isFinal, matches };
boot();
})();
