/* پیشنهاد عادت، قدرت عادت و زنجیره، سال در پیکسل، هفته‌ی من، دستاوردها، ظاهر و قفل */

/* ---------- پیشنهادهای عادت ---------- */
function addLib(x){const cats=JSON.parse(JSON.stringify(routines())),t=libTime(x,PK.wake||planTime(today(),'wake','07:00'),PK.bed||planTime(today(),'sleep23','23:00'));
  let c=cats.find(z=>z[0]===x.c);if(!c)cats.push(c=[x.c,CATE[x.c],[]]);c[2].push([x.h,x.e,x.l,x.tg||7]);
  putRout(cats);if(t)editTpl(x.days||ALLD,L=>L.some(z=>z.h===x.h)?L:L.concat([{id:'g-'+x.h,t,e:x.e,l:x.l,c:x.c,h:x.h,n:x.n||''}]))}
function openLib(){if(LEGACY)return legacyMsg();const y=sheet?.kind==='lib'?$('sheet').scrollTop:0;sheet={kind:'lib'};const have=habitMeta(),gs=[...new Set(LIBRARY.map(x=>x.g))];
  openSheet(`<div class="wrap"><div class="top"><h1 style="margin:0">💡 عادت‌های پیشنهادی</h1><button class="x" data-close aria-label="بستن">×</button></div><p class="note" style="margin:10px 0 0">با یک یا دو عادت شروع کن. هر کدام را بزنی، هم به «عادت‌ها» و هم به برنامه‌ی روز اضافه می‌شود؛ ساعتش را بعداً می‌توانی عوض کنی.</p>
  ${gs.map(g=>`<div class="sec">${g}</div><div class="card mlist">${LIBRARY.filter(x=>x.g===g).map(x=>`<div class="mrow"><span class="be">${x.e}</span><div class="bt"><b>${x.l}</b><small>${x.tg&&x.tg<7?fa(x.tg)+' روز در هفته':'هر روز'}${x.n&&!x.n.includes('{')?' · '+x.n:''}</small></div><div class="mact">${have[x.h]?'<span class="okk">✓ داری</span>':`<button class="btn sm" data-ladd="${x.h}" aria-label="افزودن ${x.l}">➕</button>`}</div></div>`).join('')}</div>`).join('')}
  <button class="btn full" id="libOwn" style="margin-top:12px">✏️ عادت خودم را می‌سازم</button></div>`);$('sheet').scrollTop=y}
$('sheet').addEventListener('click',ev=>{if(sheet?.kind!=='lib')return;const b=ev.target.closest('button');if(!b)return;if(b.id==='libOwn')return openHabit(null);
  if(b.dataset.ladd){const x=LIBRARY.find(z=>z.h===b.dataset.ladd);addLib(x);openLib();refresh();toast(`«${x.l}» اضافه شد.`)}});

/* ---------- قدرت عادت، زنجیره و جزئیات ---------- */
const targetOf=h=>{const f=findHabit(h);return f?.it[3]||TARGET[h]||WEEKLY.find(x=>x[0]===h)?.[3]||7};
const firstDay=()=>{let m=today();for(const[k,v]of docs){const d=/^d-\d/.test(k)?k.slice(2):k.startsWith('en-')?kOf(v.ts):null;if(d&&d<m)m=d}return m};
/* days: [[روز, انجام شد؟, استراحت؟], …] */
function calcHabit(days,tg,t){
  /* قدرت: هر بار انجام دادن بالا می‌برد و هر روز جا مانده کمی پایین می‌آورد؛ یک روز جا ماندن همه‌چیز را از بین نمی‌برد */
  const m=Math.pow(.5,Math.sqrt(tg/7)/13);let sc=0;
  days.forEach(([q,on,sk],i)=>{if(sk||(q===t&&!on))return;const w=days.slice(Math.max(0,i-6),i+1).filter(x=>x[1]).length;sc=sc*m+(1-m)*(tg>=7?(on?1:0):Math.min(1,w/tg))});
  let best=0,run=0;
  if(tg>=7)days.forEach(([q,on,sk])=>{if(on)run++;else if(!sk&&q!==t)run=0;best=Math.max(best,run)});
  else{const W=new Map();days.forEach(([q,on,sk])=>{const w=weekStartOf(q),x=W.get(w)||[0,0];x[0]+=on?1:0;x[1]+=sk?1:0;W.set(w,x)});const cw=weekStartOf(t);
    W.forEach(([c,s],w)=>{if(c+s>=tg)run++;else if(w!==cw)run=0;best=Math.max(best,run)})}
  return{score:Math.round(sc*100),streak:run,best,unit:tg>=7?'روز':'هفته',total:days.filter(x=>x[1]).length}}
function habitStats(h,span=400){const t=today(),tg=targetOf(h),f=firstDay();let k=shift(t,-span);if(f>k)k=f;const days=[];while(k<=t){days.push([k,actsOn(k).has(h),!!(docs.get('d-'+k)?.skip||{})[h]]);k=shift(k,1)}return{days,tg,...calcHabit(days,tg,t)}}
function openHabitInfo(h){const m=habitMeta()[h];if(!m)return;const s=habitStats(h),t=today(),ws=weekStartOf(t),sk=!!dayDoc(t).skip[h],map=new Map(s.days.map(x=>[x[0],x]));sheet={kind:'hinfo',h};
  const cells=[];for(let w=15;w>=0;w--)for(let i=0;i<7;i++){const k=shift(ws,-7*w+i),x=map.get(k);cells.push(`<i class="${x?.[1]?'on':x?.[2]?'sk':''} ${k>t?'fu':''}" title="${fmt(k,{day:'numeric',month:'long'})}"></i>`)}
  openSheet(`<div class="wrap"><div class="top"><h1 style="margin:0">${m.e} ${esc(m.l)}</h1><button class="x" data-close aria-label="بستن">×</button></div>
   <div class="big" style="margin-top:16px"><div><b>${fa(s.score)}٪</b><small>قدرت عادت</small></div><div><b>🔥 ${fa(s.streak)}</b><small>${s.unit} پشت سر هم</small></div><div><b>${fa(s.best)}</b><small>بهترین زنجیره</small></div></div>
   <div class="card"><h2>🗓️ ۱۶ هفته‌ی اخیر <small>${fa(s.total)} بار انجام شده</small></h2><div class="heat" style="--c:${(CAT[m.c]||CAT.rest)[1]}">${cells.join('')}</div><p class="nsub" style="margin-top:10px">هدف: ${fa(s.tg)} روز در هفته. «قدرت» با هر بار انجام بالا می‌رود و با یک روز جا ماندن فقط کمی پایین می‌آید.</p></div>
   ${HARD.has(h)?'':`<button class="btn full" id="hSkip">${sk?'↩️ لغو استراحت امروز':'🛋️ امروز استراحت (زنجیره نمی‌شکند)'}</button>`}${findHabit(h)&&!HARD.has(h)?`<button class="btn full" id="hEditGo" style="margin-top:8px">✏️ ویرایش یا حذف عادت</button>`:''}</div>`)}
$('sheet').addEventListener('click',ev=>{if(sheet?.kind!=='hinfo')return;const b=ev.target.closest('button');if(!b)return;const h=sheet.h;if(b.id==='hEditGo')return openHabit(h);
  if(b.id==='hSkip'){const d=dayDoc(today());d.skip[h]?delete d.skip[h]:d.skip[h]=1;saveDay(today(),d);openHabitInfo(h);refresh()}});

/* ---------- سال در پیکسل، هفته‌ی من، دستاوردها ---------- */
let pxOff=0;
function pixels(dm){const y=pparts(new Date()).year-pxOff,col=Array.from({length:12},()=>[]),t=today(),d=dateOf(sameDay(y,1,1));let n=0;
  for(;;){const p=pparts(d);if(p.year!==y)break;const k=keyOf(d),v=dm.get(k);if(v)n++;col[p.month-1].push(`<button data-k2="${k}" ${k>t||!v?'disabled':''} aria-label="${fa(p.day)}${v?' · '+MOODS[Math.round(v)][0]:''}"${v?` style="background:var(${MOODS[Math.round(v)][1]})"`:''}></button>`);d.setDate(d.getDate()+1)}
  return`<div class="card"><h2>🎨 سال در پیکسل <small>${fa(n)} روز رنگ گرفته</small></h2><div class="mhead"><button class="rnd" id="pxN" aria-label="سال بعد" ${pxOff?'':'disabled'}>›</button><b>${faT(String(y))}</b><button class="rnd" id="pxP" aria-label="سال قبل">‹</button></div><div class="px">${['فر','ار','خر','تی','مر','شه','مه','آب','آذ','دی','به','اس'].map((m,i)=>`<div><small>${m}</small>${col[i].join('')}</div>`).join('')}</div><div class="legend">${[5,4,3,2,1].map(n=>`<span><i style="background:var(${MOODS[n][1]})"></i>${MOODS[n][0]}</span>`).join('')}</div></div>`}
function weekReport(dm){const t=today(),ws=weekStartOf(t),wk=ALLD.map(i=>shift(ws,i)).filter(k=>k<=t),pv=ALLD.map(i=>shift(ws,i-7)),av=L=>{const v=L.map(k=>dm.get(k)).filter(Boolean);return v.length?v.reduce((a,b)=>a+b,0)/v.length:0};
  const a=av(wk),b=av(pv),cnt={},hm=habitMeta();wk.forEach(k=>actsOn(k).forEach(h=>cnt[h]=(cnt[h]||0)+1));const top=Object.entries(cnt).filter(([h])=>hm[h]).sort((x,y)=>y[1]-x[1])[0],best=wk.filter(k=>dm.has(k)).sort((x,y)=>dm.get(y)-dm.get(x))[0],sl=wk.map(k=>sleepDur(dayDoc(k).sleep)).filter(Boolean),wr=wk.filter(k=>hasPage(dayDoc(k))||jrOf(k).length).length;
  if(!a&&!top&&!wr)return'';
  return`<div class="card"><h2>🗞️ هفته‌ی من</h2><ul class="rep">${a?`<li>😊 میانگین حال <b>${fa(a.toFixed(1))}</b> از ۵${b?`، ${Math.abs(a-b)<.15?'مثل هفته‌ی قبل':a>b?'بالاتر از هفته‌ی قبل':'کمی پایین‌تر از هفته‌ی قبل'}`:''}</li>`:''}${best?`<li>🌟 بهترین روز: <b>${fmt(best,{weekday:'long'})}</b></li>`:''}${top?`<li>${hm[top[0]].e} پایدارترین عادت: <b>${esc(hm[top[0]].l)}</b> (${fa(top[1])} روز)</li>`:''}${sl.length?`<li>😴 میانگین خواب: <b>${durTxt(Math.round(sl.reduce((x,y)=>x+y,0)/sl.length))}</b></li>`:''}<li>✍️ <b>${fa(wr)}</b> روز چیزی نوشته‌ای</li></ul><button class="btn sm" data-jk2="week">🗓️ نوشتن مرور هفته</button></div>`}
function bestStreak(){const ks=feedDays().map(x=>x[0]).sort();let b=0,r=0,p='';ks.forEach(k=>{r=p&&shift(p,1)===k?r+1:1;b=Math.max(b,r);p=k});return b}
function badges(){const E=entries(),days=feedDays().length,J=jrs(),st=bestStreak(),ph=E.concat(J).filter(e=>e.photo).length,sl=[...docs].filter(([k,v])=>/^d-\d/.test(k)&&v.sleep?.bed&&v.sleep?.wake).length;
  return[['🌱','اولین قدم','اولین روز ثبت‌شده',days,1],['🔥','یک هفته','۷ روز پشت سر هم',st,7],['🏅','یک ماه','۳۰ روز پشت سر هم',st,30],['💯','صد روز','۱۰۰ روز ثبت‌شده',days,100],['😊','حال‌شناس','۵۰ ثبت حال',E.length,50],['📝','نویسنده','۱۰ نوشته با سؤال',J.length,10],['😴','خواب‌بان','۳۰ شب خواب',sl,30],['📷','قاب‌ها','۱۰ عکس',ph,10],['📦','خاطره‌ساز','۱۰ خاطره',loveDoc().mem.length,10],['🪣','رؤیا به واقعیت','۵ ایده‌ی انجام‌شده',bucket().filter(bDone).length,5],['⏳','تمرکز','۱۰ ساعت تایمر',Math.floor((settings().focusMin||0)/60),10],['🎯','عادت قوی','یک عادت به ۷۰٪ رسید',Math.max(0,...Object.keys(habitMeta()).slice(0,60).map(h=>habitStats(h,90).score)),70]]}
function badgeCard(){const B=badges(),g=B.filter(x=>x[3]>=x[4]).length;return`<details class="card acc" data-acc="bdg" ${accState.bdg?'open':''}><summary><span class="sw" style="--c:#f59e0b" aria-hidden="true"></span><div class="st"><b>🏆 دستاوردها</b><small>${fa(g)} از ${fa(B.length)} گرفته‌ای</small></div><span class="chev" aria-hidden="true"></span></summary><div class="bdg">${B.map(([e,l,d,v,n])=>`<div class="${v>=n?'got':''}"><span>${e}</span><b>${l}</b><small>${d}${v>=n?'':`<br>${fa(v)} از ${fa(n)}`}</small></div>`).join('')}</div></details>`}
$('v-stats').addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;if(b.id==='pxP'){pxOff++;return rerender()}if(b.id==='pxN'&&pxOff){pxOff--;return rerender()}if(b.dataset.k2){cur=b.dataset.k2;return show('today')}if(b.dataset.jk2)openJr(b.dataset.jk2)});

/* ---------- ظاهر و قفل ---------- */
function applyTheme(){const t=settings().theme;if(t)document.documentElement.dataset.theme=t;else delete document.documentElement.dataset.theme}
const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
async function pinHash(pin,salt){const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(pin),'PBKDF2',false,['deriveBits']);return hex(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:new TextEncoder().encode(salt),iterations:150000},k,256))}
let hidAt=0,pin='',pinWait=0,pinBad=0;
const faDigits=s=>s.replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d));
const setInert=v=>[document.querySelector('.wrap'),document.querySelector('nav'),$('sheet')].forEach(x=>x.inert=v);
function showLock(){if(!settings().lock||!$('lock').hidden)return;pin='';$('lock').hidden=false;setInert(true);
  $('lock').innerHTML=`<div><div class="lki">🔒</div><h1>رمز ورود</h1><div class="dots" id="lkD"></div><div class="keys">${['1','2','3','4','5','6','7','8','9','','0','⌫'].map(n=>n?`<button data-n="${n}" aria-label="${n==='⌫'?'پاک کردن':faT(n)}">${faT(n)}</button>`:'<span></span>').join('')}</div></div>`;lockDots()}
const lockDots=()=>{const d=$('lkD');if(d)d.innerHTML=[0,1,2,3].map(i=>`<i class="${i<pin.length?'on':''}"></i>`).join('')};
async function lockKey(n){if($('lock').hidden||Date.now()<pinWait)return;if(n==='⌫')pin=pin.slice(0,-1);else if(pin.length<4)pin+=n;lockDots();if(pin.length<4)return;
  const L=settings().lock,p=pin;pin='';if(await pinHash(p,L.s)===L.h){pinBad=0;$('lock').hidden=true;$('lock').innerHTML='';setInert(false)}
  else{pinBad++;if(pinBad%5===0)pinWait=Date.now()+3e4;toast(pinBad%5===0?'چند بار اشتباه شد؛ ۳۰ ثانیه صبر کن.':'رمز درست نیست.');lockDots()}}
$('lock').addEventListener('click',ev=>{const b=ev.target.closest('[data-n]');if(b)lockKey(b.dataset.n)});
addEventListener('keydown',ev=>{if($('lock').hidden)return;if(/^[0-9۰-۹]$/.test(ev.key))lockKey(faDigits(ev.key));if(ev.key==='Backspace')lockKey('⌫')});
/* وقتی قفل روشن است، متن اپ در فهرست برنامه‌های اخیر هم پوشیده می‌شود */
document.addEventListener('visibilitychange',()=>{document.documentElement.classList.toggle('veil',document.hidden&&!!settings().lock);if(document.hidden)hidAt=Date.now();else if(Date.now()-hidAt>6e4)showLock()});
function openLockSet(){sheet={kind:'lock'};const on=!!settings().lock,f=(id,l)=>`<div class="lab">${l}</div><input class="field" id="${id}" type="password" inputmode="numeric" maxlength="4" autocomplete="off" aria-label="${l}">`;
  openSheet(`<div class="wrap"><div class="top"><h1 style="margin:0">🔒 قفل اپ</h1><button class="x" data-close aria-label="بستن">×</button></div><p class="note" style="margin:12px 0">یک رمز ۴ رقمی. اگر بیش از یک دقیقه از اپ بیرون باشی، دوباره رمز می‌خواهد.</p>${on?f('pO','رمز فعلی'):''}${f('p1','رمز تازه')}${f('p2','تکرار رمز تازه')}
  <p class="insight" style="margin-top:14px">این قفل جلوی نگاه اطرافیان را می‌گیرد، ولی داده‌ها را رمزنگاری نمی‌کند. رمز فراموش‌شده هم برنمی‌گردد؛ قبلش یک فایل پشتیبان بگیر.</p></div><div class="save"><div>${on?'<button class="delb" id="pOff">برداشتن قفل</button>':''}<button class="pri" id="pSave">ذخیره</button></div></div>`)}
$('sheet').addEventListener('click',async ev=>{if(sheet?.kind!=='lock')return;const b=ev.target.closest('button');if(!b||(b.id!=='pSave'&&b.id!=='pOff'))return;const v=i=>faDigits($(i)?.value||'').trim(),L=settings().lock,p1=v('p1'),p2=v('p2');
  if(L&&await pinHash(v('pO'),L.s)!==L.h)return toast('رمز فعلی درست نیست.');
  if(b.id==='pOff'){setSettings({lock:null});closeSheet();refresh();return toast('قفل برداشته شد.')}
  if(!/^\d{4}$/.test(p1))return toast('رمز باید ۴ رقم باشد.');if(p1!==p2)return toast('دو رمز یکی نیستند.');const s=uidNew();setSettings({lock:{s,h:await pinHash(p1,s)}});closeSheet();refresh();toast('🔒 قفل روشن شد.')});
