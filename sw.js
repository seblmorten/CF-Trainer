/* CF-træner service worker. Versionen ændres automatisk ved hver ny udgave. */
const V="cf-traener-e31ee94644";
const FILES=["./", "./index.html", "./pwa.js", "./manifest.webmanifest", "./icons/apple-touch-icon.png", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/icon-maskable-512.png", "./fonts/inter-400.woff2", "./fonts/inter-500.woff2", "./fonts/inter-600.woff2", "./fonts/inter-700.woff2", "./fonts/ibm-plex-mono-400.woff2", "./fonts/ibm-plex-mono-500.woff2", "./fonts/ibm-plex-mono-600.woff2", "./fonts/fraunces-500.woff2", "./fonts/fraunces-600.woff2"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith("cf-traener-")&&k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("message",e=>{if(e.data==="skipWaiting")self.skipWaiting();});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);if(u.origin!==location.origin)return;
  e.respondWith(caches.open(V).then(c=>c.match(r,{ignoreSearch:true}).then(m=>m||(r.mode==="navigate"?c.match("./index.html"):null)).then(m=>m||fetch(r))).catch(()=>fetch(r)));});
