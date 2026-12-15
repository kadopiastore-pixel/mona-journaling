/* ---------- باغ تمرکز: هر هدف یک درخت دارد و با هر ۵ دقیقه یک میوه رویش می‌نشیند ----------
   سند focus: { tags:[{k,t,e,l}], s:[{ts,m,g,ok,w}], run, strict }
   t نوع هدف، e میوه، m دقیقه، g هدف، ok جلسه کامل شد یا نه، w موضوع */
const KINDS={work:['⭐','کاری','ستاره'],money:['🪙','مالی','سکه'],health:['🍎','کاهش وزن و سلامتی','سیب'],love:['💗','رابطه','قلب'],study:['📚','یادگیری','کتاب'],me:['🌸','برای خودم','شکوفه'],home:['✨','کارهای خانه','جرقه'],other:['💎','هدف دیگر','الماس']};
/* میوه‌های اضافه با ساعت‌های تمرکز باز می‌شوند */
const FRUITS=[...Object.values(KINDS).map(x=>[x[0],0]),['🍓',3],['🍋',6],['🦋',10],['🎵',15],['💡',20],['🕊️',30],['🏆',40],['☀️',60]];
const FULL=20,fruitsOf=m=>Math.max(1,Math.floor(m/5));
/* هدف‌های قدیمی نوع نداشتند؛ نوعشان از کلید حدس زده می‌شود */
const normTag=x=>KINDS[x.t]?x:{...x,t:KINDS[x.k]?x.k:'work',e:KINDS[KINDS[x.k]?x.k:'work'][0]};
const FTAGS=['work','money','health','study','me','home'].map(k=>({k,t:k,e:KINDS[k][0],l:KINDS[k][1]})),LOVETAG={k:'love',t:'love',e:'💗',l:'رابطه'};
const focusDoc=()=>{const f=docs.get('focus')||{};return{strict:false,...f,tags:(f.tags||FTAGS).map(normTag),s:(f.s||[]).slice(),run:f.run||null}};
const fTags=()=>{const t=focusDoc().tags;return loveOn()&&!t.some(x=>x.k==='love')?t.concat([LOVETAG]):t.filter(x=>x.k!=='love'||loveOn())};
const fTag=k=>focusDoc().tags.find(x=>x.k===k)||(k==='love'?LOVETAG:FTAGS.find(x=>x.k===k)||{k,t:'other',e:'💎',l:'هدف حذف‌شده'});
const fUnit=x=>x.e===KINDS[x.t][0]?KINDS[x.t][2]:'میوه';
const fMin=L=>L.reduce((a,x)=>a+x.m,0),hm=m=>m<60?fa(m)+' دقیقه':fa(Math.floor(m/60))+' ساعت'+(m%60?' و '+fa(m%60)+' دقیقه':'');
function cleanFocus(d){d.tags=(Array.isArray(d.tags)?d.tags:FTAGS).filter(x=>x&&x.k&&x.l).map(x=>normTag({k:strip(S(x.k)),t:S(x.t),e:strip(S(x.e))||'⭐',l:S(x.l).slice(0,30)}));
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
  const had=loveStage(),g=fTag(r.g),was=treeState(g).full;if(ok||m>=1)f.s.push({ts:r.start,m,g:r.g,ok,w:r.w||''});f.run=null;put('focus',f);awake(false);clearInterval(fTick);fTick=0;
  if(ok){setSettings({focusMin:(settings().focusMin||0)+m});try{navigator.vibrate&&navigator.vibrate([200,100,200])}catch(e){}markHabit('focus');const st=treeState(g),now=loveStage();
    toast(st.full>was||st.n===FULL?`🎉 درخت «${g.l}» پرِ پر شد!`:`${g.e} ${fa(fruitsOf(m))} ${fUnit(g)} به درخت «${g.l}» اضافه شد.`);if(loveOn()&&now.i>had.i)setTimeout(()=>toast(`💗 رابطه‌تان به مرحله‌ی «${now.n}» رسید.`),2500)}
  else toast(m>=1?'🍂 این بار نصفه ماند. دوباره می‌کاریم.':'لغو شد.');
  if(sheet?.kind==='focus')openFocus(ok?'garden':'timer');else if(!sheet)rerender()}
function tickFocus(){clearInterval(fTick);const go=()=>{const r=focusDoc().run;if(!r){clearInterval(fTick);return}const l=Math.max(0,Math.round((r.end-Date.now())/1000)),p=1-l/(r.m*60);if(!l)return endFocus(true);
    if(sheet?.kind==='focus'&&$('fcT')){$('fcT').textContent=mmss(l);const g=fTag(r.g),st=treeState(g,Math.floor(p*r.m/5)),o=$('fcO'),sg=st.n+'-'+st.full;if(o.dataset.s!==sg){o.dataset.s=sg;o.innerHTML=treeSvg(g.e,st.n)}$('fcR').style.setProperty('--p',p*360+'deg')}
    const c=document.querySelector('#fcChip b');if(c)c.textContent=mmss(l)};go();if(focusDoc().run)fTick=setInterval(go,500)}
/* حالت جدی: اگر بیش از ۱۵ ثانیه از اپ بیرون بروی، جلسه نصفه می‌ماند. پایان طبیعی جلسه در این فاصله حساب است */
document.addEventListener('visibilitychange',()=>{const f=focusDoc();if(!f.run)return;if(document.hidden){awayAt=Date.now();return}
  if(f.strict&&awayAt&&Math.min(Date.now(),f.run.end)-awayAt>15e3){awayAt=0;endFocus(false);return}awayAt=0;awake(true);tickFocus()});
const focusChip=()=>{const r=focusDoc().run;return r?`<button class="card hit" id="fcChip" data-act="focus"><span>🌱</span><div><b>${mmss(Math.max(0,Math.round((r.end-Date.now())/1000)))}</b><small>تمرکز روی «${esc(fTag(r.g).l)}»</small></div></button>`:''};

/* ---------- درخت هر هدف ---------- */
const SPOTS=[[50,26],[31,45],[69,46],[50,52],[40,36],[60,36],[22,55],[78,56],[42,64],[58,64],[50,13],[35,22],[65,22],[18,41],[82,41],[33,61],[67,61],[50,39],[38,50],[62,50]];
const treeSvg=(e,n)=>`<span class="gt" style="--g:${(.72+.28*n/FULL).toFixed(2)}"><svg viewBox="0 0 100 110" aria-hidden="true"><path d="M46 60h8l3 46H43z" fill="#8a5a33"/><g fill="#3f9d5a"><circle cx="50" cy="28" r="25"/><circle cx="27" cy="48" r="22"/><circle cx="73" cy="48" r="22"/><circle cx="50" cy="55" r="23"/></g><g fill="#57b672"><circle cx="44" cy="23" r="16"/><circle cx="24" cy="43" r="12"/><circle cx="70" cy="42" r="12"/></g></svg>${SPOTS.slice(0,n).map(([x,y])=>`<i style="left:${x}%;top:${(y/1.1).toFixed(1)}%">${e}</i>`).join('')}</span>`;
/* شمار میوه‌های یک هدف. درخت رابطه از خاطره‌ها و مرور شب هم میوه می‌گیرد */
function treeState(tag,plus=0){let c=plus;focusDoc().s.forEach(x=>{if(x.ok&&x.g===tag.k)c+=fruitsOf(x.m)});if(tag.k==='love')c+=loveStage().base;const n=c?(c-1)%FULL+1:0;return{c,n,full:c?Math.floor((c-1)/FULL):0,left:FULL-n}}

/* ---------- مرحله‌ی رابطه: با وقت دونفره، خاطره‌ها و مرور شب رشد می‌کند و هیچ‌وقت کوچک نمی‌شود ---------- */
const LOVES=[[0,'🌰','بذر'],[3,'🌱','جوانه'],[12,'🌿','نهال'],[30,'🪴','درخت جوان'],[60,'🌳','درخت سبز'],[120,'🌸','درخت پرشکوفه'],[240,'🏡','باغ دونفره']];
function loveStage(){let n=loveDoc().mem.length*3;for(const[id,d]of docs)if(id.startsWith('d-')&&(d.lgood||d.lmood))n++;const base=n;focusDoc().s.forEach(x=>{if(x.g==='love'&&x.ok)n+=2});let i=0;while(LOVES[i+1]&&n>=LOVES[i+1][0])i++;const nx=LOVES[i+1];return{base,n:LOVES[i][2],e:LOVES[i][1],i,pts:n,left:nx?nx[0]-n:0,pct:nx?(n-LOVES[i][0])/(nx[0]-LOVES[i][0]):1}}

/* ---------- صفحه ---------- */
const FT=['timer','garden','report','tag'],fTabs=t=>`<div class="btabs" role="tablist" style="grid-template-columns:1fr 1fr 1fr;margin-top:14px">${[['timer','⏳ تمرکز'],['garden','🌳 باغ من'],['report','📊 گزارش']].map(([k,l])=>`<button role="tab" data-ft="${k}" class="${t===k?'on':''}" aria-selected="${t===k}">${l}</button>`).join('')}</div>`;
const fGain=(m,g)=>`${fa(m)} دقیقه = ${fa(fruitsOf(m))} ${fUnit(g)} روی درخت «${esc(g.l)}»`;
function openFocus(tab){stopTick();tab=FT.includes(tab)?tab:'timer';const f=focusDoc(),r=f.run,old=sheet?.kind==='focus'?sheet:{};
  sheet={kind:'focus',tab,m:r?.m||old.m||f.lastM||25,g:r?.g||old.g||(fTags().some(x=>x.k===f.lastG)?f.lastG:fTags()[0].k),per:old.per||'week',t:'work',e:'⭐'};const s=sheet;let body='';
  if(tab==='tag')body=tagForm();else if(tab==='garden')body=gardenHtml();else if(tab==='report')body=reportHtml(s.per);
  else{const g=fTag(s.g),tasks=dayDoc(today()).tasks.filter(x=>x.t&&!x.d);
   body=`<div class="plot" id="fcR" style="--p:0deg"><div class="plotin"><span id="fcO">${treeSvg(g.e,treeState(g).n)}</span></div></div><div class="clock" id="fcT" role="timer" style="margin:10px 0 4px">${mmss(s.m*60)}</div><p class="note" id="fcN" style="text-align:center;margin:0 0 14px">${fGain(s.m,g)}</p>
   ${r?`${r.w?`<p class="note" style="text-align:center">${esc(r.w)}</p>`:''}<button class="btn full" id="fcStop">رها کردن</button><p class="note" style="text-align:center">${f.strict?'🔒 حالت جدی روشن است. اگر بیش از ۱۵ ثانیه از اپ بیرون بروی، این جلسه میوه نمی‌دهد.':'می‌توانی این صفحه را ببندی؛ زمان ادامه پیدا می‌کند.'}</p>`
   :`<div class="fchips" style="justify-content:center">${[15,25,50,90].map(m=>`<button data-fmin="${m}" class="${m===s.m?'on':''}">${fa(m)} دقیقه</button>`).join('')}</div>
   <div class="lab">برای کدام هدف؟</div><div class="fchips">${fTags().map(x=>`<button data-fg="${x.k}" class="${x.k===s.g?'on':''}" aria-pressed="${x.k===s.g}">${x.e} ${esc(x.l)}</button>`).join('')}<button data-ft="tag">➕ هدف تازه</button></div>
   <input class="field" id="fcW" maxlength="80" style="margin-top:12px" aria-label="موضوع تمرکز" placeholder="دقیقاً چه کاری؟ (اختیاری)">
   ${tasks.length?`<div class="fchips" style="margin-top:8px">${tasks.map((x,i)=>`<button data-fw="${i}">🎯 ${esc(x.t)}</button>`).join('')}</div>`:''}
   <button class="pri" id="fcGo" style="width:100%;margin-top:14px">🌱 شروع تمرکز</button>
   <button class="btn full" id="fcDone" style="margin-top:8px">✓ قبلاً انجامش داده‌ام، فقط ثبت کن</button>
   <label class="sw2" style="border:0"><span>حالت جدی<small style="display:block;color:var(--soft)">با بیرون رفتن از اپ، جلسه نصفه می‌ماند</small></span><input type="checkbox" id="fcS" ${f.strict?'checked':''}></label>`}`}
  openSheet(`<div class="wrap"><div class="top"><h1 style="margin:0">🌳 باغ تمرکز</h1><button class="x" data-close aria-label="بستن">×</button></div>${tab==='tag'?'':fTabs(tab)}${body}</div>`);if(r&&tab==='timer')tickFocus()}
function tagForm(){const h=fMin(focusDoc().s.filter(x=>x.ok))/60,T=focusDoc().tags;
  return`<div class="card" style="margin-top:16px"><div class="lab" style="margin-top:0">چه جور هدفی است؟</div><div class="fchips">${Object.entries(KINDS).map(([k,[e,l]])=>`<button data-fk="${k}" class="${k===sheet.t?'on':''}">${e} ${l}</button>`).join('')}</div>
   <div class="lab">اسمش</div><input class="field" id="ftL" maxlength="30" aria-label="اسم هدف" placeholder="مثلاً خرید ماشین، پایان‌نامه، وقت دونفره">
   <div class="lab">درختش با چه چیزی پر شود؟</div><div class="trees">${FRUITS.map(([e,n])=>`<button data-fe="${e}" class="${e===sheet.e?'on':''}" ${h<n?'disabled':''} aria-label="${h<n?'باز می‌شود بعد از '+fa(n)+' ساعت':'انتخاب میوه‌ی درخت'}">${e}${h<n?`<small>${fa(n)} ساعت</small>`:''}</button>`).join('')}</div><p class="note" style="margin:8px 0 12px">بقیه با ساعت‌های تمرکزت باز می‌شوند.</p><button class="pri" id="ftAdd" style="width:100%">ساختن هدف</button></div>
   <div class="card"><h2>هدف‌های من</h2>${T.map(x=>`<div class="tr"><div><b>${x.e} ${esc(x.l)}</b></div>${T.length>1?`<button class="btn sm" data-fdel="${x.k}">حذف</button>`:''}</div>`).join('')}</div><button class="btn full" data-ft="timer">برگشت</button>`}
/* باغ: یک درخت برای هر هدف */
function gardenHtml(){const T=fTags(),S0=focusDoc().s;S0.forEach(x=>{if(x.ok&&!T.some(y=>y.k===x.g)&&(x.g!=='love'||loveOn()))T.push({...fTag(x.g),k:x.g})});
  const G=T.map(t=>({t,st:treeState(t)})).sort((a,b)=>b.st.c-a.st.c),lv=loveStage();
  return`<p class="note" style="margin:14px 0 10px">هر ۵ دقیقه تمرکز، یک میوه. با ${fa(FULL)} میوه درخت پر می‌شود و درخت بعدی سبز می‌شود.</p>
   <div class="garden">${G.map(({t,st})=>`<button data-fgo="${t.k}" aria-label="تمرکز روی ${esc(t.l)}">${treeSvg(t.e,st.n)}<b>${esc(t.l)}</b><small>${!st.c?'هنوز میوه نداده':st.n===FULL?'پرِ پر شد 🎉':`${fa(st.left)} ${fUnit(t)} تا پر شدن`}</small>${st.full?`<small>+ ${fa(st.full)} درخت پر</small>`:''}${t.k==='love'?`<small>مرحله: ${lv.n}</small>`:''}</button>`).join('')}</div>
   ${loveOn()?'<p class="note" style="margin:10px 0">درخت رابطه از خاطره‌ها (۳ قلب) و «امشب بین ما» در مرور شب (۱ قلب) هم میوه می‌گیرد.</p>':''}<button class="btn full" data-ft="tag">➕ هدف تازه</button>`}

/* ---------- گزارش ---------- */
const PER={day:'امروز',week:'این هفته',month:'۳۰ روز',all:'همه'};
function focusReport(per){const t=today(),len=per==='day'?1:per==='week'?wdOf(t)+1:30,from=per==='all'?'0000':shift(t,1-len),S0=focusDoc().s,L=S0.filter(x=>kOf(x.ts)>=from),ok=L.filter(x=>x.ok),by={},hrs={},dm={};
  ok.forEach(x=>{by[x.g]=(by[x.g]||0)+x.m;const h=Math.floor(new Date(x.ts).getHours()/2)*2,k=kOf(x.ts);hrs[h]=(hrs[h]||0)+x.m;dm[k]=(dm[k]||0)+x.m});
  /* مقایسه با بازه‌ی هم‌اندازه‌ی قبلی: هفته با همین روزهای هفته‌ی پیش */
  const back=per==='week'?7:len,pf=shift(t,1-len-back),pt=shift(t,-back),prev=per==='all'?0:fMin(S0.filter(x=>x.ok&&kOf(x.ts)>=pf&&kOf(x.ts)<=pt));
  const top=(o)=>Object.entries(o).sort((a,b)=>b[1]-a[1]),days=per==='week'||per==='month'?Array.from({length:per==='week'?7:30},(_,i)=>per==='week'?shift(weekStartOf(t),i):shift(from,i)):[];
  const all=new Set(S0.filter(x=>x.ok).map(x=>kOf(x.ts)));let st=0,k=all.has(t)?t:shift(t,-1);while(all.has(k)){st++;k=shift(k,-1)}
  return{L,ok,min:fMin(ok),lost:L.length-ok.length,goals:top(by),hour:ok.length>=5?top(hrs)[0]:null,bestDay:top(dm)[0],days:days.map(d=>[d,dm[d]||0]),prev,streak:st,act:Object.keys(dm).length}}
function reportLines(per){const R=focusReport(per),o=[],nm={day:'دیروز',week:'همین روزهای هفته‌ی قبل',month:'۳۰ روز قبلش'}[per];if(!R.ok.length)return o;
  const[g,m]=R.goals[0];o.push(`${fTag(g).e} بیشترین وقتت برای «${fTag(g).l}» بود: ${hm(m)}${R.goals.length>1?`، یعنی ${fa(Math.round(m/R.min*100))}٪ کل`:''}.`);
  if(R.prev){const d=R.min-R.prev;o.push(d>0?`📈 ${hm(d)} بیشتر از ${nm}.`:d<0?`📉 ${hm(-d)} کمتر از ${nm}.`:`⚖️ درست اندازه‌ی ${nm}.`)}
  if(per!=='day'&&R.act>1)o.push(`🏅 پرکارترین روزت ${fmt(R.bestDay[0],{weekday:'long',day:'numeric',month:'long'})} بود: ${hm(R.bestDay[1])}.`);
  if(R.hour)o.push(`⏰ بیشتر بین ساعت ${fa(+R.hour[0])} تا ${fa(+R.hour[0]+2)} تمرکز کرده‌ای.`);
  if(R.streak>1)o.push(`🔥 ${fa(R.streak)} روز پشت سر هم تمرکز داشته‌ای.`);
  if(R.lost)o.push(`🍂 ${fa(R.lost)} جلسه نصفه ماند.${R.lost>=3&&R.lost>=R.ok.length?' شاید جلسه‌های ۱۵ دقیقه‌ای راحت‌تر باشند.':''}`);
  const idle=fTags().filter(x=>!R.goals.some(([q])=>q===x.k)&&focusDoc().s.some(y=>y.ok&&y.g===x.k));if(idle.length&&per!=='day')o.push(`🌱 در این مدت به «${idle[0].l}» سر نزده‌ای.`);return o}
function reportHtml(per){const R=focusReport(per),mx=Math.max(1,...R.days.map(x=>x[1])),gm=R.goals[0]?.[1]||1;
  return`<div class="fchips" style="margin:14px 0">${Object.entries(PER).map(([k,l])=>`<button data-fp="${k}" class="${k===per?'on':''}">${l}</button>`).join('')}</div>
   ${!R.L.length?'<div class="card empty">در این بازه هنوز چیزی ثبت نشده. بعد از اولین جلسه، گزارشت اینجا می‌آید.<br><br><button class="btn" data-ft="timer">🌱 شروع تمرکز</button></div>':`
   <div class="big"><div><b>${fa((R.min/60).toFixed(1))}</b><small>ساعت تمرکز</small></div><div><b>${fa(R.ok.length)}</b><small>جلسه‌ی کامل</small></div><div><b>${fa(R.ok.reduce((a,x)=>a+fruitsOf(x.m),0))}</b><small>میوه</small></div></div>
   <div class="card"><h2>📝 خلاصه</h2>${reportLines(per).map(x=>`<p class="rl">${esc(x)}</p>`).join('')||'<p class="rl">در این بازه جلسه‌ی کاملی نداشتی. یک جلسه‌ی کوتاه ۱۵ دقیقه‌ای هم حساب است.</p>'}</div>
   ${R.days.length&&R.ok.length?`<div class="card"><h2>📅 روزبه‌روز <small>دقیقه</small></h2><div class="rb">${R.days.map(([k,m])=>`<div title="${fmt(k,{day:'numeric',month:'long'})}: ${fa(m)} دقیقه"><small>${m&&R.days.length<8?fa(m):''}</small><u style="height:${m?Math.max(5,Math.round(m/mx*100)):1}px"></u>${R.days.length<8?`<em>${'شیدسچپج'[wdOf(k)]}</em>`:''}</div>`).join('')}</div></div>`:''}
   ${R.goals.length?`<div class="card"><h2>🎯 وقتت کجا رفت؟</h2>${R.goals.map(([g,m])=>`<div class="fbar2"><span>${fTag(g).e} ${esc(fTag(g).l)}</span><i><u style="width:${Math.round(m/gm*100)}%"></u></i><small>${hm(m)}</small></div>`).join('')}</div>`:''}
   <button class="btn full" id="frCopy">📋 کپی گزارش</button>`}`}
const reportText=per=>{const R=focusReport(per);return[`گزارش باغ تمرکز (${PER[per]})`,`${hm(R.min)} تمرکز، ${fa(R.ok.length)} جلسه‌ی کامل`,...reportLines(per),...R.goals.map(([g,m])=>`- ${fTag(g).l}: ${hm(m)}`)].join('\n')};
$('sheet').addEventListener('click',async ev=>{if(sheet?.kind!=='focus')return;const b=ev.target.closest('button');if(!b)return;const s=sheet,D=b.dataset;
  if(D.ft)return openFocus(D.ft);
  const pick=(q,x)=>$('sheet').querySelectorAll(q).forEach(y=>y.classList.toggle('on',y===x)),gain=()=>$('fcN').innerHTML=fGain(s.m,fTag(s.g));
  if(D.fmin){s.m=+D.fmin;pick('[data-fmin]',b);$('fcT').textContent=mmss(s.m*60);gain()}
  if(D.fg){s.g=D.fg;pick('[data-fg]',b);const g=fTag(s.g);$('fcO').innerHTML=treeSvg(g.e,treeState(g).n);gain()}
  if(D.fgo){if(!focusDoc().run&&fTags().some(x=>x.k===D.fgo))s.g=D.fgo;return openFocus()}
  if(D.fw)$('fcW').value=dayDoc(today()).tasks.filter(x=>x.t&&!x.d)[+D.fw]?.t||'';
  if(D.fp){s.per=D.fp;return openFocus('report')}
  if(b.id==='frCopy')return toast(await copyText(reportText(s.per))?'📋 گزارش کپی شد.':'کپی نشد');
  if(D.fk){s.t=D.fk;s.e=KINDS[s.t][0];pick('[data-fk]',b);pick('[data-fe]',$('sheet').querySelector(`[data-fe="${s.e}"]`))}
  if(D.fe){s.e=D.fe;pick('[data-fe]',b)}
  if(b.id==='fcGo'){startFocus(s.m,s.g,$('fcW').value.trim());return openFocus()}
  if(b.id==='fcDone'){const f=focusDoc(),t=Date.now();if(put('focus',{...f,run:{start:t-s.m*6e4,end:t,m:s.m,g:s.g,w:$('fcW').value.trim()},lastG:s.g,lastM:s.m}))endFocus(true);return}
  if(b.id==='fcStop'){if(Date.now()-focusDoc().run.start>6e4&&!b.dataset.sure){b.dataset.sure=1;b.textContent='مطمئنی؟ این جلسه میوه نمی‌دهد';return}return endFocus(false)}
  if(b.id==='ftAdd'){const l=$('ftL').value.trim()||KINDS[s.t][1],f=focusDoc();if(f.tags.some(x=>x.l===l))return toast('هدفی با این اسم داری. یک اسم دیگر بنویس.');const k='g'+uidNew();put('focus',{...f,tags:[{k,t:s.t,e:s.e,l}].concat(f.tags),lastG:k});s.g=k;return openFocus()}
  if(D.fdel){if(!delOk())return;const f=focusDoc();put('focus',{...f,tags:f.tags.filter(x=>x.k!==D.fdel)});if(s.g===D.fdel)s.g=null;openFocus('tag')}});
$('sheet').addEventListener('change',ev=>{if(ev.target.id==='fcS')put('focus',{...focusDoc(),strict:ev.target.checked})});
ACT.focus=()=>openFocus();ACT.garden=()=>openFocus('garden');ACT.report=()=>openFocus('report');ACT.mem=()=>openLove('mem');ACT.conf=()=>openLove('conf');
function focusCard(){const L=focusDoc().s.filter(x=>x.ok&&kOf(x.ts)>=weekStartOf(today()));return`<button class="card hit" data-act="report"><span>🌳</span><div><b>گزارش باغ تمرکز</b><small>${L.length?`این هفته ${fa(L.length)} جلسه، ${hm(fMin(L))}`:'این هفته هنوز جلسه‌ای نداشته‌ای'}</small></div></button>`}
