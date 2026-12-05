/* =====================================================================
   EFFECTS & SIMULATIONS
   particles · 3-D confetti · liquid · jelly · gravity · ray tracing
===================================================================== */
const PARTY = ['#ff5fa8', '#ffc93e', '#52d6c4', '#b784ff', '#5fb4ff', '#ff8f4f', '#ffffff', '#8ef0a7'];

const FX = {
  p: [],
  clear() { this.p.length = 0; },
  add(o) { if (this.p.length > 650) this.p.shift(); o.life = 0; this.p.push(o); return o; },
  burst(x, y, o = {}) {
    const n = o.n || 14;
    for (let i = 0; i < n; i++) {
      const a = o.dir == null ? rand(TAU) : o.dir + rand(-1, 1) * (o.spread || 0.5), sp = rand(o.v0 || 60, o.v || 280);
      this.add({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - (o.up || 0), g: o.g == null ? 320 : o.g, max: rand(0.5, 1) * (o.life || 1), s: rand(0.5, 1) * (o.s || 9), c: pick(o.c || PARTY), k: o.k || 'star', rot: rand(TAU), vr: rand(-7, 7), drag: o.drag == null ? 1.4 : o.drag, ch: o.ch });
    }
  },
  sparkle(x, y, n = 8, c) { this.burst(x, y, { n, k: 'spark', c: c || ['#fff', '#fff7a8', '#ffd1f0'], g: 40, v: 170, s: 10, life: 0.8 }); },
  hearts(x, y, n = 6) { this.burst(x, y, { n, k: 'heart', c: ['#ff5fa8', '#ff8ecb', '#ff3d6e'], g: -90, v: 110, s: 13, life: 1.3, up: 40 }); },
  ring(x, y, c = '#ffffff', s = 60) { this.add({ x, y, vx: 0, vy: 0, g: 0, max: 0.55, s, c, k: 'ring', rot: 0, vr: 0, drag: 0 }); },
  smoke(x, y, n = 5) { this.burst(x, y, { n, k: 'smoke', c: ['#ffffff', '#f0e6ee'], g: -70, v: 40, s: 12, life: 1.2, up: 20 }); },
  emo(x, y, ch, s = 30) { this.add({ x, y, vx: rand(-20, 20), vy: -90, g: -20, max: 1.3, s, c: '#fff', k: 'emo', rot: 0, vr: 0, drag: 0.5, ch }); },
  bubbles(x, y, n = 5) { this.burst(x, y, { n, k: 'bubble', c: ['#ffffff'], g: -140, v: 50, s: 9, life: 1.6 }); },
  update(dt) {
    const P = this.p;
    for (let i = P.length - 1; i >= 0; i--) {
      const p = P[i]; p.life += dt; if (p.life >= p.max) { P[i] = P[P.length - 1]; P.pop(); continue; }
      const d = Math.exp(-p.drag * dt); p.vx *= d; p.vy = p.vy * d + p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.vr * dt;
    }
  },
  draw(g) {
    const P = this.p; if (!P.length) return;
    g.save();
    for (let pass = 0; pass < 2; pass++) {
      g.globalCompositeOperation = pass ? 'lighter' : 'source-over';
      for (let i = 0; i < P.length; i++) {
        const p = P[i], isL = p.k === 'spark'; if (isL !== !!pass) continue;
        const k = p.life / p.max, a = 1 - k * k; g.globalAlpha = a;
        if (p.k === 'spark') sparkle4(g, p.x, p.y, p.s * (0.5 + a * 0.6), p.c, p.rot);
        else if (p.k === 'star') star(g, p.x, p.y, p.s * (0.6 + 0.4 * a), p.c, 5, 0.46, p.rot);
        else if (p.k === 'heart') heart(g, p.x, p.y, p.s, p.c);
        else if (p.k === 'dot') circ(g, p.x, p.y, p.s * 0.5, p.c);
        else if (p.k === 'ring') { g.beginPath(); g.arc(p.x, p.y, p.s * (0.2 + k), 0, TAU); g.lineWidth = 4 * (1 - k) + 1; g.strokeStyle = p.c; g.stroke(); }
        else if (p.k === 'smoke') { g.globalAlpha = a * 0.5; circ(g, p.x, p.y, p.s * (0.6 + k * 1.6), p.c); }
        else if (p.k === 'bubble') { g.beginPath(); g.arc(p.x, p.y, p.s * 0.6, 0, TAU); g.lineWidth = 1.5; g.strokeStyle = 'rgba(255,255,255,.9)'; g.stroke(); circ(g, p.x - p.s * 0.2, p.y - p.s * 0.2, p.s * 0.12, '#fff'); }
        else if (p.k === 'emo') emoji(g, p.ch, p.x, p.y, p.s * (0.7 + 0.5 * Math.min(1, k * 4)), a);
      }
    }
    g.restore();
  },
};

/* ---------------------------------------------------------------------
   3-D CONFETTI — every piece tumbles in real 3-D with perspective
--------------------------------------------------------------------- */
const Confetti = {
  p: [], st: [], _sh: {}, nStuck: 0,
  sh(c) { return this._sh[c] || (this._sh[c] = [shade(c, -0.38), c, shade(c, 0.32)]); },
  make(x, y, z, vx, vy, vz, sc, c1, c2, big = 1) {
    return { x, y, z, vx, vy, vz, w: rand(10, 22) * sc * big, h: rand(6, 13) * sc * big, rx: rand(TAU), ry: rand(TAU), rz: rand(TAU), ax: rand(-9, 9), ay: rand(-9, 9), az: rand(-4, 4), sh: this.sh(c1 || pick(PARTY)), sh2: this.sh(c2 || pick(PARTY)), life: 0, max: rand(5, 9), round: Math.random() < 0.18, chk: 0, stuck: 0 };
  },
  /* o.z = depth it starts at · o.toward = how hard it is thrown at the viewer · o.ball = burst equally in every direction */
  explode(x, y, n = 280, power = 1, sc = 1, o = {}) {
    const z0 = o.z || 0, tw = o.toward == null ? 0.5 : o.toward, f = Math.max(App.w, App.h) * 0.9;
    for (let i = 0; i < n; i++) {
      const th = rand(TAU), ph = Math.acos(rand(-1, 1)), sp = rand(250, 1500) * power * sc;
      const vx = Math.sin(ph) * Math.cos(th) * sp, vy = o.ball ? Math.cos(ph) * sp : -Math.abs(Math.cos(ph)) * sp * 1.15 - 220 * sc;
      const vz = Math.sin(ph) * Math.sin(th) * sp * 0.9 - tw * f * 1.7 * rand(0.2, 1.2);   // thrown at the viewer
      if (this.p.length > 950) this.p.shift();
      this.p.push(this.make(x, y, z0, vx, vy, vz, sc, o.cols && pick(o.cols), o.cols && pick(o.cols), o.big || 1));
    }
  },
  /* long curly paper streamers */
  streamers(x, y, n = 10, power = 1, sc = 1, z0 = 0) {
    for (let i = 0; i < n; i++) {
      const th = rand(TAU), sp = rand(520, 1150) * power * sc, f = Math.max(App.w, App.h) * 0.9; if (this.st.length > 40) this.st.shift();
      this.st.push({ x, y, z: z0, vx: Math.cos(th) * sp * 0.85, vy: -rand(0.5, 1.25) * sp, vz: -rand(0.25, 1.1) * f * 1.1, pts: [], c: pick(PARTY), w: rand(4, 7) * sc, life: 0, max: rand(2.6, 4.2), ph: rand(TAU), amp: rand(14, 30) * sc, fr: rand(7, 12) });
    }
  },
  rain(w, n = 3, sc = 1) { for (let i = 0; i < n; i++) { if (this.p.length > 950) return; this.p.push(this.make(rand(-0.1, 1.1) * w, -30, rand(-260, 500), rand(-40, 40), rand(40, 160), rand(-30, 30), sc)); } },
  update(dt, w, h, sc = 1) {
    const P = this.p, f = Math.max(w, h) * 0.9, d = Math.exp(-1.5 * dt), cx = w / 2, cy = h / 2; let stuck = 0;
    for (let i = P.length - 1; i >= 0; i--) {
      const c = P[i]; c.life += dt;
      if (c.stuck) {                                           // stuck on the "glass": slide slowly down
        stuck++; c.sy += c.svy * dt; c.svy *= Math.exp(-dt * 0.5); c.rz += Math.sin(c.life * 3 + c.w) * dt * 0.4; c.rx *= Math.exp(-dt * 6); c.ry *= Math.exp(-dt * 6);
        if (c.life > c.max || c.sy > h + 40) { P[i] = P[P.length - 1]; P.pop(); } continue;
      }
      c.vx *= d; c.vz *= d; c.vy += 620 * sc * dt;
      const term = 190 * sc * (0.55 + 0.45 * Math.abs(Math.cos(c.rx))); if (c.vy > term) c.vy += (term - c.vy) * Math.min(1, dt * 6);
      c.x += (c.vx + Math.sin(c.ry) * 60 * sc) * dt; c.y += c.vy * dt; c.z += c.vz * dt;
      c.rx += c.ax * dt; c.ry += c.ay * dt; c.rz += c.az * dt;
      const s = f / Math.max(1, f + c.z), py = cy + (c.y - cy) * s;
      if (!c.chk && c.z < -f * 0.42) {
        c.chk = 1; const px = cx + (c.x - cx) * s;
        if (Math.random() < 0.17 && this.nStuck + stuck < 34 && px > 20 && px < w - 20 && py > 20 && py < h * 0.88) {
          c.stuck = 1; c.sx = px; c.sy = py; c.ss = s; c.svy = rand(12, 46) * sc; c.life = 0; c.max = rand(2.6, 5.5); c.vz = 0;
          c.rx = ((c.rx % Math.PI) + Math.PI) % Math.PI; if (c.rx > Math.PI / 2) c.rx -= Math.PI; c.ry = ((c.ry % Math.PI) + Math.PI) % Math.PI; if (c.ry > Math.PI / 2) c.ry -= Math.PI; continue;
        }
      }
      if (c.life > c.max || c.z < -f * 0.9 || py > h + 80 * s) { P[i] = P[P.length - 1]; P.pop(); }
    }
    this.nStuck = stuck;
    const T = this.st, d2 = Math.exp(-1.1 * dt);
    for (let i = T.length - 1; i >= 0; i--) {
      const s = T[i]; s.life += dt; s.vx *= d2; s.vz *= d2; s.vy = s.vy * d2 + 520 * sc * dt; s.x += s.vx * dt; s.y += s.vy * dt; s.z += s.vz * dt;
      s.pts.push(s.x + Math.cos(s.ph + s.life * s.fr) * s.amp, s.y + Math.sin(s.ph + s.life * s.fr * 0.9) * s.amp * 0.6, s.z); if (s.pts.length > 84) s.pts.splice(0, 3);
      if (s.life > s.max || s.z < -f * 0.88) T.splice(i, 1);
    }
  },
  draw(g, w, h) {
    const P = this.p, T = this.st; if (!P.length && !T.length) return;
    const f = Math.max(w, h) * 0.9, cx = w / 2, cy = h / 2;
    g.lineCap = 'round';
    for (const s of T) {                                        // streamers: ribbons with perspective width
      const n = s.pts.length / 3, a = Math.min(1, (s.max - s.life) / 0.5), sh = this.sh(s.c);
      for (let k = 1; k < n; k++) {
        const i = k * 3, s0 = f / Math.max(1, f + s.pts[i - 1]), s1 = f / Math.max(1, f + s.pts[i + 2]); if (s1 > 5) continue;
        g.globalAlpha = a * (s1 > 2.2 ? Math.max(0, 1 - (s1 - 2.2) / 2.8) : 1); g.strokeStyle = sh[(k >> 1) % 2 ? 2 : 1]; g.lineWidth = s.w * s1 * (0.35 + 0.65 * k / n);
        g.beginPath(); g.moveTo(cx + (s.pts[i - 3] - cx) * s0, cy + (s.pts[i - 2] - cy) * s0); g.lineTo(cx + (s.pts[i] - cx) * s1, cy + (s.pts[i + 1] - cy) * s1); g.stroke();
      }
    }
    P.sort((a, b) => (b.stuck ? -1e9 : b.z) - (a.stuck ? -1e9 : a.z));
    for (let i = 0; i < P.length; i++) {
      const c = P[i]; let s, px, py, al = c.life > c.max - 0.6 ? Math.max(0, (c.max - c.life) / 0.6) : 1;
      if (c.stuck) { s = c.ss; px = c.sx; py = c.sy; }
      else {
        s = f / Math.max(1, f + c.z); if (s > 5) continue; px = cx + (c.x - cx) * s; py = cy + (c.y - cy) * s;
        if (px < -160 || px > w + 160 || py < -160) continue;
        if (s > 2.2) al *= Math.max(0, 1 - (s - 2.2) / 2.8); else if (c.z > 0) al *= Math.max(0.55, 1 - c.z / (f * 2.4));
      }
      const hw = c.w * 0.5 * s, hh = c.h * 0.5 * s, cX = Math.cos(c.rx), sX = Math.sin(c.rx), cY = Math.cos(c.ry), sY = Math.sin(c.ry), cZ = Math.cos(c.rz), sZ = Math.sin(c.rz);
      const ax0 = hw * cY, bx0 = hh * sX * sY, by0 = hh * cX;
      const ax = ax0 * cZ, ay = ax0 * sZ, bx = bx0 * cZ - by0 * sZ, by = bx0 * sZ + by0 * cZ;
      const nz = (ax * by - ay * bx) / (hw * hh + 1e-6), sh = nz > 0 ? c.sh : c.sh2;
      if (c.stuck) { g.globalAlpha = al * 0.22; g.fillStyle = '#3c0028'; g.beginPath(); g.moveTo(px - ax - bx + 4, py - ay - by + 6); g.lineTo(px + ax - bx + 4, py + ay - by + 6); g.lineTo(px + ax + bx + 4, py + ay + by + 6); g.lineTo(px - ax + bx + 4, py - ay + by + 6); g.fill(); }
      g.fillStyle = sh[Math.abs(nz) > 0.8 ? 2 : Math.abs(nz) > 0.35 ? 1 : 0]; g.globalAlpha = al;
      g.beginPath();
      if (c.round) g.ellipse(px, py, Math.max(0.6, Math.hypot(ax, ay)), Math.max(0.6, Math.abs(nz) * hw), Math.atan2(ay, ax), 0, TAU);
      else { g.moveTo(px - ax - bx, py - ay - by); g.lineTo(px + ax - bx, py + ay - by); g.lineTo(px + ax + bx, py + ay + by); g.lineTo(px - ax + bx, py - ay + by); }
      g.fill();
    }
    g.globalAlpha = 1;
  },
};

/* ---------------------------------------------------------------------
   LIQUID 1 — a springy water surface (honey river, lagoon top)
--------------------------------------------------------------------- */
class Water1D {
  constructor(n) { this.n = n; this.h = new Float32Array(n); this.v = new Float32Array(n); this.l = new Float32Array(n); this.r = new Float32Array(n); }
  splash(k, f) { const i = clamp(Math.round(k * (this.n - 1)), 1, this.n - 2); this.v[i] += f; this.v[i - 1] += f * 0.6; this.v[i + 1] += f * 0.6; }
  step(dt) {
    const n = this.n, h = this.h, v = this.v, lim = this.lim || 1e3, reps = clamp(Math.round(dt * 60), 1, 3);
    for (let rep = 0; rep < reps; rep++) {
      for (let i = 0; i < n; i++) { v[i] += -0.022 * h[i] - 0.035 * v[i]; h[i] += v[i]; }
      for (let pass = 0; pass < 3; pass++) {
        for (let i = 0; i < n; i++) { if (i > 0) { this.l[i] = 0.2 * (h[i] - h[i - 1]); v[i - 1] += this.l[i]; } if (i < n - 1) { this.r[i] = 0.2 * (h[i] - h[i + 1]); v[i + 1] += this.r[i]; } }
        for (let i = 0; i < n; i++) { if (i > 0) h[i - 1] += this.l[i]; if (i < n - 1) h[i + 1] += this.r[i]; }
      }
      for (let i = 0; i < n; i++) { if (h[i] > lim) { h[i] = lim; v[i] *= 0.5; } else if (h[i] < -lim) { h[i] = -lim; v[i] *= 0.5; } if (!(v[i] === v[i])) { v[i] = 0; h[i] = 0; } }
    }
  }
  at(k) { const f = clamp(k, 0, 1) * (this.n - 1), i = f | 0, j = Math.min(this.n - 1, i + 1); return lerp(this.h[i], this.h[j], f - i); }
}

/* ---------------------------------------------------------------------
   LIQUID 2 — a 2-D ripple tank with refraction (the mirror pond)
--------------------------------------------------------------------- */
class Ripple2D {
  constructor(w, h) {
    this.w = w; this.h = h; this.a = new Float32Array(w * h); this.b = new Float32Array(w * h);
    this.cv = document.createElement('canvas'); this.cv.width = w; this.cv.height = h; this.cx = this.cv.getContext('2d');
    this.img = this.cx.createImageData(w, h); this.tex = null;
  }
  setTexture(paint) { paint(this.cx, this.w, this.h); this.tex = this.cx.getImageData(0, 0, this.w, this.h).data; }
  drop(x, y, r, amt) {
    const w = this.w, h = this.h; x |= 0; y |= 0;
    for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) { const px = x + dx, py = y + dy, d = dx * dx + dy * dy; if (px > 0 && px < w - 1 && py > 0 && py < h - 1 && d <= r * r) this.a[py * w + px] += amt * (1 - d / (r * r + 1)); }
  }
  step() {
    const w = this.w, h = this.h, a = this.a, b = this.b;
    for (let y = 1; y < h - 1; y++) for (let i = y * w + 1, e = y * w + w - 1; i < e; i++) b[i] = ((a[i - 1] + a[i + 1] + a[i - w] + a[i + w]) * 0.5 - b[i]) * 0.985;
    this.a = b; this.b = a;
  }
  render() {
    const w = this.w, h = this.h, a = this.a, src = this.tex, d = this.img.data; if (!src) return;
    for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) {
      const i = y * w + x, dx = a[i - 1] - a[i + 1], dy = a[i - w] - a[i + w];
      let sx = (x + dx * 0.9) | 0, sy = (y + dy * 0.9) | 0; sx = sx < 0 ? 0 : sx >= w ? w - 1 : sx; sy = sy < 0 ? 0 : sy >= h ? h - 1 : sy;
      const j = (sy * w + sx) * 4, l = (dx + dy) * 3.2, o = i * 4;
      d[o] = src[j] + l; d[o + 1] = src[j + 1] + l; d[o + 2] = src[j + 2] + l; d[o + 3] = 255;
    }
    this.cx.putImageData(this.img, 0, 0);
  }
}

/* ---------------------------------------------------------------------
   JELLY — a ring of springs; pokes send wobbles around the body
--------------------------------------------------------------------- */
class Blob {
  constructor(n = 26) { this.n = n; this.o = new Float32Array(n); this.v = new Float32Array(n); }
  poke(angle, force, spread = 5) {
    const n = this.n, c = ((angle / TAU) % 1 + 1) % 1 * n;
    for (let i = 0; i < n; i++) { let d = Math.abs(i - c); d = Math.min(d, n - d); this.v[i] -= force * Math.exp(-d * d / spread); }
  }
  squish(f) { for (let i = 0; i < this.n; i++) this.v[i] += Math.cos(i / this.n * TAU * 2) * f; }
  step(dt) {
    const n = this.n, o = this.o, v = this.v, s = Math.min(2, dt * 60), damp = Math.pow(0.93, s);
    for (let i = 0; i < n; i++) { const l = o[(i + n - 1) % n], r = o[(i + 1) % n]; v[i] = (v[i] + (-0.07 * o[i] + 0.26 * (l + r - 2 * o[i])) * s) * damp; }
    for (let i = 0; i < n; i++) o[i] = clamp(o[i] + v[i] * s, -0.6, 0.8);
  }
  path(g, cx, cy, rx, ry, a0 = 0, a1 = TAU) {
    const n = this.n, pt = i => { const k = ((i % n) + n) % n, a = a0 + (a1 - a0) * k / n, r = 1 + this.o[k]; return [cx + Math.cos(a) * rx * r, cy + Math.sin(a) * ry * r]; };
    g.beginPath(); let [x0, y0] = pt(0), [x1, y1] = pt(1); g.moveTo((x0 + x1) / 2, (y0 + y1) / 2);
    for (let i = 1; i <= n; i++) { const [xa, ya] = pt(i), [xb, yb] = pt(i + 1); g.quadraticCurveTo(xa, ya, (xa + xb) / 2, (ya + yb) / 2); }
    g.closePath();
  }
}

/* ---------------------------------------------------------------------
   GRAVITY — little planets really pull on things
--------------------------------------------------------------------- */
function gravStep(p, bodies, dt, GC, soft = 400) {
  let ax = 0, ay = 0;
  for (let i = 0; i < bodies.length; i++) { const b = bodies[i], dx = b.x - p.x, dy = b.y - p.y, d2 = dx * dx + dy * dy + soft, inv = GC * b.m / (d2 * Math.sqrt(d2)); ax += dx * inv; ay += dy * inv; }
  p.vx += ax * dt; p.vy += ay * dt; p.x += p.vx * dt; p.y += p.vy * dt;
}

/* ---------------------------------------------------------------------
   WEBGL — real-time ray tracing & gravitational lensing shaders
--------------------------------------------------------------------- */
const SH_HEAD = '#ifdef GL_FRAGMENT_PRECISION_HIGH\nprecision highp float;\n#else\nprecision mediump float;\n#endif\nuniform vec2 uRes;uniform float uT;\nfloat hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}\n';
const SHADERS = {
  /* Crystal Cavern: analytic ray tracer — reflections, refraction, soft coloured shadows */
  cavern: SH_HEAD + `
uniform float uOff;uniform float uF;uniform vec3 uL;uniform vec4 uS[6];uniform vec3 uC[6];uniform float uG[6];
float iS(vec3 ro,vec3 rd,vec4 s){vec3 oc=ro-s.xyz;float b=dot(oc,rd);float c=dot(oc,oc)-s.w*s.w;float h=b*b-c;if(h<0.)return -1.;h=sqrt(h);float t=-b-h;if(t<.002)t=-b+h;return t;}
vec3 sky(vec3 rd){
  float y=clamp(rd.y*.5+.5,0.,1.);
  vec3 c=mix(vec3(.17,.05,.30),vec3(.03,.04,.17),y);
  c+=vec3(.25,.05,.3)*pow(max(0.,1.-abs(rd.y)*2.2),2.)*.5;
  vec2 p=vec2(atan(rd.z,rd.x)*9.,rd.y*16.);vec2 ip=floor(p);float h=hash(ip);
  vec2 f=fract(p)-.5;float tw=step(.9,h)*(.55+.45*sin(uT*2.5+h*60.));
  c+=mix(vec3(1.,.7,.95),vec3(.6,.85,1.),hash(ip+3.))*tw*smoothstep(.3,0.,length(f));
  c+=vec3(.5,.2,.6)*pow(max(0.,sin(p.x*.35)*sin(p.y*.3+1.)),3.)*.35;
  return c;
}
void main(){
  vec2 uv=(gl_FragCoord.xy-.5*uRes)/uRes.y;uv.y-=uOff;
  vec3 ro=vec3(0.,1.7,6.4),ta=vec3(0.,1.,0.);
  vec3 fw=normalize(ta-ro),rt=normalize(cross(fw,vec3(0.,1.,0.))),up=cross(rt,fw);
  vec3 rd=normalize(fw*uF+uv.x*rt+uv.y*up);
  vec3 col=vec3(0.),att=vec3(1.);
  for(int b=0;b<4;b++){
    float tm=1e9;int id=-1;vec4 sp=vec4(0.);vec3 sc=vec3(0.);float gw=0.;
    for(int i=0;i<6;i++){float t=iS(ro,rd,uS[i]);if(t>.002&&t<tm){tm=t;id=i;sp=uS[i];sc=uC[i];gw=uG[i];}}
    if(rd.y<-.0005){float t=-ro.y/rd.y;if(t>.002&&t<tm){tm=t;id=10;}}
    if(id<0){col+=att*sky(rd);break;}
    vec3 p=ro+rd*tm;
    vec3 n=(id==10)?vec3(0.,1.,0.):normalize(p-sp.xyz);
    vec3 ld=uL-p;float ll=length(ld);ld/=ll;float la=1.7/(1.+.07*ll*ll);
    float sh=1.;for(int i=0;i<6;i++){float t=iS(p+n*.004,ld,uS[i]);if(t>.004&&t<ll)sh*=.4;}
    if(id==10){
      vec2 q=p.xz*.8;float chk=mod(floor(q.x)+floor(q.y),2.);
      vec3 base=mix(vec3(.16,.07,.36),vec3(.46,.22,.66),chk);
      float fade=exp(-dot(p.xz,p.xz)*.012);
      vec3 lit=base*(max(dot(n,ld),0.)*sh*la+.12);
      for(int i=1;i<6;i++){vec3 d=uS[i].xyz-p;lit+=uC[i]*(.3+uG[i]*1.6)/(1.+dot(d,d)*1.3);}
      col+=att*(lit*fade*.8+(1.-fade)*vec3(.1,.045,.235));
      float fr=.18+.6*pow(1.-max(dot(-rd,n),0.),4.);
      att*=fr*fade;rd=reflect(rd,n);ro=p+n*.004;
    }else if(id==0){
      float fr=.06+.94*pow(1.-max(dot(-rd,n),0.),4.);
      vec3 hv=normalize(ld-rd);
      col+=att*(vec3(1.)*pow(max(dot(n,hv),0.),120.)*2.*sh+sky(reflect(rd,n))*fr+sc*gw*.6);
      vec3 r1=refract(rd,n,.74);float ch=2.*sp.w*dot(r1,-n);vec3 p2=p+r1*ch;vec3 n2=normalize(p2-sp.xyz);
      vec3 r2=refract(r1,-n2,1.35);if(dot(r2,r2)<.01)r2=reflect(r1,-n2);
      att*=mix(vec3(1.),sc,.35)*(1.-fr);ro=p2+n2*.004;rd=r2;
    }else{
      float fr=.25+.75*pow(1.-max(dot(-rd,n),0.),3.);
      float dif=max(dot(n,ld),0.)*sh*la;vec3 hv=normalize(ld-rd);float spc=pow(max(dot(n,hv),0.),70.)*sh;
      float inner=pow(max(dot(n,-rd),0.),2.);
      col+=att*(sc*(dif*.75+.2+gw*1.5+inner*.3)+vec3(1.)*spc*1.6);
      att*=mix(sc,vec3(1.),.3)*fr;rd=reflect(rd,n);ro=p+n*.004;
    }
    if(max(att.r,max(att.g,att.b))<.03)break;
  }
  col=col/(1.+col*.55);col=pow(col,vec3(.52));
  float lum=dot(col,vec3(.3,.59,.11));col=clamp(mix(vec3(lum),col,1.45),0.,1.);
  vec2 v=gl_FragCoord.xy/uRes-.5;col*=1.-dot(v,v)*.6;
  gl_FragColor=vec4(col,1.);
}`,
  /* Gulp the black hole: light bends around him */
  blackhole: SH_HEAD + `
uniform vec2 uC;uniform float uR;
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*noise(p);p*=2.03;a*=.5;}return s;}
vec3 space(vec2 p){
  vec3 c=mix(vec3(.06,.02,.15),vec3(.02,.03,.11),clamp(p.y+.5,0.,1.));
  float n=fbm(p*2.2+vec2(uT*.01,0.));c+=vec3(.6,.2,.62)*pow(n,2.2)*.95;
  float n2=fbm(p*3.1+7.);c+=vec3(.1,.38,.72)*pow(n2,3.)*.85;
  for(int i=0;i<3;i++){float s=16.+float(i)*13.;vec2 q=p*s+float(i)*17.3;vec2 ip=floor(q);vec2 f=fract(q)-.5;float h=hash(ip);
    if(h>.84){vec2 o=(vec2(hash(ip+1.3),hash(ip+2.7))-.5)*.6;float d=length(f-o);float tw=.6+.4*sin(uT*(1.+h*3.)+h*50.);
      c+=mix(vec3(1.,.8,.95),vec3(.7,.88,1.),hash(ip+5.))*smoothstep(.1,0.,d)*tw;}}
  return c;
}
void main(){
  vec2 uv=(gl_FragCoord.xy-.5*uRes)/uRes.y;vec2 d=uv-uC;float r=length(d);
  float bend=min(uR*uR*1.5/(r*r+1e-4),1.2);
  vec3 col=space(uv-d*bend);
  vec2 e=vec2(d.x,d.y*3.4);float er=length(e)+1e-5;vec2 pp=e/er;
  float dm=smoothstep(uR*1.25,uR*1.7,er)*smoothstep(uR*3.7,uR*2.3,er);
  float a=uT*.7+er*7./max(uR,.01)*.12;vec2 pr=vec2(pp.x*cos(a)-pp.y*sin(a),pp.x*sin(a)+pp.y*cos(a));
  float sw=fbm(pr*2.6+er*9.);
  vec3 dc=mix(vec3(1.,.32,.7),vec3(1.,.93,.66),sw)*(.55+1.3*sw)*(1.+.35*pp.x);
  float hole=smoothstep(uR*1.02,uR*.97,r);
  if(d.y>0.)col=mix(col,dc,dm*.95);
  float arc=smoothstep(.05,0.,abs(r-uR*1.32))*smoothstep(-.2*uR,.5*uR,d.y);col+=vec3(1.,.6,.82)*arc*(.5+.5*sw);
  col=mix(col,vec3(0.),hole);
  col+=vec3(1.,.55,.85)*exp(-abs(r-uR*1.04)*55.)*.9;
  if(d.y<=0.)col=mix(col,dc,dm*.95);
  col=col/(1.+col*.5);col=pow(col,vec3(.72));
  gl_FragColor=vec4(col,1.);
}`,
};
const GLX = {
  cv: null, gl: null, ok: false, progs: {}, scale: 0.55, slow: 0, w: 0, h: 0, log: [],
  init() {
    this.cv = $('#gl');
    try { const o = { antialias: false, alpha: false, powerPreference: 'high-performance', preserveDrawingBuffer: /debug/.test(location.hash) }; this.gl = this.cv.getContext('webgl', o) || this.cv.getContext('experimental-webgl', o); } catch (e) { }
    const gl = this.gl; if (!gl) return;
    const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const vs = this.sh(gl.VERTEX_SHADER, 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}');
    for (const name in SHADERS) {
      const fs = this.sh(gl.FRAGMENT_SHADER, SHADERS[name]); if (!vs || !fs) continue;
      const pr = gl.createProgram(); gl.attachShader(pr, vs); gl.attachShader(pr, fs); gl.bindAttribLocation(pr, 0, 'p'); gl.linkProgram(pr);
      if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { this.log.push('link ' + name + ': ' + gl.getProgramInfoLog(pr)); continue; }
      this.progs[name] = { pr, loc: {} };
    }
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    this.ok = true;
    this.cv.addEventListener('webglcontextlost', e => { e.preventDefault(); this.ok = false; });
  },
  sh(type, src) { const gl = this.gl, s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { this.log.push('shader: ' + gl.getShaderInfoLog(s)); return null; } return s; },
  has(name) { return this.ok && !!this.progs[name]; },
  resize(w, h) { this.w = w; this.h = h; const W = Math.max(2, Math.round(w * this.scale)), H = Math.max(2, Math.round(h * this.scale)); if (this.cv.width !== W || this.cv.height !== H) { this.cv.width = W; this.cv.height = H; } },
  draw(name, U, t, dt) {
    const p = this.progs[name], gl = this.gl; if (!this.ok || !p) return false;
    if (dt > 0.036) this.slow++; else this.slow = Math.max(0, this.slow - 1);
    if (this.slow > 45 && this.scale > 0.3) { this.scale *= 0.8; this.slow = 0; this.resize(this.w, this.h); }
    gl.viewport(0, 0, this.cv.width, this.cv.height); gl.useProgram(p.pr);
    const L = k => (k in p.loc) ? p.loc[k] : (p.loc[k] = gl.getUniformLocation(p.pr, k));
    gl.uniform2f(L('uRes'), this.cv.width, this.cv.height); gl.uniform1f(L('uT'), t % 1000);
    for (const k in U) {
      const v = U[k], l = L(k); if (!l) continue;
      if (typeof v === 'number') gl.uniform1f(l, v);
      else if (v.n === 4) gl.uniform4fv(l, v.v); else if (v.n === 3) gl.uniform3fv(l, v.v); else if (v.n === 1) gl.uniform1fv(l, v.v);
      else if (v.length === 2) gl.uniform2f(l, v[0], v[1]); else if (v.length === 3) gl.uniform3f(l, v[0], v[1], v[2]);
    }
    gl.drawArrays(gl.TRIANGLES, 0, 3); return true;
  },
};
