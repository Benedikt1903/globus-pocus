// Wo zum Globus? – Service Worker
// Läuft im Hintergrund, auch wenn das Spiel geschlossen ist, und zeigt Push-Nachrichten an.
// Er speichert bewusst nichts zwischen (kein Offline-Cache), damit immer die neueste Version lädt.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

// Nachricht kommt an → anzeigen (Text kommt verschlüsselt von unserer Versand-Funktion)
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (x) { d = { text: e.data ? e.data.text() : '' }; }
  e.waitUntil(self.registration.showNotification(d.titel || 'Wo zum Globus?', {
    body: d.text || '',
    icon: 'icons/icon-192.png',
    badge: 'icons/icon-192.png',
    tag: d.tag || undefined,          // gleiche Nachricht ersetzt die alte statt doppelt
    data: { url: d.url || './' },
  }));
});

// Nachricht angetippt → Spiel öffnen (bzw. das offene Fenster) und direkt zum Duell/zur Lobby
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const ziel = new URL((e.notification.data && e.notification.data.url) || './', self.registration.scope).href;
  e.waitUntil((async () => {
    const fenster = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const f of fenster) {
      try { await f.focus(); await f.navigate(ziel); return; } catch (x) {}
    }
    await self.clients.openWindow(ziel);
  })());
});
