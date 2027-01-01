/* Solo un assaggio — gioca anche senza rete. Cambia VERSIONE a ogni pubblicazione. */
const VERSIONE = 'assaggio-2.0.0';
const FILE = ['./', 'index.html', 'style.css', 'nucleo.js', 'serate.js', 'testi.js', 'tratto.js', 'ambienti.js', 'arte-guardie.js', 'scena.js', 'copertina.js', 'audio.js', 'condividi.js', 'duello.js', 'schermate.js', 'gioco.js', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/apple-touch-icon.png'];
const QUI = new URL('./', location).pathname, CASA = VERSIONE + '@' + QUI; // una cache per cartella: le copie di prova non si pestano i piedi
// Tutto o niente, con ?v= per scavalcare le copie vecchie della CDN.
const riempi = async () => {
  const r = await Promise.all(FILE.map(async f => {
    const x = await fetch(f + '?v=' + VERSIONE, { cache: 'reload' }); if (!x.ok) throw new Error(f + ' ' + x.status);
    return new Response(await x.blob(), { headers: { 'Content-Type': x.headers.get('Content-Type') || '' } }); // il corpo va letto subito, o le connessioni si bloccano
  }));
  const c = await caches.open(CASA); await Promise.all(r.map((x, i) => c.put(FILE[i], x)));
};
self.addEventListener('install', e => e.waitUntil(riempi().then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('assaggio-') && n !== CASA && (n.endsWith('@' + QUI) || !n.includes('@'))).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  const naviga = e.request.mode === 'navigate';
  const trovato = caches.open(CASA).then(c => c.match(e.request, { ignoreSearch: true })).catch(() => {}); // memoria negata o rotta: si va in rete
  if (naviga) e.waitUntil(trovato.then(r => r || riempi()).catch(() => {})); // cache svuotata: si rifà
  e.respondWith(trovato.then(r => r || fetch(e.request).catch(() => naviga ? caches.open(CASA).then(c => c.match('index.html')).then(x => x || Response.error()) : Response.error())));
});
