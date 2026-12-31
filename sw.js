const C='het-bi-che-3',F=['./','manifest.webmanifest','icon-180.png','icon-512.png'];
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('het-bi-che-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
// có mạng thì lấy bản mới, mất mạng thì dùng bản đã lưu
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  // bộ nhìn cảnh nặng và không đổi: có sẵn trong máy thì dùng luôn
  if(/(human\.esm\.js|(blazeface|facemesh|centernet)[^/]*)$/.test(u.pathname)){e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r})));return}
  // bộ nhìn cảnh nặng và không đổi: có sẵn trong máy thì dùng luôn
  if(/(human\.esm\.js|(blazeface|facemesh|centernet)[^/]*)$/.test(u.pathname)){e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r})));return}
  // bộ nhìn cảnh nặng và không đổi: có sẵn trong máy thì dùng luôn
  if(/(human\.esm\.js|(blazeface|facemesh|centernet)[^/]*)$/.test(u.pathname)){e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r})));return}
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./'))))});
