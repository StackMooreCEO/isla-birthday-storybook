/* Lets the storybook open from the home screen with no internet.
   Online: always fetch the newest copy.  Offline: use the saved copy.
   The narrator's voice clips are saved in the background after the first visit. */
const CACHE = 'isla-storybook-v3';
const FILES = ['./', './index.html', './manifest.webmanifest', './icons/icon-180.png', './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request).then(r => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); } return r; })
      .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./index.html')))
  );
});
async function saveVoices() {
  const c = await caches.open(CACHE), list = await (await fetch('voice/list.json', { cache: 'no-cache' })).json();
  const songs = await (await fetch('music/list.json', { cache: 'no-cache' })).json().catch(() => []);
  for (const u of songs.map(s => 'music/' + s + '.mp3').concat(list.map(h => 'voice/' + h + '.mp3'))) { try { if (!(await c.match(u))) await c.add(u); } catch (err) { } }
}
self.addEventListener('message', e => { if (e.data === 'voices') e.waitUntil(saveVoices().catch(() => { })); });
