/* =====================================================================
   THE HERO  (Isla!)  — a dress-up doll with a big wardrobe.
   Design space is 100 units tall, origin at the feet.
===================================================================== */
const LOOKS = {
  skin: ['#ffe1cc', '#f7cfa9', '#e9b98a', '#d19a66', '#b0714a', '#8b5a3c'],
  hair: ['#4a2f22', '#7b4a26', '#e8b84d', '#d4572f', '#1e1b22', '#ff8ecb', '#a66bff', '#4fc3e8', '#e9e4f0', '#ff9b3d'],
  dress: ['#ff5fa8', '#b784ff', '#52d6c4', '#ffc93e', '#5fb4ff', '#ff6b6b', '#8ee06a', '#ff9bd8', '#7d6bff', '#fdfdff'],
  style: 8, outfit: 8, hat: 10, extra: 7, face: 6,
};
const HERO_PRESETS = [
  { n: 'Party Princess', skin: 0, hair: 1, style: 0, outfit: 0, dress: 0, hat: 1, extra: 0, face: 0 },
  { n: 'Forest Fairy', skin: 1, hair: 3, style: 2, outfit: 7, dress: 6, hat: 3, extra: 1, face: 3 },
  { n: 'Star Astronaut', skin: 4, hair: 4, style: 5, outfit: 4, dress: 4, hat: 9, extra: 6, face: 0 },
  { n: 'Ballerina', skin: 2, hair: 2, style: 4, outfit: 2, dress: 7, hat: 2, extra: 0, face: 0 },
  { n: 'Explorer', skin: 3, hair: 0, style: 6, outfit: 3, dress: 2, hat: 0, extra: 6, face: 1 },
  { n: 'Super Girl', skin: 5, hair: 4, style: 1, outfit: 5, dress: 5, hat: 0, extra: 3, face: 5 },
  { n: 'Kitty Queen', skin: 0, hair: 5, style: 3, outfit: 1, dress: 1, hat: 4, extra: 4, face: 4 },
  { n: 'Rainbow Dreamer', skin: 1, hair: 6, style: 7, outfit: 6, dress: 8, hat: 7, extra: 2, face: 2 },
];
const defaultLook = () => Object.assign({}, HERO_PRESETS[0]);
const RAINBOW = ['#ff5f7e', '#ff9b3d', '#ffd84a', '#7fdc6a', '#5fb4ff', '#b784ff'];

function drawHero(g, x, y, H, t, look, o = {}) {
  const L = look || HERO_PRESETS[0], nD = LOOKS.dress.length;
  const skin = L.skinC || LOOKS.skin[L.skin || 0], hair = L.hairC || LOOKS.hair[L.hair || 0], dress = L.dressC || LOOKS.dress[L.dress || 0];
  const dressD = shade(dress, -0.22), dressL = shade(dress, 0.35), col2 = L.col2 || LOOKS.dress[((L.dress || 0) + 3) % nD], col2D = shade(col2, -0.22);
  const style = L.style || 0, outfit = L.outfit || 0, hat = L.hat || 0, extra = L.extra || 0, face = L.face || 0;
  const sd = o.seed || 0, sway = Math.sin(t * 1.7 + sd) * 0.05, jump = o.jump || 0, suit = '#f4f7ff';
  if (!o.noShadow) ell(g, x, y, H * 0.22 * (1 - Math.min(0.6, jump / (H * 1.5))), H * 0.045, 0, 'rgba(40,0,40,.2)');
  unit(g, x, y - jump, H, o.flip, () => {
    g.translate(0, Math.sin(t * 2.4 + sd) * 0.6);

    /* ---- behind the body: wings, cape, backpack ---- */
    if (extra === 1 || extra === 2) {
      const fl = Math.sin(t * 8 + sd) * 0.16;
      for (const sgn of [-1, 1]) {
        g.save(); g.translate(sgn * 7, -44); g.scale(sgn, 1); g.rotate(-0.15 + fl);
        if (extra === 1) {
          ell(g, 21, -14, 21, 11, -0.5, 'rgba(255,205,238,.72)'); g.lineWidth = 1; g.strokeStyle = 'rgba(255,255,255,.9)'; g.stroke();
          ell(g, 15, 7, 13, 8, 0.5, 'rgba(210,235,255,.72)'); g.stroke();
        } else {
          ell(g, 23, -17, 23, 17, -0.4, col2); ell(g, 17, 9, 15, 12, 0.4, dressL);
          circ(g, 27, -20, 5, 'rgba(255,255,255,.75)'); circ(g, 17, -10, 3, 'rgba(255,255,255,.75)'); circ(g, 19, 10, 3.6, 'rgba(255,255,255,.75)');
        }
        g.restore();
      }
    }
    if (extra === 3) {
      g.beginPath(); g.moveTo(-10, -48); g.quadraticCurveTo(-22 + sway * 60, -28, -24 + sway * 120, -8); g.quadraticCurveTo(0, -2, 24 + sway * 120, -8); g.quadraticCurveTo(22 + sway * 60, -28, 10, -48); g.closePath();
      g.fillStyle = lg(g, 0, -48, 0, -6, 0, col2, 1, col2D); g.fill();
    }
    if (extra === 6) rr(g, -16, -49, 32, 26, 8, col2);

    /* ---- back hair ---- */
    g.fillStyle = hair;
    if (style === 0) {
      g.beginPath(); g.moveTo(-23, -70); g.bezierCurveTo(-31, -44, -27 + sway * 40, -30, -21 + sway * 60, -24); g.lineTo(21 + sway * 60, -24); g.bezierCurveTo(27 + sway * 40, -30, 31, -44, 23, -70); g.closePath(); g.fill();
    } else if (style === 1) { ell(g, -29, -55, 8, 15, 0.35 + sway * 2, hair); ell(g, 29, -55, 8, 15, -0.35 + sway * 2, hair); }
    else if (style === 2) { circ(g, -18, -87, 11, hair); circ(g, 18, -87, 11, hair); }
    else if (style === 3) { g.beginPath(); g.moveTo(-24, -72); g.bezierCurveTo(-30, -55, -27, -45, -17, -45); g.lineTo(17, -45); g.bezierCurveTo(27, -45, 30, -55, 24, -72); g.closePath(); g.fill(); }
    else if (style === 4) { ell(g, 30, -63, 8.5, 22, -0.32 + sway * 2.4, hair); circ(g, 20, -83, 6, hair); }
    else if (style === 5) { for (let a = Math.PI * 0.86; a < Math.PI * 2.16; a += 0.3) circ(g, Math.cos(a) * 25, -70 + Math.sin(a) * 25, 10, hair); }
    else if (style === 6) {
      for (const sgn of [-1, 1]) { for (let i = 0; i < 6; i++) ell(g, sgn * (25.5 + sway * i * 5), -63 + i * 7.4, 5.4, 4.8, 0, hair); ell(g, sgn * (25.5 + sway * 34), -15, 3.4, 5.5, 0, hair); }
    } else {
      g.beginPath(); g.moveTo(-23, -70); g.bezierCurveTo(-37, -50, -25 + sway * 40, -32, -33 + sway * 70, -9); g.quadraticCurveTo(0, -3, 33 + sway * 70, -9); g.bezierCurveTo(25 + sway * 40, -32, 37, -50, 23, -70); g.closePath(); g.fill();
      g.strokeStyle = 'rgba(255,255,255,.2)'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(-25, -50); g.quadraticCurveTo(-20, -30, -27 + sway * 60, -14); g.moveTo(25, -50); g.quadraticCurveTo(20, -30, 27 + sway * 60, -14); g.stroke();
    }

    /* ---- legs + outfit ---- */
    const legs = (c, lw, shoe, boot) => {
      g.strokeStyle = c; g.lineWidth = lw; line(g, -6, -18, -6, -5); line(g, 6, -18, 6, -5);
      if (boot) { rr(g, -11.6, -10, 10.4, 9, 3, shoe); rr(g, 1.2, -10, 10.4, 9, 3, shoe); }
      ell(g, -7.5, -2.5, 6.5, 3.6, 0, shoe); ell(g, 7.5, -2.5, 6.5, 3.6, 0, shoe);
    };
    const bell = () => { g.beginPath(); g.moveTo(-9, -48); g.quadraticCurveTo(-23, -30, -25, -15); g.quadraticCurveTo(0, -8, 25, -15); g.quadraticCurveTo(23, -30, 9, -48); g.closePath(); };
    if (outfit === 0) {
      legs(skin, 6, '#ff4f9f'); circ(g, -9, -3.6, 1.3, '#fff'); circ(g, 6, -3.6, 1.3, '#fff');
      bell(); g.fillStyle = lg(g, 0, -48, 0, -11, 0, dress, 1, dressD); g.fill();
      for (let i = -2; i <= 2; i++) circ(g, i * 9.5, -13.2 - Math.abs(i) * 0.9, 2.1, 'rgba(255,255,255,.85)');
      star(g, 0, -29, 4.6, 'rgba(255,255,255,.85)');
    } else if (outfit === 1) {
      g.beginPath(); g.moveTo(-9, -48); g.quadraticCurveTo(-30, -24, -34, -1); g.quadraticCurveTo(0, 5, 34, -1); g.quadraticCurveTo(30, -24, 9, -48); g.closePath();
      g.fillStyle = lg(g, 0, -48, 0, 0, 0, dress, 1, dressD); g.fill();
      g.beginPath(); g.moveTo(-6, -40); g.quadraticCurveTo(-10, -18, -9, 1); g.quadraticCurveTo(0, 3, 9, 1); g.quadraticCurveTo(10, -18, 6, -40); g.closePath(); g.fillStyle = hexA('#ffffff', 0.28); g.fill();
      for (let i = -3; i <= 3; i++) sparkle4(g, i * 9, -7 - Math.abs(i) * 0.5, 2.8, 'rgba(255,255,255,.95)', t + i);
      rr(g, -9.5, -35, 19, 3.6, 1.8, '#ffd84a');
    } else if (outfit === 2) {
      legs('#fff0f7', 5.4, dress); rr(g, -9.5, -49, 19, 23, 6, dress);
      g.globalAlpha = 0.75; ell(g, 0, -26, 28, 8, 0, dressL); g.globalAlpha = 1;
      for (let a = 0; a < TAU; a += 0.42) circ(g, Math.cos(a) * 26.5, -26.5 + Math.sin(a) * 7.5, 3.8, dressL);
      ell(g, 0, -29, 22, 5.6, 0, dress); for (let a = 0.2; a < Math.PI; a += 0.45) circ(g, Math.cos(a) * 21, -28 + Math.sin(a) * 5.4, 2.6, dress);
      heart(g, 0, -40, 6, 'rgba(255,255,255,.9)');
    } else if (outfit === 3) {
      legs(dress, 8.6, '#8a5a3c', true); rr(g, -11, -49, 22, 20, 6, '#fff');
      g.strokeStyle = hexA('#ff5fa8', 0.5); g.lineWidth = 1.4; for (let i = 0; i < 3; i++) line(g, -10, -46 + i * 3.4, 10, -46 + i * 3.4);
      rr(g, -11.5, -37, 23, 21, 5, dress); rr(g, -7, -45, 14, 11, 2.5, dress);
      line(g, -6, -44, -8.5, -49, 2.6, dressD); line(g, 6, -44, 8.5, -49, 2.6, dressD); circ(g, -6, -43.4, 1.3, '#ffd84a'); circ(g, 6, -43.4, 1.3, '#ffd84a');
      heart(g, 0, -30, 6, 'rgba(255,255,255,.9)');
    } else if (outfit === 4) {
      legs(suit, 9.6, dress, true); rr(g, -12.5, -50, 25, 34, 9, suit); g.lineWidth = 1; g.strokeStyle = '#cfd8ea'; g.stroke();
      rr(g, -6.5, -43, 13, 9, 2, dress); circ(g, -3, -38.5, 1.4, '#fff'); circ(g, 0.5, -38.5, 1.4, '#ffd84a'); circ(g, 4, -38.5, 1.4, '#8ef0a7');
      rr(g, -12.5, -25, 25, 4, 2, dress); star(g, 7, -30, 2.6, col2);
    } else if (outfit === 5) {
      legs(dressD, 7.4, '#ffd24d', true); rr(g, -11, -50, 22, 34, 8, dress);
      rr(g, -11, -25, 22, 4.6, 2, '#ffd24d'); circ(g, 0, -37, 7.6, '#fff'); star(g, 0, -37, 6, '#ffd24d');
    } else if (outfit === 6) {
      legs(skin, 6, col2);
      g.save(); bell(); g.clip(); RAINBOW.forEach((c, i) => { g.fillStyle = c; g.fillRect(-28, -49 + i * 6.6, 56, 7); }); g.restore();
      for (let i = -2; i <= 2; i++) circ(g, i * 9.5, -13.2 - Math.abs(i) * 0.9, 2.1, 'rgba(255,255,255,.9)');
    } else {
      legs(skin, 6, dress); rr(g, -9.5, -49, 19, 19, 6, dress);
      for (let pass = 0; pass < 2; pass++) for (let i = -2; i <= 2; i++) {
        if ((Math.abs(i) % 2) !== pass) continue;
        g.save(); g.translate(i * 5, -34); g.rotate(-i * 0.3); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(-8.5, 11, 0, 23); g.quadraticCurveTo(8.5, 11, 0, 0); g.fillStyle = pass ? dressL : dress; g.fill(); g.restore();
      }
      flower(g, 0, -40, 4, '#fff');
    }
    if (extra === 6) { line(g, -8, -48, -9, -34, 2.8, col2D); line(g, 8, -48, 9, -34, 2.8, col2D); }

    /* ---- arms ---- */
    const armC = outfit === 4 ? suit : outfit === 5 ? dress : skin, hold = o.hold || extra === 4 || extra === 5;
    g.strokeStyle = armC; g.lineWidth = 5.2;
    const wv = o.wave ? Math.sin(t * 11) * 5 : 0;
    if (o.wave) { line(g, -10, -45, -24, -62 + wv); circ(g, -24, -62 + wv, 3.4, skin); } else { line(g, -10, -45, -19, -29); circ(g, -19, -29, 3.4, skin); }
    g.strokeStyle = armC; g.lineWidth = 5.2;
    if (hold) { line(g, 10, -45, 23, -52); circ(g, 23, -52, 3.4, skin); } else { line(g, 10, -45, 19, -29); circ(g, 19, -29, 3.4, skin); }
    const cap = outfit === 3 ? '#fff' : outfit === 4 ? suit : dress; circ(g, -10, -45, 4.6, cap); circ(g, 10, -45, 4.6, cap);

    /* ---- head + fringe ---- */
    circ(g, 0, -68, 22, skin);
    g.fillStyle = hair;
    if (style === 5) {
      g.beginPath(); g.arc(0, -69, 23.4, Math.PI * 1.1, Math.PI * 1.9); g.closePath(); g.fill();
      circ(g, -16, -75, 7.5, hair); circ(g, -6, -79, 8, hair); circ(g, 6, -79, 8, hair); circ(g, 16, -75, 7.5, hair);
    } else {
      g.beginPath(); g.arc(0, -69, 23.4, Math.PI, Math.PI * 2);
      g.quadraticCurveTo(17, -60, 9, -73); g.quadraticCurveTo(4, -62, -3, -74); g.quadraticCurveTo(-10, -62, -15, -73); g.quadraticCurveTo(-20, -62, -23.4, -69); g.closePath(); g.fill();
    }
    g.beginPath(); g.arc(-3, -74, 15, Math.PI * 1.15, Math.PI * 1.55); g.lineWidth = 2.4; g.strokeStyle = 'rgba(255,255,255,.28)'; g.stroke();
    if (style === 1) { circ(g, -23, -66, 3.6, col2); circ(g, 23, -66, 3.6, col2); }
    if (style === 4) circ(g, 21, -82, 3.4, col2);
    if (style === 6) { circ(g, -25.5, -20, 3, col2); circ(g, 25.5, -20, 3, col2); }

    /* ---- face ---- */
    if (face === 5) { rr(g, -21.5, -69.5, 43, 11.5, 5.5, col2); }
    if (face !== 2) eyes(g, 9, -63.5, 4.3, t, sd, o.happy);
    blush(g, 14.5, -56.5, 4.2);
    if (o.happy) { g.beginPath(); g.arc(0, -57.5, 4.6, 0, Math.PI); g.closePath(); g.fillStyle = '#c2416b'; g.fill(); } else smile(g, 0, -56.5, 5, 1.7);
    if (face === 1) { g.lineWidth = 1.7; g.strokeStyle = '#7d4bd8'; circ(g, -9, -63.5, 6.8); g.stroke(); circ(g, 9, -63.5, 6.8); g.stroke(); line(g, -2.2, -63.5, 2.2, -63.5); }
    if (face === 2) { heart(g, -9, -64, 15, '#ff3d8f'); heart(g, 9, -64, 15, '#ff3d8f'); line(g, -3, -65, 3, -65, 1.6, '#ff3d8f'); circ(g, -11.5, -66.5, 1.6, 'rgba(255,255,255,.8)'); circ(g, 6.5, -66.5, 1.6, 'rgba(255,255,255,.8)'); }
    if (face === 3) { g.fillStyle = 'rgba(170,95,50,.55)'; for (const sgn of [-1, 1]) { circ(g, sgn * 11, -58.6, 0.9); g.fill(); circ(g, sgn * 14, -59.6, 0.9); g.fill(); circ(g, sgn * 16.5, -57.8, 0.9); g.fill(); } }
    if (face === 4) { star(g, 15.5, -58, 3.6, '#ffd24d'); heart(g, -15.5, -58, 6, '#ff5fa8'); }

    /* ---- hats ---- */
    if (o.tiara) {
      g.beginPath(); g.moveTo(-13, -86); g.lineTo(-14, -96); g.lineTo(-7, -91); g.lineTo(0, -104); g.lineTo(7, -91); g.lineTo(14, -96); g.lineTo(13, -86); g.closePath();
      g.fillStyle = lg(g, 0, -104, 0, -86, 0, '#ffffff', 1, '#9fdcff'); g.fill(); g.lineWidth = 1; g.strokeStyle = '#6fb9ef'; g.stroke();
      sparkle4(g, 0, -95, 4, '#5fb4ff', t); circ(g, -14, -96, 1.8, '#fff'); circ(g, 14, -96, 1.8, '#fff'); circ(g, 0, -104, 2, '#fff');
    } else if (hat === 1) {
      g.beginPath(); g.moveTo(-12, -86); g.lineTo(-14, -98); g.lineTo(-6.5, -92); g.lineTo(0, -102); g.lineTo(6.5, -92); g.lineTo(14, -98); g.lineTo(12, -86); g.closePath();
      g.fillStyle = lg(g, 0, -102, 0, -86, 0, '#fff3a6', 1, '#ffb629'); g.fill();
      circ(g, 0, -91, 2.3, '#ff4f9f'); circ(g, -8, -89.5, 1.6, '#7fe0ff'); circ(g, 8, -89.5, 1.6, '#7fe0ff');
    } else if (hat === 2) {
      for (const sgn of [-1, 1]) { g.beginPath(); g.moveTo(11, -88); g.bezierCurveTo(11 + sgn * 4, -101, 11 + sgn * 19, -99, 11 + sgn * 15, -88); g.bezierCurveTo(11 + sgn * 19, -79, 11 + sgn * 4, -79, 11, -88); g.fillStyle = col2; g.fill(); }
      circ(g, 11, -88, 3.4, col2D);
    } else if (hat === 3) {
      const FC = ['#ff8ecb', '#ffffff', '#ffe066', '#b784ff'];
      for (let i = -3; i <= 3; i++) { const a = -Math.PI / 2 + i * 0.34; circ(g, Math.cos(a + 0.17) * 22.5, -69 + Math.sin(a + 0.17) * 21.5, 2.6, '#7ed957'); }
      for (let i = -3; i <= 3; i++) { const a = -Math.PI / 2 + i * 0.34; flower(g, Math.cos(a) * 22.5, -69 + Math.sin(a) * 21.5, 4.8, FC[(i + 3) % 4], i % 2 ? '#ff8ecb' : '#ffe066'); }
    } else if (hat === 4) {
      for (const sgn of [-1, 1]) {
        g.beginPath(); g.moveTo(sgn * 22, -79); g.lineTo(sgn * 19, -102); g.lineTo(sgn * 5, -88); g.closePath(); g.fillStyle = hair; g.fill();
        g.beginPath(); g.moveTo(sgn * 18.5, -83); g.lineTo(sgn * 17.5, -96); g.lineTo(sgn * 9.5, -88); g.closePath(); g.fillStyle = '#ffb6d9'; g.fill();
      }
    } else if (hat === 5) {
      g.beginPath(); g.arc(0, -69, 23, Math.PI * 1.25, Math.PI * 1.75); g.lineWidth = 2.6; g.strokeStyle = col2; g.stroke();
      for (const sgn of [-1, 1]) { g.save(); g.translate(sgn * 9, -90); g.rotate(sgn * (0.16 + sway * 2)); ell(g, 0, -14, 5.8, 16, 0, '#fff'); ell(g, 0, -13, 2.8, 11, 0, '#ffb6d9'); g.restore(); }
    } else if (hat === 6) {
      g.beginPath(); g.moveTo(-11, -87); g.lineTo(0, -117); g.lineTo(11, -87); g.closePath(); g.fillStyle = col2; g.fill();
      g.save(); g.clip(); g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = 2.4; for (let i = 0; i < 5; i++) line(g, -14, -92 - i * 7, 14, -88 - i * 7); g.restore();
      circ(g, 0, -118, 4.4, '#fff'); for (let i = -2; i <= 2; i++) circ(g, i * 5.2, -87, 2.8, '#fff');
    } else if (hat === 7) {
      circ(g, -8, -88, 3.4, '#ff8ecb'); circ(g, 8, -88, 3.4, '#7fe0ff');
      g.beginPath(); g.moveTo(-4.6, -88); g.lineTo(0, -113); g.lineTo(4.6, -88); g.closePath(); g.fillStyle = lg(g, 0, -113, 0, -88, 0, '#fff7c2', 1, '#ffb629'); g.fill();
      g.strokeStyle = '#fff'; g.lineWidth = 1; for (let i = 1; i < 5; i++) line(g, -4 + i * 0.75, -88 - i * 5, 4 - i * 0.75, -90.5 - i * 5);
      sparkle4(g, 0, -115, 4.4, '#fff', t * 3);
    } else if (hat === 8) {
      ell(g, 0, -87, 25, 5.4, 0, '#5d3fc9');
      g.beginPath(); g.moveTo(-15, -88); g.quadraticCurveTo(-5, -108, 9, -121); g.quadraticCurveTo(9, -101, 15, -88); g.closePath(); g.fillStyle = '#7d5bf0'; g.fill();
      star(g, 0, -97, 3.4, '#ffe066'); star(g, 5, -108, 2.4, '#ffe066'); rr(g, -15, -91, 30, 3.6, 1.8, '#ffd24d');
    } else if (hat === 9) {
      g.beginPath(); g.arc(0, -69, 23, Math.PI * 1.2, Math.PI * 1.8); g.lineWidth = 2.6; g.strokeStyle = col2; g.stroke();
      const b = Math.sin(t * 6 + sd) * 2.5;
      for (const sgn of [-1, 1]) { g.strokeStyle = '#e9e4f0'; g.lineWidth = 1.3; g.beginPath(); g.moveTo(sgn * 9, -90); g.quadraticCurveTo(sgn * 9 + b, -98, sgn * 11 + b, -104); g.stroke(); star(g, sgn * 11 + b, -107, 5.2, '#ffd84a', 5, 0.46, t * 2 * sgn); }
    }

    /* ---- things in her hand ---- */
    if (extra === 4) { line(g, 22, -50, 30, -72, 1.8, '#fff'); star(g, 31, -75, 6.4, '#ffe066', 5, 0.46, t * 2); sparkle4(g, 37, -83, 3 + Math.sin(t * 6) * 1.2, '#fff', t); }
    if (extra === 5) {
      g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 0.9; g.beginPath(); g.moveTo(23, -52); g.quadraticCurveTo(34 + sway * 40, -74, 31 + sway * 60, -93); g.stroke();
      ell(g, 31 + sway * 60, -104, 9.5, 11.5, 0, rg(g, 28 + sway * 60, -108, 1, 13, 0, shade(col2, 0.5), 0.4, col2, 1, col2D)); ell(g, 27.5 + sway * 60, -108, 1.6, 3, 0.5, 'rgba(255,255,255,.7)');
    }
    if (o.helmet) {
      circ(g, 0, -68, 31); g.fillStyle = 'rgba(200,240,255,.14)'; g.fill(); g.lineWidth = 1.8; g.strokeStyle = 'rgba(255,255,255,.75)'; g.stroke();
      g.beginPath(); g.arc(0, -68, 26, Math.PI * 1.1, Math.PI * 1.4); g.lineWidth = 3; g.strokeStyle = 'rgba(255,255,255,.7)'; g.stroke();
    }
  });
}
