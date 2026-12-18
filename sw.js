const CACHE='flashcard-v5';
const CORE=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png',
 './on-tap/','./on-tap/index.html','./on-tap/manifest.webmanifest','./on-tap/icon-192.png','./on-tap/icon-512.png','./on-tap/apple-touch-icon.png','./on-tap/words.json'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
// Mỗi trang (Flashcard ở ./, Ôn tập ở ./on-tap/) lưu bản riêng theo đường dẫn của nó
const pageKey=u=>{const p=u.pathname.endsWith('/')?u.pathname+'index.html':u.pathname;return u.origin+p};
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);const same=u.origin===location.origin;
  if(!same&&!/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))return;
  // Trang chính: lấy bản mới khi có mạng, mất mạng thì dùng bản đã lưu
  if(r.mode==='navigate'){const k=pageKey(u);e.respondWith(fetch(r.url,{cache:'no-cache',credentials:'same-origin'}).then(res=>{if(res&&res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put(k,cp))}return res}).catch(()=>caches.match(k).then(h=>h||caches.match(u.origin+u.pathname)))));return}
  // Bộ từ (index.html) mà app Ôn tập đọc: ưu tiên bản mới, mất mạng dùng bản đã lưu
  if(same&&/(\/index\.html|\.json)$/.test(u.pathname)){e.respondWith(fetch(r).then(res=>{if(res&&res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put(u.origin+u.pathname,cp))}return res}).catch(()=>caches.match(u.origin+u.pathname)));return}
  e.respondWith(caches.match(r).then(hit=>{const net=fetch(r).then(res=>{if(res&&(res.ok||res.type==='opaque')){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp))}return res}).catch(()=>hit);return hit||net}));
});
