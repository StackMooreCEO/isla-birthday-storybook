/* =====================================================================
   EXTRA PLAY ON EVERY PAGE
   toys to pick up and throw · hiding monsters · action moments
   (each page's `toys` function runs when the page opens)
===================================================================== */
const moreHints = (id, extra) => { const h0 = Scenes[id].hints; Scenes[id].hints = S => (h0 ? h0(S) : []).concat(extra); };
const flyHome = m => { m.x = m.hx; m.vx = m.vy = 0; if (m.kind === 'snowball') { m.y = m.floor - m.r; m.vr = 0; m.grow = 0; } else m.y = -m.r * 3; };   // a toy drops back in from the top (a snowball puffs up on the ground instead)

/* ---- 1. the birthday room: letter blocks and a bouncy ball ---- */
Scenes.room.toys = S => {
  const C = ['#7fe0ff', '#ffc93e', '#b784ff', '#8ef0a7', '#ff8f4f', '#ff5fa8'];
  [...NAME.toUpperCase()].slice(0, 6).forEach((ch, i) => addToy(S, { kind: 'block', ch, col: C[i % 6], fx: 0.3 + i * 0.058, fy: 0.62, r: S.u * 3.5, bounce: 0.22 }));
  addToy(S, { kind: 'ball', col: '#ff5fa8', fx: 0.74, fy: 0.5, r: S.u * 4.2, bounce: 0.8 });
};
moreHints('room', [['🧱✋', 'Pick up the letter blocks and stack them!']]);

/* ---- 2. gumdrop path: flowers the butterflies follow, and a grumpy stump ---- */
Scenes.woods.toys = S => {
  addToy(S, { kind: 'flower', col: '#ff8ecb', fx: 0.86, fy: 0.8, r: S.u * 3.6, bounce: 0.2 }); addToy(S, { kind: 'flower', col: '#ffe066', fx: 0.93, fy: 0.8, r: S.u * 3.6, bounce: 0.2 });
  addToy(S, { kind: 'apple', fx: 0.8, fy: 0.5, r: S.u * 3.4, bounce: 0.5 });
  for (const b of S.things.filter(q => q.spin !== undefined && q.col && !q.toy)) {            // butterflies love a flower
    const u0 = b.upd; b.upd = (me, dt, t) => { u0(me, dt, t); const D = App.drag; if (D && D.th.kind === 'flower') { me.x += (D.th.x + Math.cos(t * 2 + me.seed) * S.u * 7 - me.x) * dt * 2.4; me.y += (D.th.y - S.u * 8 + Math.sin(t * 3 + me.seed) * S.u * 3 - me.y) * dt * 2.4; } };
  }
  lurker(S, 0.92, 0.6, 5, 'stump', 'stump');
};
moreHints('woods', [['🌸✋🦋', 'Carry a flower around. The butterflies will follow it!'], ['👀🌳', 'That tree stump has eyes. Do you dare to tap it?']]);

/* ---- 3. cookie cottage: stick candy on the house ---- */
Scenes.cottage.toys = S => {
  const { w, sh } = S, deco = (R.flags.deco = R.flags.deco || []);
  S.things.unshift({
    x: w * 0.62, y: sh * 0.47, r: sh * 0.23,
    draw(g) { for (const d of deco) { g.save(); g.translate(w * d[0], sh * d[1]); g.lineJoin = g.lineCap = 'round'; TOY_ART[d[2]](g, S.u * 3.1, { col: d[3] }); g.restore(); } },
    accept(toy) {
      if (!toy.candy || deco.length >= 14) return false;
      deco.push([toy.x / w, toy.y / sh, toy.kind, toy.col]); sfx.chime(); FX.sparkle(toy.x, toy.y, 12); flyHome(toy);
      if (deco.length >= 4 && !has('cookie')) { give('cookie', toy.x, toy.y); tell('Yum! The cookie house was covered in candy. It looked good enough to eat! Mama Bear gave {N} a <b>Candy Cottage Cookie</b> to say thank you.'); }
      Store.save();
    },
  });
  [['gumdrop', '#b784ff'], ['lolly', '#7fe0ff'], ['cane', '#ffffff'], ['heart', '#ff5fa8'], ['gumdrop', '#52d6c4']].forEach(([kind, col], i) => addToy(S, { kind, col, candy: 1, fx: 0.8 + (i % 3) * 0.06, fy: 0.7 + (i > 2 ? 0.1 : 0), r: S.u * 3.2, bounce: 0.3 }));
};
moreHints('cottage', [['🍭✋🏠', 'Pick up the candy and stick it on the cookie house!']]);

/* ---- 5. honey river: apples that float ---- */
Scenes.river.toys = S => {
  const d = S.d, splash = m => { d.wt.splash(m.x / S.w, S.u * 3.4); sfx.splash(); FX.burst(m.x, d.y0, { n: 10, k: 'dot', c: ['#ffd24d', '#ffb629', '#fff3b0'], v: 320, dir: -Math.PI / 2, spread: 0.7, g: 900, s: 9, life: 0.9 }); };
  for (let i = 0; i < 3; i++) addToy(S, { kind: i === 2 ? 'ball' : 'apple', col: '#7fe0ff', fx: 0.5 + i * 0.1, fy: 0.9, r: S.u * 3.4, bounce: 0.3, floor: S.sh * 0.97, water: (x, y) => y < d.y1 ? d.surf(x) : null, onSplash: splash });
};
moreHints('river', [['🍎✋💦', 'Drop an apple in the honey. Plop! It floats!']]);

/* ---- 6. fairy ring: feed berries to the jelly ---- */
Scenes.fairy.toys = S => {
  const jelly = S.things.find(q => q.x === S.w * 0.9 && q.y === S.sh * 0.86);
  if (jelly) jelly.accept = toy => { if (toy.kind !== 'berry') return false; S.d.blob.squish(0.16); sfx.boing(); sfx.giggle(); FX.hearts(jelly.x, jelly.y - S.u * 8, 6); flyHome(toy); };
  addToy(S, { kind: 'berry', fx: 0.7, fy: 0.9, r: S.u * 3, bounce: 0.3 }); addToy(S, { kind: 'berry', col: '#ff5fa8', fx: 0.76, fy: 0.9, r: S.u * 3, bounce: 0.3 });
};
moreHints('fairy', [['🍇✋🟢', 'Feed a berry to the wobbly jelly!']]);

/* ---- 7. snowflake bridge: snowballs to throw ---- */
Scenes.bridge.toys = S => { for (let i = 0; i < 3; i++) addToy(S, { kind: 'snowball', fx: 0.5 + i * 0.09, fy: 0.9, r: S.u * 3.4, bounce: 0.15, onBounce: splatty(S) }); };
moreHints('bridge', [['⚪✋💥', 'Pick up a snowball and throw it. Splat!']]);

/* ---- 8. ice palace: gems for the princess, and somebody behind the curtain ---- */
Scenes.palace.toys = S => {
  const d = S.d, pr = S.things.find(q => q.x === S.w * 0.66 && q.y === S.sh * 0.6);
  if (pr) pr.accept = toy => { if (toy.kind !== 'gem') return false; d.spin = 1; sfx.chime(); FX.hearts(pr.x, pr.y - S.u * 12, 8); say(pr.x, pr.y - S.u * 18, '💎💖', '@princess Oh, how sparkly! Thank you!', true); flyHome(toy); };
  ['#7fe0ff', '#ff8ecb', '#ffe066'].forEach((col, i) => addToy(S, { kind: 'gem', col, fx: 0.42 + i * 0.07, fy: 0.6, r: S.u * 3, bounce: 0.35, onBounce: (m, sp) => Snd.tone(midi(88 + i * 4), 0.4, { vol: Math.min(0.15, sp / (S.u * 900)) }) }));
  lurker(S, 0.955, 0.4, 4.6, 'ghost', 'curtain', { takes: 'gem', want: '👻 💎❓', line: 'Somebody shy peeped out, then hid again! Maybe he would come out for something sparkly.' });
};
moreHints('palace', [['💎✋👸', 'Give a sparkly gem to the princess!']]);

/* ---- 9. mirror pond: build a snowman … then, with a strong friend's help, carry him onto the ice to skate ---- */
function addSnowman(S, x0, y0) {
  const d = S.d, u = S.u, s = u * 6; let n = flag('snowmanBuilt') ? 3 : 0, skate = !!flag('snowmanSkate'), ang = 2.4, spin = 0, drip = 0;
  const R3s = [1.1, 0.8, 0.6], Y3 = [-s * 0.9, -s * 2.3, -s * 3.3];                 // three snowballs, measured up from his foot
  S.add({
    x: x0, y: y0, r: u * 9, j: 0, grab: n >= 3 && !skate, dir: 1,
    upd(me, dt) {
      me.j = Math.max(0, me.j - dt * 2); spin = Math.max(0, spin - dt * 1.3); S.away = me.held ? { crumb: 1 } : null;   // while he is being carried, Crumb is over here helping
      if (skate) {
        ang += dt * 0.55; const px = d.cx + Math.cos(ang) * d.rx * 0.66, py = d.cy + Math.sin(ang) * d.ry * 0.5; me.x = px; me.y = py - s * 1.9; me.dir = Math.sin(ang) > 0 ? -1 : 1;
        drip -= dt; if (drip <= 0) { drip = 0.26; const [rx, ry] = d.toRp(px, py); d.rp.drop(rx, ry, 2, 90); }
      } else if (!me.held && n >= 3) { const k = Math.min(1, dt * 6); me.x += (x0 - me.x) * k; me.y += (y0 - me.y) * k; }
    },
    accept(toy, me) {
      if (toy.kind !== 'snowball' || n >= 3) return false; n++; toy.dead = true; me.j = 1; sfx.note(n * 2); FX.burst(x0, y0, { n: 12, k: 'dot', c: ['#fff'], v: 220, s: 9 });
      if (n === 3) { setFlag('snowmanBuilt'); me.grab = true; sfx.giggle(); give('snowman', x0, y0 - s * 2); tell('One, two, three snowballs! The snowman blinked, wiggled his carrot nose and tipped his hat. {N} made a <b>Snowman Buddy!</b> He looked at the shiny pond. He wants to skate!'); }
    },
    onGrab(me) {                                                 // he is far too heavy for one…
      if (pal('crumb')) { sfx.boing(); return; }
      App.drag = null; me.held = false; me.j = 1; sfx.no();
      say(me.x, me.y - s * 2.4, '⛄🧊 🧸❓', 'The snowman wants to skate on the pond, but he is too heavy to lift! A big strong bear cub could help.', true);
    },
    onDrop(me) {
      if (![0, s, s * 1.9].some(k => d.inPond(me.x, me.y + k))) { sfx.tap(); return; }                  // not on the pond: he slides back to his spot
      skate = true; me.grab = false; setFlag('snowmanSkate'); ang = Math.atan2((me.y + s * 1.9 - d.cy) / (d.ry * 0.5), (me.x - d.cx) / (d.rx * 0.66));
      spin = 1; sfx.secret(); sfx.splash(); Confetti.explode(me.x, me.y, 110, 0.7, u / 7, { toward: 0.6 }); FX.hearts(me.x, me.y - s * 2, 10); badge('skater'); checkMeta();
      tell('Heave ho! Crumb gave a great big bear hug, and together they lifted the snowman onto the ice. Wheee! Round and round he skated. Now he can skate on the Mirror Pond for ever and ever!'); Store.save();
    },
    tap(me) {
      me.j = 1;
      if (n < 3) { sfx.tap(); say(x0, y0 - s * 2, '⚪⚪⚪➡️⛄', 'Bring three snowballs over here to build a snowman!', true); return; }
      sfx.giggle(); FX.burst(me.x, me.y, { n: 10, k: 'dot', c: ['#fff'], v: 220, s: 9 });
      if (skate) { spin = 1; FX.hearts(me.x, me.y - s * 2, 6); const [rx, ry] = d.toRp(me.x, me.y + s * 1.9); d.rp.drop(rx, ry, 5, 260); }
      else say(me.x, me.y - s * 2.4, '⛄✋➡️🧊', 'Heave ho! Carry the snowman onto the pond!', true);
    },
    draw(g, me, t) {
      const bx = me.x + Math.sin(t * 30) * me.j * 4, by = me.y + s * 1.9 - (me.held ? u * 2 : 0);
      if (n < 3) for (let i = n; i < 3; i++) { g.setLineDash([u, u * 1.2]); g.beginPath(); g.arc(bx, by + Y3[i], s * R3s[i], 0, TAU); g.lineWidth = 2.5; g.strokeStyle = 'rgba(90,120,190,.55)'; g.stroke(); g.setLineDash([]); }
      if (n >= 3) ell(g, bx, me.y + s * 1.9 + u * 0.4, s * 1.2, s * 0.26, 0, 'rgba(60,90,150,.22)');
      if (me.held) FRIENDS.crumb.draw(g, bx - s * 1.75, me.y + s * 2.1, u * 17, t, { happy: true });   // Crumb, lifting
      g.save(); g.translate(bx, by); if (n >= 3) { g.rotate(skate ? Math.sin(t * 2.2) * 0.07 : me.held ? Math.sin(t * 9) * 0.04 : 0); g.scale((spin > 0 ? Math.cos(spin * TAU * 2) : 1) * me.dir, 1); }
      if (skate) for (const k of [-1, 1]) { line(g, k * s * 0.55 - s * 0.32, -s * 0.02, k * s * 0.55 + s * 0.4, -s * 0.02, u * 0.5, '#dfe9f5'); line(g, k * s * 0.55, -s * 0.02, k * s * 0.55, -s * 0.2, u * 0.4, '#b9c8dc'); }
      for (let i = 0; i < n; i++) circ(g, 0, Y3[i], s * R3s[i], rg(g, -s * 0.3, Y3[i] - s * 0.3, 1, s * 1.3, 0, '#fff', 0.7, '#f1f8ff', 1, '#c5dcf5'));
      if (n >= 3) {
        g.save(); g.translate(0, -s * 3.35); eyes(g, s * 0.22, 0, s * 0.1, t, 6, me.j > 0 || skate); smile(g, 0, s * 0.22, s * 0.16, 1.6);
        g.beginPath(); g.moveTo(0, s * 0.02); g.lineTo(s * 0.5, s * 0.12); g.lineTo(0, s * 0.2); g.closePath(); g.fillStyle = '#ff9b2f'; g.fill(); rr(g, -s * 0.45, -s * 1.05, s * 0.9, s * 0.6, 3, '#5b4fa8'); rr(g, -s * 0.7, -s * 0.52, s * 1.4, s * 0.14, 3, '#5b4fa8'); g.restore();
        rr(g, -s * 0.8, -s * 2.95, s * 1.6, s * 0.3, s * 0.15, '#ff4f6e'); if (skate) { g.beginPath(); g.moveTo(-s * 0.7, -s * 2.8); g.quadraticCurveTo(-s * 1.4, -s * (2.7 + Math.sin(t * 6) * 0.15), -s * 1.9, -s * (2.5 + Math.sin(t * 6 + 1) * 0.2)); g.lineWidth = s * 0.26; g.strokeStyle = '#ff4f6e'; g.stroke(); }
        circ(g, 0, -s * 2.1, s * 0.09, INK); circ(g, 0, -s * 1.6, s * 0.09, INK);
      }
      g.restore();
    },
  });
}
Scenes.lake.toys = S => { if (flag('snowmanBuilt')) return; [5.2, 4, 3].forEach((r, i) => addToy(S, { kind: 'snowball', fx: 0.36 + i * 0.07, fy: 0.9, r: S.u * r, bounce: 0.15 })); };
Scenes.lake.hints = () => [pal('twinkle') ? ['💧👆', 'Draw on the water with your finger!'] : ['🐳🐳🐳', 'Tap the narwhal three times when he pops up!'],
  flag('snowmanSkate') ? ['⛄👆🌀', 'Tap the skating snowman to make him spin!'] : !flag('snowmanBuilt') ? ['⚪⚪⚪➡️⛄', 'Carry the three snowballs to the dotted circles to build a snowman!']
    : pal('crumb') ? ['⛄✋🧊', 'We are strong enough now! Carry the snowman onto the pond.'] : ['⛄🧸❓', 'The snowman is too heavy to lift. A gingerbread bear cub from the woods could help!']];
{ const t0 = Scenes.lake.text; Scenes.lake.text = S => t0(S) + (flag('snowmanSkate') ? ' The snowman skated round and round on the ice, as happy as can be.' : ''); }

/* ---- 10. aurora peak: snowballs, and something big in the snow ---- */
Scenes.peak.toys = S => {
  const d = S.d;
  S.add({ x: d.mx, y: d.my - S.u * 2, r: S.u * 10, accept(toy) { if (toy.kind !== 'snowball') return false; if (d.fl) { d.fl.st = 1; d.fl.tm = 2.6; } sfx.giggle(); FX.burst(d.mx, d.my - S.u * 4, { n: 14, k: 'dot', c: ['#fff'], v: 240, s: 9 }); flyHome(toy); } });
  for (let i = 0; i < 2; i++) addToy(S, { kind: 'snowball', fx: 0.46 + i * 0.07, fy: 0.9, r: S.u * 3.4, bounce: 0.15, onBounce: splatty(S) });
  lurker(S, 0.4, 0.71, 5.2, 'yeti', 'snow', { takes: 'snowball', want: '👀 ⚪❓', line: 'Somebody shy peeped out of the snow, then hid again! Maybe he wants to play snowballs.' });
};
moreHints('peak', [['⚪✋🐲', 'Toss a snowball at the dragon’s hiding place!']]);

/* ---- 11. crystal cavern: chiming shards, and a sleepy bat ---- */
Scenes.cavern.toys = S => {
  ['#ff8ecb', '#7fe0ff', '#ffe066'].forEach((col, i) => addToy(S, { kind: 'shard', col, fx: 0.56 + i * 0.08, fy: 0.8, r: S.u * 2.8, bounce: 0.5, onBounce: (m, sp) => { Snd.tone(midi(84 + i * 3), 0.7, { vol: Math.min(0.2, sp / (S.u * 700)) }); FX.sparkle(m.x, m.y, 4, [col, '#fff']); } }));
  lurker(S, 0.2, 0.2, 4.6, 'bat', 'bat');
};
moreHints('cavern', [['💎✋🔔', 'Drop the little crystals. They ring like bells!'], ['🦇👀', 'Something is hanging upside down up there…']]);

/* ---- 12. moon meadow: slow-motion rocks, a rocket to launch, and a crater with eyes ---- */
Scenes.moon.toys = S => {
  const { w, sh } = S, u = S.u, d = S.d, crater = S.things.find(q => q.x === w * 0.64 && q.y === sh * 0.66);
  if (crater) crater.accept = toy => { if (toy.kind !== 'rock') return false; crater.tap(crater); flyHome(toy); };
  for (let i = 0; i < 3; i++) addToy(S, { kind: 'rock', fx: 0.44 + i * 0.07, fy: 0.9, r: u * (3 + i * 0.5), grav: u * 48, bounce: 0.62, drag: 0.05 });
  const x0 = w * 0.27, y0 = sh * 0.72, T = 6.2;
  S.add({
    x: x0, y: y0 - sh * 0.15, r: u * 9, st: 0, tm: 0, px: x0, py: y0, ang: -0.08, hint: !G.album.badges.launch,
    upd(me, dt) {
      if (!me.st) return; me.tm += dt; const k = me.tm;
      if (k < 0.9) { App.shake = Math.max(App.shake, 7); me.px = x0 + rand(-1, 1) * u * 0.4; if (Math.random() < 0.7) FX.burst(x0, y0, { n: 2, k: 'smoke', c: ['#fff', '#e9e4f0'], v: 160, g: -30, s: 14, life: 1 }); }
      else {
        const q = Math.min(1, (k - 0.9) / T), a = TAU * (q < 0.5 ? 2 * q * q : 1 - Math.pow(-2 * q + 2, 2) / 2), nx = x0 + w * 0.3 * Math.sin(a), ny = y0 - sh * 0.3 * (1 - Math.cos(a));
        const dx = nx - me.px, dy = ny - me.py; if (Math.hypot(dx, dy) > 0.5) { let ta = Math.atan2(dy, dx) + Math.PI / 2; if (q > 0.93) ta = -0.08; let da = ta - me.ang; while (da > Math.PI) da -= TAU; while (da < -Math.PI) da += TAU; me.ang += da * Math.min(1, dt * 7); }
        me.px = nx; me.py = ny;
        const bx = me.px - Math.sin(me.ang) * -sh * 0.02, byy = me.py + Math.cos(me.ang) * sh * 0.02;
        for (let i = 0; i < 3; i++) FX.add({ x: bx + rand(-6, 6), y: byy + rand(-6, 6), vx: Math.sin(me.ang) * -rand(120, 320), vy: Math.cos(me.ang) * rand(120, 320), g: 0, max: rand(0.3, 0.7), s: rand(8, 18), c: pick(['#fff7a8', '#ffc93e', '#ff8f4f', '#ff5fa8']), k: 'spark', rot: rand(TAU), vr: 4, drag: 1.5 });
        if (Math.random() < 0.25) Snd.noise(0.25, { f: 500, fto: 200, vol: 0.14 });
        if (q >= 1) { me.st = 0; me.px = x0; me.py = y0; me.ang = -0.08; App.shake = 10; sfx.boing(); FX.burst(x0, y0, { n: 14, k: 'smoke', c: ['#fff', '#e9e4f0'], v: 200, g: -20, s: 14, life: 1.1 }); }
      }
      me.x = me.px; me.y = me.py - sh * 0.15;
    },
    draw(g, me) { if (me.st && me.tm > 0.9) { g.save(); g.globalCompositeOperation = 'lighter'; glow(g, me.px + Math.sin(me.ang) * -sh * 0.03, me.py + Math.cos(me.ang) * sh * 0.03, sh * 0.12, '#ffb347', 0.8); g.restore(); } rocketArt(g, me.px, me.py, sh * 0.3, me.ang); },
    tap(me) { if (me.st) return; me.st = 1; me.tm = 0; me.hint = false; badge('launch'); sfx.whoosh(); Snd.noise(1.6, { f: 300, fto: 1400, vol: 0.4, att: 0.4 }); Snd.tone(60, 1.6, { type: 'sawtooth', vol: 0.2, to: 160 }); App.punch = 0.05; Voice.say('Three! Two! One! Blast off!', true); },
  });
  lurker(S, 0.52, 0.76, 4.6, 'alien', 'crater', { ready: () => has('cheese'), want: '👽 🧀❓', line: 'A shy little alien peeped out, then hid again! Maybe he is hungry for moon cheese.' });
};
moreHints('moon', [['🚀👆', 'Tap the rocket for a blast off!'], ['🌑✋', 'Throw a moon rock. It floats sooo slowly!']]);

/* ---- 13. fluffernova: puffballs that bounce forever ---- */
Scenes.fluff.toys = S => { ['#7fe0ff', '#ffe066', '#8ef0a7'].forEach((col, i) => addToy(S, { kind: 'puff', col, fx: 0.5 + i * 0.12, fy: 0.5, r: S.u * 3.6, grav: S.u * 80, bounce: 0.86, drag: 0.05, onBounce: (m, sp) => Snd.tone(300 + i * 90, 0.12, { vol: Math.min(0.14, sp / (S.u * 500)), to: 500 + i * 90 }) })); };
moreHints('fluff', [['☁️✋', 'Throw a puffball. Boing, boing, boing!']]);

/* ---- 15. comet ride: ASTEROIDS! smash them before they whizz past ---- */
Scenes.comet.toys = S => {
  const { w, sh } = S, u = S.u, d = S.d; d.ast = 0;
  S.add({
    x: -9999, y: -9999, r: 1, tm: 2,
    upd(me, dt) {
      me.tm -= dt; if (me.tm > 0) return; me.tm = rand(1.0, 2.0);
      const R = u * rand(5.5, 9), seed = rand(9);
      S.add({
        x: w + R * 2, y: sh * rand(0.16, 0.86), r: R, v: w * rand(0.18, 0.34), rot: rand(TAU), vr: rand(-2.5, 2.5), hint: d.ast < 2,
        upd(th, dt2) { th.x -= th.v * dt2; th.rot += th.vr * dt2; if (th.x < -R * 3) th.dead = true; if (Math.random() < 0.5) FX.add({ x: th.x + R * 0.7, y: th.y + rand(-R, R) * 0.5, vx: rand(60, 160), vy: rand(-20, 20), g: 0, max: 0.5, s: rand(6, 12), c: pick(['#ff8f4f', '#ffc93e', '#fff7a8']), k: 'spark', rot: rand(TAU), vr: 3, drag: 1 }); },
        draw(g, th) {
          g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = lg(g, th.x, 0, th.x + R * 5, 0, 0, 'rgba(255,150,70,.7)', 1, 'rgba(255,150,70,0)'); g.beginPath(); g.moveTo(th.x, th.y - R * 0.8); g.lineTo(th.x + R * 5, th.y); g.lineTo(th.x, th.y + R * 0.8); g.closePath(); g.fill(); g.restore();
          g.save(); g.translate(th.x, th.y); g.rotate(th.rot); g.beginPath(); for (let i = 0; i < 11; i++) { const a = i / 11 * TAU, q = R * (0.8 + 0.22 * Math.sin(i * 2.3 + seed)); g.lineTo(Math.cos(a) * q, Math.sin(a) * q); } g.closePath();
          g.fillStyle = rg(g, -R * 0.3, -R * 0.3, R * 0.05, R * 1.2, 0, '#d9c9f0', 0.5, '#8f7fb8', 1, '#4a3f78'); g.fill(); ell(g, R * 0.25, R * 0.1, R * 0.24, R * 0.16, 0, 'rgba(50,40,100,.4)'); ell(g, -R * 0.3, -R * 0.25, R * 0.16, R * 0.1, 0, 'rgba(50,40,100,.4)'); ell(g, -R * 0.1, R * 0.4, R * 0.12, R * 0.08, 0, 'rgba(50,40,100,.4)'); g.restore();
        },
        tap(th) {
          th.dead = true; App.shake = 14; App.punch = 0.04; Snd.noise(0.5, { f: 900, fto: 90, vol: 0.5 }); Snd.tone(120, 0.4, { vol: 0.3, to: 40 });
          FX.burst(th.x, th.y, { n: 26, k: 'spark', c: ['#fff7a8', '#ffc93e', '#ff8f4f', '#fff'], v: 480, g: 0, s: 16, life: 0.9 }); FX.ring(th.x, th.y, '#ffc93e', R * 3);
          Confetti.explode(th.x, th.y, 22, 0.55, u / 7, { ball: 1, toward: 0.45, big: 1.4, cols: ['#8f7fb8', '#d9c9f0', '#4a3f78', '#ff8f4f'] });
          if (++d.ast === 6) { badge('smash'); tell('Ka-boom! Six space rocks smashed to sparkles! {N} is an <b>Asteroid Smasher!</b>'); }
        },
      });
    },
  });
};
moreHints('comet', [['☄️👆💥', 'Asteroids! Tap the space rocks to smash them!']]);

/* ---- 17. rainbow crossroads: a super-bouncy ball and stars ---- */
Scenes.crossroads.toys = S => { addToy(S, { kind: 'ball', col: '#b784ff', fx: 0.5, fy: 0.5, r: S.u * 4, bounce: 0.88, drag: 0.03 }); for (let i = 0; i < 2; i++) addToy(S, { kind: 'star', fx: 0.4 + i * 0.2, fy: 0.6, r: S.u * 3, bounce: 0.6, onBounce: (m, sp) => Snd.tone(midi(84 + i * 5), 0.4, { vol: Math.min(0.15, sp / (S.u * 800)) }) }); };

/* ---- 18. mermaid lagoon: slow-sinking sea toys, and a toothy surprise ---- */
Scenes.lagoon.toys = S => {
  const u = S.u, sea = { grav: u * 42, drag: 1.7, bounce: 0.25, noShadow: 1 };
  addToy(S, Object.assign({ kind: 'starfish', fx: 0.34, fy: 0.5, r: u * 3.6 }, sea)); addToy(S, Object.assign({ kind: 'starfish', col: '#ff7fbf', fx: 0.7, fy: 0.4, r: u * 3 }, sea)); addToy(S, Object.assign({ kind: 'shell', fx: 0.52, fy: 0.3, r: u * 3.2 }, sea));
  lurker(S, 0.51, 0.8, 4.8, 'angler', 'rock', { ready: Z => Z.d.lightT > 0, want: '🐟 🌑 🟣✨❓', line: 'A shy fish peeped out of the rock, then hid again! It is too dark for him. Make a jellyfish glow!' });
};
moreHints('lagoon', [['⭐✋🌊', 'Pick up a starfish and let it go. It sinks sooo slowly!']]);

/* ---- 19. nest of stars: little stars that drift and chime ---- */
Scenes.nest.toys = S => { for (let i = 0; i < 3; i++) addToy(S, { kind: 'star', col: ['#ffe066', '#ff8ecb', '#7fe0ff'][i], fx: 0.4 + i * 0.14, fy: 0.75, r: S.u * 2.8, grav: 0, bounce: 0.9, drag: 0.25, noShadow: 1, vx: rand(-30, 30), vy: rand(-30, 30), onBounce: (m, sp) => Snd.tone(midi(TWINKLE[i * 4]), 0.5, { type: 'triangle', vol: 0.12 }) }); };

/* ---- 20. the party: presents to stack and a ball ---- */
Scenes.party.toys = S => { addToy(S, { kind: 'present', col: '#b784ff', fx: 0.36, fy: 0.6, r: S.u * 3.6, bounce: 0.25 }); addToy(S, { kind: 'present', col: '#52d6c4', fx: 0.42, fy: 0.5, r: S.u * 3, bounce: 0.25 }); addToy(S, { kind: 'ball', col: '#ffc93e', fx: 0.86, fy: 0.5, r: S.u * 4, bounce: 0.82 }); };

/* ---- the secret garden: yarn for the caticorn, who gives a magic bell ---- */
Scenes.secret.toys = S => {
  const cat = S.things.find(q => q.j !== undefined && q.x === S.w * 0.64);
  if (cat) cat.accept = toy => { if (toy.kind !== 'yarn') return false; cat.j = 1; sfx.giggle(); FX.hearts(cat.x, cat.y, 8); toy.vy = -S.u * 90; toy.vx = rand(-1, 1) * S.u * 60; };
  addToy(S, { kind: 'yarn', fx: 0.46, fy: 0.6, r: S.u * 3.6, bounce: 0.6 });
  if (pal('sprinkles') && !has('bell')) give('bell', S.w * 0.64, S.sh * 0.5);
};
moreHints('secret', [['🧶✋🦄', 'Roll the ball of yarn to the caticorn!']]);
