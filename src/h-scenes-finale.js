/* =====================================================================
   STORY PAGES 17–20 (+ the secret page)
===================================================================== */

/* ---------------- 17. THE RAINBOW CROSSROADS ---------------- */
Scenes.crossroads = {
  world: 'sky', title: 'The Rainbow Crossroads', icon: '🌈', music: 'sky', hero: { x: 0.11, y: 0.96, s: 0.26 },
  text: () => R.friends.length ? 'High in the sky floated the Rainbow Crossroads, with a bridge to every world. And because {N} had a friend to hold hands with, the <b>golden star stairs</b> appeared!'
    : 'High in the sky floated the Rainbow Crossroads, with a bridge to every world. The golden star stairs were hiding… they only appear for <b>friends holding hands.</b>',
  choices: () => [{ e: '🌲', n: 'Woods', to: 'woods' }, { e: '❄️', n: 'Ice', to: 'bridge' }, { e: '🚀', n: 'Space', to: 'moon' }, { e: '🐚', n: 'Rain slide', to: 'lagoon' },
  R.friends.length ? { e: '⭐', n: 'Star stairs', to: 'nest', gold: true } : { e: '⭐', n: 'Star stairs', lock: 'The star stairs only appear for friends holding hands. Go and make a friend first!', lockE: '👯❓' }],
  hints: () => [['☁️👆💧', 'Squeeze the clouds to make it rain. Then look for the rainbow!'], ['☀️', 'Tickle the sun!']],
  enter(S) {
    const d = S.d, { w, sh } = S; d.n = 0; d.rb = flag('rainbowMade') ? 1 : 0; d.rbT = d.rb; d.sun = 0;
    for (let i = 0; i < 4; i++) mover(S, {
      r: S.u * 7, sp: S.u * 3, y0: 0.14, y1: 0.42, x0: 0.2, x1: 0.8, sq: 0, sv: 0, hint: true,
      upd(th, dt) { th.sv += (-th.sq * 200 - th.sv * 8) * dt; th.sq += th.sv * dt; },
      draw(g, th, t) { g.save(); g.translate(th.x, th.y); g.scale(1 + th.sq * 0.5, 1 - th.sq * 0.7); cloud(g, 0, 0, S.u * 6.5, '#fff'); eyes(g, S.u * 2, -S.u * 0.4, S.u * 0.8, t, i, th.sq > 0.05); blush(g, S.u * 3.4, S.u * 0.9, S.u * 0.8); smile(g, 0, S.u * 1.2, S.u * 0.8, 1.6); g.restore(); },
      tap(th) { th.sv = 5; sfx.splash(); FX.burst(th.x, th.y + S.u * 3, { n: 16, k: 'dot', c: ['#7fd0ff', '#bfe9ff', '#fff'], v: 120, v0: 20, dir: Math.PI / 2, spread: 0.5, g: 700, s: 8, life: 1.2 }); if (++d.n === 4) { d.rbT = 1; setFlag('rainbowMade'); badge('rainbow'); sfx.secret(); tell('Drip, drop! The clouds giggled and rained sparkly rain. Then the sun peeked through, and a giant <b>rainbow</b> stretched across the whole sky!'); } },
    });
    S.add({ x: w * 0.87, y: sh * 0.17, r: S.u * 8, tap(th) { d.sun = 1; sfx.chime(); FX.burst(th.x, th.y, { n: 16, k: 'spark', c: ['#fff7a8', '#ffd24d'], v: 300, g: 0, s: 14 }); } });
  },
  bg(g, S) {
    const { w, h, sh } = S, rn = RNG(171);
    g.fillStyle = lg(g, 0, 0, 0, sh, 0, '#6fc8ff', 0.5, '#bfe6ff', 0.8, '#ffd9ee', 1, '#fff3cf'); g.fillRect(0, 0, w, h);
    // bridges of light to the three worlds
    const br = (x0, y0, x1, y1, c) => { g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 3; i++) { g.strokeStyle = hexA(c, 0.5 - i * 0.12); g.lineWidth = sh * (0.02 + i * 0.016); g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo((x0 + x1) / 2, Math.min(y0, y1) - sh * 0.22, x1, y1); g.stroke(); } g.restore(); };
    br(w * 0.5, sh * 0.7, -w * 0.05, sh * 0.5, '#7fdc6a'); br(w * 0.55, sh * 0.7, w * 0.3, sh * 0.34, '#6fd0ff'); br(w * 0.6, sh * 0.7, w * 1.05, sh * 0.48, '#b784ff');
    // cloud castle
    const cx = w * 0.56, cy = sh * 0.7, ts = sh * 0.07;
    for (const [dx, hh, c] of [[-2.2, 2.6, '#ffd1f0'], [-1, 3.8, '#fff'], [0.3, 5, '#ffe9f6'], [1.6, 3.4, '#fff'], [2.7, 2.4, '#ffd1f0']]) {
      const x = cx + dx * ts; rr(g, x - ts * 0.55, cy - hh * ts, ts * 1.1, hh * ts, ts * 0.3, lg(g, x - ts, 0, x + ts, 0, 0, '#fff', 0.6, c, 1, '#e9c9e6'));
      g.beginPath(); g.moveTo(x - ts * 0.75, cy - hh * ts + 4); g.lineTo(x, cy - hh * ts - ts * 1.5); g.lineTo(x + ts * 0.75, cy - hh * ts + 4); g.closePath(); g.fillStyle = pick2(rn, ['#ff8ecb', '#b784ff', '#7fd0ff']); g.fill();
      line(g, x, cy - hh * ts - ts * 1.5, x, cy - hh * ts - ts * 2.1, 2, '#fff'); g.beginPath(); g.moveTo(x, cy - hh * ts - ts * 2.1); g.lineTo(x + ts * 0.5, cy - hh * ts - ts * 1.95); g.lineTo(x, cy - hh * ts - ts * 1.8); g.closePath(); g.fillStyle = '#ffd24d'; g.fill();
      rr(g, x - ts * 0.2, cy - hh * ts * 0.6, ts * 0.4, ts * 0.6, ts * 0.2, '#8fd0ff');
    }
    rr(g, cx - ts * 0.6, cy - ts * 1.4, ts * 1.2, ts * 1.4, ts * 0.6, '#ff8ecb');
    // cloud floor
    for (let i = 0; i < 22; i++) cloud(g, rn() * w, sh * (0.74 + rn() * 0.3), sh * (0.07 + rn() * 0.08), i % 3 ? '#fff' : '#fff0f8');
    for (let i = 0; i < 12; i++) cloud(g, (i + 0.5) / 12 * w, sh * 1.02 + rn() * sh * 0.1, sh * 0.13, '#fff');
  },
  draw(g, S, t, dt) {
    const d = S.d, { w, sh } = S; d.rb += (d.rbT - d.rb) * Math.min(1, dt * 0.8); d.sun = Math.max(0, d.sun - dt);
    // sun
    const sx = w * 0.87, sy = sh * 0.17, sr = S.u * 6.5; g.save(); g.globalCompositeOperation = 'lighter'; glow(g, sx, sy, sr * 4, '#fff3a6', 0.7); g.restore();
    g.save(); g.translate(sx, sy); g.rotate(t * 0.3 + d.sun * 6); g.fillStyle = '#ffd24d'; for (let i = 0; i < 12; i++) { g.rotate(TAU / 12); g.beginPath(); g.moveTo(sr * 1.15, -sr * 0.16); g.lineTo(sr * 1.6, 0); g.lineTo(sr * 1.15, sr * 0.16); g.closePath(); g.fill(); } g.restore();
    circ(g, sx, sy, sr, '#ffe066'); g.save(); g.translate(sx, sy); eyes(g, sr * 0.34, -sr * 0.1, sr * 0.14, t, 1, d.sun > 0); blush(g, sr * 0.55, sr * 0.2, sr * 0.13); smile(g, 0, sr * 0.22, sr * 0.16, 2); g.restore();
    if (d.rb > 0.01) { g.save(); g.globalAlpha = d.rb * 0.85; RAINBOW.forEach((c, i) => { g.beginPath(); g.arc(w * 0.45, sh * 0.82, sh * (0.78 - i * 0.035), Math.PI, TAU); g.lineWidth = sh * 0.036; g.strokeStyle = c; g.stroke(); }); g.restore(); }
    // the star stairs
    const on = R.friends.length > 0; g.save(); g.globalAlpha = on ? 1 : 0.22;
    for (let i = 0; i < 9; i++) { const k = i / 8, x = w * (0.66 + k * 0.26), y = sh * (0.62 - k * 0.56), s = S.u * (4.6 - k * 2); if (on) { g.save(); g.globalCompositeOperation = 'lighter'; glow(g, x, y, s * 2.4, '#ffd24d', 0.4 + 0.3 * Math.sin(t * 3 - i)); g.restore(); } rr(g, x - s * 1.4, y - s * 0.3, s * 2.8, s * 0.6, s * 0.3, '#ffe680'); star(g, x, y - s * 0.6, s * 0.7, '#fff', 5, 0.46, t + i); }
    g.restore();
  },
};

/* ---------------- 18. THE MERMAID LAGOON ---------------- */
Scenes.lagoon = {
  world: 'sea', title: 'The Mermaid Lagoon', icon: '🐚', music: 'sea', hero: { x: 0.12, y: 0.92, s: 0.23, helmet: true, float: true },
  text: () => flag('chest') ? 'The seahorses lined up — little, middle, big — and the old treasure chest creaked open! Inside was a shining <b>Mermaid Trident.</b> Bubbles everywhere!'
    : 'Splash! Under the sea was the Mermaid Lagoon. Seahorses danced, jellyfish wobbled like jelly, and shiny shells went open… and shut… open… and shut.' + (pal('twinkle') ? ' “This is my home!” sang Twinkle.' : ''),
  choices: () => [{ e: '🍯', n: 'Swim up river', to: 'river' }, { e: '🧊', n: 'Ice pond', to: 'lake' }, { e: '🌈', n: 'Bubble ride', to: 'crossroads' }],
  hints: () => [['🐚✨👆', 'Tap a shell quickly when it is open, to get the pearl!'], ['🐴 🔼', 'Tap the seahorses. Little one, middle one, then the big one!'], ['🟣👆', 'Poke the wobbly jellyfish!']],
  enter(S) {
    const d = S.d, { w, sh } = S, u = S.u, pm = flag('pearls'); d.p = [0, 1, 2].filter(i => pm >> i & 1).length; d.seq = [];
    [[0.42, 0.9], [0.6, 0.94], [0.78, 0.9]].forEach(([fx, fy], i) => S.add({
      x: w * fx, y: sh * fy - u * 3, by: sh * fy, r: u * 6, o: 0, ph: i * 1.3, got: pm >> i & 1, hint: false,
      upd(th, dt, t) { const k = (t * 0.55 + th.ph) % 2; th.o += ((k < 0.9 ? 1 : 0) - th.o) * Math.min(1, dt * 6); th.hint = !th.got && th.o > 0.6; },
      draw(g, th, t) {
        const s = u * 6, C = ['#ff9fd0', '#c9b6ff', '#8fe0d0'][i]; g.save(); g.translate(th.x, th.by);
        g.beginPath(); g.arc(0, 0, s, 0, Math.PI); g.closePath(); g.fillStyle = shade(C, -0.15); g.fill();
        if (!th.got && th.o > 0.1) { g.save(); g.globalCompositeOperation = 'lighter'; glow(g, 0, -s * 0.2, s * 1.2 * th.o, '#ffffff', 0.7); g.restore(); circ(g, 0, -s * 0.15, s * 0.3, rg(g, -s * 0.1, -s * 0.25, 1, s * 0.4, 0, '#fff', 1, '#ffd9ec')); }
        g.rotate(-th.o * 1.0); g.beginPath(); g.arc(0, 0, s, Math.PI, TAU); g.closePath(); g.fillStyle = lg(g, 0, -s, 0, 0, 0, shade(C, 0.3), 1, C); g.fill(); g.strokeStyle = 'rgba(255,255,255,.6)'; g.lineWidth = 1.5; for (let k = 1; k < 6; k++) line(g, 0, 0, Math.cos(Math.PI + k * Math.PI / 6) * s, Math.sin(Math.PI + k * Math.PI / 6) * s);
        g.restore();
      },
      tap(th) { if (th.got) { sfx.tap(); return; } if (th.o < 0.5) { Snd.noise(0.06, { f: 2500, vol: 0.2 }); sfx.no(); return; } th.got = 1; setFlag('pearls', flag('pearls') | 1 << i); sfx.note(i * 3 + 2); FX.sparkle(th.x, th.y, 14); FX.bubbles(th.x, th.y, 6); if (++d.p >= 3) { give('pearl', th.x, th.y); badge('pearls'); } },
    }));
    [[8, '#ffb347'], [12, '#ff8ecb'], [17, '#b784ff']].forEach(([H, c], i) => mover(S, {
      r: u * H * 0.42, sp: u * (6 - i), y0: 0.14, y1: 0.6, x0: 0.3, x1: 0.92, hint: true, spin: 0,
      draw(g, th, t) { th.spin = Math.max(0, th.spin - 0.04); g.save(); g.translate(th.x, th.y); g.rotate(th.spin * TAU); g.scale(th.vx < 0 ? 1 : -1, 1); seahorse(g, 0, u * H * 0.5, u * H, t, c, i); g.restore(); },
      tap(th) {
        th.spin = 1; sfx.note(i * 2 + 1); FX.bubbles(th.x, th.y, 5);
        d.seq.push(i); if (d.seq[d.seq.length - 1] !== d.seq.length - 1) d.seq = i === 0 ? [0] : [];
        if (d.seq.length === 3) { d.seq = []; badge('parade'); if (!flag('chest')) { setFlag('chest'); sfx.secret(); Confetti.explode(w * 0.92, sh * 0.8, 90, 0.6, u / 7); give('trident', w * 0.92, sh * 0.78); tell(Scenes.lagoon.text()); } }
      },
    }));
    for (let i = 0; i < 2; i++) { const bl = new Blob(22); mover(S, { r: u * 6, sp: u * 2.2, y0: 0.12, y1: 0.5, x0: 0.25, x1: 0.95, lit: 0, upd(th, dt) { bl.step(dt); th.lit = Math.max(0, th.lit - dt); if (Math.random() < 0.02) bl.squish(0.03); }, draw(g, th, t) { const r = u * 5.5, c = i ? '#ff9fe0' : '#9fd0ff'; g.save(); g.globalCompositeOperation = 'lighter'; glow(g, th.x, th.y, r * 2.4, c, 0.25 + th.lit * 0.5); g.restore(); g.strokeStyle = hexA(c, 0.8); g.lineWidth = u * 0.6; for (let k = -2; k <= 2; k++) { g.beginPath(); for (let q = 0; q <= 8; q++) g.lineTo(th.x + k * r * 0.32 + Math.sin(t * 3 + q * 0.8 + k) * u * 0.9, th.y + r * 0.4 + q * r * 0.25); g.stroke(); } bl.path(g, th.x, th.y, r, r * 0.78); g.fillStyle = rg(g, th.x - r * 0.3, th.y - r * 0.3, 1, r * 1.3, 0, 'rgba(255,255,255,.9)', 0.6, hexA(c, 0.75), 1, hexA(c, 0.5)); g.fill(); g.save(); g.translate(th.x, th.y); eyes(g, r * 0.3, 0, r * 0.13, t, i + 7); smile(g, 0, r * 0.22, r * 0.13, 1.4); g.restore(); }, tap(th, x, y) { bl.poke(Math.atan2(y - th.y, x - th.x), 0.2); bl.squish(0.08); th.lit = 1; sfx.boing(); FX.bubbles(th.x, th.y, 7); } }); }
    d.bub = Array.from({ length: 22 }, () => ({ x: rand(w), y: rand(S.h), r: rand(2, 7), v: rand(20, 60), p: rand(TAU) }));
    d.fishes = Array.from({ length: 5 }, (_, i) => ({ x: rand(w), y: sh * rand(0.15, 0.7), dir: i % 2 ? 1 : -1, c: ['#ffd24d', '#ff8f4f', '#7fe0ff', '#ff8ecb', '#8ef0a7'][i], s: u * rand(1.6, 2.6) }));
  },
  tap(S, x, y) { if (y > S.sh) return false; FX.bubbles(x, y, 5); Snd.tone(600 + Math.random() * 400, 0.12, { vol: 0.08, to: 1200 }); },
  bg(g, S) {
    const { w, h, sh } = S, rn = RNG(181);
    g.fillStyle = lg(g, 0, 0, 0, h, 0, '#7fe6ee', 0.3, '#3fb0dd', 0.75, '#2a6fc0', 1, '#1f4a9c'); g.fillRect(0, 0, w, h);
    // sand
    hills(g, w, sh * 0.84, sh * 0.03, w * 0.2, 1.1, '#f6dfae', h); hills(g, w, sh * 0.93, sh * 0.02, w * 0.13, 2.8, '#ffe9c2', h);
    for (let i = 0; i < 40; i++) circ(g, rn() * w, sh * (0.88 + rn() * 0.25), 1 + rn() * 2.4, 'rgba(200,150,90,.4)');
    // coral
    for (const [fx, c] of [[0.05, '#ff7fa8'], [0.3, '#ff9b5f'], [0.52, '#d98bff'], [0.7, '#ff7fa8'], [0.97, '#ff9b5f']]) { const x = w * fx, y = sh * 0.88; g.strokeStyle = c; g.lineCap = 'round'; const br = (bx, by, a, len, dp) => { if (dp > 3) return; const ex = bx + Math.cos(a) * len, ey = by + Math.sin(a) * len; g.lineWidth = (4 - dp) * sh * 0.008; line(g, bx, by, ex, ey); circ(g, ex, ey, (4 - dp) * sh * 0.005, shade(c, 0.3)); br(ex, ey, a - 0.5, len * 0.7, dp + 1); br(ex, ey, a + 0.45, len * 0.72, dp + 1); }; br(x, y, -Math.PI / 2, sh * 0.09, 0); }
    for (let i = 0; i < 7; i++) { const x = rn() * w, y = sh * (0.9 + rn() * 0.08); i % 2 ? star(g, x, y, sh * 0.02, '#ff9b5f', 5, 0.5, rn()) : ell(g, x, y, sh * 0.03, sh * 0.018, 0, '#9aa8c9'); }
    // treasure chest
    const cx = w * 0.92, cy = sh * 0.86, cs = sh * 0.075; rr(g, cx - cs, cy - cs * 0.9, cs * 2, cs * 0.9, 4, '#9c5d28'); g.fillStyle = '#ffd24d'; g.fillRect(cx - cs, cy - cs * 0.55, cs * 2, cs * 0.12); g.fillRect(cx - cs * 0.12, cy - cs * 0.9, cs * 0.24, cs * 0.9);
  },
  draw(g, S, t, dt) {
    const d = S.d, { w, sh } = S, u = S.u;
    // sun rays through the water
    g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 6; i++) { const x = w * (0.1 + i * 0.17) + Math.sin(t * 0.4 + i) * w * 0.04, sp = w * 0.05 * (1 + 0.3 * Math.sin(t * 0.7 + i * 2)); g.fillStyle = lg(g, 0, 0, 0, sh * 0.9, 0, 'rgba(255,255,255,.22)', 1, 'rgba(255,255,255,0)'); g.beginPath(); g.moveTo(x - sp * 0.4, 0); g.lineTo(x + sp * 0.4, 0); g.lineTo(x + sp * 1.6 + w * 0.06, sh * 0.9); g.lineTo(x - sp * 0.6 + w * 0.06, sh * 0.9); g.closePath(); g.fill(); } g.restore();
    for (const f of d.fishes) { f.x += f.dir * u * 7 * dt; if (f.x > w + 40) f.x = -40; if (f.x < -40) f.x = w + 40; fish(g, f.x, f.y + Math.sin(t * 2 + f.s) * u, f.s, f.dir, f.c, t, f.s); }
    // kelp
    g.lineCap = 'round'; for (let i = 0; i < 7; i++) { const x = w * (0.02 + i * 0.16 + (i % 2) * 0.03), y0 = sh * 0.9, hh = sh * (0.3 + (i % 3) * 0.1); g.strokeStyle = i % 2 ? '#3fae7a' : '#57c48f'; g.lineWidth = u * 1.4; g.beginPath(); g.moveTo(x, y0); for (let k = 1; k <= 8; k++) g.lineTo(x + Math.sin(t * 1.2 + k * 0.7 + i) * u * 2.2 * (k / 8), y0 - hh * k / 8); g.stroke(); }
    // chest lid
    const cx = w * 0.92, cy = sh * 0.86, cs = sh * 0.075, op = flag('chest') ? 1 : 0;
    if (op) { g.save(); g.globalCompositeOperation = 'lighter'; glow(g, cx, cy - cs, cs * 2.2, '#ffd24d', 0.6 + Math.sin(t * 4) * 0.2); g.restore(); for (let i = 0; i < 4; i++) circ(g, cx - cs * 0.6 + i * cs * 0.4, cy - cs * 0.95, cs * 0.16, '#ffd24d'); }
    g.save(); g.translate(cx - cs, cy - cs * 0.9); g.rotate(-op * 1.1); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(cs, -cs * 0.9, cs * 2, 0); g.closePath(); g.fillStyle = '#b9733a'; g.fill(); g.lineWidth = 3; g.strokeStyle = '#ffd24d'; g.stroke(); g.restore();
    for (const b of d.bub) { b.y -= b.v * dt; if (b.y < -10) { b.y = S.h + 10; b.x = rand(w); } g.beginPath(); g.arc(b.x + Math.sin(t * 2 + b.p) * 6, b.y, b.r, 0, TAU); g.lineWidth = 1.2; g.strokeStyle = 'rgba(255,255,255,.7)'; g.stroke(); }
  },
};

/* ---------------- 19. THE WISHING STAR'S NEST ---------------- */
const TWINKLE = [72, 72, 79, 79, 81, 81, 79, 77, 77, 76, 76, 74, 74, 72];
function themedEnding() { for (const w of R.worlds) { if (w === 'woods' && pal('crumb')) return 'feast'; if (w === 'ice' && has('tiara')) return 'ball'; if (w === 'space' && pal('nebby')) return 'parade'; } return null; }
Scenes.nest = {
  world: 'sky', title: 'The Nest of Stars', icon: '⭐', music: 'sky', hero: { x: 0.12, y: 0.96, s: 0.26 }, noWish: true,
  text: () => {
    const f = R.worlds.find(w => w === 'woods' || w === 'ice' || w === 'space');
    const mid = { woods: '“I flew through the Gumdrop Woods, to see the whole wide world before I came true.', ice: '“I flew through the snowy Frostglass Kingdom, to see the whole wide world before I came true.', space: '“I flew through the Starfluff Galaxy, to see the whole wide world before I came true.' }[f] || '“I flew through the storybook, to see the whole wide world before I came true.';
    return 'At the very top of the sky, in a nest of sleepy baby stars, sat the <b>birthday wish!</b> “You found me!” it giggled. ' + mid + ' Now, {N}… what shall we wish for?”';
  },
  choices: () => {
    const n = R.friends.length, th = themedEnding(), T = { feast: ['🍰', 'Gingerbread feast'], ball: ['⛄', 'Snowflake ball'], parade: ['🚀', 'Star parade'] };
    const pickE = id => () => setFlag('ending', id);
    return [{ e: '🎂', n: n >= 5 ? 'Biggest party!' : n ? 'Party with friends' : 'Cosy birthday', to: 'party', act: pickE(n >= 5 ? 'biggest' : n ? 'friends' : 'cozy') },
    th ? { e: T[th][0], n: T[th][1], to: 'party', act: pickE(th) } : null,
    TREASURES.every(has) ? { e: '🌈', n: 'Rainbow wish', to: 'party', gold: true, act: pickE('rainbow') } : null,
    pal('sprinkles') ? { e: '🦄', n: 'Caticorn wish', to: 'party', gold: true, act: pickE('caticorn') } : null];
  },
  hints: () => [['💖🤗', 'Give the wish a cuddle!'], ['⭐🎵', 'Tap the baby stars to play a lullaby!']],
  enter(S) {
    const d = S.d, { w, sh } = S, u = S.u; d.k = 0; d.hug = 0; d.wx = w * 0.58; d.wy = sh * 0.5;
    S.add({ x: d.wx, y: d.wy, r: u * 10, hint: true, tap(th) { d.hug = 1; sfx.giggle(); FX.hearts(th.x, th.y, 10); FX.sparkle(th.x, th.y, 12); say(th.x, th.y - u * 12, '💖', pick(['@wish I missed you!', '@wish That tickles!', '@wish You are the best wisher ever!']), true); } });
    [[0.36, 0.3], [0.46, 0.16], [0.7, 0.14], [0.82, 0.3], [0.9, 0.52]].forEach(([fx, fy], i) => S.add({ x: w * fx, y: sh * fy, r: u * 4.5, lit: 0, upd(th, dt) { th.lit = Math.max(0, th.lit - dt * 1.5); }, draw(g, th, t) { const r = u * (3.4 + th.lit * 1.2); g.save(); g.globalCompositeOperation = 'lighter'; glow(g, th.x, th.y, r * 3, '#fff7a8', 0.4 + th.lit * 0.5); g.restore(); g.save(); g.translate(th.x, th.y + Math.sin(t * 1.4 + i) * u); g.rotate(Math.sin(t + i) * 0.15); g.lineJoin = 'round'; starPath(g, 0, 0, r, 5, 0.56); g.fillStyle = '#ffe680'; g.fill(); g.lineWidth = r * 0.14; g.strokeStyle = '#fff'; g.stroke(); eyes(g, r * 0.24, 0, r * 0.11, t, i, th.lit < 0.2); smile(g, 0, r * 0.2, r * 0.1, 1.2); g.restore(); if (th.lit < 0.2) emoji(g, '💤', th.x + r * 1.1, th.y - r * 1.1, r * 0.8, 0.8); }, tap(th) { th.lit = 1; const n = TWINKLE[d.k++ % TWINKLE.length]; Snd.tone(midi(n), 0.7, { type: 'triangle', vol: 0.22 }); Snd.tone(midi(n + 12), 0.5, { vol: 0.08 }); FX.sparkle(th.x, th.y, 8, ['#fff7a8', '#fff']); } }));
  },
  bg(g, S) {
    const { w, h, sh } = S, rn = RNG(191);
    g.fillStyle = lg(g, 0, 0, 0, sh, 0, '#120a4a', 0.5, '#5a2f9c', 0.85, '#ff8fc8', 1, '#ffd9b8'); g.fillRect(0, 0, w, h);
    starsBg(g, w, sh * 0.75, 200, rn, 2); for (let i = 0; i < 12; i++) sparkle4(g, rn() * w, rn() * sh * 0.6, 4 + rn() * 7, '#fff', rn());
    // crescent moon
    const mx = w * 0.2, my = sh * 0.24, mr = sh * 0.14; g.save(); g.globalCompositeOperation = 'lighter'; glow(g, mx, my, mr * 2.6, '#fff3c9', 0.45); g.restore();
    g.save(); g.beginPath(); g.arc(mx, my, mr, 0, TAU); g.arc(mx + mr * 0.45, my - mr * 0.2, mr * 0.86, 0, TAU, true); g.fillStyle = '#fff3c9'; g.fill('evenodd'); g.restore();
    // constellations
    g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 1.5; const P = [[0.36, 0.3], [0.46, 0.16], [0.7, 0.14], [0.82, 0.3], [0.9, 0.52]]; g.beginPath(); P.forEach(([x, y], i) => i ? g.lineTo(w * x, sh * y) : g.moveTo(w * x, sh * y)); g.stroke();
    // clouds + the nest
    for (let i = 0; i < 18; i++) cloud(g, rn() * w, sh * (0.78 + rn() * 0.3), sh * (0.07 + rn() * 0.08), i % 3 ? '#fff' : '#ffe6f3');
    const nx = w * 0.58, ny = sh * 0.66, nr = sh * 0.2; ell(g, nx, ny + nr * 0.25, nr * 1.25, nr * 0.34, 0, '#fff');
    g.lineCap = 'round'; for (let i = 0; i < 46; i++) { const a = Math.PI * (0.02 + rn() * 0.96), r0 = nr * (0.7 + rn() * 0.4); g.strokeStyle = pick2(rn, ['#ffd24d', '#ffb629', '#fff3a6', '#f0a020']); g.lineWidth = sh * 0.008; g.beginPath(); g.ellipse(nx, ny - nr * 0.05, r0, r0 * 0.42, (rn() - 0.5) * 0.25, a - 0.6, a + 0.6); g.stroke(); }
    for (let i = 0; i < 9; i++) { const a = Math.PI * (i / 8); star(g, nx + Math.cos(a) * nr * 1.05, ny + Math.sin(a) * nr * 0.36, sh * 0.016, '#fff', 5, 0.46, rn()); }
  },
  draw(g, S, t, dt) { const d = S.d; d.hug = Math.max(0, d.hug - dt); const c = wishColor(); if (Math.random() < 0.3) FX.add({ x: d.wx + rand(-1, 1) * S.u * 12, y: d.wy + rand(-1, 1) * S.u * 8, vx: 0, vy: -30, g: -10, max: 1.2, s: rand(5, 11), c: pick(['#fff', '#ffd1f0', c]), k: 'spark', rot: rand(TAU), vr: 2, drag: 0.4 }); drawWish(g, d.wx, d.wy + Math.sin(t * 2) * S.u * 1.5 - d.hug * S.u * 4 * Math.abs(Math.sin(t * 12)), S.u * (9 + d.hug * 2), t, c); },
};

/* ---------------- 20. THE BIRTHDAY PARTY — eight different endings ---------------- */
const PARTY_THEME = {
  cozy: { sky: ['#2b1d5c', '#7a4fa8', '#ff9fc8'], ground: '#f3caa2', night: 1 },
  friends: { sky: ['#7fd0ff', '#ffd9ee', '#fff3cf'], ground: '#8dd678' },
  biggest: { sky: ['#3b2a8a', '#c05fc0', '#ffb37a'], ground: '#8dd678', night: 1, fw: 2 },
  feast: { sky: ['#ffb98a', '#ffd9c2', '#fff1cf'], ground: '#93d97c' },
  ball: { sky: ['#1d2466', '#5b4fa8', '#bfe9ff'], ground: '#f4faff', night: 1, snow: 1 },
  parade: { sky: ['#0a0730', '#24124f', '#7a3fa0'], ground: '#cfc8f0', night: 1, fw: 2 },
  rainbow: { sky: ['#7fd0ff', '#ffd1f0', '#fff3a6'], ground: '#ffffff', rb: 1, fw: 2 },
  caticorn: { sky: ['#ff9fd8', '#d3b8ff', '#bff0ff'], ground: '#ffe0f3', rb: 1, night: 1, fw: 3 },
};
const END_TEXT = {
  cozy: 'The wish flew home with {N} and landed — plip! — right on top of her birthday cake. She closed her eyes and wished… and it came true: the cosiest, happiest birthday ever, with all the people who love her.',
  friends: '{N} wished for a party with her new friends — and POP! There they all were, in party hats, singing “Happy Birthday” as loudly as they could!',
  biggest: '{N} wished for the BIGGEST party ever. Friends came from the woods, the ice and the stars! There was dancing, and fireworks, and a cake as tall as a house.',
  feast: '{N} wished for a Gingerbread Feast! The bear family baked a cake as big as their cottage, with gumdrops on top — and Crumb got icing all over his nose.',
  ball: '{N} wished for a Snowflake Ball! Princess Winterbell made it snow sparkles, and everybody danced on the shiny floor until the stars came out.',
  parade: '{N} wished for a Starlight Parade! Rockets, comets and cosmic fluffies zoomed across the sky, writing “Happy Birthday {N}” in stars.',
  rainbow: 'With the Golden Acorn, the Ice Heart and the Star Seed, {N} wished for ALL the worlds to be joined by a rainbow, for ever and ever. And so they were! Everybody cheered for {N}, Queen of the Rainbow!',
  caticorn: 'Sprinkles the caticorn touched the wish with her magic horn. It became a hundred wishes — one for every friend! Rainbows filled the sky. It was the most magical birthday in any book, ever.',
};
Scenes.party = {
  world: 'party', title: 'The Birthday Party', icon: '🎉', music: 'party', hero: { x: 0.14, y: 0.96, s: 0.3 }, noWish: true,
  text: () => END_TEXT[flag('ending') || 'cozy'] + ' <b>Happy birthday, {N}!</b> But the storybook never ends! The wish has zoomed off again, and there are more friends, treasures and secrets to find. Where shall we go next?',
  // the party is never the end of the story: every button carries on with the same hero, friends and treasures
  choices: () => { const on = () => { setFlag('endDone', 0); R.laps = (R.laps || 0) + 1; }; return [{ e: '🌈', n: 'Keep exploring', gold: true, to: 'crossroads', act: on }, { e: '🌲', n: 'Woods', to: 'woods', act: on }, { e: '❄️', n: 'Ice', to: 'bridge', act: on }, { e: '🚀', n: 'Space', to: 'moon', act: on }]; },
  hints: () => [['🎂💥', 'Tap the cake!'], ['🎈', 'Pop the balloons!']],
  enter(S) {
    const d = S.d, { w, sh } = S, u = S.u, e = flag('ending') || 'cozy'; d.e = e; d.th = PARTY_THEME[e]; d.fw = 0.5; d.W = sh * 0.3; d.cx = w * 0.6; d.cy = sh * 0.9; d.pop = 1;
    if (!flag('endDone')) { setFlag('endDone'); G.album.endings[e] = (G.album.endings[e] || 0) + 1; const E = ENDINGS[e]; setTimeout(() => toast(E.e, E.n, 'Party found', E.r), 900); sfx.secret(); Confetti.explode(w / 2, sh * 0.5, 220, 1, u / 7); checkMeta(); Store.save(); }
    S.add({ x: d.cx, y: d.cy - d.W * 0.4, r: d.W * 0.45, hint: true, tap() { sfx.boom(); App.shake = 14; App.punch = 0.08; d.pop = 0; Confetti.explode(d.cx, d.cy - d.W * 0.4, 220, 1, u / 7, { toward: 0.8 }); Confetti.streamers(d.cx, d.cy - d.W * 0.4, 8, 1, u / 7); FX.burst(d.cx, d.cy - d.W * 0.4, { n: 40, v: 700, s: 16 }); } });
    const cols = ['#ff5fa8', '#ffc93e', '#7fe0ff', '#b784ff', '#8ef0a7', '#ff8f4f'];
    for (let i = 0; i < 7; i++) B3.add(S, { x: w * (0.3 + i * 0.1), y: sh * (0.16 + (i % 3) * 0.07), z: 60 + (i % 4) * 90, r: u * 5.8, col: cols[i % 6] });
  },
  bg(g, S) {
    const { w, h, sh } = S, e = flag('ending') || 'cozy', th = PARTY_THEME[e], rn = RNG(201);
    g.fillStyle = lg(g, 0, 0, 0, sh * 0.85, 0, th.sky[0], 0.55, th.sky[1], 1, th.sky[2]); g.fillRect(0, 0, w, h);
    if (th.night) starsBg(g, w, sh * 0.6, 140, rn, 1.8); else { cloud(g, w * 0.2, sh * 0.2, sh * 0.06); cloud(g, w * 0.8, sh * 0.14, sh * 0.07); }
    if (th.rb) { g.save(); g.globalAlpha = 0.85; RAINBOW.forEach((c, i) => { g.beginPath(); g.arc(w * 0.5, sh * 0.86, sh * (0.8 - i * 0.04), Math.PI, TAU); g.lineWidth = sh * 0.042; g.strokeStyle = c; g.stroke(); }); g.restore(); }
    if (e === 'parade') { planetArt(g, w * 0.84, sh * 0.2, sh * 0.09, '#ffb347', '#ffe9b0', true, 0, true, 1); rocketArt(g, w * 0.9, sh * 0.72, sh * 0.26, 0.1); }
    if (e === 'ball') { peak(g, w * 0.2, sh * 0.74, w * 0.4, sh * 0.3, '#8a8fd6'); peak(g, w * 0.85, sh * 0.74, w * 0.44, sh * 0.36, '#7f86cf'); }
    if (e === 'feast' || e === 'friends' || e === 'biggest') for (let i = 0; i < 8; i++) puffTree(g, rn() * w, sh * 0.74, sh * (0.18 + rn() * 0.12), pick2(rn, ['#ff9fd0', '#b9f0d8', '#d3b8ff', '#ffd08a']));
    hills(g, w, sh * 0.74, sh * 0.02, w * 0.2, 1, shade(th.ground, -0.06), h); hills(g, w, sh * 0.86, sh * 0.015, w * 0.14, 2.6, th.ground, h);
    // bunting
    const FL = ['#ff5fa8', '#ffe066', '#7fe0ff', '#b784ff', '#8ef0a7'], n = 16; g.strokeStyle = '#fff'; g.lineWidth = 2; g.beginPath(); for (let i = 0; i <= n; i++) { const k = i / n, x = k * w, y = sh * 0.03 + Math.sin(k * Math.PI) * sh * 0.07; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke();
    for (let i = 0; i < n; i++) { const k = (i + 0.5) / n, x = k * w, y = sh * 0.03 + Math.sin(k * Math.PI) * sh * 0.07, s = w / n * 0.34; g.beginPath(); g.moveTo(x - s, y - 2); g.lineTo(x + s, y - 2); g.lineTo(x, y + s * 1.8); g.closePath(); g.fillStyle = FL[i % 5]; g.fill(); }
    // table
    const tw = sh * 0.62, tx = w * 0.6, ty = sh * 0.9; rr(g, tx - tw / 2, ty - 6, tw, sh * 0.2, 14, lg(g, 0, ty, 0, h, 0, '#fff', 1, '#ffd9ec')); g.fillStyle = '#ff9fcc'; for (let x = tx - tw / 2 + 12; x < tx + tw / 2 - 4; x += 24) { g.beginPath(); g.arc(x, ty + 12, 10, 0, Math.PI); g.fill(); }
    drawPresent(g, w * 0.44, sh * 0.985, sh * 0.1, 0, 0); drawPresent(g, w * 0.8, sh * 0.99, sh * 0.08, 1, 0);
  },
  draw(g, S, t, dt) {
    const d = S.d, { w, sh } = S, u = S.u, e = d.e, th = d.th;
    Confetti.rain(w, Math.random() < 0.5 ? 1 : 0, u / 7);
    d.fw -= dt; if (d.fw <= 0) { d.fw = rand(0.5, 1.3) / (th.fw || 1); const x = w * rand(0.1, 0.9), y = sh * rand(0.1, 0.45), c = pick(PARTY); FX.burst(x, y, { n: 26, k: 'spark', c: [c, '#fff'], v: 320, v0: 200, g: 60, s: 13, life: 1.3, drag: 2 }); FX.ring(x, y, c, u * 16); if (Math.random() < 0.5) Snd.noise(0.25, { ft: 'bandpass', f: 1800, vol: 0.05 }); }
    // guests
    const gb = (x, H, o) => gingerBear(g, w * x, sh * 0.93, sh * H, t, Object.assign({ wave: true, happy: true, hop: Math.abs(Math.sin(t * 4 + x * 9)) * u * 2 }, o));
    const pr = x => { g.save(); g.translate(w * x, sh * 0.93); g.scale(Math.cos(t * 1.5) > 0 ? 1 : -1, 1); drawHero(g, 0, 0, sh * 0.38, t, WINTERBELL, { tiara: true, happy: true, wave: true, seed: 5 }); g.restore(); };
    const fl = (x, i) => fluffy(g, w * x, sh * 0.95 - Math.abs(Math.sin(t * 3.5 + i * 2)) * u * 5, u * 13, t, { c1: ['#ffe0f3', '#e2fff2', '#fff6cf'][i % 3], c2: ['#ff8ecb', '#6fe0b0', '#ffc93e'][i % 3], c3: ['#d94f9c', '#2f9c8a', '#f08a2f'][i % 3], seed: i + 5, happy: true });
    if (e === 'feast') { gb(0.82, 0.34, { acc: 'bow', btn: ['#5fb4ff', '#ffc93e'], seed: 0 }); gb(0.93, 0.29, { acc: 'flower', btn: ['#ff5fa8', '#b784ff'], seed: 1 }); }
    if (e === 'ball') pr(0.86);
    if (e === 'parade') { fl(0.82, 0); fl(0.92, 1); }
    if (e === 'biggest' || e === 'rainbow' || e === 'caticorn') { gb(0.8, 0.26, { acc: 'bow', btn: ['#5fb4ff', '#ffc93e'], seed: 0 }); pr(0.9); fl(0.97, 1); bunny(g, w * 0.74, sh * 0.96, u * 10, t, { hop: Math.abs(Math.sin(t * 3)) * u * 6, happy: true }); }
    if (th.snow) snowfall(g, S, t, 40);
    // cake + the wish come true
    d.pop = Math.min(1, d.pop + dt * 2); const k = d.pop < 1 ? Math.max(0.01, 1 + Math.sin(d.pop * Math.PI) * 0.25 - (1 - d.pop)) : 1;
    g.save(); g.translate(d.cx, d.cy); g.scale(k, k); g.translate(-d.cx, -d.cy); cake3D(g, d.cx, d.cy - d.W * 0.09, d.W, { yaw: t * 0.5, t, sq: Math.sin(t * 2.2) * 0.012 }); g.restore();
    drawWish(g, d.cx + Math.sin(t * 1.3) * d.W * 0.5, d.cy - d.W * 1.15 + Math.sin(t * 2.1) * u * 3, u * 5, t, wishColor());
  },
};

/* ---------------- THE SECRET PAGE ---------------- */
Scenes.secret = {
  world: 'secret', title: 'The Secret Garden', icon: '🦄', music: 'sky', hero: { x: 0.12, y: 0.96, s: 0.26 },
  text: () => pal('sprinkles') ? 'The secret garden hummed with rainbow light. Sprinkles purred and swished her rainbow tail. “Now we can make the most magical wish of all!”'
    : 'Shhh… this page isn’t in any other storybook. In a secret garden above the clouds lives <b>Sprinkles the caticorn</b> — half kitten, half unicorn, all sparkle! She is fast asleep. Boop her nose!',
  choices: () => [{ e: '🔮', n: 'Crystal cavern', to: 'cavern' }, { e: '🌈', n: 'Crossroads', to: 'crossroads' }],
  hints: () => [pal('sprinkles') ? ['🌸🎵', 'Tap the rainbow flowers!'] : ['🦄👆👆👆', 'Boop the sleepy caticorn three times!']],
  enter(S) {
    const d = S.d, { w, sh } = S, u = S.u; d.n = 0; badge('secret');
    if (!pal('sprinkles')) S.add({
      x: w * 0.64, y: sh * 0.58, r: u * 10, hint: true, j: 0,
      upd(th, dt) { th.j = Math.max(0, th.j - dt * 2); },
      draw(g, th, t) { cloud(g, th.x, th.y + u * 12, u * 13, '#fff'); FRIENDS.sprinkles.draw(g, th.x, th.y + u * 12 - Math.abs(Math.sin(th.j * 10)) * th.j * u * 3, u * 22, t, { happy: d.n < 3 }); if (d.n < 2) emoji(g, '💤', th.x + u * 9, th.y - u * 11 + Math.sin(t * 2) * 3, u * 5, 0.9); },
      tap(th) { th.j = 1; sfx.note(d.n * 2 + 3); FX.hearts(th.x, th.y, 6); FX.sparkle(th.x, th.y - u * 10, 10); if (++d.n >= 3) { th.dead = true; App.flash = 0.5; befriend('sprinkles', th.x, th.y); give('bell', th.x, th.y - u * 8); tell('Boop! Sprinkles opened her sparkly eyes. “Meow-gic! You found my secret garden! Take my magic <b>Caticorn Bell.</b> I’ll come with you, and I’ll make your wish extra magical!”'); } },
    });
    RAINBOW.forEach((c, i) => S.add({ x: w * (0.36 + i * 0.1), y: sh * (0.84 + (i % 2) * 0.07) - u * 6, by: sh * (0.84 + (i % 2) * 0.07), r: u * 4.5, b: 0, upd(th, dt) { th.b = Math.max(0, th.b - dt * 1.5); }, draw(g, th, t) { line(g, th.x, th.by, th.x + Math.sin(t * 1.5 + i) * u, th.y, u * 0.7, '#57c48f'); if (th.b > 0) { g.save(); g.globalCompositeOperation = 'lighter'; glow(g, th.x, th.y, u * 9, c, th.b * 0.7); g.restore(); } flower(g, th.x + Math.sin(t * 1.5 + i) * u, th.y, u * (3.4 + th.b * 1.5), c, '#fff'); }, tap(th) { th.b = 1; sfx.note(i + 1); FX.burst(th.x, th.y, { n: 10, k: 'heart', c: [c], v: 160, g: -60, s: 10, life: 1.2 }); } }));
  },
  bg(g, S) {
    const { w, h, sh } = S, rn = RNG(211);
    g.fillStyle = lg(g, 0, 0, 0, sh, 0, '#b9a8ff', 0.4, '#ffc7ea', 0.8, '#fff3cf', 1, '#d9ffe9'); g.fillRect(0, 0, w, h);
    g.save(); g.globalAlpha = 0.8; RAINBOW.forEach((c, i) => { g.beginPath(); g.arc(w * 0.62, sh * 0.8, sh * (0.72 - i * 0.04), Math.PI, TAU); g.lineWidth = sh * 0.042; g.strokeStyle = c; g.stroke(); }); g.restore();
    for (let i = 0; i < 40; i++) sparkle4(g, rn() * w, rn() * sh * 0.7, 3 + rn() * 8, 'rgba(255,255,255,.9)', rn());
    // floating islands
    for (const [fx, fy, s] of [[0.2, 0.3, 0.1], [0.88, 0.24, 0.08], [0.4, 0.16, 0.05]]) { const x = w * fx, y = sh * fy, r = sh * s; g.beginPath(); g.moveTo(x - r, y); g.quadraticCurveTo(x, y + r * 1.6, x + r, y); g.closePath(); g.fillStyle = '#c9a8e0'; g.fill(); ell(g, x, y, r, r * 0.3, 0, '#9ee6a8'); crystal(g, x - r * 0.3, y, r * 0.9, r * 0.24, '#ff9fd8', -0.15); crystal(g, x + r * 0.2, y, r * 1.2, r * 0.3, '#9fd8ff', 0.1); }
    hills(g, w, sh * 0.76, sh * 0.03, w * 0.2, 1.4, '#b8f0c0', h); hills(g, w, sh * 0.88, sh * 0.02, w * 0.14, 3, '#d2f7d6', h);
    for (let i = 0; i < 34; i++) { const x = rn() * w, y = sh * (0.8 + rn() * 0.3); rn() < 0.6 ? flower(g, x, y, sh * 0.014, pick2(rn, RAINBOW)) : heart(g, x, y, sh * 0.02, '#ff8ecb'); }
    for (const fx of [0.3, 0.94]) { const x = w * fx, y = sh * 0.8; for (let i = 0; i < 5; i++) crystal(g, x + (i - 2) * sh * 0.03, y, sh * (0.1 + (i % 3) * 0.06), sh * 0.03, pick2(rn, ['#ff9fd8', '#9fd8ff', '#d3b8ff', '#fff3a6']), (i - 2) * 0.15); }
  },
  draw(g, S, t) { g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 10; i++) glow(g, S.w * ((i * 0.31 + 0.05) % 1) + Math.sin(t * 0.6 + i) * 20, S.sh * (0.15 + (i * 0.19 % 0.6)) + Math.cos(t * 0.8 + i) * 14, S.u * 2.4, RAINBOW[i % 6], Math.max(0, Math.sin(t * 1.2 + i * 2)) * 0.7); g.restore(); },
};
