/* eerst het net, anders de laatst bewaarde versie */
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open('m27').then(c=>c.addAll(['./','icoon.png'])))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('v.txt'))return;
  const key=e.request.mode==='navigate'?'./':e.request;
  const net=fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const k=r.clone();caches.open('m27').then(c=>c.put(key,k))}return r});
  e.respondWith(Promise.race([net,new Promise((_,f)=>setTimeout(f,4000))]).catch(()=>caches.match(key).then(r=>r||net)))});
