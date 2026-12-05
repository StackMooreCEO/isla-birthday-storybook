/* =====================================================================
   STORY PAGES 12–16 :  the Starfluff Galaxy
===================================================================== */
function planetArt(g, x, y, r, c, c2, ring, t = 0, face = true, seed = 0) {
  g.save(); g.globalCompositeOperation = 'lighter'; glow(g, x, y, r * 2.2, c, 0.35); g.restore();
  if (ring) { g.save(); g.translate(x, y); g.rotate(-0.35); g.beginPath(); g.ellipse(0, 0, r * 1.9, r * 0.5, 0, Math.PI, TAU); g.lineWidth = r * 0.22; g.strokeStyle = hexA(c2, 0.8); g.stroke(); g.restore(); }
  circ(g, x, y, r, rg(g, x - r * 0.35, y - r * 0.4, r * 0.1, r * 1.3, 0, c2, 0.55, c, 1, shade(c, -0.35)));
  g.save(); circ(g, x, y, r); g.clip(); g.fillStyle = hexA(c2, 0.35); for (let i = 0; i < 3; i++) ell(g, x + Math.sin(i * 2.1 + seed) * r * 0.3, y - r * 0.5 + i * r * 0.5, r * 1.2, r * 0.13, 0.1), g.fill(); g.restore();
  if (face) { g.save(); g.translate(x, y); eyes(g, r * 0.3, -r * 0.05, r * 0.14, t, seed); blush(g, r * 0.5, r * 0.2, r * 0.12); smile(g, 0, r * 0.22, r * 0.14, Math.max(1.2, r * 0.05)); g.restore(); }
  if (ring) { g.save(); g.translate(x, y); g.rotate(-0.35); g.beginPath(); g.ellipse(0, 0, r * 1.9, r * 0.5, 0, 0, Math.PI); g.lineWidth = r * 0.22; g.strokeStyle = hexA(c2, 0.9); g.stroke(); g.restore(); }
}
function rocketArt(g, x, ry, rh, tilt = 0) {
  const rw = rh * 0.34; g.save(); g.translate(x, ry); g.rotate(tilt);
  g.fillStyle = '#ff5fa8'; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * rw * 0.4, -rh * 0.3); g.lineTo(s * rw * 1.05, 0); g.lineTo(s * rw * 0.3, -rh * 0.06); g.closePath(); g.fill(); }
  g.beginPath(); g.moveTo(0, -rh); g.bezierCurveTo(rw * 0.9, -rh * 0.7, rw * 0.6, -rh * 0.1, rw * 0.36, -rh * 0.04); g.lineTo(-rw * 0.36, -rh * 0.04); g.bezierCurveTo(-rw * 0.6, -rh * 0.1, -rw * 0.9, -rh * 0.7, 0, -rh); g.fillStyle = lg(g, -rw, 0, rw, 0, 0, '#e8eefc', 0.5, '#fff', 1, '#c9d4ee'); g.fill();
  g.save(); g.clip(); g.fillStyle = '#ff5fa8'; g.fillRect(-rw, -rh, rw * 2, rh * 0.24); g.fillStyle = '#ffc93e'; g.fillRect(-rw, -rh * 0.22, rw * 2, rh * 0.05); g.restore();
  circ(g, 0, -rh * 0.52, rw * 0.3, '#ff8ecb'); circ(g, 0, -rh * 0.52, rw * 0.22, '#8fd9ff'); circ(g, -rw * 0.07, -rh * 0.55, rw * 0.06, '#fff'); star(g, 0, -rh * 0.3, rw * 0.13, '#ffc93e');
  g.restore();
}
function spaceBg(g, S, seed, c0, c1, c2) {
  const { w, h } = S, rn = RNG(seed);
  g.fillStyle = lg(g, 0, 0, 0, h, 0, c0, 0.6, c1, 1, c2); g.fillRect(0, 0, w, h);
  g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 7; i++) glow(g, rn() * w, rn() * h * 0.8, Math.min(w, h) * (0.2 + rn() * 0.3), pick2(rn, ['#7d3bd8', '#d83b9c', '#3b6ad8', '#3bb8d8']), 0.16); g.restore();
  starsBg(g, w, h, 220, rn, 2);
  for (let i = 0; i < 14; i++) sparkle4(g, rn() * w, rn() * h * 0.85, 3 + rn() * 6, 'rgba(255,255,255,.9)', rn());
}

/* ---------------- 12. THE MOON MEADOW ---------------- */
Scenes.moon = {
  world: 'space', title: 'The Moon Meadow', icon: '🚀', music: 'space', hero: { x: 0.12, y: 0.96, s: 0.27, helmet: true },
  text: () => '3… 2… 1… <b>Blast off!</b> The rocket landed on the Moon Meadow with a soft little bump. Moon bunnies in bubble helmets bounced past — boing… boing… — sooo slowly!' + (pal('crumb') ? ' Crumb floated upside-down, giggling.' : ''),
  choices: () => [{ e: '🪐', n: 'Fluffy planet', to: 'fluff' }, { e: '💫', n: 'Gravity garden', to: 'gravity' }, { e: '☄️', n: 'Comet ride', to: 'comet' }, { e: '🚪', n: 'Home', to: 'room' }],
  hints: () => [['🐇⬆️', 'Tap the moon bunnies to make them bounce!'], ['🕳️👆👆👆', 'Tap the big crater three times!']],
  enter(S) {
    const d = S.d, { w, sh } = S, G0 = S.u * 60; d.hops = 0; d.cr = 0;
    [[0.42, 0.8, '#fff'], [0.56, 0.9, '#ffe9f4'], [0.72, 0.8, '#e9f4ff'], [0.9, 0.9, '#fff']].forEach(([fx, fy, c], i) => S.add({
      x: w * fx, y: sh * fy - S.u * 5, by: sh * fy, r: S.u * 6, hh: 0, v: 0, rot: 0, big: 0, tm: rand(0.5, 2), hint: true,
      upd(th, dt) {
        if (th.hh > 0 || th.v > 0) { th.v -= G0 * dt; th.hh += th.v * dt; if (th.big) th.rot += dt * TAU / 1.7; if (th.hh <= 0) { th.hh = 0; th.v = 0; th.rot = 0; th.big = 0; FX.burst(th.x, th.by, { n: 5, k: 'smoke', c: ['#e9e4f0'], v: 60, g: -10, s: 8, life: 0.8 }); } }
        else { th.tm -= dt; if (th.tm <= 0) { th.v = S.u * 22; th.hh = 0.01; th.tm = rand(1.5, 3.5); th.x = clamp(th.x + rand(-1, 1) * S.u * 3, w * 0.36, w * 0.95); } }
        th.y = th.by - th.hh - S.u * 5;
      },
      draw(g, th, t) { ell(g, th.x, th.by, S.u * 4 * (1 - Math.min(0.6, th.hh / (S.u * 40))), S.u * 0.9, 0, 'rgba(20,10,60,.3)'); g.save(); g.translate(th.x, th.by - th.hh - S.u * 5); g.rotate(th.rot); bunny(g, 0, S.u * 5, S.u * 11, t, { c, seed: i, helmet: true, happy: th.hh > 0 }); g.restore(); },
      tap(th) { th.v = S.u * 52; th.hh = Math.max(th.hh, 0.01); th.big = 1; sfx.boing(); FX.sparkle(th.x, th.y, 6); if (++d.hops === 5) badge('hop'); },
    }));
    S.add({
      x: w * 0.64, y: sh * 0.66, r: S.u * 6, hint: !has('cheese'),
      tap(th) { sfx.note(d.cr); FX.burst(th.x, th.y, { n: 8, k: 'smoke', c: ['#e9e4f0'], v: 90, g: -30, s: 9 }); if (!has('cheese') && ++d.cr >= 3) { th.hint = false; FX.burst(th.x, th.y, { n: 20, c: ['#ffd84a', '#fff3a6'], v: 300 }); give('cheese', th.x, th.y - S.u * 6); tell('Pop! A wedge of <b>moon cheese</b> jumped out of the crater. Everybody knows the moon is made of cheese!'); } },
    });
  },
  bg(g, S) {
    const { w, h, sh } = S, rn = RNG(121);
    spaceBg(g, S, 120, '#070a2c', '#1b1452', '#3a2a7c');
    // Earth
    const ex = w * 0.78, ey = sh * 0.22, er = sh * 0.14; g.save(); g.globalCompositeOperation = 'lighter'; glow(g, ex, ey, er * 2.3, '#5fb4ff', 0.45); g.restore();
    circ(g, ex, ey, er, rg(g, ex - er * 0.3, ey - er * 0.4, er * 0.1, er * 1.3, 0, '#8fd9ff', 0.6, '#3d8bff', 1, '#1b3f9c')); g.save(); circ(g, ex, ey, er); g.clip();
    g.fillStyle = '#6fd67a'; for (const [dx, dy, s] of [[-0.4, -0.3, 0.5], [0.3, 0.1, 0.6], [-0.1, 0.6, 0.4], [0.6, -0.5, 0.3]]) { ell(g, ex + dx * er, ey + dy * er, er * s, er * s * 0.6, dx * 2); g.fill(); }
    g.fillStyle = 'rgba(255,255,255,.75)'; for (const [dx, dy] of [[-0.2, -0.6], [0.4, -0.2], [-0.5, 0.25], [0.1, 0.45]]) { ell(g, ex + dx * er, ey + dy * er, er * 0.45, er * 0.09, 0.2); g.fill(); } g.restore();
    // moon ground
    hills(g, w, sh * 0.6, sh * 0.03, w * 0.25, 1.2, '#8f86c9', h); hills(g, w, sh * 0.7, sh * 0.025, w * 0.18, 0.2, '#b3abe0', h); hills(g, w, sh * 0.84, sh * 0.02, w * 0.14, 2.6, '#cfc8f0', h);
    for (let i = 0; i < 16; i++) { const x = rn() * w, y = sh * (0.66 + rn() * 0.4), r = sh * (0.015 + rn() * 0.03); ell(g, x, y, r * 2, r * 0.7, 0, 'rgba(90,80,150,.35)'); g.beginPath(); g.ellipse(x, y, r * 2, r * 0.7, 0, 0.1, Math.PI - 0.1); g.lineWidth = 2; g.strokeStyle = 'rgba(255,255,255,.5)'; g.stroke(); }
    ell(g, w * 0.64, sh * 0.67, sh * 0.1, sh * 0.03, 0, '#6f66a8'); g.beginPath(); g.ellipse(w * 0.64, sh * 0.67, sh * 0.1, sh * 0.03, 0, 0.1, Math.PI - 0.1); g.lineWidth = 3; g.strokeStyle = 'rgba(255,255,255,.6)'; g.stroke();
    rocketArt(g, w * 0.27, sh * 0.72, sh * 0.3, -0.08);
    line(g, w * 0.4, sh * 0.72, w * 0.4, sh * 0.56, 3, '#fff'); g.beginPath(); g.moveTo(w * 0.4, sh * 0.56); g.lineTo(w * 0.4 + sh * 0.08, sh * 0.585); g.lineTo(w * 0.4, sh * 0.61); g.closePath(); g.fillStyle = '#ff5fa8'; g.fill(); heart(g, w * 0.4 + sh * 0.028, sh * 0.585, sh * 0.03, '#fff');
  },
  draw(g, S, t) {
    const k = (t * 0.25) % 3; if (k < 1) { const x = S.w * (0.1 + k * 0.6), y = S.sh * (0.08 + k * 0.2); g.save(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = lg(g, x - S.u * 14, y - S.u * 5, x, y, 0, 'rgba(255,255,255,0)', 1, 'rgba(255,255,255,.9)'); g.lineWidth = 2.5; line(g, x - S.u * 14, y - S.u * 5, x, y); glow(g, x, y, S.u * 2.5, '#ffffff', 0.9); g.restore(); }
  },
};

/* ---------------- 13. PLANET FLUFFERNOVA ---------------- */
Scenes.fluff = {
  world: 'space', title: 'Planet Fluffernova', icon: '🪐', music: 'space', hero: { x: 0.11, y: 0.96, s: 0.27, helmet: true },
  text: () => flag('snowGift') === 1 ? NAME + ' showed the fluffies her snowflake. They had never, ever seen snow! “Oooooh!” To say thank you, they gave her a glowing <b>Star Seed.</b>'
    : pal('nebby') ? 'Planet Fluffernova was soft as a pillow. The cosmic fluffies bounced around Nebby, booping noses. “Boop! Boop! Come back soon!”'
      : 'Planet Fluffernova was as soft as a pillow. Fuzzy <b>cosmic fluffies</b> hopped all around saying “boop!” They LOVE cuddles. Can ' + NAME + ' pet every single one?',
  choices: () => [{ e: '💫', n: 'Gravity garden', to: 'gravity' }, { e: '☄️', n: 'Comet ride', to: 'comet' }, { e: '🚀', n: 'Moon', to: 'moon' }],
  hints: () => [['🤗 x5', 'Pet every fluffy! Tap them all.'], ['🌸', 'Tap the puffball flowers!']],
  enter(S) {
    const d = S.d, { w, sh } = S; d.pet = 0;
    const C = [['#ffe0f3', '#ff8ecb', '#d94f9c'], ['#e2fff2', '#6fe0b0', '#2f9c8a'], ['#fff6cf', '#ffc93e', '#f08a2f'], ['#e0f1ff', '#6fb4ff', '#4a5fd8'], ['#ffd1f0', '#b784ff', '#5f6bff']];
    C.forEach((c, i) => {
      if (i === 4 && pal('nebby')) return;
      S.add({
        x: w * (0.4 + i * 0.12), y: 0, by: sh * (0.82 + (i % 2) * 0.1), r: S.u * (i === 4 ? 5 : 7), H: S.u * (i === 4 ? 11 : 15), ph: rand(TAU), dir: i % 2 ? 1 : -1, sq: 0, sv: 0, got: 0, hint: true,
        upd(th, dt) { th.ph += dt * 3.2; th.x += th.dir * S.u * 4 * dt * Math.abs(Math.sin(th.ph)); if (th.x > w * 0.95) th.dir = -1; if (th.x < w * 0.36) th.dir = 1; th.sv += (-th.sq * 200 - th.sv * 8) * dt; th.sq += th.sv * dt; th.y = th.by - Math.abs(Math.sin(th.ph)) * S.u * 5 - th.H * 0.45; },
        draw(g, th, t) { fluffy(g, th.x, th.by - Math.abs(Math.sin(th.ph)) * S.u * 5, th.H, t, { c1: c[0], c2: c[1], c3: c[2], seed: i === 4 ? 3 : i + 5, sq: th.sq, flip: th.dir < 0, happy: th.got && Math.sin(t * 3 + i) > 0 }); if (th.got) heart(g, th.x + th.H * 0.36, th.y - th.H * 0.5, S.u * 2.6, '#ff5fa8'); },
        tap(th) {
          th.sv = 6; sfx.note(i * 2); Snd.tone(90 + i * 12, 0.5, { type: 'triangle', vol: 0.1 }); FX.hearts(th.x, th.y - th.H * 0.4, 4);
          if (!th.got) { th.got = 1; th.hint = false; d.pet++; }
          if (d.pet >= (pal('nebby') ? 4 : 5)) { d.pet = -99; badge('pet'); if (!pal('nebby')) { const nb = S.things.find(q => q.H === S.u * 11); if (nb) nb.dead = true; befriend('nebby', th.x, th.y); tell('Every fluffy got a cuddle! The littlest one, with star freckles, hopped into ' + NAME + '’s arms. “Boop! I’m <b>Nebby!</b> Take me with you!”'); } }
        },
      });
    });
    [[0.5, 0.62], [0.7, 0.58], [0.9, 0.64]].forEach(([fx, fy], i) => S.add({ x: w * fx, y: sh * fy - S.u * 8, r: S.u * 5, pf: 0, upd(th, dt) { th.pf = Math.max(0, th.pf - dt); }, draw(g, th, t) { const r = S.u * (4.4 + th.pf * 2), c = ['#ff8ecb', '#7fe0ff', '#ffe066'][i]; line(g, th.x, sh * fy, th.x, th.y, 3, '#8a6fd0'); g.save(); g.globalCompositeOperation = 'lighter'; glow(g, th.x, th.y, r * 2.4, c, 0.4 + th.pf * 0.4); g.restore(); for (let k = 0; k < 10; k++) { const a = k / 10 * TAU + t * 0.4; circ(g, th.x + Math.cos(a) * r * 0.75, th.y + Math.sin(a) * r * 0.75, r * 0.42, hexA(c, 0.85)); } circ(g, th.x, th.y, r * 0.7, '#fff'); }, tap(th) { th.pf = 1; sfx.note(i * 3 + 1); FX.burst(th.x, th.y, { n: 14, k: 'dot', c: ['#fff', '#ffd1f0', '#d9f7ff'], v: 200, g: -40, s: 8, life: 1.4 }); } }));
    if (has('snowflake') && !has('starseed')) setTimeout(() => { if (App.S !== S) return; setFlag('snowGift'); FX.burst(w * 0.6, sh * 0.5, { n: 40, k: 'spark', c: ['#fff', '#bfe9ff'], v: 400, g: 80, life: 1.6, s: 14 }); give('starseed', w * 0.6, sh * 0.5); tell(Scenes.fluff.text()); }, 2000);
  },
  bg(g, S) {
    const { w, h, sh } = S, rn = RNG(131);
    g.fillStyle = lg(g, 0, 0, 0, sh * 0.75, 0, '#2a1a6b', 0.5, '#8a4fc0', 1, '#ff9fd8'); g.fillRect(0, 0, w, h);
    starsBg(g, w, sh * 0.5, 120, rn, 1.8);
    planetArt(g, w * 0.22, sh * 0.2, sh * 0.1, '#ffb347', '#ffe9b0', true, 0, false, 1); planetArt(g, w * 0.84, sh * 0.14, sh * 0.045, '#7fe0ff', '#e0fbff', false, 0, false, 2); planetArt(g, w * 0.6, sh * 0.08, sh * 0.025, '#ff8ecb', '#ffe0f3', false, 0, false, 3);
    hills(g, w, sh * 0.56, sh * 0.06, w * 0.2, 0.4, '#b784ff', h); hills(g, w, sh * 0.66, sh * 0.04, w * 0.13, 2, '#ff9fd8', h); hills(g, w, sh * 0.78, sh * 0.03, w * 0.17, 1, '#ffc7ea', h);
    // pom-pom trees
    for (let i = 0; i < 9; i++) { const x = (i + rn() * 0.7) / 9 * w, y = hillY(x, sh * 0.66, sh * 0.04, w * 0.13, 2) + 6, th = sh * (0.12 + rn() * 0.12), c = pick2(rn, ['#7fe0ff', '#ffe066', '#8ef0a7', '#ffffff', '#d3b8ff']); if (x > w * 0.44 && x < w * 0.95 && i % 2) continue; g.strokeStyle = '#7d5bd0'; g.lineWidth = sh * 0.012; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + sh * 0.02, y - th * 0.5, x, y - th); g.stroke(); const r = th * 0.34; g.beginPath(); for (let k = 0; k < 28; k++) { const a = k / 28 * TAU, rr2 = k % 2 ? r : r * 0.78; g.lineTo(x + Math.cos(a) * rr2, y - th + Math.sin(a) * rr2); } g.closePath(); g.fillStyle = rg(g, x - r * 0.3, y - th - r * 0.3, 1, r * 1.2, 0, '#fff', 0.5, c, 1, shade(c, -0.25)); g.fill(); }
    for (let i = 0; i < 30; i++) { const x = rn() * w, y = sh * (0.8 + rn() * 0.3); circ(g, x, y, sh * (0.004 + rn() * 0.008), pick2(rn, ['#fff', '#fff3a6', '#d9f7ff'])); }
  },
};

/* ---------------- 14. THE GRAVITY GARDEN (orbit simulator) ---------------- */
Scenes.gravity = {
  world: 'space', title: 'The Gravity Garden', icon: '💫', music: 'space', hero: { x: 0.1, y: 0.96, s: 0.24, helmet: true, float: true },
  text: () => flag('orbit3') ? 'Round and round and round! Three star flowers bloomed in the Gravity Garden, and the biggest one dropped a shining <b>Star Seed</b> into ' + NAME + '’s hands.'
    : 'In the Gravity Garden, little planets pull everything round and round. <b>Tap</b> to toss a star. If it circles all the way around a planet, it blooms into stardust!',
  choices: () => [{ e: '🕳️', n: 'Sleepy black hole', to: 'blackhole' }, { e: '🪐', n: 'Fluffy planet', to: 'fluff' }, { e: '🚀', n: 'Moon', to: 'moon' }],
  hints: () => [['👆⭐🔄', 'Tap near a planet to toss a star. Watch it go round and round!'], ['👈⭐💨', 'Pull back and let go to fling a star!']],
  enter(S) {
    const d = S.d, { w, sh } = S, u = S.u; d.seeds = []; d.aim = null; d.orbits = 0;
    d.B = [{ x: w * 0.42, y: sh * 0.4, r: u * 7, m: 15000 * u * u * u, c: '#ff8ecb', c2: '#ffe0f3', ring: true }, { x: w * 0.76, y: sh * 0.55, r: u * 5.2, m: 9500 * u * u * u, c: '#6fd0ff', c2: '#e0fbff', ring: false }];
    d.B.forEach((b, i) => S.add({ x: b.x, y: b.y, r: b.r, j: 0, upd(th, dt) { th.j = Math.max(0, th.j - dt * 2); }, tap(th) { th.j = 1; sfx.boing(); FX.hearts(b.x, b.y - b.r, 4); }, draw(g, th, t) { const k = 1 + Math.sin(th.j * 12) * th.j * 0.12; planetArt(g, b.x, b.y, b.r * k, b.c, b.c2, b.ring, t, true, i); } }));
  },
  tap(S, x, y) { if (y > S.sh) return false; S.d.aim = { x, y, cx: x, cy: y }; },
  move(S, x, y, down) { const a = S.d.aim; if (down && a) { a.cx = x; a.cy = y; } },
  up(S) {
    const d = S.d, a = d.aim, u = S.u; if (!a) return; d.aim = null;
    let vx = (a.x - a.cx) * 2.4, vy = (a.y - a.cy) * 2.4;
    if (Math.hypot(a.x - a.cx, a.y - a.cy) < u * 3) {
      let b = d.B[0]; for (const q of d.B) if (dist(a.x, a.y, q.x, q.y) < dist(a.x, a.y, b.x, b.y)) b = q;
      const dx = a.x - b.x, dy = a.y - b.y, r = clamp(Math.hypot(dx, dy), b.r * 1.8, b.r * 3.1), v = Math.sqrt(b.m / r);
      a.x = b.x + dx / (Math.hypot(dx, dy) || 1) * r; a.y = b.y + dy / (Math.hypot(dx, dy) || 1) * r; vx = -dy / (Math.hypot(dx, dy) || 1) * v; vy = dx / (Math.hypot(dx, dy) || 1) * v;
    }
    if (d.seeds.length > 13) d.seeds.shift();
    d.seeds.push({ x: a.x, y: a.y, vx, vy, tr: [], ang: 0, pa: null, home: -1, bloom: 0, life: 0, c: pick(['#fff7a8', '#ffd1f0', '#bff0ff', '#d9ffb8']) });
    sfx.whoosh(); FX.sparkle(a.x, a.y, 6);
  },
  bg(g, S) { spaceBg(g, S, 140, '#0a0730', '#24124f', '#4a1f6b'); },
  draw(g, S, t, dt) {
    const d = S.d, { w, sh } = S, u = S.u, B = d.B;
    // orbit guide rings
    g.save(); g.setLineDash([u * 1.2, u * 2]); g.lineWidth = 1.5; g.strokeStyle = 'rgba(255,255,255,.22)'; for (const b of B) for (const k of [2.2, 3.4]) { g.beginPath(); g.arc(b.x, b.y, b.r * k, 0, TAU); g.stroke(); } g.restore();
    for (let i = d.seeds.length - 1; i >= 0; i--) {
      const s = d.seeds[i]; s.life += dt; let dead = false;
      for (let k = 0; k < 3; k++) gravStep(s, B, dt / 3, 1, u * u * 20);
      let hi = 0; B.forEach((b, j) => { const dd = dist(s.x, s.y, b.x, b.y); if (dd < b.r) dead = j + 1; if (dd < dist(s.x, s.y, B[hi].x, B[hi].y)) hi = j; });
      const an = Math.atan2(s.y - B[hi].y, s.x - B[hi].x);
      if (hi !== s.home) { s.home = hi; s.ang = 0; } else { let da = an - s.pa; if (da > Math.PI) da -= TAU; if (da < -Math.PI) da += TAU; s.ang += da; }
      s.pa = an;
      if (!s.bloom && Math.abs(s.ang) > TAU * 0.98) {
        s.bloom = 1; d.orbits++; sfx.good(); FX.burst(s.x, s.y, { n: 18, k: 'spark', c: [s.c, '#fff'], v: 260, g: 0, s: 12, life: 1 });
        give('stardust', s.x, s.y);
        if (d.orbits === 3) { badge('orbit'); setFlag('orbit3'); if (!has('starseed')) give('starseed', s.x, s.y); tell(Scenes.gravity.text()); }
      }
      s.tr.push(s.x, s.y); if (s.tr.length > 90) s.tr.splice(0, 2);
      if (dead) { const b = B[dead - 1]; FX.burst(s.x, s.y, { n: 10, c: [b.c, '#fff'], v: 200 }); sfx.pop(); const th = S.things[dead - 1]; if (th) th.j = 1; }
      if (dead || s.x < -w * 0.5 || s.x > w * 1.5 || s.y < -sh * 0.6 || s.y > sh * 1.6 || s.life > 60) { d.seeds.splice(i, 1); continue; }
      g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round';
      for (let k = 2; k < s.tr.length; k += 2) { g.strokeStyle = hexA(s.c, k / s.tr.length * 0.7); g.lineWidth = u * 0.9 * k / s.tr.length; g.beginPath(); g.moveTo(s.tr[k - 2], s.tr[k - 1]); g.lineTo(s.tr[k], s.tr[k + 1]); g.stroke(); }
      glow(g, s.x, s.y, u * (s.bloom ? 7 : 4), s.c, 0.7); g.restore();
      if (s.bloom) { for (let k = 0; k < 6; k++) circ(g, s.x + Math.cos(k / 6 * TAU + t * 2) * u * 1.6, s.y + Math.sin(k / 6 * TAU + t * 2) * u * 1.6, u * 1.1, s.c); circ(g, s.x, s.y, u, '#fff'); }
      else star(g, s.x, s.y, u * 1.8, '#fff', 5, 0.46, t * 4);
    }
    // aiming line + predicted path
    const a = d.aim;
    if (a && Math.hypot(a.x - a.cx, a.y - a.cy) > u * 3) {
      g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = 3; line(g, a.x, a.y, a.cx, a.cy); circ(g, a.cx, a.cy, u * 1.5, 'rgba(255,255,255,.6)');
      const p = { x: a.x, y: a.y, vx: (a.x - a.cx) * 2.4, vy: (a.y - a.cy) * 2.4 };
      for (let k = 0; k < 90; k++) { gravStep(p, B, 0.03, 1, u * u * 20); if (B.some(b => dist(p.x, p.y, b.x, b.y) < b.r)) break; if (k % 3 === 0) circ(g, p.x, p.y, u * 0.45, hexA('#fff7a8', 1 - k / 90)); }
      star(g, a.x, a.y, u * 2, '#fff7a8', 5, 0.46, t * 4);
    }
  },
};

/* ---------------- 15. THE COMET RIDE ---------------- */
Scenes.comet = {
  world: 'space', title: 'The Comet Ride', icon: '☄️', music: 'space', hero: { x: 0.3, y: 0.66, s: 0.2, helmet: true, float: true },
  text: () => 'Whoooosh! ' + NAME + ' rode a sparkly comet down the Milky Way, faster than a rocket! Shooting stars zipped past. <b>Catch them!</b>' + (pal('waddles') ? ' “Fastest delivery EVER!” squealed Waddles.' : ''),
  choices: () => [{ e: '🌈', n: 'Rainbow clouds', to: 'crossroads' }, { e: '🕳️', n: 'Sleepy black hole', to: 'blackhole' }, { e: '🪐', n: 'Fluffy planet', to: 'fluff' }],
  hints: () => [['🌠🌠🌠🌠🌠', 'Tap the shooting stars. Catch five!']],
  enter(S) {
    const d = S.d, { w, sh } = S; d.n = 0; d.sp = 0.6;
    d.st = Array.from({ length: 110 }, () => ({ x: rand(w), y: rand(S.h), z: rand(0.2, 1) }));
    d.pl = [{ x: w * 0.8, y: sh * 0.2, r: sh * 0.09, c: '#ffb347', c2: '#ffe9b0', ring: true, v: 0.03 }, { x: w * 0.4, y: sh * 0.86, r: sh * 0.05, c: '#8ef0a7', c2: '#e6ffe9', ring: false, v: 0.05 }, { x: w * 1.3, y: sh * 0.5, r: sh * 0.03, c: '#ff8ecb', c2: '#ffe0f3', ring: false, v: 0.08 }];
  },
  bg(g, S) { const { w, h } = S; g.fillStyle = lg(g, 0, 0, w, h, 0, '#0b0835', 0.5, '#2b1560', 1, '#5a1f7a'); g.fillRect(0, 0, w, h); const rn = RNG(151); g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 26; i++) glow(g, w * (i / 26) + rn() * 40, h * (0.75 - i / 26 * 0.5) + (rn() - 0.5) * h * 0.2, Math.min(w, h) * (0.1 + rn() * 0.14), pick2(rn, ['#7d3bd8', '#d83b9c', '#3b8ad8', '#ffffff']), 0.1); g.restore(); },
  draw(g, S, t, dt) {
    const d = S.d, { w, sh } = S, u = S.u;
    g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round';
    for (const s of d.st) { s.x -= w * 0.9 * s.z * dt; if (s.x < -40) { s.x = w + 20; s.y = rand(S.h); } g.strokeStyle = 'rgba(255,255,255,' + (0.3 + s.z * 0.6) + ')'; g.lineWidth = 0.6 + s.z * 1.6; line(g, s.x, s.y, s.x + u * 6 * s.z * s.z, s.y); }
    g.restore();
    for (const p of d.pl) { p.x -= w * p.v * dt; if (p.x < -p.r * 3) { p.x = w + p.r * 3; p.y = sh * rand(0.1, 0.9); } planetArt(g, p.x, p.y, p.r, p.c, p.c2, p.ring, t, false, p.r); }
    // shooting stars to catch
    d.sp -= dt; if (d.sp <= 0) {
      d.sp = rand(0.8, 1.5); const gold = Math.random() < 0.15;
      S.add({
        x: w + 40, y: sh * rand(0.08, 0.5), r: u * 4.6, v: w * rand(0.22, 0.4), gold, hint: true, wob: rand(TAU),
        upd(th, dt2, tt) { th.x -= th.v * dt2; th.y += Math.sin(tt * 2 + th.wob) * u * 3 * dt2; if (th.x < -60) th.dead = true; },
        draw(g2, th, tt) { const c = th.gold ? '#ffd24d' : '#bff0ff'; g2.save(); g2.globalCompositeOperation = 'lighter'; g2.fillStyle = lg(g2, th.x, 0, th.x + u * 22, 0, 0, hexA(c, 0.8), 1, hexA(c, 0)); g2.beginPath(); g2.moveTo(th.x, th.y - u * 1.6); g2.lineTo(th.x + u * 22, th.y); g2.lineTo(th.x, th.y + u * 1.6); g2.closePath(); g2.fill(); glow(g2, th.x, th.y, u * 6, c, 0.7); g2.restore(); star(g2, th.x, th.y, u * 2.8, '#fff', 5, 0.46, tt * 5); },
        tap(th) { th.dead = true; sfx.note(d.n + 3); FX.burst(th.x, th.y, { n: 16, k: 'spark', c: ['#fff', '#fff7a8', '#bff0ff'], v: 300, g: 0, s: 13 }); d.n++; give('stardust', th.x, th.y); if (d.n === 5) { badge('catcher'); tell('Five shooting stars! ' + NAME + ' is a real <b>Star Catcher.</b> The comet did a loop-the-loop to celebrate. Wheee!'); } },
      });
    }
    // the comet she rides
    const hx = w * 0.3, hy = sh * 0.66 + Math.sin(t * 1.5) * u * 1.4, r = u * 9;
    g.save(); g.globalCompositeOperation = 'lighter';
    g.fillStyle = lg(g, hx - w * 0.5, 0, hx, 0, 0, 'rgba(120,200,255,0)', 0.6, 'rgba(160,220,255,.35)', 1, 'rgba(255,255,255,.9)'); g.beginPath(); g.moveTo(hx + r * 0.3, hy - r * 0.9 + r); g.quadraticCurveTo(hx - w * 0.25, hy + r * 0.1 + Math.sin(t * 3) * u * 2, hx - w * 0.5, hy + r * 0.6 + Math.sin(t * 2) * u * 4); g.quadraticCurveTo(hx - w * 0.25, hy + r * 1.3, hx + r * 0.3, hy + r * 1.9); g.closePath(); g.fill();
    glow(g, hx, hy + r, r * 2.6, '#9fdcff', 0.6); g.restore();
    circ(g, hx, hy + r, r, rg(g, hx + r * 0.3, hy + r * 0.7, r * 0.1, r * 1.2, 0, '#fff', 0.5, '#bfe9ff', 1, '#6fa8ef'));
    if (Math.random() < 0.6) FX.add({ x: hx - rand(0, r), y: hy + r + rand(-r, r) * 0.7, vx: -rand(200, 500), vy: rand(-30, 30), g: 0, max: 0.9, s: rand(5, 11), c: pick(['#fff', '#bff0ff', '#ffd1f0']), k: 'spark', rot: rand(TAU), vr: 3, drag: 0.3 });
  },
};

/* ---------------- 16. GULP, THE SLEEPY BLACK HOLE (gravitational lensing) ---------------- */
Scenes.blackhole = {
  world: 'space', title: 'Gulp the Black Hole', icon: '🕳️', music: 'space', hero: { x: 0.1, y: 0.96, s: 0.24, helmet: true, float: true }, shader: 'blackhole',
  text: () => flag('wormhole') ? '“BUUURP! Thank you!” said Gulp. He was so happy that he blew a swirly <b>wormhole</b> — a secret shortcut straight to the top of the sky!'
    : 'Gulp the black hole was fast asleep, snoring. Even the starlight <b>bent</b> around his round tummy! He looks very hungry. Tap to toss him a snack!',
  choices: () => [flag('wormhole') ? { e: '🌀', n: 'Wormhole!', to: 'nest', gold: true } : { e: '🌀', n: 'Wormhole', lock: 'Gulp is too sleepy to help. Feed him five yummy snacks!', lockE: '🍪 x5' }, { e: '💫', n: 'Gravity garden', to: 'gravity' }, { e: '☄️', n: 'Comet ride', to: 'comet' }],
  hints: () => [['🍪🍪🍪🍪🍪', 'Tap anywhere to throw a snack to Gulp. Feed him five!']],
  enter(S) {
    const d = S.d, { w, sh } = S; d.cx = w * 0.6; d.cy = sh * 0.44; d.R = Math.min(w, sh) * 0.12; d.fed = flag('wormhole') ? 5 : 0; d.sn = []; d.mouth = 0; d.m = 14000 * S.u * S.u * S.u;
    S.add({ x: d.cx, y: d.cy, r: d.R * 0.9, tap() { sfx.giggle(); d.mouth = 0.6; FX.hearts(d.cx, d.cy - d.R, 5); say(d.cx, d.cy - d.R, d.fed >= 5 ? '😋💖' : '😴🍪', d.fed >= 5 ? 'Yum yum! Thank you!' : 'Zzzz. So hungry. Zzzz.', true); } });
    if (flag('wormhole')) portal(S, 0.9, 0.2, 9, 'nest');
  },
  tap(S, x, y) {
    const d = S.d, u = S.u; if (y > S.sh || d.sn.length > 8) return false;
    const dx = x - d.cx, dy = y - d.cy, r = Math.hypot(dx, dy) || 1, v = Math.sqrt(d.m / r) * 0.75;
    d.sn.push({ x, y, vx: -dy / r * v, vy: dx / r * v, ch: has('cheese') && !d.sn.length && d.fed === 0 ? '🧀' : pick(['🍪', '🍩', '🧁', '🍓', '🍭']), rot: 0 }); sfx.whoosh();
  },
  uniforms(S, t) { const d = S.d; return { uC: [(d.cx - S.w / 2) / S.h, (S.h / 2 - d.cy) / S.h], uR: d.R / S.h * (1 + Math.sin(t * 1.4) * 0.03 + d.mouth * 0.08) }; },
  bg(g, S) { spaceBg(g, S, 160, '#08062c', '#1d1050', '#3a1466'); },
  draw(g, S, t, dt) {
    const d = S.d, u = S.u, R = d.R * (1 + Math.sin(t * 1.4) * 0.03 + d.mouth * 0.08); d.mouth = Math.max(0, d.mouth - dt * 1.5);
    if (!GLX.has('blackhole')) {
      g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 5; i++) { g.beginPath(); g.ellipse(d.cx, d.cy, R * (1.6 + i * 0.4), R * (0.45 + i * 0.12), 0, 0, TAU); g.lineWidth = R * 0.2; g.strokeStyle = hexA(['#fff3b0', '#ffd08a', '#ff8ecb', '#d94f9c', '#7d3bd8'][i], 0.5); g.stroke(); } g.restore();
      circ(g, d.cx, d.cy, R, '#000'); g.lineWidth = 3; g.strokeStyle = '#ffb6e0'; g.stroke();
    }
    // Gulp's face
    const awake = d.fed > 0 || d.mouth > 0, ex = R * 0.34, ey = d.cy - R * 0.12;
    if (awake) { for (const s of [-1, 1]) { ell(g, d.cx + s * ex, ey, R * 0.17, R * 0.21, 0, '#fff'); const tg = d.sn[0], lx = tg ? clamp((tg.x - d.cx) / (R * 4), -1, 1) : Math.sin(t) * 0.4, ly = tg ? clamp((tg.y - d.cy) / (R * 4), -1, 1) : 0; circ(g, d.cx + s * ex + lx * R * 0.06, ey + ly * R * 0.07, R * 0.1, '#2a1140'); circ(g, d.cx + s * ex + lx * R * 0.06 - R * 0.03, ey + ly * R * 0.07 - R * 0.04, R * 0.035, '#fff'); } }
    else { g.strokeStyle = '#fff'; g.lineWidth = R * 0.05; g.lineCap = 'round'; for (const s of [-1, 1]) { g.beginPath(); g.arc(d.cx + s * ex, ey, R * 0.14, 0.15, Math.PI - 0.15); g.stroke(); } emoji(g, '💤', d.cx + R * 0.9, d.cy - R * 0.9 + Math.sin(t * 2) * 4, R * 0.5); }
    ell(g, d.cx - R * 0.55, d.cy + R * 0.18, R * 0.13, R * 0.08, 0, 'rgba(255,110,170,.6)'); ell(g, d.cx + R * 0.55, d.cy + R * 0.18, R * 0.13, R * 0.08, 0, 'rgba(255,110,170,.6)');
    if (d.mouth > 0.1) ell(g, d.cx, d.cy + R * 0.3, R * 0.16 * d.mouth + R * 0.06, R * 0.2 * d.mouth + R * 0.04, 0, '#ff6fa8'); else { g.beginPath(); g.arc(d.cx, d.cy + R * 0.16, R * 0.2, 0.2, Math.PI - 0.2); g.lineWidth = R * 0.05; g.strokeStyle = '#fff'; g.stroke(); }
    // snacks spiral in under real gravity
    const body = [{ x: d.cx, y: d.cy, m: d.m }];
    for (let i = d.sn.length - 1; i >= 0; i--) {
      const s = d.sn[i]; for (let k = 0; k < 3; k++) gravStep(s, body, dt / 3, 1, u * u * 30); const dr = Math.exp(-dt * 0.9); s.vx *= dr; s.vy *= dr; s.rot += dt * 5;
      const r = dist(s.x, s.y, d.cx, d.cy);
      if (r < R * 0.85) {
        d.sn.splice(i, 1); d.mouth = 1; Snd.tone(160, 0.25, { type: 'triangle', vol: 0.25, to: 70 }); FX.ring(d.cx, d.cy, '#ffd1f0', R * 2.4); d.fed++;
        if (d.fed === 5 && !flag('wormhole')) setTimeout(() => { if (App.S !== S) return; Snd.tone(90, 0.7, { type: 'sawtooth', vol: 0.2, to: 50 }); App.shake = 14; badge('gulp'); setFlag('wormhole'); FX.burst(d.cx, d.cy, { n: 40, v: 500, s: 14 }); give('sock', d.cx, d.cy - R); portal(S, 0.9, 0.2, 9, 'nest'); tell(Scenes.blackhole.text() + ' And out popped… a lost sock!'); refreshChoices(); }, 700);
        continue;
      }
      const k = clamp(r / (R * 4), 0.35, 1); g.save(); g.translate(s.x, s.y); g.rotate(s.rot); emoji(g, s.ch, 0, 0, u * 6 * k); g.restore();
    }
    if (flag('wormhole')) { const x = S.w * 0.9, y = S.sh * 0.2; g.save(); g.globalCompositeOperation = 'lighter'; glow(g, x, y, u * 16, '#b784ff', 0.6); g.translate(x, y); g.rotate(t * 2); for (let a = 0; a < 3; a++) { g.rotate(TAU / 3); g.strokeStyle = hexA(['#ff8ecb', '#7fe0ff', '#fff3a6'][a], 0.9); g.lineWidth = u * 0.9; g.beginPath(); for (let k = 0; k < 30; k++) { const rr2 = k / 30 * u * 9, an = k * 0.25; g.lineTo(Math.cos(an) * rr2, Math.sin(an) * rr2); } g.stroke(); } g.restore(); }
  },
};
