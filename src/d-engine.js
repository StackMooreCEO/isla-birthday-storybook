/* =====================================================================
   ENGINE — pages, input, the hero's party, picture choices, rewards
===================================================================== */
const Scenes = {};
const FONT = 'ui-rounded,"SF Pro Rounded","Baloo 2","Nunito","Comic Sans MS",system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji"';
const App = { cv: null, g: null, w: 0, h: 0, sh: 0, u: 1, dpr: 1, t: 0, dt: 0.016, last: 0, S: null, busy: false, shake: 0, punch: 0, idle: 0, flash: 0, ptr: { x: 0, y: 0, down: false } };
const Bub = [];

/* ---------- layout ---------- */
function resize() {
  const w = Math.max(2, window.innerWidth), h = Math.max(2, window.innerHeight);
  let s = Math.min(window.devicePixelRatio || 1, 2); if (w * h * s * s > 2.4e6) s = Math.sqrt(2.4e6 / (w * h));
  App.w = w; App.h = h; App.dpr = s; App.cv.width = Math.round(w * s); App.cv.height = Math.round(h * s);
  App.fdpr = Math.min(s, 1.25); App.fcv.width = Math.round(w * App.fdpr); App.fcv.height = Math.round(h * App.fdpr);   // the confetti layer is soft-edged anyway, so it can be coarser (much faster on tablets)
  GLX.resize(w, h);
  if (App.S) { const told = App.S.told; startScene(App.S.id); App.S.told = told; if (told) fitText(); }
}
function stageH() { const p = $('#panel'); return p.classList.contains('hide') ? App.h : App.h - p.offsetHeight * 0.84; }
function setUI(story) { $('#hud').classList.toggle('hide', !story); $('#panel').classList.toggle('hide', !story); $('#title').classList.toggle('hide', story); if (story) { const b = $('#tBtns'); if (b) b.remove(); } }

/* ---------- scenes ---------- */
function startScene(id) {
  const def = Scenes[id], sh = stageH();
  const S = { id, def, w: App.w, h: App.h, sh, u: Math.min(App.w, sh) / 100, things: [], d: {}, time: 0, party: [], jump: {}, wish: null, gold: null, hintT: 0, hintTh: null };
  S.add = th => { S.things.push(th); return th; };
  App.S = S; FX.clear(); Bub.length = 0; App.idle = 0;
  App.drag = null;
  if (def.enter) def.enter(S);
  if (def.toys) def.toys(S);                                // things she can pick up and move
  const useGL = def.shader && GLX.has(def.shader);
  $('#gl').style.display = useGL ? 'block' : 'none';
  S.bgc = null;
  if (def.bg && !useGL) {
    const c = document.createElement('canvas'); c.width = App.cv.width; c.height = App.cv.height;
    const gb = c.getContext('2d'); gb.setTransform(App.dpr, 0, 0, App.dpr, 0, 0); gb.lineJoin = gb.lineCap = 'round';
    def.bg(gb, S); S.bgc = c;
  }
  if (def.world && R) {
    if (!def.noWish) S.wish = { x: S.w * 0.5, y: -40, tx: S.w * rand(0.3, 0.7), ty: S.sh * rand(0.2, 0.5), r: S.u * 4.2, t: 0, hop: 0, state: 'play', vx: 0, vy: 0 };
    if (R.steps > 2 && Math.random() < 0.05) S.gold = { on: false, wait: rand(4, 11), x: -60, y: S.sh * rand(0.12, 0.4), r: S.u * 4.5, t: 0, y0: 0 };
  }
  return S;
}
const wishColor = () => ({ woods: '#7fdc6a', ice: '#6fd0ff', space: '#b784ff' }[(R && R.worlds.find(w => w === 'woods' || w === 'ice' || w === 'space'))] || '#ff7fd0');

function drawParty(g, S, t, dt) {
  const hd = S.def.hero; S.party.length = 0; if (!hd || !R) return;
  const H = hd.s * Math.min(S.sh, S.w * 0.95), dir = hd.dir || 1, fl = hd.float ? 1 : 0;
  const x = hd.x * S.w, y = hd.y * S.sh + (fl ? Math.sin(t * 1.5) * S.u * 1.4 : 0);
  const J = S.jump;
  const jy = id => { const j = J[id]; if (!j) return 0; j.v -= S.u * 400 * dt; j.y += j.v * dt; if (j.y <= 0) { delete J[id]; return 0; } return j.y; };
  let wi = 0, fi = 0;
  const pals = R.friends, list = [];
  for (const id of pals) {
    if (S.away && S.away[id]) continue;                      // busy helping somewhere else on the page
    const F = FRIENDS[id]; let px, py, ph;
    if (F.fly) { ph = H * 0.4; px = x + dir * H * (0.36 + 0.4 * fi); py = y - H * (1.0 + 0.2 * (fi % 2)) + Math.sin(t * 2 + fi * 1.7) * S.u * 1.3; fi++; }
    else { ph = H * 0.6; px = x + dir * H * (0.52 + 0.47 * wi); py = y + (fl ? Math.sin(t * 1.5 + wi + 1) * S.u * 1.4 : 0) + H * 0.02 * (wi % 2); wi++; }
    px = clamp(px, ph * 0.5, S.w - ph * 0.5);
    list.push({ id, x: px, y: py, H: ph, fly: F.fly });
  }
  // draw walkers back-to-front, hero, then flyers
  for (let i = list.length - 1; i >= 0; i--) { const m = list[i]; if (m.fly) continue; FRIENDS[m.id].draw(g, m.x, m.y - jy(m.id), m.H, t, { flip: dir < 0, happy: !!J[m.id] }); }
  const hj = jy('hero');
  drawHero(g, x, y, H, t, G.look, { jump: hj, happy: hj > 0, wave: S.time < 2.2 || hj > 0, flip: hd.flip, tiara: has('tiara'), helmet: hd.helmet, noShadow: fl });
  for (const m of list) { if (!m.fly) continue; FRIENDS[m.id].draw(g, m.x, m.y - jy(m.id), m.H, t, { flip: dir < 0, happy: !!J[m.id] }); }
  S.party.push({ id: 'hero', x, y, H }); for (const m of list) S.party.push(m);
}
function tapMember(S, m) {
  S.jump[m.id] = { y: 0.01, v: S.u * 88 };
  if (m.id === 'hero') { sfx.giggle(); FX.hearts(m.x, m.y - m.H * 0.8, 5); return; }
  const F = FRIENDS[m.id], hints = S.def.hints ? S.def.hints(S) : null; sfx.boing();
  if (hints && hints.length && Math.random() < 0.7) { const h = pick(hints); say(m.x, m.y - m.H, h[0], '@' + m.id + ' ' + h[1], true); }   // each friend helps in their own voice
  else say(m.x, m.y - m.H, pick(['💖', '🎂', '😊', '🎈']), '@' + m.id + ' ' + pick(F.say), true);
}

/* ---------- speech bubbles (pictures, with a spoken line) ---------- */
function say(x, y, pic, voice, force) { Bub.length = 0; Bub.push({ pic, x, y, life: 0, max: 3.2 }); if (voice) Voice.say(voice, force); }
function drawBubbles(g, S, dt) {
  for (let i = Bub.length - 1; i >= 0; i--) {
    const b = Bub[i]; b.life += dt; if (b.life > b.max) { Bub.splice(i, 1); continue; }
    const fs = clamp(S.u * 4.6, 20, 40); g.font = '800 ' + fs + 'px ' + FONT;
    const tw = g.measureText(b.pic).width, bw = tw + fs * 1.1, bh = fs * 1.75;
    const bx = clamp(b.x - bw / 2, 8, S.w - bw - 8), by = Math.max(8, b.y - bh - fs * 0.6), k = Math.min(1, b.life * 7), a = Math.min(1, (b.max - b.life) * 3);
    const tx = clamp(b.x, bx + bh * 0.5, bx + bw - bh * 0.5);
    g.save(); g.globalAlpha = a; g.translate(tx, by + bh); g.scale(k, k); g.translate(-tx, -(by + bh));
    g.beginPath(); g.moveTo(tx - fs * 0.3, by + bh - 2); g.lineTo(tx, by + bh + fs * 0.45); g.lineTo(tx + fs * 0.3, by + bh - 2); g.closePath(); g.fillStyle = '#fff'; g.fill();
    rr(g, bx, by, bw, bh, bh * 0.45, '#fff'); g.lineWidth = 3; g.strokeStyle = '#ff9fcc'; g.stroke();
    g.fillStyle = '#7a2f66'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(b.pic, bx + bw / 2, by + bh * 0.54);
    g.restore();
  }
}

/* ---------- the runaway wish + the very rare golden star ---------- */
function updWish(g, S, t, dt) {
  const W = S.wish; if (!W || W.state === 'gone') return;
  W.t += dt; W.hop -= dt;
  if (W.state === 'play') {
    if (W.hop <= 0) { W.hop = rand(0.9, 1.8); W.tx = S.w * rand(0.12, 0.88); W.ty = S.sh * rand(0.1, 0.55); }
    if (W.t > 11) { W.state = 'leave'; W.tx = S.w * 1.15; W.ty = -S.sh * 0.15; }
  }
  const k = W.state === 'leave' ? 2.2 : 3.2; W.vx += ((W.tx - W.x) * k - W.vx * 2.6) * dt; W.vy += ((W.ty - W.y) * k - W.vy * 2.6) * dt;
  W.x += W.vx * dt; W.y += W.vy * dt;
  if (W.state === 'leave' && (W.x > S.w + 50 || W.y < -50)) { W.state = 'gone'; return; }
  if (Math.random() < dt * 22) FX.add({ x: W.x + rand(-6, 6), y: W.y + rand(-6, 6), vx: -W.vx * 0.15, vy: -W.vy * 0.15 + 20, g: 30, max: 0.7, s: rand(5, 10), c: pick(['#fff', '#ffd1f0', wishColor()]), k: 'spark', rot: rand(TAU), vr: 3, drag: 1 });
  drawWish(g, W.x, W.y, W.r, t, wishColor());
}
function tickleWish(S) {
  const W = S.wish; sfx.giggle(); FX.hearts(W.x, W.y, 6); FX.sparkle(W.x, W.y, 12);
  W.vx += rand(-1, 1) * S.w * 1.6; W.vy -= S.sh * 1.2; W.hop = 0.5; W.t = Math.max(W.t, 6);
  if (!G.album.wish[S.id]) { G.album.wish[S.id] = 1; const n = Object.keys(G.album.wish).length; FX.emo(W.x, W.y, '💖', S.u * 7); if (n >= 8) badge('wish'); Store.save(); }
}
function updGold(g, S, t, dt) {
  const Z = S.gold; if (!Z) return;
  if (!Z.on) { Z.wait -= dt; if (Z.wait <= 0) { Z.on = true; Z.y0 = Z.y; sfx.sparkle(); } return; }
  Z.t += dt; Z.x += S.w * 0.17 * dt; Z.y = Z.y0 + Math.sin(Z.t * 1.4) * S.sh * 0.07;
  if (Z.x > S.w + 80) { S.gold = null; return; }
  if (Math.random() < dt * 40) FX.add({ x: Z.x - Z.r, y: Z.y + rand(-8, 8), vx: -60, vy: rand(-20, 20), g: 20, max: 1, s: rand(6, 13), c: pick(['#fff7a8', '#ffd24d', '#fff']), k: 'spark', rot: rand(TAU), vr: 3, drag: 0.5 });
  g.save(); g.globalCompositeOperation = 'lighter'; glow(g, Z.x, Z.y, Z.r * 4, '#ffd24d', 0.7); g.restore();
  g.save(); g.translate(Z.x, Z.y); g.rotate(t * 2); starPath(g, 0, 0, Z.r, 5, 0.5); g.fillStyle = rg(g, 0, 0, 0, Z.r, 0, '#fff', 0.5, '#ffe680', 1, '#ffb300'); g.fill(); g.lineWidth = 2; g.strokeStyle = '#fff'; g.stroke(); g.restore();
}
function catchGold(S) {
  const Z = S.gold; S.gold = null; sfx.secret(); App.flash = 0.6;
  FX.burst(Z.x, Z.y, { n: 40, c: ['#fff7a8', '#ffd24d', '#fff'], v: 420, s: 14 }); Confetti.explode(Z.x, Z.y, 120, 0.7, S.u / 7);
  give('goldstar', Z.x, Z.y); badge('gold'); Voice.say('Wow! You caught the golden wishing star! It is super rare!', true);
}

/* ---------- rewards ---------- */
function toast(e, title, sub, r = 0) {
  const box = $('#toasts'); while (box.children.length > 2) box.firstChild.remove();
  const t = el('div', 'toast', '<div class="te">' + e + '</div><div><div class="ts">' + (sub ? sub + ' · ' : '') + RARITY[r].n + '</div><div class="tt">' + title + '</div></div>');
  t.style.setProperty('--rc', RARITY[r].c); box.appendChild(t); setTimeout(() => t.remove(), 3700);
}
function ping(id) { const b = $(id); b.classList.remove('ping'); void b.offsetWidth; b.classList.add('ping'); }
const pingBook = () => ping('#bBook');
function renderGem() { const n = Object.keys(G.album.items).filter(k => ITEMS[k]).length; $('#gemN').textContent = n ? n : ''; }
function renderBag() { $('#bag').innerHTML = R ? Object.keys(R.items).map(id => '<span>' + ITEMS[id].e + '</span>').join('') : ''; }
function give(id, x, y) {
  if (!R) return false;
  const first = !R.items[id], isNew = !G.album.items[id];
  R.items[id] = (R.items[id] || 0) + 1; G.album.items[id] = (G.album.items[id] || 0) + 1;
  if (first) {
    const it = ITEMS[id], S = App.S; toast(it.e, it.n, isNew ? 'New!' : 'Found', it.r); it.r >= 3 ? sfx.secret() : sfx.good();
    if (x != null) { FX.sparkle(x, y, 14); FX.emo(x, y, it.e, S.u * 7); }
    if (it.r >= 2) Confetti.explode(x == null ? S.w / 2 : x, y == null ? S.sh / 2 : y, 30 + it.r * 40, 0.6, S.u / 7, { toward: 0.6 });   // rarer finds get a bigger party
    if (it.r === 4) { App.flash = 0.5; App.punch = 0.06; Confetti.streamers(x == null ? S.w / 2 : x, y == null ? S.sh / 2 : y, 8, 1, S.u / 7); }
    renderBag(); renderGem(); if (isNew) ping('#bGem'); checkMeta();
  }
  Store.save(); return first;
}
function take(id) { if (R && R.items[id]) { delete R.items[id]; renderBag(); Store.save(); } }
function badge(id) {
  if (G.album.badges[id]) return false;
  G.album.badges[id] = 1; const b = BADGES[id]; toast(b.e, b.n, 'Badge', b.r); b.r >= 3 ? sfx.secret() : sfx.chime(); pingBook(); Store.save(); return true;
}
function checkMeta() {
  if (R && R.friends.length >= 7) badge('besties');
  if (TREASURES.every(has)) badge('hunter');
  if (Object.keys(ITEMS).every(k => G.album.items[k])) badge('collector');
  if (Object.keys(G.album.pages).filter(p => p !== 'secret').length >= 20) badge('explorer');
  if (flag('snowmanSkate') && flag('forestLit') && flag('moonplant') >= 3) badge('team');
  const ne = Object.keys(G.album.endings).length; if (ne >= 4) badge('story'); if (ne >= Object.keys(ENDINGS).length) badge('queen');
}
function befriend(id, x, y) {
  if (!R || pal(id)) return false;
  R.friends.push(id); G.album.friends[id] = 1; sfx.friend(); pingBook();
  const S = App.S; if (x != null) { FX.hearts(x, y, 12); FX.sparkle(x, y, 16); }
  Confetti.explode(x == null ? S.w / 2 : x, y == null ? S.sh / 2 : y, 70, 0.5, S.u / 7);
  celebrateFriend(id); checkMeta(); refreshChoices(); Store.save(); return true;
}
function celebrateFriend(id) {
  const F = FRIENDS[id], card = el('div', 'card celebrate'); card.style.width = 'min(520px,92vw)';
  card.innerHTML = '<div class="rays"></div><h2>💖 New friend! 💖</h2><canvas width="440" height="440" style="width:min(44vmin,260px);height:min(44vmin,260px)"></canvas><h2>' + F.n + '</h2><p>' + F.what + '</p>';
  const c = card.querySelector('canvas'), cg = c.getContext('2d'); let alive = true;
  (function loop() { if (!alive) return; cg.clearRect(0, 0, 440, 440); F.draw(cg, 220, 400, 330, App.t, { happy: Math.sin(App.t * 3) > 0.3 }); requestAnimationFrame(loop); })();
  const done = () => { if (!alive) return; alive = false; closeOverlay(); };
  openOverlay(card, done); Voice.say(F.hi, true);
  setTimeout(done, 4200);
}

/* ---------- overlays ---------- */
let overlayClose = null;
function openOverlay(node, onBackdrop) {
  const o = $('#overlay'); o.innerHTML = ''; o.appendChild(node); o.classList.remove('hide');
  overlayClose = onBackdrop || null; o.onclick = e => { if (e.target === o && overlayClose) overlayClose(); };
}
function closeOverlay() { const o = $('#overlay'); o.classList.add('hide'); o.innerHTML = ''; overlayClose = null; }
const overlayOpen = () => !$('#overlay').classList.contains('hide');

/* ---------- the story bar: caption + picture choices ---------- */
function fitText() { const t = $('#pText'); t.style.fontSize = ''; let fs = parseFloat(getComputedStyle(t).fontSize), n = 0; while (t.scrollHeight > t.clientHeight + 1 && fs > 9 && n++ < 14) { fs -= 1; t.style.fontSize = fs + 'px'; } }
function tell(txt, quiet) { const S = App.S; if (!S || !S.def.world) return; S.told = txt; $('#pText').innerHTML = Voice.fmt(txt); fitText(); if (!quiet) Voice.say(txt); }
function refreshChoices() {
  const S = App.S; if (!S || !S.def.world || !S.def.choices) return;
  const box = $('#pChoices'); box.innerHTML = '';
  const list = S.def.choices(S).filter(Boolean); box.classList.toggle('many', list.length > 4);
  for (const c of list) {
    if (!c) continue;
    const locked = !!c.lock, isNew = c.to && !R.seen[c.to];
    const b = el('button', 'ch' + (locked ? ' lock' : '') + (isNew && !locked ? ' new' : '') + (c.gold ? ' gold' : ''), '<span class="em">' + c.e + '</span><span class="lb">' + (c.n || '') + '</span><span class="go">' + (locked ? '🔒' : isNew ? '★' : '➜') + '</span>');
    b.onclick = () => {
      Snd.init(); if (App.busy) return;
      if (locked) { sfx.no(); b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); const r = b.getBoundingClientRect(); say(r.left + r.width / 2, r.top, c.lockE || '🔒', c.lock, true); return; }
      sfx.tap(); if (c.act) c.act(S); if (c.to) go(c.to);
    };
    box.appendChild(b);
  }
}
function go(id) {
  if (App.busy) return; App.busy = true; sfx.page(); Voice.stop();
  const wp = $('#wipe'); wp.className = 'in';
  setTimeout(() => { enterPage(id); wp.className = 'out'; setTimeout(() => { wp.className = ''; App.busy = false; }, 470); }, 440);
}
function enterPage(id) {
  const def = Scenes[id]; closeOverlay();
  if (def.world) {
    R.page = id; R.steps++; R.seen[id] = (R.seen[id] || 0) + 1; G.album.pages[id] = 1;
    if (!R.worlds.includes(def.world)) R.worlds.push(def.world);
    setUI(true);
  } else { setUI(false); const tb = $('#tBtns'); if (tb && id !== '_cake') tb.remove(); }
  const S = startScene(id);
  if (def.music) Music.play(def.music);
  if (def.world) {
    const txt = typeof def.text === 'function' ? def.text(S) : def.text;
    tell(txt, true); Voice.preload(txt); refreshChoices(); renderBag(); renderGem(); checkMeta(); Store.save();
    setTimeout(() => { if (App.S === S) Voice.say(S.told); }, 650);
  }
}

/* ---------- input ---------- */
function handleTap(x, y) {
  const S = App.S, slop = Math.max(14, S.u * 2.4);
  if (S.scare) return;
  if (S.gold && S.gold.on && dist(x, y, S.gold.x, S.gold.y) < S.gold.r + slop * 2) return catchGold(S);
  if (S.wish && S.wish.state !== 'gone' && dist(x, y, S.wish.x, S.wish.y) < S.wish.r * 1.5 + slop) return tickleWish(S);
  for (let i = S.things.length - 1; i >= 0; i--) {
    const th = S.things[i]; if (th.vis === false || (!th.tap && !th.grab) || th.dead) continue;
    if (dist(x, y, th.x, th.y) < th.r + slop) { if (th.grab) return startDrag(th, x, y); if (th.tap(th, x, y) !== false) return; }
  }
  for (let i = S.party.length - 1; i >= 0; i--) { const m = S.party[i]; if (dist(x, y, m.x, m.y - m.H * 0.5) < m.H * 0.5) return tapMember(S, m); }
  if (S.def.tap && S.def.tap(S, x, y) !== false) return;
  FX.sparkle(x, y, 5); sfx.tap();
}
/* ---------- picking things up, carrying them, throwing them ---------- */
function startDrag(th, x, y) {
  const S = App.S, T = S.things, i = T.indexOf(th); if (i >= 0) { T.splice(i, 1); T.push(th); }
  App.drag = { th, ox: th.x - x, oy: th.y - y, sx: x, sy: y, vx: 0, vy: 0, pt: performance.now(), t: App.t, moved: false };
  th.held = true; th.vx = th.vy = 0; th.vr = 0; sfx.tap(); if (th.onGrab) th.onGrab(th);
}
function moveDrag(x, y, dx, dy) {
  const D = App.drag, th = D.th, S = App.S, now = performance.now(), dt = Math.max(0.008, (now - D.pt) / 1000); D.pt = now;
  D.vx = lerp(D.vx, dx / dt, 0.45); D.vy = lerp(D.vy, dy / dt, 0.45);
  if (Math.hypot(x - D.sx, y - D.sy) > S.u * 2) D.moved = true;
  th.x = clamp(x + D.ox, th.r, S.w - th.r); th.y = clamp(y + D.oy, th.r, S.h - th.r); th.rot = (th.rot || 0) + dx * 0.006; App.idle = 0;
}
function endDrag(x, y) {
  const D = App.drag, th = D.th, S = App.S; App.drag = null; th.held = false;
  if (!D.moved && App.t - D.t < 0.4) { if (th.tap) th.tap(th, x, y); else { th.vy = -S.u * 60; th.vr = rand(-6, 6); sfx.boing(); } return; }
  const still = performance.now() - D.pt > 90, m = S.u * 260;
  th.vx = still ? 0 : clamp(D.vx, -m, m); th.vy = still ? 0 : clamp(D.vy, -m, m); th.vr = th.vx / Math.max(8, th.r) * 0.5;
  for (let i = S.things.length - 1; i >= 0; i--) { const o = S.things[i]; if (o === th || !o.accept || o.vis === false || o.dead) continue; if (dist(th.x, th.y, o.x, o.y) < o.r + th.r * 0.5) { if (o.accept(th, o) !== false) break; } }
  if (th.onDrop) th.onDrop(th);
}
function bindInput() {
  const cv = App.cv;
  cv.addEventListener('pointerdown', e => {
    Snd.init(); const x = e.clientX, y = e.clientY; App.idle = 0; App.ptr = { x, y, down: true, sx: x, sy: y, t: App.t };
    try { cv.setPointerCapture(e.pointerId); } catch (_) { }
    if (App.busy || !App.S) return; handleTap(x, y);
  });
  cv.addEventListener('pointermove', e => {
    const p = App.ptr, x = e.clientX, y = e.clientY, dx = x - p.x, dy = y - p.y; p.x = x; p.y = y;
    const S = App.S; if (App.drag) return moveDrag(x, y, dx, dy); if (S && !App.busy && S.def.move) S.def.move(S, x, y, p.down, dx, dy);
  });
  const up = e => { const p = App.ptr; if (!p.down) return; p.down = false; const S = App.S; if (App.drag) return endDrag(e.clientX, e.clientY); if (S && !App.busy && S.def.up) S.def.up(S, e.clientX, e.clientY); };
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  let unlocked = false;
  const unlock = () => {
    Snd.init();
    if (!unlocked) { unlocked = true; try { if (window.speechSynthesis) { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; speechSynthesis.speak(u); } } catch (_) { } }
    if (App.wantFull) { App.wantFull = false; goFull(); }
    Music.kick();
  };
  for (const ev of ['pointerup', 'touchend', 'click', 'keydown']) document.addEventListener(ev, unlock, true);
  document.addEventListener('contextmenu', e => e.preventDefault());
  document.addEventListener('gesturestart', e => e.preventDefault());
  document.addEventListener('visibilitychange', () => { const c = Snd.ctx; if (document.hidden) { Voice.stop(); c && c.suspend(); } else c && c.resume(); });
}
function goFull() {
  try { const d = document.documentElement, f = d.requestFullscreen || d.webkitRequestFullscreen; if (f && !(document.fullscreenElement || document.webkitFullscreenElement)) { const p = f.call(d); if (p && p.catch) p.catch(() => { }); } } catch (e) { }
  try { navigator.wakeLock && navigator.wakeLock.request('screen').catch(() => { }); } catch (e) { }
}
function toggleFull() {
  if (document.fullscreenElement || document.webkitFullscreenElement) { try { (document.exitFullscreen || document.webkitExitFullscreen).call(document); } catch (e) { } } else goFull();
}

/* ---------- the frame ---------- */
function frame(ts) {
  requestAnimationFrame(frame);
  const now = ts / 1000; let dt = now - App.last; App.last = now; if (!(dt > 0)) dt = 0.016; if (dt > 0.05) dt = 0.05;
  App.t += dt; App.dt = dt;
  const S = App.S, g = App.g; if (!S) return;
  if (overlayOpen() && (App.skip = ((App.skip || 0) + 1) % 3)) return;   // a pop-up is showing: draw the scene behind it at a third of the rate
  const def = S.def, t = App.t, w = S.w, h = S.h; S.time += dt; App.idle += dt;
  g.setTransform(App.dpr, 0, 0, App.dpr, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineJoin = g.lineCap = 'round';
  let usedGL = false;
  if (def.shader && GLX.has(def.shader)) usedGL = GLX.draw(def.shader, def.uniforms(S, t), t, dt);
  if (usedGL) g.clearRect(0, 0, w, h); else if (S.bgc && S.bgc.width > 1) g.drawImage(S.bgc, 0, 0, w, h); else { g.fillStyle = '#2a1030'; g.fillRect(0, 0, w, h); }
  g.save();
  if (App.shake > 0.3) { g.translate(rand(-1, 1) * App.shake, rand(-1, 1) * App.shake); App.shake *= Math.exp(-dt * 5); }
  if (App.punch > 0.003) { g.translate(w / 2, h / 2); g.scale(1 + App.punch, 1 + App.punch); g.translate(-w / 2, -h / 2); App.punch *= Math.exp(-dt * 6); }
  if (def.draw) def.draw(g, S, t, dt);
  const T = S.things;
  if (S.b3) T.sort((a, b) => (b.dz || 0) - (a.dz || 0));      // far balloons are drawn (and tapped) behind near ones
  for (let i = 0; i < T.length; i++) { const th = T[i]; if (th.upd) th.upd(th, dt, t); if (th.dead) { T.splice(i--, 1); continue; } if (th.vis !== false && th.draw) th.draw(g, th, t); }
  drawParty(g, S, t, dt);
  if (def.over) def.over(g, S, t, dt);
  updWish(g, S, t, dt); updGold(g, S, t, dt);
  FX.update(dt); FX.draw(g);
  Confetti.update(dt, w, h, S.u / 7);
  const live = Confetti.p.length + Confetti.st.length > 0 || !!S.scare;   // confetti and jump-scare monsters are painted on their own layer, in front of everything
  if (live || App.fxDirty) { const fg = App.fg; fg.setTransform(App.fdpr, 0, 0, App.fdpr, 0, 0); fg.clearRect(0, 0, w, h); if (S.scare) drawScare(fg, S, dt); if (live) Confetti.draw(fg, w, h); App.fxDirty = live; }
  drawBubbles(g, S, dt);
  // the helping hand
  if (App.idle > 6 && !overlayOpen()) {
    if (!S.hintTh || S.hintTh.dead || S.hintTh.vis === false || !S.hintTh.hint) { const c = T.filter(th => th.hint && th.vis !== false && !th.dead && th.y < S.sh); S.hintTh = c.length ? pick(c) : null; S.hintT = 0; }
    const th = S.hintTh;
    if (th) {
      S.hintT += dt; const bob = Math.abs(Math.sin(S.hintT * 5)) * S.u * 2.4;
      const hr = th.r * (1.15 + 0.22 * Math.sin(S.hintT * 5)) + bob * 0.2;
      g.save(); g.globalCompositeOperation = 'lighter'; glow(g, th.x, th.y, hr * 1.7, '#fff7a8', 0.35); g.restore();
      g.beginPath(); g.arc(th.x, th.y, hr, 0, TAU); g.lineWidth = 4; g.strokeStyle = 'rgba(255,255,255,.9)'; g.stroke();
      for (let k = 0; k < 4; k++) { const a = S.hintT * 2.4 + k * TAU / 4; sparkle4(g, th.x + Math.cos(a) * hr, th.y + Math.sin(a) * hr, S.u * 2.2, '#fff', a); }
      if (S.hintT > 2.6) { App.idle = 1.5; S.hintTh = null; }
    } else App.idle = 0;
  }
  g.restore();
  if (App.flash > 0.01) { g.fillStyle = 'rgba(255,255,255,' + Math.min(1, App.flash) + ')'; g.fillRect(0, 0, w, h); App.flash *= Math.exp(-dt * 5); }
}

/* small helpers scenes use a lot */
function mover(S, o) {            // a thing that drifts around inside a box
  const th = Object.assign({ vx: rand(-1, 1), vy: rand(-1, 1), sp: S.u * 8, x0: 0.05, x1: 0.95, y0: 0.08, y1: 0.6, turn: 0, seed: rand(100) }, o);
  if (th.x == null) th.x = S.w * rand(th.x0, th.x1); if (th.y == null) th.y = S.sh * rand(th.y0, th.y1);
  const user = th.upd;
  th.upd = (me, dt, t) => {
    me.turn -= dt; if (me.turn <= 0) { me.turn = rand(0.8, 2.4); const a = rand(TAU); me.vx = Math.cos(a); me.vy = Math.sin(a) * 0.6; }
    me.x += me.vx * me.sp * dt; me.y += me.vy * me.sp * dt + Math.sin(t * 3 + me.seed) * me.sp * 0.25 * dt;
    if (me.x < S.w * me.x0) me.vx = Math.abs(me.vx); if (me.x > S.w * me.x1) me.vx = -Math.abs(me.vx);
    if (me.y < S.sh * me.y0) me.vy = Math.abs(me.vy); if (me.y > S.sh * me.y1) me.vy = -Math.abs(me.vy);
    if (user) user(me, dt, t);
  };
  return S.add(th);
}
const once = (k, fn) => { if (!flag(k)) { setFlag(k); fn(); return true; } return false; };
