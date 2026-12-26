// نسخه‌ی کش؛ با هر به‌روزرسانی عوض می‌شود تا کاربران نسخه‌ی تازه را بگیرند (پیشرفتشان دست نمی‌خورد)
const V='lernyar-2026-12-26-mobile15';
const CORE=['./','index.html','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png','icons/favicon.ico','fonts/NotoSansArabic-arabic.woff2','fonts/NotoSans-latin.woff2','fonts/NotoSans-latin-ext.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const r=e.request; if(r.method!=='GET'||new URL(r.url).origin!==location.origin) return;
  e.respondWith(fetch(r).then(res=>{ if(res&&res.ok){const cp=res.clone(); caches.open(V).then(c=>c.put(r,cp));} return res; }).catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))));
});
