/* =====================================================================
   TOYS  — things she can pick up, carry, throw and drop.
   MONSTERS — friendly jump-scares hiding in a few places.
===================================================================== */
const TOY_ART = {
  ball(g, r, m) { const c = m.col || '#ff5fa8'; circ(g, 0, 0, r, rg(g, -r * 0.3, -r * 0.35, r * 0.05, r * 1.2, 0, '#fff', 0.3, c, 1, shade(c, -0.35))); g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = r * 0.12; g.beginPath(); g.arc(0, 0, r * 0.62, -0.6, 1.2); g.stroke(); star(g, 0, 0, r * 0.3, '#fff'); },
  block(g, r, m) { rr(g, -r, -r, r * 2, r * 2, r * 0.3, shade(m.col, -0.18)); rr(g, -r * 0.82, -r * 0.86, r * 1.64, r * 1.64, r * 0.2, m.col); g.fillStyle = '#fff'; g.font = '900 ' + r * 1.25 + 'px ' + FONT; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(m.ch, 0, r * 0.04); },
  apple(g, r) { circ(g, 0, r * 0.08, r, rg(g, -r * 0.3, -r * 0.3, r * 0.05, r * 1.2, 0, '#ffb0a8', 0.4, '#ff4f5e', 1, '#b8233a')); line(g, 0, -r * 0.8, r * 0.1, -r * 1.25, r * 0.14, '#7a4e33'); ell(g, r * 0.42, -r * 1.05, r * 0.38, r * 0.17, -0.5, '#6fce5f'); ell(g, -r * 0.35, -r * 0.3, r * 0.14, r * 0.26, 0.5, 'rgba(255,255,255,.6)'); },
  flower(g, r, m) { line(g, 0, r * 0.3, 0, r * 1.5, r * 0.16, '#5fb85a'); flower(g, 0, 0, r * 1.1, m.col || '#ff8ecb'); },
  gumdrop(g, r, m) { gumdropArt(g, 0, r * 0.62, r * 1.05, m.col || '#b784ff'); },
  lolly(g, r, m) { const c = m.col || '#7fe0ff'; line(g, 0, r * 0.6, 0, r * 1.7, r * 0.16, '#fff'); circ(g, 0, 0, r, c); g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = r * 0.14; g.beginPath(); for (let a = 0; a < 11; a += 0.3) g.lineTo(Math.cos(a) * a * r / 12, Math.sin(a) * a * r / 12); g.stroke(); },
  cane(g, r) { g.lineCap = 'round'; g.lineWidth = r * 0.5; g.strokeStyle = '#fff'; g.beginPath(); g.moveTo(-r * 0.2, r * 1.2); g.lineTo(-r * 0.2, -r * 0.5); g.arc(r * 0.25, -r * 0.5, r * 0.45, Math.PI, 0); g.stroke(); g.strokeStyle = '#ff4f6e'; g.lineWidth = r * 0.2; for (let i = 0; i < 5; i++) line(g, -r * 0.42, r * (1 - i * 0.36), r * 0.02, r * (0.8 - i * 0.36)); },
  heart(g, r, m) { heart(g, 0, 0, r * 2.2, m.col || '#ff5fa8'); ell(g, -r * 0.4, -r * 0.3, r * 0.16, r * 0.26, 0.6, 'rgba(255,255,255,.6)'); },
  snowball(g, r) { circ(g, 0, 0, r, rg(g, -r * 0.3, -r * 0.35, r * 0.05, r * 1.15, 0, '#ffffff', 0.6, '#eef7ff', 1, '#b9d8f5')); circ(g, r * 0.3, r * 0.2, r * 0.12, 'rgba(160,200,235,.5)'); circ(g, -r * 0.1, r * 0.45, r * 0.08, 'rgba(160,200,235,.5)'); },
  gem(g, r, m) { const c = m.col || '#7fe0ff'; g.beginPath(); g.moveTo(-r, -r * 0.3); g.lineTo(-r * 0.5, -r * 0.9); g.lineTo(r * 0.5, -r * 0.9); g.lineTo(r, -r * 0.3); g.lineTo(0, r); g.closePath(); g.fillStyle = lg(g, -r, 0, r, 0, 0, shade(c, 0.4), 0.5, c, 1, shade(c, -0.3)); g.fill(); g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = r * 0.08; g.beginPath(); g.moveTo(-r, -r * 0.3); g.lineTo(r, -r * 0.3); g.moveTo(-r * 0.5, -r * 0.9); g.lineTo(-r * 0.3, -r * 0.3); g.lineTo(0, r); g.lineTo(r * 0.3, -r * 0.3); g.lineTo(r * 0.5, -r * 0.9); g.stroke(); },
  rock(g, r) { g.beginPath(); for (let i = 0; i < 9; i++) { const a = i / 9 * TAU, k = r * (0.82 + 0.2 * Math.sin(i * 2.3)); g.lineTo(Math.cos(a) * k, Math.sin(a) * k); } g.closePath(); g.fillStyle = rg(g, -r * 0.3, -r * 0.3, r * 0.05, r * 1.2, 0, '#e9e4f5', 0.5, '#aaa1cc', 1, '#6f66a0'); g.fill(); ell(g, r * 0.2, r * 0.1, r * 0.22, r * 0.14, 0, 'rgba(70,60,120,.35)'); ell(g, -r * 0.3, -r * 0.2, r * 0.14, r * 0.09, 0, 'rgba(70,60,120,.35)'); },
  puff(g, r, m) { const c = m.col || '#7fe0ff'; g.beginPath(); for (let k = 0; k < 26; k++) { const a = k / 26 * TAU, q = k % 2 ? r : r * 0.78; g.lineTo(Math.cos(a) * q, Math.sin(a) * q); } g.closePath(); g.fillStyle = rg(g, -r * 0.3, -r * 0.3, 1, r * 1.2, 0, '#fff', 0.5, c, 1, shade(c, -0.25)); g.fill(); eyes(g, r * 0.28, -r * 0.05, r * 0.13, 0, 1, true); },
  star(g, r, m) { g.lineJoin = 'round'; starPath(g, 0, 0, r * 1.15, 5, 0.52); g.fillStyle = m.col || '#ffe066'; g.fill(); g.lineWidth = r * 0.14; g.strokeStyle = '#fff'; g.stroke(); },
  shell(g, r, m) { const c = m.col || '#ffb6d9'; g.beginPath(); g.moveTo(0, r * 0.8); for (let i = 0; i <= 8; i++) { const a = Math.PI + i / 8 * Math.PI; g.lineTo(Math.cos(a) * r, r * 0.3 + Math.sin(a) * r * 1.1); } g.closePath(); g.fillStyle = lg(g, 0, -r, 0, r, 0, '#fff', 1, c); g.fill(); g.strokeStyle = shade(c, -0.2); g.lineWidth = r * 0.07; for (let i = 1; i < 6; i++) { const a = Math.PI + i / 6 * Math.PI; line(g, 0, r * 0.8, Math.cos(a) * r * 0.9, r * 0.3 + Math.sin(a) * r); } },
  starfish(g, r, m) { g.lineJoin = 'round'; starPath(g, 0, 0, r * 1.15, 5, 0.5); g.fillStyle = m.col || '#ff9b5f'; g.fill(); g.lineWidth = r * 0.2; g.strokeStyle = m.col || '#ff9b5f'; g.stroke(); for (let i = 0; i < 5; i++) circ(g, Math.cos(i * TAU / 5 - 1.57) * r * 0.5, Math.sin(i * TAU / 5 - 1.57) * r * 0.5, r * 0.09, 'rgba(255,255,255,.7)'); eyes(g, r * 0.2, -r * 0.02, r * 0.1, 0, 2, true); },
  present(g, r, m) { const c = m.col || '#b784ff'; rr(g, -r, -r * 0.8, r * 2, r * 1.7, r * 0.15, c); g.fillStyle = '#ffd84a'; g.fillRect(-r * 0.16, -r * 0.8, r * 0.32, r * 1.7); g.fillRect(-r, -r * 0.1, r * 2, r * 0.3); for (const s of [-1, 1]) ell(g, s * r * 0.36, -r * 1.02, r * 0.38, r * 0.24, s * 0.4, '#ffd84a'); circ(g, 0, -r * 0.9, r * 0.16, '#ffe680'); },
  yarn(g, r, m) { const c = m.col || '#ff8ecb'; circ(g, 0, 0, r, rg(g, -r * 0.3, -r * 0.3, 1, r * 1.2, 0, shade(c, 0.4), 0.6, c, 1, shade(c, -0.3))); g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = r * 0.08; for (let i = -2; i <= 2; i++) { g.beginPath(); g.ellipse(0, 0, r * 0.95, r * (0.25 + Math.abs(i) * 0.2), i * 0.5, 0, TAU); g.stroke(); } },
  berry(g, r, m) { const c = m.col || '#8f5bff'; for (const [dx, dy] of [[-0.4, 0.2], [0.4, 0.2], [0, -0.35], [0, 0.55], [-0.5, -0.3], [0.5, -0.3]]) circ(g, dx * r, dy * r, r * 0.5, rg(g, dx * r - r * 0.15, dy * r - r * 0.15, 1, r * 0.55, 0, shade(c, 0.5), 1, c)); ell(g, 0, -r * 0.95, r * 0.4, r * 0.16, 0, '#6fce5f'); },
  shard(g, r, m) { crystal(g, 0, r, r * 2.1, r * 0.95, m.col || '#b784ff'); },
  cookie(g, r) { circ(g, 0, 0, r, rg(g, -r * 0.3, -r * 0.3, 1, r * 1.2, 0, '#f2c58a', 0.7, '#d9954f', 1, '#b9783e')); for (const [dx, dy] of [[-0.4, -0.3], [0.3, -0.45], [0.45, 0.25], [-0.15, 0.45], [-0.55, 0.2], [0.05, -0.02]]) circ(g, dx * r, dy * r, r * 0.14, '#6b3a1c'); },
};
function addToy(S, o) {
  const m = Object.assign({ grab: true, toy: true, vx: 0, vy: 0, rot: 0, vr: 0, r: S.u * 4, floor: S.sh * 0.95, grav: S.u * 300, bounce: 0.45, drag: 0.25, held: false, sq: 0 }, o);
  if (m.fx != null) { m.x = S.w * m.fx; m.y = S.sh * m.fy; }
  m.hx = m.x; m.hy = m.y;
  m.upd = (me, dt, t) => { toyStep(S, me, dt, t); if (o.upd) o.upd(me, dt, t); };
  m.draw = (g, me, t) => {
    if (!me.noShadow && me.grav > 0) { const k = clamp(1 - (me.floor - me.y) / (S.sh * 0.6), 0.2, 1); ell(g, me.x, me.floor + me.r * 0.05, me.r * k, me.r * 0.22 * k, 0, 'rgba(40,0,40,' + 0.22 * k + ')'); }
    g.save(); g.translate(me.x, me.y); if (me.held) { g.save(); g.globalCompositeOperation = 'lighter'; glow(g, 0, 0, me.r * 2.2, '#ffffff', 0.35); g.restore(); }
    if (me.grow != null) { const k = Math.max(0.05, me.grow) * (1 + Math.sin(me.grow * Math.PI) * 0.25); g.scale(k, k); }
    g.rotate(me.rot); g.scale(1 + me.sq, 1 - me.sq); g.lineJoin = g.lineCap = 'round'; (TOY_ART[me.kind] || TOY_ART.ball)(g, me.r, me, t); g.restore();
  };
  (S.toys || (S.toys = [])).push(m); return S.add(m);
}
function toyStep(S, m, dt, t) {
  m.sq *= Math.exp(-dt * 9); if (m.grow != null) { m.grow += dt * 2.4; if (m.grow >= 1) m.grow = null; } if (m.held || m.dead) return;
  if (m.water) {                                              // floats: bobs on the liquid surface
    const sy = m.water(m.x, m.y);
    if (sy != null && m.y > sy - m.r * 0.2) { if (!m.wet) { m.wet = 1; if (m.onSplash) m.onSplash(m); } m.vy -= ((m.y - (sy - m.r * 0.2)) * 60 + m.grav) * dt; const k = Math.exp(-dt * 3.5); m.vy *= k; m.vx *= Math.exp(-dt * 1.2); m.vr *= k; } else m.wet = 0;
  }
  m.vy += m.grav * dt; const d = Math.exp(-m.drag * dt); m.vx *= d; m.vy *= d;
  m.x += m.vx * dt; m.y += m.vy * dt; m.rot += m.vr * dt;
  const fl = m.floor - m.r, top = m.r + S.u * 2;
  if (m.y > fl) {
    m.y = fl; const sp = m.vy;
    if (sp > S.u * 14) { m.sq = Math.min(0.32, sp / (S.u * 240)); if (m.onBounce) { if (m.onBounce(m, sp) === true) return; } else Snd.tone(110 + Math.random() * 60, 0.09, { type: 'triangle', vol: Math.min(0.16, sp / (S.u * 900)) }); }
    m.vy = -sp * m.bounce; if (Math.abs(m.vy) < S.u * 7) m.vy = 0; m.vx *= 0.88; if (m.grav > 0) m.vr = m.vx / Math.max(8, m.r);
  }
  if (m.y < top) { m.y = top; m.vy = Math.abs(m.vy) * m.bounce; }
  if (m.x < m.r) { m.x = m.r; m.vx = Math.abs(m.vx) * m.bounce; } else if (m.x > S.w - m.r) { m.x = S.w - m.r; m.vx = -Math.abs(m.vx) * m.bounce; }
  for (const o of S.toys) {                                    // toys bump into each other
    if (o === m || o.held || o.dead) continue; const dx = m.x - o.x, dy = m.y - o.y, dd = Math.hypot(dx, dy), min = (m.r + o.r) * 0.92;
    if (dd < min && dd > 0.01) { const k = (min - dd) / dd * 0.5; m.x += dx * k; m.y += dy * k; m.vx += dx / dd * S.u * 20 * dt * 10; m.vy += dy / dd * S.u * 12 * dt * 10; }
  }
}
/* A snowball thrown hard splats into powder ONCE, then a fresh one puffs up on the ground where it started.
   (It used to drop back in from the sky, which was hard enough to splat it again… for ever.) */
function splatty(S) {
  return (m, sp) => {
    if (sp < S.u * 150) { Snd.tone(140, 0.08, { type: 'triangle', vol: 0.1 }); return; }                 // a gentle drop just goes "thud"
    Snd.noise(0.12, { f: 2400, vol: 0.2 }); FX.burst(m.x, m.y, { n: 16, k: 'dot', c: ['#fff', '#e6f4ff'], v: 260, s: 9, g: 500, life: 0.8 });
    m.x = m.hx; m.y = m.floor - m.r; m.vx = m.vy = m.vr = 0; m.rot = 0; m.sq = 0; m.grow = 0;
    setTimeout(() => { if (App.S === S && !m.dead) FX.burst(m.x, m.y, { n: 8, k: 'dot', c: ['#fff'], v: 90, s: 7, life: 0.5 }); }, 120);
    return true;                                                                                          // it has landed: no bounce
  };
}

/* ---------------------------------------------------------------------
   MONSTERS — tap a suspicious hiding place and BOO! … then they giggle.
--------------------------------------------------------------------- */
const MONSTERS = {
  stump:  { c1: '#b9814f', c2: '#7a4e2c', horn: '#5a3a22', eyes: 2, say: 'Boo! I am the grumpy tree stump! Just kidding. I love hugs!' },
  bat:    { c1: '#8a5fc0', c2: '#4a2a7a', horn: '#2a1433', eyes: 2, wings: 1, say: 'Eeeek! You woke me up! Hee hee. Good morning!' },
  yeti:   { c1: '#ffffff', c2: '#a9d8ff', horn: '#7fb8ef', eyes: 2, say: 'Rooooar! Did I scare you? I am only a fluffy snow yeti!' },
  alien:  { c1: '#9ff07a', c2: '#3fae5a', horn: '#2f8f4a', eyes: 3, say: 'Blorp blorp! Greetings! I come in peace, and tickles!' },
  angler: { c1: '#4f9be0', c2: '#1a4a8f', horn: '#ffe066', eyes: 2, lure: 1, say: 'Chomp chomp chomp! Only joking. I just eat seaweed!' },
  ghost:  { c1: '#ffffff', c2: '#d9c9ff', horn: '#b784ff', eyes: 2, say: 'Wooooo! I am the palace ghost! Do you want to dance?' },
};
function drawMonster(g, x, y, R, t, K, scared) {          // scared = 1 roaring … 0 giggling
  g.save(); g.translate(x, y); g.lineJoin = g.lineCap = 'round';
  const wob = Math.sin(t * 40) * R * 0.012 * scared; g.translate(wob, 0);
  if (K.wings) for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * R * 0.5, -R * 0.1); g.quadraticCurveTo(s * R * 1.5, -R * 1.1, s * R * 1.75, -R * 0.2); g.quadraticCurveTo(s * R * 1.4, -R * 0.05, s * R * 1.35, R * 0.35); g.quadraticCurveTo(s * R * 1.05, R * 0.1, s * R * 0.95, R * 0.45); g.quadraticCurveTo(s * R * 0.7, R * 0.2, s * R * 0.5, R * 0.4); g.closePath(); g.fillStyle = K.c2; g.fill(); }
  for (const s of [-1, 1]) {                                 // arms up, with little claws
    g.strokeStyle = K.c2; g.lineWidth = R * 0.2; g.beginPath(); g.moveTo(s * R * 0.7, R * 0.15); g.quadraticCurveTo(s * R * 1.25, R * 0.1, s * R * (1.2 + 0.08 * Math.sin(t * 9)), -R * (0.55 + 0.25 * scared)); g.stroke();
    for (let i = -1; i <= 1; i++) circ(g, s * R * 1.2 + i * R * 0.1, -R * (0.72 + 0.25 * scared), R * 0.07, '#fff');
  }
  g.fillStyle = K.horn; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * R * 0.35, -R * 0.78); g.quadraticCurveTo(s * R * 0.75, -R * 1.25, s * R * 0.95, -R * 1.05); g.quadraticCurveTo(s * R * 0.7, -R * 0.95, s * R * 0.62, -R * 0.62); g.closePath(); g.fill(); }
  g.beginPath(); const n = 30; for (let i = 0; i < n * 2; i++) { const a = i / (n * 2) * TAU, q = (i % 2 ? R * 0.9 : R) + Math.sin(t * 5 + i) * R * 0.012; g.lineTo(Math.cos(a) * q, Math.sin(a) * q * 0.96); } g.closePath();
  g.fillStyle = rg(g, -R * 0.2, -R * 0.35, R * 0.05, R * 1.15, 0, K.c1, 0.6, shade(K.c2, 0.25), 1, K.c2); g.fill();
  if (K.lure) { g.strokeStyle = K.c2; g.lineWidth = R * 0.06; g.beginPath(); g.moveTo(0, -R * 0.9); g.quadraticCurveTo(R * 0.1, -R * 1.5, R * 0.5, -R * 1.35); g.stroke(); g.save(); g.globalCompositeOperation = 'lighter'; glow(g, R * 0.5, -R * 1.35, R * 0.45, '#fff27a', 0.9); g.restore(); circ(g, R * 0.5, -R * 1.35, R * 0.1, '#fff7a8'); }
  const ne = K.eyes, er = R * (ne === 3 ? 0.17 : 0.22);     // googly eyes: pupils go tiny when roaring
  for (let i = 0; i < ne; i++) { const ex = (i - (ne - 1) / 2) * R * (ne === 3 ? 0.42 : 0.56), ey = -R * 0.38 + (ne === 3 && i === 1 ? -R * 0.14 : 0); circ(g, ex, ey, er, '#fff'); g.lineWidth = R * 0.025; g.strokeStyle = shade(K.c2, -0.3); g.stroke(); const pr = er * (0.3 + 0.32 * (1 - scared)); circ(g, ex + Math.sin(t * 6 + i) * er * 0.25 * (1 - scared), ey + Math.cos(t * 5 + i) * er * 0.2 * (1 - scared), pr, '#2a1140'); circ(g, ex - pr * 0.3, ey - pr * 0.35, pr * 0.3, '#fff'); }
  const mw = R * (0.4 + 0.22 * scared), mh = R * (0.1 + 0.42 * scared), my = R * 0.28;                 // the mouth!
  if (scared > 0.25) {
    ell(g, 0, my, mw, mh, 0, '#3a0a2a'); ell(g, 0, my + mh * 0.45, mw * 0.55, mh * 0.45, 0, '#ff6fa0');
    g.fillStyle = '#fff'; const nt = 7; for (let i = 0; i < nt; i++) { const k = (i + 0.5) / nt * 2 - 1, tx = k * mw * 0.86, w2 = mw / nt * 0.8, e = Math.sqrt(Math.max(0, 1 - k * k)) * mh; g.beginPath(); g.moveTo(tx - w2, my - e); g.lineTo(tx + w2, my - e); g.lineTo(tx, my - e + mh * 0.42); g.closePath(); g.fill(); if (i % 2) { g.beginPath(); g.moveTo(tx - w2, my + e); g.lineTo(tx + w2, my + e); g.lineTo(tx, my + e - mh * 0.34); g.closePath(); g.fill(); } }
  } else { g.beginPath(); g.arc(0, my - R * 0.12, R * 0.4, 0.25, Math.PI - 0.25); g.lineWidth = R * 0.06; g.strokeStyle = '#3a0a2a'; g.stroke(); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(-R * 0.16, my + R * 0.19); g.lineTo(-R * 0.06, my + R * 0.21); g.lineTo(-R * 0.11, my + R * 0.32); g.closePath(); g.fill(); ell(g, -R * 0.62, R * 0.02, R * 0.14, R * 0.09, 0, 'rgba(255,95,150,.5)'); ell(g, R * 0.62, R * 0.02, R * 0.14, R * 0.09, 0, 'rgba(255,95,150,.5)'); }
  g.restore();
}
function jumpScare(S, kind, x, y) {
  if (S.scare || App.busy) return; const K = MONSTERS[kind];
  S.scare = { kind, K, t: 0, x, y, said: 0 }; App.shake = 30; App.flash = 0.4; App.punch = 0.13; Voice.stop();
  Snd.tone(70, 0.9, { type: 'sawtooth', vol: 0.34, to: 190 }); Snd.tone(52, 1.0, { type: 'square', vol: 0.16, to: 120 }); Snd.noise(0.8, { f: 500, fto: 2200, vol: 0.4 });
  if (!G.album.boo[kind]) { G.album.boo[kind] = 1; Store.save(); }
  const n = Object.keys(G.album.boo).length; setTimeout(() => { if (n >= 3) badge('boo'); if (n >= Object.keys(MONSTERS).length) badge('monsters'); }, 2600);
}
function drawScare(g, S, dt) {                              // painted on the top layer, in front of everything
  const Z = S.scare; if (!Z) return; Z.t += dt; const t = Z.t, w = S.w, h = S.h, big = Math.min(w, h) * 0.36;
  const k = t < 0.16 ? t / 0.16 : 1, over = t < 0.4 ? 1 + Math.sin((t - 0.16) / 0.24 * Math.PI) * 0.22 * (t > 0.16 ? 1 : 0) : 1;
  const out = t > 3.1 ? Math.max(0, 1 - (t - 3.1) / 0.25) : 1, sc = (0.08 + 0.92 * k) * over * out, scared = t < 1.15 ? 1 : Math.max(0, 1 - (t - 1.15) / 0.3);
  const cx = lerp(Z.x, w / 2, smooth(k)), cy = lerp(Z.y, h * 0.52, smooth(k)) + Math.sin(t * 3) * big * 0.03;
  g.fillStyle = 'rgba(30,0,50,' + 0.45 * Math.min(1, k) * out + ')'; g.fillRect(0, 0, w, h);
  g.save(); g.translate(cx, cy); g.rotate(Math.sin(t * 30) * 0.03 * scared); g.scale(sc, sc); drawMonster(g, 0, 0, big, App.t, Z.K, scared); g.restore();
  if (!Z.said && t > 1.2) { Z.said = 1; sfx.giggle(); Voice.say('@monster ' + Z.K.say, true); FX.hearts(cx, cy - big, 10); }
  if (t > 3.35) { S.scare = null; Confetti.explode(w / 2, h / 2, 70, 0.7, S.u / 7, { toward: 0.6 }); sfx.pop(); }
}
/* A suspicious hiding place with blinking eyes: tap it for a fright.
   A SHY monster (shy = {…}) only peeps out and ducks back down, until she brings it what it wants (shy.takes, a toy
   dropped on it) or the page has changed (shy.ready). Once it has jumped out it stays brave for the rest of that story. */
function lurker(S, fx, fy, r, kind, look, shy) {
  const brave = () => !shy || !!G.album.boo[kind] || !!(shy.ready && shy.ready(S));
  const me = S.add({
    x: S.w * fx, y: S.sh * fy, r: S.u * r, cool: 0, jig: 0, peek: 0, brave,
    upd(th, dt, t) { th.cool = Math.max(0, th.cool - dt); th.peek = Math.max(0, th.peek - dt / 1.5); th.jig = (t % 5.2) < 0.5 || th.peek > 0 ? Math.sin(t * 40) * S.u * 0.4 : 0; },
    draw(g, th, t) {
      const R = th.r, x = th.x + th.jig, y = th.y, K = MONSTERS[kind];
      const pk = th.peek > 0 ? Math.min(1, (1 - th.peek) * 5) * Math.min(1, th.peek * 4) : 0;          // up quickly… a look around… and back down
      if (pk > 0.02) { const side = look === 'curtain'; drawMonster(g, x + (side ? -R * 1.05 * pk : 0), y - (side ? R * 0.3 : R * ({ snow: 1.25, rock: 0.95, stump: 0.8 }[look] || 0.75) * pk), R * 0.78, t, K, 0); }
      if (look === 'stump') { rr(g, x - R * 0.9, y - R * 0.5, R * 1.8, R * 1.7, R * 0.3, lg(g, x - R, 0, x + R, 0, 0, '#7a4e2c', 0.5, '#a9744a', 1, '#6a4226')); ell(g, x, y - R * 0.5, R * 0.9, R * 0.3, 0, '#c9976a'); ell(g, x, y - R * 0.5, R * 0.55, R * 0.16, 0, '#a9744a'); }
      else if (look === 'snow') { g.beginPath(); g.moveTo(x - R * 1.5, y + R * 0.9); g.quadraticCurveTo(x - R * 0.8, y - R * 1.3, x, y - R * 0.9); g.quadraticCurveTo(x + R * 0.9, y - R * 1.3, x + R * 1.5, y + R * 0.9); g.closePath(); g.fillStyle = lg(g, 0, y - R, 0, y + R, 0, '#fff', 1, '#cfe2fa'); g.fill(); }
      else if (look === 'rock') { g.beginPath(); for (let i = 0; i < 10; i++) { const a = Math.PI + i / 9 * Math.PI, q = R * (1.25 + 0.14 * Math.sin(i * 2.1)); g.lineTo(x + Math.cos(a) * q, y + R * 0.9 + Math.sin(a) * q * 1.3); } g.closePath(); g.fillStyle = lg(g, 0, y - R, 0, y + R, 0, '#8f9fc4', 1, '#4f5f8c'); g.fill(); }
      else if (look === 'curtain') { rr(g, x - R, y - R * 2.2, R * 2, R * 3.3, R * 0.2, lg(g, x - R, 0, x + R, 0, 0, '#b784ff', 0.25, '#d9c9ff', 0.5, '#b784ff', 0.75, '#d9c9ff', 1, '#a56bf0')); rr(g, x - R * 1.15, y - R * 2.4, R * 2.3, R * 0.3, R * 0.15, '#ffd84a'); }
      ell(g, x, y + R * 0.1, R * 0.78, R * (look === 'bat' ? 0.9 : 0.6), 0, look === 'crater' ? '#2a2450' : '#2a1238');
      if (look === 'bat') { g.fillStyle = '#3a2058'; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(x, y - R * 0.7); g.quadraticCurveTo(x + s * R * 1.1, y - R * 0.2, x + s * R * 0.5, y + R * 0.95); g.quadraticCurveTo(x + s * R * 0.2, y + R * 0.4, x, y + R * 0.9); g.closePath(); g.fill(); } }
      if (pk < 0.05 && !blinking(t, r)) for (const s of [-1, 1]) { g.save(); g.globalCompositeOperation = 'lighter'; glow(g, x + s * R * 0.28, y, R * 0.5, K.c1 === '#ffffff' ? '#bfe9ff' : K.c1, 0.8); g.restore(); circ(g, x + s * R * 0.28, y, R * 0.16, '#fff7c2'); circ(g, x + s * R * 0.28 + Math.sin(t * 1.3) * R * 0.05, y, R * 0.07, '#2a1140'); }
    },
    tap(th) {
      if (th.cool > 0 || S.scare) return;
      if (!brave()) {                                            // too shy: a peep, a squeak, and a picture of what would help
        th.cool = 1.7; th.peek = 1; Snd.tone(620, 0.16, { type: 'triangle', vol: 0.16, to: 1250 }); Snd.tone(1250, 0.22, { type: 'triangle', vol: 0.12, to: 520, at: 0.75 });
        say(th.x, th.y - th.r * 2.6, shy.want, shy.line, true); return;
      }
      th.cool = 6; jumpScare(S, kind, th.x, th.y);
    },
  });
  if (shy && shy.takes) S.add({ x: me.x, y: me.y, r: me.r * 2.2, accept(toy) { if (toy.kind !== shy.takes || S.scare) return false; flyHome(toy); FX.sparkle(me.x, me.y, 12); sfx.chime(); me.cool = 6; jumpScare(S, kind, me.x, me.y); } });   // a generous target: little fingers only have to get close
  return me;
}
