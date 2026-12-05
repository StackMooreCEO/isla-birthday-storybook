/* =====================================================================
   STORY PAGES 7–11 :  the Frostglass Kingdom
===================================================================== */
function aurora(g, S, t, y0, amp, alpha = 1) {
  const w = S.w, st = Math.max(14, w / 48), cols = ['#5fffc0', '#7fb8ff', '#d08bff'];
  g.save(); g.globalCompositeOperation = 'lighter';
  for (let b = 0; b < 3; b++) {
    const len = S.sh * (0.22 + b * 0.04); g.fillStyle = lg(g, 0, 0, 0, len, 0, hexA(cols[b], 0), 0.25, hexA(cols[b], 0.5 * alpha), 1, hexA(cols[b], 0));
    for (let x = -st; x < w + st; x += st) {
      const k = x / w, y = y0 + Math.sin(k * 5 + t * 0.5 + b * 1.7) * amp + Math.sin(k * 11 - t * 0.8 + b) * amp * 0.4 + b * S.sh * 0.03;
      g.globalAlpha = Math.max(0, 0.55 + 0.45 * Math.sin(k * 17 + t * 1.3 + b * 2)); g.setTransform(App.dpr, 0, 0, App.dpr, x * App.dpr, y * App.dpr); g.fillRect(0, 0, st + 1, len);
    }
  }
  g.setTransform(App.dpr, 0, 0, App.dpr, 0, 0); g.restore();
}
function snowfall(g, S, t, n = 60) {
  g.fillStyle = 'rgba(255,255,255,.85)';
  for (let i = 0; i < n; i++) { const x = ((i * 97.3 + t * (8 + (i % 7) * 4) + Math.sin(t + i) * 12) % (S.w + 40)) - 20, y = ((i * 53.7 + t * (28 + (i % 5) * 13)) % (S.h + 40)) - 20; circ(g, x, y, 1.4 + (i % 4) * 0.7); g.fill(); }
}
function peak(g, x, y, w, h, col, snow = '#fff') {
  g.beginPath(); g.moveTo(x - w / 2, y); g.lineTo(x, y - h); g.lineTo(x + w / 2, y); g.closePath(); g.fillStyle = lg(g, x - w / 2, 0, x + w / 2, 0, 0, shade(col, 0.12), 0.5, col, 1, shade(col, -0.18)); g.fill();
  const k = 0.3; g.beginPath(); g.moveTo(x, y - h); g.lineTo(x - w * k / 2, y - h * (1 - k)); g.lineTo(x - w * k * 0.2, y - h * (1 - k * 0.72)); g.lineTo(x, y - h * (1 - k * 1.05)); g.lineTo(x + w * k * 0.22, y - h * (1 - k * 0.7)); g.lineTo(x + w * k / 2, y - h * (1 - k)); g.closePath(); g.fillStyle = snow; g.fill();
}
function flake(g, x, y, r, rot, col = '#fff', lw = 2) {
  g.save(); g.translate(x, y); g.rotate(rot); g.strokeStyle = col; g.lineWidth = lw; g.lineCap = 'round'; g.beginPath();
  for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3, c = Math.cos(a), s = Math.sin(a); g.moveTo(0, 0); g.lineTo(c * r, s * r); for (const k of [0.5, 0.75]) { const bx = c * r * k, by = s * r * k; g.moveTo(bx, by); g.lineTo(bx + Math.cos(a + 0.9) * r * 0.26, by + Math.sin(a + 0.9) * r * 0.26); g.moveTo(bx, by); g.lineTo(bx + Math.cos(a - 0.9) * r * 0.26, by + Math.sin(a - 0.9) * r * 0.26); } }
  g.stroke(); g.restore();
}

/* ---------------- 7. THE SNOWFLAKE BRIDGE ---------------- */
Scenes.bridge = {
  world: 'ice', title: 'The Snowflake Bridge', icon: '❄️', music: 'ice', hero: { x: 0.12, y: 0.96, s: 0.28 },
  text: () => pal('waddles') ? 'The Snowflake Bridge sparkled like glass under the dancing sky-lights. Waddles tooted his postman whistle. “Which way shall we deliver ourselves?”'
    : 'Brrr! The Snowflake Bridge sparkled like glass. Big fluffy snowflakes drifted down. Wheee! A <b>penguin postman</b> zoomed past on his tummy. Can ' + NAME + ' catch him?',
  choices: () => [{ e: '🏰', n: 'Ice palace', to: 'palace' }, { e: '🧊', n: 'Frozen lake', to: 'lake' }, { e: '🚪', n: 'Home', to: 'room' }],
  hints: () => [['❄️❄️❄️', 'Catch the big snowflakes!'], pal('waddles') ? ['❄️ x5', 'Catch five snowflakes!'] : ['🐧💌', 'Tap the sliding penguin!']],
  enter(S) {
    const d = S.d, { w, sh } = S; d.n = 0; d.archY = x => sh * 0.66 - Math.sin(clamp((x / w - 0.1) / 0.8, 0, 1) * Math.PI) * sh * 0.13;
    for (let i = 0; i < 6; i++) S.add({
      x: w * rand(0.2, 0.95), y: sh * rand(-0.2, 0.5), r: S.u * 4, sp: S.u * rand(5, 9), rot: rand(TAU), seed: rand(9), hint: true,
      upd(th, dt, t) { th.y += th.sp * dt; th.x += Math.sin(t * 1.2 + th.seed) * S.u * 3 * dt; th.rot += dt * 0.8; if (th.y > sh * 0.82) { th.y = -S.u * 6; th.x = w * rand(0.2, 0.95); } },
      draw(g, th) { g.save(); g.globalCompositeOperation = 'lighter'; glow(g, th.x, th.y, th.r * 2, '#bfe9ff', 0.5); g.restore(); flake(g, th.x, th.y, th.r, th.rot, '#fff', S.u * 0.5); },
      tap(th) { sfx.note(d.n + 2); FX.sparkle(th.x, th.y, 10, ['#fff', '#bfe9ff']); th.y = -S.u * 8; th.x = w * rand(0.2, 0.95); d.n++; give('snowflake', th.x, sh * 0.3); if (d.n === 5) badge('snow'); },
    });
    if (!pal('waddles')) S.add({
      x: w * 0.2, y: 0, r: S.u * 6, dir: 1, hint: true,
      upd(th, dt) { th.x += th.dir * w * 0.2 * dt; if (th.x > w * 0.86) th.dir = -1; if (th.x < w * 0.14) th.dir = 1; th.y = d.archY(th.x) - S.u * 3; },
      draw(g, th, t) { g.save(); g.translate(th.x, th.y + S.u * 2.5); g.rotate(th.dir * 1.25); FRIENDS.waddles.draw(g, 0, S.u * 5, S.u * 11, t, { flip: th.dir < 0, happy: true }); g.restore(); if (Math.random() < 0.4) FX.add({ x: th.x - th.dir * S.u * 4, y: th.y + S.u * 3, vx: -th.dir * 40, vy: -20, g: 60, max: 0.5, s: 6, c: '#fff', k: 'dot', rot: 0, vr: 0, drag: 1 }); },
      tap(th) { th.dead = true; give('letter', th.x, th.y); befriend('waddles', th.x, th.y); tell('Got him! “Special delivery!” puffed <b>Waddles</b> the penguin postman. “A birthday letter for ' + NAME + '! May I come along? I know every snowy path.”'); },
    });
  },
  bg(g, S) {
    const { w, h, sh } = S, rn = RNG(71);
    g.fillStyle = lg(g, 0, 0, 0, sh * 0.8, 0, '#1d2466', 0.5, '#5b4fa8', 0.85, '#ff9fc8', 1, '#ffd9e6'); g.fillRect(0, 0, w, h);
    starsBg(g, w, sh * 0.5, 110, rn, 1.6);
    peak(g, w * 0.2, sh * 0.7, w * 0.5, sh * 0.42, '#8a8fd6'); peak(g, w * 0.55, sh * 0.7, w * 0.44, sh * 0.34, '#9aa0e0'); peak(g, w * 0.86, sh * 0.7, w * 0.5, sh * 0.46, '#7f86cf');
    // far palace
    const px = w * 0.86, py = sh * 0.34, ps = sh * 0.05; for (const [dx, hh] of [[-1.4, 2.2], [0, 3.4], [1.4, 2.2]]) { rr(g, px + dx * ps - ps * 0.45, py - hh * ps, ps * 0.9, hh * ps, 3, '#d9f1ff'); g.beginPath(); g.moveTo(px + dx * ps - ps * 0.6, py - hh * ps); g.lineTo(px + dx * ps, py - hh * ps - ps * 1.5); g.lineTo(px + dx * ps + ps * 0.6, py - hh * ps); g.closePath(); g.fillStyle = '#ff9fd0'; g.fill(); }
    g.save(); g.globalCompositeOperation = 'lighter'; glow(g, px, py - ps * 2, ps * 5, '#bfe9ff', 0.5); g.restore();
    hills(g, w, sh * 0.7, sh * 0.03, w * 0.18, 0.7, '#cfe0ff', h);
    // the chasm + bridge
    g.fillStyle = lg(g, 0, sh * 0.66, 0, sh * 0.9, 0, '#7f86cf', 1, '#3d3f8c'); g.beginPath(); g.moveTo(w * 0.1, sh * 0.68); g.quadraticCurveTo(w * 0.5, sh * 0.6, w * 0.9, sh * 0.68); g.lineTo(w * 0.8, sh * 0.92); g.lineTo(w * 0.2, sh * 0.92); g.closePath(); g.fill();
    const ay = x => sh * 0.66 - Math.sin(clamp((x / w - 0.1) / 0.8, 0, 1) * Math.PI) * sh * 0.13;
    g.beginPath(); g.moveTo(w * 0.08, sh * 0.67); for (let x = w * 0.1; x <= w * 0.9; x += 8) g.lineTo(x, ay(x)); g.lineTo(w * 0.92, sh * 0.67); g.lineTo(w * 0.92, sh * 0.72); for (let x = w * 0.9; x >= w * 0.1; x -= 8) g.lineTo(x, ay(x) + sh * 0.045 + Math.sin((x / w - 0.1) / 0.8 * Math.PI) * sh * 0.03); g.lineTo(w * 0.08, sh * 0.72); g.closePath();
    g.fillStyle = lg(g, 0, sh * 0.5, 0, sh * 0.74, 0, '#f2fbff', 1, '#9fd4ff'); g.fill(); g.lineWidth = 2; g.strokeStyle = '#fff'; g.stroke();
    g.strokeStyle = 'rgba(120,170,230,.5)'; g.lineWidth = 1.5; for (let i = 1; i < 16; i++) { const x = w * (0.1 + i * 0.05); line(g, x, ay(x), x, ay(x) + sh * 0.05); }
    for (let i = 0; i <= 8; i++) { const x = w * (0.1 + i * 0.1), y = ay(x); line(g, x, y, x, y - sh * 0.05, 3, '#e9f7ff'); flake(g, x, y - sh * 0.065, sh * 0.016, 0, '#fff', 1.5); }
    g.strokeStyle = '#e9f7ff'; g.lineWidth = 2; g.beginPath(); for (let x = w * 0.1; x <= w * 0.9; x += 8) g.lineTo(x, ay(x) - sh * 0.045); g.stroke();
    // snowy foreground
    hills(g, w, sh * 0.86, sh * 0.025, w * 0.16, 1.2, '#f4faff', h); hills(g, w, sh * 0.93, sh * 0.015, w * 0.1, 3, '#ffffff', h);
    for (const [fx, s] of [[0.03, 0.34], [0.3, 0.2], [0.94, 0.4], [0.78, 0.22]]) pine(g, w * fx, sh * (0.9 + s * 0.1), sh * s, '#3f8f8a', '#55a79f', true);
  },
  draw(g, S, t) { aurora(g, S, t, S.sh * 0.06, S.sh * 0.05); },
  over(g, S, t) { snowfall(g, S, t, 50); },
};

/* ---------------- 8. THE ICE PALACE ---------------- */
const WINTERBELL = { skinC: '#ffe9dc', hairC: '#f1eeff', dressC: '#8fd4ff', col2: '#c9b6ff', style: 7, outfit: 1, hat: 0, extra: 3, face: 0 };
Scenes.palace = {
  world: 'ice', title: 'The Ice Palace', icon: '🏰', music: 'ice', hero: { x: 0.11, y: 0.96, s: 0.28 },
  text: () => has('tiara') ? 'Princess Winterbell twirled across the shiny floor. “The crystal stairs go down to the singing cavern,” she said, “and the tall tower goes up to the dragon’s peak!”'
    : 'The ice palace ballroom glittered! <b>Princess Winterbell</b> curtsied. “A birthday girl! Come and dance with me. Step on the tiles when they glow!”',
  choices: () => [{ e: '🔮', n: 'Crystal stairs', to: 'cavern' }, { e: '🐲', n: 'Tall tower', to: 'peak' }, { e: '❄️', n: 'Bridge', to: 'bridge' }],
  hints: () => [['💃 ✨👇', 'Tap the floor tiles when they glow!'], ['🔔', 'Tap the sparkly chandelier!']],
  enter(S) {
    const d = S.d, { w, sh } = S; d.cur = 0; d.tm = 1.5; d.n = 0; d.sw = 0; d.sv = 0; d.spin = 0;
    d.tiles = [[0.46, 0.89], [0.6, 0.94], [0.77, 0.94], [0.91, 0.89]].map(([fx, fy], i) => S.add({
      x: w * fx, y: sh * fy, r: S.u * 6.5, i, lit: 0,
      upd(th, dt) { th.lit = Math.max(0, th.lit - dt * 2); th.hint = d.cur === i && !has('tiara'); },
      draw(g, th, t) {
        const on = d.cur === i, C = ['#ff8ecb', '#8fd9ff', '#c9b6ff', '#fff3a6'][i];
        if (on || th.lit > 0) { g.save(); g.globalCompositeOperation = 'lighter'; glow(g, th.x, th.y, S.u * 14, C, (on ? 0.45 + Math.sin(t * 7) * 0.15 : 0) + th.lit * 0.6); g.restore(); }
        ell(g, th.x, th.y, S.u * 8, S.u * 3.2, 0, hexA(C, on ? 0.95 : 0.3)); g.lineWidth = 2.5; g.strokeStyle = '#fff'; g.stroke(); flake(g, th.x, th.y, S.u * 2.2, t * 0.3, 'rgba(255,255,255,.9)', 1.5);
      },
      tap(th) {
        if (d.cur !== i) { sfx.tap(); return; }
        th.lit = 1; d.spin = 1; sfx.note(d.n); FX.sparkle(th.x, th.y, 12, ['#fff', '#bfe9ff', '#ffd1f0']); S.jump.hero = { y: 0.01, v: S.u * 70 };
        d.n++; let nx; do nx = (Math.random() * 4) | 0; while (nx === i); d.cur = nx; d.tm = 3;
        if (d.n === 5) { badge('dance'); Confetti.explode(w * 0.6, sh * 0.5, 110, 0.7, S.u / 7); if (!has('tiara')) { give('tiara', w * 0.68, sh * 0.4); tell('What a wonderful dance! Princess Winterbell placed a sparkling <b>Snow Tiara</b> on ' + NAME + '’s head. “Now you are a snow princess too!”'); } }
      },
    }));
    S.add({ x: w * 0.66, y: sh * 0.6, r: S.u * 9, tap(th) { d.spin = 1; sfx.chime(); FX.hearts(th.x, th.y - S.u * 12, 5); say(th.x, th.y - S.u * 18, '💃❄️', 'Dance with me! Step on the glowing tiles.', true); } });
    S.add({ x: w * 0.5, y: sh * 0.17, r: S.u * 9, tap(th) { d.sv += 2.4; for (let i = 0; i < 5; i++) Snd.tone(midi(84 + [0, 4, 7, 12, 16][i]), 0.6, { vol: 0.09, at: i * 0.07 }); FX.sparkle(th.x, th.y + S.u * 4, 16, ['#fff', '#bfe9ff']); } });
  },
  bg(g, S) {
    const { w, h, sh } = S, fy = sh * 0.7, rn = RNG(82);
    g.fillStyle = lg(g, 0, 0, 0, fy, 0, '#3a3f9c', 1, '#9aa6ee'); g.fillRect(0, 0, w, fy);
    // windows
    for (let i = 0; i < 4; i++) {
      const x = w * (0.14 + i * 0.24), ww = w * 0.13, wh = sh * 0.46, y = fy - sh * 0.08;
      g.save(); g.beginPath(); g.moveTo(x - ww / 2, y); g.lineTo(x - ww / 2, y - wh + ww / 2); g.arc(x, y - wh + ww / 2, ww / 2, Math.PI, 0); g.lineTo(x + ww / 2, y); g.closePath(); g.clip();
      g.fillStyle = lg(g, 0, y - wh, 0, y, 0, '#141a52', 0.6, '#5b4fa8', 1, '#ff9fc8'); g.fillRect(x - ww, y - wh, ww * 2, wh);
      for (let k = 0; k < 16; k++) circ(g, x - ww / 2 + rn() * ww, y - wh + rn() * wh * 0.7, 0.6 + rn() * 1.2, '#fff');
      g.globalCompositeOperation = 'lighter'; g.fillStyle = lg(g, 0, y - wh, 0, y - wh * 0.3, 0, hexA('#5fffc0', 0), 0.5, hexA('#5fffc0', 0.5), 1, hexA('#7fb8ff', 0)); g.beginPath(); g.moveTo(x - ww, y - wh * 0.8); g.quadraticCurveTo(x, y - wh * (0.5 + i * 0.08), x + ww, y - wh * 0.75); g.lineTo(x + ww, y - wh * 0.4); g.quadraticCurveTo(x, y - wh * 0.3, x - ww, y - wh * 0.5); g.fill();
      g.restore();
      g.lineWidth = 6; g.strokeStyle = '#eaf6ff'; g.beginPath(); g.moveTo(x - ww / 2, y); g.lineTo(x - ww / 2, y - wh + ww / 2); g.arc(x, y - wh + ww / 2, ww / 2, Math.PI, 0); g.lineTo(x + ww / 2, y); g.closePath(); g.stroke(); line(g, x, y, x, y - wh, 3, '#eaf6ff');
    }
    // columns
    for (let i = 0; i < 5; i++) { const x = w * (0.02 + i * 0.24), cw = w * 0.045; rr(g, x - cw / 2, 0, cw, fy + 6, 6, lg(g, x - cw / 2, 0, x + cw / 2, 0, 0, '#bfe6ff', 0.4, '#ffffff', 1, '#9cc8f2')); rr(g, x - cw * 0.8, fy - 10, cw * 1.6, 22, 6, '#eaf6ff'); rr(g, x - cw * 0.8, 0, cw * 1.6, 16, 6, '#eaf6ff'); }
    // floor
    g.fillStyle = lg(g, 0, fy, 0, h, 0, '#d5ecff', 0.5, '#f4fbff', 1, '#c5dcfa'); g.fillRect(0, fy, w, h - fy);
    g.strokeStyle = 'rgba(120,160,230,.3)'; g.lineWidth = 1.5; for (let i = 1; i < 8; i++) { const y = fy + (h - fy) * Math.pow(i / 8, 1.7); line(g, 0, y, w, y); } for (let i = -8; i <= 8; i++) line(g, w / 2 + i * w * 0.05, fy, w / 2 + i * w * 0.2, h);
    g.save(); g.globalAlpha = 0.3; for (let i = 0; i < 5; i++) { const x = w * (0.02 + i * 0.24), cw = w * 0.045; g.fillStyle = lg(g, 0, fy, 0, fy + sh * 0.22, 0, '#ffffff', 1, 'rgba(255,255,255,0)'); g.fillRect(x - cw / 2, fy, cw, sh * 0.22); } g.restore();
    // throne + carpet
    g.beginPath(); g.moveTo(w * 0.6, fy); g.lineTo(w * 0.76, fy); g.lineTo(w * 0.98, h); g.lineTo(w * 0.42, h); g.closePath(); g.fillStyle = lg(g, 0, fy, 0, h, 0, '#ff9fd0', 1, '#ff6fb5'); g.fill();
    const tx = w * 0.68, tw = sh * 0.17; rr(g, tx - tw / 2, fy - sh * 0.36, tw, sh * 0.36, tw * 0.5, lg(g, 0, fy - sh * 0.36, 0, fy, 0, '#ffffff', 1, '#9fd4ff')); g.fillRect(tx - tw / 2, fy - sh * 0.1, tw, sh * 0.1); rr(g, tx - tw * 0.62, fy - sh * 0.1, tw * 1.24, sh * 0.1, 8, '#d9f1ff'); heart(g, tx, fy - sh * 0.26, tw * 0.3, '#ff8ecb');
  },
  draw(g, S, t, dt) {
    const d = S.d, { w, sh } = S;
    d.tm -= dt; if (d.tm <= 0) { let nx; do nx = (Math.random() * 4) | 0; while (nx === d.cur); d.cur = nx; d.tm = 2.6; }
    d.spin = Math.max(0, d.spin - dt * 1.3);
    // princess
    const px = w * 0.66, py = sh * 0.8, ph = sh * 0.42, k = d.spin > 0 ? Math.cos(d.spin * TAU * 2) : 1;
    ell(g, px, py, ph * 0.3, ph * 0.045, 0, 'rgba(60,80,160,.25)');
    g.save(); g.translate(px, py); g.scale(k, 1); drawHero(g, 0, 0, ph, t, WINTERBELL, { tiara: true, noShadow: true, happy: d.spin > 0, wave: d.spin > 0, seed: 5 }); g.restore();
    // chandelier
    d.sv += (-d.sw * 9 - d.sv * 0.8) * dt; d.sw += d.sv * dt;
    g.save(); g.translate(w * 0.5, 0); g.rotate(d.sw * 0.25); line(g, 0, 0, 0, sh * 0.1, 3, '#eaf6ff');
    g.globalCompositeOperation = 'lighter'; glow(g, 0, sh * 0.17, sh * 0.3, '#eaf6ff', 0.35); g.globalCompositeOperation = 'source-over';
    for (let r = 0; r < 3; r++) { const rw = sh * (0.13 - r * 0.035), y = sh * (0.11 + r * 0.05); ell(g, 0, y, rw, sh * 0.012, 0, '#eaf6ff'); for (let i = 0; i < 7 - r * 2; i++) { const x = -rw + (i + 0.5) * rw * 2 / (7 - r * 2); crystal(g, x, y + sh * 0.055, sh * 0.05, sh * 0.016, ['#bfe9ff', '#ffd1f0', '#d9c9ff'][i % 3], Math.PI); sparkle4(g, x, y + sh * 0.03, sh * 0.012 * (0.6 + 0.4 * Math.sin(t * 5 + i + r)), '#fff', t); } }
    g.restore();
  },
};

/* ---------------- 9. THE FROZEN LAKE (2-D ripple tank) ---------------- */
Scenes.lake = {
  world: 'ice', title: 'The Mirror Pond', icon: '🧊', music: 'ice', hero: { x: 0.11, y: 0.96, s: 0.27 },
  text: () => pal('twinkle') ? 'The magic pond went plip, plop! Twinkle did a happy flip in his bubble. Deep down under the ice, the water led all the way to the <b>sea.</b>'
    : 'The frozen lake was as smooth as a mirror. In the middle, a magic pond went plip… plop! Someone with a <b>twisty horn</b> popped up to say hello!',
  choices: () => [pal('twinkle') ? { e: '🐚', n: 'Dive in!', to: 'lagoon' } : { e: '🐚', n: 'Dive in!', lock: 'The water is too deep and cold! A swimming friend could take you.', lockE: '🐳❓' }, { e: '🐲', n: 'Mountain', to: 'peak' }, { e: '❄️', n: 'Bridge', to: 'bridge' }],
  hints: () => [pal('twinkle') ? ['💧👆', 'Draw on the water with your finger!'] : ['🐳🐳🐳', 'Tap the narwhal three times when he pops up!'], ['⛄', 'Tickle the snowman!']],
  enter(S) {
    const d = S.d, { w, sh } = S; d.cx = w * 0.6; d.cy = sh * 0.74; d.rx = w * 0.27; d.ry = sh * 0.15; d.n = 0;
    d.rp = new Ripple2D(168, 96);
    d.rp.setTexture((c, W, H) => {
      c.fillStyle = rg(c, W / 2, H / 2, 4, W * 0.6, 0, '#2fb7c9', 0.6, '#1f7fb5', 1, '#1a4f94'); c.fillRect(0, 0, W, H);
      const rn = RNG(5); for (let i = 0; i < 40; i++) { c.globalAlpha = 0.25 + rn() * 0.3; ell(c, rn() * W, rn() * H, 2 + rn() * 5, 1.5 + rn() * 3, rn() * 3, pick2(rn, ['#7fe3e0', '#b8f3ff', '#3fa0c9', '#ffd1f0'])); } c.globalAlpha = 1;
      for (let i = 0; i < 5; i++) fish(c, 20 + rn() * (W - 40), 16 + rn() * (H - 32), 6, rn() < 0.5 ? 1 : -1, pick2(rn, ['#ffb6e0', '#ffe066', '#ff9b3d']), 0, i);
      for (let i = 0; i < 6; i++) star(c, rn() * W, rn() * H, 3, 'rgba(255,255,255,.5)');
    });
    d.toRp = (x, y) => [(x - (d.cx - d.rx)) / (d.rx * 2) * 168, (y - (d.cy - d.ry)) / (d.ry * 2) * 96];
    d.inPond = (x, y) => Math.pow((x - d.cx) / d.rx, 2) + Math.pow((y - d.cy) / d.ry, 2) < 0.92;
    if (!pal('twinkle')) d.nar = S.add({
      x: d.cx, y: d.cy, r: S.u * 7, up: 0, st: 'down', tm: 1.5, vis: true, hint: false,
      upd(th, dt) {
        th.tm -= dt;
        if (th.st === 'down' && th.tm <= 0) { th.st = 'up'; th.tm = 2.6; const a = rand(TAU), k = rand(0.55); th.x = d.cx + Math.cos(a) * d.rx * k; th.bx = th.x; th.by = d.cy + Math.sin(a) * d.ry * k; const [rx, ry] = d.toRp(th.bx, th.by); d.rp.drop(rx, ry, 6, 260); sfx.splash(); }
        else if (th.st === 'up' && th.tm <= 0) { th.st = 'down'; th.tm = rand(1, 2.2); const [rx, ry] = d.toRp(th.bx, th.by); d.rp.drop(rx, ry, 5, -200); }
        th.up += ((th.st === 'up' ? 1 : 0) - th.up) * Math.min(1, dt * 7); th.y = (th.by || d.cy) - S.u * 6 * th.up; th.hint = th.up > 0.6;
      },
      draw(g, th, t) {
        if (th.up < 0.03) return; const H = S.u * 15;
        g.save(); g.beginPath(); g.rect(th.bx - H, th.by - H * 2, H * 2, H * 2); g.clip(); g.translate(th.bx, th.by + H * (1 - th.up) * 0.9); g.rotate(-0.5);
        FRIENDS.twinkle.draw(g, 0, H * 0.25, H, t, { noBubble: true, happy: true }); g.restore();
        ell(g, th.bx, th.by, S.u * 6 * th.up, S.u * 1.6 * th.up, 0, 'rgba(255,255,255,.45)');
      },
      tap(th) {
        if (th.up < 0.4) return false; sfx.note(d.n * 2 + 2); FX.hearts(th.x, th.y - S.u * 6, 5); FX.bubbles(th.x, th.y, 6); th.tm = 0.25;
        if (++d.n >= 3) { th.dead = true; d.nar = null; befriend('twinkle', th.x, th.y); tell('Splash! The baby narwhal jumped into a floating bubble. “I’m <b>Twinkle!</b> I can swim to the bottom of the sea. Want to come?”'); }
      },
    });
    S.add({ x: w * 0.26, y: sh * 0.5, r: S.u * 8, j: 0, upd(th, dt) { th.j = Math.max(0, th.j - dt * 2); }, tap(th) { th.j = 1; sfx.giggle(); FX.burst(th.x, th.y, { n: 10, k: 'dot', c: ['#fff'], v: 220, s: 9 }); }, draw(g, th, t) { const s = S.u * 6, x = th.x + Math.sin(t * 30) * th.j * 4, y = th.y + s * 1.9; circ(g, x, y - s * 0.9, s * 1.1, '#fff'); circ(g, x, y - s * 2.3, s * 0.8, '#fff'); circ(g, x, y - s * 3.3, s * 0.6, '#fff'); g.save(); g.translate(x, y - s * 3.35); eyes(g, s * 0.22, 0, s * 0.1, t, 6, th.j > 0); smile(g, 0, s * 0.22, s * 0.16, 1.6); g.beginPath(); g.moveTo(0, s * 0.02); g.lineTo(s * 0.5, s * 0.12); g.lineTo(0, s * 0.2); g.closePath(); g.fillStyle = '#ff9b2f'; g.fill(); rr(g, -s * 0.45, -s * 1.05, s * 0.9, s * 0.6, 3, '#5b4fa8'); rr(g, -s * 0.7, -s * 0.52, s * 1.4, s * 0.14, 3, '#5b4fa8'); g.restore(); rr(g, x - s * 0.8, y - s * 2.95, s * 1.6, s * 0.3, s * 0.15, '#ff4f6e'); circ(g, x, y - s * 2.1, s * 0.09, INK); circ(g, x, y - s * 1.6, s * 0.09, INK); } });
  },
  tap(S, x, y) { const d = S.d; if (!d.inPond(x, y)) return false; const [rx, ry] = d.toRp(x, y); d.rp.drop(rx, ry, 4, 300); sfx.splash(); FX.bubbles(x, y, 3); },
  move(S, x, y, down) { const d = S.d; if (down && d.inPond(x, y)) { const [rx, ry] = d.toRp(x, y); d.rp.drop(rx, ry, 3, 90); } },
  bg(g, S) {
    const { w, h, sh } = S, rn = RNG(91);
    g.fillStyle = lg(g, 0, 0, 0, sh * 0.6, 0, '#7fb6ff', 0.6, '#d9ecff', 1, '#fff'); g.fillRect(0, 0, w, h);
    g.save(); g.globalCompositeOperation = 'lighter'; glow(g, w * 0.82, sh * 0.16, sh * 0.4, '#fff7d6', 0.8); g.restore(); circ(g, w * 0.82, sh * 0.16, sh * 0.055, '#fffbe6');
    peak(g, w * 0.18, sh * 0.52, w * 0.4, sh * 0.34, '#a9b8ee'); peak(g, w * 0.5, sh * 0.52, w * 0.36, sh * 0.26, '#b9c6f4'); peak(g, w * 0.84, sh * 0.52, w * 0.44, sh * 0.3, '#a2b2ea');
    hills(g, w, sh * 0.52, sh * 0.02, w * 0.2, 1, '#f1f8ff', h);
    for (const [fx, s] of [[0.06, 0.26], [0.42, 0.16], [0.93, 0.3], [0.7, 0.14]]) pine(g, w * fx, sh * 0.56, sh * s, '#3f8f8a', '#55a79f', true);
    // the frozen lake
    ell(g, w * 0.56, sh * 0.76, w * 0.52, sh * 0.24, 0, lg(g, 0, sh * 0.52, 0, sh, 0, '#d2ecff', 1, '#a9d4fa'));
    g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = 2; for (let i = 0; i < 12; i++) { const x = w * (0.1 + rn() * 0.9), y = sh * (0.6 + rn() * 0.34); g.beginPath(); g.arc(x, y, sh * (0.04 + rn() * 0.08), rn() * 3, rn() * 3 + 1.2); g.stroke(); }
    // igloo
    const ix = w * 0.9, iy = sh * 0.58, ir = sh * 0.11; g.beginPath(); g.arc(ix, iy, ir, Math.PI, 0); g.closePath(); g.fillStyle = lg(g, 0, iy - ir, 0, iy, 0, '#fff', 1, '#cfe6ff'); g.fill(); g.strokeStyle = '#a9c8ee'; g.lineWidth = 1.5; for (let r = 1; r < 4; r++) { g.beginPath(); g.arc(ix, iy, ir * r / 4 + ir * 0.2, Math.PI, 0); g.stroke(); } g.beginPath(); g.arc(ix, iy, ir * 0.36, Math.PI, 0); g.closePath(); g.fillStyle = '#3d4f8c'; g.fill();
    hills(g, w, sh * 0.97, sh * 0.012, w * 0.1, 3, '#ffffff', h);
  },
  draw(g, S, t) {
    const d = S.d; d.rp.step(); if (Math.random() < 0.03) d.rp.drop(rand(20, 148), rand(16, 80), 2, rand(60, 140)); d.rp.render();
    ell(g, d.cx, d.cy, d.rx * 1.06, d.ry * 1.1, 0, '#f4fbff'); ell(g, d.cx, d.cy + S.u * 0.6, d.rx * 1.02, d.ry * 1.04, 0, '#9cc8f2');
    g.save(); ell(g, d.cx, d.cy, d.rx, d.ry, 0); g.clip(); g.imageSmoothingEnabled = true; g.drawImage(d.rp.cv, d.cx - d.rx, d.cy - d.ry, d.rx * 2, d.ry * 2);
    g.fillStyle = lg(g, 0, d.cy - d.ry, 0, d.cy, 0, 'rgba(255,255,255,.35)', 1, 'rgba(255,255,255,0)'); g.fillRect(d.cx - d.rx, d.cy - d.ry, d.rx * 2, d.ry); g.restore();
    g.lineWidth = S.u * 0.7; g.strokeStyle = 'rgba(255,255,255,.9)'; ell(g, d.cx, d.cy, d.rx, d.ry, 0); g.stroke();
  },
  over(g, S, t) { snowfall(g, S, t, 26); },
};

/* ---------------- 10. AURORA PEAK ---------------- */
Scenes.peak = {
  world: 'ice', title: 'Aurora Peak', icon: '🐲', music: 'ice', hero: { x: 0.11, y: 0.96, s: 0.27 },
  text: () => flag('honeyGift') === 1 ? 'Sniff, sniff! The shy baby dragon smelled the honey pot. Slurp! “Yummy!” he squeaked, and gave ' + NAME + ' a snowy hug. Now <b>Flurry</b> is her friend!'
    : pal('flurry') ? 'On top of Aurora Peak the sky-lights danced green and purple. Flurry puffed a tiny snow cloud. “Hop on! I can fly us up to the <b>rainbow!</b>”'
      : 'At the very top of Aurora Peak, the sky-lights danced. A shy <b>baby dragon</b> peeked out from behind the snow. Draw in the sky with your finger to paint the lights!',
  choices: () => [pal('flurry') ? { e: '🌈', n: 'Fly up!', to: 'crossroads' } : { e: '🌈', n: 'Fly up!', lock: 'It is much too high to jump! A flying dragon friend could carry you.', lockE: '🐲❓' }, { e: '🏰', n: 'Ice palace', to: 'palace' }, { e: '🧊', n: 'Mirror pond', to: 'lake' }],
  hints: () => [['👆🌌', 'Slide your finger across the sky to paint the lights!'], pal('flurry') ? ['❄️', 'Tap the ice crystals!'] : ['🐲 x3', 'Tap the shy dragon three times when he peeks out!']],
  enter(S) {
    const d = S.d, { w, sh } = S; d.pts = []; d.len = 0; d.n = 0; d.mx = w * 0.72; d.my = sh * 0.76;
    const cols = ['#5fffc0', '#7fb8ff', '#d08bff', '#ff8ecb']; d.gr = null; d.cols = cols;
    if (!pal('flurry')) {
      d.fl = S.add({
        x: d.mx, y: d.my - S.u * 10, r: S.u * 8, pk: 0, tm: 1, st: 0,
        upd(th, dt) { th.tm -= dt; if (th.tm <= 0) { th.st = th.st ? 0 : 1; th.tm = th.st ? rand(2, 3) : rand(0.8, 1.8); } th.pk += ((th.st ? 1 : 0) - th.pk) * Math.min(1, dt * 5); th.hint = th.pk > 0.6; },
        draw(g, th, t) { const H = S.u * 20; g.save(); g.beginPath(); g.rect(d.mx - H, d.my - H * 2, H * 2, H * 2 - S.u * 2); g.clip(); FRIENDS.flurry.draw(g, d.mx, d.my + H * (1 - th.pk * 0.82), H, t, { happy: th.pk > 0.8 }); g.restore(); },
        tap(th) { if (th.pk < 0.4) return false; sfx.note(d.n * 2 + 1); FX.hearts(th.x, th.y, 5); th.st = 0; th.tm = 0.7; if (++d.n >= 3) { th.dead = true; d.fl = null; befriend('flurry', th.x, th.y); tell('Peekaboo! The baby dragon giggled out a puff of snow. “I’m <b>Flurry!</b> Nobody ever played with me before. I can fly you anywhere!”'); } },
      });
      if (has('honey')) setTimeout(() => { if (App.S !== S || pal('flurry')) return; take('honey'); setFlag('honeyGift'); d.fl.dead = true; d.fl = null; befriend('flurry', d.mx, d.my - S.u * 8); tell(Scenes.peak.text()); }, 2200);
    }
    for (let i = 0; i < 5; i++) S.add({ x: w * (0.5 + i * 0.1) + (i % 2) * S.u * 2, y: sh * (0.84 + (i % 2) * 0.06), r: S.u * 4, lit: 0, upd(th, dt) { th.lit = Math.max(0, th.lit - dt * 1.5); }, draw(g, th, t) { if (th.lit > 0) { g.save(); g.globalCompositeOperation = 'lighter'; glow(g, th.x, th.y - S.u * 3, S.u * 9, cols[i % 4], th.lit); g.restore(); } crystal(g, th.x, th.y + S.u * 3, S.u * (7 + i % 3 * 2), S.u * 3, shade(cols[i % 4], 0.3), (i - 2) * 0.12); }, tap(th) { th.lit = 1; sfx.note(i * 2); FX.sparkle(th.x, th.y - S.u * 4, 8, [cols[i % 4], '#fff']); } });
  },
  move(S, x, y, down, dx, dy) {
    const d = S.d; if (!down || y > S.sh * 0.62) return;
    const st = Math.hypot(dx, dy); if (st < 1) return; d.len += st;
    if (d.pts.length < 260) d.pts.push({ x, y, c: ((d.len / (S.u * 30)) | 0) % 4, life: 0 });
    if (Math.random() < 0.3) sfx.note(((x / S.w) * 9) | 0);
    if (d.len > S.w * 2.5) badge('aurora');
  },
  bg(g, S) {
    const { w, h, sh } = S, rn = RNG(101);
    g.fillStyle = lg(g, 0, 0, 0, sh * 0.8, 0, '#0d1247', 0.6, '#3b2f8a', 1, '#8a5fc0'); g.fillRect(0, 0, w, h);
    starsBg(g, w, sh * 0.65, 160, rn, 1.8);
    g.save(); g.globalCompositeOperation = 'lighter'; glow(g, w * 0.2, sh * 0.2, sh * 0.3, '#fff7d6', 0.5); g.restore(); circ(g, w * 0.2, sh * 0.2, sh * 0.085, '#fffbe6'); circ(g, w * 0.18, sh * 0.18, sh * 0.016, '#f1e6c2'); circ(g, w * 0.215, sh * 0.225, sh * 0.022, '#f1e6c2');
    peak(g, w * 0.1, sh * 0.8, w * 0.36, sh * 0.26, '#6f78c9'); peak(g, w * 0.4, sh * 0.8, w * 0.3, sh * 0.2, '#7f88d6'); peak(g, w * 0.95, sh * 0.8, w * 0.4, sh * 0.3, '#6a72c2');
    hills(g, w, sh * 0.78, sh * 0.03, w * 0.22, 2, '#dfeaff', h); hills(g, w, sh * 0.9, sh * 0.02, w * 0.13, 0.8, '#ffffff', h);
    // the nest of ice
    const mx = w * 0.72, my = sh * 0.76; for (let i = 0; i < 9; i++) { const a = Math.PI + i / 8 * Math.PI; crystal(g, mx + Math.cos(a) * sh * 0.17, my + Math.sin(a) * sh * 0.03 + sh * 0.02, sh * (0.09 + rn() * 0.07), sh * 0.03, pick2(rn, ['#bfe9ff', '#d9c9ff', '#ffd1f0']), Math.cos(a) * 0.5); }
  },
  draw(g, S, t, dt) {
    const d = S.d; aurora(g, S, t, S.sh * 0.05, S.sh * 0.04, 0.8);
    if (!d.gr) d.gr = d.cols.map(c => lg(g, 0, 0, 0, S.sh * 0.26, 0, hexA(c, 0.9), 0.3, hexA(c, 0.45), 1, hexA(c, 0)));
    g.save(); g.globalCompositeOperation = 'lighter'; const wd = S.u * 3.4;
    for (let i = d.pts.length - 1; i >= 0; i--) { const p = d.pts[i]; p.life += dt; if (p.life > 7) { d.pts.splice(i, 1); continue; } g.globalAlpha = Math.min(1, p.life * 4) * (1 - p.life / 7) * 0.5; g.fillStyle = d.gr[p.c]; g.setTransform(App.dpr, 0, 0, App.dpr, (p.x - wd / 2) * App.dpr, (p.y + Math.sin(t * 2 + p.x * 0.02) * S.u * 1.5) * App.dpr); g.fillRect(0, 0, wd, S.sh * 0.26); }
    g.setTransform(App.dpr, 0, 0, App.dpr, 0, 0); g.restore();
  },
  over(g, S, t) {
    const d = S.d; // snow mound in front of the dragon
    g.beginPath(); g.moveTo(d.mx - S.u * 17, d.my + S.u * 4); g.quadraticCurveTo(d.mx - S.u * 9, d.my - S.u * 6, d.mx, d.my - S.u * 2.5); g.quadraticCurveTo(d.mx + S.u * 9, d.my - S.u * 6, d.mx + S.u * 17, d.my + S.u * 4); g.closePath(); g.fillStyle = lg(g, 0, d.my - S.u * 5, 0, d.my + S.u * 4, 0, '#fff', 1, '#dfeaff'); g.fill();
    snowfall(g, S, t, 30);
  },
};

/* ---------------- 11. THE CRYSTAL CAVERN (real-time ray tracing) ---------------- */
const CAV = {
  ro: [0, 1.7, 6.4], fw: (() => { const L = Math.hypot(0.7, 6.4); return [0, -0.7 / L, -6.4 / L]; })(),
  base: [[0, 1.25, 0, 1.0], [-1.85, 1.0, 1.9, 0.48], [2.95, 1.35, 0.4, 0.5], [-2.95, 1.55, 0.4, 0.5], [1.85, 1.0, 1.9, 0.48], [0, 2.95, -1.6, 0.46]],
  col: [[0.78, 0.92, 1], [1, 0.3, 0.62], [1, 0.8, 0.2], [0.3, 0.92, 0.45], [0.3, 0.6, 1], [0.72, 0.42, 1]],
  hex: ['#bfe9ff', '#ff5fa8', '#ffc93e', '#52e07a', '#5fa0ff', '#b784ff'],
  proj(S, p) {
    const fw = this.fw, v = [p[0] - this.ro[0], p[1] - this.ro[1], p[2] - this.ro[2]], z = v[1] * fw[1] + v[2] * fw[2], F = clamp(1.08 * (S.w / S.h) / 1.333, 0.55, 1.2), ux = v[0] / z * F, uy = (v[1] * -fw[2] + v[2] * fw[1]) / z * F;
    const off = (S.h - S.sh) / (2 * S.h); return [S.w / 2 + ux * S.h, S.h / 2 - (uy + off) * S.h, F * S.h / z];
  },
};
Scenes.cavern = {
  world: 'ice', title: 'The Crystal Cavern', icon: '🔮', music: 'ice', hero: { x: 0.1, y: 0.97, s: 0.24 }, shader: 'cavern',
  text: () => flag('secretOpen') ? 'The crystal balls sang all together, and a <b>secret golden door</b> shimmered open in the cavern wall! Where could it lead?'
    : 'Deep under the palace, crystal balls floated in the dark and sang like bells. Every one shone like a mirror! Inside the biggest one, something <b>heart-shaped</b> was glowing…',
  choices: () => [{ e: '🏰', n: 'Ice palace', to: 'palace' }, { e: '✨', n: 'Root tunnel', to: 'hollow' }, flag('secretOpen') ? { e: '🦄', n: '? ? ?', to: 'secret', gold: true } : null],
  hints: () => [['🌈 💗💛💚💙💜', 'Tap the crystal balls in rainbow order. Pink, yellow, green, blue, purple!'], ['💎👆👆👆', 'Tap the big glass ball three times!'], ['🔦', 'Slide your finger to move the light!']],
  enter(S) {
    const d = S.d; d.sp = new Float32Array(24); d.cl = new Float32Array(18); d.gl = new Float32Array(6); d.L = [0, 3.4, 3.2]; d.LT = [1.5, 3.4, 3.2]; d.seq = []; d.demo = 3; d.heart = 0;
    CAV.col.forEach((c, i) => d.cl.set(c, i * 3));
    d.orbs = CAV.base.map((b, i) => S.add({
      x: 0, y: 0, r: 10, i, hint: i > 0 || !has('iceheart'),
      tap(th) {
        d.gl[i] = 1; FX.sparkle(th.x, th.y, 10, [CAV.hex[i], '#fff']);
        if (i === 0) {
          Snd.tone(midi(72 + d.heart * 4), 1.2, { vol: 0.2 }); Snd.tone(midi(84 + d.heart * 4), 1.2, { vol: 0.1 });
          if (!has('iceheart') && ++d.heart >= 3) { th.hint = false; sfx.secret(); Confetti.explode(th.x, th.y, 100, 0.7, S.u / 7); give('iceheart', th.x, th.y); tell('Ting… ting… TING! The big crystal ball opened like a flower, and out floated the <b>Ice Heart</b> — the greatest treasure of the Frostglass Kingdom!'); }
          return;
        }
        Snd.tone(midi([0, 72, 76, 79, 84, 88][i]), 1.1, { vol: 0.22 }); Snd.tone(midi([0, 84, 88, 91, 96, 100][i]), 0.8, { vol: 0.08 });
        d.seq.push(i); if (d.seq[d.seq.length - 1] !== d.seq.length) d.seq = i === 1 ? [1] : [];
        d.demo = 9;
        if (d.seq.length === 5) { d.seq = []; badge('crystal'); if (!flag('secretOpen')) { setFlag('secretOpen'); sfx.secret(); App.flash = 0.6; Confetti.explode(S.w / 2, S.sh / 2, 160, 0.9, S.u / 7); tell(Scenes.cavern.text()); refreshChoices(); } }
      },
    }));
  },
  move(S, x, y) { S.d.LT = [(x / S.w - 0.5) * 9.5, 3.9 - (y / S.sh) * 2.6, 3.2]; },
  tap(S, x, y) { if (flag('secretOpen') && dist(x, y, S.w * 0.88, S.sh * 0.42) < S.u * 14) { sfx.secret(); go('secret'); return; } S.d.LT = [(x / S.w - 0.5) * 9.5, 3.9 - (y / S.sh) * 2.6, 3.2]; return false; },
  uniforms(S, t) {
    const d = S.d, dt = App.dt;
    for (let k = 0; k < 3; k++) d.L[k] += (d.LT[k] - d.L[k]) * Math.min(1, dt * 5);
    d.demo -= dt; if (d.demo < 0) { const k = Math.floor(-d.demo / 0.55); if (k < 5) { if (d.gl[k + 1] < 0.3 && (-d.demo) % 0.55 < 0.1) d.gl[k + 1] = 0.9; } else d.demo = 7; }
    CAV.base.forEach((b, i) => {
      d.gl[i] = Math.max(0, d.gl[i] - dt * 1.4);
      const y = b[1] + Math.sin(t * 1.1 + i * 1.7) * 0.09, r = b[3] * (1 + d.gl[i] * 0.08); d.sp.set([b[0], y, b[2], r], i * 4);
      const p = CAV.proj(S, [b[0], y, b[2]]), o = d.orbs[i]; o.x = p[0]; o.y = p[1]; o.r = r * p[2] * 0.95;
    });
    return { uOff: (S.h - S.sh) / (2 * S.h), uF: clamp(1.08 * (S.w / S.h) / 1.333, 0.55, 1.2), uL: d.L, uS: { n: 4, v: d.sp }, uC: { n: 3, v: d.cl }, uG: { n: 1, v: d.gl } };
  },
  bg(g, S) {    // fallback picture when ray tracing is not available
    const { w, h, sh } = S, rn = RNG(111);
    g.fillStyle = lg(g, 0, 0, 0, h, 0, '#0a0c33', 0.55, '#3a1466', 1, '#7a4fb0'); g.fillRect(0, 0, w, h);
    starsBg(g, w, sh * 0.6, 120, rn, 2);
    for (let i = 0; i < 14; i++) crystal(g, rn() * w, sh * (0.62 + rn() * 0.1), sh * (0.1 + rn() * 0.18), sh * 0.04, pick2(rn, ['#7d5bf0', '#5f8fff', '#c96bff']), (rn() - 0.5) * 0.5);
    g.fillStyle = lg(g, 0, sh * 0.62, 0, h, 0, '#5a3a9a', 1, '#b784ff'); g.fillRect(0, sh * 0.64, w, h);
  },
  draw(g, S, t) {
    const d = S.d;
    if (!GLX.has('cavern')) {
      Scenes.cavern.uniforms(S, t);
      d.orbs.slice().sort((a, b) => a.y - b.y).forEach(o => { const c = CAV.hex[o.i]; ell(g, o.x, o.y + o.r * 1.3, o.r, o.r * 0.25, 0, 'rgba(0,0,0,.3)'); g.save(); g.globalCompositeOperation = 'lighter'; glow(g, o.x, o.y, o.r * 2.2, c, 0.3 + d.gl[o.i] * 0.6); g.restore(); circ(g, o.x, o.y, o.r, rg(g, o.x - o.r * 0.35, o.y - o.r * 0.4, o.r * 0.05, o.r * 1.2, 0, '#fff', 0.25, shade(c, 0.3), 0.8, c, 1, shade(c, -0.5))); });
    }
    // the Ice Heart inside the glass ball, and the little light
    const o = d.orbs[0];
    if (!has('iceheart')) { g.save(); g.globalCompositeOperation = 'lighter'; glow(g, o.x, o.y, o.r * 0.9, '#8fd9ff', 0.5 + Math.sin(t * 3) * 0.2 + d.heart * 0.15); g.restore(); const s = o.r * (0.62 + Math.sin(t * 3) * 0.04 + d.heart * 0.06); heart(g, o.x, o.y, s, rg(g, o.x - s * 0.2, o.y - s * 0.2, 1, s * 0.8, 0, '#ffffff', 0.5, '#9fdcff', 1, '#4f9bff')); sparkle4(g, o.x - s * 0.22, o.y - s * 0.18, s * 0.18, '#fff', t); }
    const L = CAV.proj(S, d.L); g.save(); g.globalCompositeOperation = 'lighter'; glow(g, L[0], L[1], S.u * 10, '#fff3c9', 0.9); g.restore(); star(g, L[0], L[1], S.u * 2.4, '#fff', 4, 0.28, t * 1.5);
    if (flag('secretOpen')) { const x = S.w * 0.88, y = S.sh * 0.42; g.save(); g.globalCompositeOperation = 'lighter'; glow(g, x, y, S.u * 22, '#ffd24d', 0.6 + Math.sin(t * 3) * 0.2); g.restore(); rr(g, x - S.u * 6, y - S.u * 11, S.u * 12, S.u * 20, S.u * 6, lg(g, 0, y - S.u * 11, 0, y + S.u * 9, 0, '#fff7c2', 1, '#ffb629')); star(g, x, y - S.u * 3, S.u * 3, '#fff', 5, 0.46, t); }
  },
};
