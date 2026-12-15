/* روزنگار — کار بدون اینترنت. سه خط بعدی را tools/sw-files.cjs می‌سازد. */
const CACHE='ruznegar-98615f35';
const FILES=["./","index.html","copy.fa.js","css/app.css","manifest.webmanifest","js/boot.js","js/bucket.js","js/core.js","js/extras.js","js/focus.js","js/habits.js","js/insights.js","js/journal.js","js/onboard.js","js/packs.js","js/sky.js","js/stats.js","js/today.js","fonts/vazirmatn-arabic-wght-normal.woff2","fonts/vazirmatn-latin-wght-normal.woff2","icons/icon.svg","icons/icon-192.png","icons/icon-512.png","icons/maskable-512.png"];
const EMOJI="1f304 1f305 1f307 1f308 1f30a 1f30b 1f30c 1f311 1f312 1f313 1f314 1f315 1f316 1f317 1f318 1f319 1f31f 1f324 1f327 1f32a 1f32c 1f330 1f331 1f333 1f338 1f33f 1f340 1f342 1f34b 1f34c 1f34e 1f353 1f35f 1f36f 1f372 1f373 1f377 1f37d 1f37f 1f381 1f382 1f389 1f392 1f393 1f39e 1f3a8 1f3ac 1f3ad 1f3ae 1f3af 1f3b2 1f3b3 1f3b5 1f3b8 1f3c5 1f3c6 1f3cb 1f3d4 1f3e0 1f3e1 1f3fa 1f41f 1f44c 1f45f 1f469-200d-1f373 1f485 1f48a 1f48c 1f48e 1f494 1f497 1f499 1f49a 1f49b 1f49c 1f49e 1f4a1 1f4a7 1f4ac 1f4ad 1f4af 1f4bb 1f4bc 1f4be 1f4c4 1f4c5 1f4c8 1f4c9 1f4ca 1f4cb 1f4cc 1f4cf 1f4d6 1f4da 1f4dc 1f4dd 1f4de 1f4e5 1f4e6 1f4f1 1f4f2 1f4f4 1f4f5 1f4f7 1f4f8 1f4fa 1f501 1f50a 1f50b 1f50d 1f50e 1f512 1f514 1f515 1f525 1f52e 1f549 1f54a 1f570 1f5d1 1f5d3 1f5de 1f601 1f602 1f60a 1f60c 1f610 1f615 1f61e 1f61f 1f623 1f62a 1f62b 1f634 1f636-200d-1f32b 1f641 1f642 1f64f 1f680 1f6ac 1f6b6-200d-2640 1f6bf 1f6cb 1f6cc 1f6cd 1f6cf 1f6d2 1f90d 1f912 1f915 1f955 1f957 1f961 1f963 1f964 1f970 1f971 1f982 1f98b 1f9b7 1f9ca 1f9d8-200d-2640 1f9e0 1f9e1 1f9f0 1f9f3 1f9f4 1f9f9 1f9fa 1f9fd 1f9fe 1fa78 1fa90 1fa99 1faa3 1faa5 1faa8 1fab4 1fae7 21a9 23f0 23f3 25b6 2600 2615 2648 2649 264a 264b 264c 264d 264e 264f 2650 2651 2652 2653 2693 2696 2699 26a0 26a1 26c5 2705 270f 2728 2764 2795 2b06 2b07 2b50".split(' ');
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))
  .then(()=>Promise.all(EMOJI.map(h=>c.add('icons/e/'+h+'.svg').catch(()=>{}))))).then(()=>self.skipWaiting()))});
/* فقط حافظه‌های همین اپ پاک می‌شوند */
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&/^(ruznegar|mona-journal)-/.test(k)).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
const keep=(key,res)=>{if(res.ok){const c=res.clone();caches.open(CACHE).then(x=>x.put(key,c))}return res};
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;
  const nav=r.mode==='navigate';
  /* صفحه و کد: اول شبکه (نسخه‌ی تازه)، اگر نبود از حافظه */
  if(nav||/\.(js|css)$/.test(u.pathname)){const key=nav?'index.html':r;
    e.respondWith(fetch(nav?r:new Request(r,{cache:'no-cache'})).then(res=>keep(key,res)).catch(()=>caches.match(key,{ignoreSearch:true})));return}
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r).then(res=>keep(r,res))))});
