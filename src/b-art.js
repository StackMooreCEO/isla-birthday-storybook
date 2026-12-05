/* =====================================================================
   ART TOOLKIT — every picture in the book is painted by this code
===================================================================== */
function circ(g, x, y, r, fill) { g.beginPath(); g.arc(x, y, Math.max(0, r), 0, TAU); if (fill) { g.fillStyle = fill; g.fill(); } }
function ell(g, x, y, rx, ry, rot, fill) { g.beginPath(); g.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot || 0, 0, TAU); if (fill) { g.fillStyle = fill; g.fill(); } }
function rr(g, x, y, w, h, r, fill) {
  r = Math.min(r, w / 2, h / 2); g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); if (fill) { g.fillStyle = fill; g.fill(); }
}
function line(g, x0, y0, x1, y1, w, col) { g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); if (w) g.lineWidth = w; if (col) g.strokeStyle = col; g.stroke(); }
function lg(g, x0, y0, x1, y1, ...s) { const gr = g.createLinearGradient(x0, y0, x1, y1); for (let i = 0; i < s.length; i += 2) gr.addColorStop(s[i], s[i + 1]); return gr; }
function rg(g, x, y, r0, r1, ...s) { const gr = g.createRadialGradient(x, y, r0, x, y, Math.max(r1, r0 + 0.01)); for (let i = 0; i < s.length; i += 2) gr.addColorStop(s[i], s[i + 1]); return gr; }
const _hexCache = new Map();
function hexA(h, a) {
  let c = _hexCache.get(h); if (!c) { const n = parseInt(h.slice(1), 16); c = [(n >> 16) & 255, (n >> 8) & 255, n & 255]; _hexCache.set(h, c); }
  return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')';
}
function shade(h, amt) {
  const n = parseInt(h.slice(1), 16); let r = (n >> 16) & 255, gg = (n >> 8) & 255, b = n & 255;
  const f = c => Math.round(amt < 0 ? c * (1 + amt) : c + (255 - c) * amt);
  return '#' + ((1 << 24) | (f(r) << 16) | (f(gg) << 8) | f(b)).toString(16).slice(1);
}
function glow(g, x, y, r, hex, a = 1) { g.fillStyle = rg(g, x, y, 0, r, 0, hexA(hex, a), 1, hexA(hex, 0)); g.fillRect(x - r, y - r, r * 2, r * 2); }
function starPath(g, x, y, R, n = 5, inner = 0.46, rot = -Math.PI / 2) {
  g.beginPath(); for (let i = 0; i < n * 2; i++) { const a = rot + i * Math.PI / n, r = i % 2 ? R * inner : R; g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } g.closePath();
}
function star(g, x, y, R, fill, n, inner, rot) { starPath(g, x, y, R, n, inner, rot); g.fillStyle = fill; g.fill(); }
function sparkle4(g, x, y, r, fill, rot = 0) { starPath(g, x, y, r, 4, 0.2, rot); g.fillStyle = fill; g.fill(); }
function heartPath(g, x, y, s) {
  g.beginPath(); g.moveTo(x, y + s * 0.42); g.bezierCurveTo(x - s * 0.75, y - s * 0.05, x - s * 0.5, y - s * 0.62, x, y - s * 0.22);
  g.bezierCurveTo(x + s * 0.5, y - s * 0.62, x + s * 0.75, y - s * 0.05, x, y + s * 0.42); g.closePath();
}
function heart(g, x, y, s, fill) { heartPath(g, x, y, s); g.fillStyle = fill; g.fill(); }
function wavy(g, x0, y0, x1, y1, amp, n) {
  g.beginPath(); const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
  for (let i = 0; i <= n * 4; i++) { const k = i / (n * 4), o = Math.sin(k * n * TAU) * amp; g.lineTo(x0 + dx * k + nx * o, y0 + dy * k + ny * o); } g.stroke();
}
function emoji(g, ch, x, y, size, a = 1) {
  g.save(); g.globalAlpha *= a; g.font = size + 'px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#000'; g.fillText(ch, x, y); g.restore();
}
function unit(g, x, y, H, flip, fn) { g.save(); g.translate(x, y); const u = H / 100; g.scale(flip ? -u : u, u); g.lineJoin = g.lineCap = 'round'; fn(); g.restore(); }

/* ---------- faces ---------- */
const INK = '#3a2233';
const blinking = (t, seed = 0) => ((t * 0.8 + seed * 1.7) % 4.3) < 0.14;
function eye(g, x, y, r, t, seed, happy) {
  if (happy || blinking(t, seed)) { g.beginPath(); g.arc(x, y + r * 0.25, r * 0.85, Math.PI * 1.12, Math.PI * 1.88); g.lineWidth = r * 0.45; g.lineCap = 'round'; g.strokeStyle = INK; g.stroke(); return; }
  ell(g, x, y, r * 0.84, r, 0, INK); circ(g, x - r * 0.26, y - r * 0.36, r * 0.36, '#fff'); circ(g, x + r * 0.3, y + r * 0.32, r * 0.17, '#fff');
}
function eyes(g, dx, y, r, t, seed, happy) { eye(g, -dx, y, r, t, seed, happy); eye(g, dx, y, r, t, seed, happy); }
function blush(g, dx, y, r) { ell(g, -dx, y, r, r * 0.62, 0, 'rgba(255,95,150,.42)'); ell(g, dx, y, r, r * 0.62, 0, 'rgba(255,95,150,.42)'); }
function smile(g, x, y, w, lw, col) { g.beginPath(); g.arc(x, y - w * 0.35, w, Math.PI * 0.2, Math.PI * 0.8); g.lineWidth = lw; g.lineCap = 'round'; g.strokeStyle = col || INK; g.stroke(); }
function catMouth(g, x, y, w, lw) { g.beginPath(); g.arc(x - w / 2, y, w / 2, 0, Math.PI); g.arc(x + w / 2, y, w / 2, 0, Math.PI); g.lineWidth = lw; g.strokeStyle = INK; g.stroke(); }

/* =====================================================================
   FRIENDS  — each is drawn in a 100-unit-tall design space
===================================================================== */
function limb(g, x0, y0, x1, y1, w, c) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); }

function gingerBear(g, x, y, H, t, o = {}) {
  const c = '#cd8845', d = '#a5632b', ic = '#fff7ea', s = o.seed || 0, wig = Math.sin(t * 3 + s) * 3, hop = o.hop || 0;
  ell(g, x, y, H * 0.26, H * 0.05, 0, 'rgba(40,0,20,.2)');
  unit(g, x, y - hop, H, o.flip, () => {
    limb(g, -11, -24, -13, -9, 17, c); limb(g, 11, -24, 13, -9, 17, c);
    limb(g, -17, -45, -31, o.wave ? -62 + wig : -37 + wig, 14, c); limb(g, 17, -45, 31, -37 - wig, 14, c);
    ell(g, 0, -37, 21, 22, 0, c);
    circ(g, -17, -86, 8.5, c); circ(g, 17, -86, 8.5, c); circ(g, -17, -86, 4.2, d); circ(g, 17, -86, 4.2, d);
    circ(g, 0, -68, 22, c);
    g.strokeStyle = ic; g.lineWidth = 2.3;
    wavy(g, -20, -12, -6, -12, 1.5, 2); wavy(g, 6, -12, 20, -12, 1.5, 2);
    wavy(g, -35, o.wave ? -56 + wig : -42 + wig, -25, o.wave ? -62 + wig : -33 + wig, 1.3, 1.5); wavy(g, 25, -33 - wig, 35, -42 - wig, 1.3, 1.5);
    ell(g, 0, -61, 9.5, 7.2, 0, '#e6ad6e'); ell(g, 0, -64.5, 3.3, 2.4, 0, '#5a2f18'); smile(g, 0, -59.5, 3.6, 1.5, '#5a2f18');
    eyes(g, 8.5, -71, 3.5, t, s, o.happy); blush(g, 15, -63, 4);
    const b = o.btn || ['#ff5fa8', '#52d6c4'];
    circ(g, 0, -43, 3.8, b[0]); circ(g, -1, -44, 1.2, 'rgba(255,255,255,.7)'); circ(g, 0, -31, 3.8, b[1]); circ(g, -1, -32, 1.2, 'rgba(255,255,255,.7)');
    if (o.acc === 'bow') { g.fillStyle = '#e8384f'; g.beginPath(); g.moveTo(0, -50); g.lineTo(-10, -56); g.lineTo(-10, -44); g.closePath(); g.fill(); g.beginPath(); g.moveTo(0, -50); g.lineTo(10, -56); g.lineTo(10, -44); g.closePath(); g.fill(); circ(g, 0, -50, 2.6, '#ff7a8a'); }
    if (o.acc === 'flower') { for (let i = 0; i < 5; i++) circ(g, 17 + Math.cos(i * TAU / 5) * 4.5, -90 + Math.sin(i * TAU / 5) * 4.5, 3.4, '#fff'); circ(g, 17, -90, 2.6, '#ff8ecb'); g.strokeStyle = ic; g.lineWidth = 2; wavy(g, -15, -25, 15, -25, 1.6, 3); }
    if (o.acc === 'scarf') { g.strokeStyle = '#ff4f6e'; g.lineWidth = 6; g.beginPath(); g.arc(0, -55, 16, Math.PI * 0.15, Math.PI * 0.85); g.stroke(); limb(g, 9, -44, 13, -32, 6, '#ff4f6e'); g.strokeStyle = '#fff'; g.lineWidth = 1.6; line(g, 10, -41, 14, -42); line(g, 11, -36, 15, -37); }
  });
}
FRIENDS.crumb.draw = (g, x, y, H, t, o = {}) => gingerBear(g, x, y, H, t, Object.assign({ acc: 'scarf', btn: ['#ff5fa8', '#ffc93e'], seed: 2 }, o));

FRIENDS.glimmer.draw = (g, x, y, H, t, o = {}) => {
  const lit = o.dim ? 0.15 : 0.55 + Math.sin(t * 4) * 0.18;
  g.save(); g.globalCompositeOperation = 'lighter'; glow(g, x, y - H * 0.3, H * 0.75, '#fff27a', lit); g.restore();
  unit(g, x, y, H, o.flip, () => {
    const f = Math.abs(Math.sin(t * 34));
    ell(g, -15, -64, 17, 4 + f * 9, -0.5, 'rgba(225,245,255,.7)'); ell(g, 15, -64, 17, 4 + f * 9, 0.5, 'rgba(225,245,255,.7)');
    ell(g, 0, -30, 15, 19, 0, o.dim ? '#7d7a5c' : lg(g, 0, -48, 0, -12, 0, '#fff9b8', 1, '#c3f25a'));
    ell(g, 0, -52, 13, 12, 0, '#5b3a78'); circ(g, 0, -70, 15.5, '#70489a');
    g.strokeStyle = '#70489a'; g.lineWidth = 2; g.beginPath(); g.moveTo(-5, -83); g.quadraticCurveTo(-7, -93, -13, -96); g.moveTo(5, -83); g.quadraticCurveTo(7, -93, 13, -96); g.stroke();
    circ(g, -13, -96, 2.8, '#fff27a'); circ(g, 13, -96, 2.8, '#fff27a');
    eyes(g, 6.5, -70, 4.2, t, 5, o.happy || o.sleep); blush(g, 11, -64, 3); smile(g, 0, -64.5, 3, 1.3, '#2a1433');
  });
};

FRIENDS.pip.draw = (g, x, y, H, t, o = {}) => unit(g, x, y, H, o.flip, () => {
  const f = Math.abs(Math.sin(t * 26));
  g.fillStyle = 'rgba(255,215,240,.75)';
  ell(g, -17, -46, 18, 4 + f * 8, -0.6); g.fill(); ell(g, 17, -46, 18, 4 + f * 8, 0.6); g.fill();
  ell(g, -13, -32, 12, 3 + f * 5, 0.4); g.fill(); ell(g, 13, -32, 12, 3 + f * 5, -0.4); g.fill();
  limb(g, -4, -20, -5, -5, 3.4, '#ffd9b8'); limb(g, 4, -20, 5, -5, 3.4, '#ffd9b8'); circ(g, -5, -4, 2.6, '#ff5fa8'); circ(g, 5, -4, 2.6, '#ff5fa8');
  g.beginPath(); g.moveTo(0, -50); g.quadraticCurveTo(-13, -30, -13, -18); g.quadraticCurveTo(-6, -22, 0, -16); g.quadraticCurveTo(6, -22, 13, -18); g.quadraticCurveTo(13, -30, 0, -50); g.fillStyle = '#7ed957'; g.fill();
  limb(g, -6, -42, -15, -34, 3.2, '#ffd9b8'); limb(g, 6, -42, 17, -50, 3.2, '#ffd9b8');
  limb(g, 17, -50, 24, -62, 1.4, '#fff'); star(g, 24, -64, 5, '#ffe066', 5, 0.46, t * 2);
  circ(g, 0, -58, 14, '#ffe1cc');
  g.beginPath(); g.moveTo(-27, -63); g.bezierCurveTo(-27, -101, 27, -101, 27, -63); g.quadraticCurveTo(0, -55, -27, -63); g.closePath();
  g.fillStyle = lg(g, 0, -100, 0, -58, 0, '#ff8ecb', 1, '#ff4f9f'); g.fill();
  circ(g, -13, -79, 4.2, '#fff'); circ(g, 6, -86, 5, '#fff'); circ(g, 16, -72, 3.4, '#fff'); circ(g, -2, -68, 2.8, '#fff');
  eyes(g, 5.6, -56, 3.1, t, 8, o.happy); blush(g, 9.5, -51.5, 2.6); smile(g, 0, -52.5, 2.8, 1.2);
});

FRIENDS.waddles.draw = (g, x, y, H, t, o = {}) => {
  ell(g, x, y, H * 0.26, H * 0.05, 0, 'rgba(20,20,60,.2)');
  unit(g, x, y, H, o.flip, () => {
    const fl = Math.sin(t * 5) * 0.25, wob = Math.sin(t * 4) * 0.04; g.rotate(wob);
    ell(g, -10, -3, 10, 4.5, 0, '#ff9b2f'); ell(g, 10, -3, 10, 4.5, 0, '#ff9b2f');
    ell(g, -27, -42, 6.5, 19, 0.35 + fl, '#2f3f6e'); ell(g, 27, -42, 6.5, 19, -0.35 - fl, '#2f3f6e');
    ell(g, 0, -44, 26, 42, 0, lg(g, -26, 0, 26, 0, 0, '#27345c', 0.5, '#3a4d85', 1, '#27345c'));
    ell(g, 0, -37, 18, 31, 0, '#fff'); circ(g, -8, -64, 11.5, '#fff'); circ(g, 8, -64, 11.5, '#fff');
    eyes(g, 8, -66, 3.7, t, 11, o.happy); blush(g, 14, -59, 3.4);
    g.beginPath(); g.moveTo(-5.5, -60.5); g.lineTo(5.5, -60.5); g.lineTo(0, -53); g.closePath(); g.fillStyle = '#ff9b2f'; g.fill();
    ell(g, 0, -49, 21, 5, 0, '#ff4f6e'); rr(g, 9, -50, 8, 17, 3, '#ff4f6e');
    rr(g, -16, -93, 32, 11, 5, '#3d8bff'); ell(g, 5, -82.5, 16, 3.6, 0, '#2a66c9'); star(g, 0, -88, 3.4, '#ffe066');
    limb(g, -17, -55, 19, -24, 2, '#8a5a3c'); rr(g, 11, -29, 17, 13, 3, '#b9733a'); rr(g, 14.5, -26, 10, 7, 1, '#fff'); g.beginPath(); g.moveTo(14.5, -26); g.lineTo(19.5, -22); g.lineTo(24.5, -26); g.lineWidth = 0.9; g.strokeStyle = '#ff4f9f'; g.stroke();
  });
};

FRIENDS.flurry.draw = (g, x, y, H, t, o = {}) => unit(g, x, y, H, o.flip, () => {
  const fl = Math.sin(t * 6) * 0.35, body = '#d9f1ff';
  g.strokeStyle = '#bfe6ff'; g.lineWidth = 10; g.beginPath(); g.moveTo(12, -16); g.quadraticCurveTo(40, -4, 42, -28); g.stroke(); star(g, 43, -32, 7, '#fff', 6, 0.4, t);
  for (const sgn of [-1, 1]) {
    g.save(); g.translate(sgn * 14, -56); g.scale(sgn, 1); g.rotate(0.5 + fl);
    g.beginPath(); g.moveTo(0, 0); g.lineTo(32, -24); g.quadraticCurveTo(24, -9, 27, 2); g.quadraticCurveTo(16, -6, 13, 7); g.closePath(); g.fillStyle = '#ffb6e0'; g.fill(); g.lineWidth = 2; g.strokeStyle = body; g.stroke(); g.restore();
  }
  ell(g, -10, -4, 9.5, 5.5, 0, body); ell(g, 10, -4, 9.5, 5.5, 0, body);
  ell(g, 0, -30, 22, 26, 0, body); ell(g, 0, -26, 14, 19, 0, '#fff');
  g.strokeStyle = '#cfe6f5'; g.lineWidth = 1.4; for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(0, -40 + i * 8, 10 - Math.abs(i - 1) * 1.5, Math.PI * 0.15, Math.PI * 0.85); g.stroke(); }
  ell(g, -19, -38, 5, 8, 0.4, body); ell(g, 19, -38, 5, 8, -0.4, body);
  g.fillStyle = '#c9b6ff'; for (const sgn of [-1, 1]) { g.beginPath(); g.moveTo(sgn * 8, -85); g.lineTo(sgn * 15, -99); g.lineTo(sgn * 18, -82); g.closePath(); g.fill(); }
  g.fillStyle = '#ffb6e0'; for (let i = -1; i <= 1; i++) { g.beginPath(); g.moveTo(i * 6 - 3, -87); g.lineTo(i * 6, -94 + Math.abs(i) * 2); g.lineTo(i * 6 + 3, -87); g.closePath(); g.fill(); }
  ell(g, 0, -68, 24, 21, 0, body); ell(g, 0, -60, 13.5, 9.5, 0, '#f2fbff');
  circ(g, -4, -62, 1.2, '#8fb7d6'); circ(g, 4, -62, 1.2, '#8fb7d6');
  eyes(g, 10.5, -72, 4.5, t, 14, o.happy); blush(g, 18, -63, 3.8); smile(g, 0, -57.5, 4.2, 1.5);
  g.beginPath(); g.moveTo(3.5, -55); g.lineTo(5.5, -51.5); g.lineTo(7, -55.6); g.closePath(); g.fillStyle = '#fff'; g.fill();
});

FRIENDS.twinkle.draw = (g, x, y, H, t, o = {}) => unit(g, x, y, H, o.flip, () => {
  if (!o.noBubble) {
    circ(g, 0, -50, 48); g.fillStyle = 'rgba(190,235,255,.2)'; g.fill(); g.lineWidth = 2; g.strokeStyle = 'rgba(255,255,255,.7)'; g.stroke();
    g.beginPath(); g.arc(0, -50, 41, Math.PI * 1.1, Math.PI * 1.42); g.lineWidth = 4; g.strokeStyle = 'rgba(255,255,255,.75)'; g.stroke();
  }
  g.translate(-3, -47); g.rotate(Math.sin(t * 1.6) * 0.12);
  const c = '#6ec5e8', wag = Math.sin(t * 5) * 4;
  g.beginPath(); g.moveTo(-20, 0); g.quadraticCurveTo(-30, -3, -39, -12 + wag); g.quadraticCurveTo(-34, 0 + wag, -39, 12 + wag); g.quadraticCurveTo(-30, 4, -20, 0); g.fillStyle = '#55b3da'; g.fill();
  ell(g, 0, 0, 27, 18.5, 0, lg(g, 0, -18, 0, 18, 0, c, 0.55, c, 0.56, '#eafaff', 1, '#fff'));
  ell(g, 3, 15, 5, 9, 0.7, '#55b3da');
  g.beginPath(); g.moveTo(19, -9); g.lineTo(46, -31); g.lineTo(24, -4); g.closePath(); g.fillStyle = '#fff0b3'; g.fill();
  g.strokeStyle = '#ffb6e0'; g.lineWidth = 1.3; for (let i = 1; i < 5; i++) { const k = i / 5; line(g, 20 + k * 22, -8 - k * 19, 24 + k * 19, -5 - k * 22); }
  circ(g, -8, -9, 1.6, 'rgba(255,255,255,.7)'); circ(g, -1, -12, 1.2, 'rgba(255,255,255,.7)'); circ(g, -14, -5, 1.1, 'rgba(255,255,255,.7)');
  eye(g, 14, -3, 3.7, t, 17, o.happy); ell(g, 18.5, 4, 3.4, 2.2, 0, 'rgba(255,95,150,.45)'); smile(g, 21, 4, 2.6, 1.2);
});

function fluffy(g, x, y, H, t, o = {}) {
  const c1 = o.c1 || '#ffd1f0', c2 = o.c2 || '#b784ff', c3 = o.c3 || '#5f6bff', s = o.seed || 0, sq = o.sq || 0;
  ell(g, x, y, H * 0.3, H * 0.05, 0, 'rgba(10,0,40,.25)');
  unit(g, x, y, H, o.flip, () => {
    g.scale(1 + sq, 1 - sq);
    ell(g, -12, -4, 9, 5, 0, shade(c3, -0.2)); ell(g, 12, -4, 9, 5, 0, shade(c3, -0.2));
    g.strokeStyle = c2; g.lineWidth = 2; const an = Math.sin(t * 2.5 + s) * 4;
    g.beginPath(); g.moveTo(-9, -80); g.quadraticCurveTo(-12, -92, -18 + an, -99); g.moveTo(9, -80); g.quadraticCurveTo(12, -92, 18 + an, -99); g.stroke();
    sparkle4(g, -18 + an, -100, 6.5, '#fff7a8', t * 2); sparkle4(g, 18 + an, -100, 6.5, '#fff7a8', -t * 2);
    g.beginPath(); const n = 24;
    for (let i = 0; i < n * 2; i++) { const a = i / (n * 2) * TAU, r = (i % 2 ? 32 : 40.5) + Math.sin(t * 3 + i * 1.3 + s) * 1.6; g.lineTo(Math.cos(a) * r, -45 + Math.sin(a) * r * 0.96); }
    g.closePath(); g.fillStyle = rg(g, -6, -56, 3, 46, 0, c1, 0.55, c2, 1, c3); g.fill();
    const rn = RNG(77 + s * 13); for (let i = 0; i < 5; i++) { const a = rn() * TAU, r = 18 + rn() * 14; if (Math.sin(a) < -0.1 || Math.abs(Math.cos(a)) > 0.75) star(g, Math.cos(a) * r, -45 + Math.sin(a) * r, 2.6 + rn() * 2, 'rgba(255,255,255,.85)'); }
    eyes(g, 12, -49, 7, t, s, o.happy); blush(g, 21, -39, 4.6); catMouth(g, 0, -40, 4.4, 1.5);
  });
}
FRIENDS.nebby.draw = (g, x, y, H, t, o = {}) => fluffy(g, x, y, H, t, Object.assign({ seed: 3 }, o));

FRIENDS.sprinkles.draw = (g, x, y, H, t, o = {}) => {
  ell(g, x, y, H * 0.28, H * 0.05, 0, 'rgba(40,0,40,.2)');
  unit(g, x, y, H, o.flip, () => {
    const RB = ['#ff5fa8', '#ffc93e', '#52d6c4', '#b784ff'], tw = Math.sin(t * 2) * 4;
    g.lineWidth = 4.2; RB.forEach((c, i) => { g.strokeStyle = c; g.beginPath(); g.moveTo(15, -12 - i * 3.6); g.bezierCurveTo(40, -8 - i * 3.6, 46 + tw, -34 - i * 3.6, 34 + tw, -44 - i * 3); g.stroke(); });
    const fl = Math.sin(t * 5) * 0.2;
    for (const sgn of [-1, 1]) { g.save(); g.translate(sgn * 17, -42); g.rotate(sgn * (0.6 + fl)); ell(g, 0, -10, 7, 15, 0, '#fff'); ell(g, sgn * 5, -6, 5.5, 11, 0, '#ffeaf6'); g.restore(); }
    ell(g, 0, -26, 21, 26, 0, '#fff'); g.lineWidth = 1.2; g.strokeStyle = '#ecd0e2'; g.stroke();
    ell(g, -8, -4, 7.5, 5.2, 0, '#fff'); g.stroke(); ell(g, 8, -4, 7.5, 5.2, 0, '#fff'); g.stroke();
    g.fillStyle = '#fff'; for (const sgn of [-1, 1]) { g.beginPath(); g.moveTo(sgn * 21, -76); g.lineTo(sgn * 15, -101); g.lineTo(sgn * 3, -82); g.closePath(); g.fill(); g.stroke(); }
    g.fillStyle = '#ffb6e0'; for (const sgn of [-1, 1]) { g.beginPath(); g.moveTo(sgn * 17.5, -80); g.lineTo(sgn * 14.5, -94); g.lineTo(sgn * 8, -83); g.closePath(); g.fill(); }
    circ(g, -9, -86, 6.2, '#ff8ecb'); circ(g, 9, -86, 6.2, '#b784ff'); circ(g, 0, -89, 6.2, '#7fe0ff');
    g.beginPath(); g.moveTo(-5, -86); g.lineTo(0, -116); g.lineTo(5, -86); g.closePath(); g.fillStyle = lg(g, 0, -116, 0, -86, 0, '#fff7c2', 1, '#ffb629'); g.fill();
    g.strokeStyle = '#fff'; g.lineWidth = 1; for (let i = 1; i < 5; i++) line(g, -4 + i * 0.7, -86 - i * 6, 4 - i * 0.7, -89 - i * 6);
    ell(g, 0, -64, 24, 20, 0, '#fff'); g.lineWidth = 1.2; g.strokeStyle = '#ecd0e2'; g.stroke();
    eyes(g, 10, -65, 4.7, t, 21, o.happy); blush(g, 17, -57.5, 3.8);
    g.beginPath(); g.moveTo(-2.4, -60); g.lineTo(2.4, -60); g.lineTo(0, -57.4); g.closePath(); g.fillStyle = '#ff7fb0'; g.fill(); catMouth(g, 0, -57, 3.4, 1.2);
    g.strokeStyle = '#d9b9cc'; g.lineWidth = 0.9; line(g, -14, -59, -27, -61); line(g, -14, -57, -27, -55); line(g, 14, -59, 27, -61); line(g, 14, -57, 27, -55);
    sparkle4(g, 0, -118, 5, '#fff', t * 3);
  });
};

/* ---------- other creatures ---------- */
function bunny(g, x, y, H, t, o = {}) {
  ell(g, x, y, H * 0.26, H * 0.05, 0, 'rgba(20,10,60,.25)');
  unit(g, x, y - (o.hop || 0), H, o.flip, () => {
    const c = o.c || '#fff', ew = Math.sin(t * 3 + (o.seed || 0)) * 0.1;
    ell(g, -9, -3, 9, 4.5, 0, c); ell(g, 9, -3, 9, 4.5, 0, c); ell(g, 0, -26, 19, 24, 0, c); circ(g, 17, -14, 6.5, c);
    for (const sgn of [-1, 1]) { g.save(); g.translate(sgn * 8, -72); g.rotate(sgn * (0.16 + ew)); ell(g, 0, -17, 6, 19, 0, c); ell(g, 0, -16, 2.8, 13, 0, '#ffb6d9'); g.restore(); }
    circ(g, 0, -58, 18.5, c);
    eyes(g, 7.5, -60, 3.5, t, o.seed || 0, o.happy); blush(g, 12.5, -53.5, 3.2);
    ell(g, 0, -55, 1.9, 1.4, 0, '#ff7fb0'); catMouth(g, 0, -53.6, 2.8, 1.1);
    if (o.helmet) { circ(g, 0, -60, 27); g.fillStyle = 'rgba(200,240,255,.13)'; g.fill(); g.lineWidth = 1.5; g.strokeStyle = 'rgba(255,255,255,.7)'; g.stroke(); }
  });
}
function owl(g, x, y, H, t, o = {}) {
  unit(g, x, y, H, o.flip, () => {
    ell(g, 0, -42, 30, 42, 0, '#8a6247'); ell(g, 0, -34, 20, 28, 0, '#e9cfa8');
    g.fillStyle = '#8a6247'; g.beginPath(); g.moveTo(-26, -70); g.lineTo(-30, -92); g.lineTo(-10, -80); g.closePath(); g.fill(); g.beginPath(); g.moveTo(26, -70); g.lineTo(30, -92); g.lineTo(10, -80); g.closePath(); g.fill();
    ell(g, -29, -40, 7, 22, 0.2, '#6f4c36'); ell(g, 29, -40, 7, 22, -0.2, '#6f4c36');
    circ(g, -12, -62, 13, '#fff'); circ(g, 12, -62, 13, '#fff');
    if (blinking(t, 3)) { line(g, -19, -62, -5, -62, 2.4, INK); line(g, 5, -62, 19, -62, 2.4, INK); }
    else { circ(g, -12, -62, 7.5, '#ffb629'); circ(g, 12, -62, 7.5, '#ffb629'); circ(g, -12, -62, 4, INK); circ(g, 12, -62, 4, INK); circ(g, -13.5, -64, 1.5, '#fff'); circ(g, 10.5, -64, 1.5, '#fff'); }
    g.beginPath(); g.moveTo(-4, -55); g.lineTo(4, -55); g.lineTo(0, -47); g.closePath(); g.fillStyle = '#ff9b2f'; g.fill();
    g.strokeStyle = '#c9a77c'; g.lineWidth = 1.4; for (let r = 0; r < 3; r++) for (let i = -1; i <= 1; i++) { g.beginPath(); g.arc(i * 9 + (r % 2) * 4.5 - 2, -40 + r * 9, 4, 0.1, Math.PI - 0.1); g.stroke(); }
    ell(g, -9, -1, 7, 3, 0, '#ff9b2f'); ell(g, 9, -1, 7, 3, 0, '#ff9b2f');
    // graduation cap
    g.fillStyle = '#3a2f5e'; g.beginPath(); g.moveTo(0, -97); g.lineTo(24, -88); g.lineTo(0, -80); g.lineTo(-24, -88); g.closePath(); g.fill(); line(g, 20, -88, 22, -76, 1.4, '#ffe066'); circ(g, 22, -75, 2.4, '#ffe066');
  });
}
function butterfly(g, x, y, s, t, col, seed = 0) {
  const f = Math.abs(Math.sin(t * 9 + seed)), d = shade(col, -0.25);
  g.save(); g.translate(x, y); g.rotate(Math.sin(t * 2 + seed) * 0.3);
  for (const sgn of [-1, 1]) { ell(g, sgn * s * 0.5 * f, -s * 0.2, s * 0.5 * f + 0.5, s * 0.55, sgn * 0.5, col); ell(g, sgn * s * 0.36 * f, s * 0.34, s * 0.32 * f + 0.5, s * 0.36, -sgn * 0.5, d); circ(g, sgn * s * 0.5 * f, -s * 0.25, s * 0.14 * f, 'rgba(255,255,255,.7)'); }
  g.lineCap = 'round'; line(g, 0, -s * 0.4, 0, s * 0.45, s * 0.16, '#4a2f4a');
  g.lineWidth = s * 0.05; g.beginPath(); g.moveTo(0, -s * 0.4); g.quadraticCurveTo(-s * 0.1, -s * 0.7, -s * 0.25, -s * 0.75); g.moveTo(0, -s * 0.4); g.quadraticCurveTo(s * 0.1, -s * 0.7, s * 0.25, -s * 0.75); g.stroke();
  g.restore();
}
function fish(g, x, y, s, dir, col, t, seed = 0) {
  g.save(); g.translate(x, y); g.scale(dir, 1); const wag = Math.sin(t * 8 + seed) * 0.4;
  g.save(); g.translate(-s * 0.8, 0); g.rotate(wag); g.beginPath(); g.moveTo(0, 0); g.lineTo(-s * 0.7, -s * 0.5); g.lineTo(-s * 0.55, 0); g.lineTo(-s * 0.7, s * 0.5); g.closePath(); g.fillStyle = shade(col, -0.2); g.fill(); g.restore();
  ell(g, 0, 0, s, s * 0.6, 0, lg(g, 0, -s * 0.6, 0, s * 0.6, 0, shade(col, 0.25), 1, col));
  ell(g, -s * 0.1, -s * 0.55, s * 0.35, s * 0.2, -0.3, shade(col, -0.2));
  circ(g, s * 0.5, -s * 0.12, s * 0.2, '#fff'); circ(g, s * 0.55, -s * 0.12, s * 0.11, INK);
  g.restore();
}
function seahorse(g, x, y, H, t, col, seed = 0) {
  unit(g, x, y + Math.sin(t * 2 + seed) * H * 0.05, H, false, () => {
    const d = shade(col, -0.2);
    g.strokeStyle = col; g.lineWidth = 15; g.beginPath(); g.moveTo(0, -70); g.bezierCurveTo(14, -52, 6, -34, 0, -24); g.stroke();
    g.lineWidth = 9; g.beginPath(); g.moveTo(0, -26); g.bezierCurveTo(-8, -10, 6, 0, 8, -10); g.stroke();
    g.lineWidth = 5; g.beginPath(); g.arc(4, -10, 4, 0, Math.PI * 1.4); g.stroke();
    ell(g, 0, -78, 12, 11, 0, col); g.lineWidth = 7; line(g, -6, -76, -22, -72); circ(g, -23, -72, 3.4, d);
    g.fillStyle = d; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(4 + i, -88 + i * 3); g.lineTo(13 + i, -92 + i * 6); g.lineTo(8 + i, -82 + i * 5); g.closePath(); g.fill(); }
    ell(g, 12, -48, 6, 9 + Math.sin(t * 20 + seed) * 2, 0.3, hexA('#ffffff', 0.6));
    eye(g, -3, -79, 3.2, t, seed); ell(g, 2, -73, 3, 2, 0, 'rgba(255,95,150,.5)');
  });
}
/* the runaway birthday wish */
function drawWish(g, x, y, r, t, col = '#ff7fd0') {
  g.save(); g.globalCompositeOperation = 'lighter'; glow(g, x, y, r * 3.4, col, 0.55); g.restore();
  g.save(); g.translate(x, y); g.rotate(Math.sin(t * 3) * 0.25); const k = 1 + Math.sin(t * 7) * 0.07; g.scale(k, k);
  g.lineJoin = 'round'; starPath(g, 0, 0, r, 5, 0.56); g.fillStyle = rg(g, 0, -r * 0.2, 0, r, 0, '#fff', 0.6, shade(col, 0.45), 1, col); g.fill(); g.lineWidth = r * 0.16; g.strokeStyle = '#fff'; g.stroke();
  eyes(g, r * 0.24, -r * 0.02, r * 0.12, t, 9, false); smile(g, 0, r * 0.2, r * 0.13, r * 0.06);
  ell(g, -r * 0.4, r * 0.16, r * 0.1, r * 0.06, 0, 'rgba(255,60,130,.5)'); ell(g, r * 0.4, r * 0.16, r * 0.1, r * 0.06, 0, 'rgba(255,60,130,.5)');
  g.restore();
}

/* =====================================================================
   SCENERY
===================================================================== */
function hillY(x, yBase, amp, wl, ph) { return yBase - Math.sin(x / wl + ph) * amp - Math.sin(x / wl * 2.3 + ph * 1.7) * amp * 0.35; }
function hills(g, w, yBase, amp, wl, ph, fill, bottom) {
  g.beginPath(); g.moveTo(-5, bottom); for (let x = -5; x <= w + 24; x += 16) g.lineTo(x, hillY(x, yBase, amp, wl, ph)); g.lineTo(w + 24, bottom); g.closePath(); g.fillStyle = fill; g.fill();
}
function cloud(g, x, y, s, col = '#fff') {
  g.fillStyle = col; g.beginPath();
  for (const [dx, dy, r] of [[-1, 0.05, 0.55], [-0.4, -0.32, 0.72], [0.38, -0.2, 0.64], [1, 0.08, 0.5], [0, 0.14, 0.7]]) { g.moveTo(x + dx * s + r * s, y + dy * s); g.arc(x + dx * s, y + dy * s, r * s, 0, TAU); }
  g.fill();
}
function pine(g, x, y, h, c1, c2, snow) {
  rr(g, x - h * 0.045, y - h * 0.2, h * 0.09, h * 0.22, h * 0.02, '#7a4e33');
  for (let i = 0; i < 3; i++) {
    const w = h * (0.25 - i * 0.055), by = y - h * (0.14 + i * 0.25), tip = by - h * 0.4;
    g.beginPath(); g.moveTo(x, tip); g.quadraticCurveTo(x + w * 0.5, by - h * 0.12, x + w, by); g.quadraticCurveTo(x, by + h * 0.06, x - w, by); g.quadraticCurveTo(x - w * 0.5, by - h * 0.12, x, tip);
    g.fillStyle = i % 2 ? c2 : c1; g.fill();
    if (snow) { g.beginPath(); g.moveTo(x, tip); g.quadraticCurveTo(x + w * 0.3, tip + h * 0.16, x + w * 0.5, tip + h * 0.2); g.quadraticCurveTo(x + w * 0.2, tip + h * 0.17, x, tip + h * 0.24); g.quadraticCurveTo(x - w * 0.2, tip + h * 0.17, x - w * 0.5, tip + h * 0.2); g.quadraticCurveTo(x - w * 0.3, tip + h * 0.16, x, tip); g.fillStyle = 'rgba(255,255,255,.92)'; g.fill(); }
  }
}
function puffTree(g, x, y, h, col, trunk = '#8a5a3c') {
  g.beginPath(); g.moveTo(x - h * 0.07, y); g.quadraticCurveTo(x - h * 0.03, y - h * 0.3, x - h * 0.05, y - h * 0.5); g.lineTo(x + h * 0.05, y - h * 0.5); g.quadraticCurveTo(x + h * 0.03, y - h * 0.3, x + h * 0.07, y); g.closePath(); g.fillStyle = trunk; g.fill();
  const d = shade(col, -0.14), l = shade(col, 0.2);
  circ(g, x - h * 0.2, y - h * 0.55, h * 0.2, d); circ(g, x + h * 0.2, y - h * 0.55, h * 0.2, d);
  circ(g, x, y - h * 0.72, h * 0.27, col); circ(g, x - h * 0.08, y - h * 0.8, h * 0.11, l);
}
function mushroom(g, x, y, s, cap = '#ff5fa8', glowA = 0) {
  if (glowA) { g.save(); g.globalCompositeOperation = 'lighter'; glow(g, x, y - s * 0.6, s * 1.8, cap, glowA); g.restore(); }
  rr(g, x - s * 0.17, y - s * 0.62, s * 0.34, s * 0.64, s * 0.14, '#fff3e0');
  g.beginPath(); g.moveTo(x - s * 0.6, y - s * 0.5); g.bezierCurveTo(x - s * 0.6, y - s * 1.3, x + s * 0.6, y - s * 1.3, x + s * 0.6, y - s * 0.5); g.quadraticCurveTo(x, y - s * 0.34, x - s * 0.6, y - s * 0.5); g.closePath();
  g.fillStyle = lg(g, 0, y - s * 1.1, 0, y - s * 0.4, 0, shade(cap, 0.25), 1, cap); g.fill();
  circ(g, x - s * 0.28, y - s * 0.78, s * 0.1, 'rgba(255,255,255,.9)'); circ(g, x + s * 0.1, y - s * 0.94, s * 0.12, 'rgba(255,255,255,.9)'); circ(g, x + s * 0.34, y - s * 0.66, s * 0.08, 'rgba(255,255,255,.9)');
}
function crystal(g, x, y, h, w, col, tilt = 0) {
  g.save(); g.translate(x, y); g.rotate(tilt);
  g.beginPath(); g.moveTo(-w / 2, 0); g.lineTo(-w / 2, -h * 0.7); g.lineTo(0, -h); g.lineTo(w / 2, -h * 0.7); g.lineTo(w / 2, 0); g.closePath();
  g.fillStyle = lg(g, -w / 2, 0, w / 2, 0, 0, shade(col, 0.35), 0.5, col, 1, shade(col, -0.3)); g.fill();
  g.beginPath(); g.moveTo(-w / 2, 0); g.lineTo(-w / 2, -h * 0.7); g.lineTo(0, -h); g.lineTo(-w * 0.05, 0); g.closePath(); g.fillStyle = 'rgba(255,255,255,.28)'; g.fill();
  g.restore();
}
function starsBg(g, w, h, n, rnd, maxR = 1.7) {
  for (let i = 0; i < n; i++) { const r = 0.4 + rnd() * rnd() * maxR; g.globalAlpha = 0.35 + rnd() * 0.65; circ(g, rnd() * w, rnd() * h, r, pick2(rnd, ['#fff', '#ffe9f6', '#d9ecff', '#fff7c2'])); }
  g.globalAlpha = 1;
}
const pick2 = (rnd, a) => a[(rnd() * a.length) | 0];
function flower(g, x, y, r, col, mid = '#ffe066') { for (let i = 0; i < 5; i++) circ(g, x + Math.cos(i * TAU / 5 - 1.57) * r * 0.62, y + Math.sin(i * TAU / 5 - 1.57) * r * 0.62, r * 0.48, col); circ(g, x, y, r * 0.36, mid); }
function grass(g, x, y, s, col) { g.strokeStyle = col; g.lineWidth = s * 0.14; g.lineCap = 'round'; g.beginPath(); for (let i = -2; i <= 2; i++) { g.moveTo(x + i * s * 0.14, y); g.quadraticCurveTo(x + i * s * 0.22, y - s * 0.5, x + i * s * 0.42, y - s * (0.9 - Math.abs(i) * 0.14)); } g.stroke(); }
function balloon(g, x, y, r, col, t, seed = 0) {
  const sw = Math.sin(t * 1.4 + seed) * r * 0.12;
  g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = Math.max(1, r * 0.035); g.beginPath(); g.moveTo(x + sw, y + r * 1.18); g.quadraticCurveTo(x + sw + r * 0.3, y + r * 2, x - sw * 0.5, y + r * 3); g.stroke();
  g.save(); g.translate(x + sw, y); g.rotate(sw / r * 0.5);
  ell(g, 0, 0, r * 0.86, r, 0, rg(g, -r * 0.3, -r * 0.35, r * 0.05, r * 1.1, 0, shade(col, 0.55), 0.35, col, 1, shade(col, -0.3)));
  g.beginPath(); g.moveTo(-r * 0.1, r * 0.98); g.lineTo(r * 0.1, r * 0.98); g.lineTo(0, r * 1.2); g.closePath(); g.fillStyle = shade(col, -0.25); g.fill();
  ell(g, -r * 0.34, -r * 0.42, r * 0.12, r * 0.22, 0.5, 'rgba(255,255,255,.65)');
  g.restore();
}

/* ---------- the birthday cake ---------- */
function cakeTier(g, cx, by, w, h, col, frost, seed) {
  const ry = w * 0.075, rn = RNG(seed);
  g.beginPath(); g.moveTo(cx - w / 2, by - h); g.lineTo(cx - w / 2, by); g.ellipse(cx, by, w / 2, ry, 0, Math.PI, 0, true); g.lineTo(cx + w / 2, by - h); g.closePath();
  g.fillStyle = lg(g, cx - w / 2, 0, cx + w / 2, 0, 0, shade(col, -0.14), 0.3, col, 0.62, shade(col, 0.16), 1, shade(col, -0.2)); g.fill();
  // sprinkles
  const SP = ['#fff', '#ffe066', '#7fe0ff', '#b784ff', '#ff4f9f', '#8ef0a7'];
  for (let i = 0; i < w * 0.22; i++) { const a = rn() * TAU, px = cx + (rn() - 0.5) * w * 0.9, py = by - h * 0.05 - rn() * h * 0.5 + ry * 0.6; g.strokeStyle = SP[(rn() * SP.length) | 0]; g.lineWidth = Math.max(1.2, w * 0.012); g.lineCap = 'round'; g.beginPath(); g.moveTo(px, py); g.lineTo(px + Math.cos(a) * w * 0.022, py + Math.sin(a) * w * 0.022); g.stroke(); }
  // frosting top + drips
  const n = Math.max(5, Math.round(w / 26)), edge = x => by - h + ry * Math.sqrt(Math.max(0, 1 - Math.pow((x - cx) / (w / 2), 2)));
  g.beginPath(); g.moveTo(cx - w / 2, by - h);
  for (let k = 0; k < n; k++) { const x0 = cx - w / 2 + w * k / n, x1 = cx - w / 2 + w * (k + 1) / n, xm = (x0 + x1) / 2, d = h * (0.22 + rn() * 0.5); g.quadraticCurveTo(xm, edge(xm) + d * 1.6, x1, edge(x1) + (k === n - 1 ? 0 : h * 0.06)); }
  g.ellipse(cx, by - h, w / 2, ry, 0, 0, Math.PI, true); g.closePath(); g.fillStyle = frost; g.fill();
  ell(g, cx, by - h, w / 2, ry, 0, frost); ell(g, cx - w * 0.1, by - h - ry * 0.2, w * 0.3, ry * 0.5, 0, 'rgba(255,255,255,.5)');
}
function cakeGeom(x, y, W) {
  const h1 = W * 0.27, h2 = W * 0.23, h3 = W * 0.2, top = y - h1 - h2 - h3, cw = W * 0.46, c = [];
  for (let i = 0; i < AGE; i++) { const k = AGE === 1 ? 0 : (i / (AGE - 1) - 0.5); c.push({ x: x + k * cw * 0.82, y: top + Math.cos(k * 3) * W * 0.012 - W * 0.012, h: W * 0.15 }); }
  return { h1, h2, h3, top, candles: c, cy: y - (h1 + h2 + h3) / 2 };
}
function drawCake(g, x, y, W, t, lit) {
  const G0 = cakeGeom(x, y, W);
  ell(g, x, y + W * 0.03, W * 0.68, W * 0.09, 0, 'rgba(60,0,50,.22)');
  ell(g, x, y, W * 0.64, W * 0.085, 0, '#fff'); ell(g, x, y - W * 0.008, W * 0.58, W * 0.07, 0, '#ffe9f4');
  cakeTier(g, x, y - W * 0.012, W, G0.h1, '#ff7fbf', '#fff6fb', 11);
  cakeTier(g, x, y - G0.h1, W * 0.74, G0.h2, '#ffa6d6', '#fff6fb', 23);
  cakeTier(g, x, y - G0.h1 - G0.h2, W * 0.5, G0.h3, '#ffc9e6', '#fffdfe', 37);
  // hearts round the middle
  for (let i = -3; i <= 3; i++) heart(g, x + i * W * 0.12, y - W * 0.1 + Math.cos(i * 0.5) * W * 0.02 - W * 0.02, W * 0.05, '#fff');
  for (let i = -2; i <= 2; i++) star(g, x + i * W * 0.12, y - G0.h1 - W * 0.08 + Math.cos(i * 0.6) * W * 0.012, W * 0.03, '#ffe066');
  // candles
  G0.candles.forEach((c, i) => {
    const cw = W * 0.034, col = ['#7fe0ff', '#ffe066', '#b784ff', '#8ef0a7', '#ff8ecb'][i % 5];
    rr(g, c.x - cw / 2, c.y - c.h, cw, c.h, cw * 0.3, col);
    g.save(); rr(g, c.x - cw / 2, c.y - c.h, cw, c.h, cw * 0.3); g.clip(); g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = cw * 0.3; for (let k = -1; k < 6; k++) line(g, c.x - cw, c.y - k * c.h * 0.24, c.x + cw, c.y - k * c.h * 0.24 - cw * 1.2); g.restore();
    line(g, c.x, c.y - c.h, c.x, c.y - c.h - W * 0.018, Math.max(1, W * 0.006), '#5a3a4a');
    if (!lit || lit[i]) {
      const fy = c.y - c.h - W * 0.05, fl = 1 + Math.sin(t * 13 + i * 2) * 0.12, fs = W * 0.03;
      g.save(); g.globalCompositeOperation = 'lighter'; glow(g, c.x, fy, W * 0.13, '#ffc45e', 0.5); g.restore();
      g.beginPath(); g.moveTo(c.x, fy - fs * 1.7 * fl); g.bezierCurveTo(c.x + fs * 1.1, fy - fs * 0.2, c.x + fs * 0.7, fy + fs, c.x, fy + fs); g.bezierCurveTo(c.x - fs * 0.7, fy + fs, c.x - fs * 1.1, fy - fs * 0.2, c.x, fy - fs * 1.7 * fl);
      g.fillStyle = lg(g, 0, fy - fs * 1.7, 0, fy + fs, 0, '#fff7c2', 0.5, '#ffc93e', 1, '#ff7a2f'); g.fill(); ell(g, c.x, fy + fs * 0.3, fs * 0.3, fs * 0.5, 0, '#fff');
    }
  });
  return G0;
}
function drawPresent(g, x, y, S, t, open = 0) {
  const w = S, h = S * 0.72, wob = open ? 0 : Math.sin(t * 5) * 0.05 * (0.5 + 0.5 * Math.sin(t * 1.3));
  ell(g, x, y + S * 0.02, S * 0.62, S * 0.09, 0, 'rgba(60,0,50,.25)');
  g.save(); g.translate(x, y); g.rotate(wob);
  rr(g, -w / 2, -h, w, h, S * 0.05, lg(g, -w / 2, 0, w / 2, 0, 0, '#ff4f9f', 0.5, '#ff8cc6', 1, '#e93a8a'));
  g.save(); rr(g, -w / 2, -h, w, h, S * 0.05); g.clip(); { const rn = RNG(31); for (let i = 0; i < 16; i++) circ(g, -w / 2 + rn() * w, -rn() * h, S * 0.024, 'rgba(255,255,255,.55)'); } g.restore();
  g.fillStyle = '#ffe066'; g.fillRect(-S * 0.07, -h, S * 0.14, h);
  // lid
  g.save(); g.translate(0, -h - open * S * 2.2); g.rotate(open * 1.4);
  rr(g, -w * 0.56, -S * 0.2, w * 1.12, S * 0.22, S * 0.05, lg(g, -w / 2, 0, w / 2, 0, 0, '#ff6fb5', 0.5, '#ffa8d5', 1, '#f04a98'));
  g.fillStyle = '#ffe066'; g.fillRect(-S * 0.07, -S * 0.2, S * 0.14, S * 0.22);
  for (const sgn of [-1, 1]) { g.beginPath(); g.moveTo(0, -S * 0.2); g.bezierCurveTo(sgn * S * 0.1, -S * 0.52, sgn * S * 0.46, -S * 0.5, sgn * S * 0.36, -S * 0.26); g.bezierCurveTo(sgn * S * 0.3, -S * 0.16, sgn * S * 0.1, -S * 0.16, 0, -S * 0.2); g.fillStyle = lg(g, 0, -S * 0.5, 0, -S * 0.15, 0, '#fff3a6', 1, '#ffb629'); g.fill(); }
  circ(g, 0, -S * 0.22, S * 0.07, '#ffd24d');
  g.restore(); g.restore();
}
