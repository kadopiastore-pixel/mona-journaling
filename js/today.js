/* ---------- امروز ---------- */
const myName=()=>(settings().name??PK.name??'').trim();
function greet(k){if(k!==today())return['مرور این روز','s4'];const h=new Date().getHours(),n=myName()?' '+esc(myName()):'';return h<5?[`هنوز بیداری${n}؟`,'m3']:h<12?[`سلام${n}، صبح بخیر`,'s5']:h<17?[`سلام${n}، روزت بخیر`,'s4']:h<20?[`سلام${n}، عصر بخیر`,'s4']:[`سلام${n}، شب بخیر`,'m4']}
const hello=k=>{const[t,i]=greet(k);return`<div class="hello"><img src="${ST[i]}" alt="" draggable="false"><b>${t}</b></div>`};
/* باز و بسته بودن کارت‌ها بعد از هر تیک حفظ می‌شود */
const accState={};document.addEventListener('toggle',e=>{const a=e.target.dataset&&e.target.dataset.acc;if(a)accState[a]=e.target.open},true);
const acc=(k,cls,col,title,small,body,def)=>`<details class="card acc ${cls}" data-acc="${k}" ${(accState[k]??def)?'open':''}><summary><span class="sw" style="--c:${col}" aria-hidden="true"></span><div class="st"><b>${title}</b><small>${small}</small></div><span class="chev" aria-hidden="true"></span></summary>${body}</details>`;
let planAll=false;
let ciOpen=null; /* null = خودکار */
const ciDone=(k,d)=>!!(docs.get(amId(k))&&d.sleep.bed&&d.sleep.wake);
let sfOpen=false;
function checkinCard(k,d){
  const s=d.sleep,dur=sleepDur(s),am=docs.get(amId(k)),isT=k===today(),slDone=!!(s.q&&s.bed&&s.wake);
  const sumSleep=`<span class="mi">${s.q?`<span class="fe" style="--fc:var(${MOODS[s.q][1]});width:28px;height:28px">${svgFace(s.q,true)}</span>`:'😴'}<span><b>${durTxt(dur)}</b><small>${faT(s.bed)} تا ${faT(s.wake)}</small></span></span>`;
  if(ciDone(k,d)&&ciOpen!==k)return`<button class="card mini" id="ciOpen" aria-label="ویرایش خواب و حال صبح">${sumSleep}<span class="mi">${face(am.mood,28)}<span><b>${MOODS[am.mood][0]}</b><small>حال صبح</small></span></span><span class="ed">✏️</span></button>`;
  const sq=[5,4,3,2,1].map(n=>`<button class="mood ${s.q===n?'on':''}" data-sq="${n}" aria-pressed="${s.q===n}"><span class="fe" style="--fc:var(${MOODS[n][1]})">${svgFace(n,true)}</span>${SLEEPQ[n][0]}</button>`).join('');
  const mood=[5,4,3,2,1].map(n=>`<button class="mood ${am?.mood===n?'on':''}" data-am="${n}" aria-pressed="${am?.mood===n}">${face(n,44)}${MOODS[n][0]}</button>`).join('');
  const sleepOpen=!slDone||ciOpen===k;
  return`<div class="card checkin">
   ${sleepOpen?`<div class="ciq">😴 ${isT?'دیشب چطور خوابیدی؟':'خواب شب قبل چطور بود؟'}</div>
   <div class="moods sm ${s.q?'picked':''}">${sq}</div>
   <div class="times"><label>🛌 ساعت خواب<input class="field" type="time" data-sl="bed" value="${s.bed}"></label><label>⏰ ساعت بیداری<input class="field" type="time" data-sl="wake" value="${s.wake}"></label></div>
   ${dur?`<div class="dur">🛌 <b>${durTxt(dur)}</b> خواب ${dur<360?'😕 کم بود':dur>=420&&dur<=540?'👌':''}</div>`:''}
   <p class="hint">ساعت واقعی را بزن، حتی بعد از نیمه‌شب.</p>
   <details class="sf" ${sfOpen||s.f.length?'open':''}><summary>چه چیزی روی خوابت اثر گذاشت؟ ${s.f.length?`<small>${fa(s.f.length)} مورد</small>`:''}</summary>
   <div class="acts">${SFACT.map(([key,l])=>`<button class="act ${SFACT_POS.has(key)?'pos':'neg'} ${s.f.includes(key)?'on':''}" data-sf="${key}" aria-pressed="${s.f.includes(key)}">${l}</button>`).join('')}</div></details>`
   :`<button class="sdone" id="ciOpen">${sumSleep}<span class="ed">✏️</span></button>`}
   <div class="cisep"></div>
   <div class="ciq">${isT?'☀️ امروز صبح چه حسی داری؟':'☀️ آن روز صبح چه احساسی داشتی؟'}</div>
   <div class="moods ${am?'picked':''}">${mood}</div>
   ${am?`<div class="done-line"><button class="btn sm" data-e="${amId(k)}">📝 یادداشت</button>${ciDone(k,d)?'<button class="btn sm" id="ciClose">✓ بستن</button>':''}</div>`:''}
  </div>`}
function weekCard(k){const w=weekStartOf(k),l=bucket().filter(x=>x.wk===w&&!placed(x)&&!bDone(x));if(!l.length)return'';
  return`<div class="card"><h2>📌 برای این هفته</h2>${l.map(it=>`<div class="bk" style="background:var(--chip)"><button class="t" data-bopen="${it.id}">${it.e} ${esc(it.t)}</button><button class="go" data-bopen="${it.id}">📅 بچین</button></div>`).join('')}</div>`}
function chakraCard(k){const c=CHAKRA[wdOf(k)],r=(l,v)=>v?`<div class="dr"><span class="di">${l[0]}</span><div><small>${l[1]}</small><p>${esc(v)}</p></div></div>`:'';
  return`<details class="card acc chak" data-acc="chak" ${accState.chak?'open':''} style="--cc:${c.col}"><summary><span class="sw" style="--c:${c.col}" aria-hidden="true"></span><div class="st"><b>${c.e} روز ایجاد تعادل در چاکرای ${c.n}</b><small>«${esc(c.sl)}»</small></div><span class="chev" aria-hidden="true"></span></summary>
   <div class="chakbody" style="--c:${c.col}"><p class="note" style="margin:0 0 6px">بر پایه‌ی باور است، نه توصیه‌ی پزشکی.</p>${r(['🕉️','مانترا'],c.m)}${r(['🧘‍♀️','آسانا'],c.a)}${r(['✨','کارهای امروز'],c.d)}${r(['🍎','خوراکی هم‌رنگ'],c.f)}${r(['🌸','رایحه'],c.sc)}${r(['💎','سنگ'],c.st)}${r(['🌊','عنصر'],c.el)}${r(['🗣️','سوتراها'],c.s)}${r(['🙏','هوئوپونوپونو'],c.h)}</div></details>`}
/* خط زیر «غذای امروز»: وعده‌ی بعدی از روی ساعت؛ بعد از آخرین وعده، اولین وعده‌ی فردا. آشپزی وعده نیست */
const isMeal=x=>x.mk&&x.h!=='cook'&&x.h!=='prep'&&!/^آشپزی|^[^:]*(ناهار|شام) فردا/.test(x.l);
function nextMeal(k,plan,hm){const L=plan.filter(isMeal),f=(x,d,p)=>x?`${p}${faT(x.t)} · ${esc(fill(x.l,d))}`:'';if(k!==today())return f(L[0],k,'');
  const n=L.find(x=>x.t>=hm);if(n)return f(n,k,'بعدی: ');const t=shift(k,1);return f(planFor(t).find(isMeal),t,'فردا ')||'وعده‌های امروز تمام شد'}
function mealCard(k,plan){const L=plan.filter(x=>x.mk||x.c==='food'&&!/زنجبیل/.test(x.l)||x.h==='prep'||x.h==='cook');if(!L.some(x=>x.mk))return'';
  const now=new Date(),hm=String(now.getHours()).padStart(2,'0')+':'+String(now.getMinutes()).padStart(2,'0'),nx=nextMeal(k,plan,hm);
  return`<details class="card acc sec-meal" data-acc="meal" ${accState.meal?'open':''}><summary><span class="sw" style="--c:#65a30d" aria-hidden="true"></span><div class="st"><b>🍽️ غذای ${k===today()?'امروز':'این روز'}</b><small>${nx}</small></div><span class="chev" aria-hidden="true"></span></summary>
   <ul class="ml">${L.map(x=>`<li><span class="tm">${faT(x.t)}</span><span>${x.e}</span><button class="lb" data-edit="${x.id}">${esc(fill(x.l,k))}${x.n?' <i class="inf">ⓘ</i>':''}</button></li>`).join('')}</ul></details>`}
/* نوشته‌های قدیمی هست ولی فایل برنامه هنوز وارد نشده */
const legacyCard=()=>LEGACY&&settings().lgOff!==2?'<div class="card install"><span style="font-size:24px">🍽️</span><p><b>برنامه‌ات هنوز وارد نشده</b><small>فایل «همه‌چیز با هم» را انتخاب کن.</small></p><button class="btn sm" id="lgPlan">وارد کردن</button><button class="btn sm" id="lgHide" aria-label="بستن این پیام">×</button></div>':'';
/* آب داخل برنامه‌ی روز */
function waterStrip(k,d){if(k>today())return'';const ginger=!!d.habits.ginger,hasWarm=!!habitMeta().ginger||!!settings().warm;return`<div class="sec-water"><div class="ciq">💧 نوشیدن آب <small>${fa(d.water)} از ۸${hasWarm&&ginger?' + 🍯':''}</small></div>
   ${hasWarm?`<button class="warmd ${ginger?'on':''}" id="gingerCup" aria-pressed="${ginger}"><span>🍯</span><div><b>آب ولرم با لیمو، عسل و زنجبیل</b><small>${ginger?'نوشیدم':'یک لیوان، جدا از ۸ لیوان آب'}</small></div><i aria-hidden="true">${ginger?'✓':''}</i></button>`:''}
   <div class="cups">${[1,2,3,4,5,6,7,8].map(n=>`<button class="cup ${n<=d.water?'on':''}" data-cup="${n}" aria-label="لیوان ${fa(n)}" aria-pressed="${n<=d.water}"></button>`).join('')}</div>${hasWarm?'':'<button class="ghost" id="addWarm">➕ آب ولرم با لیمو و عسل</button>'}</div><div class="cisep"></div>`}
/* الان نوبت چیست: آخرین کار عقب‌افتاده‌ی امروز، وگرنه کار بعدی */
const nowOf=(plan,isOn,hm)=>{const L=plan.filter(x=>!isOn(x));return L.filter(i=>i.t<=hm).at(-1)||L[0]};
function nowCard(k,plan,isOn,hm){const L=plan.filter(x=>!isOn(x)),x=nowOf(plan,isOn,hm);
  if(!x)return plan.length?'<div class="card sec-now"><h2>⏭️ الان <small>کارهای امروز تمام شد</small></h2></div>':'';const c=x.col||(CAT[x.c]||CAT.rest)[1];
  return`<div class="card sec-now"><h2>⏭️ ${x.t<=hm?'الان':'کار بعدی'} <small>${fa(L.length)} کار مانده</small></h2><ul class="tl"><li class="it now" style="--c:${c}"><span class="tm">${faT(x.t)}</span><span class="em">${x.e||'•'}</span><button class="lb" data-edit="${x.id}">${esc(fill(x.l,k))}${x.n?' <i class="inf">ⓘ</i>':''}</button></li></ul><div class="row2">${x.act&&GO[x.act]?`<button class="btn" data-cx="go|${x.act}">${GO[x.act][0]} ${GO[x.act][1]}</button>`:''}<button class="pri" data-ck="${x.id}">✓ انجام شد</button></div></div>`}
function planCard(k,d,plan,isOn,nowId){const t=today(),isT=k===t,past=isT?Math.max(plan.findIndex(x=>x.id===nowId),0):0,hm=new Date().toTimeString().slice(0,5),nx=isT&&nowOf(plan,isOn,hm),list=(planAll?plan:plan.slice(past)).filter(x=>x!==nx);
  const doneN=plan.filter(isOn).length;
  return`<div class="card sec-plan"><h2>🗓️ ${isT?'برنامه‌ی امروز':'برنامه‌ی این روز'} <small>${fa(doneN)} از ${fa(plan.length)} انجام شد</small></h2>
   ${waterStrip(k,d)}
   ${past?`<button class="ghost past" id="planAll" aria-expanded="${planAll}">${planAll?'بستن ساعت‌های قبل':`ساعت‌های قبل (${fa(past)})`}</button>`:''}
   ${plan.length?`<ul class="tl">${list.map(x=>{const c=x.col||(CAT[x.c]||CAT.rest)[1],on=isOn(x);return`<li class="it ${on?'done':''} ${x.id===nowId?'now':''}" style="--c:${c}"><span class="tm">${faT(x.t)}</span><span class="em">${x.e||'•'}</span><button class="lb" data-edit="${x.id}">${esc(fill(x.l,k))}${x.n?' <i class="inf">ⓘ</i>':''}</button><button class="ck ${on?'on':''}" data-ck="${x.id}" aria-label="${esc(fill(x.l,k))} انجام شد" aria-pressed="${on}">${on?'✓':''}</button></li>`}).join('')}</ul>`:`<div class="empty" style="padding:8px 0 14px">هنوز برنامه‌ای نداری.</div>`}
   <div class="row2"><button class="btn sm" id="addItem">➕ کار تازه</button><button class="btn sm" data-lib="plan">💡 پیشنهادها</button></div>
   ${d.plan?`<p style="text-align:center;margin:8px 0 0"><button class="btn sm" id="resetDay">↩️ بازگردانی برنامه‌ی معمول ${WD[wdOf(k)]}</button></p>`:''}</div>`}
function todayView(){
  const k=cur,t=today(),d=dayDoc(k),plan=planFor(k),i=dayIdx(k),isT=k===t;
  const now=new Date(),hm=String(now.getHours()).padStart(2,'0')+':'+String(now.getMinutes()).padStart(2,'0');
  let nowId=null;if(isT)plan.forEach(x=>{if(x.t<=hm)nowId=x.id});
  const acts=k<=t?actsOn(k):new Set(),isOn=x=>x.h?(!!d.habits[x.h]||acts.has(x.h)):!!d.done[x.id];
  /* امروز فقط با کارهایی سنجیده می‌شود که وقتشان رسیده، نه با کل روز */
  const due=isT?plan.filter(x=>x.t<=hm||isOn(x)):plan,doneN=plan.filter(isOn).length,pct=due.length?Math.round(doneN/due.length*100):0;
  const hr=now.getHours(),night=isT&&(hr>=18||hr<4);
  const standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone,ginger=!!d.habits.ginger,hasWarm=!!habitMeta().ginger||!!settings().warm;
  const gratN=d.grat.filter(Boolean).length,nq=NIGHT_Q.filter(([q])=>!(settings().offQ||[]).includes(q)),nightN=nq.filter(([q])=>d[q]).length+(d.note?1:0);
  /* مرور شب: روزها پنهان؛ عصرها بالای صفحه؛ روزهای گذشته پایین */
  const nightBox=isT&&!night?'':acc('night','sec-night','#64748b',isT?'🌙 مرور امشب':'🌙 مرور شب',nightN?`${fa(nightN)} بخش نوشته شده`:'بین ما، روزت و سؤال امروز',`<div>
   <div class="lsec"><div class="q">💞 امشب بین ما</div>
    <div class="lmood">${LM.map((e,n)=>`<button data-lm="${n+1}" class="${d.lmood===n+1?'on':''}" aria-pressed="${d.lmood===n+1}" aria-label="حال رابطه ${fa(n+1)} از ۵">${lmFace(n+1)}</button>`).join('')}</div>
    <div class="lab">🌟 امروز چه چیزی بین ما خوب بود؟</div><textarea class="field" data-day="lgood" placeholder="یک لحظه، یک حرف یا یک کار کوچک">${esc(d.lgood)}</textarea><button class="btn sm" id="toMem" style="margin-top:6px;color:#e11d48">📦 ذخیره در خاطره‌ها</button>
    <div class="lab">🌧️ چه چیزی می‌توانست بهتر باشد؟</div><textarea class="field" data-day="lbad" placeholder="بدون قضاوت، فقط بنویس">${esc(d.lbad)}</textarea></div>
   <div class="q nq">🌙 روزت چطور گذشت؟</div>
   ${nq.map(([key,l])=>`<div class="lab">${l}</div><textarea class="field" data-day="${key}" aria-label="${l}">${esc(d[key]||'')}</textarea>`).join('')}
   <div class="lab">📝 هر چیزی را که دوست داری، اینجا بنویس</div><textarea class="field" data-day="note" aria-label="یادداشت آزاد">${esc(d.note)}</textarea>
   ${promptCard(k)}</div>`,!isT);
  $('v-today').innerHTML=`
  <div class="daynav"><button class="rnd" id="dNext" aria-label="روز بعد">›</button><div class="c"><b>${isT?'امروز، ':''}${fmt(k,{weekday:'long'})}</b><small>${fmt(k,{day:'numeric',month:'long',year:'numeric'})}</small></div><button class="rnd" id="dPrev" aria-label="روز قبل">‹</button></div>
  ${!isT?`<p style="text-align:center;margin:-6px 0 10px"><button class="btn sm" id="dToday">برگشت به امروز</button></p>`:''}
  ${installEvt&&!standalone&&!NATIVE?`<div class="card install"><span style="font-size:26px">📲</span><p><b>نصب روی گوشی</b></p><button class="btn sm" id="doInstall">نصب</button></div>`:''}
  ${legacyCard()}
  ${isT?backupNudge():''}
  ${hello(k)}
  ${isT&&night?nightBox:''}
  ${isT?focusChip():''}
  ${checkinCard(k,d)}
  ${!isT||docs.get(amId(k))?`<div class="quickrow qsoft"><button data-act="mood">😊<span>الان چه حسی داری؟</span></button><button data-act="write">✍️<span>بنویس</span></button><button data-act="tools">🧰<span>ابزارها</span></button></div>`:''}
  ${isT?nowCard(k,plan,isOn,hm)+courseCard(1):''}
  ${importantCard(k)}
  ${planCard(k,d,plan,isOn,nowId)}
  ${mealCard(k,plan)}
  <div class="card sec-tasks"><h2>🎯 سه کار مهم ${isT?'امروز':''} <small>${fa(d.tasks.filter(x=>x.t&&x.d).length)} از ۳</small></h2>
   ${d.tasks.map((x,n)=>`<div class="task ${x.d?'done':''}"><input type="checkbox" data-day="tasks.${n}.d" ${x.d?'checked':''} aria-label="هدف ${fa(n+1)} انجام شد"><input class="field" data-day="tasks.${n}.t" value="${esc(x.t)}" aria-label="کار مهم ${fa(n+1)}" placeholder="${['کار مهم اول','کار مهم دوم','کار مهم سوم'][n]}"></div>`).join('')}</div>
  ${chakraCard(k)}
  ${clsCard(k,d)}
  ${weekCard(k)}
  ${in369(k)?`<div class="card c369"><h2>✨ تکنیک ۳-۶-۹ <small>روز ${fa(day369(k))} از ۲۱</small></h2><div class="bar369"><span style="width:${Math.round(day369(k)/21*100)}%"></span></div><div class="lab" style="margin-top:12px">جمله‌ی من (زمان حال، مثبت و کوتاه)</div><input class="field" id="m369" value="${esc(sen369())}" placeholder="مثلاً: من با آرامش هر روز به هدفم نزدیک‌تر می‌شوم."><p class="note" style="margin:8px 0 0">صبح ۳ بار، عصر ۶ بار، شب ۹ بار بنویس.</p></div>`:''}
  ${trackCard(k,d)}
  <div class="card hero"><div class="ring"><svg viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="15.9" fill="none" stroke="var(--chip)" stroke-width="3.4"/><circle cx="18" cy="18" r="15.9" fill="none" stroke="${pct>=80?'var(--m5)':pct>=50?'var(--m4)':'var(--acc)'}" stroke-width="3.4" stroke-linecap="${pct?'round':'butt'}" pathLength="100" stroke-dasharray="${Math.min(pct,100)} 100" transform="rotate(-90 18 18)"/></svg><b>${fa(pct)}٪</b></div><div><p class="quote">${esc(night?PM[i%PM.length]:AM[i%AM.length])}</p><small class="hmeta">${doneN?`✓ ${fa(doneN)} کار انجام شده`:(isT?'از یک کار کوچک شروع کن':'کاری تیک نخورده')}${isT?' · تا این ساعت':''}</small></div></div>
  ${isT&&night?'':nightBox}
`;
  applyHidden();
}
/* شکرگزاری امروز، در «دفتر» */
function gratCard(){const k=today(),d=dayDoc(k),isT=true,gratN=d.grat.filter(Boolean).length;return acc('grat','sec-grat','#f59e0b','🙏 شکرگزاری روز',gratN?`${fa(gratN)} از ۳ نوشته شده`:'سه چیز کوچک و واقعی',`<div>${d.grat.map((g,n)=>`<div class="task"><span class="num">${fa(n+1)}</span><input class="field" data-day="grat.${n}" value="${esc(g)}" aria-label="شکرگزاری ${fa(n+1)}" placeholder="امروز بابت این قدردانم…"></div>`).join('')}</div>`,isT&&gratN<3)}
const SECS=[['hero','✨ جمله‌ی روز و درصد پیشرفت','.hero'],['checkin','😴 خواب و حال صبح','.checkin,#ciOpen.mini'],['tasks','🎯 سه کار مهم','.sec-tasks'],['now','⏭️ الان نوبت چیست','.sec-now'],['water','💧 نوشیدن آب','.sec-water'],['meal','🍽️ برنامه‌ی غذایی','.sec-meal'],['chakra','🕉️ کارت چاکرا','.chak'],['course','🎓 دوره‌ها و روتین‌ها','.sec-course'],['plan','🗓️ برنامه‌ی روز','.sec-plan'],['cls','🎧 کلاس من','.sec-cls'],['m369','✨ تکنیک ۳-۶-۹','.c369'],['night','🌙 مرور شب','.sec-night'],['love','💞 امشب بین ما','.lsec'],['prompt','💭 سؤال روز','.sec-prompt']];
const secOk=k=>k==='meal'?!!MW:k==='m369'?!!M369:true;
function applyHidden(){const off=settings().offSec||[];SECS.forEach(([k,,sel])=>{if(off.includes(k))document.querySelectorAll('#v-today '+sel.split(',').join(',#v-today ')).forEach(el=>el.remove())});
  /* عنوان گروهی که چیزی زیرش نمانده */document.querySelectorAll('#v-today .sec.day').forEach(h=>{const n=h.nextElementSibling;if(!n||n.matches('.sec.day'))h.remove()})}
function setPath(o,p,v){const a=p.split('.');let x=o;for(let i=0;i<a.length-1;i++)x=x[a[i]];x[a[a.length-1]]=v}
const rerender=()=>{const y=scrollY;refresh();scrollTo(0,y)};
const dayInput=ev=>{const f=ev.target.dataset.day;if(!f)return;const d=dayDoc(cur);
  const v=ev.target.type==='checkbox'?ev.target.checked:ev.target.value;setPath(d,f,v);
  if(ev.target.type==='checkbox'){saveDay(cur,d);rerender()}else saveDayLater(cur,d)};
$('v-today').addEventListener('input',dayInput);$('v-feed').addEventListener('input',ev=>{if(ev.target.dataset.day){cur=today();dayInput(ev)}});
$('v-today').addEventListener('change',ev=>{const f=ev.target.dataset.sl;if(!f)return;const d=dayDoc(cur),was=ciDone(cur,d);d.sleep[f]=ev.target.value;saveDay(cur,d);if(!was&&ciDone(cur,d)&&ciOpen!==cur)toast('✓ خواب و حال صبح ثبت شدند.');
  if(f==='wake'&&autoOn(d,'wake',cur)&&!d.habits.wake)toast('☀️ بیداری ثبت شد.');rerender()});
const dayClick=ev=>{
  const b=ev.target.closest('button');if(!b)return;const d=dayDoc(cur);
  if(b.id==='planAll'){planAll=!planAll;return rerender()}
  if(b.id==='dPrev'){cur=shift(cur,-1);ciOpen=null;return rerender()}
  if(b.id==='dNext'){cur=shift(cur,1);ciOpen=null;return rerender()}
  if(b.id==='dToday'){cur=today();return rerender()}
  if(b.id==='doInstall'&&installEvt){installEvt.prompt();installEvt.userChoice.finally(()=>{installEvt=null;rerender()});return}
  if(b.id==='ciOpen'){ciOpen=cur;return rerender()}
  if(b.id==='ciClose'){ciOpen=null;return rerender()}
  if(b.id==='lgHide'){setSettings({lgOff:2});toast('بعداً از «آمار» واردش کن.');return rerender()}
  if(b.id==='lgPlan')return $('restoreFile').click();
  if(b.id==='addWarm'){setSettings({warm:true});return rerender()}
  if(b.id==='gingerCup'){d.habits.ginger=!d.habits.ginger;saveDay(cur,d);return rerender()}
  if(b.dataset.sq){const n=+b.dataset.sq;d.sleep.q=d.sleep.q===n?0:n;saveDay(cur,d);return rerender()}
  if(b.dataset.sf){sfOpen=true;const f=b.dataset.sf,a=d.sleep.f;a.includes(f)?a.splice(a.indexOf(f),1):a.push(f);saveDay(cur,d);return rerender()}
  if(b.dataset.am){const n=+b.dataset.am,id=amId(cur),e=docs.get(id);
    const ts=e?e.ts:(cur===today()?Date.now():new Date(dateOf(cur).setHours(8,0,0,0)).getTime());
    put(id,{...(e||{}),ts,mood:n,acts:e?.acts||[],note:e?.note||'',grat:e?.grat||['','','']});toast(`حال صبحت ثبت شد: ${MOODS[n][2]} ${MOODS[n][0]}`);if(!e&&ciDone(cur,d))ciOpen=null;return rerender()}
  if(b.id==='toMem'){if(!d.lgood.trim())return toast('اول بنویس امروز چه چیزی خوب بود.');const L=loveDoc(),m=L.mem.find(x=>x.day===cur);if(m)m.t=d.lgood;else L.mem.push({id:Date.now().toString(36),k:cur,day:cur,e:'🌟',t:d.lgood});put('love',L);toast('📦 در خاطره‌ها ذخیره شد.');return}
  if(b.dataset.lm){const n=+b.dataset.lm;d.lmood=d.lmood===n?0:n;saveDay(cur,d);return rerender()}
  if(b.dataset.cup){const n=+b.dataset.cup;d.water=d.water===n?n-1:n;saveDay(cur,d);if(d.water===8)toast('💧 ۸ لیوان آب کامل شد.');return rerender()}
  if(b.dataset.ck){const x=planFor(cur).find(i=>i.id===b.dataset.ck);if(!x)return;
    if(x.h){if(autoOn(d,x.h,cur)){autoMsg(x.h);return}if(!d.habits[x.h]&&entriesOf(cur).some(e=>(e.acts||[]).includes(x.h))){toast('این تیک از ثبت حال آمده؛ از «دفتر» ویرایشش کن.');return}d.habits[x.h]=!d.habits[x.h]}else{d.done[x.id]=!d.done[x.id];if(x.b&&d.done[x.id])toast('🎉 انجام شد و به «انجام‌شده‌ها» رفت.')}
    saveDay(cur,d);return rerender()}
  if(b.dataset.bopen)return openBucket(b.dataset.bopen);
  if(b.dataset.edit)return openItem(b.dataset.edit);
  if(b.id==='addItem')return openItem(null);
  if(b.id==='resetDay'){d.plan=null;saveDay(cur,d);toast('برنامه‌ی معمول این روز برگشت.');return rerender()}
};
$('v-today').addEventListener('click',dayClick);
['v-habits','v-feed'].forEach(v=>$(v).addEventListener('click',ev=>{if(ev.target.closest('[data-ck],[data-edit]')){cur=today();dayClick(ev)}}));

/* ---------- صفحه‌ی بالاآینده (sheet) + دکمه‌ی برگشت اندروید ---------- */
function openSheet(html){$('sheet').innerHTML=withHelp(html);$('sheet').hidden=false;$('sheet').scrollTop=0;document.body.style.overflow='hidden';if(location.hash!=='#s')location.hash='s'}
function hideSheet(){$('sheet').hidden=true;$('sheet').innerHTML='';document.body.style.overflow='';sheet=null}
function closeSheet(){if(location.hash==='#s'){hideSheet();history.back()}else hideSheet()}
addEventListener('hashchange',()=>{if(location.hash!=='#s'&&sheet)hideSheet()});

/* ---------- ویرایش برنامه ---------- */
/* موردهای یک‌باره (باکت‌لیست، مناسبت، ۳-۶-۹) فقط برای همان روزند */
const oneOff=x=>!!x.b||/^(m369|smusic$|s\d)/.test(x.id||'');
function openItem(id){
  const x=id?planFor(cur).find(i=>i.id===id):{id:null,t:'12:00',e:'⭐',l:'',c:'rest',h:'',n:''};
  sheet={kind:'item',id,x:{...x},o:{...x}};
  const meta=habitMeta(),w=WD[wdOf(cur)];
  openSheet(`<div class="wrap"><div class="top"><h1 style="margin:0">${id?'ویرایش کار':'کار تازه'}</h1><button class="x" data-close aria-label="بستن">×</button></div>
  ${x.n?`<div class="notebox">${esc(fill(x.n,cur))}</div>`:''}${x.act?`<button class="btn full" data-cx="go|${x.act}">${GO[x.act][0]} ${GO[x.act][1]}</button>`:''}
  <div class="lab">ساعت</div><input class="field" type="time" id="iT" value="${x.t}">
  <div class="lab">عنوان</div><input class="field" id="iL" value="${esc(x.l)}" placeholder="مثلاً قهوه با دوستان">
  ${x.l.includes('{')?'<p class="note">«{doc}» اسم مستند همان هفته و «{monthly}» کار ماهانه‌ی همان هفته را نشان می‌دهد.</p>':''}
  <div class="lab">جزئیات</div><textarea class="field" id="iN" placeholder="توضیح، منو، نکته…">${esc(x.n||'')}</textarea>
  <div class="lab">ایموجی: <b id="iEv" style="font-size:22px">${x.e}</b></div><div class="emo">${EMOJIS.map(e=>`<button data-emo="${e}">${e}</button>`).join('')}</div>
  <div class="lab">دسته و رنگ</div><div class="colors">${Object.entries(CAT).map(([c,[n,col]])=>`<button data-cat="${c}" class="${x.c===c?'on':''}" style="background:${col}">${n}</button>`).join('')}</div>
  <div class="lab">عادت مربوط (تیکش در «عادت‌ها» ثبت می‌شود)</div><select class="field" id="iH"><option value="">هیچ‌کدام</option><option value="__new">➕ عادت تازه با همین عنوان</option>${Object.entries(meta).map(([k,m])=>`<option value="${k}" ${x.h===k?'selected':''}>${m.e} ${esc(m.l)}</option>`).join('')}</select>
  ${id&&oneOff(x)?'<input type="radio" name="sc" value="day" checked hidden>':`<div class="lab">این تغییر برای کدام روزها باشد؟</div><div class="seg"><label><input type="radio" name="sc" value="day" checked> فقط همین روز (${fmt(cur,{day:'numeric',month:'long'})})</label><label><input type="radio" name="sc" value="wd"> همه‌ی ${w}‌ها</label><label><input type="radio" name="sc" value="all"> همه‌ی روزها</label></div>`}
  </div><div class="save"><div>${id?'<button class="delb" id="iDel">🗑️ حذف</button>':''}<button class="pri" id="iSave">ذخیره</button></div></div>`);
}
function applyItem(del){if(LEGACY)return legacyMsg();
  const s=sheet,x=s.x;x.t=$('iT').value||x.t;x.n=$('iN').value.trim();x.l=$('iL').value.trim()||x.l||'کار تازه';x.h=$('iH').value;
  if(x.h==='__new'&&!del){const cats=JSON.parse(JSON.stringify(routines())),key='r'+Date.now().toString(36);let c=cats.find(z=>z[0]===x.c);if(!c){c=[x.c,x.e,[]];cats.push(c)}c[2].push([key,x.e,x.l.replace(/\{(doc|chore)\}/g,'').trim()||x.l]);putRout(cats);x.h=key}
  else if(x.h==='__new')x.h='';
  const scope=document.querySelector('[name=sc]:checked').value,o=s.o,ch={},nid=s.id||'u'+Date.now().toString(36);
  ['t','e','l','c','h','n'].forEach(f=>{if(!s.id||x[f]!==o[f])ch[f]=x[f]});
  if(o&&o.mk&&(ch.l!==undefined||ch.n!==undefined))ch.mk='';
  /* متن خود کاربر جای متن روزانه را می‌گیرد */if(o&&o.pl&&(ch.l!==undefined||ch.n!==undefined))ch.pl='';
  /* فقط فیلدهای عوض‌شده روی هر روز اعمال می‌شوند تا توضیح مخصوص هر روز (مثل منو و چاکرا) دست نخورد */
  const wds=scope==='all'?ALLD:[wdOf(cur)];
  /* کاری که تا حالا فقط در همین روز بوده، با «همه‌ی روزها» وارد برنامه‌ی همیشگی می‌شود */
  const isNew=!s.id||(scope!=='day'&&!wds.some(w=>(tpl().days[w]||[]).some(z=>z.id===s.id)));
  const edit=list=>{list=list.slice();const i=s.id?list.findIndex(z=>z.id===s.id):-1;
    if(del){if(i>=0)list.splice(i,1)}else if(i>=0)list[i]={...list[i],...ch};else if(isNew||scope==='day')list.push({...x,id:nid});return list};
  let ok=true;if(scope==='day'){const d=dayDoc(cur);d.plan=edit(d.plan||planFor(cur));ok=saveDay(cur,d)}
  else ok=editTpl(wds,edit);
  closeSheet();if(ok)toast((del?'حذف شد':'ذخیره شد ✓')+(scope==='day'?'':' · از امروز به بعد'));refresh();
}
