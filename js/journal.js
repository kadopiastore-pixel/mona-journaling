/* ---------- دفتر (فید روزها و حال‌ها) ---------- */
const loveDoc=()=>{const l=docs.get('love')||{};return{mem:(l.mem||[]).map(x=>({...x})),conf:(l.conf||[]).map(x=>({...x}))}};
const MEMO=['🌟','🥰','😂','🎬','🎭','🍷','🌕','🚶‍♀️','🎁','📸','🍽️','💌'];let memOpen=false;
function memHtml(){const L=loveDoc(),t=today(),mem=L.mem.slice().sort((a,b)=>a.k<b.k?1:-1),groups=[];mem.forEach(m=>{const g=fmt(m.k,{month:'long',year:'numeric'});let G=groups.find(x=>x[0]===g);if(!G)groups.push(G=[g,[]]);G[1].push(m)});
  return`<div class="wrap"><div class="top"><h1 style="margin:0">📦 جعبه‌ی خاطرات</h1><button class="x" data-close aria-label="بستن">×</button></div>
   <div class="card lovebg" style="margin-top:16px"><div class="memf">${jdate('mD',t,30,0)}<div class="emo">${MEMO.map((e,n)=>`<button data-me="${e}" class="${n===0?'on':''}">${e}</button>`).join('')}</div><textarea class="field" id="mT" placeholder="چه اتفاقی افتاد؟ کجا بودی؟"></textarea><button class="pri" id="memSave">➕ ذخیره‌ی خاطره</button></div></div>
   ${groups.length?groups.map(([g,ms])=>`<div class="sec">${g}</div><div class="mems">${ms.map(m=>`<div class="mem"><span class="me">${m.e}</span><p>${esc(m.t)}</p><small>${fmt(m.k,{day:'numeric',month:'long'})}</small><button class="mx" data-mdel="${m.id}" aria-label="حذف">×</button></div>`).join('')}</div>`).join(''):'<div class="empty">هنوز خاطره‌ای نیست. یک لحظه‌ی خوب این هفته را بنویس تا اولین خاطره‌ات شود.</div>'}</div>`}
function confHtml(){const L=loveDoc();
  return`<div class="wrap"><div class="top"><h1 style="margin:0">🫧 بعد از دلخوری</h1><button class="x" data-close aria-label="بستن">×</button></div>
   <p class="note" style="margin:10px 0 16px">وقتی کمی آرام‌تر شدی، این چند سؤال را مرور کن. لازم نیست همین حالا به همه‌ی آن‌ها پاسخ بدهی. این یادداشت فقط برای خودت است.</p>
   <div class="card">${['۱. دقیقاً چه اتفاقی افتاد؟','۲. در آن لحظه چه احساسی داشتم؟','۳. چه نیازی در من برآورده نشد؟','۴. من در شکل‌گیری این موقعیت چه نقشی داشتم؟','۵. دوست دارم چه چیزی را با او در میان بگذارم؟'].map((l,n)=>`<div class="lab"${n?'':' style="margin-top:0"'}>${l}</div><textarea class="field" id="c${n+1}"></textarea>`).join('')}
   <button class="pri" id="cSave" style="margin-top:16px;width:100%">ذخیره</button></div>
   ${L.conf.length?`<div class="sec">قبلی‌ها</div>${L.conf.slice().reverse().map(c=>`<div class="card rev" style="position:relative"><small>${fmt(c.k,{weekday:'long',day:'numeric',month:'long'})}</small>${['چه شد','احساسم','نیاز برآورده‌نشده','نقش من','حرفم با او'].map((l,n)=>c['f'+(n+1)]?`<p><b>${l}:</b> ${esc(c['f'+(n+1)])}</p>`:'').join('')}<button class="mx" data-cdel="${c.id}" aria-label="حذف">×</button></div>`).join('')}`:''}</div>`}
const loveOn=()=>!(settings().offSec||[]).includes('love');
const openLove=k=>{sheet={kind:'love',page:k};openSheet(k==='mem'?memHtml():confHtml())};
$('sheet').addEventListener('click',ev=>{if(sheet?.kind!=='love')return;const b=ev.target.closest('button');if(!b||b.hasAttribute('data-close'))return;const L=loveDoc(),re=()=>{const y=$('sheet').scrollTop;$('sheet').innerHTML=sheet.page==='mem'?memHtml():confHtml();$('sheet').scrollTop=y};
  if(b.dataset.me){b.parentElement.querySelectorAll('[data-me]').forEach(x=>x.classList.toggle('on',x===b));return}
  if(b.id==='memSave'){const t=$('mT').value.trim();if(!t)return toast('یک جمله درباره‌ی این خاطره بنویس.');const e=($('sheet').querySelector('[data-me].on')||{}).dataset?.me||'🌟';L.mem.push({id:Date.now().toString(36),k:$('mD').value||today(),e,t});put('love',L);toast('📦 خاطره ذخیره شد.');return re()}
  if(b.dataset.mdel){if(!delOk())return;{const x=L.mem.find(x=>x.id===b.dataset.mdel);if(x)toTrash('mem','📦 '+x.t,x)}L.mem=L.mem.filter(x=>x.id!==b.dataset.mdel);put('love',L);return re()}
  if(b.id==='cSave'){const f={};[1,2,3,4,5].forEach(n=>f['f'+n]=$('c'+n).value.trim());if(!Object.values(f).some(Boolean))return;L.conf.push({id:Date.now().toString(36),k:today(),...f});put('love',L);toast('🫧 ذخیره شد.');return re()}
  if(b.dataset.cdel){if(!delOk())return;{const x=L.conf.find(x=>x.id===b.dataset.cdel);if(x)toTrash('conf','🫧 '+(x.f1||'یادداشت بعد از دلخوری').slice(0,40),x)}L.conf=L.conf.filter(x=>x.id!==b.dataset.cdel);put('love',L);return re()}});
$('v-today').addEventListener('change',e=>{if(e.target.id==='m369'){setSettings({m369:e.target.value.trim()});toast('✨ جمله ذخیره شد.');rerender()}});
$('v-feed').addEventListener('click',ev=>{const b=ev.target.closest('[data-love]');if(b)openLove(b.dataset.love)});
let delArm=0;const delOk=()=>{if(Date.now()-delArm<2500)return true;delArm=Date.now();toast('برای حذف، یک بار دیگر انتخاب کن. تا ۳۰ روز از «آمار ← تنظیمات ← سطل بازیافت» قابل برگشت است.');return false};
let fMode='list',fQ='',fF='all',fH='',fcOff=0;
function dayText(k,l){const d=dayDoc(k);return[...jrOf(k).map(j=>jrMeta(j).l+' '+jrText(j)),d.intent,d.good,d.mind,d.learn,d.tomorrow,d.note,d.lgood,d.lbad,...d.grat,...d.tasks.map(x=>x.t),hasSleep(d.sleep)?sleepLine(d.sleep):'',...l.map(e=>(e.note||'')+' '+(e.emo||[]).join(' ')+' '+(e.acts||[]).map(a=>actLabel(a)).join(' '))].filter(Boolean).join(' ')}
const avgMood=l=>l.length?l.reduce((a,e)=>a+e.mood,0)/l.length:0;
function feedDays(){const byDay=new Map();entries().forEach(e=>{const k=kOf(e.ts);if(!byDay.has(k))byDay.set(k,[]);byDay.get(k).push(e)});
  [...docs.keys()].filter(id=>id.startsWith('d-')).forEach(id=>{const k=id.slice(2);if(hasPage(dayDoc(k))&&!byDay.has(k))byDay.set(k,[])});
  jrs().forEach(j=>{if(!byDay.has(j.k))byDay.set(j.k,[])});
  return[...byDay].sort((a,b)=>a[0]<b[0]?1:-1)}
const norm=x=>(x||'').replace(/[ي]/g,'ی').replace(/[ك]/g,'ک').replace(/‌/g,' ').toLowerCase();
/* فیلتر و جست‌وجوی دفتر؛ فهرست و خروجی هر دو از همین استفاده می‌کنند */
function feedOk([k,l]){const d=dayDoc(k),m=avgMood(l),q=norm(fQ.trim());
    if(fF==='good'&&!(m>=4))return false;if(fF==='bad'&&!(m&&m<=2))return false;
    if(fF==='note'&&!(d.note||d.good||d.mind||d.learn||d.tomorrow||l.some(e=>e.note)||jrOf(k).length))return false;
    if(fF==='sleep'&&!hasSleep(d.sleep))return false;if(fF==='love'&&!(d.lmood||d.lgood||d.lbad))return false;
    if(fF==='photo'&&!l.some(e=>e.photo)&&!jrOf(k).some(j=>j.photo))return false;
    if(fH&&!actsOn(k).has(fH))return false;
    return!q||norm(dayText(k,l)).includes(q)}
let fN=15;
function feedList(){const q=norm(fQ.trim()),days=feedDays().filter(feedOk);
  let mem='';if(q){const L=loveDoc(),mm=L.mem.filter(x=>norm(x.t).includes(q)),cc=L.conf.filter(x=>norm(Object.values(x).join(' ')).includes(q));
    if(mm.length||cc.length)mem=`<div class="sec">نتیجه در خاطره‌ها و یادداشت‌ها</div>${mm.map(x=>`<button class="card hit" data-love="mem"><span>${x.e}</span><div><b>${esc(x.t)}</b><small>📦 جعبه‌ی خاطرات · ${fmt(x.k,{day:'numeric',month:'long'})}</small></div></button>`).join('')}${cc.map(x=>`<button class="card hit" data-love="conf"><span>🫧</span><div><b>${esc((x.f1||x.f2||'').slice(0,80))}</b><small>بعد از دلخوری · ${fmt(x.k,{day:'numeric',month:'long'})}</small></div></button>`).join('')}`}
  const filtered=q||fF!=='all'||fH;
  return `${filtered?`<p class="note" style="margin:0 0 12px">${fa(days.length)} روز پیدا شد${q?` برای «${esc(fQ.trim())}»`:''}.</p>`:''}${mem}
   ${days.length?days.slice(0,fN).map(([k,l])=>dayCard(k,l)).join('')+(days.length>fN?`<button class="btn full" id="fMore">نمایش ${fa(Math.min(15,days.length-fN))} روز قبل‌تر</button>`:''):(filtered?'<div class="card empty">با این جست‌وجو یا فیلتر چیزی پیدا نشد.</div>':'<div class="card empty">📖<br>هر چه در «امروز» ثبت کنی یا اینجا بنویسی، روزبه‌روز در دفترت می‌نشیند.<br><br><button class="btn" data-act="write">✍️ اولین نوشته</button></div>')}`}
function feedCal(){const t=today(),skyOn=!(settings().offSec||[]).includes('sky');let f=shift(t,-(pDay(t)-1));for(let i=0;i<fcOff;i++){const pv=shift(f,-1);f=shift(pv,-(pDay(pv)-1))}
  const days=[];let k=f;do{days.push(k);k=shift(k,1)}while(pDay(k)!==1);
    const lead=wdOf(f),cells=[];for(let i=0;i<lead;i++)cells.push('<span></span>');
  days.forEach(k=>{const l=entriesOf(k),d=dayDoc(k),m=Math.round(avgMood(l)),pg=hasPage(d)||jrOf(k).length;
    cells.push(`<button class="cd ${k===t?'today':''} ${k>t?'fut':''}" ${k>t?'disabled':''} data-page="${k}" aria-label="${fmt(k,{weekday:'long',day:'numeric',month:'long'})}${m?' · '+MOODS[m][0]:''}"><b>${fa(pDay(k))}</b>${m?`<i style="background:var(${MOODS[m][1]})"></i>`:'<i class="no"></i>'}<small>${skyOn&&scorpio(k)?'🦂':''}${pg?'📝':''}${d.lmood?'💞':''}</small></button>`)});
  const logged=days.filter(k=>entriesOf(k).length||hasPage(dayDoc(k))||jrOf(k).length).length;
  return`<div class="card"><div class="daynav" style="position:static;margin:0 0 12px;padding:0;background:none;backdrop-filter:none"><button class="rnd" id="fcNext" aria-label="ماه بعد" ${fcOff===0?'disabled':''}>›</button><div><b>${fmt(f,{month:'long',year:'numeric'})}</b><small>${fa(logged)} روز ثبت‌شده از ${fa(days.length)} روز</small></div><button class="rnd" id="fcPrev" aria-label="ماه قبل">‹</button></div>
   <div class="calg">${['ش','ی','د','س','چ','پ','ج'].map(x=>`<span class="cw">${x}</span>`).join('')}${cells.join('')}</div>
   <div class="calk">${[5,4,3,2,1].map(n=>`<span><i style="background:var(${MOODS[n][1]})"></i>${MOODS[n][0]}</span>`).join('')}<span>📝 یادداشت</span>${loveOn()?'<span>💞 بین ما</span>':''}</div></div>`}
function feedView(){
  const all=feedDays(),L=loveDoc(),st=pageStreak();
  const habs=routines().flatMap(([,,items])=>items).concat(WEEKLY.map(([h,e,l])=>[h,e,l]));
  $('v-feed').innerHTML=`<div class="top"><h1>📖 دفتر من</h1><div style="display:flex;gap:6px"><button class="btn sm" id="pdfOut" aria-label="خروجی PDF از روزهای نمایش‌داده‌شده">📄 PDF</button><button class="btn sm" id="copyAll" aria-label="کپی متن همه‌ی روزها">📋 کپی</button></div></div>
  <div class="quickrow"><button data-act="mood">😊<span>الان چه حسی داری؟</span></button><button data-act="write">✍️<span>بنویس</span></button></div>
  <div class="pills"><span>🔥 <b>${fa(st)}</b> روز پشت سر هم</span><span>📅 <b>${fa(all.length)}</b> روز ثبت‌شده</span></div>
  <div class="tiles"><button class="tile lovebg" data-love="mem"><span class="ti">📦</span><b>جعبه‌ی خاطرات</b><small>${L.mem.length?fa(L.mem.length)+' خاطره':'لحظه‌هایی که می‌مانند'}</small></button>${loveOn()||L.conf.length?`<button class="tile" data-love="conf"><span class="ti">🫧</span><b>بعد از دلخوری</b><small>${L.conf.length?fa(L.conf.length)+' یادداشت':'وقتی آرام‌تر شدی'}</small></button>`:`<button class="tile" data-act="dates"><span class="ti">📌</span><b>روزهای مهم</b><small>${importants().length?fa(importants().length)+' روز':'تولد، سفر، امتحان'}</small></button>`}</div>
  <div class="btabs fm" role="tablist" style="grid-template-columns:1fr 1fr;margin-top:8px"><button role="tab" class="${fMode==='list'?'on':''}" aria-selected="${fMode==='list'}" data-fm="list">📜 فهرست روزها</button><button role="tab" class="${fMode==='cal'?'on':''}" aria-selected="${fMode==='cal'}" data-fm="cal">🗓️ تقویم</button></div>
  ${fMode==='cal'?feedCal():`<div class="card fbar"><input class="field" id="fSearch" type="search" placeholder="🔎 جست‌وجو در نوشته‌ها و خاطره‌ها" value="${esc(fQ)}">
   <div class="fchips">${[['all','همه'],['good','😊 حال خوب'],['bad','😞 حال سخت'],['note','📝 یادداشت‌دار'],['photo','📷 عکس‌دار'],['sleep','😴 خواب'],...(loveOn()?[['love','💞 بین ما']]:[])].map(([k,l])=>`<button class="${fF===k?'on':''}" data-ff="${k}">${l}</button>`).join('')}</div>
   <select class="field" id="fHab" style="margin-top:8px"><option value="">فیلتر بر اساس عادت: همه</option>${habs.map(([h,e,l])=>`<option value="${h}" ${fH===h?'selected':''}>${e} ${esc(l)}</option>`).join('')}</select></div>
  <div id="fRes">${feedList()}</div>`}`;
}
function exportPdf(){const q=norm(fQ.trim()),all=feedDays().filter(feedOk).reverse(),ttl=myName()?'دفتر '+esc(myName()):'دفتر من';
  if(!all.length)return toast('روزی برای خروجی نیست.');
  const r=(t,v)=>v?`<p><b>${t}:</b> ${esc(v)}</p>`:'';
  const body=all.map(([k,l])=>{const d=dayDoc(k);return`<section><h2>${fmt(k,{weekday:'long',day:'numeric',month:'long',year:'numeric'})}</h2>
    ${hasSleep(d.sleep)?r('😴 خواب',sleepLine(d.sleep)):''}${l.slice().reverse().map(e=>r(`${MOODS[e.mood][2]} ${MOODS[e.mood][0]} · ${timeOf(e.ts)}`,[(e.emo||[]).join('، '),(e.acts||[]).map(a=>actLabel(a)).join('، '),e.note].filter(Boolean).join(' — ')||' ')).join('')}
    ${r('🎯 نیت',d.intent)}${r('✅ کارهای مهم',d.tasks.filter(x=>x.t).map(x=>(x.d?'✓ ':'○ ')+x.t).join('، '))}${r('🙏 شکرگزاری',d.grat.filter(Boolean).join('، '))}
    ${r('🌟 لحظه‌ی خوب',d.good)}${r('💭 ذهنم درگیر بود',d.mind)}${r('📚 یاد گرفتم',d.learn)}${r('🚀 برای فردا',d.tomorrow)}${r('📝 یادداشت',d.note)}${r('💞 بین ما (خوب)',d.lgood)}${r('🌧️ بین ما (بهتر شود)',d.lbad)}${jrOf(k).map(j=>r(jrMeta(j).e+' '+esc(jrMeta(j).l),jrText(j))).join('')}</section>`}).join('');
  const html=`<!doctype html><html lang="fa" dir="rtl"><head><meta charset="utf-8"><title>${ttl}</title><style>@page{size:A4;margin:16mm}body{font-family:Vazirmatn,Tahoma,sans-serif;color:#1c2440;line-height:1.9;font-size:11.5pt}h1{font-size:20pt;margin:0 0 4px}.sub{color:#6b7290;margin:0 0 18px}section{break-inside:avoid;border-top:1px solid #e8eaf1;padding:10px 0}h2{font-size:13pt;margin:0 0 4px}p{margin:2px 0}b{color:#4b5470}</style></head><body><h1>📖 ${ttl}</h1><p class="sub">${fa(all.length)} روز · از ${fmt(all[0][0],{day:'numeric',month:'long',year:'numeric'})} تا ${fmt(all[all.length-1][0],{day:'numeric',month:'long',year:'numeric'})}${q||fF!=='all'||fH?' · فقط روزهای فیلترشده':''}</p>${body}</body></html>`;
  const name='journal-'+today()+'.html';
  if(NATIVE){if(NATIVE.saveFile(name,html))toast('📄 در پوشه‌ی Download/Ruznegar ذخیره شد. بازش کن و از «چاپ ← ذخیره به‌صورت PDF» استفاده کن.');else toast('ذخیره‌ی فایل انجام نشد. دوباره امتحان کن.');return}
  const f=document.createElement('iframe');f.style.cssText='position:fixed;width:0;height:0;border:0;left:0;top:0';document.body.appendChild(f);f.contentDocument.open();f.contentDocument.write(html);f.contentDocument.close();
  setTimeout(()=>{try{f.contentWindow.focus();f.contentWindow.print()}catch(e){toast('چاپ در این مرورگر ممکن نشد.')}setTimeout(()=>f.remove(),2000)},400)}
$('v-feed').addEventListener('input',ev=>{if(ev.target.id==='fSearch'){fQ=ev.target.value;fN=15;$('fRes').innerHTML=feedList()}});
$('v-feed').addEventListener('change',ev=>{if(ev.target.id==='fHab'){fH=ev.target.value;fN=15;$('fRes').innerHTML=feedList()}});
$('v-feed').addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;
  if(b.id==='pdfOut')return exportPdf();if(b.id==='fMore'){fN+=15;$('fRes').innerHTML=feedList();return}
  if(b.dataset.fm){fMode=b.dataset.fm;return feedView()}
  if(b.dataset.ff){fF=b.dataset.ff;fN=15;b.parentElement.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));$('fRes').innerHTML=feedList();return}
  if(b.id==='fcPrev'){fcOff++;return feedView()}if(b.id==='fcNext'&&fcOff>0){fcOff--;return feedView()}});
const hasPage=d=>!!(d.intent||d.grat.some(Boolean)||d.good||d.mind||d.learn||d.tomorrow||d.note||d.tasks.some(t=>t.t)||hasSleep(d.sleep)||d.lgood||d.lbad||d.lmood||Object.keys(d.tr||{}).length);
const sleepLine=s=>{const p=[];if(s.bed&&s.wake)p.push(faT(s.bed)+' تا '+faT(s.wake)+' ('+durTxt(sleepDur(s))+')');if(s.q)p.push(SLEEPQ[s.q][1]+' '+SLEEPQ[s.q][0]);if(s.f.length)p.push(s.f.map(f=>(SFACT.find(x=>x[0]===f)||[,f])[1]).join('، '));return p.join(' · ')};
function dayCard(k,l){const d=dayDoc(k),t=today(),lab=k===t?'امروز':k===shift(t,-1)?'دیروز':fmt(k,{weekday:'long'}),row=(e,ti,v)=>v?`<div class="dr"><span class="di">${e}</span><div><small>${ti}</small><p>${esc(v)}</p></div></div>`:'';
  const ms=l.slice().reverse(),T=TRACKERS.concat(settings().ownTrack||[]),trs=Object.entries(d.tr).map(([a,v])=>{const x=T.find(y=>y.k===a);return x?`${x.e} ${x.l} ${fa(v)}${x.ty==='scale'?' از ۵':' '+x.u}`:''}).filter(Boolean).join(' · ');
  return`<div class="card dayc"><div class="dh"><div><b>${lab}</b><small>${fmt(k,{day:'numeric',month:'long',year:'numeric'})}</small></div><div class="dfaces">${ms.map(e=>`<button class="dface" data-e="${e.id}" aria-label="${MOODS[e.mood][0]} ${timeOf(e.ts)}">${face(e.mood,30)}</button>`).join('')}</div></div>
   ${hasSleep(d.sleep)?row('😴','خواب',sleepLine(d.sleep)):''}
   ${row('📏','ردیاب‌ها',trs)}${row('🎯','نیت',d.intent)}${row('✅','کارهای مهم',d.tasks.filter(x=>x.t).map(x=>(x.d?'✓ ':'○ ')+x.t).join('، '))}${row('🙏','شکرگزاری',d.grat.filter(Boolean).join('، '))}
   ${row('🌟','لحظه‌ی خوب',d.good)}${row('💭','ذهنم درگیر بود',d.mind)}${row('📚','یاد گرفتم',d.learn)}${row('🚀','برای فردا',d.tomorrow)}${row('📝','یادداشت',d.note)}
   ${d.lmood||d.lgood||d.lbad?`<div class="dl lovebg">${d.lmood?`<span class="dlm">${LM[d.lmood-1]}</span>`:''}<div><small style="color:#be185d;font-weight:700;font-size:12px">💞 بین ما</small>${d.lgood?`<p>🌟 ${esc(d.lgood)}</p>`:''}${d.lbad?`<p>🌧️ ${esc(d.lbad)}</p>`:''}</div></div>`:''}
   ${jrOf(k).map(jrCard).join('')}
   ${ms.filter(e=>e.note||e.acts?.length||e.emo?.length||e.photo).map(e=>`<button class="dm" data-e="${e.id}">${face(e.mood,26)}<div><small>${MOODS[e.mood][0]}${e.emo?.length?' · '+esc(e.emo.join('، ')):''} · ${timeOf(e.ts)}</small>${e.acts?.length?`<div class="tags">${e.acts.map(a=>`<span class="tag">${esc(actLabel(a))}</span>`).join('')}</div>`:''}${e.note?`<p>${esc(e.note)}</p>`:''}${phTag(e.photo)}</div></button>`).join('')}
   ${hasPage(d)?`<button class="dopen" data-page="${k}">باز کردن این روز ‹</button>`:''}</div>`}
function pageStreak(){const has=k=>hasPage(dayDoc(k))||entriesOf(k).length||jrOf(k).length;let k=today(),n=0;if(!has(k))k=shift(k,-1);while(has(k)&&n<1000){n++;k=shift(k,-1)}return n}
async function copyText(txt){try{await navigator.clipboard.writeText(txt);return true}catch(e){try{const ta=document.createElement('textarea');ta.value=txt;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();const ok=document.execCommand('copy');ta.remove();return ok}catch(_){return false}}}
$('v-feed').addEventListener('click',async ev=>{const p=ev.target.closest('[data-page]');if(p){cur=p.dataset.page;show('today');return}
  if(ev.target.closest('#copyAll')){const txt=allText();
    toast(await copyText(txt)?'📋 متن همه‌ی روزها کپی شد':'کپی نشد')}});
function allText(){return feedDays().map(x=>x[0]).sort().map(k=>{const d=dayDoc(k);return[fmt(k,{weekday:'long',day:'numeric',month:'long',year:'numeric'}),hasSleep(d.sleep)&&'خواب: '+sleepLine(d.sleep),d.intent&&'نیت: '+d.intent,d.tasks.some(t=>t.t)&&'کارهای مهم: '+d.tasks.filter(t=>t.t).map(t=>(t.d?'✓ ':'○ ')+t.t).join('، '),d.grat.some(Boolean)&&'شکرگزاری: '+d.grat.filter(Boolean).join('، '),d.good&&'بهترین لحظه: '+d.good,d.learn&&'یاد گرفتم: '+d.learn,d.tomorrow&&'برای فردا: '+d.tomorrow,d.note&&'یادداشت: '+d.note,...jrOf(k).map(j=>jrMeta(j).l+': '+jrText(j)),...entriesOf(k).slice().reverse().map(e=>'حال '+timeOf(e.ts)+': '+MOODS[e.mood][2]+' '+MOODS[e.mood][0]+(e.acts?.length?' — '+e.acts.map(actLabel).join('، '):'')+(e.emo?.length?' — '+e.emo.join('، '):'')+(e.note?' — '+e.note:''))].filter(Boolean).join('\n')}).join('\n\n———\n\n')}
function actLabel(a){const m=habitMeta();if(m[a])return m[a].e+' '+m[a].l;if(DERIVED[a])return DERIVED[a];const n=NEG.concat(OTHER).find(x=>x[0]===a);if(n)return n[1];const c=(settings().custom||[]).find(x=>x.k===a);return c?c.l:a}
const entryCard=e=>`<button class="entry" data-e="${e.id}">${face(e.mood,52)}<div><div class="mt" style="color:var(${MOODS[e.mood][1]})">${MOODS[e.mood][0]}<span>${e.id.startsWith('en-am-')?'حال صبح · ':''}${timeOf(e.ts)}</span></div>${e.acts?.length?`<div class="tags">${e.acts.map(a=>`<span class="tag">${esc(actLabel(a))}</span>`).join('')}</div>`:''}${(e.grat||[]).filter(Boolean).length?`<p class="note">🙏 ${esc(e.grat.filter(Boolean).join('، '))}</p>`:''}${e.note?`<p class="note">${esc(e.note)}</p>`:''}${phTag(e.photo)}</div></button>`;
document.addEventListener('click',ev=>{const e=ev.target.closest('[data-e]');if(e&&!$('sheet').contains(e))openMood(e.dataset.e)});

/* ---------- ثبت حال ---------- */
const emoBox=()=>sheet.mood?`<div class="lab">دقیق‌ترش؟ هر چند تا که می‌خواهی</div><div class="acts">${[...new Set(EMO[sheet.mood].concat([...sheet.emo]))].map(x=>`<button class="act ${sheet.emo.has(x)?'on':''}" data-emw="${esc(x)}" aria-pressed="${sheet.emo.has(x)}">${esc(x)}</button>`).join('')}</div>`:'';
function openMood(id){
  const e=id?docs.get(id):null,off=new Date().getTimezoneOffset()*6e4,isAm=!!id&&id.startsWith('en-am-');
  sheet={kind:'mood',id:id||null,mood:e?e.mood:0,emo:new Set(e?.emo||[]),photo:e?.photo||'',acts:new Set(e?.acts||[]),grat:[0,1,2].map(i=>e?.grat?.[i]||'')};
  const ts=e?e.ts:Date.now(),custom=settings().custom||[];
  const groups=routines().map(([c,em,a])=>[em+' '+CAT[c][0],a.filter(x=>!HARD.has(x[0])).map(([k,e,l])=>[k,e+' '+l])]).concat([...(WEEKLY.length?[["🗓️ برنامه‌ی هفتگی",WEEKLY.map(([k,e,l])=>[k,e+' '+l])]]:[]),["💛 آدم‌ها و لحظه‌ها",OTHER.concat(custom.map(c=>[c.k,c.l]))],["⚠️ عادت‌هایی که می‌خواهم کمشان کنم",NEG.map(x=>[x[0],x[1],1])]]);
  openSheet(`<div class="wrap"><div class="top"><h1 style="margin:0">${isAm?'حال صبح':id?'ویرایش حال':'الان چه احساسی داری؟'}</h1><button class="x" data-close aria-label="بستن">×</button></div>
  <div class="moods ${sheet.mood?'picked':''}" id="mRow">${[5,4,3,2,1].map(n=>`<button class="mood ${sheet.mood===n?'on':''}" data-m="${n}" aria-pressed="${sheet.mood===n}">${face(n,54)}${MOODS[n][0]}</button>`).join('')}</div>
  <div id="emoBox">${emoBox()}</div>
  <textarea class="field" id="snote" style="margin-top:14px" aria-label="یادداشت" placeholder="چه اتفاقی افتاد و چه احساسی داشتی؟ (اختیاری)">${esc(e?.note||'')}</textarea>
  ${phField(sheet.photo)}
  <details class="more" ${e&&(e.acts?.length||(e.grat||[]).some(Boolean))?'open':''}><summary>بیشتر: زمان، کارها و آدم‌ها، شکرگزاری</summary>
  ${isAm?'':`<div class="lab">زمان</div><input class="field" type="datetime-local" id="sts" value="${new Date(ts-off).toISOString().slice(0,16)}" aria-label="زمان">`}
  <p class="note" style="margin:16px 0 0">کارهایی که اینجا انتخاب می‌کنی، در «عادت‌ها» هم ثبت می‌شوند.</p>
  ${groups.filter(g=>g[1].length).map(([g,a])=>`<div class="grp"><h3>${g}</h3><div class="acts" ${g.startsWith('💛')?'id="actOther"':''}>${a.map(([k,l,n])=>`<button class="act ${n?'neg':''} ${sheet.acts.has(k)?'on':''}" data-a="${k}">${esc(l)}</button>`).join('')}</div></div>`).join('')}
  <div class="inline"><input class="field" id="newAct" aria-label="فعالیت تازه" placeholder="فعالیت تازه؛ مثلاً 🎨 نقاشی"><button class="btn" id="addAct">افزودن</button></div>
  <div class="grp"><h3>🙏 شکرگزاری</h3>${sheet.grat.map((g,n)=>`<input class="field" style="margin-top:6px" data-g="${n}" value="${esc(g)}" aria-label="شکرگزاری ${fa(n+1)}" placeholder="${fa(n+1)}. امروز بابت این قدردانم…">`).join('')}</div></details>
  </div><div class="save"><div>${id?'<button class="delb" id="mDel">🗑️ حذف</button>':''}<button class="pri" id="mSave" ${sheet.mood?'':'disabled'}>${sheet.mood?'ذخیره':'برای ذخیره، اول حالت را انتخاب کن'}</button></div></div>`);
}
$('sheet').addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b||!sheet)return;
  if(b.hasAttribute('data-close'))return closeSheet();
  if(sheet.kind==='item'){
    if(b.dataset.emo){sheet.x.e=b.dataset.emo;$('iEv').textContent=b.dataset.emo;return}
    if(b.dataset.cat){sheet.x.c=b.dataset.cat;$('sheet').querySelectorAll('[data-cat]').forEach(z=>z.classList.toggle('on',z===b));return}
    if(b.id==='iSave')return applyItem(false);if(b.id==='iDel')return applyItem(true);return}
  if(sheet.kind==='bucket')return bucketClick(b);
  if(sheet.kind==='habit')return habitClick(b);
  if(b.dataset.emw){const x=b.dataset.emw;sheet.emo.has(x)?sheet.emo.delete(x):sheet.emo.add(x);b.classList.toggle('on');b.setAttribute('aria-pressed',sheet.emo.has(x));return}
  if(b.dataset.m){sheet.mood=+b.dataset.m;$('emoBox').innerHTML=emoBox();$('mRow').classList.add('picked');$('sheet').querySelectorAll('.mood').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});const s=$('mSave');s.disabled=false;s.textContent='ذخیره';return}
  if(b.dataset.a){const a=b.dataset.a;sheet.acts.has(a)?sheet.acts.delete(a):sheet.acts.add(a);b.classList.toggle('on');return}
  if(b.id==='addAct'){const l=$('newAct').value.trim();if(!l)return;const c=(settings().custom||[]).slice(),k=uidNew('c');c.push({k,l});setSettings({custom:c});sheet.acts.add(k);
    const nb=document.createElement('button');nb.className='act on';nb.dataset.a=k;nb.textContent=l;$('actOther').appendChild(nb);$('newAct').value='';toast('اضافه شد.');return}
  if(b.id==='mDel'){const v=docs.get(sheet.id);if(v)toTrash('entry','حال '+(MOODS[v.mood]||['',''])[0]+' · '+fmt(kOf(v.ts),{day:'numeric',month:'long'}),{id:sheet.id,v});put(sheet.id,null);closeSheet();refresh();toast('حذف شد');return}
  if(b.id==='mSave'){const old=sheet.id?docs.get(sheet.id):null,inp=$('sts'),v=inp?inp.value:'';let ts=old?old.ts:Date.now();if(v){const t=new Date(v).getTime();if(!isNaN(t))ts=t}
    const id=sheet.id||'en-'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
    const ok=put(id,{ts,mood:sheet.mood,...(sheet.emo.size?{emo:[...sheet.emo]}:{}),...(sheet.photo?{photo:sheet.photo}:{}),acts:[...sheet.acts],note:$('snote').value.trim(),grat:sheet.grat.map(s=>s.trim())});if(!ok)return;closeSheet();refresh();toast('ذخیره شد 💛')}});
$('sheet').addEventListener('input',ev=>{if(sheet?.kind==='mood'&&ev.target.dataset.g)sheet.grat[+ev.target.dataset.g]=ev.target.value});
