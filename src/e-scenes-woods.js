/* =====================================================================
   STORY PAGES 1–6 :  The Birthday Room  +  the Gumdrop Woods
===================================================================== */
function portal(S, fx, fy, r, to) { return S.add({ x: S.w * fx, y: S.sh * fy, r: S.u * r, tap() { sfx.chime(); go(to); } }); }
function gumdropArt(g, x, y, s, col) {
  ell(g, x, y, s * 0.9, s * 0.2, 0, 'rgba(40,0,40,.18)');
  g.beginPath(); g.moveTo(x - s * 0.8, y); g.bezierCurveTo(x - s * 0.8, y - s * 1.5, x + s * 0.8, y - s * 1.5, x + s * 0.8, y); g.quadraticCurveTo(x, y + s * 0.3, x - s * 0.8, y); g.closePath();
  g.fillStyle = rg(g, x - s * 0.25, y - s * 0.75, s * 0.05, s * 1.2, 0, shade(col, 0.55), 0.5, col, 1, shade(col, -0.25)); g.fill();
  const rn = RNG((x * 7 + y * 3) | 0); g.fillStyle = 'rgba(255,255,255,.8)'; for (let i = 0; i < 9; i++) { const a = rn() * Math.PI, r = rn() * s * 0.6; circ(g, x + Math.cos(a) * r, y - s * 0.2 - Math.sin(a) * r * 1.3, s * 0.045); g.fill(); }
}

/* ---------------- 1. THE BIRTHDAY ROOM ---------------- */
Scenes.room = {
  world: 'home', title: 'The Birthday Room', icon: '🎂', music: 'home', hero: { x: 0.13, y: 0.95, s: 0.3 },
  text: () => 'Whoosh! The birthday wish zoomed out of the cake and into the <b>magic storybook!</b> There are three ways to chase it: the leafy green door, the frosty blue door, or the rocket ship. Which way, {N}?',
  choices: () => [{ e: '🌲', n: 'Green door', to: 'woods' }, { e: '❄️', n: 'Blue door', to: 'bridge' }, { e: '🚀', n: 'Rocket', to: 'moon' }],
  hints: () => [['🎈🎈🎈', 'Pop all the balloons!']],
  enter(S) {
    const cols = ['#ff5fa8', '#ffc93e', '#7fe0ff', '#b784ff', '#8ef0a7']; S.d.pop = 0;
    cols.forEach((c, i) => B3.add(S, { x: S.w * (0.06 + i * 0.058), y: S.sh * (0.2 + (i % 2) * 0.1), z: 40 + (i % 3) * 110, r: S.u * 6.6, col: c, hint: true, respawn: false, onPop() { if (++S.d.pop >= 5) badge('pop'); } }));
    portal(S, 0.42, 0.46, 11, 'woods'); portal(S, 0.63, 0.46, 11, 'bridge'); portal(S, 0.85, 0.5, 11, 'moon');
  },
  bg(g, S) {
    const { w, h, sh } = S, fy = sh * 0.68, rn = RNG(8);
    g.fillStyle = lg(g, 0, 0, 0, fy, 0, '#ffd3e8', 1, '#ffb2d6'); g.fillRect(0, 0, w, fy);
    for (let i = 0; i < 60; i++) { g.globalAlpha = 0.35; heart(g, rn() * w, rn() * fy, 6 + rn() * 8, '#fff'); } g.globalAlpha = 1;
    // fairy lights
    g.strokeStyle = '#b06a9a'; g.lineWidth = 2; g.beginPath(); const LC = ['#ffe066', '#7fe0ff', '#b784ff', '#8ef0a7', '#ff8f4f'];
    for (let i = 0; i <= 40; i++) { const k = i / 40, x = k * w, y = sh * 0.03 + Math.abs(Math.sin(k * Math.PI * 4)) * sh * 0.05; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke();
    for (let i = 0; i < 28; i++) { const k = (i + 0.5) / 28, x = k * w, y = sh * 0.03 + Math.abs(Math.sin(k * Math.PI * 4)) * sh * 0.05 + 6; g.save(); g.globalCompositeOperation = 'lighter'; glow(g, x, y, 18, LC[i % 5], 0.5); g.restore(); circ(g, x, y, 5, LC[i % 5]); }
    // floor + rug
    g.fillStyle = lg(g, 0, fy, 0, h, 0, '#f3caa2', 1, '#d59c6d'); g.fillRect(0, fy, w, h - fy);
    g.strokeStyle = 'rgba(140,80,40,.25)'; g.lineWidth = 2; for (let i = 1; i < 7; i++) { const y = fy + (h - fy) * Math.pow(i / 7, 1.6); line(g, 0, y, w, y); }
    g.fillStyle = '#fff'; g.fillRect(0, fy - 8, w, 12);
    ell(g, w * 0.55, fy + (sh - fy) * 0.62, w * 0.36, (sh - fy) * 0.42, 0, '#ff9fcc'); ell(g, w * 0.55, fy + (sh - fy) * 0.62, w * 0.32, (sh - fy) * 0.34, 0, '#ffc7e2'); ell(g, w * 0.55, fy + (sh - fy) * 0.62, w * 0.2, (sh - fy) * 0.2, 0, '#fff');
    // green door
    const dh = sh * 0.4, dw = dh * 0.56, door = (x, c1, c2, fr) => { rr(g, x - dw / 2 - 8, fy - dh - 8, dw + 16, dh + 8, dw * 0.5, fr); rr(g, x - dw / 2, fy - dh, dw, dh, dw * 0.46, lg(g, 0, fy - dh, 0, fy, 0, c1, 1, c2)); g.fillRect(x - dw / 2, fy - dh * 0.4, dw, dh * 0.4); circ(g, x + dw * 0.3, fy - dh * 0.42, dw * 0.06, '#ffd24d'); };
    let x = w * 0.42; door(x, '#7ed98a', '#3fa85a', '#7a4e33');
    heart(g, x, fy - dh * 0.68, dw * 0.3, '#d6ffd9');
    for (let i = 0; i < 26; i++) { const a = Math.PI + (i / 25) * Math.PI, px = x + Math.cos(a) * (dw / 2 + 10), py = fy - dh * 0.55 + Math.sin(a) * (dh * 0.5); circ(g, px, Math.min(py, fy - 4), 7 + rn() * 6, i % 3 ? '#57b96a' : '#8ee0a0'); if (i % 5 === 0) flower(g, px, py, 7, '#ff8ecb'); }
    for (let i = 0; i < 6; i++) { circ(g, x - dw / 2 - 10, fy - i * dh * 0.1, 8, '#57b96a'); circ(g, x + dw / 2 + 10, fy - i * dh * 0.1, 8, '#6fce80'); }
    // blue door
    x = w * 0.63; door(x, '#c5ecff', '#69b4f2', '#e9f7ff');
    g.strokeStyle = '#fff'; g.lineWidth = 3; for (let i = 0; i < 3; i++) { const a = i * Math.PI / 3; line(g, x - Math.cos(a) * dw * 0.24, fy - dh * 0.68 - Math.sin(a) * dw * 0.24, x + Math.cos(a) * dw * 0.24, fy - dh * 0.68 + Math.sin(a) * dw * 0.24); }
    g.fillStyle = '#e9f7ff'; for (let i = 0; i < 7; i++) { const ix = x - dw / 2 + (i + 0.5) * dw / 7, a = Math.acos(clamp((ix - x) / (dw / 2 + 8), -1, 1)), top = fy - dh * 0.54 - Math.sin(a) * dh * 0.48; g.beginPath(); g.moveTo(ix - 6, top); g.lineTo(ix + 6, top); g.lineTo(ix, top + 14 + rn() * 18); g.closePath(); g.fill(); }
    // rocket
    x = w * 0.85; const rh = sh * 0.36, rw = rh * 0.34, ry = fy + 6;
    g.fillStyle = '#ff5fa8'; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(x + s * rw * 0.4, ry - rh * 0.3); g.lineTo(x + s * rw * 1.05, ry); g.lineTo(x + s * rw * 0.3, ry - rh * 0.06); g.closePath(); g.fill(); }
    g.beginPath(); g.moveTo(x, ry - rh); g.bezierCurveTo(x + rw * 0.9, ry - rh * 0.7, x + rw * 0.6, ry - rh * 0.1, x + rw * 0.36, ry - rh * 0.04); g.lineTo(x - rw * 0.36, ry - rh * 0.04); g.bezierCurveTo(x - rw * 0.6, ry - rh * 0.1, x - rw * 0.9, ry - rh * 0.7, x, ry - rh); g.fillStyle = lg(g, x - rw, 0, x + rw, 0, 0, '#e8eefc', 0.5, '#fff', 1, '#c9d4ee'); g.fill();
    g.save(); g.clip(); g.fillStyle = '#ff5fa8'; g.fillRect(x - rw, ry - rh, rw * 2, rh * 0.24); g.fillStyle = '#ffc93e'; g.fillRect(x - rw, ry - rh * 0.22, rw * 2, rh * 0.05); g.restore();
    circ(g, x, ry - rh * 0.52, rw * 0.3, '#ff8ecb'); circ(g, x, ry - rh * 0.52, rw * 0.22, '#8fd9ff'); circ(g, x - rw * 0.07, ry - rh * 0.55, rw * 0.06, '#fff');
    star(g, x, ry - rh * 0.3, rw * 0.13, '#ffc93e');
  },
  draw(g, S, t) {
    const { w, sh } = S, fy = sh * 0.68, bx = w * 0.55, by = fy + (sh - fy) * 0.6, bw = sh * 0.2;
    g.save(); g.globalCompositeOperation = 'lighter';
    glow(g, bx, by - bw * 0.2, bw * (1.1 + Math.sin(t * 2) * 0.1), '#fff3a6', 0.5);
    glow(g, w * 0.42, fy, sh * 0.16, '#8ef0a7', 0.35 + Math.sin(t * 2.1) * 0.12); glow(g, w * 0.63, fy, sh * 0.16, '#8fd9ff', 0.35 + Math.sin(t * 2.4 + 1) * 0.12);
    g.restore();
    // the magic storybook
    for (const s of [-1, 1]) { g.beginPath(); g.moveTo(bx, by); g.quadraticCurveTo(bx + s * bw * 0.5, by - bw * 0.2, bx + s * bw, by - bw * 0.06); g.lineTo(bx + s * bw, by + bw * 0.16); g.quadraticCurveTo(bx + s * bw * 0.5, by + bw * 0.04, bx, by + bw * 0.22); g.closePath(); g.fillStyle = s < 0 ? '#fff8ee' : '#fff'; g.fill(); g.lineWidth = 3; g.strokeStyle = '#ff5fa8'; g.stroke(); }
    if (Math.random() < 0.25) FX.add({ x: bx + rand(-bw, bw) * 0.7, y: by, vx: rand(-20, 20), vy: rand(-140, -60), g: -20, max: 1.4, s: rand(6, 12), c: pick(['#fff', '#fff3a6', '#ffd1f0']), k: 'spark', rot: rand(TAU), vr: 3, drag: 0.4 });
  },
};

/* ---------------- 2. THE GUMDROP PATH ---------------- */
Scenes.woods = {
  world: 'woods', title: 'The Gumdrop Path', icon: '🌲', music: 'woods', hero: { x: 0.13, y: 0.95, s: 0.3 },
  text: () => '{N} skipped down the Gumdrop Path. The trees were made of <b>cotton candy!</b> A trail of cookie crumbs went one way… and twinkly fireflies went the other.' + (pal('crumb') ? ' “Cookies!” giggled Crumb.' : ''),
  choices: () => [{ e: '🍪', n: 'Cookie crumbs', to: 'cottage' }, { e: '✨', n: 'Fireflies', to: 'hollow' }, { e: '🚪', n: 'Home', to: 'room' }],
  hints: () => [['🦋💗 🦋💛 🦋💙', 'Tap the butterflies. Pink, then yellow, then blue!'], ['🍬', 'Tap the big gumdrops!']],
  enter(S) {
    const d = S.d; d.seq = [];
    const BF = [['#ff7fbf', 0], ['#ffd84a', 1], ['#5fb4ff', 2]];
    BF.forEach(([c, k]) => mover(S, {
      r: S.u * 4.6, sp: S.u * 9, col: c, y0: 0.12, y1: 0.55, x0: 0.25, hint: true, spin: 0,
      draw(g, th, t) { butterfly(g, th.x, th.y, th.r * 1.3 * (1 + th.spin * 0.5), t, th.col, k * 2); th.spin = Math.max(0, th.spin - 0.03); },
      tap(th) {
        sfx.note(k * 2 + 2); th.spin = 1; FX.sparkle(th.x, th.y, 8, [c, '#fff']);
        d.seq.push(k); if (d.seq[d.seq.length - 1] !== d.seq.length - 1) d.seq = k === 0 ? [0] : [];
        if (d.seq.length === 3) { d.seq = []; badge('flutter'); give('rainbowfly', th.x, th.y); Confetti.explode(th.x, th.y, 80, 0.6, S.u / 7); tell('The three butterflies danced together and made a <b>Rainbow Butterfly!</b> It landed right on {N}’s nose.'); }
      },
    }));
    [[0.47, 0.9, '#ff5fa8'], [0.6, 0.78, '#b784ff'], [0.74, 0.9, '#52d6c4']].forEach(([fx, fy, c], i) => S.add({
      x: S.w * fx, y: S.sh * fy - S.u * 3, by: S.sh * fy, r: S.u * 4.5, sq: 0, hint: !has('gumdrop'),
      draw(g, th, t) { th.sq *= 0.9; g.save(); g.translate(th.x, th.by); g.scale(1 + th.sq, 1 - th.sq); gumdropArt(g, 0, 0, S.u * 4.6, c); g.restore(); },
      tap(th) { th.sq = 0.4; sfx.boing(); FX.sparkle(th.x, th.y, 6, [c, '#fff']); give('gumdrop', th.x, th.y); },
    }));
  },
  bg(g, S) {
    const { w, h, sh } = S, rn = RNG(21), CC = ['#ff9fd0', '#b9f0d8', '#d3b8ff', '#ffd08a'];
    g.fillStyle = lg(g, 0, 0, 0, sh * 0.7, 0, '#8fd0ff', 0.55, '#ffd9ee', 1, '#fff3cf'); g.fillRect(0, 0, w, h);
    g.save(); g.globalCompositeOperation = 'lighter'; glow(g, w * 0.78, sh * 0.2, sh * 0.5, '#fff3b0', 0.9); g.restore(); circ(g, w * 0.78, sh * 0.2, sh * 0.07, '#fffbe0');
    cloud(g, w * 0.2, sh * 0.16, sh * 0.07); cloud(g, w * 0.52, sh * 0.1, sh * 0.05); cloud(g, w * 0.92, sh * 0.34, sh * 0.06, '#fff6fb');
    hills(g, w, sh * 0.5, sh * 0.05, w * 0.17, 1, '#c9efb8', h);
    for (let i = 0; i < 9; i++) { const x = rn() * w; puffTree(g, x, hillY(x, sh * 0.5, sh * 0.05, w * 0.17, 1) + 4, sh * (0.12 + rn() * 0.06), CC[i % 4], '#b98a6a'); }
    hills(g, w, sh * 0.62, sh * 0.04, w * 0.12, 2.5, '#a7e392', h);
    for (let i = 0; i < 7; i++) { const x = (i + rn() * 0.6) / 7 * w, y = hillY(x, sh * 0.62, sh * 0.04, w * 0.12, 2.5) + 6; if (x > w * 0.44 && x < w * 0.66) continue; i % 3 === 0 ? pine(g, x, y, sh * 0.26, '#4fb06a', '#6cc884') : puffTree(g, x, y, sh * (0.22 + rn() * 0.08), CC[(i + 1) % 4]); }
    hills(g, w, sh * 0.76, sh * 0.025, w * 0.2, 0.4, '#8dd678', h);
    // the path
    g.beginPath(); g.moveTo(w * 0.3, h); g.bezierCurveTo(w * 0.4, sh * 0.86, w * 0.66, sh * 0.8, w * 0.53, sh * 0.63); g.lineTo(w * 0.57, sh * 0.63); g.bezierCurveTo(w * 0.78, sh * 0.8, w * 0.66, sh * 0.9, w * 0.8, h); g.closePath(); g.fillStyle = lg(g, 0, sh * 0.62, 0, h, 0, '#fff0d6', 1, '#ffe2b0'); g.fill();
    for (let i = 0; i < 22; i++) { const k = rn(), y = sh * (0.66 + k * 0.4), sp = w * (0.03 + k * 0.24), cx = w * (0.55 + Math.sin(k * 3) * 0.04); gumdropArt(g, cx + (i % 2 ? 1 : -1) * sp, y, sh * (0.008 + k * 0.016), CC[i % 4]); }
    for (let i = 0; i < 26; i++) { const x = rn() * w, y = sh * (0.8 + rn() * 0.3); if (x > w * 0.3 && x < w * 0.8) continue; rn() < 0.5 ? flower(g, x, y, sh * 0.016, pick2(rn, ['#fff', '#ff8ecb', '#ffe066'])) : grass(g, x, y, sh * 0.03, '#6fc45f'); }
    // cookie crumbs →
    for (let i = 0; i < 12; i++) { const k = i / 11; circ(g, w * (0.66 + k * 0.33), sh * (0.7 + Math.sin(k * 5) * 0.02 - k * 0.03), sh * (0.006 + rn() * 0.006), '#b9783e'); }
    // dark firefly trees ←
    for (let i = 0; i < 4; i++) pine(g, w * (0.02 + i * 0.055), sh * (0.66 + (i % 2) * 0.02), sh * 0.34, '#2f7a5a', '#3c8f69');
  },
  draw(g, S, t) {
    g.save(); g.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 7; i++) { const a = 0.4 + 0.6 * Math.abs(Math.sin(t * 1.4 + i * 2.1)); glow(g, S.w * (0.03 + (i * 0.37 % 1) * 0.2) + Math.sin(t + i) * 10, S.sh * (0.4 + (i * 0.61 % 1) * 0.22) + Math.cos(t * 1.3 + i) * 8, S.u * 3, '#fff27a', a); }
    g.restore();
  },
};

/* ---------------- 3. THE GINGERBREAD BEARS ---------------- */
Scenes.cottage = {
  world: 'woods', title: 'The Cookie Cottage', icon: '🍪', music: 'woods', hero: { x: 0.11, y: 0.95, s: 0.29 },
  text: () => has('acorn') && flag('acornDust') === 1 ? '{N} sprinkled stardust on the cookie house. It sparkled like gold! Papa Bear was so happy, he gave her the <b>Golden Acorn.</b>'
    : pal('crumb') ? 'The gingerbread bears waved hello. Crumb gave Mama Bear a big, squishy hug. “Have you found the wish yet?” asked Papa Bear.'
      : 'A house made of cookies! Papa Bear, Mama Bear and baby Crumb were made of <b>gingerbread.</b> “Happy birthday!” they cheered. “Your wish flew by, giggling!”',
  choices: () => [{ e: '🍯', n: 'Honey River', to: 'river' }, { e: '✨', n: 'Dark hollow', to: 'hollow' }, { e: '🍬', n: 'Gumdrop Path', to: 'woods' }],
  hints: () => [['🐻 🐻 🧸', 'Tap the bears. Big one, middle one, little one!'], pal('crumb') ? ['💨💖', 'Tap the chimney!'] : ['🧸🧸🧸', 'Tap baby Crumb three times to play peekaboo!']],
  enter(S) {
    const d = S.d, base = S.sh * 0.9; d.seq = []; d.peek = 0;
    const B = [{ k: 0, x: 0.45, H: 0.36, o: { acc: 'bow', btn: ['#5fb4ff', '#ffc93e'], seed: 0 } }, { k: 1, x: 0.59, H: 0.31, o: { acc: 'flower', btn: ['#ff5fa8', '#b784ff'], seed: 1 } }, { k: 2, x: 0.705, H: 0.2, o: { acc: 'scarf', btn: ['#ff5fa8', '#ffc93e'], seed: 2 } }];
    for (const b of B) {
      if (b.k === 2 && pal('crumb')) continue;
      S.add({
        x: S.w * b.x, y: base - S.sh * b.H * 0.5, r: S.sh * b.H * 0.36, hop: 0, v: 0, hint: true,
        upd(th, dt) { if (th.hop > 0 || th.v > 0) { th.v -= S.u * 400 * dt; th.hop = Math.max(0, th.hop + th.v * dt); if (th.hop === 0) th.v = 0; } },
        draw(g, th, t) { gingerBear(g, th.x, base, S.sh * b.H, t, Object.assign({ hop: th.hop, happy: th.hop > 0, wave: th.hop > 0 }, b.o)); },
        tap(th) {
          th.v = S.u * 70; th.hop = 0.01; sfx.note(b.k * 2); FX.hearts(th.x, th.y - th.r, 3);
          d.seq.push(b.k); if (d.seq[d.seq.length - 1] !== d.seq.length - 1) d.seq = b.k === 0 ? [0] : [];
          if (b.k === 2 && !pal('crumb') && ++d.peek >= 3) { th.dead = true; befriend('crumb', th.x, th.y); tell('Peekaboo! Baby Crumb laughed so much he did a roly-poly. “Can I come too?” Now <b>Crumb</b> is {N}’s friend!'); }
          if (d.seq.length === 3) {
            d.seq = []; badge('choir'); sfx.friend(); Confetti.explode(S.w * 0.58, S.sh * 0.5, 90, 0.6, S.u / 7);
            if (!has('acorn')) { give('acorn', S.w * 0.58, S.sh * 0.55); tell('The bears sang the Birthday Bear Song — low, middle and squeaky! Then Papa Bear gave {N} a shiny <b>Golden Acorn.</b>'); }
          }
        },
      });
    }
    S.add({ x: S.w * 0.535, y: S.sh * 0.13, r: S.u * 6, tap(th) { sfx.puff(); FX.hearts(th.x, th.y, 8); } });
    if (has('stardust') && !has('acorn')) setTimeout(() => { if (App.S !== S) return; setFlag('acornDust'); FX.burst(S.w * 0.62, S.sh * 0.4, { n: 50, k: 'spark', c: ['#fff7a8', '#ffd24d', '#fff'], v: 420, g: 60, life: 1.6, s: 14 }); give('acorn', S.w * 0.62, S.sh * 0.45); tell(Scenes.cottage.text()); }, 1800);
  },
  bg(g, S) {
    const { w, h, sh } = S, rn = RNG(33), CC = ['#ff9fd0', '#b9f0d8', '#d3b8ff', '#ffd08a'];
    g.fillStyle = lg(g, 0, 0, 0, sh * 0.75, 0, '#ffb98a', 0.5, '#ffd9c2', 1, '#fff1cf'); g.fillRect(0, 0, w, h);
    g.save(); g.globalCompositeOperation = 'lighter'; glow(g, w * 0.2, sh * 0.3, sh * 0.5, '#fff0a8', 0.8); g.restore();
    cloud(g, w * 0.8, sh * 0.14, sh * 0.06, '#fff4ea'); cloud(g, w * 0.3, sh * 0.1, sh * 0.045, '#fff4ea');
    hills(g, w, sh * 0.55, sh * 0.05, w * 0.15, 0.6, '#b7e6a0', h);
    for (let i = 0; i < 10; i++) { const x = rn() * w; if (x > w * 0.38 && x < w * 0.86) continue; puffTree(g, x, hillY(x, sh * 0.55, sh * 0.05, w * 0.15, 0.6) + 8, sh * (0.2 + rn() * 0.14), CC[i % 4]); }
    hills(g, w, sh * 0.72, sh * 0.02, w * 0.2, 2, '#93d97c', h);
    // the cookie house
    const cx = w * 0.62, by = sh * 0.74, hw = sh * 0.28, wh = sh * 0.26;
    rr(g, cx - hw * 0.5 - sh * 0.05, by - wh - sh * 0.36, sh * 0.075, sh * 0.2, 6, '#b9783e'); rr(g, cx - hw * 0.5 - sh * 0.06, by - wh - sh * 0.37, sh * 0.095, sh * 0.035, 8, '#fff7ea');
    rr(g, cx - hw, by - wh, hw * 2, wh, 14, lg(g, 0, by - wh, 0, by, 0, '#d9954f', 1, '#b9783e'));
    g.strokeStyle = '#fff7ea'; g.lineWidth = 4; wavy(g, cx - hw + 6, by - 8, cx + hw - 6, by - 8, 4, 9);
    g.beginPath(); g.moveTo(cx - hw * 1.16, by - wh + 6); g.lineTo(cx, by - wh - sh * 0.26); g.lineTo(cx + hw * 1.16, by - wh + 6); g.closePath(); g.fillStyle = '#ff7fbf'; g.fill();
    g.fillStyle = '#fff7ea'; for (let r = 0; r < 4; r++) { const k = r / 4, y = by - wh + 6 - (1 - k) * 0 - k * sh * 0.26 * 0.86, half = hw * 1.16 * (1 - k * 0.86); for (let x = cx - half; x < cx + half - 4; x += half / (5 - r)) { g.beginPath(); g.arc(x + half / (10 - r * 2), y, half / (10 - r * 2), 0, Math.PI); g.fill(); } }
    for (let i = 0; i < 9; i++) { const k = (i + 0.5) / 9; gumdropArt(g, cx - hw * 1.1 + k * hw * 2.2, by - wh + 8, sh * 0.016, CC[i % 4]); }
    rr(g, cx - hw * 0.2, by - wh * 0.7, hw * 0.4, wh * 0.7, hw * 0.2, '#8a4f24'); g.fillRect(cx - hw * 0.2, by - wh * 0.3, hw * 0.4, wh * 0.3); circ(g, cx + hw * 0.1, by - wh * 0.32, 4, '#ffd24d'); heart(g, cx, by - wh * 0.52, hw * 0.16, '#ff8ecb');
    for (const s of [-1, 1]) { circ(g, cx + s * hw * 0.6, by - wh * 0.52, hw * 0.19, '#fff7ea'); circ(g, cx + s * hw * 0.6, by - wh * 0.52, hw * 0.15, '#ffe9a8'); g.strokeStyle = '#fff7ea'; g.lineWidth = 3; line(g, cx + s * hw * 0.6 - hw * 0.15, by - wh * 0.52, cx + s * hw * 0.6 + hw * 0.15, by - wh * 0.52); line(g, cx + s * hw * 0.6, by - wh * 0.52 - hw * 0.15, cx + s * hw * 0.6, by - wh * 0.52 + hw * 0.15); }
    // candy canes + lollipops
    for (const s of [-1, 1]) { const x = cx + s * hw * 0.34; g.lineWidth = 8; g.strokeStyle = '#fff'; g.beginPath(); g.moveTo(x, by); g.lineTo(x, by - wh * 0.8); g.arc(x + s * 8, by - wh * 0.8, 8, s > 0 ? Math.PI : 0, s > 0 ? 0 : Math.PI, s < 0); g.stroke(); g.strokeStyle = '#ff4f6e'; g.lineWidth = 3; for (let i = 0; i < 7; i++) line(g, x - 4, by - i * wh * 0.11 - 4, x + 4, by - i * wh * 0.11 - 10); }
    for (let i = 0; i < 6; i++) { const x = w * (0.84 + i * 0.03), y = sh * (0.78 + (i % 2) * 0.04), r = sh * 0.03; line(g, x, y, x, y - sh * 0.1, 3, '#fff'); circ(g, x, y - sh * 0.1 - r * 0.6, r, CC[i % 4]); g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = 2; g.beginPath(); for (let a = 0; a < 9; a += 0.3) g.lineTo(x + Math.cos(a) * a * r / 10, y - sh * 0.1 - r * 0.6 + Math.sin(a) * a * r / 10); g.stroke(); }
    // path + flowers
    g.beginPath(); g.moveTo(cx - hw * 0.2, by); g.quadraticCurveTo(cx - hw * 0.4, sh * 0.9, cx - hw * 1.2, h); g.lineTo(cx + hw * 0.9, h); g.quadraticCurveTo(cx + hw * 0.3, sh * 0.9, cx + hw * 0.2, by); g.closePath(); g.fillStyle = '#ffe9c2'; g.fill();
    for (let i = 0; i < 24; i++) { const x = rn() * w, y = sh * (0.8 + rn() * 0.3); if (x > w * 0.3 && x < w * 0.82) continue; rn() < 0.5 ? flower(g, x, y, sh * 0.016, pick2(rn, ['#fff', '#ff8ecb', '#ffe066'])) : grass(g, x, y, sh * 0.03, '#6fc45f'); }
  },
  draw(g, S, t) { if (Math.random() < 0.02) FX.hearts(S.w * 0.535, S.sh * 0.1, 1); },
};

/* ---------------- 4. LANTERN HOLLOW (real shadow casting) ---------------- */
Scenes.hollow = {
  world: 'woods', title: 'Lantern Hollow', icon: '✨', music: 'woods', hero: { x: 0.12, y: 0.95, s: 0.28 }, noWish: false,
  text: () => flag('forestLit') ? 'Lantern Hollow glowed with golden lantern light. Every tree twinkled, and the fireflies danced. It will never be dark again!'
    : pal('glimmer') ? 'Lantern Hollow was dark, but Glimmer glowed like a tiny lamp. The shadows danced behind the trees. Who else is hiding here?'
    : 'Lantern Hollow was dark and sleepy. {N} held up her <b>magic light.</b> Shadows danced behind the trees! Somebody small was snoring…',
  choices: () => [{ e: '🍄', n: 'Fairy ring', to: 'fairy' }, { e: '🍪', n: 'Cottage', to: 'cottage' }, pal('glimmer') ? { e: '💎', n: 'Crystal tunnel', to: 'cavern' } : { e: '💎', n: 'Crystal tunnel', lock: 'The tunnel is too dark! A glowing friend could light the way.', lockE: '✨❓' }],
  hints: () => [pal('glimmer') ? null : ['🔦 💤', 'Slide your finger to shine the light on the sleepy firefly. Then tap him!'], flag('owl') ? null : ['👀', 'Two eyes are watching from the dark tree!'],
    flag('forestLit') ? ['🏮👆🎵', 'Tap the glowing lanterns. They ring like bells!'] : flag('shrooms') === 7 ? ['🔦🏮', 'Hold your magic light on each old lantern, until it lights up!'] : ['🍄🍄🍄', 'Find three glowing mushrooms!'],
    flag('forestLit') || flag('shrooms') === 7 ? null : ['🏮🍄❓', 'The old lanterns are empty. They need the glow of three mushrooms!']].filter(Boolean),
  enter(S) {
    const d = S.d, { w, sh } = S; d.lx = w * 0.3; d.ly = sh * 0.5; d.tx = d.lx; d.ty = d.ly; const sm = flag('shrooms'), lm = flag('lamps');             // what has been found and lit stays that way in this story
    d.awake = pal('glimmer') || flag('forestLit') ? 1 : 0; d.shrooms = [0, 1, 2].filter(i => sm >> i & 1).length; d.owl = flag('owl') ? 1 : 0; d.litK = flag('forestLit') ? 1 : 0;
    d.tr = [[0.24, 0.05, 0.84], [0.42, 0.035, 0.7], [0.56, 0.06, 0.88], [0.74, 0.04, 0.72], [0.9, 0.07, 0.9]].map(([x, tw, by]) => ({ x: w * x, hw: w * tw * 0.5 + sh * 0.02, by: sh * by }));
    const sc = 0.25; d.dc = document.createElement('canvas'); d.dc.width = Math.ceil(S.w * sc); d.dc.height = Math.ceil(S.h * sc); d.tc = document.createElement('canvas'); d.tc.width = d.dc.width; d.tc.height = d.dc.height; d.sc = sc;
    if (!pal('glimmer')) d.glim = S.add({
      x: w * 0.655, y: sh * 0.47, r: S.u * 5, hint: true,
      tap(th) { if (d.awake < 0.6) { sfx.no(); say(th.x, th.y - th.r, '💤 🔦', 'Shhh. Somebody is sleeping. Shine your light on him!', true); d.tx = th.x; d.ty = th.y; return; } th.dead = true; d.glim = null; befriend('glimmer', th.x, th.y); tell('The light woke up a tiny firefly. “I’m <b>Glimmer!</b>” he blinked. “I’ll light the way for you!”'); },
    });
    d.owlT = S.add({ x: w * 0.9, y: sh * 0.25, r: S.u * 5, tap(th) { if (d.owl) { sfx.note(1); return; } d.owl = 1; setFlag('owl'); sfx.chime(); badge('owl'); give('feather', th.x, th.y); tell('“Hoo-hoo! You found me!” said Professor Hoot the owl. He gave {N} a soft <b>owl feather.</b>'); } });
    [[0.35, 0.9], [0.5, 0.8], [0.81, 0.86]].forEach(([fx, fy], i) => S.add({ x: w * fx, y: sh * fy - S.u * 2, fy: sh * fy, r: S.u * 4, got: sm >> i & 1, i, shroom: 1, hint: !(sm >> i & 1), tap(th) { if (th.got) return false; th.got = 1; th.hint = false; setFlag('shrooms', flag('shrooms') | 1 << i); sfx.note(i * 2 + 3); FX.sparkle(th.x, th.y, 12, ['#8ef0ff', '#fff']); if (++d.shrooms >= 3) { give('shroom', th.x, th.y); badge('shrooms'); for (const L of d.lamps) L.hint = !L.on; } Store.save(); } }));
    // five old lanterns: once the three mushrooms are found, holding the magic light on a lantern lights it — for good
    d.lamps = [[0.31, 0.36], [0.475, 0.2], [0.62, 0.3], [0.8, 0.3], [0.835, 0.52]].map(([fx, fy], i) => S.add({
      x: w * fx, y: sh * fy, r: S.u * 4.6, i, on: lm >> i & 1, ch: 0, hint: d.shrooms >= 3 && !(lm >> i & 1),
      tap(th) {
        if (th.on) { Snd.tone(midi([72, 76, 79, 84, 88][i]), 0.9, { vol: 0.16 }); FX.sparkle(th.x, th.y, 8, ['#ffd24d', '#fff']); return; }
        if (d.shrooms < 3) { sfx.no(); say(th.x, th.y - S.u * 6, '🏮 🍄🍄🍄❓', 'The old lanterns are empty! Find the three glowing mushrooms first. Their glow will fill the lanterns up.', true); return; }
        d.tx = th.x; d.ty = th.y; sfx.tap(); if (!d.toldL) { d.toldL = 1; say(th.x, th.y - S.u * 6, '🔦➡️🏮', 'Hold your magic light on the lantern, until it lights up!', true); }
      },
    }));
  },
  move(S, x, y) { S.d.tx = x; S.d.ty = Math.min(y, S.sh); },
  tap(S, x, y) { S.d.tx = x; S.d.ty = Math.min(y, S.sh); sfx.tap(); },
  bg(g, S) {
    const { w, h, sh } = S, rn = RNG(41);
    g.fillStyle = lg(g, 0, 0, 0, h, 0, '#2b2a6b', 0.6, '#3d3a86', 1, '#27435e'); g.fillRect(0, 0, w, h);
    for (let i = 0; i < 9; i++) pine(g, rn() * w, sh * (0.7 + rn() * 0.06), sh * (0.4 + rn() * 0.25), '#3a4c8f', '#46589f');
    hills(g, w, sh * 0.74, sh * 0.03, w * 0.2, 1, '#3f7a6b', h); hills(g, w, sh * 0.86, sh * 0.02, w * 0.14, 3, '#4b9079', h);
    for (let i = 0; i < 30; i++) { const x = rn() * w, y = sh * (0.78 + rn() * 0.3); rn() < 0.4 ? flower(g, x, y, sh * 0.014, pick2(rn, ['#c9b6ff', '#ffb6e0', '#bff0ff'])) : grass(g, x, y, sh * 0.035, '#6fbf96'); }
    // big trunks (these cast the shadows)
    for (const [fx, tw, by] of [[0.24, 0.05, 0.84], [0.42, 0.035, 0.7], [0.56, 0.06, 0.88], [0.74, 0.04, 0.72], [0.9, 0.07, 0.9]]) {
      const x = w * fx, hw = w * tw * 0.5 + sh * 0.02, y = sh * by;
      g.beginPath(); g.moveTo(x - hw, -10); g.lineTo(x - hw, y - hw); g.quadraticCurveTo(x - hw * 1.2, y, x - hw * 2.2, y + hw * 0.4); g.lineTo(x + hw * 2.2, y + hw * 0.4); g.quadraticCurveTo(x + hw * 1.2, y, x + hw, y - hw); g.lineTo(x + hw, -10); g.closePath();
      g.fillStyle = lg(g, x - hw, 0, x + hw, 0, 0, '#6a4a6e', 0.5, '#8c6688', 1, '#5c3f63'); g.fill();
      g.strokeStyle = 'rgba(40,20,50,.35)'; g.lineWidth = 2; for (let i = 0; i < 5; i++) { const lx = x - hw + (i + 0.5) * hw * 0.4; g.beginPath(); g.moveTo(lx, rn() * 40); g.quadraticCurveTo(lx + (rn() - 0.5) * 16, y * 0.5, lx + (rn() - 0.5) * 8, y - hw); g.stroke(); }
    }
    // owl hole + Glimmer's leaf
    ell(g, w * 0.9, sh * 0.25, sh * 0.055, sh * 0.07, 0, '#2a1a35');
    g.strokeStyle = '#8c6688'; g.lineWidth = sh * 0.016; g.beginPath(); g.moveTo(w * 0.74, sh * 0.5); g.quadraticCurveTo(w * 0.69, sh * 0.5, w * 0.62, sh * 0.53); g.stroke(); ell(g, w * 0.65, sh * 0.525, sh * 0.06, sh * 0.02, -0.15, '#5fae7e');
  },
  over(g, S, t, dt) {
    const d = S.d, { w, h, sh } = S, sc = d.sc; d.lx += (d.tx - d.lx) * Math.min(1, dt * 7); d.ly += (d.ty - d.ly) * Math.min(1, dt * 7);
    const R0 = Math.min(w, sh) * 0.52, X = d.dc.getContext('2d'), T = d.tc.getContext('2d'), DARK = '#0b0725', K = 5;
    X.setTransform(1, 0, 0, 1, 0, 0); X.clearRect(0, 0, d.dc.width, d.dc.height); X.globalCompositeOperation = 'lighter'; X.globalAlpha = 1 / K;
    for (let k = 0; k < K; k++) {
      const a = k / K * TAU + t * 0.7, lx = d.lx + (k ? Math.cos(a) * S.u * 2.2 : 0), ly = d.ly + (k ? Math.sin(a) * S.u * 2.2 : 0);
      T.setTransform(sc, 0, 0, sc, 0, 0); T.globalCompositeOperation = 'source-over'; T.fillStyle = DARK; T.fillRect(0, 0, w, h);
      T.globalCompositeOperation = 'destination-out'; T.fillStyle = rg(T, lx, ly, 0, R0, 0, 'rgba(0,0,0,1)', 0.55, 'rgba(0,0,0,.8)', 1, 'rgba(0,0,0,0)'); T.fillRect(lx - R0, ly - R0, R0 * 2, R0 * 2);
      T.globalCompositeOperation = 'source-over'; T.fillStyle = DARK;
      for (const tr of d.tr) {                     // cast a shadow from the far edges of each trunk
        const P = [[tr.x - tr.hw, -20], [tr.x + tr.hw, -20], [tr.x + tr.hw, tr.by], [tr.x - tr.hw, tr.by]];
        for (let i = 0; i < 4; i++) {
          const A = P[i], B = P[(i + 1) % 4], mx = (A[0] + B[0]) / 2, my = (A[1] + B[1]) / 2, nx = B[1] - A[1], ny = -(B[0] - A[0]);
          if (nx * (lx - mx) + ny * (ly - my) > 0) continue;
          T.beginPath(); T.moveTo(A[0], A[1]); T.lineTo(B[0], B[1]); T.lineTo(B[0] + (B[0] - lx) * 30, B[1] + (B[1] - ly) * 30); T.lineTo(A[0] + (A[0] - lx) * 30, A[1] + (A[1] - ly) * 30); T.closePath(); T.fill();
        }
      }
      X.drawImage(d.tc, 0, 0);
    }
    let nOn = 0;
    for (const L of d.lamps) {                                   // the magic light, held on a lantern, lights it
      if (L.on) { nOn++; continue; }
      L.ch = clamp(L.ch + (d.shrooms >= 3 && dist(d.lx, d.ly, L.x, L.y) < S.u * 7 ? dt * 1.2 : -dt * 0.8), 0, 1);
      if (L.ch >= 1) {
        L.on = 1; L.hint = false; nOn++; setFlag('lamps', flag('lamps') | 1 << L.i); sfx.chime(); Snd.tone(midi([72, 76, 79, 84, 88][L.i]), 1.2, { vol: 0.18 }); FX.burst(L.x, L.y, { n: 22, k: 'spark', c: ['#ffd24d', '#fff7a8', '#ff9fcc'], v: 260, g: 0, s: 13, life: 1 });
        if (d.lamps.every(q => q.on)) { setFlag('forestLit'); d.awake = 1; badge('lamps'); checkMeta(); sfx.secret(); Confetti.explode(w / 2, sh * 0.4, 130, 0.8, S.u / 7, { toward: 0.6 }); tell('The last lantern caught the light. One by one they glowed, and the whole forest lit up, gold and pink! Lantern Hollow will never be dark again.'); }
        Store.save();
      }
    }
    d.litK += ((flag('forestLit') ? 1 : 0) - d.litK) * Math.min(1, dt * 1.2);
    g.save(); g.globalAlpha = Math.max(0.12, 0.88 - nOn * 0.09 - d.litK * 0.3); g.imageSmoothingEnabled = true; g.drawImage(d.dc, 0, 0, w, h); g.restore();
    for (const L of d.lamps) {                                   // the lanterns hang from little hooks and sway
      const q = S.u * 2.6, cap = L.on ? '#c9762b' : '#6a5788';
      g.save(); g.translate(L.x, L.y - q * 2.3); g.rotate(Math.sin(t * 1.3 + L.i * 1.7) * 0.07); g.translate(0, q * 2.3);
      line(g, 0, -q * 2.3, 0, -q * 1.2, S.u * 0.4, cap);
      if (L.on) { g.save(); g.globalCompositeOperation = 'lighter'; glow(g, 0, 0, q * 7, '#ffc24d', 0.5 + Math.sin(t * 3 + L.i) * 0.08); g.restore(); }
      else if (L.ch > 0) { g.beginPath(); g.arc(0, 0, q * 2, -Math.PI / 2, -Math.PI / 2 + TAU * L.ch); g.lineWidth = S.u * 0.8; g.strokeStyle = '#fff3b0'; g.stroke(); }
      rr(g, -q * 0.7, -q * 0.95, q * 1.4, q * 1.9, q * 0.3, L.on ? rg(g, 0, 0, 1, q * 1.2, 0, '#fffbe0', 0.6, '#ffd24d', 1, '#ff9b2f') : 'rgba(170,155,210,.8)');
      g.lineWidth = S.u * 0.35; g.strokeStyle = cap; for (const k of [-0.24, 0.24]) line(g, q * k, -q * 0.95, q * k, q * 0.95);
      rr(g, -q * 0.85, -q * 1.25, q * 1.7, q * 0.36, q * 0.12, cap); rr(g, -q * 0.85, q * 0.9, q * 1.7, q * 0.3, q * 0.12, cap);
      g.restore();
    }
    // things that glow in the dark
    g.save(); g.globalCompositeOperation = 'lighter'; glow(g, d.lx, d.ly, S.u * 9, '#fff3b0', 0.9); g.restore(); star(g, d.lx, d.ly, S.u * 2.2, '#fff', 4, 0.3, t);
    for (const th of S.things) if (th.shroom) { mushroom(g, th.x, th.fy, S.u * 4.4, th.got ? '#ff8ecb' : '#59d8ff', th.got ? 0.25 : 0.4 + Math.sin(t * 3 + th.i) * 0.15); if (th.got) sparkle4(g, th.x, th.fy - S.u * 6, S.u * 1.5, '#fff', t * 2); }
    if (d.glim) {
      const near = d.litK > 0.5 || dist(d.lx, d.ly, d.glim.x, d.glim.y) < R0 * 0.45; d.awake = clamp(d.awake + (near ? dt * 1.2 : -dt * 0.15), 0, 1);
      FRIENDS.glimmer.draw(g, d.glim.x, d.glim.y + S.u * 5, S.u * 10, t, { dim: d.awake < 0.6, sleep: d.awake < 0.6 });
      if (d.awake < 0.6) emoji(g, '💤', d.glim.x + S.u * 5, d.glim.y - S.u * 5 + Math.sin(t * 2) * 3, S.u * 4, 0.9);
    }
    const ox = S.w * 0.9, oy = sh * 0.25;
    if (d.owl) owl(g, ox, oy + S.u * 6, S.u * 12, t);
    else { const far = dist(d.lx, d.ly, ox, oy) > R0 * 0.5 ? 1 : 0.25; if (!blinking(t, 2)) for (const s of [-1, 1]) { g.save(); g.globalCompositeOperation = 'lighter'; glow(g, ox + s * S.u * 1.8, oy, S.u * 3, '#ffd24d', 0.7 * far); g.restore(); circ(g, ox + s * S.u * 1.8, oy, S.u * 1.1, hexA('#ffe680', far)); circ(g, ox + s * S.u * 1.8, oy, S.u * 0.5, hexA('#3a2233', far)); } }
    g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 9; i++) { const a = Math.max(0, Math.sin(t * 1.2 + i * 2.3)); glow(g, w * ((i * 0.37 + 0.1) % 1) + Math.sin(t * 0.7 + i) * 20, sh * (0.15 + (i * 0.23 % 0.6)) + Math.cos(t * 0.9 + i) * 14, S.u * 2.2, '#fff27a', a * 0.8); } g.restore();
  },
};

/* ---------------- 5. THE HONEY RIVER (liquid surface) ---------------- */
Scenes.river = {
  world: 'woods', title: 'The Honey River', icon: '🍯', music: 'woods', hero: { x: 0.12, y: 0.97, s: 0.25 },
  text: () => 'The Honey River was golden and <b>gloopy!</b> Marshmallow boats bobbed up and down. Splash! Buzzy bees zoomed past with teeny tiny buckets.' + (pal('twinkle') ? ' Twinkle dipped his horn in for a taste. Yum!' : ''),
  choices: () => [{ e: '🍄', n: 'Fairy ring', to: 'fairy' }, { e: '🐚', n: 'To the sea', to: 'lagoon' }, { e: '🍪', n: 'Cottage', to: 'cottage' }],
  hints: () => [['💦💦💦', 'Tap the honey to make big splashes!'], ['🍯', 'Catch the floating honey pot!']],
  enter(S) {
    const d = S.d, { w, sh } = S; d.wt = new Water1D(72); d.wt.lim = S.u * 9; d.y0 = sh * 0.6; d.y1 = sh * 0.86; d.n = 0;
    d.surf = x => d.y0 + d.wt.at(x / w);
    d.boats = [0.3, 0.52, 0.86].map((fx, i) => ({ x: w * fx, v: (i % 2 ? -1 : 1) * S.u * 1.5, i }));
    S.add({
      x: w * 0.68, y: d.y0, r: S.u * 5, vis: !has('honey'), hint: true,
      upd(th, dt, t) { th.x += Math.sin(t * 0.5) * S.u * 2 * dt; th.y = d.surf(th.x) - S.u * 2; },
      draw(g, th, t) { const s = S.u * 4.4; g.save(); g.translate(th.x, th.y); g.rotate(Math.sin(t * 2) * 0.12); rr(g, -s * 0.8, -s * 0.9, s * 1.6, s * 1.6, s * 0.5, '#ffb629'); rr(g, -s * 0.9, -s * 1.2, s * 1.8, s * 0.45, s * 0.2, '#b9733a'); rr(g, -s * 0.5, -s * 0.5, s, s * 0.6, s * 0.1, '#fff7d6'); emoji(g, '🐝', 0, -s * 0.2, s * 0.6); g.restore(); },
      tap(th) { th.vis = false; d.wt.splash(th.x / w, -S.u * 3); give('honey', th.x, th.y); tell('{N} scooped up a little pot of <b>golden honey.</b> Mmm! Somebody in the snowy mountains would love this.'); },
    });
    for (let i = 0; i < 4; i++) mover(S, { r: S.u * 3.2, sp: S.u * 14, y0: 0.12, y1: 0.5, loop: 0, draw(g, th, t) { g.save(); g.translate(th.x, th.y); g.rotate(th.loop); th.loop = Math.max(0, th.loop - 0.25); g.scale(th.vx < 0 ? -1 : 1, 1); const s = S.u * 2.6, f = Math.abs(Math.sin(t * 40)); ell(g, -s * 0.2, -s * 0.9, s * 0.8, s * 0.3 + f * s * 0.3, -0.4, 'rgba(255,255,255,.8)'); ell(g, 0, 0, s * 1.1, s * 0.8, 0, '#ffd24d'); g.save(); ell(g, 0, 0, s * 1.1, s * 0.8, 0); g.clip(); g.fillStyle = '#4a2f22'; g.fillRect(-s * 0.5, -s, s * 0.35, s * 2); g.fillRect(s * 0.1, -s, s * 0.35, s * 2); g.restore(); circ(g, s * 0.75, -s * 0.15, s * 0.16, INK); rr(g, -s * 0.5, s * 0.7, s * 0.9, s * 0.7, s * 0.15, '#9fdcff'); g.restore(); }, tap(th) { th.loop = TAU; sfx.zap(); FX.sparkle(th.x, th.y, 6, ['#ffd24d', '#fff']); } });
  },
  tap(S, x, y) {
    const d = S.d; if (y < d.y0 - S.u * 4 || y > d.y1 + S.u * 3) return false;
    d.wt.splash(x / S.w, S.u * 3.2); sfx.splash(); FX.burst(x, d.y0, { n: 12, k: 'dot', c: ['#ffd24d', '#ffb629', '#fff3b0'], v: 380, dir: -Math.PI / 2, spread: 0.7, g: 900, s: 10, life: 1 });
    if (++d.n === 10) badge('splash');
  },
  bg(g, S) {
    const { w, h, sh } = S, rn = RNG(55);
    g.fillStyle = lg(g, 0, 0, 0, sh * 0.6, 0, '#8fd8ff', 0.7, '#e2f7ff', 1, '#fff7d6'); g.fillRect(0, 0, w, h);
    cloud(g, w * 0.25, sh * 0.12, sh * 0.06); cloud(g, w * 0.7, sh * 0.18, sh * 0.07);
    hills(g, w, sh * 0.42, sh * 0.06, w * 0.2, 2, '#c5edb0', h);
    // honeycomb cliff + syrup falls
    const cx = w * 0.9; g.fillStyle = '#ffc93e'; g.beginPath(); g.moveTo(w, sh * 0.1); g.quadraticCurveTo(cx - w * 0.12, sh * 0.16, cx - w * 0.1, sh * 0.62); g.lineTo(w, sh * 0.62); g.closePath(); g.fill();
    g.strokeStyle = '#e59a12'; g.lineWidth = 2; const hs = sh * 0.035; for (let r = 0; r < 16; r++) for (let c = 0; c < 6; c++) { const hx = w - c * hs * 1.75 - (r % 2) * hs * 0.87, hy = sh * 0.14 + r * hs * 0.76; if (hx < cx - w * 0.09 + (hy / sh) * 10) continue; g.beginPath(); for (let i = 0; i < 6; i++) g.lineTo(hx + Math.cos(i * Math.PI / 3 + 0.52) * hs * 0.5, hy + Math.sin(i * Math.PI / 3 + 0.52) * hs * 0.5); g.closePath(); g.stroke(); }
    hills(g, w, sh * 0.56, sh * 0.03, w * 0.13, 0.5, '#a6e08f', h);
    for (let i = 0; i < 7; i++) { const x = w * (0.05 + i * 0.12), y = hillY(x, sh * 0.56, sh * 0.03, w * 0.13, 0.5) + 4, fh = sh * (0.12 + rn() * 0.1); line(g, x, y, x, y - fh, 5, '#5fb85a'); flower(g, x, y - fh, sh * 0.045, pick2(rn, ['#ff8ecb', '#fff', '#ffb6e0', '#d3b8ff'])); ell(g, x + sh * 0.02, y - fh * 0.4, sh * 0.025, sh * 0.01, -0.5, '#6fc45f'); }
  },
  draw(g, S, t, dt) {
    const d = S.d, { w, h, sh } = S, wt = d.wt, n = wt.n;
    wt.step(dt); if (Math.random() < dt * 3) wt.splash(Math.random(), rand(-1, 1) * S.u * 0.6);
    // syrup waterfall
    const fx = w * 0.82, fw = w * 0.05; g.fillStyle = lg(g, fx, 0, fx + fw, 0, 0, '#ffb629', 0.5, '#ffe08a', 1, '#ffb629'); g.beginPath(); g.moveTo(fx, sh * 0.2); g.lineTo(fx + fw, sh * 0.2); g.lineTo(fx + fw * 1.1, d.y0 + 6); g.lineTo(fx - fw * 0.1, d.y0 + 6); g.closePath(); g.fill();
    g.strokeStyle = 'rgba(255,255,255,.6)'; g.lineWidth = 3; for (let i = 0; i < 4; i++) { const yy = sh * 0.2 + ((t * 0.5 + i / 4) % 1) * (d.y0 - sh * 0.2); line(g, fx + fw * (0.2 + i * 0.2), yy, fx + fw * (0.2 + i * 0.2), yy + sh * 0.04); }
    if (Math.random() < dt * 12) { wt.splash((fx + fw / 2) / w, rand(-1, 1) * S.u * 1.2); FX.add({ x: fx + rand(0, fw), y: d.y0, vx: rand(-60, 60), vy: rand(-160, -60), g: 500, max: 0.6, s: rand(5, 9), c: '#fff3b0', k: 'dot', rot: 0, vr: 0, drag: 0.5 }); }
    // the honey
    g.beginPath(); g.moveTo(0, h); for (let i = 0; i < n; i++) g.lineTo(i / (n - 1) * w, d.y0 + wt.h[i] + Math.sin(t * 1.5 + i * 0.5) * S.u * 0.5); g.lineTo(w, h); g.closePath();
    g.fillStyle = lg(g, 0, d.y0 - 20, 0, d.y1, 0, '#ffe27a', 0.15, '#ffc93e', 1, '#e8930f'); g.fill();
    g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = S.u * 0.7; g.beginPath(); for (let i = 0; i < n; i++) g.lineTo(i / (n - 1) * w, d.y0 + wt.h[i] + Math.sin(t * 1.5 + i * 0.5) * S.u * 0.5 + S.u * 0.8); g.stroke();
    g.fillStyle = 'rgba(255,255,255,.25)'; for (let i = 0; i < 9; i++) ell(g, ((i * 0.13 + t * 0.02) % 1) * w, d.y0 + (d.y1 - d.y0) * (0.25 + (i * 0.37 % 0.6)), S.u * 5, S.u * 0.7, 0), g.fill();
    // marshmallow boats
    for (const b of d.boats) {
      b.x += b.v * dt; if (b.x < w * 0.05 || b.x > w * 0.95) b.v *= -1;
      const y = d.surf(b.x), sl = (d.surf(b.x + 14) - d.surf(b.x - 14)) / 28, s = S.u * 5;
      g.save(); g.translate(b.x, y); g.rotate(Math.atan(sl));
      line(g, 0, -s * 0.6, 0, -s * 2.6, 3, '#b9733a'); g.beginPath(); g.moveTo(3, -s * 2.5); g.lineTo(s * 1.3, -s * 1.5); g.lineTo(3, -s * 1); g.closePath(); g.fillStyle = ['#ff8ecb', '#8fd9ff', '#b784ff'][b.i]; g.fill();
      rr(g, -s * 1.2, -s * 0.9, s * 2.4, s * 1.2, s * 0.45, lg(g, 0, -s * 0.9, 0, s * 0.3, 0, '#fff', 1, '#ffe6f2')); eyes(g, s * 0.4, -s * 0.4, s * 0.16, t, b.i); smile(g, 0, -s * 0.2, s * 0.16, 1.5);
      g.restore();
    }
    // near bank
    hills(g, w, d.y1 + S.u * 2, S.u * 1.6, w * 0.11, 1.3, '#8dd678', h); const rn = RNG(9); for (let i = 0; i < 12; i++) { const x = rn() * w, y = d.y1 + S.u * (5 + rn() * 8); rn() < 0.5 ? flower(g, x, y, S.u * 1.5, pick2(rn, ['#fff', '#ff8ecb', '#ffe066'])) : grass(g, x, y, S.u * 3, '#6fc45f'); }
  },
};

/* ---------------- 6. THE FAIRY RING (jelly + a memory song) ---------------- */
Scenes.fairy = {
  world: 'woods', title: 'The Fairy Ring', icon: '🍄', music: 'woods', hero: { x: 0.11, y: 0.96, s: 0.27 },
  text: () => pal('pip') ? 'The jelly mushrooms wobbled hello. Boing, boing! Pip twirled in the middle of the fairy ring, and it sparkled like a <b>rainbow door.</b>'
    : 'A ring of giant jelly mushrooms! Boing! <b>Pip the fairy</b> played a little tune on them. Can {N} play the same tune back?',
  choices: () => [{ e: '🌈', n: 'Rainbow ring', to: 'crossroads' }, { e: '✨', n: 'Dark hollow', to: 'hollow' }, { e: '🍯', n: 'Honey River', to: 'river' }],
  hints: () => [['👀🎵 🍄🍄🍄', 'Watch which mushrooms light up. Then tap them the same way!'], ['🟢👉', 'Poke the wobbly jelly!']],
  enter(S) {
    const d = S.d, { w, sh } = S, COL = ['#ff5fa8', '#ffc93e', '#52d6c4', '#b784ff'];
    d.seq = [0, 1, 2].map(() => (Math.random() * 4) | 0); d.phase = pal('pip') ? 'free' : 'wait'; d.tm = 2.6; d.k = 0; d.inp = []; d.px = w * 0.55; d.py = sh * 0.3; d.ptx = d.px; d.pty = d.py;
    d.m = [[0.36, 0.78], [0.5, 0.66], [0.64, 0.66], [0.78, 0.78]].map(([fx, fy], i) => S.add({
      x: w * fx, y: sh * fy - S.u * 7, by: sh * fy, r: S.u * 8, sq: 0, sv: 0, lit: 0, hint: true,
      upd(th, dt) { th.sv += (-th.sq * 220 - th.sv * 9) * dt; th.sq += th.sv * dt; th.lit = Math.max(0, th.lit - dt * 1.6); },
      draw(g, th) { g.save(); g.translate(th.x, th.by); g.scale(1 + th.sq * 0.6, 1 - th.sq); mushroom(g, 0, 0, S.u * 11, COL[i], th.lit * 0.9); g.restore(); },
      tap(th) {
        th.sv = 5; th.lit = 1; sfx.note(i * 2); FX.sparkle(th.x, th.y - S.u * 6, 6, [COL[i], '#fff']);
        if (d.phase !== 'listen') return;
        d.inp.push(i);
        if (d.seq[d.inp.length - 1] !== i) { d.inp = []; d.phase = 'wait'; d.tm = 1.4; setTimeout(() => sfx.no(), 250); return; }
        if (d.inp.length === 3) {
          d.phase = 'free'; badge('song'); Confetti.explode(w * 0.57, sh * 0.5, 90, 0.6, S.u / 7);
          setTimeout(() => { if (App.S !== S) return; befriend('pip', d.px, d.py); tell('“You played my song!” sang Pip, spinning with joy. “Let’s be friends forever!” Now <b>Pip the fairy</b> flies with {N}.'); }, 500);
        }
      },
    }));
    d.blob = new Blob(26);
    S.add({
      x: w * 0.9, y: sh * 0.86, r: S.u * 8,
      upd() { d.blob.step(App.dt); if (Math.random() < 0.01) d.blob.squish(0.02); },
      draw(g, th, t) {
        const r = S.u * 7.5; ell(g, th.x, th.y + r * 0.85, r * 1.1, r * 0.2, 0, 'rgba(20,0,40,.25)');
        d.blob.path(g, th.x, th.y, r * 1.08, r * 0.92); g.fillStyle = rg(g, th.x - r * 0.3, th.y - r * 0.4, r * 0.1, r * 1.4, 0, '#e8ffd9', 0.5, '#8ef0a7', 1, '#3fc47a'); g.fill(); g.lineWidth = 2; g.strokeStyle = 'rgba(255,255,255,.7)'; g.stroke();
        ell(g, th.x - r * 0.35, th.y - r * 0.45, r * 0.22, r * 0.12, -0.5, 'rgba(255,255,255,.7)');
        g.save(); g.translate(th.x, th.y); eyes(g, r * 0.3, -r * 0.05, r * 0.15, t, 4); blush(g, r * 0.5, r * 0.18, r * 0.13); smile(g, 0, r * 0.2, r * 0.14, 1.6); g.restore();
      },
      tap(th, x, y) { d.blob.poke(Math.atan2(y - th.y, x - th.x), 0.16); d.blob.squish(0.05); sfx.boing(); FX.burst(x, y, { n: 6, k: 'dot', c: ['#8ef0a7', '#e8ffd9'], v: 200, s: 8 }); },
    });
  },
  bg(g, S) {
    const { w, h, sh } = S, rn = RNG(66);
    g.fillStyle = lg(g, 0, 0, 0, sh * 0.8, 0, '#3b2a7a', 0.5, '#8a4fa8', 1, '#ff9fc8'); g.fillRect(0, 0, w, h);
    starsBg(g, w, sh * 0.5, 90, rn, 1.8); circ(g, w * 0.2, sh * 0.18, sh * 0.07, '#fff7e0'); circ(g, w * 0.225, sh * 0.165, sh * 0.06, '#59378f');
    for (let i = 0; i < 8; i++) pine(g, rn() * w, sh * (0.62 + rn() * 0.04), sh * (0.3 + rn() * 0.2), '#3d2f7c', '#4b3b92');
    hills(g, w, sh * 0.62, sh * 0.03, w * 0.18, 1, '#4f8f7a', h); hills(g, w, sh * 0.8, sh * 0.02, w * 0.15, 2.4, '#5aa886', h);
    ell(g, w * 0.57, sh * 0.83, w * 0.3, sh * 0.1, 0, 'rgba(255,255,255,.13)');
    for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; mushroom(g, w * 0.57 + Math.cos(a) * w * 0.3, sh * 0.83 + Math.sin(a) * sh * 0.1, sh * 0.02, pick2(rn, ['#ff8ecb', '#ffe066', '#bff0ff'])); }
    // tiny fairy houses
    for (const [fx, fy, c] of [[0.24, 0.6, '#ff8ecb'], [0.9, 0.56, '#8fd9ff'], [0.7, 0.5, '#ffe066']]) { mushroom(g, w * fx, sh * fy, sh * 0.08, c); rr(g, w * fx - sh * 0.012, sh * fy - sh * 0.035, sh * 0.024, sh * 0.035, sh * 0.012, '#8a4f24'); circ(g, w * fx + sh * 0.006, sh * fy - sh * 0.016, 1.6, '#ffd24d'); g.save(); g.globalCompositeOperation = 'lighter'; glow(g, w * fx, sh * fy - sh * 0.06, sh * 0.05, '#fff3a6', 0.5); g.restore(); }
    for (let i = 0; i < 30; i++) { const x = rn() * w, y = sh * (0.84 + rn() * 0.3); rn() < 0.5 ? flower(g, x, y, sh * 0.014, pick2(rn, ['#c9b6ff', '#ffb6e0', '#bff0ff'])) : grass(g, x, y, sh * 0.03, '#7fd0a2'); }
  },
  draw(g, S, t, dt) {
    const d = S.d, { w, sh } = S;
    // the rainbow door in the middle of the ring
    g.save(); g.globalCompositeOperation = 'lighter'; RAINBOW.forEach((c, i) => { g.beginPath(); g.ellipse(w * 0.57, sh * 0.83, w * (0.1 + i * 0.012) * (1 + Math.sin(t * 2 + i) * 0.04), sh * (0.03 + i * 0.005), 0, 0, TAU); g.lineWidth = 3; g.strokeStyle = hexA(c, 0.55); g.stroke(); }); glow(g, w * 0.57, sh * 0.8, sh * 0.2, '#ffd1f0', 0.35 + Math.sin(t * 2) * 0.1);
    for (let i = 0; i < 8; i++) glow(g, w * ((i * 0.29 + 0.07) % 1) + Math.sin(t * 0.8 + i) * 18, sh * (0.2 + (i * 0.17 % 0.5)) + Math.cos(t + i) * 12, S.u * 2, '#fff27a', Math.max(0, Math.sin(t * 1.3 + i * 2)) * 0.8);
    g.restore();
    if (pal('pip')) return;
    // Pip plays her tune
    d.tm -= dt;
    if (d.phase === 'wait') { d.ptx = w * 0.57; d.pty = sh * 0.3; if (d.tm <= 0) { d.phase = 'demo'; d.k = 0; d.tm = 0.2; } }
    else if (d.phase === 'demo' && d.tm <= 0) {
      if (d.k < 3) { const m = d.m[d.seq[d.k]]; m.sv = 5; m.lit = 1.3; sfx.note(d.seq[d.k] * 2); d.ptx = m.x; d.pty = m.y - S.u * 16; FX.sparkle(m.x, m.y - S.u * 6, 6); d.k++; d.tm = 0.8; }
      else { d.phase = 'listen'; d.inp = []; d.tm = 9; d.ptx = w * 0.57; d.pty = sh * 0.3; }
    } else if (d.phase === 'listen' && d.tm <= 0 && !d.inp.length) { d.phase = 'wait'; d.tm = 0.5; }
    d.px += (d.ptx - d.px) * Math.min(1, dt * 6); d.py += (d.pty - d.py) * Math.min(1, dt * 6);
  },
  over(g, S, t) {
    const d = S.d; if (pal('pip') || d.phase === 'free') return;
    FRIENDS.pip.draw(g, d.px, d.py + Math.sin(t * 3) * S.u + S.u * 6, S.u * 12, t, { happy: d.phase === 'demo' });
    if (d.phase === 'listen') emoji(g, '👂', d.px + S.u * 8, d.py - S.u * 4, S.u * 5);
    if (d.phase === 'demo') emoji(g, '🎵', d.px + S.u * 7, d.py - S.u * 5 + Math.sin(t * 6) * 3, S.u * 4.5);
  },
};
