/* Notificación de directo. Solo sirve para eso: no guarda páginas ni datos. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('push', function (e) {
  e.waitUntil(self.registration.showNotification('angel_xnkwn está en directo', {
    body: 'Toca para entrar al directo.', icon: 'assets/icono-192.png', badge: 'assets/icono-64.png', tag: 'directo', renotify: true, lang: 'es'
  }));
});
self.addEventListener('notificationclick', function (e) {
  e.notification.close(); var casa = self.registration.scope + '?directo';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (l) {
    for (var i = 0; i < l.length; i++) if (l[i].url.indexOf(self.registration.scope) === 0 && 'focus' in l[i]) return l[i].focus();
    return self.clients.openWindow(casa);
  }));
});
