/* =====================================================================
   BIRTHDAY INTRO · DRESS-UP STUDIO · MENU · STICKER BOOK
===================================================================== */
function setTitle(lines, sub) {
  $('#title').classList.toggle('solo', lines.length === 1);
  let html = '<h1 aria-label="' + lines.map(l => l.t).join(' ') + '">';
  lines.forEach((ln, li) => {
    html += '<div class="' + (ln.cls || '') + '">';
    [...ln.t].forEach((ch, i) => { html += ch === ' ' ? '<span class="sp">&nbsp;</span>' : '<span style="animation-delay:' + (li * 0.4 + i * 0.06).toFixed(2) + 's,' + (i * 0.13).toFixed(2) + 's"><i aria-hidden="true">' + ch + '</i><b>' + ch + '</b></span>'; });
    html += '</div>';
  });
  const T = $('#title'); T.style.opacity = 1; T.innerHTML = html + '</h1>' + (sub ? '<p>' + sub + '</p>' : '');
}

/* ---------- 1. the present ---------- */
Scenes._gift = {
  enter(S) {
    const I = App.intro; setTitle([{ t: 'For ' + NAME, cls: 'nm' }]);
    S.d.hearts = Array.from({ length: 26 }, () => ({ x: rand(S.w), y: rand(S.h), s: rand(8, 26), v: rand(14, 40), p: rand(TAU) }));
    S.d.size = Math.min(S.w, S.h) * 0.33;
    const cols = ['#ffc93e', '#7fe0ff', '#b784ff', '#8ef0a7', '#ff8f4f', '#ff5fa8'];
    for (let i = 0; i < 6; i++) { const left = i % 2 === 0; B3.add(S, { x: S.w * (left ? rand(0.06, 0.22) : rand(0.78, 0.94)), y: S.h * rand(0.28, 0.72), r: S.u * rand(7, 10), col: cols[i] }); }
    S.add({
      x: S.w / 2, y: S.h * 0.7, r: S.d.size * 0.66, hint: true, dz: -1,
      upd(th) { th.hint = !I.opened; },
      tap() {
        if (I.opened) return; I.opened = true; App.wantFull = true; goFull(); sfx.secret(); sfx.pop(); $('#title').style.opacity = 0; App.flash = 0.5; App.punch = 0.07; App.shake = 12;
        const sc = S.u / 7; I.lid = { t: 0, x: 0, y: 0, z: 0, vx: rand(-160, 160) * sc, vy: -1250 * sc, vz: -760 * sc, rx: 0, ry: 0, rz: 0, ax: rand(4, 7), ay: rand(-3, 3), az: rand(-4, 4) };
        Confetti.explode(S.w / 2, S.h * 0.62, 170, 0.95, sc, { toward: 0.9 }); Confetti.streamers(S.w / 2, S.h * 0.62, 9, 1, sc);
        FX.burst(S.w / 2, S.h * 0.6, { n: 40, v: 600, s: 16, life: 1.4 });
        setTimeout(() => go('_cake'), 1500);
      },
    });
  },
  bg(g, S) {
    const { w, h } = S, R0 = Math.hypot(w, h) * 0.6;
    g.fillStyle = rg(g, w / 2, h * 0.6, 0, R0, 0, '#fff0f8', 0.35, '#ffb3d9', 0.75, '#ff7fbf', 1, '#c65bd8'); g.fillRect(0, 0, w, h);
    g.save(); g.translate(w / 2, h * 0.6); g.fillStyle = 'rgba(255,255,255,.13)';
    for (let i = 0; i < 16; i++) { g.rotate(TAU / 16); g.beginPath(); g.moveTo(0, 0); g.lineTo(R0 * 1.4, -R0 * 0.14); g.lineTo(R0 * 1.4, R0 * 0.14); g.closePath(); g.fill(); }
    g.restore();
  },
  draw(g, S, t, dt) {
    const I = App.intro, sz = S.d.size, H = sz * 0.72, sc = S.u / 7;
    for (const p of S.d.hearts) { p.y -= p.v * dt; if (p.y < -30) { p.y = S.h + 30; p.x = rand(S.w); } g.globalAlpha = 0.5; heart(g, p.x + Math.sin(t + p.p) * 14, p.y, p.s, '#fff'); }
    g.globalAlpha = 1;
    // it spins, and every so often it hops as if something inside wants to get out
    I.yaw = (I.yaw || 0.5) + dt * (I.opened ? 0.35 : 0.75);
    const ph = t % 2.4, hop = !I.opened && ph < 0.55 ? Math.sin(ph / 0.55 * Math.PI) : 0, roll = hop * Math.sin(t * 22) * 0.07;
    const L = I.lid; if (L) { L.t += dt; L.vy += 1500 * sc * dt; L.x += L.vx * dt; L.y += L.vy * dt; L.z += L.vz * dt; L.rx += L.ax * dt; L.ry += L.ay * dt; L.rz += L.az * dt; }
    const pitch = 0.15, bx = S.w / 2, by = S.h * 0.7 - hop * sz * 0.16, gy = S.h * 0.7;        // nearly eye-level: tilted just enough to glimpse the top of the box
    const gq = R3.rot([0, H / 2, 0], 0, pitch, 0), gp = R3.proj(S, bx, gy + gq[1], gq[2]), sq = 0.3;
    ell(g, gp[0] + sz * 0.05, gp[1] + sz * 0.06, sz * 0.8 * (1 - hop * 0.2), sz * 0.8 * sq * (1 - hop * 0.2), 0, 'rgba(90,0,70,.2)');
    ell(g, gp[0] + sz * 0.03, gp[1] + sz * 0.03, sz * 0.62, sz * 0.62 * sq, 0, 'rgba(90,0,70,.16)');
    g.save(); g.globalCompositeOperation = 'lighter';       // light bouncing off the shiny sides onto the floor
    for (const nl of [[0, 0, -1], [0, 0, 1], [-1, 0, 0], [1, 0, 0]]) {
      const nh = R3.rot(nl, I.yaw, 0, 0), fl = Math.max(0, nh[0] * -0.55 + nh[2] * -0.83); if (fl < 0.05) continue;
      const q = R3.rot([nh[0] * sz * 1.08, H / 2, nh[2] * sz * 1.08], 0, pitch, 0), p = R3.proj(S, bx + q[0], gy + q[1], q[2]);
      g.save(); g.translate(p[0], p[1]); g.scale(1, sq); glow(g, 0, 0, sz * 0.55 * p[2], '#fff5fa', fl * fl * 0.55); g.restore();
    }
    g.restore();
    gift3D(g, S, { x: bx, y: by, size: sz, yaw: I.yaw, pitch, roll, lid: L, t });
  },
};

/* ---------- 2. the cake! ---------- */
/* Starting a new story or deleting one must be done on purpose, never by a stray tap:
   the button has to be pressed and HELD while it fills up. */
function holdBtn(b, ms, done, nudge) {
  let t0 = 0, raf = 0, step = 0;
  const end = () => { t0 = 0; cancelAnimationFrame(raf); b.classList.remove('holding'); b.style.setProperty('--hold', 0); };
  const tick = () => {
    if (!t0 || !b.isConnected) return end(); const k = Math.min(1, (performance.now() - t0) / ms); b.style.setProperty('--hold', k.toFixed(3));
    if (k * 5 > step) sfx.note(step++);
    if (k >= 1) { end(); done(); return; } raf = requestAnimationFrame(tick);
  };
  const start = () => { Snd.init(); Voice.stop(); step = 0; t0 = performance.now(); b.classList.add('holding'); tick(); };
  const tooShort = () => { if (!t0) return; end(); sfx.no(); b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); if (nudge) nudge(); };
  b.classList.add('hold');
  b.addEventListener('pointerdown', e => { e.preventDefault(); start(); });
  b.addEventListener('pointerup', tooShort);
  for (const ev of ['pointercancel', 'pointerleave']) b.addEventListener(ev, () => { if (t0) end(); });
  b.addEventListener('contextmenu', e => e.preventDefault());
  b.onclick = e => e.preventDefault();                           // a click on its own never does anything: only a full hold counts
  b.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && !e.repeat && !t0) { e.preventDefault(); start(); } });   // at a keyboard: hold the key down
  b.addEventListener('keyup', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tooShort(); } });
}
const HOLD_NEW = 1400, HOLD_DEL = 1600;
const storiesFull = () => { toast('📚', 'All 6 stories are full', 'One has to be deleted to make room'); sfx.no(); };
/* Carry on with the story in the current slot */
function resumeStory() {
  R = G.run; const start = () => { Store.save(); go(Scenes[R.page] ? R.page : 'room'); };
  G.look ? start() : openCreator(start, { quiet: true });
}
/* A brand new story in slot i: design the hero first. Nothing is saved, and the slot is not used, until she presses ✅ —
   and it only ever goes into an empty slot, so it can never replace someone else's story. */
function startNew(i, cancel) {
  if (!G.slots.some(q => !q)) { storiesFull(); if (cancel) cancel(); return; }
  openCreator(look => { if (!newStory(i)) { storiesFull(); if (cancel) cancel(); return; } G.look = look; badge('open'); Store.save(); go('room'); }, { fresh: true, cancel });
}
/* A story slot as a big card: the hero's picture, and how much has been found in that story */
function slotCard(i, tag) {
  const q = G.slots[i], box = el(tag || 'div', 'slot big' + (q ? '' : ' empty') + (q && i === G.cur ? ' cur' : ''));
  if (!q) { box.innerHTML = '<i class="plus">➕</i><div class="slotT">Empty</div>'; return box; }
  const A = q.album || albumFromRun(q.run), def = Scenes[q.run.page], nb = Object.keys(A.badges).filter(k => BADGES[k]).length, ni = Object.keys(A.items).filter(k => ITEMS[k]).length;
  const bar = (e, n, m, c) => '<div class="pbar"><span>' + e + '</span><div><b style="width:' + Math.round(n / m * 100) + '%;background:' + c + '"></b></div><em>' + n + '/' + m + '</em></div>';
  box.appendChild(heroThumb(q.look || defaultLook()));
  box.insertAdjacentHTML('beforeend', '<div class="slotT">' + (q.title ? q.title.replace(/[<>&]/g, '') : 'Story ' + (i + 1)) + '</div>' + bar('🏅', nb, Object.keys(BADGES).length, '#ffb629') + bar('💎', ni, Object.keys(ITEMS).length, '#8a63ff') +
    '<div class="slotI">' + (def ? def.icon : '📖') + ' &nbsp;👯 ' + q.run.friends.length + '</div>');
  return box;
}
/* Deleting a story asks twice, out loud. "No" is enormous; "yes" is small, has to be held down, and moves between the two questions. */
const DEL_ASK1 = 'Are you sure you want to delete your sister’s game?', DEL_ASK2 = 'I want to delete my sister’s game and go to my room in time out and be grounded.';
function confirmDelete(i, done) {
  if (!G.slots[i]) return done(false);
  const card = el('div', 'card delCard');
  const no = () => { sfx.good(); Voice.stop(); closeOverlay(); done(false); };
  const remove = () => {
    if (i === G.cur) { G.cur = null; G.run = null; G.look = null; G.album = newAlbum(); R = null; }
    G.slots[i] = null; Store.save(); sfx.pop(); Voice.stop(); closeOverlay(); done(true);
  };
  const ask = n => {
    const q = n === 1 ? DEL_ASK1 : DEL_ASK2; sfx.no();
    card.innerHTML = ''; card.appendChild(slotCard(i));
    card.insertAdjacentHTML('beforeend', '<p class="delQ">' + q + '</p><div class="delRow' + (n === 2 ? ' flip' : '') + '"><button class="delNo">No!</button><button class="delYes">' + (n === 1 ? 'yes, I want to get in trouble' : 'yes') + ' <small>(hold)</small></button></div>');
    card.querySelector('.delNo').onclick = no;
    holdBtn(card.querySelector('.delYes'), HOLD_DEL, () => { n === 1 ? ask(2) : remove(); });   // a tap does nothing: each yes has to be held down until it fills up
    Voice.say(q, true);
  };
  ask(1); openOverlay(card, null);
}
/* The screen after the cake: carry on with a saved story, or start a new game in an empty slot */
function openStart(view) {
  syncSlot(); const card = el('div', 'card startCard');
  const saves = () => G.slots.map((q, i) => q ? i : -1).filter(i => i >= 0);
  const play = i => { sfx.good(); Voice.stop(); closeOverlay(); useSlot(i); Store.save(); resumeStory(); };
  const main = () => {
    const sv = saves(); card.classList.remove('wide');
    const cont = '<button class="startB go' + (sv.length ? '' : ' off') + '" id="stGo"' + (sv.length ? '' : ' disabled') + '><span id="stPic"><i>▶️</i></span><b>Continue</b></button>';
    const nw = '<button class="startB' + (sv.length ? ' small' : '') + '" id="stNew"><i>✨</i><b>New Game</b>' + (sv.length ? '<small>press and hold</small>' : '') + '</button>';
    card.innerHTML = '<h2>' + NAME + '’s Storybook</h2><div class="row startRow">' + (sv.length ? cont + nw : nw + cont) + '</div>';   // with a saved story, Continue comes first and biggest
    if (sv.length) { const last = G.cur != null && G.slots[G.cur] ? G.cur : sv[0], pic = card.querySelector('#stPic'); pic.innerHTML = ''; pic.appendChild(heroThumb(G.slots[last].look || defaultLook())); }
    const bn = card.querySelector('#stNew');
    if (sv.length) holdBtn(bn, HOLD_NEW, () => { sfx.good(); pickNew(); }, () => Voice.say('Keep holding the sparkles to start a brand new story!', true));   // other stories are saved: a tap is not enough
    else bn.onclick = () => { Snd.init(); sfx.good(); pickNew(); };
    card.querySelector('#stGo').onclick = () => { if (!sv.length) return; Snd.init(); Voice.stop(); if (sv.length === 1) play(sv[0]); else pickOne(); };
  };
  const grid = (title, cols) => {
    card.classList.add('wide'); card.innerHTML = '<button class="x" id="stBack">←</button><h2>' + title + '</h2><div class="slotGrid" id="stSlots"></div>';
    card.querySelector('#stBack').onclick = () => { sfx.tap(); Voice.stop(); main(); };
    const row = card.querySelector('#stSlots'); if (cols < 3) row.style.gridTemplateColumns = 'repeat(' + cols + ',minmax(0,300px))'; return row;
  };
  const pickOne = () => {                                    // more than one saved story: choose by the hero's picture
    sfx.tap(); const sv = saves(), row = grid('Who is playing?', sv.length);
    for (const i of sv) { const b = slotCard(i, 'button'); b.onclick = () => play(i); row.appendChild(b); }
    Voice.say('Tap your own hero!', true);
  };
  const pickNew = () => {                                    // a new game goes into an empty slot that she picks herself
    Voice.stop(); const full = !G.slots.some(q => !q), row = grid(full ? 'Every spot is full!' : 'Pick an empty spot', 3);
    const fullLine = 'Every spot is full! Ask a grown-up to help make room.';
    G.slots.forEach((q, i) => {
      const b = slotCard(i, q ? 'div' : 'button');
      if (!q) b.onclick = () => { Snd.init(); sfx.good(); Voice.stop(); closeOverlay(); startNew(i, () => openStart('new')); };     // ✕ in character design comes back to the slots
      else {
        const del = el('button', 'slotDel', '🗑️'); del.onclick = e => { e.stopPropagation(); Voice.stop(); closeOverlay(); confirmDelete(i, () => openStart('new')); }; b.appendChild(del);
        b.onclick = () => { sfx.no(); b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); Voice.say(full ? fullLine : 'That spot is taken! Pick an empty one.', true); };
      }
      row.appendChild(b);
    });
    Voice.say(full ? fullLine : 'Pick an empty spot for your new story!', true);
  };
  (view === 'new' ? pickNew : main)(); openOverlay(card, null);   // she has to choose, so tapping outside does nothing
}
function cakeBoom(S) {
  if (App.S !== S || S.d.gone > 0) return; const d = S.d, I = App.intro, by = d.cy - d.W * 0.45;
  sfx.boom(); App.shake = 28; App.flash = 0.95; App.punch = 0.11;
  Confetti.explode(d.cx, by, 230, 1.15, S.u / 7, { z: 140, toward: 0.8 }); Confetti.streamers(d.cx, by, 10, 1.1, S.u / 7, 140);
  Confetti.explode(d.cx, by, 22, 0.8, S.u / 7, { z: 120, toward: 0.6, ball: 1, big: 2, cols: ['#ff7fbf', '#ffa6d6', '#fff6fb', '#ffc9e6'] });   // flying cake crumbs
  if (S.b3) for (const b of S.b3) if (b.alive) { const dx = b.wx - d.cx, dy = b.wy - d.cy; b.vx += Math.sign(dx) * 500; b.vy += dy * 0.8 - 200; b.vz += rand(-300, 300); b.vyaw += rand(-8, 8); }
  FX.burst(d.cx, d.cy - d.W * 0.4, { n: 32, v: 900, s: 18, life: 1.4 }); FX.ring(d.cx, d.cy - d.W * 0.4, '#fff', S.u * 60);
  d.gone = 9; d.rain = 3; d.wish = d.wish || { t: 0 }; I.boomed = true;
  if (I.starting) return; I.starting = true;
  // straight after the pop: New Game or Continue (nothing waits for the storyteller to finish)
  sfx.good();
  Voice.say('Hooray! Your birthday wish flew away, into the storybook! Let us go and find it!', true, () => { if ($('#stNew')) Voice.say(G.slots.some(Boolean) ? 'Tap your hero to keep playing! For a brand new story, press the sparkles and hold on.' : 'Tap the sparkles to start a new game!', true); });
  setTimeout(() => { if (App.S !== S || I.started) return; I.started = true; goFull(); openStart(); }, 1500);
}
Scenes._cake = {
  enter(S) {
    const I = App.intro; setTitle([{ t: 'Happy Birthday' }, { t: NAME + '!', cls: 'nm' }]); I.starting = I.started = false;
    const W = Math.min(S.w * 0.46, S.h * 0.4), cx = S.w / 2, cy = S.h * 0.87;
    S.d = { W, cx, cy, lit: Array(AGE).fill(true), gone: 0, pop: 1, rain: 0, wish: I.boomed ? { t: 0 } : null, cands: [], yaw: 0.4 };
    const d = S.d;
    const blow = (i, all) => { if (App.S !== S || !d.lit[i] || d.gone > 0) return; d.lit[i] = false; if (!all) sfx.puff(); const c = d.cands[i]; if (c) FX.smoke(c.x, c.y - c.h * 0.5, all ? 2 : 5); if (!all && d.lit.every(v => !v)) setTimeout(() => cakeBoom(S), 180); };
    S.add({ x: cx, y: cy - W * 0.36, r: W * 0.45, dz: -2, tap() { if (d.gone > 0) return; d.lit.forEach((v, i) => v && blow(i, 1)); cakeBoom(S); } });   // tapping the cake pops it straight away
    for (let i = 0; i < AGE; i++) S.add({ x: cx, y: cy - W * 0.9, r: W * 0.055, hint: true, dz: -3, upd(th) { const c = d.cands[i]; if (c) { th.x = c.x; th.y = c.y; } th.hint = d.lit[i] && d.gone <= 0; }, tap() { if (!d.lit[i] || d.gone > 0) return false; blow(i); } });
    const cols = ['#ff5fa8', '#ffc93e', '#7fe0ff', '#b784ff', '#8ef0a7', '#ff8f4f'];
    for (let i = 0; i < 10; i++) { const left = i % 2 === 0; B3.add(S, { x: S.w * (left ? rand(0.04, 0.22) : rand(0.78, 0.96)), y: S.h * rand(0.28, 0.72), r: S.u * rand(6.5, 9.5), col: cols[i % cols.length], pat: i === 3 ? 'num' : undefined }); }
    if (!I.tune) {
      I.tune = true; Music.stop(); const dur = playBirthdayTune(); setTimeout(() => { if (App.S && App.S.id === '_cake') Music.play('party'); }, dur * 1000 + 500);   // not if the story has already begun
      setTimeout(() => Voice.say('Happy birthday {N}! Tap the candles to blow them out, and make a wish!', true), 400);
      Voice.preload('Hooray! Your birthday wish flew away, into the storybook! Let us go and find it!');
    } else Music.play('party');
    Voice.preload('Tap your hero to keep playing! For a brand new story, press the sparkles and hold on.');
  },
  bg(g, S) {
    const { w, h } = S, rn = RNG(5);
    g.fillStyle = lg(g, 0, 0, 0, h, 0, '#ff8cc6', 0.55, '#ffb9dc', 1, '#ffd6ea'); g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(255,255,255,.1)'; const sw = Math.max(40, w / 14); for (let x = 0; x < w; x += sw * 2) g.fillRect(x, 0, sw, h);
    g.save(); g.globalCompositeOperation = 'lighter'; glow(g, w / 2, h * 0.62, Math.min(w, h) * 0.75, '#fff3c9', 0.75); g.restore();
    for (let i = 0; i < 40; i++) { g.globalAlpha = 0.5; star(g, rn() * w, rn() * h * 0.8, 3 + rn() * 7, '#fff'); } g.globalAlpha = 1;
    // floor + table
    g.fillStyle = lg(g, 0, h * 0.86, 0, h, 0, '#f58ac0', 1, '#d966a9'); g.fillRect(0, h * 0.9, w, h * 0.1);
    const tw = Math.min(w * 0.82, h * 1.2), ty = h * 0.845;
    rr(g, w / 2 - tw / 2, ty, tw, h * 0.2, 18, lg(g, 0, ty, 0, h, 0, '#fff', 1, '#ffd9ec'));
    g.fillStyle = '#ff9fcc'; for (let x = w / 2 - tw / 2 + 14; x < w / 2 + tw / 2 - 4; x += 28) { g.beginPath(); g.arc(x, ty + 22, 12, 0, Math.PI); g.fill(); }
    // bunting
    const FL = ['#ff5fa8', '#ffe066', '#7fe0ff', '#b784ff', '#8ef0a7'];
    for (let row = 0; row < 2; row++) {
      const n = 14, y0 = h * (0.012 + row * 0.02), sag = h * (0.07 + row * 0.03);
      g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 2; g.beginPath();
      for (let i = 0; i <= n; i++) { const k = i / n, x = k * w, y = y0 + Math.sin(k * Math.PI) * sag * (row ? 0.6 : 1); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke();
      if (row) continue;
      for (let i = 0; i < n; i++) { const k = (i + 0.5) / n, x = k * w, y = y0 + Math.sin(k * Math.PI) * sag, s = w / n * 0.36; g.beginPath(); g.moveTo(x - s, y - 2); g.lineTo(x + s, y - 2); g.lineTo(x, y + s * 1.9); g.closePath(); g.fillStyle = FL[i % FL.length]; g.fill(); }
    }
  },
  draw(g, S, t, dt) {
    const d = S.d;
    if (d.rain > 0) { d.rain -= dt; Confetti.rain(S.w, 2, S.u / 7); }
    d.yaw += dt * 0.55;
    if (d.gone > 0) { d.gone -= dt; if (d.gone <= 0) { d.lit.fill(true); d.pop = 0; sfx.boing(); FX.sparkle(d.cx, d.cy - d.W * 0.4, 24); } }
    else {
      d.pop = Math.min(1, d.pop + dt * 2.2); const k = d.pop < 1 ? Math.max(0.01, 1 + Math.sin(d.pop * Math.PI) * 0.25 - (1 - d.pop)) : 1;
      g.save(); g.translate(d.cx, d.cy); g.scale(k, k); g.translate(-d.cx, -d.cy);
      d.cands = cake3D(g, d.cx, d.cy - d.W * 0.09, d.W, { yaw: d.yaw, t, lit: d.lit, sq: Math.sin(t * 2.2) * 0.012 }); g.restore();
    }
  },
  over(g, S, t, dt) {
    const d = S.d; if (!d.wish) return; d.wish.t += dt; const k = d.wish.t;
    const x = S.w / 2 + Math.sin(k * 0.9) * S.w * 0.36, y = S.h * 0.4 + Math.sin(k * 1.7) * S.h * 0.16 - Math.min(1, k) * 0;
    if (Math.random() < dt * 30) FX.add({ x, y, vx: rand(-20, 20), vy: 30, g: 30, max: 0.8, s: rand(6, 12), c: pick(['#fff', '#ffd1f0', '#ff7fd0']), k: 'spark', rot: rand(TAU), vr: 3, drag: 1 });
    drawWish(g, x, y, S.u * 5, t);
  },
};

/* ---------- 3. the dress-up studio ---------- */
function heroThumb(look, zoom) {
  const c = document.createElement('canvas'); c.width = 150; c.height = 180; const g = c.getContext('2d'); g.lineJoin = g.lineCap = 'round';
  if (zoom) drawHero(g, 75, 243, 200, 1.3, look, { noShadow: true }); else drawHero(g, 75, 172, 116, 1.3, look, { noShadow: true });
  return c;
}
function openCreator(done, o = {}) {              // o.edit: opened from the 👗 button · closing without ✅ keeps the old look
  // o.fresh: designing the hero of a story that does not exist yet · ✅ hands the look to done(), closing calls o.cancel()
  const had = !!G.look && !o.fresh, look = Object.assign({}, (!o.fresh && G.look) || HERO_PRESETS[0]); delete look.n;
  const card = el('div', 'card');
  card.innerHTML = '<button class="x" id="crX">✕</button><h2>✨ Dress up ' + NAME + '! ✨</h2><div class="creator"><canvas id="crPrev" width="560" height="720" style="width:min(36vmin,270px);height:min(46vmin,346px)"></canvas>' +
    '<div style="flex:1;min-width:min(280px,80vw)"><div class="tabs" id="crTabs"></div><div id="crOpts"></div></div></div>' +
    '<div class="row" style="align-items:center"><button class="mb" id="crRand"><i>🎲</i>Surprise!</button>' + (o.edit ? '<button class="mb" id="crNo"><i>↩️</i>Cancel</button>' : '') + '<button class="big" id="crOk" style="animation:none">✅ Ready!</button></div>';
  const TABS = [['⭐', 'preset'], ['💇', 'style'], ['🎨', 'hair'], ['🖐️', 'skin'], ['👗', 'outfit'], ['🌈', 'dress'], ['👑', 'hat'], ['🦋', 'extra'], ['👓', 'face']];
  let tab = 'preset';
  const tabsEl = card.querySelector('#crTabs'), opts = card.querySelector('#crOpts');
  const render = () => {
    tabsEl.innerHTML = ''; opts.innerHTML = '';
    for (const [e, k] of TABS) { const b = el('button', 'tab' + (k === tab ? ' on' : ''), e); b.onclick = () => { sfx.tap(); tab = k; render(); }; tabsEl.appendChild(b); }
    const add = (node, sel, fn) => { const b = el('button', 'opt' + (sel ? ' sel' : '')); b.appendChild(node); b.onclick = () => { sfx.note((Math.random() * 6) | 0); fn(); render(); }; opts.appendChild(b); };
    if (tab === 'preset') HERO_PRESETS.forEach(p => { const same = Object.keys(look).every(k => look[k] === p[k]); add(heroThumb(p), same, () => { Object.assign(look, p); delete look.n; }); });
    else if (tab === 'hair' || tab === 'skin' || tab === 'dress') LOOKS[tab].forEach((c, i) => { const sw = el('div'); sw.style.cssText = 'width:clamp(44px,8.5vmin,66px);height:clamp(44px,8.5vmin,66px);border-radius:50%;box-shadow:inset 0 0 0 2px rgba(0,0,0,.08);background:' + c; add(sw, look[tab] === i, () => { look[tab] = i; }); });
    else for (let i = 0; i < LOOKS[tab]; i++) { const lk = Object.assign({}, look, { [tab]: i }); add(heroThumb(lk, tab === 'style' || tab === 'hat' || tab === 'face'), look[tab] === i, () => { look[tab] = i; }); }
  };
  render();
  card.querySelector('#crRand').onclick = () => { sfx.sparkle(); for (const k of ['style', 'outfit', 'hat', 'extra', 'face']) look[k] = (Math.random() * LOOKS[k]) | 0; for (const k of ['hair', 'skin', 'dress']) look[k] = (Math.random() * LOOKS[k].length) | 0; render(); };
  const pc = card.querySelector('#crPrev'), pg = pc.getContext('2d'); let alive = true;
  (function loop() { if (!alive || !pc.isConnected && pc._seen) return; pc._seen = pc.isConnected; pg.clearRect(0, 0, 560, 720); pg.lineJoin = pg.lineCap = 'round'; drawHero(pg, 280, 690, 520, App.t, look, { wave: Math.sin(App.t * 0.8) > 0.5, happy: Math.sin(App.t * 0.8) > 0.5 }); requestAnimationFrame(loop); })();
  const finish = keep => {
    if (!alive) return; alive = false; keep ? sfx.good() : sfx.tap(); closeOverlay();
    if (o.fresh) { if (keep) done(look); else if (o.cancel) o.cancel(); return; }
    if (keep || !had) G.look = look; Store.save(); if (done) done();
  };
  card.querySelector('#crOk').onclick = () => finish(true);
  card.querySelector('#crX').onclick = () => finish(false);
  if (o.edit) card.querySelector('#crNo').onclick = () => finish(false);
  openOverlay(card, () => finish(false));                    // tapping outside the card closes it too
  if (!o.edit && !o.quiet) Voice.say('Pick your hero! Then dress her up, any way you like.', true);
}

/* ---------- 4. menu: six stories, each with its own hero, sticker book and treasures ---------- */
function openMenu() {
  Voice.stop(); syncSlot(); const card = el('div', 'card wide');
  const tog = (k, e, n) => '<button class="mb' + (G.opts[k] ? ' sel' : '') + '" data-t="' + k + '"><i>' + e + '</i>' + n + '</button>';
  card.innerHTML = '<button class="x">✕</button><h2>🏠 ' + NAME + '’s Storybook</h2>' +
    '<div class="row"><button class="mb" data-a="back"><i>▶️</i>Keep reading</button><button class="mb" data-a="cake"><i>🎂</i>Birthday cake</button>' +
    tog('read', '🗣️', 'Read to me') + tog('music', '🎵', 'Music') + tog('snd', '🔔', 'Sounds') + '</div>' +      // the sound switches sit at the top, never below the fold
    '<h3>📚 Stories — each one saves by itself and has its own hero, friends, stickers and treasures</h3><div class="slotGrid" id="slots"></div>' +
    '<p class="note">To start a new story, <b>press and hold</b> ➕ on an empty spot. 🗑️ asks twice before it deletes a story.</p>' +
    '<p style="font-size:clamp(10px,1.6vmin,13px);opacity:.75;margin-top:10px">Music by Kevin MacLeod (incompetech.com), Creative Commons Attribution 4.0 · Voices made with Kokoro</p>';
  const slots = card.querySelector('#slots');
  const drawSlots = () => {
    slots.innerHTML = '';
    G.slots.forEach((s, i) => {
      if (!s) { const box = el('div', 'slot big empty'); box.innerHTML = '<button class="slotNew" data-n="' + i + '"><i>➕</i>New story<small>press and hold</small></button>'; slots.appendChild(box); return; }
      const box = slotCard(i);
      box.insertAdjacentHTML('beforeend', '<div class="slotB"><button class="tab on" data-l="' + i + '">▶</button><button class="tab" data-r="' + i + '">✏️</button>' + (i === G.cur ? '' : '<button class="tab" data-d="' + i + '">🗑️</button>') + '</div>');
      slots.appendChild(box);
    });
    slots.querySelectorAll('[data-l]').forEach(b => b.onclick = () => { const i = +b.dataset.l; sfx.good(); closeOverlay(); if (i !== G.cur || !App.S.def.world) { useSlot(i); Store.save(); resumeStory(); } });
    slots.querySelectorAll('[data-r]').forEach(b => b.onclick = () => { const i = +b.dataset.r, t = window.prompt('A name for this story:', G.slots[i].title || ''); if (t != null) { G.slots[i].title = t.trim().slice(0, 18); Store.save(); drawSlots(); } });
    slots.querySelectorAll('[data-d]').forEach(b => b.onclick = () => { const i = +b.dataset.d; if (i === G.cur) return; closeOverlay(); confirmDelete(i, openMenu); });
    slots.querySelectorAll('[data-n]').forEach(b => holdBtn(b, HOLD_NEW, () => { sfx.good(); closeOverlay(); startNew(+b.dataset.n); }));
  };
  drawSlots();
  card.querySelector('.x').onclick = closeOverlay;
  card.querySelectorAll('[data-t]').forEach(b => b.onclick = () => toggleOpt(b.dataset.t));
  card.querySelectorAll('[data-a]').forEach(b => b.onclick = () => {
    const a = b.dataset.a; sfx.tap();
    if (a === 'back') closeOverlay();
    else if (a === 'cake') { closeOverlay(); go('_cake'); }
  });
  openOverlay(card, closeOverlay);
}
function syncHud() {
  for (const [id, k] of [['#bRead', 'read'], ['#bMusic', 'music']]) { const b = $(id); b.classList.toggle('off', !G.opts[k]); b.setAttribute('aria-pressed', G.opts[k] ? 'true' : 'false'); }
  document.querySelectorAll('[data-t]').forEach(b => b.classList.toggle('sel', !!G.opts[b.dataset.t]));
}
/* The sound switches: 🗣️ voice, 🎵 music, 🔔 sounds.  The top-bar buttons and the menu both come through here.
   Every press answers back, so a child can hear and see which way the switch went. */
const optAt = {};
function toggleOpt(k) {
  const now = performance.now(); if (now - (optAt[k] || 0) < 350) return; optAt[k] = now;     // one press is one switch, even if a tablet reports the tap twice
  Snd.init(); const on = G.opts[k] = !G.opts[k]; Snd.apply(); syncHud(); Store.save();
  if (k === 'music') { if (on) { Music.wakeUp(); sfx.good(); } else sfx.puff(); }
  else if (k === 'snd') { if (on) sfx.good(); }
  else if (on) { const S = App.S; if (S && S.told && !overlayOpen()) Voice.say(S.told, true); else Voice.say('Okay! I will read the story to you.', true); }
  else { Voice.stop(); sfx.puff(); }
}

/* ---------- 5. the sticker book (one per story — the hero's picture shows whose it is) ---------- */
function whoseCard(card) { const h = card.querySelector('h2'); if (!h || !G.look) return; const c = heroThumb(G.look); c.className = 'who'; h.prepend(c); }
function openAlbum(tab = 'friends') {
  Voice.stop(); const A = G.album, card = el('div', 'card');
  const cnt = o => Object.keys(o).length;
  const TABS = [['friends', '👯', cnt(A.friends), FRIEND_IDS.length], ['badges', '🏅', cnt(A.badges), cnt(BADGES)], ['endings', '📚', cnt(A.endings), cnt(ENDINGS)]];
  const render = () => {
    card.innerHTML = '<button class="x">✕</button><h2>📖 ' + NAME + '’s Sticker Book</h2><div class="tabs"></div><div class="grid"></div><p style="margin-top:12px">🗺️ Pages explored: <b>' + Math.min(20, Object.keys(A.pages).filter(p => Scenes[p] && Scenes[p].world && p !== 'secret').length) + ' / 20</b></p>';
    whoseCard(card);
    card.querySelector('.x').onclick = closeOverlay;
    const tb = card.querySelector('.tabs'), grid = card.querySelector('.grid');
    for (const [k, e, n, m] of TABS) { const b = el('button', 'tab' + (k === tab ? ' on' : ''), e + '<small>' + n + '/' + m + '</small>'); b.onclick = () => { sfx.tap(); tab = k; render(); }; tb.appendChild(b); }
    const cell = (found, icon, name, r, sub, count) => { const c = el('div', 'st' + (found ? '' : ' no')); c.style.setProperty('--rc', RARITY[r].c); if (typeof icon === 'string') c.innerHTML = '<i>' + icon + '</i>'; else c.appendChild(icon); c.insertAdjacentHTML('beforeend', '<div>' + name + '</div>' + (sub ? '<div class="rr">' + sub + '</div>' : '') + (count > 1 ? '<div class="ct">×' + count + '</div>' : '')); grid.appendChild(c); };
    if (tab === 'friends') for (const id of FRIEND_IDS) {
      const F = FRIENDS[id], r = id === 'sprinkles' ? 4 : 1;
      if (A.friends[id]) { const c = document.createElement('canvas'); c.width = c.height = 168; F.draw(c.getContext('2d'), 84, 158, 124, 1.2, {}); cell(true, c, F.n, r, F.what.replace('the ', '')); } else cell(false, '❓', '???', r, id === 'sprinkles' ? 'secret' : '');
    }
    else if (tab === 'badges') for (const id in BADGES) { const b = BADGES[id]; cell(!!A.badges[id], b.e, A.badges[id] ? b.n : (b.h || '???'), b.r, RARITY[b.r].n); }
    else for (const id in ENDINGS) { const e = ENDINGS[id]; cell(!!A.endings[id], e.e, A.endings[id] ? e.n : '???', e.r, RARITY[e.r].n, A.endings[id]); }
  };
  render(); openOverlay(card, closeOverlay);
}

/* ---------- 6. the treasure collection: 20 collectibles in five rarities ---------- */
function openTreasures() {
  Voice.stop(); const A = G.album, card = el('div', 'card'), ids = Object.keys(ITEMS), found = ids.filter(i => A.items[i]).length;
  let html = '<button class="x">✕</button><h2>💎 ' + NAME + '’s Treasures<small>' + found + ' / ' + ids.length + '</small></h2>';
  RARITY.forEach((Q, r) => {
    const list = ids.filter(i => ITEMS[i].r === r), got = list.filter(i => A.items[i]).length;
    html += '<div class="tier" style="--rc:' + Q.c + '"><div class="tierH"><b>' + Q.n + '</b><span>' + '★'.repeat(r + 1) + '<i>' + '★'.repeat(4 - r) + '</i> &nbsp;' + Q.d + '</span><em>' + got + ' / ' + list.length + '</em></div><div class="tierG">';
    for (const id of list) {
      const it = ITEMS[id], n = A.items[id] || 0, where = it.at && Scenes[it.at] ? Scenes[it.at].icon : '❓';
      html += n ? '<div class="tr"><i>' + it.e + '</i><div>' + it.n + '</div>' + (n > 1 ? '<span class="ct">×' + n + '</span>' : '') + '</div>'
        : '<div class="tr no"><span class="wh">' + where + '</span><i>' + it.e + '</i><div>? ? ?</div></div>';
    }
    html += '</div></div>';
  });
  card.innerHTML = html; whoseCard(card); card.querySelector('.x').onclick = closeOverlay; openOverlay(card, closeOverlay);
}
