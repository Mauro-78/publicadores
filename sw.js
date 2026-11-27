// Service worker mínimo: permite que el celular instale la app.
// No guarda datos: todo se sigue leyendo en vivo desde la Web App.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });

self.addEventListener('fetch', function (event) {
  if (event.request.mode !== 'navigate') return;
  event.respondWith(
    fetch(event.request).catch(function () {
      return new Response(
        '<!DOCTYPE html><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">' +
        '<body style="font-family:system-ui,sans-serif;text-align:center;padding:40px;color:#5f6368">' +
        '<h2>Sin conexión</h2><p>Gestión de Publicadores necesita internet. Revisá la conexión y volvé a abrirla.</p></body>',
        { headers: { 'Content-Type': 'text/html; charset=utf-8' } }
      );
    })
  );
});
