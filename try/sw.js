// كل ملفات التطبيق بتتحفظ مع بعض برقم نسختها، فمابيتخلطش قديم بجديد. الرقم والقايمة بيتكتبوا وقت البنا (tools/iphone.mjs).
// التجربة والتطبيق الحقيقي على نفس الموقع، فكل واحد بأول اسم غير التاني.
const NAME = 'iphone-', CACHE = `${NAME}cdab2a204fae`, FILES = ["./","app.webmanifest","icon-180.png","icon.png"];
// reload: من غير نسخة المتصفح القديمة.
addEventListener('install', event => event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES.map(file => new Request(file, { cache: 'reload' })))).then(() => skipWaiting())));
addEventListener('activate', event => event.waitUntil(caches.keys().then(names => Promise.all(names.filter(name => name.startsWith(NAME) && name !== CACHE).map(name => caches.delete(name)))).then(() => clients.claim())));
addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return;
  event.respondWith(caches.open(CACHE).then(cache => cache.match(request.mode === 'navigate' ? './' : request, { ignoreSearch: true })).then(found => found || fetch(request)));
});
// الأيفون بيوقف إشعارات أي تطبيق وصله إشعار وماعرضوش، فلازم يظهر حاجة مهما حصل. الكلام نفسه من PhonePush.cs.
addEventListener('push', event => {
  let note = {};
  try { note = event.data.json().notification || {}; } catch { /* رسالة مش مفهومة */ }
  event.waitUntil(registration.showNotification(note.title || 'أبو العز استور', { body: note.body || 'فيه جديد في الحسابات.', tag: note.tag, icon: 'icon-180.png', lang: 'ar', dir: 'rtl', data: new URL(note.navigate || './', location).searchParams.get('open') || '' }));
});
addEventListener('notificationclick', event => {
  event.notification.close();
  const where = event.notification.data || '';
  event.waitUntil((async () => {
    // مكتوبة عشان التطبيق يلاقيها حتى لو الأيفون فتحه من الأول أو كان مجمّده.
    await (await caches.open('opened')).put('mark', new Response(where));
    const [open] = await clients.matchAll({ type: 'window', includeUncontrolled: true });
    if (!open) return clients.openWindow('./');
    open.postMessage('opened');
    return open.focus();
  })());
});
