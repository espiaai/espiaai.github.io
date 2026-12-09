const C='espiaai-robson-login-22';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.webmanifest','icon-192.png','icon-512.png'].concat(["titulo.ttf", "marca.ttf", "logo.png"]))));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim();});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(C).then(x=>x.put(e.request,c));return r;}).catch(()=>caches.match(e.request)));});
self.addEventListener('push',e=>{let d={};try{d=e.data.json();}catch(x){d={titulo:'Espia.AI',texto:e.data?e.data.text():''};}
  e.waitUntil(self.registration.showNotification(d.titulo||'Espia.AI',{body:d.texto||'',icon:'icon-192.png',badge:'icon-192.png',tag:d.tag||'espiaai',data:{url:d.url||'./'}}));});
self.addEventListener('notificationclick',e=>{e.notification.close();const u=new URL((e.notification.data&&e.notification.data.url)||'./',self.registration.scope).href;
  e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{for(const c of l){if(c.url.startsWith(self.registration.scope)){c.focus();return c.navigate(u);}}return clients.openWindow(u);}));});
