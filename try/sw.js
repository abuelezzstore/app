// كل ملفات التطبيق بتتحفظ مع بعض برقم نسختها، فمابيتخلطش قديم بجديد. الرقم والقايمة بيتكتبوا وقت البنا (tools/iphone-trial.mjs).
const VERSION = '82213db82447', FILES = ["./","app.webmanifest","icon-180.png","icon.png"], CACHE = `iphone-${VERSION}`;
// reload: من غير نسخة المتصفح القديمة.
addEventListener('install', event => event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES.map(file => new Request(file, { cache: 'reload' })))).then(() => skipWaiting())));
addEventListener('activate', event => event.waitUntil(caches.keys().then(names => Promise.all(names.filter(name => name.startsWith('iphone-') && name !== CACHE).map(name => caches.delete(name)))).then(() => clients.claim())));
addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return;
  event.respondWith(caches.open(CACHE).then(cache => cache.match(request.mode === 'navigate' ? './' : request, { ignoreSearch: true })).then(found => found || fetch(request)));
});
addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(open => {
    if (!open.length) return clients.openWindow('./');
    open[0].postMessage({ open: 'news' });
    return open[0].focus();
  }));
});
