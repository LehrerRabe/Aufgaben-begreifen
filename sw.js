/* Zwischenspeicher für Aufgaben be-greifen.
   – Jede Datei wird beim ersten Abruf auf dem Gerät gespeichert und danach von dort genommen.
   – Gespeicherte Dateien gelten MAX_STUNDEN lang; danach wird neu geladen (Änderungen kommen so spätestens dann an).
   – Antwortet der Server nicht oder bremst (z. B. „Rate limit“), nimmt die App die gespeicherte Datei – auch wenn sie älter ist.
   – Bei jeder neuen Version VERSION hochzählen: Dann wird der alte Speicher sofort gelöscht. */
const VERSION = '2026-12-04-1';
const SPEICHER = 'ab-' + VERSION;
const MAX_STUNDEN = 3;

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== SPEICHER) await caches.delete(k);
    await self.clients.claim();
  })());
});

async function ausNetz(anfrage, cache) {
  const antwort = await fetch(anfrage);
  if (antwort.ok) {
    const h = new Headers(antwort.headers); h.set('x-gespeichert', String(Date.now()));
    await cache.put(anfrage, new Response(await antwort.clone().blob(), { status: 200, headers: h }));
  }
  return antwort;
}

self.addEventListener('fetch', e => {
  const anfrage = e.request;
  const url = new URL(anfrage.url);
  if (anfrage.method !== 'GET' || url.origin !== location.origin || url.pathname.endsWith('/sw.js')) return;
  e.respondWith((async () => {
    const cache = await caches.open(SPEICHER);
    const seite = anfrage.mode === 'navigate';
    const schluessel = seite ? new Request(new URL('./', location.href)) : anfrage;
    const alt = await cache.match(schluessel, { ignoreSearch: true });
    const frisch = alt && Date.now() - Number(alt.headers.get('x-gespeichert') || 0) < MAX_STUNDEN * 3600e3;
    if (alt && frisch && !seite) return alt;
    try {
      const antwort = await ausNetz(seite ? schluessel : anfrage, cache);
      if (antwort.ok || !alt) return antwort;
      return alt;                       // Server bremst → gespeicherte Fassung
    } catch (err) {
      if (alt) return alt;              // offline → gespeicherte Fassung
      throw err;
    }
  })());
});
