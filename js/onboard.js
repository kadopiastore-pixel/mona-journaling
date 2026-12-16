/* شروع کار: خوشامد، انتخاب هدف و عادت، آموزش کوتاه، و ورود کسی که از نسخه‌ی قبلی می‌آید */
let ob=null,legacySkip=false;
const W=$('welcome');
const obShow=html=>{W.innerHTML=`<div class="ob">${html}</div>`;W.hidden=false;W.scrollTop=0;setInert(true);const h=W.querySelector('h1');if(h){h.tabIndex=-1;h.focus({preventScroll:true})}};
const obHide=()=>{W.hidden=true;W.innerHTML='';if($('lock').hidden)setInert(false)};
const legacyMsg=()=>{if(sheet)closeSheet();legacyGate();toast('اول فایل برنامه‌ات را وارد کن.')};
/* اگر هنوز برنامه‌ای در کار نیست، صفحه‌ی شروع یا صفحه‌ی ورود از نسخه‌ی قبلی را نشان می‌دهد */
function gate(){if(LEGACY)return legacySkip||settings().lgOff?obHide():legacyGate();if(!docs.has('pack')){if(!ob)ob={step:0,name:'',goals:new Set(),sty:'',min:15,off:new Set(),wake:'07:30',bed:'23:30',pick:null,rem:true};return obStep()}obHide()}

function legacyGate(arm){const days=feedDays().length;
  obShow(`<img class="obi" src="icons/icon.svg" alt=""><h1>اپ به‌روز شد</h1><p class="obp">${days?`${fa(days)} روز نوشته و ثبتت سر جایش است.`:'ثبت‌هایت سر جایشان هستند.'} فایل برنامه‌ات را یک بار وارد کن تا همه‌چیز مثل قبل شود.</p>
   <button class="pri" id="lgFile">⬆️ وارد کردن فایل برنامه</button><button class="btn full" id="lgBack">💾 اول پشتیبان می‌گیرم</button><button class="btn full" id="lgSkip">فعلاً بدون برنامه ادامه می‌دهم</button>
   <button class="ghost" id="lgNew">${arm?'مطمئنم؛ برنامه‌ی تازه بساز (نوشته‌ها می‌مانند)':'فایلی ندارم؛ برنامه‌ی تازه می‌سازم'}</button>`)}

const obDots=()=>`<div class="obd" aria-label="مرحله‌ی ${fa(ob.step)} از ۴">${[1,2,3,4].map(i=>`<i class="${i<=ob.step?'on':''}"></i>`).join('')}</div>`;
/* پایه: چند مورد که خودشان تیک می‌خورند؛ بعد روتین هر هدف که کنار گذاشته نشده */
const obItems=()=>BASIC.map(x=>({...x,g:''})).concat([...ob.goals].filter(g=>ROUT[g]&&!ob.off?.has(g)).flatMap(g=>makeRout(g).filter(x=>!x.x)));
const obWhy=c=>({forget:NATIVE&&'صبح و شب یک یادآور کوتاه داری',busy:c&&'هر تمرین دوره یک نسخه‌ی دو دقیقه‌ای هم دارد',bored:c&&'تمرین هر روز دوره فرق می‌کند',lost:c&&'در هر تمرین، فقط قدم بعدی را می‌بینی'})[ob.sty];
function obStep(){const s=ob.step,nx=(n,l='بعدی',dis)=>`<div class="obn"><button class="btn" data-ob="${n-2}">قبلی</button><button class="pri" data-ob="${n}" ${dis?'disabled':''}>${l}</button></div>`;
  if(s===0)return obShow(`<img class="obi" src="icons/icon.svg" alt=""><h1>روزنگار</h1><p class="obp">حال، عادت‌ها و روزهایت، یک‌جا</p>
   <label class="lab" for="obName">با چه اسمی صدایت کنیم؟ (اختیاری)</label><input class="field" id="obName" maxlength="30" value="${esc(ob.name)}" autocomplete="off">
   <button class="pri" data-ob="1">شروع</button><button class="btn full" id="obFile">از قبل فایل پشتیبان دارم</button>
   <p class="note obf">🔒 ثبت‌نام لازم نیست. نوشته‌هایت فقط روی گوشی خودت می‌مانند.</p>`);
  if(s===1)return obShow(`${obDots()}<h1>این روزها چه چیزی برایت مهم است؟</h1><p class="obp">یکی دو مورد کافی است.</p>
   <div class="obg">${GOALS.map(g=>`<button data-goal="${g.k}" class="${ob.goals.has(g.k)?'on':''}" aria-pressed="${ob.goals.has(g.k)}"><span>${g.e}</span>${g.l}</button>`).join('')}</div>
   <div class="obn"><button class="btn" data-ob="0">قبلی</button><button class="pri" data-ob="2" ${ob.goals.size?'':'disabled'}>بعدی</button></div>`);
  if(s===2)return obShow(`${obDots()}<h1>وقتی کار تازه‌ای را شروع می‌کنی، معمولاً چه می‌شود؟</h1><p class="obp">یادآوری و اندازه‌ی تمرین را با همین تنظیم می‌کنیم.</p>
   ${STYLES.map(([k,e,l])=>`<button class="opt ${ob.sty===k?'on':''}" data-obsty="${k}" aria-pressed="${ob.sty===k}"><span>${e}</span>${l}</button>`).join('')}${nx(3)}`);
  if(s===3)return obShow(`${obDots()}<h1>روزی چقدر وقت می‌گذاری؟</h1><div class="quick big3">${[5,15,30].map(m=>`<button data-obmin="${m}" class="${ob.min===m?'on':''}" aria-pressed="${ob.min===m}">${fa(m)} دقیقه</button>`).join('')}</div>
   <h1 style="margin-top:34px">روزت کی شروع و تمام می‌شود؟</h1><div class="times"><label>⏰ بیداری<input class="field" type="time" id="obW" value="${ob.wake}"></label><label>🛌 خواب<input class="field" type="time" id="obB" value="${ob.bed}"></label></div>${nx(4,'دیدن پیشنهاد')}`);
  const gs=[...ob.goals].filter(g=>ROUT[g]),c=courseFor(gs),why=obWhy(c),row=(e,t,d,k)=>`<label class="sw2 obh"><span class="be">${e}</span><span class="bt"><b>${t}</b><small>${d}</small></span><input type="checkbox" data-obk="${k}" ${ob.off.has(k)?'':'checked'}></label>`;
  obShow(`${obDots()}<h1>پیشنهاد ما برای شروع</h1><p class="obp">هر کدام را نخواستی، بردار. بعداً هم می‌توانی عوضشان کنی.</p>
   <div class="sec">${gs.length>1?'روتین‌ها':'روتین'}</div><div class="card mlist">${gs.map(g=>row(goalOf(g).e,ROUT[g].l,ROUT[g].d,g)).join('')}</div>
   ${c?`<div class="sec">دوره</div><div class="card mlist">${row(c.emoji,c.title,crMeta(c),'course')}</div>`:''}
   ${why?`<p class="note" style="margin:0 0 12px">گفتی «${STYLES.find(x=>x[0]===ob.sty)[2]}»؛ پس ${why}.</p>`:''}
   ${NATIVE?`<label class="sw2 card" style="padding:12px 16px"><span>🔔 صبح و شب یادآوری کن</span><input type="checkbox" id="obRem" ${ob.rem?'checked':''}></label>`:''}
   <button class="ghost" id="obDone">بدون سؤال اضافه شروع می‌کنم</button>
   <div class="obn"><button class="btn" data-ob="3">قبلی</button><button class="pri" id="obBuild">بزن بریم</button></div>`)}
/* build: اول سؤال‌های روتین می‌آیند و بعد آموزش کوتاه */
function obFinish(build){const L=obItems().filter(x=>ob.pick?ob.pick.has(rKey(x)):x.h!=='bed'&&x.h!=='tasks3'),p=buildPack({items:L.length?L:BASIC,wake:ob.wake,bed:ob.bed}),gl=[...ob.goals],on=gl.filter(k=>ROUT[k]&&!ob.off?.has(k)),cr=ob.off&&!ob.off.has('course')?courseFor(gl):null,g=ob.goals,T=k=>TRACKERS.find(x=>x.k===k);
  const track=[...new Set([g.has('calm')&&'stress',(g.has('sleep')||g.has('body')||!g.size)&&'energy'].filter(Boolean))].map(T);
  const set=[['pack',p]];
  /* از نسخه‌ی قبلی: برنامه‌ی قدیمی به سطل بازیافت می‌رود و روزهای گذشته با همان برنامه می‌مانند */
  if(ob.legacy&&(docs.get('tpl')||docs.get('routines'))){const o=tpl().days,w={};toTrash('plan','🗓️ برنامه‌ی قبلی',{pack:null,tpl:docs.get('tpl')||null,routines:docs.get('routines')||null});
    ALLD.forEach(d=>{const c=diffDay(o[d]||[],p.tpl[d]||[]);if(c)w[d]=c});set.push(['tpl',null],['routines',null],['tplHist',{p:hist().concat([{until:today(),w}])}])}
  const rt={};on.forEach(k=>{const X=L.filter(x=>x.g===k);if(X.length)rt[k]=rtEntry(k,X)});if(on.length)set.push(['rt',{g:rt}]);
  set.push(['settings',{...settings(),name:ob.name,goals:gl,sty:ob.sty||'',min:ob.min||15,offSec:['chakra',...(g.has('love')?[]:['love'])],...(track.length?{track}:{})}]);
  putMany(set);loadPack();
  if(NATIVE&&!natRem()){saveRem(REMIND.map(r=>({...r,on:ob.rem})));if(ob.rem&&!NATIVE.notifAllowed())NATIVE.askNotif()}
  if(cr)startCourse(cr.id,gl.find(x=>cr.goals.includes(x)));
  on.forEach(k=>goalOn(k,build?null:[]));syncGoals();
  ob=null;obHide();show('today');if(build&&on.length){tourDue=true;return openRout(on[0],on.slice(1))}setTimeout(tour,350)}
W.addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;
  if(b.id==='lgFile'||b.id==='obFile')return $('restoreFile').click();
  if(b.id==='lgBack')return doBackup();
  if(b.id==='lgSkip'){legacySkip=true;setSettings({lgOff:1});obHide();return toast('بعداً از «آمار» واردش کن.')}
  if(b.id==='lgNew'){if(b.dataset.arm||b.textContent.startsWith('مطمئنم')){ob={step:1,name:settings().name||'',goals:new Set(),sty:'',min:15,off:new Set(),wake:'07:30',bed:'23:30',pick:null,rem:true,legacy:true};return obStep()}return legacyGate(true)}
  const keep=()=>{const y=W.scrollTop;obStep();W.scrollTop=y};
  if(b.dataset.goal){const g=b.dataset.goal;if(ob.goals.has(g))ob.goals.delete(g);else{if(ob.goals.size>1)ob.goals.delete([...ob.goals][0]);ob.goals.add(g)}ob.off=new Set();return keep()}
  if(b.dataset.obsty){ob.sty=b.dataset.obsty;return keep()}
  if(b.dataset.obmin){ob.wake=$('obW').value||ob.wake;ob.bed=$('obB').value||ob.bed;ob.min=+b.dataset.obmin;return keep()}
  if(b.dataset.ob){if($('obName'))ob.name=$('obName').value.trim();if($('obW')){ob.wake=$('obW').value||ob.wake;ob.bed=$('obB').value||ob.bed}if(ob.legacy&&b.dataset.ob==='0'){ob=null;return legacyGate()}ob.step=+b.dataset.ob;return obStep()}
  if(b.id==='obDone')obFinish();if(b.id==='obBuild')obFinish(true)});
W.addEventListener('change',ev=>{const p=ev.target.dataset.obk;if(p)ev.target.checked?ob.off.delete(p):ob.off.add(p);if(ev.target.id==='obRem')ob.rem=ev.target.checked});

/* ---------- آموزش: روی خود صفحه، قدم‌به‌قدم ---------- */
const TOUR=[['.checkin,#ciOpen','صبح‌ها از اینجا شروع کن','خواب دیشب و حال صبح.'],
 ['.quickrow','هر وقت حست عوض شد','حالت را ثبت کن، بنویس یا ابزارها را باز کن.'],
 ['.sec-goal','هدف تو','کارهای امروز این هدف و ابزارهایش، یک‌جا. بازش کن.'],
 ['.sec-course','دوره‌ها و روتین‌ها','دوره را ادامه بده یا یک روتین تازه بساز.'],
 ['.sec-plan','برنامه‌ی روز تو','دایره: تیک. اسم: ویرایش.'],
 ['nav [data-v=feed]','دفتر','همه‌ی نوشته‌ها و حال‌هایت اینجاست.'],
 ['nav [data-v=bucket]','باکت‌لیست','ایده‌ها، کتاب، فیلم و خرید.'],
 ['nav [data-v=habits]','عادت‌ها','پیشرفت عادت‌هایت را ببین.'],
 ['nav [data-v=stats]','آمار و تنظیمات','نمودارها، یادآورها و پشتیبان‌گیری.']];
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
