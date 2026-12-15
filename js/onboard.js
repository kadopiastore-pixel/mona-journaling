/* شروع کار: خوشامد، انتخاب هدف و عادت، آموزش کوتاه، و ورود کسی که از نسخه‌ی قبلی می‌آید */
let ob=null,legacySkip=false;
const W=$('welcome');
const obShow=html=>{W.innerHTML=`<div class="ob">${html}</div>`;W.hidden=false;W.scrollTop=0;setInert(true);const h=W.querySelector('h1');if(h){h.tabIndex=-1;h.focus({preventScroll:true})}};
const obHide=()=>{W.hidden=true;W.innerHTML='';if($('lock').hidden)setInert(false)};
const legacyMsg=()=>{legacySkip=false;if(sheet)closeSheet();gate();toast('اول برنامه‌ات را وارد کن تا تغییرها روی همان بنشینند.')};
/* اگر هنوز برنامه‌ای در کار نیست، صفحه‌ی شروع یا صفحه‌ی ورود از نسخه‌ی قبلی را نشان می‌دهد */
function gate(){if(LEGACY)return legacySkip?obHide():legacyGate();if(!docs.has('pack')){if(!ob)ob={step:0,name:'',goals:new Set(),wake:'07:30',bed:'23:30',pick:null,rem:true};return obStep()}obHide()}

function legacyGate(arm){const days=feedDays().length;
  obShow(`<img class="obi" src="icons/icon.svg" alt=""><h1>اپ به‌روز شد</h1><p class="obp">${days?`${fa(days)} روز نوشته و ثبتت سر جایش است.`:'ثبت‌هایت سر جایشان هستند.'} در این نسخه، برنامه‌ی شخصی (کارهای هفته، منو، یادآورها) از خود اپ جدا شده و در یک فایل جداست. همان فایل را یک بار وارد کن تا همه‌چیز مثل قبل شود.</p>
   <button class="pri" id="lgFile">⬆️ وارد کردن فایل برنامه</button><button class="btn full" id="lgBack">💾 اول پشتیبان می‌گیرم</button><button class="btn full" id="lgSkip">فعلاً بدون برنامه ادامه می‌دهم</button>
   <button class="ghost" id="lgNew">${arm?'مطمئنم؛ برنامه‌ی تازه بساز (نوشته‌ها می‌مانند)':'فایلی ندارم؛ برنامه‌ی تازه می‌سازم'}</button>`)}

const obDots=()=>`<div class="obd" aria-label="مرحله‌ی ${fa(ob.step)} از ۳">${[1,2,3].map(i=>`<i class="${i<=ob.step?'on':''}"></i>`).join('')}</div>`;
const obItems=()=>BASIC.map(x=>({...x,g:'پایه'})).concat(GOALS.filter(g=>ob.goals.has(g.k)).flatMap(g=>g.items.map((x,i)=>({...x,g:g.e+' '+g.l,i}))));
function obStep(){const s=ob.step;
  if(s===0)return obShow(`<img class="obi" src="icons/icon.svg" alt=""><h1>روزنگار</h1><p class="obp">دفتری برای حال، عادت‌ها و روزهایت. روزی چند دقیقه کافی است.</p>
   <label class="lab" for="obName">با چه اسمی صدایت کنیم؟ (اختیاری)</label><input class="field" id="obName" maxlength="30" value="${esc(ob.name)}" autocomplete="off">
   <button class="pri" data-ob="1">شروع</button><button class="btn full" id="obFile">از قبل فایل پشتیبان دارم</button>
   <p class="note obf">🔒 بدون حساب و بدون سرور. نوشته‌هایت فقط روی همین گوشی می‌مانند.</p>`);
  if(s===1)return obShow(`${obDots()}<h1>این روزها چه چیزی برایت مهم است؟</h1><p class="obp">یک یا دو مورد بس است. بر اساسش چند عادت پیشنهاد می‌دهیم.</p>
   <div class="obg">${GOALS.map(g=>`<button data-goal="${g.k}" class="${ob.goals.has(g.k)?'on':''}" aria-pressed="${ob.goals.has(g.k)}"><span>${g.e}</span>${g.l}</button>`).join('')}</div>
   <div class="obn"><button class="btn" data-ob="0">قبلی</button><button class="pri" data-ob="2">بعدی</button></div>`);
  if(s===2)return obShow(`${obDots()}<h1>روزت کی شروع و تمام می‌شود؟</h1><p class="obp">ساعتی که دوست داری، نه لزوماً ساعت الان. برنامه‌ی روز دور همین دو ساعت چیده می‌شود.</p>
   <div class="times"><label>⏰ بیداری<input class="field" type="time" id="obW" value="${ob.wake}"></label><label>🛌 خواب<input class="field" type="time" id="obB" value="${ob.bed}"></label></div>
   <div class="obn"><button class="btn" data-ob="1">قبلی</button><button class="pri" data-ob="3">بعدی</button></div>`);
  const L=obItems();if(!ob.pick){ob.pick=new Set(L.filter(x=>x.g==='پایه'&&x.h!=='tasks3'||x.i<(ob.goals.size>2?1:2)).map(x=>x.h))}
  const gs=[...new Set(L.map(x=>x.g))];
  obShow(`${obDots()}<h1>پیشنهاد ما برای شروع</h1><p class="obp">هر کدام را نمی‌خواهی بردار. بعداً هم می‌شود کم و زیاد کرد.</p>
   ${gs.map(g=>`<div class="sec">${g}</div><div class="card mlist">${L.filter(x=>x.g===g).map(x=>{const t=libTime(x,ob.wake,ob.bed);return`<label class="sw2 obh"><span class="be">${x.e}</span><span class="bt"><b>${x.l}</b><small>${t?faT(t)+' · ':''}${x.tg&&x.tg<7?fa(x.tg)+' روز در هفته':'هر روز'}</small></span><input type="checkbox" data-pick="${x.h}" ${ob.pick.has(x.h)?'checked':''}></label>`}).join('')}</div>`).join('')}
   ${NATIVE?`<label class="sw2 card" style="padding:12px 16px"><span>🔔 صبح و شب یادآوری کن</span><input type="checkbox" id="obRem" ${ob.rem?'checked':''}></label>`:''}
   <div class="obn"><button class="btn" data-ob="2">قبلی</button><button class="pri" id="obDone">بزن بریم</button></div>`)}
function obFinish(){const L=obItems().filter(x=>ob.pick.has(x.h)),p=buildPack({items:L.length?L:BASIC,wake:ob.wake,bed:ob.bed}),g=ob.goals,T=k=>TRACKERS.find(x=>x.k===k);
  const track=[...new Set([g.has('calm')&&'stress',(g.has('sleep')||g.has('body')||!g.size)&&'energy'].filter(Boolean))].map(T);
  const set=[['pack',p]];
  /* از نسخه‌ی قبلی: برنامه‌ی قدیمی به سطل بازیافت می‌رود و روزهای گذشته با همان برنامه می‌مانند */
  if(ob.legacy&&(docs.get('tpl')||docs.get('routines'))){const o=tpl().days,w={};toTrash('plan','🗓️ برنامه‌ی قبلی',{pack:null,tpl:docs.get('tpl')||null,routines:docs.get('routines')||null});
    ALLD.forEach(d=>{const c=diffDay(o[d]||[],p.tpl[d]||[]);if(c)w[d]=c});set.push(['tpl',null],['routines',null],['tplHist',{p:hist().concat([{until:today(),w}])}])}
  set.push(['settings',{...settings(),name:ob.name,offSec:['chakra',...(g.has('love')?[]:['love'])],...(track.length?{track}:{})}]);
  putMany(set);loadPack();
  if(NATIVE&&!natRem()){saveRem(REMIND.map(r=>({...r,on:ob.rem})));if(ob.rem&&!NATIVE.notifAllowed())NATIVE.askNotif()}
  ob=null;obHide();show('today');setTimeout(tour,350)}
W.addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;
  if(b.id==='lgFile'||b.id==='obFile')return $('restoreFile').click();
  if(b.id==='lgBack')return doBackup();
  if(b.id==='lgSkip'){legacySkip=true;obHide();return toast('از «آمار ← وارد کردن فایل» هر وقت خواستی واردش کن.')}
  if(b.id==='lgNew'){if(b.dataset.arm||b.textContent.startsWith('مطمئنم')){ob={step:1,name:settings().name||'',goals:new Set(),wake:'07:30',bed:'23:30',pick:null,rem:true,legacy:true};return obStep()}return legacyGate(true)}
  if(b.dataset.goal){const g=b.dataset.goal;ob.goals.has(g)?ob.goals.delete(g):ob.goals.add(g);ob.pick=null;b.classList.toggle('on');b.setAttribute('aria-pressed',ob.goals.has(g));return}
  if(b.dataset.ob){if($('obName'))ob.name=$('obName').value.trim();if($('obW')){ob.wake=$('obW').value||ob.wake;ob.bed=$('obB').value||ob.bed}if(ob.legacy&&b.dataset.ob==='0'){ob=null;return legacyGate()}ob.step=+b.dataset.ob;return obStep()}
  if(b.id==='obDone')obFinish()});
W.addEventListener('change',ev=>{const p=ev.target.dataset.pick;if(p)ev.target.checked?ob.pick.add(p):ob.pick.delete(p);if(ev.target.id==='obRem')ob.rem=ev.target.checked});

/* ---------- آموزش: روی خود صفحه، قدم‌به‌قدم ---------- */
const TOUR=[['.quickrow','هر وقت حست عوض شد','یک لمس برای ثبت حال، نوشتن، یا ابزارها: نفس آرام، باغ تمرکز و ژورنال‌های راهنمادار.'],
 ['.checkin,#ciOpen','صبح‌ها از اینجا شروع کن','خواب دیشب و حال صبح. کمتر از یک دقیقه طول می‌کشد.'],
 ['.sec-plan','برنامه‌ی روز تو','دایره‌ی کنار هر کار را بزن تا تیک بخورد. با زدن روی اسمش، ساعت و روزهایش را عوض می‌کنی.'],
 ['.sec-focus','باغ تمرکز','هر جلسه‌ی تمرکز یک درخت می‌کارد. پروژه‌ات را انتخاب کن و «شروع تمرکز» را بزن.'],
 ['nav [data-v=feed]','دفتر','همه‌ی نوشته‌ها، عکس‌ها و حال‌هایت روزبه‌روز اینجا می‌نشینند؛ با جست‌وجو و تقویم.'],
 ['nav [data-v=bucket]','باکت‌لیست','ایده، کتاب و فیلم، و لیست خرید. هر ایده را می‌توانی به یک روز برنامه بفرستی.'],
 ['nav [data-v=habits]','عادت‌ها','زنجیره و قدرت هر عادت. «پیشنهادها» ایده‌های آماده دارد.'],
 ['nav [data-v=stats]','آمار و تنظیمات','سال در پیکسل، خواب، دستاوردها، یادآورها و رمز. هفته‌ای یک بار هم از همین‌جا پشتیبان بگیر.']];
let tourI=-1;
function tour(){if(sheet)closeSheet();if(view!=='today'||cur!==today()){cur=today();show('today')}tourI=-1;$('tour').hidden=false;tourGo(1)}
function tourGo(d){let i=tourI+d;while(TOUR[i]&&!document.querySelector(TOUR[i][0]))i+=d;if(i<0)return;if(!TOUR[i])return tourEnd();tourI=i;const[sel,h,t]=TOUR[i],el=document.querySelector(sel),fixed=!!el.closest('nav');
  if(!fixed){const r=el.getBoundingClientRect();scrollTo(0,Math.max(0,r.top+scrollY-Math.min(90,innerHeight*.15)))}
  const r=el.getBoundingClientRect(),top=Math.max(r.top-6,4),bot=Math.min(r.bottom+6,fixed?innerHeight-4:innerHeight*.58),below=innerHeight-bot>230;
  $('tour').innerHTML=`<div class="hole" style="left:${Math.max(r.left-6,4)}px;top:${top}px;width:${Math.min(r.width+12,innerWidth-8)}px;height:${bot-top}px"></div>
   <div class="tip" role="dialog" aria-labelledby="tpH" style="${below?`top:${bot+14}px`:`bottom:${innerHeight-top+14}px`}"><small>${fa(i+1)} از ${fa(TOUR.length)}</small><b id="tpH">${h}</b><p>${t}</p><div><button class="ghost" id="tpEnd">رد کردن</button>${i?'<button class="btn sm" id="tpPrev">قبلی</button>':''}<button class="pri" id="tpNext">${i===TOUR.length-1?'شروع می‌کنم':'بعدی'}</button></div></div>`;$('tpNext').focus({preventScroll:true})}
function tourEnd(){$('tour').hidden=true;$('tour').innerHTML='';scrollTo(0,0)}
$('tour').addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;if(b.id==='tpNext')tourGo(1);if(b.id==='tpPrev')tourGo(-1);if(b.id==='tpEnd')tourEnd()});
addEventListener('keydown',ev=>{if(ev.key!=='Escape')return;if(!$('tour').hidden)tourEnd();else if(sheet&&$('lock').hidden)closeSheet()});
addEventListener('resize',()=>{if(!$('tour').hidden&&tourI>=0){const i=tourI;tourI=i-1;tourGo(1)}});
