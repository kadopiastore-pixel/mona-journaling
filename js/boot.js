document.querySelectorAll('nav [data-st]').forEach(i=>i.src=ST[i.dataset.st]||ejSrc(i.dataset.e));
/* ---------- پوسته و راه‌اندازی ---------- */
function refresh(){({today:todayView,feed:feedView,habits:habitsView,stats:statsView,bucket:bucketView,courses:coursesView,garden:gardenView})[view]()}
function show(v){view=v;['today','feed','habits','stats','bucket','courses','garden'].forEach(x=>$('v-'+x).hidden=x!==v);$('backMe').hidden=!SUB[v];document.querySelectorAll('nav [data-v]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===(SUB[v]?'habits':v)));refresh();scrollTo(0,0)}
document.querySelectorAll('nav [data-v]').forEach(b=>b.onclick=()=>show(b.dataset.v));

loadDocs();loadPack();if(!LEGACY)syncGoals();applyTheme();
if(location.hash==='#s')history.replaceState(null,'',location.pathname+location.search);
(function purgeTrash(){const T=docs.get('trash');if(!T)return;const keep=T.items.filter(x=>Date.now()-x.at<TRASH_DAYS*864e5);if(keep.length!==T.items.length)put('trash',{items:keep})})();

/* ایموجی‌ها و عکس‌های هر بخش تازه‌ساخته‌شده */
new MutationObserver(ms=>ms.forEach(m=>{if(m.type==='characterData')return emojify(m.target.parentElement);m.addedNodes.forEach(n=>{emojify(n.nodeType===3?n.parentElement:n);if(n.nodeType===1){if(n.matches('img[data-ph]'))hydrate(n.parentElement);else hydrate(n)}})})).observe(document.body,{childList:true,subtree:true,characterData:true});
emojify(document.body);
show('today');
gate();
showLock();
if(new URLSearchParams(location.search).has('add')){history.replaceState(null,'',location.pathname);if(W.hidden&&$('lock').hidden)openMood(null)}
if(focusDoc().run){awake(true);tickFocus()}
autoBackup();setTimeout(phClean,5000);

/* وقتی اپ بعد از چند ساعت دوباره باز می‌شود، «امروز» را به‌روز کن */
let lastDay=today();document.addEventListener('visibilitychange',()=>{if(document.hidden)return;if(today()!==lastDay){if(cur===lastDay)cur=today();lastDay=today();planAll=false;if(!sheet)refresh();autoBackup()}else if(NATIVE&&view==='stats'&&!sheet)rerender();else tickToday()});
/* وعده‌ی بعدی و «الان» در برنامه با گذشت ساعت جلو می‌روند؛ وسط نوشتن کاری نمی‌کند */
function tickToday(){if(document.hidden||view!=='today'||cur!==today()||sheet||!W.hidden||/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName||''))return;rerender()}
setInterval(tickToday,3e5);
/* PWA */
addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvt=e;if(view==='today'&&!sheet)rerender()});
addEventListener('appinstalled',()=>{installEvt=null;toast('📲 نصب شد. از صفحه‌ی اصلی گوشی بازش کن.');if(view==='today'&&!sheet)rerender()});
if(!NATIVE&&'serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').catch(()=>{});
try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
