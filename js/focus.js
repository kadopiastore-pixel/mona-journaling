/* ---------- باغ تمرکز: هر جلسه‌ی تمرکز یک درخت می‌کارد ----------
   سند focus: { tags:[{k,e,l}], s:[{ts,m,g,ok,w}], run, strict }
   m دقیقه، g پروژه، ok درخت کامل شد یا نه، w موضوع */
const TREES=[['🌳',0],['🌲',0],['🌸',0],['🪴',0],['🌹',0],['🌻',0],['🌵',3],['🌴',6],['🎋',10],['🍁',15],['🌷',20],['🍄',30],['🌺',40],['🎄',60]];
const FTAGS=[{k:'work',e:'🌳',l:'کار'},{k:'study',e:'🌲',l:'مطالعه'},{k:'home',e:'🪴',l:'کارهای خانه'},{k:'me',e:'🌸',l:'برای خودم'}],LOVETAG={k:'love',e:'🌹',l:'وقت با عزیزم'};
const focusDoc=()=>{const f=docs.get('focus')||{};return{strict:false,...f,tags:(f.tags||FTAGS).slice(),s:(f.s||[]).slice(),run:f.run||null}};
const fTags=()=>{const t=focusDoc().tags;return loveOn()&&!t.some(x=>x.k==='love')?t.concat([LOVETAG]):t.filter(x=>x.k!=='love'||loveOn())};
const fTag=k=>focusDoc().tags.find(x=>x.k===k)||(k==='love'?LOVETAG:{k,e:'🌳',l:'پروژه‌ی حذف‌شده'});
const fMin=L=>L.reduce((a,x)=>a+x.m,0),hm=m=>m<60?fa(m)+' دقیقه':fa(Math.floor(m/60))+' ساعت'+(m%60?' و '+fa(m%60)+' دقیقه':'');
function cleanFocus(d){d.tags=(Array.isArray(d.tags)?d.tags:FTAGS).filter(x=>x&&x.k&&x.l).map(x=>({k:strip(S(x.k)),e:strip(S(x.e))||'🌳',l:S(x.l).slice(0,30)}));
  d.s=(Array.isArray(d.s)?d.s:[]).filter(x=>x&&isFinite(+x.ts)&&+x.m>=1&&+x.m<=600).map(x=>({ts:+x.ts,m:Math.round(+x.m),g:strip(S(x.g)),ok:!!x.ok,w:S(x.w).slice(0,80)}));
  const r=d.run;d.run=r&&+r.end>0&&+r.m>=1&&+r.m<=600?{start:+r.start,end:+r.end,m:+r.m,g:strip(S(r.g)),w:S(r.w)}:null;d.strict=!!d.strict;return d}
/* پروژه‌هایی که از فایل برنامه می‌آیند به فهرست اضافه می‌شوند، چیزی حذف نمی‌شود */
function addFocusTags(L){const f=focusDoc(),n=cleanFocus({tags:L}).tags.filter(x=>!f.tags.some(y=>y.k===x.k||y.l===x.l));if(n.length)put('focus',{...f,tags:n.concat(f.tags)})}

/* ---------- جلسه ---------- */
let fTick=0,wake=null,awayAt=0;
const awake=async on=>{try{if(NATIVE)return NATIVE.keepAwake&&NATIVE.keepAwake(on);if(on)wake=await navigator.wakeLock?.request('screen');else{wake?.release();wake=null}}catch(e){}};
function startFocus(m,g,w){const t=Date.now();if(!put('focus',{...focusDoc(),run:{start:t,end:t+m*6e4,m,g,w},lastG:g,lastM:m}))return;awake(true);tickFocus()}
function endFocus(ok){const f=focusDoc(),r=f.run;if(!r)return;const m=ok?r.m:Math.floor((Math.min(Date.now(),r.end)-r.start)/6e4);
  /* کمتر از یک دقیقه اصلاً ثبت نمی‌شود */
  if(ok||m>=1)f.s.push({ts:r.start,m,g:r.g,ok,w:r.w||''});const had=loveStage();f.run=null;put('focus',f);awake(false);clearInterval(fTick);fTick=0;
  if(ok){setSettings({focusMin:(settings().focusMin||0)+m});try{navigator.vibrate&&navigator.vibrate([200,100,200])}catch(e){}markHabit('focus');toast(`${fTag(r.g).e} درختت کامل شد: ${hm(m)} برای «${fTag(r.g).l}».`);const now=loveStage();if(loveOn()&&now.i>had.i)setTimeout(()=>toast(`💗 درخت عشق بزرگ‌تر شد: ${now.n}`),2500)}
  else toast(m>=1?'🍂 این بار نصفه ماند. دوباره می‌کاریم.':'لغو شد.');
  if(sheet?.kind==='focus')openFocus(ok?'garden':'timer');else if(!sheet)rerender()}
function tickFocus(){clearInterval(fTick);const go=()=>{const r=focusDoc().run;if(!r){clearInterval(fTick);return}const l=Math.max(0,Math.round((r.end-Date.now())/1000)),p=1-l/(r.m*60);if(!l)return endFocus(true);
    if(sheet?.kind==='focus'&&$('fcT')){$('fcT').textContent=mmss(l);const st=p<.2?'🌱':p<.5?'🌿':fTag(r.g).e,o=$('fcO');if(o.dataset.s!==st){o.dataset.s=st;o.textContent=st}o.style.setProperty('--g',.45+.55*p);$('fcR').style.setProperty('--p',p*360+'deg')}
    const c=document.querySelector('#fcChip b');if(c)c.textContent=mmss(l)};go();if(focusDoc().run)fTick=setInterval(go,500)}
/* حالت جدی: اگر بیش از ۱۵ ثانیه از اپ بیرون بروی، درخت خشک می‌شود. پایان طبیعی جلسه در این فاصله حساب است */
document.addEventListener('visibilitychange',()=>{const f=focusDoc();if(!f.run)return;if(document.hidden){awayAt=Date.now();return}
  if(f.strict&&awayAt&&Math.min(Date.now(),f.run.end)-awayAt>15e3){awayAt=0;endFocus(false);return}awayAt=0;awake(true);tickFocus()});
const focusChip=()=>{const r=focusDoc().run;return r?`<button class="card hit" id="fcChip" data-act="focus"><span>🌱</span><div><b>${mmss(Math.max(0,Math.round((r.end-Date.now())/1000)))}</b><small>تا کامل شدن درخت «${esc(fTag(r.g).l)}»</small></div></button>`:''};

/* ---------- درخت عشق: با وقت دونفره، خاطره‌ها و مرور شب رشد می‌کند و هیچ‌وقت کوچک نمی‌شود ---------- */
const LOVES=[[0,'🌰','بذر'],[3,'🌱','جوانه'],[12,'🌿','نهال'],[30,'🪴','درخت جوان'],[60,'🌳','درخت سبز'],[120,'🌸','درخت پرشکوفه'],[240,'🏡','باغ دونفره']];
function loveStage(){let n=loveDoc().mem.length*3;for(const[id,d]of docs)if(id.startsWith('d-')&&(d.lgood||d.lmood))n++;focusDoc().s.forEach(x=>{if(x.g==='love'&&x.ok)n+=2});let i=0;while(LOVES[i+1]&&n>=LOVES[i+1][0])i++;const nx=LOVES[i+1];return{n:LOVES[i][2],e:LOVES[i][1],i,pts:n,left:nx?nx[0]-n:0,pct:nx?(n-LOVES[i][0])/(nx[0]-LOVES[i][0]):1}}

/* ---------- صفحه ---------- */
const fTabs=t=>`<div class="btabs" role="tablist" style="grid-template-columns:1fr 1fr;margin-top:14px">${[['timer','⏳ تمرکز'],['garden','🌳 باغ من']].map(([k,l])=>`<button role="tab" data-ft="${k}" class="${t===k?'on':''}" aria-selected="${t===k}">${l}</button>`).join('')}</div>`;
function openFocus(tab){stopTick();tab=tab==='garden'||tab==='tag'?tab:'timer';const f=focusDoc(),r=f.run,old=sheet?.kind==='focus'?sheet:{};
  sheet={kind:'focus',tab,m:r?.m||old.m||f.lastM||25,g:r?.g||old.g||(fTags().some(x=>x.k===f.lastG)?f.lastG:fTags()[0].k),per:old.per||'week',e:'🌳'};const s=sheet;let body='';
  if(tab==='tag')body=tagForm();else if(tab==='garden')body=gardenHtml(s.per);
  else{const g=fTag(s.g),tasks=dayDoc(today()).tasks.filter(x=>x.t&&!x.d);
   body=`<div class="plot" id="fcR" style="--p:0deg"><div class="plotin"><span id="fcO" style="--g:${r?.5:1}">${r?'🌱':g.e}</span></div></div><div class="clock" id="fcT" role="timer" style="margin:10px 0 14px">${mmss(s.m*60)}</div>
   ${r?`<p class="note" style="text-align:center">${esc(g.l)}${r.w?' · '+esc(r.w):''}</p><button class="btn full" id="fcStop">رها کردن</button><p class="note" style="text-align:center">${f.strict?'🔒 حالت جدی روشن است. اگر بیش از ۱۵ ثانیه از اپ بیرون بروی، درخت خشک می‌شود.':'می‌توانی این صفحه را ببندی؛ درخت به رشدش ادامه می‌دهد.'}</p>`
   :`<div class="fchips" style="justify-content:center">${[15,25,50,90].map(m=>`<button data-fmin="${m}" class="${m===s.m?'on':''}">${fa(m)} دقیقه</button>`).join('')}</div>
   <div class="lab">برای چه چیزی؟</div><div class="fchips">${fTags().map(x=>`<button data-fg="${x.k}" class="${x.k===s.g?'on':''}" aria-pressed="${x.k===s.g}">${x.e} ${esc(x.l)}</button>`).join('')}<button data-ft="tag">➕ پروژه</button></div>
   <input class="field" id="fcW" maxlength="80" style="margin-top:12px" aria-label="موضوع تمرکز" placeholder="دقیقاً روی چه کاری؟ (اختیاری)">
   ${tasks.length?`<div class="fchips" style="margin-top:8px">${tasks.map((x,i)=>`<button data-fw="${i}">🎯 ${esc(x.t)}</button>`).join('')}</div>`:''}
   <button class="pri" id="fcGo" style="width:100%;margin-top:14px">🌱 بکار و شروع کن</button>
   <label class="sw2" style="border:0"><span>حالت جدی<small style="display:block;color:var(--soft)">با بیرون رفتن از اپ، درخت خشک می‌شود</small></span><input type="checkbox" id="fcS" ${f.strict?'checked':''}></label>`}`}
  openSheet(`<div class="wrap"><div class="top"><h1 style="margin:0">🌳 باغ تمرکز</h1><button class="x" data-close aria-label="بستن">×</button></div>${tab==='tag'?'':fTabs(tab)}${body}</div>`);if(r&&tab==='timer')tickFocus()}
function tagForm(){const h=fMin(focusDoc().s.filter(x=>x.ok))/60,T=focusDoc().tags;
  return`<div class="card" style="margin-top:16px"><input class="field" id="ftL" maxlength="30" aria-label="اسم پروژه" placeholder="اسم پروژه؛ مثلاً پایان‌نامه"><div class="lab">درختش</div><div class="trees">${TREES.map(([e,n])=>`<button data-fe="${e}" class="${e===sheet.e?'on':''}" ${h<n?'disabled':''} aria-label="${h<n?'باز می‌شود بعد از '+fa(n)+' ساعت':'انتخاب درخت'}">${e}${h<n?`<small>${fa(n)} ساعت</small>`:''}</button>`).join('')}</div><p class="note" style="margin:8px 0 12px">درخت‌های تازه با ساعت‌های تمرکزت باز می‌شوند.</p><button class="pri" id="ftAdd" style="width:100%">ساختن پروژه</button></div>
   <div class="card">${T.map(x=>`<div class="tr"><div><b>${x.e} ${esc(x.l)}</b></div>${T.length>1?`<button class="btn sm" data-fdel="${x.k}">حذف</button>`:''}</div>`).join('')}</div><button class="btn full" data-ft="timer">برگشت</button>`}
const PER={day:['امروز',()=>today()],week:['هفته',()=>weekStartOf(today())],month:['ماه',()=>shift(today(),-29)],all:['همه',()=>'0000']};
function gardenHtml(per){const from=PER[per][1](),L=focusDoc().s.filter(x=>kOf(x.ts)>=from),ok=L.filter(x=>x.ok),by={};ok.forEach(x=>by[x.g]=(by[x.g]||0)+x.m);const R=Object.entries(by).sort((a,b)=>b[1]-a[1]),mx=R[0]?.[1]||1;
  const hrs={};ok.forEach(x=>{const h=Math.floor(new Date(x.ts).getHours()/2)*2;hrs[h]=(hrs[h]||0)+x.m});const best=Object.entries(hrs).sort((a,b)=>b[1]-a[1])[0],lv=loveStage();
  return`<div class="fchips" style="margin:14px 0">${Object.entries(PER).map(([k,[l]])=>`<button data-fp="${k}" class="${k===per?'on':''}">${l}</button>`).join('')}</div>
   <div class="soil">${L.length?L.slice(-60).map(x=>`<span class="${x.ok?x.m>=50?'lg':x.m>=25?'':'sm':'dead'}" title="${esc(fTag(x.g).l)} · ${fa(x.m)} دقیقه">${x.ok?fTag(x.g).e:'🍂'}</span>`).join(''):'<p>این زمین هنوز خالی است. با ۱۵ دقیقه تمرکز، اولین درختت را بکار.</p>'}</div>
   ${L.length?`<div class="big"><div><b>${fa(ok.length)}</b><small>درخت کامل</small></div><div><b>${fa((fMin(ok)/60).toFixed(1))}</b><small>ساعت تمرکز</small></div><div><b>${best&&ok.length>=5?fa(+best[0])+' تا '+fa(+best[0]+2):'—'}</b><small>بهترین ساعتت</small></div></div>`:''}
   ${R.length?`<div class="card"><h2>📊 وقتت کجا رفت؟</h2>${R.map(([g,m])=>`<div class="fbar2"><span>${fTag(g).e} ${esc(fTag(g).l)}</span><i><u style="width:${Math.round(m/mx*100)}%"></u></i><small>${hm(m)}</small></div>`).join('')}</div>`:''}
   ${loveOn()?`<div class="card lovet"><span>${lv.e}</span><div><b>💗 درخت عشق · ${lv.n}</b><i><u style="width:${Math.round(lv.pct*100)}%"></u></i><small>${lv.left?`${fa(lv.left)} قدم تا «${LOVES[lv.i+1][2]}». وقت دونفره ۲ قدم، خاطره ۳ قدم، مرور «بین ما» ۱ قدم.`:'به آخرین مرحله رسید 🎉'}</small></div></div>`:''}`}
$('sheet').addEventListener('click',ev=>{if(sheet?.kind!=='focus')return;const b=ev.target.closest('button');if(!b)return;const s=sheet,D=b.dataset;
  if(D.ft)return openFocus(D.ft);
  const pick=(q,x)=>$('sheet').querySelectorAll(q).forEach(y=>y.classList.toggle('on',y===x));
  if(D.fmin){s.m=+D.fmin;pick('[data-fmin]',b);$('fcT').textContent=mmss(s.m*60)}
  if(D.fg){s.g=D.fg;pick('[data-fg]',b);$('fcO').textContent=fTag(s.g).e}
  if(D.fw)$('fcW').value=dayDoc(today()).tasks.filter(x=>x.t&&!x.d)[+D.fw]?.t||'';
  if(D.fp){s.per=D.fp;return openFocus('garden')}
  if(D.fe){s.e=D.fe;pick('[data-fe]',b)}
  if(b.id==='fcGo'){startFocus(s.m,s.g,$('fcW').value.trim());return openFocus()}
  if(b.id==='fcStop'){if(Date.now()-focusDoc().run.start>6e4&&!b.dataset.sure){b.dataset.sure=1;b.textContent='مطمئنی؟ درخت خشک می‌شود';return}return endFocus(false)}
  if(b.id==='ftAdd'){const l=$('ftL').value.trim();if(!l)return toast('اسم پروژه را بنویس.');const k='g'+uidNew(),f=focusDoc();put('focus',{...f,tags:[{k,e:s.e,l}].concat(f.tags),lastG:k});s.g=k;return openFocus()}
  if(D.fdel){if(!delOk())return;const f=focusDoc();put('focus',{...f,tags:f.tags.filter(x=>x.k!==D.fdel)});if(s.g===D.fdel)s.g=null;openFocus('tag')}});
$('sheet').addEventListener('change',ev=>{if(ev.target.id==='fcS')put('focus',{...focusDoc(),strict:ev.target.checked})});
ACT.focus=()=>openFocus();ACT.garden=()=>openFocus('garden');
/* کارت باغ در صفحه‌ی «امروز» */
function focusHome(){const f=focusDoc(),W=f.s.filter(x=>kOf(x.ts)>=weekStartOf(today())),ok=W.filter(x=>x.ok),lv=loveStage();
  return`<div class="card sec-focus"><h2>🌳 باغ تمرکز <small>${ok.length?`این هفته ${hm(fMin(ok))}`:''}</small></h2>
   <button class="mini-soil" data-act="garden" aria-label="دیدن باغ">${W.length?W.slice(-8).map(x=>`<span>${x.ok?fTag(x.g).e:'🍂'}</span>`).join(''):'<span>🌱</span><small>۱۵ دقیقه تمرکز کن تا اولین درختت سبز شود.</small>'}</button>
   ${loveOn()?`<button class="lovel" data-act="garden"><span>${lv.e}</span><b>درخت عشق · ${lv.n}</b>${lv.left?`<small>${fa(lv.left)} قدم تا «${LOVES[lv.i+1][2]}»</small>`:''}</button>`:''}
   <div class="row2"><button class="btn sm" data-act="focus">${f.run?'⏳ ادامه‌ی تمرکز':'🌱 شروع تمرکز'}</button><button class="btn sm" data-act="garden">🌳 باغ من</button></div></div>`}
function focusCard(){const L=focusDoc().s.filter(x=>x.ok&&kOf(x.ts)>=weekStartOf(today()));return`<button class="card hit" data-act="garden"><span>🌳</span><div><b>باغ تمرکز</b><small>${L.length?`این هفته ${fa(L.length)} درخت، ${hm(fMin(L))}`:'این هفته هنوز درختی نکاشته‌ای'}</small></div></button>`}
