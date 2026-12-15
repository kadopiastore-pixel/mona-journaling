/* امکانات تکمیلی: عکس، ژورنال راهنمادار، سؤال روز، خاطره‌ی همین روز، ردیاب‌ها، روزهای مهم، ابزارها */

/* ---------- عکس‌ها (IndexedDB؛ جدا از متن‌ها تا حافظه‌ی متن پر نشود) ---------- */
let phDB=null;
const phOpen=()=>phDB||(phDB=new Promise((ok,no)=>{const r=indexedDB.open('ruznegar',1);r.onupgradeneeded=()=>r.result.createObjectStore('ph');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)}));
const phTx=async(mode,fn)=>{const d=await phOpen();return new Promise((ok,no)=>{const t=d.transaction('ph',mode),q=fn(t.objectStore('ph'));t.oncomplete=()=>ok(q&&q.result);t.onerror=t.onabort=()=>no(t.error)})};
const phPut=(id,u)=>phTx('readwrite',s=>s.put(u,id)),phGet=id=>phTx('readonly',s=>s.get(id)),phDel=id=>phTx('readwrite',s=>s.delete(id)),phKeys=()=>phTx('readonly',s=>s.getAllKeys());
const okPhoto=u=>typeof u==='string'&&/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(u);
async function shrink(file){const url=URL.createObjectURL(file);try{const im=new Image();im.src=url;await im.decode();const k=Math.min(1,1280/Math.max(im.width,im.height)),c=document.createElement('canvas');
  c.width=Math.max(1,Math.round(im.width*k));c.height=Math.max(1,Math.round(im.height*k));c.getContext('2d').drawImage(im,0,0,c.width,c.height);return c.toDataURL('image/jpeg',.8)}finally{URL.revokeObjectURL(url)}}
const phTag=id=>id?`<img class="ph" data-ph="${id}" alt="عکس این یادداشت">`:'';
const hydrate=root=>{if(root.querySelectorAll)root.querySelectorAll('img[data-ph]:not([src])').forEach(async im=>{try{const u=await phGet(im.dataset.ph);if(okPhoto(u))im.src=u;else im.remove()}catch(e){im.remove()}})};
const phField=id=>`<div class="phf" id="phBox">${id?phTag(id)+'<button class="btn sm" id="phDel">حذف عکس</button>':'<button class="btn sm" id="phAdd">📷 افزودن عکس</button>'}</div>`;
/* عکسی که به هیچ یادداشتی (حتی در سطل بازیافت) وصل نیست پاک می‌شود */
async function phClean(){if(sheet||!docs.size)return;try{const all=JSON.stringify([...docs]);for(const id of await phKeys())if(!all.includes('"'+id+'"'))await phDel(id)}catch(e){}}
$('photoFile').addEventListener('change',async ev=>{const f=ev.target.files[0];ev.target.value='';if(!f||!sheet)return;const s=sheet;
  try{const u=await shrink(f),id='ph'+uidNew();await phPut(id,u);if(sheet!==s)return;s.photo=id;$('phBox').outerHTML=phField(id)}catch(e){toast('این عکس باز نشد. یک عکس JPG یا PNG انتخاب کن.')}});
$('sheet').addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b||!sheet)return;if(b.id==='phAdd')$('photoFile').click();if(b.id==='phDel'){sheet.photo='';$('phBox').outerHTML=phField('')}});

/* ---------- ژورنال راهنمادار ---------- */
const jrs=()=>[...docs].filter(([id])=>id.startsWith('jr-')).map(([id,v])=>({id,...v})).sort((a,b)=>b.ts-a.ts);
const jrOf=k=>jrs().filter(j=>j.k===k);
const jrMeta=j=>j.kind==='prompt'?{e:'💭',l:j.q||'سؤال روز'}:JOURNALS.find(x=>x.k===j.kind)||JOURNALS[0];
const jrText=j=>(j.a||[]).filter(Boolean).join(' · ');
const jrCard=j=>{const m=jrMeta(j),t=jrText(j);return`<button class="dm" data-jr="${j.id}"><span>${m.e}</span><div><small>${esc(m.l)} · ${timeOf(j.ts)}</small>${t?`<p>${esc(t.slice(0,220))}${t.length>220?'…':''}</p>`:''}${phTag(j.photo)}</div></button>`};
function openWrite(){sheet={kind:'write'};openSheet(`<div class="wrap"><div class="top"><h1 style="margin:0">✍️ چی بنویسیم؟</h1><button class="x" data-close aria-label="بستن">×</button></div>
  <p class="note" style="margin:10px 0 16px">لازم نیست همه‌ی سؤال‌ها را جواب بدهی. هر چه بنویسی در «دفتر» می‌ماند.</p>
  <button class="card hit" data-jk="prompt"><span>💭</span><div><b>${esc(promptOf(today()))}</b><small>سؤال امروز</small></div></button>
  ${JOURNALS.map(j=>`<button class="card hit" data-jk="${j.k}"><span>${j.e}</span><div><b>${j.l}</b><small>${j.d}</small></div></button>`).join('')}</div>`)}
function openJr(kind,id,k){const j=id?docs.get(id):null;kind=j?j.kind:kind;const day=j?j.k:k||today(),m=kind==='prompt'?{e:'💭',l:'سؤال روز',q:[j?.q||promptOf(day)]}:JOURNALS.find(x=>x.k===kind)||JOURNALS[0];
  sheet={kind:'jr',id:id||null,jk:kind,q:m.q,k:day,photo:j?.photo||''};
  openSheet(`<div class="wrap"><div class="top"><h1 style="margin:0">${m.e} ${m.l}</h1><button class="x" data-close aria-label="بستن">×</button></div>
   <p class="note" style="margin:8px 0 0">${fmt(day,{weekday:'long',day:'numeric',month:'long'})}</p>
   ${m.q.map((q,n)=>`${q?`<div class="q" style="margin-top:18px">${esc(q)}</div>`:'<div style="height:12px"></div>'}<textarea class="field ${m.q.length===1?'tall':''}" data-ja="${n}" aria-label="${esc(q||m.l)}" placeholder="اینجا بنویس…">${esc(j?.a?.[n]||'')}</textarea>`).join('')}
   ${phField(sheet.photo)}</div><div class="save"><div>${id?'<button class="delb" id="jDel">🗑️ حذف</button>':''}<button class="pri" id="jSave">ذخیره</button></div></div>`)}
$('sheet').addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b||!sheet)return;
  if(b.dataset.jk)return openJr(b.dataset.jk);
  if(sheet.kind!=='jr')return;
  if(b.id==='jSave'){const a=[...$('sheet').querySelectorAll('[data-ja]')].map(x=>x.value.trim());if(!a.some(Boolean)&&!sheet.photo)return toast('اول چند کلمه بنویس.');const old=sheet.id?docs.get(sheet.id):null;
    const ok=put(sheet.id||'jr-'+uidNew(),{ts:old?old.ts:(sheet.k===today()?Date.now():dateOf(sheet.k).setHours(20)),k:sheet.k,kind:sheet.jk,a,...(sheet.jk==='prompt'?{q:sheet.q[0]}:{}),...(sheet.photo?{photo:sheet.photo}:{})});
    if(!ok)return;closeSheet();refresh();toast('✍️ در دفترت ذخیره شد.')}
  if(b.id==='jDel'){const v=docs.get(sheet.id);if(v)toTrash('jr',jrMeta(v).e+' '+(jrText(v)||jrMeta(v).l).slice(0,40),{id:sheet.id,v});put(sheet.id,null);closeSheet();refresh();toast('حذف شد؛ تا ۳۰ روز در سطل بازیافت می‌ماند.')}});

/* ---------- سؤال روز و «همین روز در گذشته» ---------- */
const promptOf=k=>PROMPTS[((Math.round((dateOf(k)-START)/864e5)%PROMPTS.length)+PROMPTS.length)%PROMPTS.length];
function promptCard(k){if(k>today())return'';const j=jrOf(k).find(x=>x.kind==='prompt');
  return`<div class="card sec-prompt"><h2>💭 سؤال ${k===today()?'امروز':'این روز'}</h2><p class="pq">${esc(j?.q||promptOf(k))}</p>${j?`<button class="btn sm" data-jr="${j.id}">✓ نوشته‌ای؛ دیدن جواب</button>`:`<button class="btn sm" data-jnew="${k}">✍️ جواب دادن</button>`}</div>`}
/* همان روزِ ماه شمسی، در ماه یا سال قبل */
function sameDay(y,m,day){const d=new Date(y+621,2,21+(m<=7?(m-1)*31:186+(m-7)*30)+day-1-3);for(let i=0;i<7;i++){const q=pparts(d);if(q.year===y&&q.month===m&&q.day===day)return keyOf(d);d.setDate(d.getDate()+1)}return null}
function agoDays(k){const p=pparts(dateOf(k)),out=[];for(let y=1;y<=5;y++)out.push([fa(y)+' سال پیش',sameDay(p.year-y,p.month,p.day)]);
  [1,3,6].forEach(n=>{let m=p.month-n,y=p.year;if(m<1){m+=12;y--}out.push([fa(n)+' ماه پیش',sameDay(y,m,p.day)])});return out.filter(x=>x[1])}
function onThisDay(k){if(k!==today())return'';const mem=loveDoc().mem;const L=agoDays(k).map(([l,q])=>{const d=dayDoc(q),e=entriesOf(q),t=[mem.find(m=>m.k===q)?.t,d.good,d.note,d.lgood,...jrOf(q).map(jrText),...e.map(x=>x.note)].find(Boolean);return t||e.length?[l,q,t,e]:null}).filter(Boolean).slice(0,2);
  return L.length?`<div class="card sec-otd"><h2>🕰️ همین روز در گذشته</h2>${L.map(([l,q,t,e])=>`<button class="dm" data-page="${q}">${e.length?face(Math.round(avgMood(e)),26):'<span>📖</span>'}<div><small>${l} · ${fmt(q,{day:'numeric',month:'long',year:'numeric'})}</small><p>${esc((t||MOODS[Math.round(avgMood(e))][0]).slice(0,160))}</p></div></button>`).join('')}</div>`:''}

/* ---------- ردیاب‌های دلخواه ---------- */
const trackers=()=>settings().track||[];
function trackCard(k,d){const T=trackers();if(k>today())return'';
  return`<div class="card sec-tr"><h2>📏 ردیاب‌های من <button class="btn sm end" data-act="track">${T.length?'ویرایش':'➕ انتخاب'}</button></h2>
   ${T.length?T.map(x=>{const v=d.tr[x.k];return`<div class="trk"><span>${x.e} ${esc(x.l)}</span>${x.ty==='scale'?`<div class="sc" role="group" aria-label="${esc(x.l)}">${[1,2,3,4,5].map(n=>`<button data-tk="${x.k}" data-tv="${n}" class="${v===n?'on':''}" aria-pressed="${v===n}" aria-label="${esc(x.l)} ${fa(n)} از ۵">${fa(n)}</button>`).join('')}</div>`:`<label class="nu"><input class="field" type="number" inputmode="decimal" step="any" min="0" data-tn="${x.k}" value="${isFinite(v)?+v:''}" aria-label="${esc(x.l)}"><small>${esc(x.u||'')}</small></label>`}</div>`}).join(''):'<p class="note" style="margin:0">انرژی، استرس، قدم، وزن یا هر چیزی که می‌خواهی روندش را ببینی.</p>'}</div>`}
function openTrack(){sheet={kind:'track'};const on=new Set(trackers().map(x=>x.k)),all=TRACKERS.concat((settings().ownTrack||[]));
  openSheet(`<div class="wrap"><div class="top"><h1 style="margin:0">📏 ردیاب‌های من</h1><button class="x" data-close aria-label="بستن">×</button></div><p class="note" style="margin:10px 0 12px">دو یا سه تا کافی است. هر روز در «امروز» ثبتشان کن؛ روندشان و رابطه‌شان با حالت در «آمار» می‌آید.</p>
   <div class="card">${all.map(x=>`<label class="sw2"><span>${x.e} ${esc(x.l)} <small class="soft">${x.ty==='scale'?'۱ تا ۵':esc(x.u||'عدد')}</small></span><input type="checkbox" data-tt="${x.k}" ${on.has(x.k)?'checked':''}></label>`).join('')}</div>
   <div class="q">ردیاب خودت</div><input class="field" id="tkL" aria-label="اسم ردیاب" placeholder="مثلاً 🎸 تمرین گیتار"><div class="seg" style="margin-top:8px"><label><input type="radio" name="tkT" value="num" checked> عدد</label><label><input type="radio" name="tkT" value="scale"> از ۱ تا ۵</label></div><input class="field" id="tkU" aria-label="واحد" placeholder="واحد؛ مثلاً دقیقه" style="margin-top:8px"><button class="btn full" id="tkAdd" style="margin-top:10px">➕ ساختن</button></div>`)}
$('sheet').addEventListener('change',ev=>{const k=ev.target.dataset?.tt;if(!k||sheet?.kind!=='track')return;const T=trackers(),x=TRACKERS.concat(settings().ownTrack||[]).find(y=>y.k===k);setSettings({track:ev.target.checked?T.concat([x]):T.filter(y=>y.k!==k)});refresh()});
$('sheet').addEventListener('click',ev=>{if(sheet?.kind!=='track'||!ev.target.closest('#tkAdd'))return;const v=$('tkL').value.trim();if(!v)return toast('اسم ردیاب را بنویس.');const[e,l]=splitEmoji(v),ty=document.querySelector('[name=tkT]:checked').value,x={k:uidNew('t'),e:strip(e),l,ty,u:ty==='num'?$('tkU').value.trim():''};
  setSettings({track:trackers().concat([x]),ownTrack:(settings().ownTrack||[]).concat([x])});openTrack();refresh();toast('ردیاب اضافه شد.')});
$('v-today').addEventListener('click',ev=>{const b=ev.target.closest('[data-tk]');if(b){const d=dayDoc(cur),n=+b.dataset.tv;d.tr[b.dataset.tk]===n?delete d.tr[b.dataset.tk]:d.tr[b.dataset.tk]=n;saveDay(cur,d);return rerender()}
  const p=ev.target.closest('[data-page]');if(p){cur=p.dataset.page;rerender();scrollTo(0,0)}});
$('v-today').addEventListener('input',ev=>{const k=ev.target.dataset.tn;if(!k)return;const d=dayDoc(cur),v=parseFloat(ev.target.value);isFinite(v)?d.tr[k]=v:delete d.tr[k];saveDayLater(cur,d)});
const trSeries=(k,ks)=>ks.map(q=>[q,(docs.get('d-'+q)?.tr||{})[k]]).filter(x=>x[1]!=null&&isFinite(x[1]));
function corr(a,b){const n=a.length,ma=a.reduce((x,y)=>x+y,0)/n,mb=b.reduce((x,y)=>x+y,0)/n;let s=0,p=0,q=0;for(let i=0;i<n;i++){s+=(a[i]-ma)*(b[i]-mb);p+=(a[i]-ma)**2;q+=(b[i]-mb)**2}return p&&q?s/Math.sqrt(p*q):0}
function trackStats(ks,dm){const T=trackers().map(x=>[x,trSeries(x.k,ks)]).filter(([,s])=>s.length);if(!T.length)return'';
  return`<div class="card"><h2>📏 ردیاب‌ها <small>۳۰ روز اخیر</small></h2>${T.map(([x,s])=>{const v=s.map(y=>+y[1]),lo=x.ty==='scale'?1:Math.min(...v),hi=x.ty==='scale'?5:Math.max(...v),sp=hi-lo||1,av=v.reduce((a,b)=>a+b,0)/v.length,pts=s.map(([q,y])=>[300-(ks.indexOf(q)/(ks.length-1))*300,44-((y-lo)/sp)*38]);
    const both=s.filter(([q])=>dm.has(q));let ins;if(both.length>=10){const r=corr(both.map(y=>+y[1]),both.map(y=>dm.get(y[0])));ins=Math.abs(r)<.3?'رابطه‌ی روشنی با حالت دیده نمی‌شود.':r>0?'روزهایی که بیشتر بوده، حالت هم معمولاً بهتر بوده.':'روزهایی که بیشتر بوده، حالت معمولاً پایین‌تر بوده.'}else ins=`بعد از ${fa(10-both.length)} روز دیگر، رابطه‌اش با حالت را هم می‌بینی.`;
    return`<div class="trs"><b>${x.e} ${esc(x.l)}</b> <small>میانگین ${fa(av.toFixed(1))} ${x.ty==='scale'?'از ۵':esc(x.u||'')} · ${fa(s.length)} روز</small>${pts.length>1?`<svg viewBox="-4 0 308 50" preserveAspectRatio="none" aria-hidden="true"><polyline points="${pts.map(p=>p.join(',')).join(' ')}" fill="none" stroke="var(--acc)" stroke-width="2.5" vector-effect="non-scaling-stroke" stroke-linejoin="round"/></svg>`:''}<p class="nsub">${ins}</p></div>`}).join('')}<p class="note">این‌ها فقط هم‌زمانی را نشان می‌دهند، نه علت را.</p></div>`}

/* ---------- انتخاب تاریخ شمسی: سه فهرست و یک ورودی پنهان با تاریخ میلادی ---------- */
const JM=['فروردین','اردیبهشت','خرداد','تیر','مرداد','شهریور','مهر','آبان','آذر','دی','بهمن','اسفند'];
function jdate(id,k,back=3,fwd=3){const p=pparts(dateOf(k)),y=pparts(new Date()).year,opt=(L,v)=>L.map(([a,b])=>`<option value="${a}" ${a===v?'selected':''}>${b}</option>`).join(''),ys=[];for(let i=Math.max(y+fwd,p.year);i>=Math.min(y-back,p.year);i--)ys.push([i,faT(String(i))]);
  return`<div class="jd" data-jd="${id}"><select class="field" data-jp="d" aria-label="روز">${opt(Array.from({length:31},(_,i)=>[i+1,fa(i+1)]),p.day)}</select><select class="field" data-jp="m" aria-label="ماه">${opt(JM.map((m,i)=>[i+1,m]),p.month)}</select><select class="field" data-jp="y" aria-label="سال">${opt(ys,p.year)}</select><input type="hidden" id="${id}" value="${k}"></div>`}
function jdSet(id,k){const b=document.querySelector(`[data-jd="${id}"]`),p=pparts(dateOf(k));b.querySelector('[data-jp=d]').value=p.day;b.querySelector('[data-jp=m]').value=p.month;b.querySelector('[data-jp=y]').value=p.year;$(id).value=k}
/* اگر روز در آن ماه نباشد (مثل ۳۱ مهر)، آخرین روز همان ماه انتخاب می‌شود */
document.addEventListener('change',ev=>{const b=ev.target.closest('[data-jp]')?.closest('[data-jd]');if(!b)return;const v=q=>+b.querySelector(`[data-jp=${q}]`).value;let d=v('d'),k=null;while(d>27&&!(k=sameDay(v('y'),v('m'),d)))d--;k=k||sameDay(v('y'),v('m'),d);if(k)jdSet(b.dataset.jd,k)},true);

/* ---------- روزهای مهم ---------- */
const importants=()=>(docs.get('dates')||{items:[]}).items;
const nextOf=x=>{if(!x.yearly)return x.k;const p=pparts(dateOf(x.k)),y=pparts(new Date()).year;for(const q of[y,y+1]){const k=sameDay(q,p.month,p.day)||sameDay(q,p.month,p.day-1);if(k&&k>=today())return k}return x.k};
const daysTo=k=>Math.round((dateOf(k)-dateOf(today()))/864e5);
function importantCard(k){if(k!==today())return'';const L=importants().map(x=>[x,daysTo(nextOf(x))]).filter(([,n])=>n>=0&&n<=14).sort((a,b)=>a[1]-b[1]).slice(0,2);
  return L.map(([x,n])=>`<button class="card hit" data-act="dates"><span>${x.e}</span><div><b>${esc(x.t)}</b><small>${n===0?'امروز است 🎉':n===1?'فردا':fa(n)+' روز مانده'}</small></div></button>`).join('')}
function openDates(){sheet={kind:'dates'};const L=importants().map(x=>({...x,n:daysTo(nextOf(x))})).sort((a,b)=>(a.n<0)-(b.n<0)||a.n-b.n);
  openSheet(`<div class="wrap"><div class="top"><h1 style="margin:0">📌 روزهای مهم</h1><button class="x" data-close aria-label="بستن">×</button></div><div class="card" style="margin-top:16px"><input class="field" id="dtT" aria-label="عنوان" placeholder="مثلاً 🎂 تولد مامان"><div style="margin-top:8px">${jdate('dtD',today(),90,5)}</div><label class="sw2" style="border:0"><span>هر سال تکرار شود</span><input type="checkbox" id="dtY" checked></label><button class="pri" id="dtAdd" style="width:100%">➕ افزودن</button></div>
   ${L.length?`<div class="card">${L.map(x=>`<div class="tr"><div><b>${x.e} ${esc(x.t)}</b><small>${fmt(nextOf(x),{day:'numeric',month:'long',year:'numeric'})} · ${x.n===0?'امروز':x.n>0?fa(x.n)+' روز مانده':fa(-x.n)+' روز گذشته'}</small></div><button class="btn sm" data-dtdel="${x.id}">حذف</button></div>`).join('')}</div>`:'<div class="empty">تولد، سالگرد، امتحان، سفر… هر چه می‌خواهی روزشمارش را ببینی.</div>'}</div>`)}
$('sheet').addEventListener('click',ev=>{if(sheet?.kind!=='dates')return;const b=ev.target.closest('button');if(!b)return;
  if(b.id==='dtAdd'){const v=$('dtT').value.trim(),k=$('dtD').value;if(!v||!k)return toast('عنوان و تاریخ را وارد کن.');const[e,t]=splitEmoji(v);put('dates',{items:importants().concat([{id:uidNew(),e:e==='⭐'?'📌':strip(e),t,k,yearly:$('dtY').checked}])});openDates();refresh()}
  if(b.dataset.dtdel){if(!delOk())return;const x=importants().find(y=>y.id===b.dataset.dtdel);if(x)toTrash('dates',x.e+' '+x.t,x);put('dates',{items:importants().filter(y=>y.id!==b.dataset.dtdel)});openDates();refresh()}});

/* ---------- ابزارها: تنفس، تایمر تمرکز، لنگر حواس ---------- */
const TOOLS=[['وقتی حالت خوب نیست',[['breath','🌬️','تمرین تنفس','برای آرام شدن، ۱ تا ۳ دقیقه'],['ground','⚓','لنگر حواس','وقتی مضطربی یا فکرت می‌چرخد']]],
 ['برای رسیدن به هدف‌ها',[['focus','🌳','باغ تمرکز','برای هر هدف یک درخت پر کن'],['track','📏','ردیاب‌ها','وزن، انرژی، قدم و…'],['dates','📌','روزهای مهم','چند روز تا تولد، سفر، امتحان؟']]],
 ['برای نوشتن',[['write','✍️','نوشتن با سؤال','وقتی نمی‌دانی از کجا شروع کنی'],['mem','📦','خاطره‌ها','لحظه‌هایی که نباید یادت برود']]],
 ['برای رابطه',[['conf','🫧','حل یک دلخوری','بعد از بحث، بفهم چه شد و چه بگویی']],1],
 ['آسمان',[['sky','🪐','آسمان و چارت','قمر در عقرب و چارت تولد']]]];
/* راهنمای بالای هر ابزار: به چه دردی می‌خورد، کِی، چطور. بار اول باز است؛ اگر ببندی، بسته می‌ماند */
const HELP={breath:['بدنت را آرام می‌کند تا ذهنت هم آرام‌تر شود.','وقتی استرس داری، قبل از خواب، یا قبل از یک کار سخت.','«شروع» را بزن و با دایره نفس بکش: بزرگ شد دم، کوچک شد بازدم.'],
 ground:['وقتی اضطراب داری، ذهنت در آینده یا گذشته می‌چرخد. این تمرین با حواس پنج‌گانه تو را به «همین حالا» برمی‌گرداند.','وقتی دلشوره داری، فکرها رهایت نمی‌کنند یا قلبت تند می‌زند.','در پنج قدم، چیزهایی را که می‌بینی، لمس می‌کنی، می‌شنوی، بو می‌کنی و می‌چشی نام ببر. حدود دو دقیقه.'],
 focus:['کمک می‌کند برای هدف‌هایت واقعاً وقت بگذاری و پیشرفتت را ببینی.','وقتی می‌خواهی بدون حواس‌پرتی روی یک کار بمانی.','هدف و زمان را انتخاب کن و شروع کن. هر ۵ دقیقه یک میوه روی درخت آن هدف می‌نشیند؛ مثلاً قلب برای رابطه و سکه برای هدف مالی.'],
 track:['عددهایی را که برایت مهم‌اند دنبال می‌کند تا تغییرشان را ببینی.','برای وزن، انرژی، استرس، قدم یا هر چیز دیگری که می‌خواهی اندازه بگیری.','روشنش کن تا کارتش به «امروز» بیاید. هر روز فقط عددش را وارد کن.'],
 dates:['روزشمار تولدها، سالگردها و قرارهای مهم.','برای هر تاریخی که نمی‌خواهی غافلگیرت کند.','عنوان و تاریخ را وارد کن. نزدیک که شد، در «امروز» می‌بینی‌اش.'],
 write:['چند قالب آماده با سؤال، تا مجبور نباشی از صفحه‌ی خالی شروع کنی.','وقتی ذهنت شلوغ است، عصبانی هستی یا باید تصمیم بگیری.','یک قالب انتخاب کن و جواب بده. نوشته‌ات در تب «دفتر» و زیر همان روز می‌ماند.'],
 mem:['جایی برای نگه داشتن لحظه‌های خوب، تا بعداً دوباره بخوانی‌شان.','بعد از یک روز خوب، یک سفر، یا یک حرف قشنگ.','تاریخ و یک جمله کافی است. هر خاطره ۳ قلب هم به درخت رابطه اضافه می‌کند.'],
 conf:['بعد از بحث با کسی که برایت مهم است، کمک می‌کند بفهمی چه شد و چه می‌خواهی بگویی.','وقتی کمی آرام شدی، نه وسط دعوا.','به پنج سؤال جواب بده؛ هر کدام را که خواستی. کسی جز خودت نمی‌بیند.'],
 sky:['جای ماه و سیاره‌ها و چارت تولدت را نشان می‌دهد.','اگر به آسمان‌شناسی علاقه داری یا می‌خواهی قمر در عقرب را بدانی.','تاریخ، ساعت و شهر تولدت را وارد کن. این بخش برای سرگرمی و تأمل است، نه پیش‌بینی.']};
const helpKey=()=>{const s=sheet;if(!s)return'';if(s.kind==='love')return s.page;if(s.kind==='focus'&&(s.tab!=='timer'||focusDoc().run)||s.kind==='ground'&&s.i)return'';return HELP[s.kind]?s.kind:''};
function withHelp(h){const k=helpKey();if(!k)return h;const[a,b,c]=HELP[k],m='aria-label="بستن">×</button></div>',i=h.indexOf(m);if(i<0)return h;const at=i+m.length;
  return h.slice(0,at)+`<details class="thelp" data-help="${k}" ${(settings().helpOff||[]).includes(k)?'':'open'}><summary>💡 این به چه دردی می‌خورد؟</summary><p>${a}</p><p><b>کِی؟</b> ${b}</p><p><b>چطور؟</b> ${c}</p></details>`+h.slice(at)}
$('sheet').addEventListener('click',ev=>{const s=ev.target.closest('.thelp summary');if(!s)return;const d=s.parentElement,k=d.dataset.help,o=(settings().helpOff||[]).filter(x=>x!==k);setSettings({helpOff:d.open?o.concat([k]):o})});
function openTools(){sheet={kind:'tools'};openSheet(`<div class="wrap"><div class="top"><h1 style="margin:0">🧰 ابزارها</h1><button class="x" data-close aria-label="بستن">×</button></div><div class="tiles" style="margin-top:16px">
  ${TOOLS.filter(([,,love])=>!love||loveOn()).map(([g,L])=>`</div><div class="sec">${g}</div><div class="tiles">${L.map(([k,e,l,d])=>`<button class="tile" data-act="${k}"><span class="ti">${e}</span><b>${l}</b><small>${d}</small></button>`).join('')}`).join('')}</div>
  <p class="note" style="margin-top:18px">این ابزارها جای درمان را نمی‌گیرند. اگر حالت خیلی بد است یا به آسیب زدن به خودت فکر می‌کنی، تنها نمان. در ایران: اورژانس ۱۱۵، اورژانس اجتماعی ۱۲۳، خط مشاوره‌ی بهزیستی ۱۴۸۰.</p></div>`)}
let tick=0;const stopTick=()=>{clearInterval(tick);tick=0};
const BR=[['آرام','۴-۴-۶',[['دم',4],['نگه دار',4],['بازدم',6]]],['جعبه‌ای','۴-۴-۴-۴',[['دم',4],['نگه دار',4],['بازدم',4],['مکث',4]]],['قبل از خواب','۴-۷-۸',[['دم',4],['نگه دار',7],['بازدم',8]]]];
function openBreath(i=0){stopTick();sheet={kind:'breath',i,run:false};const b=BR[i];openSheet(`<div class="wrap"><div class="top"><h1 style="margin:0">🌬️ تمرین تنفس</h1><button class="x" data-close aria-label="بستن">×</button></div><div class="fchips" style="margin-top:14px">${BR.map((x,n)=>`<button data-br="${n}" class="${n===i?'on':''}">${x[0]} · ${x[1]}</button>`).join('')}</div>
  <div class="orbw"><div class="orb" id="orb"></div><div class="orbt"><b id="brT" aria-live="polite">آماده‌ای؟</b><small id="brN">${b[1]}</small></div></div><button class="pri" id="brGo" style="width:100%">شروع</button><p class="note" style="text-align:center">هر وقت سرت گیج رفت یا نفس کم آوردی، رها کن و عادی نفس بکش.</p></div>`)}
function runBreath(){const s=sheet,ph=BR[s.i][2];let p=0,left=ph[0][1],round=1;
  const show=()=>{const o=$('orb');if(!o)return stopTick();$('brT').textContent=ph[p][0];$('brN').textContent=fa(left)+' · دور '+fa(round)+' از ۶';o.style.transitionDuration=ph[p][1]+'s';if(ph[p][0]==='دم')o.style.transform='scale(1)';if(ph[p][0]==='بازدم')o.style.transform='scale(.45)'};
  s.run=true;$('brGo').textContent='پایان';show();
  tick=setInterval(()=>{if(sheet!==s)return stopTick();if(--left<=0){p=(p+1)%ph.length;if(!p&&++round>6){stopTick();s.run=false;$('brT').textContent='خوب بود 🌿';$('brN').textContent='الان حالت چطور است؟';$('brGo').textContent='دوباره';markHabit('breath');return}left=ph[p][1]}show()},1000)}
function markHabit(h){if(!habitMeta()[h])return;const d=dayDoc(today());if(!d.habits[h]){d.habits[h]=true;saveDay(today(),d);refresh();toast('✓ در عادت‌هایت تیک خورد.')}}
const mmss=s=>fa(Math.floor(s/60))+':'+faT(String(Math.floor(s%60)).padStart(2,'0'));
const GROUND=['۵ چیز که می‌بینی','۴ چیز که می‌توانی لمس کنی','۳ صدا که می‌شنوی','۲ بو که حس می‌کنی','۱ مزه که در دهانت هست'];
function openGround(i=0){sheet={kind:'ground',i};const end=i>=GROUND.length;openSheet(`<div class="wrap"><div class="top"><h1 style="margin:0">⚓ لنگر حواس</h1><button class="x" data-close aria-label="بستن">×</button></div><div class="gr"><small>${end?'':fa(i+1)+' از ۵'}</small><b>${end?'الان اینجایی. 🌿':GROUND[i]}</b><p class="note">${end?'یک نفس آرام بکش. اگر خواستی، بنویس چه شد.':'آرام نگاه کن و در ذهنت یا بلند نام ببر.'}</p></div><button class="pri" data-gr="${end?'w':i+1}" style="width:100%">${end?'✍️ نوشتن چند خط':'بعدی'}</button></div>`)}
$('sheet').addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b||!sheet)return;
  if(sheet.kind==='breath'){if(b.dataset.br)return openBreath(+b.dataset.br);if(b.id==='brGo')return sheet.run?openBreath(sheet.i):runBreath()}
  if(b.dataset.gr)return b.dataset.gr==='w'?openJr('free'):openGround(+b.dataset.gr)});
const ACT={mood:()=>openMood(null),write:openWrite,tools:openTools,track:openTrack,dates:openDates,breath:()=>openBreath(0),ground:()=>openGround(0)};
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-act],[data-jr],[data-jnew],[data-lib]');if(!b)return;
  if(b.dataset.act)return ACT[b.dataset.act]();if(b.dataset.jr)return openJr(null,b.dataset.jr);if(b.dataset.jnew)return openJr('prompt',null,b.dataset.jnew);openLib()});
