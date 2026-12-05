/* =====================================================================
   BIGGER PUZZLES
   Things that take a few steps — and stay done for the rest of the story.
     · Mirror Pond     build the snowman → fetch a strong friend → carry him onto the ice   (in i-pages-extra.js)
     · Lantern Hollow  find the mushrooms → light the five lanterns with the magic light    (in e-scenes-woods.js)
     · Moon Meadow     dig out the moon cheese → a sprout appears → a splashy friend waters it → climb the star flower
     · Shy monsters    they peep out and hide until she brings the right thing or changes the page
===================================================================== */
const alsoOn = (id, fn) => { const t0 = Scenes[id].toys; Scenes[id].toys = S => { if (t0) t0(S); fn(S); }; };
const dynHints = (id, fn) => { const h0 = Scenes[id].hints; Scenes[id].hints = S => (h0 ? h0(S) : []).concat(fn(S)).filter(Boolean); };
const shyDone = kind => !!G.album.boo[kind];

/* ---- moon meadow: the thirsty sprout ---- */
alsoOn('moon', S => {
  const { w, sh } = S, u = S.u, x = w * 0.64, y0 = sh * 0.665, FULL = 3, HT = [u * 4, u * 14, u * 26, u * 40];
  let st = Math.min(FULL, flag('moonplant') | 0), h = st, wet = 0, seen = has('cheese'), j = 0;
  const tall = k => { const i = Math.min(FULL - 1, Math.floor(k)); return lerp(HT[i], HT[i + 1], k - i); };
  const rn = RNG(77), GARDEN = Array.from({ length: 9 }, (_, i) => [0.36 + rn() * 0.6, 0.7 + rn() * 0.26, 1.6 + rn() * 1.4, ['#ffe066', '#ff8ecb', '#7fe0ff'][i % 3], rn() * 6]);
  S.things.unshift({                                           // once the star flower has bloomed, little star flowers grow all over the meadow
    x: -1e4, y: -1e4, r: 1,
    draw(g, me, t) {
      if (st < FULL) return; const k = Math.min(1, Math.max(0, h - 2) * 1.2);
      for (const [fx, fy, s, c, p] of GARDEN) { const gx = w * fx, gy = sh * fy, q = u * s * k; line(g, gx, gy, gx + Math.sin(t * 1.4 + p) * q * 0.3, gy - q * 2.2, u * 0.4, '#59d9b0'); g.save(); g.globalCompositeOperation = 'lighter'; glow(g, gx, gy - q * 2.2, q * 2.6, c, 0.35); g.restore(); star(g, gx + Math.sin(t * 1.4 + p) * q * 0.3, gy - q * 2.2, q, c, 5, 0.5, t * 0.4 + p); }
    },
  });
  S.add({
    x, y: y0 - HT[0], r: u * 6.5, hint: false,
    upd(me, dt) {
      h += (st - h) * Math.min(1, dt * 1.8); wet = Math.max(0, wet - dt); j = Math.max(0, j - dt * 2); S.away = wet > 0 ? { twinkle: 1 } : null;
      const got = has('cheese'); if (got && !seen) { seen = true; sfx.sparkle(); FX.sparkle(x, y0 - u * 3, 14, ['#8ef0a7', '#fff']); }
      me.y = y0 - Math.max(u * 5, tall(h) - u * 3); me.hint = got && st < FULL && pal('twinkle');
    },
    tap(me) {
      if (!has('cheese')) return false;                          // nothing has sprouted yet: the tap belongs to the crater
      j = 1;
      if (st >= FULL) { [79, 84, 88, 91].forEach((n, i) => Snd.tone(midi(n), 0.7, { vol: 0.13, at: i * 0.09 })); FX.sparkle(x, me.y, 16, ['#ffe066', '#fff', '#ff8ecb']); return; }
      if (!pal('twinkle')) { sfx.no(); say(x, me.y - u * 7, '🌱💧 🐳❓', 'The little moon sprout is thirsty! A splashy friend from the ice pond could water it.', true); return; }
      st++; setFlag('moonplant', st); wet = 1.6; sfx.splash(); sfx.note(st * 2 + 1); FX.bubbles(x, me.y, 8);
      FX.burst(x - u * 5, me.y - u * 5, { n: 22, k: 'dot', c: ['#7fd0ff', '#bfe9ff', '#fff'], v: 170, v0: 40, dir: 0.5, spread: 0.5, g: 420, s: 8, life: 1.1 });
      if (st === FULL) {
        badge('garden'); checkMeta(); sfx.secret(); App.flash = 0.35; Confetti.explode(x, y0 - u * 26, 130, 0.8, u / 7, { toward: 0.6 });
        tell('Splish, splash! Twinkle watered the sprout with his magic horn. Up, up, up it grew, into a giant <b>star flower</b>, as tall as the rocket! Now {N} can climb it, all the way up to the rainbow.'); refreshChoices();
      } else say(x, me.y - u * 9, '💧🌱⬆️', 'It grew! Water it again!', true);
      Store.save();
    },
    draw(g, me, t) {
      if (!has('cheese')) return; const H = tall(h), sway = Math.sin(t * 1.1) * u * (0.4 + h * 0.5) + Math.sin(t * 30) * j * u * 0.5, tx = x + sway, ty = y0 - H;
      g.lineCap = 'round'; g.strokeStyle = '#3fbf98'; g.lineWidth = u * (0.9 + h * 0.5); g.beginPath(); g.moveTo(x, y0); g.quadraticCurveTo(x - sway * 0.6, y0 - H * 0.5, tx, ty); g.stroke();
      g.strokeStyle = '#8ef0c8'; g.lineWidth = u * 0.35; g.beginPath(); g.moveTo(x - u * 0.2, y0); g.quadraticCurveTo(x - sway * 0.6 - u * 0.2, y0 - H * 0.5, tx - u * 0.2, ty); g.stroke();
      for (let k = 0, n = Math.floor(H / (u * 7)); k < n; k++) { const q = (k + 0.7) / (n + 0.6), lx = x + sway * q * q, ly = y0 - H * q, sd = k % 2 ? 1 : -1, L = u * (2.2 + h * 0.8); g.save(); g.translate(lx, ly); g.rotate(sd * (0.5 + Math.sin(t * 1.6 + k) * 0.08)); ell(g, sd * L, 0, L, L * 0.38, 0, k % 2 ? '#59d9b0' : '#6fe6bd'); g.restore(); }
      const bloom = clamp((h - 2.2) / 0.8, 0, 1);
      if (bloom <= 0) { for (const sd of [-1, 1]) { g.save(); g.translate(tx, ty); g.rotate(sd * 0.7); ell(g, 0, -u * (1.6 + h * 0.6), u * (0.9 + h * 0.3), u * (1.8 + h * 0.6), 0, sd < 0 ? '#6fe6bd' : '#59d9b0'); g.restore(); } if (h > 1.2) circ(g, tx, ty - u * 1.5, u * (1 + h * 0.6), '#ffd84a'); }
      else {
        const Rf = u * 9 * bloom * (1 + Math.sin(t * 2) * 0.03 + j * 0.08);
        g.save(); g.globalCompositeOperation = 'lighter'; glow(g, tx, ty, Rf * 2.6, '#ffe680', 0.5); g.restore();
        star(g, tx, ty, Rf * 1.08, '#ff8ecb', 5, 0.55, -Math.PI / 2 + Math.PI / 5 + Math.sin(t * 0.8) * 0.1); g.lineJoin = 'round'; starPath(g, tx, ty, Rf, 5, 0.55, -Math.PI / 2 + Math.sin(t * 0.8) * 0.1); g.fillStyle = rg(g, tx, ty, Rf * 0.1, Rf, 0, '#fffbe0', 0.6, '#ffe066', 1, '#ffb629'); g.fill(); g.lineWidth = u * 0.5; g.strokeStyle = '#fff'; g.stroke();
        circ(g, tx, ty, Rf * 0.42, '#fff3c9'); g.save(); g.translate(tx, ty); eyes(g, Rf * 0.16, -Rf * 0.05, Rf * 0.07, t, 9, true); smile(g, 0, Rf * 0.14, Rf * 0.1, 1.6); blush(g, Rf * 0.27, Rf * 0.08, Rf * 0.06); g.restore();
        for (let i = 0; i < 4; i++) sparkle4(g, tx + Math.cos(t * 0.9 + i * 1.6) * Rf * 1.6, ty + Math.sin(t * 1.3 + i * 1.6) * Rf * 1.2, u * (0.8 + 0.5 * Math.sin(t * 3 + i)), '#fff', t + i);
      }
      if (wet > 0) { const k = Math.min(1, wet * 2.5, (1.6 - wet) * 5); g.save(); g.globalAlpha = k; FRIENDS.twinkle.draw(g, x - u * 13, me.y - u * 1 + Math.sin(t * 5) * u, u * 15, t, { happy: true }); g.restore(); }   // Twinkle swims over to squirt it
    },
  });
});
{ const t0 = Scenes.moon.text; Scenes.moon.text = S => t0(S) + (flag('moonplant') >= 3 ? ' And the giant star flower waved hello.' : has('cheese') ? ' A tiny green sprout peeped out of the big crater.' : ''); }
{ const c0 = Scenes.moon.choices; Scenes.moon.choices = S => c0(S).concat(flag('moonplant') >= 3 ? [{ e: '🌟', n: 'Star flower', to: 'crossroads', gold: true }] : []); }   // a new way up, for good
dynHints('moon', () => [
  flag('moonplant') >= 3 ? ['🌟👆🎵', 'Tap the giant star flower. It sings!'] : !has('cheese') ? null : pal('twinkle') ? ['🌱💧👆', 'Tap the little sprout to water it. Watch it grow!'] : ['🌱💧❓', 'The sprout in the crater is thirsty. A splashy friend from the ice pond could water it!'],
  shyDone('alien') || has('cheese') ? ['👀🕳️', 'There are eyes in that little crater!'] : ['👽🧀❓', 'The little alien is too shy to come out. He would love some moon cheese!']]);

/* ---- mermaid lagoon: a poked jellyfish lights up the water for a while (the fish in the rock is scared of the dark) ---- */
alsoOn('lagoon', S => {
  const jl = S.things.filter(q => q.lit !== undefined && q.sp);
  for (const q of jl) { const t0 = q.tap; q.tap = (th, x, y) => { t0(th, x, y); S.d.lightT = 9; }; }
  S.things.unshift({
    x: -1e4, y: -1e4, r: 1,
    upd(me, dt) { if (S.d.lightT > 0) { S.d.lightT -= dt; for (const q of jl) q.lit = Math.max(q.lit, Math.min(1, S.d.lightT)); } },
    draw(g) { if (!(S.d.lightT > 0)) return; g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = 'rgba(255,236,160,' + (0.13 * Math.min(1, S.d.lightT)).toFixed(3) + ')'; g.fillRect(0, 0, S.w, S.h); g.restore(); },
  });
});
dynHints('lagoon', () => [shyDone('angler') ? ['👀🌑', 'Two eyes are peeping out of that rock…'] : ['👀🟣✨', 'The fish in the rock is scared of the dark. Poke a jellyfish to make it glow, then tap the rock!']]);
dynHints('palace', () => [shyDone('ghost') ? ['👀', 'Who is hiding behind the purple curtain?'] : ['👻💎❓', 'Somebody shy is hiding behind the curtain. Carry a sparkly gem over to him!']]);
dynHints('peak', () => [shyDone('yeti') ? ['👀❄️', 'That pile of snow is watching you!'] : ['👀⚪❓', 'The snow pile is shy. Drop a snowball right on top of it!']]);
