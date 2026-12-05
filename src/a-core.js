'use strict';
/* =====================================================================
   ISLA'S BIRTHDAY STORYBOOK  —  made with love
   Change these two lines to personalise:                              */
const NAME = 'Isla';   // the birthday girl
const AGE  = 5;        // candles on the cake
/* ===================================================================== */

const TAU = Math.PI * 2;
const $ = s => document.querySelector(s);
const rand = (a = 1, b) => b === undefined ? Math.random() * a : a + Math.random() * (b - a);
const pick = a => a[(Math.random() * a.length) | 0];
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = t => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
const dist = (ax, ay, bx, by) => Math.hypot(ax - bx, ay - by);
function RNG(seed) { let s = seed >>> 0; return () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296); }
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };

/* ---------------------------------------------------------------------
   DATA: friends, treasures, badges, endings
--------------------------------------------------------------------- */
const RARITY = [      // colour · how hard it is to find
  { n: 'Common', c: '#8a9bb0', d: 'Easy' }, { n: 'Uncommon', c: '#2fbf6a', d: 'Medium' }, { n: 'Rare', c: '#3d8bff', d: 'Hard' },
  { n: 'Epic', c: '#a855f7', d: 'Difficult' }, { n: 'Legendary', c: '#ff9a1f', d: 'Very difficult' }];

const FRIENDS = {   // draw() functions are attached in b-art.js
  crumb:     { n: 'Crumb', e: '🧸', what: 'the gingerbread bear cub', fly: 0, hi: 'Crumb the gingerbread bear cub is your new friend!', say: ['Hee hee! I smell cookies!', 'Bear hugs are the best hugs!', 'I am made of gingerbread. Do not nibble me!'] },
  glimmer:   { n: 'Glimmer', e: '✨', what: 'the little firefly', fly: 1, hi: 'Glimmer the little firefly is your new friend!', say: ['Blink blink! I will light the way!', 'I am not scared of the dark!', 'Twinkle twinkle!'] },
  pip:       { n: 'Pip', e: '🧚', what: 'the mushroom fairy', fly: 1, hi: 'Pip the mushroom fairy is your new friend!', say: ['La la la! Sing with me!', 'Fairy dust makes everything sparkle!', 'Whee! I love to fly!'] },
  waddles:   { n: 'Waddles', e: '🐧', what: 'the penguin postman', fly: 0, hi: 'Waddles the penguin postman is your new friend!', say: ['Special delivery! A birthday hug!', 'Waddle waddle waddle!', 'I slide on my tummy. Wheee!'] },
  flurry:    { n: 'Flurry', e: '🐲', what: 'the baby snow dragon', fly: 1, hi: 'Flurry the baby snow dragon is your new friend!', say: ['Rawr! That was my tiny roar!', 'I can fly you anywhere!', 'I sneeze snowflakes. Ah-choo!'] },
  twinkle:   { n: 'Twinkle', e: '🐳', what: 'the baby narwhal', fly: 1, hi: 'Twinkle the baby narwhal is your new friend!', say: ['Splish splash! I love bubbles!', 'My horn is magic, you know!', 'Blub blub! Hello!'] },
  nebby:     { n: 'Nebby', e: '🪐', what: 'the cosmic fluffy', fly: 1, hi: 'Nebby the cosmic fluffy is your new friend!', say: ['Boop! I am so fluffy!', 'I come from the stars!', 'Zoom zoom zoom!'] },
  sprinkles: { n: 'Sprinkles', e: '🦄', what: 'the secret caticorn', fly: 0, hi: 'Sprinkles the secret caticorn is your new friend!', say: ['Meow-gic! I am a caticorn!', 'You found my secret garden!', 'Purrrr. Happy birthday!'] },
};
const FRIEND_IDS = Object.keys(FRIENDS);

const ITEMS = {       // the 20 collectibles — `at` is the page where each one hides
  gumdrop:   { n: 'Gumdrop', e: '🍬', r: 0, at: 'woods' },
  honey:     { n: 'Honey Pot', e: '🍯', r: 0, at: 'river' },
  snowflake: { n: 'Snowflake', e: '❄️', r: 0, at: 'bridge' },
  cheese:    { n: 'Moon Cheese', e: '🧀', r: 0, at: 'moon' },
  stardust:  { n: 'Stardust', e: '✨', r: 0, at: 'comet' },
  shroom:    { n: 'Glow Mushroom', e: '🍄', r: 1, at: 'hollow' },
  letter:    { n: 'Birthday Letter', e: '💌', r: 1, at: 'bridge' },
  pearl:     { n: 'Pearl Shell', e: '🐚', r: 1, at: 'lagoon' },
  feather:   { n: 'Owl Feather', e: '🦉', r: 1, at: 'hollow' },
  snowman:   { n: 'Snowman Buddy', e: '⛄', r: 1, at: 'lake' },
  rainbowfly:{ n: 'Rainbow Butterfly', e: '🦋', r: 2, at: 'woods' },
  tiara:     { n: 'Snow Tiara', e: '👑', r: 2, at: 'palace' },
  cookie:    { n: 'Candy Cottage Cookie', e: '🍪', r: 2, at: 'cottage' },
  sock:      { n: 'The Lost Sock', e: '🧦', r: 2, at: 'blackhole' },
  acorn:     { n: 'Golden Acorn', e: '🌰', r: 3, at: 'cottage', treasure: 1 },
  iceheart:  { n: 'Ice Heart', e: '💎', r: 3, at: 'cavern', treasure: 1 },
  starseed:  { n: 'Star Seed', e: '🌟', r: 3, at: 'fluff', treasure: 1 },
  trident:   { n: 'Mermaid Trident', e: '🔱', r: 4, at: 'lagoon' },
  bell:      { n: 'Caticorn Bell', e: '🔔', r: 4, at: 'secret' },
  goldstar:  { n: 'Golden Wishing Star', e: '💫', r: 4 },
};
const TREASURES = ['acorn', 'iceheart', 'starseed'];

const BADGES = {
  open:    { n: 'Opened the Storybook', e: '🎁', r: 0 },
  pop:     { n: 'Pop Star', e: '🎈', r: 0, h: 'Pop every balloon' },
  flutter: { n: 'Rainbow Flutter', e: '🦋', r: 2, h: 'Butterflies… pink, yellow, blue' },
  choir:   { n: 'Bear Choir', e: '🎶', r: 1, h: 'Big bear, middle bear, little bear' },
  owl:     { n: 'Owl Spotter', e: '🦉', r: 1, h: 'Two eyes in the dark' },
  shrooms: { n: 'Glow Gatherer', e: '🍄', r: 0, h: 'Find the glowing mushrooms' },
  splash:  { n: 'Honey Splasher', e: '💦', r: 0, h: 'Splash, splash, splash!' },
  song:    { n: 'Mushroom Melody', e: '🎵', r: 1, h: 'Copy the fairy song' },
  snow:    { n: 'Snow Catcher', e: '❄️', r: 0, h: 'Catch falling snowflakes' },
  dance:   { n: 'Ballroom Dancer', e: '💃', r: 1, h: 'Dance on the glowing tiles' },
  aurora:  { n: 'Aurora Painter', e: '🌌', r: 1, h: 'Paint the sky with your finger' },
  crystal: { n: 'Crystal Song', e: '🔮', r: 3, h: 'Crystals in rainbow order' },
  hop:     { n: 'Moon Hopper', e: '🐇', r: 0, h: 'Boing the moon bunnies' },
  pet:     { n: 'Fluff Petter', e: '🤗', r: 0, h: 'Pet all the fluffies' },
  orbit:   { n: 'Orbit Master', e: '🪐', r: 2, h: 'Make stars go round and round' },
  catcher: { n: 'Star Catcher', e: '🌠', r: 1, h: 'Catch shooting stars' },
  gulp:    { n: 'Snack Time', e: '🍪', r: 1, h: 'Feed someone very hungry' },
  rainbow: { n: 'Rain Maker', e: '🌈', r: 1, h: 'Squeeze the clouds' },
  pearls:  { n: 'Pearl Diver', e: '🐚', r: 1, h: 'Quick! When the shells open' },
  parade:  { n: 'Seahorse Parade', e: '🔱', r: 2, h: 'Little, middle, big' },
  wish:    { n: 'Wish Chaser', e: '💖', r: 2, h: 'Tickle the wish on 8 pages' },
  explorer:{ n: 'Explorer', e: '🗺️', r: 2, h: 'Visit all 20 pages' },
  besties: { n: 'Best Friends', e: '👯', r: 3, h: '7 friends in one story' },
  hunter:  { n: 'Treasure Hunter', e: '🏆', r: 3, h: 'Find all 3 great treasures' },
  gold:    { n: 'Golden Star', e: '💫', r: 4, h: '???' },
  secret:  { n: 'The Secret Page', e: '🦄', r: 4, h: '???' },
  smash:   { n: 'Asteroid Smasher', e: '☄️', r: 1, h: 'Smash the space rocks' },
  launch:  { n: 'Blast Off!', e: '🚀', r: 0, h: 'Launch the rocket' },
  skater:  { n: 'Skating Snowman', e: '⛸️', r: 2, h: 'Help the snowman onto the pond' },
  lamps:   { n: 'Lamplighter', e: '🏮', r: 2, h: 'Light up the dark forest' },
  garden:  { n: 'Moon Gardener', e: '🌻', r: 2, h: 'Grow something on the moon' },
  team:    { n: 'Dream Team', e: '🤝', r: 3, h: 'Solve the big puzzle in every world' },
  boo:     { n: 'Brave Heart', e: '👻', r: 1, h: 'Get a fright… three times' },
  monsters:{ n: 'Monster Finder', e: '👾', r: 3, h: 'Find every hiding monster' },
  collector:{ n: 'Super Collector', e: '💎', r: 4, h: 'Find all 20 treasures' },
  story:   { n: 'Storyteller', e: '📚', r: 2, h: 'Find 4 parties' },
  queen:   { n: 'Queen of Stories', e: '👸', r: 4, h: 'Find every party' },
};

const ENDINGS = {
  cozy:     { n: 'The Cozy Birthday', e: '🏡', r: 0 },
  friends:  { n: 'Party with Friends', e: '🎉', r: 0 },
  biggest:  { n: 'The Biggest Party Ever', e: '🎪', r: 2 },
  feast:    { n: 'The Gingerbread Feast', e: '🍰', r: 1 },
  ball:     { n: 'The Snowflake Ball', e: '⛄', r: 1 },
  parade:   { n: 'The Starlight Parade', e: '🚀', r: 1 },
  rainbow:  { n: 'Queen of the Rainbow', e: '🌈', r: 3 },
  caticorn: { n: 'The Caticorn Wish', e: '🦄', r: 4 },
};

/* ---------------------------------------------------------------------
   SAVE DATA
--------------------------------------------------------------------- */
const SAVE_KEY = 'isla-storybook-v1';
const Store = {
  load() { try { const s = localStorage.getItem(SAVE_KEY); if (s) return JSON.parse(s); } catch (e) { } return null; },
  save() { try { syncSlot(); localStorage.setItem(SAVE_KEY, JSON.stringify(G)); } catch (e) { } },
};
/* Every story keeps its own sticker book and treasures, so two children can each have their own. */
function newAlbum() { return { items: {}, friends: {}, badges: {}, endings: {}, pages: {}, wish: {}, boo: {} }; }
function albumFromRun(run) { const a = newAlbum(); a.badges.open = 1; Object.assign(a.items, run.items || {}); (run.friends || []).forEach(f => { a.friends[f] = 1; }); Object.keys(run.seen || {}).forEach(p => { a.pages[p] = 1; }); return a; }
function freshGame() {
  return {
    v: 1, run: null, look: null, cur: null, slots: [null, null, null, null, null, null],
    album: newAlbum(),
    opts: { snd: true, music: true, read: true },
  };
}
function newRun() { return { page: 'room', friends: [], items: {}, flags: {}, seen: {}, worlds: [], steps: 0 }; }
let G = (() => {
  const d = freshGame(), s = Store.load();
  if (!s || s.v !== 1) return d;
  s.opts = Object.assign(d.opts, s.opts || {});
  if (Array.isArray(s.slots) && s.slots.length >= 5 && s.slots.every(q => !q || 'look' in q)) { while (s.slots.length < 6) s.slots.push(null); }   // five slots became six
  else {                                                         // older saves had three bookmarks and one shared hero
    const old = Array.isArray(s.slots) ? s.slots.filter(q => q && q.run) : []; s.slots = [null, null, null, null, null, null]; s.cur = null;
    if (s.run) { s.slots[0] = { run: s.run, look: s.look, title: '' }; s.cur = 0; }
    old.forEach(q => { const i = s.slots.findIndex(z => !z); if (i >= 0) s.slots[i] = { run: q.run, look: s.look, title: '' }; });
  }
  const live = s.slots.filter(Boolean), bare = live.filter(q => !q.album);
  if (bare.length) {                                             // the sticker book used to be shared by every story:
    const most = bare.reduce((a, b) => ((b.run.steps || 0) > (a.run.steps || 0) ? b : a));   // the most-played story keeps everything earned so far,
    for (const q of bare) q.album = q === most ? Object.assign(albumFromRun(q.run), s.album || {}) : albumFromRun(q.run);   // the others keep what was found in them
    for (const q of bare) delete q.album.stories;
  }
  if (s.cur != null && s.slots[s.cur]) { const q = s.slots[s.cur]; s.run = q.run; s.look = q.look; s.album = q.album; } else { s.cur = null; s.run = null; s.look = null; s.album = newAlbum(); }
  return s;
})();
let R = G.run;                       // the current story run (null until a story starts)
/* Six story slots. The story being played is always kept in its slot, together with its hero. */
function syncSlot() { if (G.cur != null && G.run) { const s = G.slots[G.cur] || {}; G.slots[G.cur] = { run: G.run, look: G.look, title: s.title || '', album: G.album }; } }
function useSlot(i) { syncSlot(); const s = G.slots[i]; G.cur = i; G.run = s.run; G.look = s.look; G.album = s.album || (s.album = albumFromRun(s.run)); R = G.run; }
/* A new story only ever goes into an EMPTY slot — it can never replace somebody else's story. */
function newStory(i) { syncSlot(); if (i == null || G.slots[i]) i = G.slots.findIndex(s => !s); if (i < 0) return false; G.cur = i; G.run = newRun(); G.look = null; G.album = newAlbum(); R = G.run; return true; }
const has = id => !!(R && R.items[id]);
const pal = id => !!(R && R.friends.includes(id));
const flag = k => (R && R.flags[k]) || 0;
const setFlag = (k, v = 1) => { if (R) { R.flags[k] = v; } return v; };
const bump = k => setFlag(k, flag(k) + 1);

/* ---------------------------------------------------------------------
   SOUND (all synthesised — no audio files)
--------------------------------------------------------------------- */
const midi = n => 440 * Math.pow(2, (n - 69) / 12);
const Snd = {
  ctx: null, out: null, mus: null, nbuf: null,
  init() {
    if (this.ctx) { this.wake(); return; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    try {
      const c = this.ctx = new AC();
      const comp = c.createDynamicsCompressor(); comp.connect(c.destination);
      this.out = c.createGain(); this.out.gain.value = G.opts.snd ? 0.9 : 0; this.out.connect(comp);
      // music has its own on/off switch (msw); the voice only ever turns the two music levels down and up again, never the switch
      this.msw = c.createGain(); this.msw.gain.value = G.opts.music ? 1 : 0; this.msw.connect(comp);
      this.mus = c.createGain(); this.mus.gain.value = 0.55; this.mus.connect(this.msw);
      this.vox = c.createGain(); this.vox.gain.value = 1.3; this.vox.connect(comp);
      this.song = c.createGain(); this.song.gain.value = 0.55; this.song.connect(this.msw);
      const dl = c.createDelay(1); dl.delayTime.value = 0.34; const fb = c.createGain(); fb.gain.value = 0.32;
      this.mus.connect(dl); dl.connect(fb); fb.connect(dl); const wet = c.createGain(); wet.gain.value = 0.5; dl.connect(wet); wet.connect(this.msw);
      const len = c.sampleRate; this.nbuf = c.createBuffer(1, len, c.sampleRate);
      const d = this.nbuf.getChannelData(0); for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    } catch (e) { this.ctx = null; }
  },
  /* wake the sound up again (tablets put it to sleep when the app is left, the screen locks or another app plays) */
  wake() { const c = this.ctx; if (!c || c.state === 'running') return Promise.resolve(); try { const p = c.resume(); return p && p.then ? p.catch(() => { }) : Promise.resolve(); } catch (e) { return Promise.resolve(); } },
  sw(node, v) { const p = node.gain; try { p.cancelScheduledValues(0); } catch (e) { } p.value = v; try { p.setValueAtTime(v, this.ctx.currentTime); } catch (e) { } },
  apply() { if (!this.ctx) return; this.sw(this.out, G.opts.snd ? 0.9 : 0); this.sw(this.msw, G.opts.music ? 1 : 0); },
  tone(f, d = 0.2, o = {}) {
    const c = this.ctx; if (!c) return;
    const t = c.currentTime + (o.at || 0), os = c.createOscillator(), g = c.createGain();
    os.type = o.type || 'sine'; os.frequency.setValueAtTime(f, t);
    if (o.to) os.frequency.exponentialRampToValueAtTime(o.to, t + d);
    const v = o.vol == null ? 0.2 : o.vol;
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + (o.att || 0.012)); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    os.connect(g); g.connect(o.mus ? this.mus : this.out); os.start(t); os.stop(t + d + 0.05);
  },
  noise(d = 0.3, o = {}) {
    const c = this.ctx; if (!c) return;
    const t = c.currentTime + (o.at || 0), s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    s.buffer = this.nbuf; s.loop = true; f.type = o.ft || 'lowpass'; f.frequency.setValueAtTime(o.f || 1200, t);
    if (o.fto) f.frequency.exponentialRampToValueAtTime(o.fto, t + d);
    const v = o.vol == null ? 0.25 : o.vol;
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + (o.att || 0.01)); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    s.connect(f); f.connect(g); g.connect(this.out); s.start(t, Math.random() * 0.5); s.stop(t + d + 0.05);
  },
};
const SCALE = [72, 74, 76, 79, 81, 84, 86, 88, 91];   // happy pentatonic for taps
const sfx = {
  tap() { Snd.tone(midi(pick(SCALE)), 0.16, { type: 'triangle', vol: 0.16 }); },
  note(i) { Snd.tone(midi(SCALE[((i % SCALE.length) + SCALE.length) % SCALE.length]), 0.5, { type: 'triangle', vol: 0.22 }); Snd.tone(midi(SCALE[((i % SCALE.length) + SCALE.length) % SCALE.length] + 12), 0.3, { vol: 0.07 }); },
  pop() { Snd.tone(520, 0.09, { type: 'square', vol: 0.12, to: 140 }); Snd.noise(0.07, { f: 3000, vol: 0.2 }); },
  boing() { Snd.tone(180, 0.28, { type: 'sine', vol: 0.25, to: 520 }); },
  chime() { [84, 88, 91].forEach((n, i) => Snd.tone(midi(n), 0.5, { vol: 0.13, at: i * 0.06 })); },
  sparkle() { for (let i = 0; i < 5; i++) Snd.tone(midi(84 + pick([0, 2, 4, 7, 9, 12, 14])), 0.25, { vol: 0.07, at: i * 0.045 }); },
  good() { [72, 76, 79, 84].forEach((n, i) => Snd.tone(midi(n), 0.32, { type: 'triangle', vol: 0.18, at: i * 0.09 })); },
  friend() { [72, 76, 79, 84, 88, 91, 96].forEach((n, i) => { Snd.tone(midi(n), 0.45, { type: 'triangle', vol: 0.17, at: i * 0.08 }); Snd.tone(midi(n - 12), 0.45, { vol: 0.08, at: i * 0.08 }); }); },
  secret() { [60, 63, 67, 70, 72, 75, 79, 82, 84, 91, 96].forEach((n, i) => Snd.tone(midi(n), 0.6, { vol: 0.13, at: i * 0.07 })); Snd.noise(1.2, { ft: 'highpass', f: 5000, vol: 0.05 }); },
  boom() { Snd.noise(1.1, { f: 900, fto: 60, vol: 0.9 }); Snd.tone(110, 0.9, { type: 'sine', vol: 0.6, to: 30 }); Snd.noise(0.5, { ft: 'highpass', f: 3000, vol: 0.2, at: 0.05 }); },
  page() { Snd.noise(0.42, { ft: 'bandpass', f: 500, fto: 3200, vol: 0.2, att: 0.12 }); },
  splash() { Snd.noise(0.3, { ft: 'bandpass', f: 1400, fto: 500, vol: 0.28 }); Snd.tone(700, 0.14, { vol: 0.07, to: 260 }); },
  puff() { Snd.noise(0.25, { f: 700, fto: 200, vol: 0.2 }); },
  no() { Snd.tone(220, 0.14, { type: 'triangle', vol: 0.14 }); Snd.tone(185, 0.2, { type: 'triangle', vol: 0.14, at: 0.12 }); },
  giggle() { for (let i = 0; i < 4; i++) Snd.tone(midi(84 + (i % 2) * 4 + i), 0.09, { type: 'triangle', vol: 0.12, at: i * 0.08 }); },
  whoosh() { Snd.noise(0.5, { ft: 'bandpass', f: 300, fto: 2400, vol: 0.25, att: 0.2 }); },
  zap() { Snd.tone(1400, 0.25, { type: 'sawtooth', vol: 0.07, to: 200 }); },
};

/* Music: a real track per world (music/<mood>.mp3 — see music/CREDITS.txt).
   If a track can't be loaded, a gentle generated music-box plays instead. */
const SONGS = new Set('/*MUSICLIST*/'.split(' '));
const Music = {
  cur: null, timer: null, step: 0, next: 0, pos: 3, src: null, real: false, tok: 0,
  tracks: {
    home:  { bpm: 104, root: 60, sc: [0, 2, 4, 7, 9], bass: [0, 5, 7, 0], wave: 'triangle', dens: 0.5, len: 0.5 },
    woods: { bpm: 100, root: 67, sc: [0, 2, 4, 7, 9], bass: [0, -3, 5, 7], wave: 'triangle', dens: 0.55, len: 0.45 },
    ice:   { bpm: 84,  root: 69, sc: [0, 3, 5, 7, 10], bass: [0, -2, -4, -2], wave: 'sine', dens: 0.5, len: 0.9, up: 12 },
    space: { bpm: 70,  root: 64, sc: [0, 2, 4, 6, 7, 11], bass: [0, 2, -3, 0], wave: 'sine', dens: 0.4, len: 1.4 },
    sky:   { bpm: 108, root: 62, sc: [0, 2, 4, 7, 9], bass: [0, 7, 5, 7], wave: 'triangle', dens: 0.6, len: 0.4 },
    sea:   { bpm: 78,  root: 65, sc: [0, 2, 4, 7, 9], bass: [0, -5, -3, 0], wave: 'sine', dens: 0.45, len: 1.0 },
    party: { bpm: 132, root: 60, sc: [0, 2, 4, 5, 7, 9], bass: [0, 5, 7, 5], wave: 'triangle', dens: 0.75, len: 0.3 },
  },
  play(name) {
    if (this.cur === name) return; this.cur = name; this.step = 0; this.next = 0;
    if (!this.timer) this.timer = setInterval(() => this.tick(), 110);
    this.song(name);
  },
  stop() { this.cur = null; this.tok++; this.fade(); },
  fade() { const s = this.src; this.src = null; this.real = false; if (s) { try { s.g.gain.setTargetAtTime(0, Snd.ctx.currentTime, 0.25); s.n.stop(Snd.ctx.currentTime + 1.3); } catch (e) { } } },
  song(name) {
    const c = Snd.ctx, my = ++this.tok; this.fade();
    if (!SONGS.has(name) || !c || !/^https?:$/.test(location.protocol)) return;
    this.real = true;                                          // the music-box stays quiet while a real track plays
    fetch('music/' + name + '.mp3').then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(b => new Promise((ok, no) => c.decodeAudioData(b, ok, no))).then(buf => {
      if (my !== this.tok) return; const n = c.createBufferSource(), g = c.createGain();
      n.buffer = buf; n.loop = true; g.gain.value = 0; g.gain.setTargetAtTime(0.6, c.currentTime, 0.6); n.connect(g); g.connect(Snd.song); n.start(); this.src = { n, g };
    }).catch(() => { if (my === this.tok) this.real = false; });
  },
  kick() { if (this.cur && !this.src && !this.real && Snd.ctx) this.song(this.cur); },      // called once sound is unlocked
  wakeUp() { const S = App.S, m = S && S.def && S.def.music; if (!this.cur && m) this.play(m); else this.kick(); },   // the music button was switched on
  tick() {
    const c = Snd.ctx; if (!c || !this.cur || this.real || !G.opts.music || c.state !== 'running') return;
    const tr = this.tracks[this.cur], spb = 30 / tr.bpm;
    if (this.next < c.currentTime) this.next = c.currentTime + 0.05;
    while (this.next < c.currentTime + 0.4) { this.note(tr, this.step++, this.next - c.currentTime); this.next += spb; }
  },
  note(tr, s, at) {
    if (s % 8 === 0) Snd.tone(midi(tr.root - 12 + tr.bass[((s / 8) | 0) % tr.bass.length]), 1.5, { vol: 0.13, at, mus: 1, att: 0.06 });
    if (s % 4 === 0 || Math.random() < tr.dens) {
      const L = tr.sc.length;
      this.pos = clamp(this.pos + pick([-2, -1, -1, 0, 1, 1, 2]), 0, L * 2 - 1);
      const n = tr.root + tr.sc[this.pos % L] + 12 * ((this.pos / L) | 0) + (tr.up || 0);
      Snd.tone(midi(n), tr.len, { type: tr.wave, vol: 0.075, at, mus: 1 });
    }
  },
};

/* "Happy Birthday to You" (public domain melody) */
function playBirthdayTune() {
  const N = [[67, .75], [67, .25], [69, 1], [67, 1], [72, 1], [71, 2], [67, .75], [67, .25], [69, 1], [67, 1], [74, 1], [72, 2],
  [67, .75], [67, .25], [79, 1], [76, 1], [72, 1], [71, 1], [69, 2], [77, .75], [77, .25], [76, 1], [72, 1], [74, 1], [72, 3]];
  const beat = 0.4; let t = 0.1;
  for (const [n, b] of N) {
    Snd.tone(midi(n), b * beat * 1.15, { type: 'triangle', vol: 0.2, at: t });
    Snd.tone(midi(n + 12), b * beat * 0.7, { vol: 0.07, at: t });
    if (b >= 1) Snd.tone(midi(n - 24 + (n % 12 === 0 ? 0 : 0)), b * beat, { vol: 0.07, at: t });
    t += b * beat;
  }
  return t;
}

/* ---------------------------------------------------------------------
   STORYTELLER VOICE
   Every sentence of the story is a recorded clip in voice/<hash>.mp3
   (made by tools/make-voice.py).  If a clip is missing, or the app is
   opened straight from a file, the device's own voice is used instead.
--------------------------------------------------------------------- */
const VOX = new Set('/*VOXLIST*/'.split(' '));
const Voice = {
  v: null, ready: false, talking: false, seq: 0, src: null, bufs: new Map(),
  choose() {
    if (!window.speechSynthesis) return;
    const vs = speechSynthesis.getVoices().filter(v => /^en/i.test(v.lang));
    if (!vs.length) return;
    const prefs = [/Premium|Enhanced|Natural|Neural|Online/i, /Samantha|Ava|Allison|Zoe|Nicky/i, /Google UK English Female/i, /Microsoft (Aria|Jenny|Sonia|Libby)/i, /Karen|Moira|Tessa|Serena|Fiona/i, /Google US English/i, /female/i, /Zira|Hazel|Susan/i];
    for (const p of prefs) { const f = vs.find(v => p.test(v.name)); if (f) { this.v = f; break; } }
    if (!this.v) this.v = vs[0]; this.ready = true;
  },
  fmt(t) { return String(t).replace(/\{N\}/g, NAME); },
  clean(t) { return this.fmt(t).replace(/<[^>]+>/g, ' ').replace(/[\u{1F000}-\u{1FFFF}\u{2190}-\u{2BFF}\u{FE0F}\u{200D}]/gu, ' ').replace(/\s+/g, ' ').trim(); },
  /* cut into sentences — tools/make-voice.py uses exactly the same rule */
  split(t) {
    const out = [], n = t.length; let a = 0;
    for (let i = 0; i < n; i++) {
      if ('.!?…'.indexOf(t[i]) < 0) continue;
      let j = i + 1; while (j < n && '.!?…'.indexOf(t[j]) >= 0) j++; while (j < n && '”’"\''.indexOf(t[j]) >= 0) j++;
      let k = j; while (k < n && t[k] === ' ') k++;
      if (k >= n || (k > j && /[A-Z“"]/.test(t[k]))) { const s = t.slice(a, j).trim(); if (s) out.push(s); a = k; }
      i = j - 1;
    }
    const rest = t.slice(a).trim(); if (rest) out.push(rest); return out;
  },
  hash(s) { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(16).padStart(8, '0'); },
  clip(h) {
    let p = this.bufs.get(h);
    if (!p) {
      p = fetch('voice/' + h + '.mp3').then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(b => new Promise((ok, no) => Snd.ctx.decodeAudioData(b, ok, no)));
      this.bufs.set(h, p); p.catch(() => this.bufs.delete(h)); if (this.bufs.size > 70) this.bufs.delete(this.bufs.keys().next().value);
    }
    return p;
  },
  preload(txt) { if (!Snd.ctx) return; for (const s of this.split(this.clean(txt))) { const h = this.hash(s); if (VOX.has(h)) this.clip(h).catch(() => { }); } },
  say(txt, force, done) {
    if (!G.opts.read && !force) { if (done) done(); return; }
    let who = ''; const pm = /^@(\w+) /.exec(String(txt)); if (pm) { who = pm[1] + '|'; txt = String(txt).slice(pm[0].length); }   // '@crumb Hello!' is spoken in Crumb's voice
    this.stop(); const my = ++this.seq, parts = this.split(this.clean(txt)), btn = $('#pSay');
    if (!parts.length) { if (done) done(); return; }
    this.talking = true; btn && btn.classList.add('talk'); this.duck(true);
    const next = i => {
      if (my !== this.seq) return;
      if (i >= parts.length) { this.talking = false; btn && btn.classList.remove('talk'); this.duck(false); if (done) done(); return; }
      const s = parts[i], hw = this.hash(who + s), h = VOX.has(hw) ? hw : this.hash(s), c = Snd.ctx;
      if (VOX.has(h) && c && c.state === 'running') {
        this.clip(h).then(buf => {
          if (my !== this.seq) return; const src = c.createBufferSource(); src.buffer = buf; src.connect(Snd.vox); this.src = src;
          src.onended = () => { if (this.src === src) this.src = null; setTimeout(() => next(i + 1), 120); }; src.start();
        }).catch(() => this.tts(s, my, () => next(i + 1)));
      } else this.tts(s, my, () => next(i + 1));
    };
    const c = Snd.ctx;
    if (c && c.state !== 'running') {                        // the sound was asleep: wake it first, or the recorded voice cannot play
      let went = false; const start = () => { if (!went) { went = true; next(0); } };
      Snd.wake().then(start); setTimeout(start, 900);
    } else next(0);
  },
  tts(s, my, cb) {                                           // the device's own voice
    let fired = false; const go = () => { if (!fired) { fired = true; if (my === this.seq) cb(); } };
    try {
      if (!window.speechSynthesis) return setTimeout(go, 300);
      if (!this.ready) this.choose();
      const u = new SpeechSynthesisUtterance(s);
      if (this.v) { u.voice = this.v; u.lang = this.v.lang; } else u.lang = 'en-US';
      u.rate = 0.9; u.pitch = 1.1; u.volume = 1; u.onend = u.onerror = go; speechSynthesis.speak(u);
      setTimeout(go, 1500 + s.length * 110);
    } catch (e) { setTimeout(go, 300); }
  },
  duck(on) { try { if (Snd.ctx) { Snd.mus.gain.setTargetAtTime(on ? 0.16 : 0.55, Snd.ctx.currentTime, 0.25); Snd.song.gain.setTargetAtTime(on ? 0.14 : 0.55, Snd.ctx.currentTime, 0.25); } } catch (e) { } },
  stop() {
    this.seq++; if (this.src) { try { this.src.onended = null; this.src.stop(); } catch (e) { } this.src = null; }
    try { window.speechSynthesis && speechSynthesis.cancel(); } catch (e) { }
    if (this.talking) { this.talking = false; const b = $('#pSay'); b && b.classList.remove('talk'); } this.duck(false);
  },
};
if (window.speechSynthesis) { Voice.choose(); speechSynthesis.onvoiceschanged = () => Voice.choose(); }
