/* =====================================================================
   A TINY 3-D ENGINE  (works on every device — no graphics card needed)
   World x,y are screen pixels at depth 0.  z grows INTO the screen.
   The camera sits f pixels in front of the glass, so things with a
   negative z are flying out towards you.
===================================================================== */
const R3 = {
  L: [0.35, 0.76, 0.55],                               // light direction (from the top-left, in front)
  f(S) { return Math.max(S.w, S.h) * 0.9; },
  proj(S, x, y, z) { const f = this.f(S), s = f / (f + z); return [S.w / 2 + (x - S.w / 2) * s, S.h / 2 + (y - S.h / 2) * s, s]; },
  rot(p, yaw, pitch, roll) {
    let x = p[0], y = p[1], z = p[2];
    if (roll) { const c = Math.cos(roll), s = Math.sin(roll), t = x * c - y * s; y = x * s + y * c; x = t; }
    if (yaw) { const c = Math.cos(yaw), s = Math.sin(yaw), t = x * c + z * s; z = -x * s + z * c; x = t; }
    if (pitch) { const c = Math.cos(pitch), s = Math.sin(pitch), t = y * c - z * s; z = y * s + z * c; y = t; }
    return [x, y, z];
  },
};
const lit = (hex, b) => shade(hex, clamp((b - 0.86) * 0.95, -0.5, 0.4));

/* a shaded box with back-face culling; optional ribbon, polka dots and open top.
   With B.gloss it is shiny: each face mirrors the lamps in B.lights as a moving hot-spot,
   and B.sweep slides a band of light across the whole box. */
const BOX_DOTS = [[0.2, 0.24], [0.8, 0.3], [0.22, 0.76], [0.8, 0.78]];
function box3D(g, S, B) {
  const hw = B.w / 2, hh = B.h / 2, hd = B.d / 2, f = R3.f(S), cx = S.w / 2, cy = S.h / 2, L = R3.L;
  const tf = p => { const q = R3.rot(p, B.yaw, B.pitch, B.roll); return [B.x + q[0], B.y + q[1], B.z + q[2]]; };
  const F = [
    [[0, 0, -1], [-hw, -hh, -hd], [B.w, 0, 0], [0, B.h, 0], 1], [[0, 0, 1], [hw, -hh, hd], [-B.w, 0, 0], [0, B.h, 0], 1],
    [[-1, 0, 0], [-hw, -hh, hd], [0, 0, -B.d], [0, B.h, 0], 1], [[1, 0, 0], [hw, -hh, -hd], [0, 0, B.d], [0, B.h, 0], 1],
    [[0, -1, 0], [-hw, -hh, hd], [B.w, 0, 0], [0, 0, -B.d], 2], [[0, 1, 0], [-hw, hh, -hd], [B.w, 0, 0], [0, 0, B.d], 3]];
  const at = (o, u, v, a, b) => tf([o[0] + u[0] * a + v[0] * b, o[1] + u[1] * a + v[1] * b, o[2] + u[2] * a + v[2] * b]);
  const P2 = p => { const s = f / (f + p[2]); return [cx + (p[0] - cx) * s, cy + (p[1] - cy) * s]; };
  const trace = pts => { g.beginPath(); for (const p of pts) { const q = P2(p); g.lineTo(q[0], q[1]); } g.closePath(); };
  const poly = (pts, fill, edge) => { trace(pts); g.fillStyle = fill; g.fill(); if (edge) { g.lineWidth = 1.5; g.strokeStyle = edge; g.stroke(); } };
  const seen = [];
  for (const [n, o, u, v, kind] of F) {
    const wn = R3.rot(n, B.yaw, B.pitch, B.roll), c = at(o, u, v, 0.5, 0.5);
    if (wn[0] * (c[0] - cx) + wn[1] * (c[1] - cy) + wn[2] * (c[2] + f) >= 0) continue;            // facing away
    const b = 0.6 + 0.52 * Math.max(0, -(wn[0] * L[0] + wn[1] * L[1] + wn[2] * L[2]));
    const quad = (u0, u1, v0, v1) => [at(o, u, v, u0, v0), at(o, u, v, u1, v0), at(o, u, v, u1, v1), at(o, u, v, u0, v1)];
    const full = quad(0, 1, 0, 1);
    if (kind === 2 && B.open) { poly(full, '#7d0f47', lit(B.col, b)); poly(quad(0.07, 0.93, 0.07, 0.93), '#4d0730'); continue; }
    poly(full, lit(B.col, b), lit(B.col, b + 0.14));
    if (B.gloss) {                                           // soft sheen: brighter along the edge nearest the light
      const a = P2(at(o, u, v, 0.5, 0)), e = P2(at(o, u, v, 0.5, 1)); trace(full);
      g.fillStyle = lg(g, a[0], a[1], e[0], e[1], 0, 'rgba(255,255,255,.22)', 0.5, 'rgba(255,255,255,0)', 1, 'rgba(70,0,45,.13)'); g.fill();
    }
    if (B.dots && kind === 1) for (const [a, bb] of BOX_DOTS) { const pts = [], k = B.w / B.h; for (let i = 0; i < 10; i++) pts.push(at(o, u, v, a + Math.cos(i * TAU / 10) * 0.07, bb + Math.sin(i * TAU / 10) * 0.07 * k)); poly(pts, hexA('#ffffff', 0.55)); }
    if (B.ribbon) {
      poly(quad(0.4, 0.6, 0, 1), lit(B.ribbon, b)); if (kind !== 1) poly(quad(0, 1, 0.4, 0.6), lit(B.ribbon, b));
      if (B.gloss) { poly(quad(0.47, 0.53, 0, 1), 'rgba(255,255,255,.45)'); if (kind !== 1) poly(quad(0, 1, 0.47, 0.53), 'rgba(255,255,255,.45)'); }   // gold-foil streak
    }
    if (B.gloss && B.lights) {                               // mirror each lamp in this face: the hot-spot slides as the box turns
      g.save(); trace(full); g.clip(); g.globalCompositeOperation = 'lighter';
      for (const Lt of B.lights) {
        const dl = (Lt.p[0] - c[0]) * wn[0] + (Lt.p[1] - c[1]) * wn[1] + (Lt.p[2] - c[2]) * wn[2]; if (dl <= 0) continue;
        const mx = Lt.p[0] - 2 * dl * wn[0] - cx, my = Lt.p[1] - 2 * dl * wn[1] - cy, mz = Lt.p[2] - 2 * dl * wn[2] + f;
        const den = mx * wn[0] + my * wn[1] + mz * wn[2]; if (Math.abs(den) < 1e-6) continue;
        const tt = ((c[0] - cx) * wn[0] + (c[1] - cy) * wn[1] + (c[2] + f) * wn[2]) / den; if (tt <= 0) continue;
        const q = P2([cx + mx * tt, cy + my * tt, -f + mz * tt]), r = Lt.r * f / (f + c[2]);
        g.fillStyle = rg(g, q[0], q[1], 0, r, 0, hexA('#ffffff', Lt.a), 0.22, hexA('#ffffff', Lt.a * 0.55), 1, 'rgba(255,255,255,0)'); g.fillRect(q[0] - r, q[1] - r, r * 2, r * 2);
      }
      g.restore();
    }
    seen.push(full);
  }
  if (B.gloss && B.sweep != null && seen.length) {           // a band of light gliding across the wrapping paper
    g.save(); g.beginPath(); for (const pts of seen) { pts.forEach((p, i) => { const q = P2(p); i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]); }); g.closePath(); }
    g.clip(); g.globalCompositeOperation = 'lighter'; const bw = B.w * 0.2; g.translate(B.sweep, cy); g.rotate(0.42);
    g.fillStyle = lg(g, -bw, 0, bw, 0, 0, 'rgba(255,255,255,0)', 0.5, 'rgba(255,255,255,.62)', 1, 'rgba(255,255,255,0)'); g.fillRect(-bw, -S.h * 2, bw * 2, S.h * 4); g.restore();
  }
}
/* a four-loop bow sitting on top of a box (the loops are tilted, so they show from above and from the side) */
function bow3D(g, S, B, bs) {
  const f = R3.f(S), cx = S.w / 2, cy = S.h / 2, top = -B.h / 2, L = R3.L;
  const tf = p => { const q = R3.rot(p, B.yaw, B.pitch, B.roll); return [B.x + q[0], B.y + q[1], B.z + q[2]]; };
  const P = p => { const q = tf(p), s = f / (f + q[2]); return [cx + (q[0] - cx) * s, cy + (q[1] - cy) * s]; };
  const loops = [];
  for (let k = 0; k < 4; k++) {
    const a = k * Math.PI / 2 + Math.PI / 4, ca = Math.cos(a), sa = Math.sin(a);
    const pt = (u, v) => P([(ca * u + sa * v * 0.75) * bs, top + v * bs * 0.66, (sa * u - ca * v * 0.75) * bs]);
    const n = R3.rot([0.66 * sa, -0.75, -0.66 * ca], B.yaw, B.pitch, B.roll), d = Math.abs(n[0] * L[0] + n[1] * L[1] + n[2] * L[2]);
    loops.push({ z: tf([ca * bs * 0.8, top - bs * 0.4, sa * bs * 0.8])[2], p: [pt(0, 0), pt(0.15, -1.2), pt(1.7, -1.1), pt(1.28, -0.2), pt(1.05, 0.22), pt(0.3, 0.1)], hi: pt(0.95, -0.6), b: 0.62 + 0.5 * d, d });
  }
  loops.sort((a, b) => b.z - a.z);
  for (const l of loops) {
    const p = l.p; g.beginPath(); g.moveTo(p[0][0], p[0][1]); g.bezierCurveTo(p[1][0], p[1][1], p[2][0], p[2][1], p[3][0], p[3][1]); g.bezierCurveTo(p[4][0], p[4][1], p[5][0], p[5][1], p[0][0], p[0][1]);
    g.fillStyle = lit('#ffd84a', l.b); g.fill(); g.lineWidth = 1.5; g.strokeStyle = '#e39a00'; g.stroke();
    if (B.gloss) { g.save(); g.clip(); g.globalCompositeOperation = 'lighter'; glow(g, l.hi[0], l.hi[1], bs * 0.75, '#ffffff', 0.25 + 0.6 * l.d * l.d); g.restore(); }
  }
  const k = tf([0, top - bs * 0.14, 0]), s = f / (f + k[2]), kx = cx + (k[0] - cx) * s, ky = cy + (k[1] - cy) * s;
  circ(g, kx, ky, bs * 0.22 * s, rg(g, kx - bs * 0.07 * s, ky - bs * 0.08 * s, 0, bs * 0.24 * s, 0, '#fffbe0', 0.5, '#ffe680', 1, '#f0b020'));
}
/* the whole present: box + lid (which can fly away) + bow, lit by two lamps so the foil paper shines */
function gift3D(g, S, o) {
  const W = o.size, H = W * 0.72, lh = H * 0.27, z = o.z || 0, col = o.col || '#ff5fa8', f = R3.f(S), t = o.t || 0;
  const lights = [{ p: [o.x - W * 0.6, o.y + W * 0.2, z - W * 2.6], r: W * 0.56, a: 1 }, { p: [o.x + W * 0.95, o.y + W * 0.05, z - W * 2.2], r: W * 0.4, a: 0.75 }, { p: [o.x - W * 0.3, o.y - W * 2.6, z - W * 0.6], r: W * 0.5, a: 0.7 }];
  const ph = (t % 3.1) / 0.95, sweep = ph < 1 ? R3.proj(S, o.x, o.y, z)[0] - W * 1.5 + ph * W * 3 : null;
  box3D(g, S, { x: o.x, y: o.y, z, w: W, h: H, d: W, yaw: o.yaw, pitch: o.pitch, roll: o.roll, col, ribbon: '#ffd84a', dots: true, open: !!o.lid, gloss: true, lights, sweep });
  if (o.lid) {                                             // light pouring out of the open box
    const c = R3.rot([0, -H / 2, 0], o.yaw, o.pitch, o.roll), p = R3.proj(S, o.x + c[0], o.y + c[1], z + c[2]), k = Math.min(1, o.lid.t * 2);
    g.save(); g.globalCompositeOperation = 'lighter'; glow(g, p[0], p[1] - W * 0.25, W * 1.05 * k, '#fff7a8', 0.6);
    g.fillStyle = lg(g, 0, p[1] - W * 2.2, 0, p[1], 0, 'rgba(255,247,168,0)', 1, 'rgba(255,247,168,.38)');
    g.beginPath(); g.moveTo(p[0] - W * 0.36, p[1]); g.lineTo(p[0] - W * 0.9 * k, p[1] - W * 2.2); g.lineTo(p[0] + W * 0.9 * k, p[1] - W * 2.2); g.lineTo(p[0] + W * 0.36, p[1]); g.closePath(); g.fill(); g.restore();
  }
  const Lp = o.lid || { x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0 }, off = R3.rot([0, -H / 2 - lh * 0.3, 0], o.yaw, o.pitch, o.roll);
  const lid = { x: o.x + off[0] + Lp.x, y: o.y + off[1] + Lp.y, z: z + off[2] + Lp.z, w: W * 1.13, h: lh, d: W * 1.13, yaw: o.yaw + Lp.ry, pitch: o.pitch + Lp.rx, roll: o.roll + Lp.rz, col: shade(col, 0.14), ribbon: '#ffd84a', gloss: true, lights, sweep };
  if (lid.z < -f * 0.8) return;
  box3D(g, S, lid); bow3D(g, S, lid, W * 0.27);
  // glints: the corners of the lid flash as they turn through the light
  g.save(); g.globalCompositeOperation = 'lighter';
  [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([sx, sz], i) => {
    const q = R3.rot([sx * lid.w / 2, -lid.h / 2, sz * lid.d / 2], lid.yaw, lid.pitch, lid.roll), p = R3.proj(S, lid.x + q[0], lid.y + q[1], lid.z + q[2]);
    const k = Math.pow(Math.max(0, Math.sin(lid.yaw * 2 + i * 1.571 + 0.6)), 10) + Math.pow(Math.max(0, Math.sin(t * 2.3 + i * 2.1)), 14) * 0.7;
    if (k > 0.03) { glow(g, p[0], p[1], W * 0.22 * k * p[2], '#ffffff', 0.8); sparkle4(g, p[0], p[1], W * 0.2 * Math.min(1.2, k) * p[2], '#ffffff', t * 0.6); }
  });
  g.restore();
}

/* ---------------------------------------------------------------------
   3-D BALLOONS — shaded spheres whose printed pattern really rotates,
   that drift in depth, bump into each other and pop into rubber shreds
--------------------------------------------------------------------- */
const B3 = {
  PATS: ['dots', 'stars', 'hearts', 'num'],
  add(S, o) {
    const b = Object.assign({ z: rand(-40, 420), r: S.u * 8, col: '#ff5fa8', pat: null, respawn: true, seed: rand(100) }, o);
    if (!b.pat) b.pat = this.PATS[(Math.random() * 3) | 0];        // the number balloon only appears where a scene asks for it
    b.sx0 = o.x; b.sy0 = o.y; b.z0 = b.z; b.vx = b.vy = b.vz = 0; b.yaw = rand(TAU); b.vyaw = 0; b.spin = (Math.random() < 0.5 ? -1 : 1) * rand(0.35, 0.8); b.tilt = 0; b.sway = 0; b.alive = true; b.off = 0; b.init = false;
    const n = b.pat === 'num' ? 3 : b.pat === 'dots' ? 16 : 9; b.dec = [];
    for (let i = 0; i < n; i++) b.dec.push(b.pat === 'num' ? [0.05, i * TAU / 3] : [Math.asin(((i + 0.5) / n * 2 - 1) * 0.82), i * 2.39996]);
    (S.b3 || (S.b3 = [])).push(b);
    return S.add({
      b3: b, x: -999, y: -999, r: 1, dz: 0, hint: !!o.hint,
      upd(th, dt, t) { B3.step(S, b, dt, t); const p = R3.proj(S, b.wx, b.wy, b.wz); th.x = p[0]; th.y = p[1]; th.r = b.r * p[2] * 0.95; th.dz = b.wz; th.vis = b.alive; },
      draw(g, th, t) { B3.draw(g, S, b, t); },
      tap() { B3.pop(S, b); if (o.onPop) o.onPop(b); },
    });
  },
  home(S, b, t) { const f = R3.f(S), hz = b.z0 + Math.sin(t * 0.45 + b.seed) * S.u * 12, s = f / (f + hz); return [S.w / 2 + (b.sx0 - S.w / 2) / s, S.h / 2 + (b.sy0 - S.h / 2) / s + Math.sin(t * 1.1 + b.seed) * S.u * 1.6, hz]; },
  step(S, b, dt, t) {
    const h = this.home(S, b, t);
    if (!b.init) { b.init = true; b.wx = h[0]; b.wy = h[1]; b.wz = h[2]; }
    if (!b.alive) { b.off -= dt; if (b.off <= 0 && b.respawn) { b.alive = true; b.wx = h[0]; b.wz = h[2]; b.wy = S.h + b.r * 4 + (S.h / 2) * 0.3; b.vx = b.vy = b.vz = 0; } return; }
    let ax = (h[0] - b.wx) * 1.7 - b.vx * 1.3, ay = (h[1] - b.wy) * 1.7 - b.vy * 1.3, az = (h[2] - b.wz) * 1.7 - b.vz * 1.3;
    for (const o of S.b3) {                                  // soft bumps between balloons
      if (o === b || !o.alive) continue;
      const dx = b.wx - o.wx, dy = b.wy - o.wy, dz = b.wz - o.wz, d = Math.hypot(dx, dy, dz), min = (b.r + o.r) * 0.96;
      if (d < min && d > 0.01) { const k = (min - d) / min * 900; ax += dx / d * k; ay += dy / d * k; az += dz / d * k; b.vyaw += (o.vy - b.vy) * 0.01 * dt * 60 * (dx > 0 ? 1 : -1); }
    }
    b.vx += ax * dt; b.vy += ay * dt; b.vz += az * dt; b.wx += b.vx * dt; b.wy += b.vy * dt; b.wz += b.vz * dt;
    b.vyaw += ((b.spin + b.vx * 0.012) - b.vyaw) * Math.min(1, dt * 1.2); b.yaw += b.vyaw * dt;
    b.tilt += (clamp(b.vx * 0.0045, -0.6, 0.6) - b.tilt) * Math.min(1, dt * 4);
    b.sway += (-b.vx * 0.22 - b.sway) * Math.min(1, dt * 3);
  },
  draw(g, S, b, t) {
    if (!b.alive) return;
    const p = R3.proj(S, b.wx, b.wy, b.wz), s = p[2], R = b.r * s, rx = R * 0.86, ry = R, col = b.col;
    const kx = p[0] - Math.sin(b.tilt) * ry * 1.14, ky = p[1] + Math.cos(b.tilt) * ry * 1.14;
    g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = Math.max(1, R * 0.03); g.beginPath(); g.moveTo(kx, ky);
    g.quadraticCurveTo(kx + b.sway * s * 0.4 + Math.sin(t * 1.3 + b.seed) * R * 0.2, ky + R * 1.1, kx + b.sway * s, ky + R * 2.3); g.stroke();
    g.save(); g.translate(p[0], p[1]); g.rotate(b.tilt);
    ell(g, 0, 0, rx, ry, 0, rg(g, -rx * 0.36, -ry * 0.42, R * 0.04, R * 1.2, 0, shade(col, 0.62), 0.34, col, 0.84, shade(col, -0.28), 1, shade(col, -0.42)));
    g.beginPath(); g.moveTo(-R * 0.1, ry * 0.97); g.lineTo(R * 0.1, ry * 0.97); g.lineTo(R * 0.13, ry * 1.17); g.lineTo(-R * 0.13, ry * 1.17); g.closePath(); g.fillStyle = shade(col, -0.3); g.fill();
    const ds = R * (b.pat === 'num' ? 0.5 : b.pat === 'dots' ? 0.1 : 0.19);
    if (b.pat === 'num') { g.font = '900 ' + ds * 1.5 + 'px ' + FONT; g.textAlign = 'center'; g.textBaseline = 'middle'; }
    g.fillStyle = '#fff';
    for (const d of b.dec) {                                 // the pattern is printed on the sphere, so it turns with it
      const lam = d[1] + b.yaw, cp = Math.cos(d[0]), nz = cp * Math.cos(lam); if (nz < 0.1) continue;
      const x = cp * Math.sin(lam) * rx, y = Math.sin(d[0]) * ry, a = Math.atan2(y, x);
      g.save(); g.translate(x, y); g.rotate(a); g.scale(Math.max(0.18, nz), 1); g.rotate(-a); g.globalAlpha = Math.min(1, (nz - 0.1) * 2.6) * 0.92;
      if (b.pat === 'dots') { circ(g, 0, 0, ds); g.fill(); } else if (b.pat === 'stars') { starPath(g, 0, 0, ds); g.fill(); } else if (b.pat === 'hearts') { heartPath(g, 0, 0, ds * 1.7); g.fill(); } else g.fillText(String(AGE), 0, 0);
      g.restore();
    }
    ell(g, -rx * 0.38, -ry * 0.44, rx * 0.13, ry * 0.25, 0.5, 'rgba(255,255,255,.72)'); circ(g, -rx * 0.16, -ry * 0.7, R * 0.045, 'rgba(255,255,255,.6)');
    g.beginPath(); g.ellipse(0, 0, rx * 0.9, ry * 0.92, 0, 0.25, 1.35); g.lineWidth = R * 0.07; g.strokeStyle = 'rgba(255,255,255,.2)'; g.stroke();
    if (b.wz > 0) { g.globalAlpha = Math.min(0.26, b.wz / 1600); ell(g, 0, 0, rx, ry, 0, '#ffe3f2'); }
    g.restore();
  },
  pop(S, b) {
    if (!b.alive) return; const p = R3.proj(S, b.wx, b.wy, b.wz), sc = S.u / 7;
    b.alive = false; b.off = 1.6; sfx.pop(); FX.ring(p[0], p[1], '#ffffff', b.r * p[2] * 2.2);
    Confetti.explode(b.wx, b.wy, 26, 0.55, sc, { z: b.wz, ball: 1, toward: 0.35, cols: [b.col, shade(b.col, 0.3), shade(b.col, -0.25)], big: 1.5 });
    Confetti.explode(b.wx, b.wy, 18, 0.4, sc, { z: b.wz, toward: 0.3 });
    for (const o of S.b3) { if (o === b || !o.alive) continue; const dx = o.wx - b.wx, dy = o.wy - b.wy, dz = o.wz - b.wz, d = Math.hypot(dx, dy, dz); if (d < b.r * 5) { const k = (1 - d / (b.r * 5)) * 520 / (d || 1); o.vx += dx * k; o.vy += dy * k; o.vz += dz * k; o.vyaw += rand(-5, 5); } }
  },
};

/* ---------------------------------------------------------------------
   THE 3-D BIRTHDAY CAKE — three round tiers on a turntable.
   Hearts, stars, sprinkles, frosting drips and candles are all placed
   around the cake by angle, so they travel round as it turns.
--------------------------------------------------------------------- */
const CAKE_TIERS = [{ r: 0.5, h: 0.27, col: '#ff7fbf', frost: '#fff6fb', drips: 9, deco: 'heart', n: 9 }, { r: 0.37, h: 0.23, col: '#ffa6d6', frost: '#fff6fb', drips: 7, deco: 'star', n: 7 }, { r: 0.25, h: 0.2, col: '#ffc9e6', frost: '#fffdfe', drips: 6, deco: null, n: 0 }];
const CAKE_SPR = ['#ffffff', '#ffe066', '#7fe0ff', '#b784ff', '#ff4f9f', '#8ef0a7'], CANDLE_COL = ['#7fe0ff', '#ffe066', '#b784ff', '#8ef0a7', '#ff8ecb'];
function cake3D(g, x, y, W, o = {}) {          // x,y = centre of the base · W = width of the bottom tier · returns where the candle tops are
  const p = o.tilt == null ? 0.17 : o.tilt, cp = Math.cos(p), sp = Math.sin(p), yaw = o.yaw || 0, t = o.t || 0, sq = o.sq || 0, cands = [];
  g.save(); g.translate(x, y); g.scale(1 + sq, 1 - sq);
  ell(g, 0, W * 0.035, W * 0.68, W * 0.68 * sp + W * 0.02, 0, 'rgba(60,0,50,.2)');
  ell(g, 0, 0, W * 0.64, W * 0.64 * sp, 0, '#ffffff'); ell(g, 0, -W * 0.006, W * 0.58, W * 0.58 * sp, 0, '#ffe9f4');
  g.beginPath(); g.ellipse(0, 0, W * 0.64, W * 0.64 * sp, 0, 0.3, 1.2); g.lineWidth = W * 0.012; g.strokeStyle = 'rgba(255,255,255,.9)'; g.stroke();
  let Y = -W * 0.012;
  CAKE_TIERS.forEach((T, ti) => {
    const r = T.r * W, h = T.h * W * cp, yb = Y, yt = Y - h, rn = RNG(11 + ti * 12), col = T.col;
    // the side of the tier, shaded like a cylinder
    g.beginPath(); g.moveTo(-r, yt); g.lineTo(-r, yb); g.ellipse(0, yb, r, r * sp, 0, Math.PI, 0, true); g.lineTo(r, yt); g.closePath();
    g.fillStyle = lg(g, -r, 0, r, 0, 0, shade(col, -0.22), 0.26, col, 0.5, shade(col, 0.2), 0.76, col, 1, shade(col, -0.28)); g.fill();
    const onSide = (th, hh, fn) => { const ph = th + yaw, c = Math.cos(ph); if (c < 0.08) return; g.save(); g.translate(r * Math.sin(ph), yb - hh * h + r * c * sp); g.scale(c, 1); g.globalAlpha = Math.min(1, (c - 0.08) * 3); fn(); g.restore(); };
    for (let i = 0; i < 26 + ti * -6; i++) { const th = rn() * TAU, hh = 0.06 + rn() * 0.5, a = rn() * TAU, c = CAKE_SPR[(rn() * 6) | 0]; onSide(th, hh, () => { g.strokeStyle = c; g.lineWidth = Math.max(1.2, W * 0.012); g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a) * W * 0.024, Math.sin(a) * W * 0.024); g.stroke(); }); }
    for (let i = 0; i < T.n; i++) onSide(i * TAU / T.n + ti, 0.36, () => { if (T.deco === 'heart') heart(g, 0, 0, W * 0.056, '#ffffff'); else star(g, 0, 0, W * 0.032, '#ffe066'); });
    g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = lg(g, -r * 0.72, 0, -r * 0.28, 0, 0, 'rgba(255,255,255,0)', 0.5, 'rgba(255,255,255,.34)', 1, 'rgba(255,255,255,0)'); g.fillRect(-r * 0.72, yt, r * 0.44, h + r * sp * 0.8); g.restore();   // glossy streak
    // frosting that drips down the side (the drips belong to the cake, so they turn with it)
    const drip = th => h * 0.44 * (0.28 + 0.72 * Math.pow(0.5 + 0.5 * Math.sin(th * T.drips + ti * 1.7), 1.7));
    g.beginPath();
    for (let i = 0; i <= 44; i++) { const xx = -r + 2 * r * i / 44, ph = Math.asin(clamp(xx / r, -1, 1)); g.lineTo(xx, yt + r * Math.cos(ph) * sp + drip(ph - yaw)); }
    g.ellipse(0, yt, r, r * sp, 0, 0, Math.PI, false); g.closePath(); g.fillStyle = lg(g, -r, 0, r, 0, 0, shade(T.frost, -0.1), 0.4, T.frost, 1, shade(T.frost, -0.14)); g.fill();
    ell(g, 0, yt, r, r * sp, 0, T.frost); ell(g, -r * 0.2, yt - r * sp * 0.2, r * 0.55, r * sp * 0.5, 0, 'rgba(255,255,255,.6)');
    Y = yt;
  });
  // candles stand in a ring on the top tier and ride round with it
  const rt = CAKE_TIERS[2].r * W, rc = AGE === 1 ? 0 : rt * 0.6, ch = W * 0.15 * cp, cw = W * 0.034, list = [];
  for (let k = 0; k < AGE; k++) { const ph = k * TAU / AGE + yaw, c = Math.cos(ph); list.push({ k, c, px: rc * Math.sin(ph), py: Y + rc * c * sp, ph }); }
  list.sort((a, b) => a.c - b.c);
  g.save(); g.globalCompositeOperation = 'lighter'; if (!o.lit || o.lit.some(v => v)) glow(g, 0, Y - ch * 0.6, W * 0.42, '#ffd27a', 0.3); g.restore();
  for (const c of list) {
    const col = CANDLE_COL[c.k % 5], bx = c.px, by = c.py;
    rr(g, bx - cw / 2, by - ch, cw, ch, cw * 0.3, col);
    g.save(); rr(g, bx - cw / 2, by - ch, cw, ch, cw * 0.3); g.clip(); g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = cw * 0.3; const off = ((c.ph * 0.5) % 1) * ch * 0.24; for (let q = -1; q < 7; q++) line(g, bx - cw, by - q * ch * 0.24 + off, bx + cw, by - q * ch * 0.24 - cw * 1.2 + off); g.restore();
    ell(g, bx - cw * 0.16, by - ch * 0.5, cw * 0.1, ch * 0.4, 0, 'rgba(255,255,255,.45)');
    line(g, bx, by - ch, bx, by - ch - W * 0.018, Math.max(1, W * 0.006), '#5a3a4a');
    if (!o.lit || o.lit[c.k]) {
      const fy = by - ch - W * 0.05, fl = 1 + Math.sin(t * 13 + c.k * 2) * 0.12, fs = W * 0.03, sw = Math.sin(t * 7 + c.k) * fs * 0.15;
      g.save(); g.globalCompositeOperation = 'lighter'; glow(g, bx, fy, W * 0.13, '#ffc45e', 0.5); g.restore();
      g.beginPath(); g.moveTo(bx + sw, fy - fs * 1.7 * fl); g.bezierCurveTo(bx + fs * 1.1, fy - fs * 0.2, bx + fs * 0.7, fy + fs, bx, fy + fs); g.bezierCurveTo(bx - fs * 0.7, fy + fs, bx - fs * 1.1, fy - fs * 0.2, bx + sw, fy - fs * 1.7 * fl);
      g.fillStyle = lg(g, 0, fy - fs * 1.7, 0, fy + fs, 0, '#fff7c2', 0.5, '#ffc93e', 1, '#ff7a2f'); g.fill(); ell(g, bx, fy + fs * 0.3, fs * 0.3, fs * 0.5, 0, '#fff');
    }
    cands[c.k] = { x: x + bx * (1 + sq), y: y + (by - ch * 0.9) * (1 - sq), h: ch };
  }
  g.restore();
  return cands;
}
