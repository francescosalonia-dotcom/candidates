/* Service worker: rende l'app installabile e utilizzabile offline in modalità "stesso schermo".
   Strategia network-first per i file dell'app, così ogni deploy arriva subito. */
const CACHE='candidates-v1';
const SHELL=['/','/index.html','/css/style.css','/css/online.css','/js/net.js','/js/game.js','/config.js','/vendor/supabase.js','/manifest.webmanifest','/icons/icon.svg','/icons/icon-192.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET')return;
  if(u.origin!==location.origin&&!/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const cp=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cp))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:u.origin===location.origin}).then(r=>r||caches.match('/index.html'))));
});
