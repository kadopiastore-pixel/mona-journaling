/* دوره‌ها: محتوای روز به روز که تمام می‌شود. هر دوره یک شیء است؛ روز یا درس/تمرین/نوشتن/کار دارد، یا فهرست tasks با ویدیو و ویس.
   پیشرفت هر دوره در سند «c-شناسه»: fin روزهای بسته‌شده (f کامل، s دو دقیقه‌ای، x ردشده)، st تیک‌های روز، w نوشته‌ها. */
const COURSES=[{...BODY28,goals:['body','care','calm'],aud:'برای زنان'},...CATALOG];
/* دوره‌های شخصی از فایل برنامه می‌آیند، نه از کد؛ همیشه رایگان‌اند و جای دوره‌ی خود اپ را نمی‌گیرند */
const OWNC=COURSES.length;
function packCourses(){COURSES.splice(OWNC);(PK.courses||[]).forEach(c=>{if(!COURSES.some(x=>x.id===c.id))COURSES.push(c)})}
/* متن‌ها در صفحه HTML می‌شوند، پس هر چیز وارداتی اول پاک می‌شود */
function cleanCourse(c){const s=x=>strip(S(x)),A=(x,f=s)=>(Array.isArray(x)?x:[]).map(f),two=x=>[s(x?.[0]),s(x?.[1])];if(!c||typeof c!=='object'||!/^m-[a-z0-9-]{1,30}$/.test(c.id))return null;
  const days=A(c.days,x=>({t:s(x?.t),m:+x?.m||c.minutes&&+c.minutes||5,l:s(x?.l),p:A(x?.p),w:A(x?.w),d:s(x?.d),s:s(x?.s),h:s(x?.h)})).slice(0,120);if(!s(c.title)||!days.length||days.some(x=>!x.t||!x.l||!x.p.length))return null;
  return{v:1,id:c.id,mine:1,title:s(c.title),emoji:s(c.emoji)||'🌿',by:s(c.by),minutes:+c.minutes||5,remind:isT(c.remind)?c.remind:'',goals:A(c.goals).filter(g=>GOALS.some(x=>x.k===g)),about:s(c.about),before:A(c.before),weeks:A(c.weeks,two),sources:A(c.sources,two).filter(x=>/^https:\/\//.test(x[1])),days}}
const unit=c=>c.price?'جلسه':'روز',crPer=c=>c.per||7,priceOf=c=>fa(c.price)+' هزار تومان';
/* دوره‌ی پولی: چند جلسه‌ی اول باز است؛ بقیه با buy باز می‌شود */
const crLock=(c,d,n)=>!!c.price&&n>c.free&&!d?.buy;
const crs=id=>COURSES.find(c=>c.id===id);
const crDoc=id=>{const d=docs.get('c-'+id);return d?JSON.parse(JSON.stringify(d)):null};
const crNext=(c,d)=>{for(let n=1;n<=c.days.length;n++)if(!d?.fin[n])return n;return 0};
const crToday=d=>Object.values(d.fin).some(x=>x.k===today()&&x.ty!=='x');
/* هر روز یک تمرین: روز بعد فردا باز می‌شود. روزهای گذشته همیشه بازند */
const crOpen=(c,d,n)=>!!d&&(!!c.demo||!!d.fin[n]||(n===crNext(c,d)&&!crToday(d)&&!crLock(c,d,n)));
const crDone=d=>Object.values(d?.fin||{}).filter(x=>x.ty!=='x').length;
const crActive=()=>COURSES.filter(c=>{const d=docs.get('c-'+c.id);return d&&!d.stop&&crNext(c,d)});
const courseFor=gs=>COURSES.find(c=>!c.demo&&!c.mine&&!c.price&&gs.some(g=>c.goals.includes(g)));
const crMeta=c=>c.price?[`${fa(c.days.length)} جلسه در ${fa(c.weeks.length)} هفته`,`هر جلسه حدود ${fa(c.minutes)} دقیقه`,c.aud].filter(Boolean).join(' · '):[fa(c.days.length)+' روز','روزی حدود '+fa(c.minutes)+' دقیقه',c.aud].filter(Boolean).join(' · ');

function startCourse(id,g){const c=crs(id),old=crDoc(id);if(old){old.stop=0;return put('c-'+id,old)}
  const d={start:today(),g:g||myGoals().find(x=>c.goals.includes(x))||c.goals[0]||'',fin:{},st:{},w:{}};
  if(c.remind&&NATIVE){const L=rems(),ids=new Set(L.map(x=>x.id));let n=30;while(ids.has(n))n++;if(n<=60){d.rid=n;saveRem(L.concat([{id:n,t:c.remind,e:c.emoji,l:'تمرین امروز',body:c.title,days:c.rdays||ALLD,on:true}]));if(!NATIVE.notifAllowed())NATIVE.askNotif()}}
  return put('c-'+id,d)}
const dropRem=rid=>{if(NATIVE&&rid)saveRem(rems().filter(x=>x.id!==rid))};
function closeDay(id,n,ty){const c=crs(id),d=crDoc(id);if(!d.fin[n]||d.fin[n].ty==='x')d.fin[n]={k:today(),ty};delete d.st[n];
  if(!crNext(c,d)&&!d.end){d.end=today();dropRem(d.rid);delete d.rid}return put('c-'+id,d)}

/* ---------- امروز ---------- */
const hitRow=(cls,e,t,d,cx)=>`<button class="card hit ${cls}" data-cx="${cx}"><span>${e}</span><div><b>${t}</b><small>${d}</small></div></button>`;
/* وقتی نمونه‌ی رایگان تمام شد، یادآوری‌اش سه روز در «امروز» می‌ماند و بعد می‌رود */
const crShow=c=>{const d=docs.get('c-'+c.id);if(!crLock(c,d,crNext(c,d)))return true;const k=Object.values(d.fin).map(x=>x.k).sort().pop();return!!k&&k>=shift(today(),-3)};
function courseCard(only){const L=crActive().filter(crShow);if(!L.length)return only?"":hitRow('sec-course','🎓','دوره‌ها و روتین‌ها','یک دوره شروع کن یا روتین خودت را بساز','tab|courses');
  return(only?L.slice(0,1):L).map(c=>{const d=docs.get('c-'+c.id),n=crNext(c,d),x=esc(c.days[n-1].t);if(crLock(c,d,n))return hitRow('sec-course',c.emoji,`${fa(c.free)} جلسه‌ی رایگان تمام شد`,`${c.title}؛ جلسه‌ی بعد: ${x}`,'course|'+c.id);return!c.demo&&crToday(d)?hitRow('sec-course',c.emoji,'تمرین امروز تمام شد',`${unit(c)} ${fa(n)} فردا باز می‌شود: ${x}`,'course|'+c.id):hitRow('sec-course',c.emoji,x,`${c.title}، ${unit(c)} ${fa(n)} از ${fa(c.days.length)}`,`cday|${c.id}|${n}`)}).join('')}

/* ---------- فهرست و معرفی ---------- */
function coursesView(){const on=new Set(crActive().map(c=>c.id)),gs=myGoals(),row=c=>{const d=docs.get('c-'+c.id),n=d?crDone(d):0,fit=c.goals.filter(g=>gs.includes(g));
   return`<button class="card crow" data-cx="course|${c.id}"><span class="cic">${c.emoji}</span><div class="bt"><b>${c.title}</b><small>${crMeta(c)}</small>${d?`<span class="gbar"><i style="width:${Math.round(n/c.days.length*100)}%"></i></span><small>${d.end?'تمام شد':d.stop?'متوقف است':fa(n)+' '+unit(c)+' انجام شده'}</small>`:fit.length?`<small class="fit">مناسب هدف «${goalOf(fit[0]).l}»</small>`:''}${c.price&&!d?`<small>${fa(c.free)} جلسه رایگان، بعد ${priceOf(c)}</small>`:''}</div></button>`};
  const A=COURSES.filter(c=>on.has(c.id)),M=COURSES.filter(c=>!on.has(c.id)&&c.mine),B=COURSES.filter(c=>!on.has(c.id)&&!c.demo&&!c.mine&&!c.price),P=COURSES.filter(c=>!on.has(c.id)&&c.price),Tr=P.filter(c=>c.trend),Pf=P.filter(c=>!c.trend&&gs.includes(c.goals[0])),T=COURSES.filter(c=>!on.has(c.id)&&c.demo),sec=(t,L)=>L.length?`<div class="sec">${t}</div>${L.map(row).join('')}`:'';
  $('v-courses').innerHTML=`<div class="top"><h1>🎓 دوره‌ها و روتین‌ها</h1></div>${goalChips()}${sec('در حال انجام',A)}${sec('دوره‌های خودم',M)}${sec('پیشنهاد برای هدف‌های تو',Pf)}${sec('دوره‌ی رایگان',B)}${sec('پرطرفدار این روزها',Tr)}${sec('دوره‌های دیگر',P.filter(c=>!Pf.includes(c)&&!c.trend))}${P.length?'<p class="note" style="margin:0 0 14px">دوره‌های پولی این نسخه آزمایشی‌اند و پولی کم نمی‌شود.</p>':''}${sec('دوره‌ی مدرس‌ها',T)}
  <div class="sec">روتین‌های من</div><p class="note" style="margin:0 0 10px">روتین تمام نمی‌شود؛ با چند سؤال برای خودت می‌سازی‌اش.</p>
  ${GOALS.filter(g=>ROUT[g.k]).sort((a,b)=>gs.includes(b.k)-gs.includes(a.k)).map(g=>`<button class="card crow" data-cx="rout|${g.k}"><span class="cic">${g.e}</span><div class="bt"><b>${ROUT[g.k].l}</b><small>${ROUT[g.k].d}</small></div><span class="tagx">${rtDoc().g[g.k]?'تغییر':'ساختن'}</span></button>`).join('')}
  <div class="sec">کلاسی بیرون از اپ داری؟</div><button class="card crow" data-cx="cls"><span class="cic">🎧</span><div class="bt"><b>برنامه‌ی کلاس خودم</b><small>${clsItems().length?fa(clsItems().length)+' کار، با ساعت و لینک':'ویس‌ها و تمرین‌هایش را اینجا بچین تا یادت نرود'}</small></div></button>`}
const chipSt=(c,d,n)=>{const f=d?.fin[n];return f?f.ty==='x'?'sk':'ok':d&&crNext(c,d)===n?'now':''};
function openCourse(id){const c=crs(id);if(!c)return;if(c.price)return openPaid(id);const d=crDoc(id),n=d?crNext(c,d):0,W=Math.ceil(c.days.length/7),wr=d?Object.keys(d.w).filter(k=>d.w[k].trim()):[];sheet={kind:'course',id};
  const btn=!d?`<button class="pri" data-cx="cstart|${id}">شروع دوره</button>`:d.stop?`<button class="pri" data-cx="cstart|${id}">ادامه‌ی دوره</button>`:!n?`<button class="pri" data-cx="cfin|${id}">دیدن پایان دوره</button>`:crOpen(c,d,n)?`<button class="pri" data-cx="cday|${id}|${n}">روز ${fa(n)}: ${esc(c.days[n-1].t)}</button>`:`<button class="pri" disabled>روز ${fa(n)} فردا باز می‌شود</button>`;
  const ways=Array.from({length:W},(_,w)=>{const X=c.days.slice(w*7,w*7+7);return`<div class="cwk"><b>${W>1?`هفته‌ی ${fa(w+1)}: `:''}${c.weeks[w]?.[0]||''}</b><small>${c.weeks[w]?.[1]||''}</small>${d?`<div class="cdays">${X.map((x,i)=>{const q=w*7+i+1,o=crOpen(c,d,q);return`<button class="${chipSt(c,d,q)}" data-cx="cday|${id}|${q}" ${o?'':'disabled'} aria-label="روز ${fa(q)}: ${esc(x.t)}${o?'':'، هنوز باز نشده'}">${fa(q)}</button>`}).join('')}</div>`:''}</div>`}).join('');
  const bef=`<div class="card"><h2>قبل از شروع</h2><ul class="cl ul">${c.before.map(x=>`<li>${x}</li>`).join('')}</ul></div>`;
  openSheet(`<div class="wrap"><div class="top"><h1 style="margin:0">${c.emoji} ${c.title}</h1><button class="x" data-close aria-label="بستن">×</button></div><p class="note" style="margin:6px 0 14px">${crMeta(c)}</p>
   <div class="card"><p class="cp">${c.about}</p></div>${d?'':bef}<div class="card"><h2>مسیر${d?` <small>${fa(crDone(d))} روز از ${fa(c.days.length)}</small>`:''}</h2>${ways}</div>
   ${wr.length?`<details class="card acc"><summary><div class="st"><b>نوشته‌های من</b><small>${fa(wr.length)} جواب</small></div><span class="chev" aria-hidden="true"></span></summary>${wr.sort((a,b)=>a-b).map(k=>{const[q,i]=k.split('.');return`<div class="rev"><small>روز ${fa(q)}: ${esc(c.days[q-1]?.w?.[i]||'')}</small><p>${esc(d.w[k])}</p></div>`}).join('')}</details>`:''}
   ${d?bef:''}${c.sources?`<details class="card acc"><summary><div class="st"><b>${c.mine?'منبع':'منابع بخش‌های سلامت'}</b></div><span class="chev" aria-hidden="true"></span></summary><ul class="cl ul">${c.sources.map(([t,u])=>`<li><a href="${u}" target="_blank" rel="noopener">${t}</a></li>`).join('')}</ul></details>`:''}
   ${d&&!d.stop&&n?`<button class="ghost wide" data-cx="cstop|${id}">توقف دوره</button>`:''}</div><div class="save"><div>${btn}</div></div>`)}

/* ---------- معرفی و خرید آزمایشی دوره‌ی پولی ---------- */
const ul=L=>`<ul class="cl ul">${L.map(x=>`<li>${x}</li>`).join('')}</ul>`,accd=(t,b)=>`<details class="card acc"><summary><div class="st"><b>${t}</b></div><span class="chev" aria-hidden="true"></span></summary>${b}</details>`;
function openPaid(id){const c=crs(id),d=crDoc(id),n=d?crNext(c,d):1,p=c.trend?null:myProf(c.goals[0]),lk=crLock(c,d,n),T=c.days.length,wr=d?Object.keys(d.w).filter(k=>d.w[k].trim()):[];sheet={kind:'course',id};
  const btn=!d?`<button class="pri" data-cx="cstart|${id}">شروع ${fa(c.free)} جلسه‌ی رایگان</button>`:d.stop?`<button class="pri" data-cx="cstart|${id}">ادامه‌ی دوره</button>`:!n?`<button class="pri" data-cx="cfin|${id}">دیدن پایان دوره</button>`:lk?`<button class="pri" data-cx="cpay|${id}">باز کردن ${fa(T-c.free)} جلسه‌ی بعد</button>`:crOpen(c,d,n)?`<button class="pri" data-cx="cday|${id}|${n}">جلسه‌ی ${fa(n)}: ${esc(c.days[n-1].t)}</button>`:`<button class="pri" disabled>جلسه‌ی ${fa(n)} فردا باز می‌شود</button>`;
  const ses=(x,q)=>{const st=chipSt(c,d,q),L=crLock(c,d,q),say=st==='ok'?'انجام شد':st==='sk'?'رد شد':L?'بخش پولی':q<=c.free?'رایگان':'';return`<button class="${st}" data-cx="csess|${id}|${q}"><span class="no">${st==='ok'?'✓':fa(q)}</span><span>${esc(x.t)}</span>${say?`<small>${say}</small>`:''}</button>`};
  const way=`<div class="card"><h2>سرفصل‌ها${d?` <small>${fa(crDone(d))} از ${fa(T)} جلسه</small>`:''}</h2>${c.weeks.map(([t,s],w)=>`<div class="cwk"><b>هفته‌ی ${fa(w+1)}: ${t}</b><small>${s}${p?.mod===w+1?' · <b style="display:inline;color:var(--sel)">مهم‌ترین هفته برای تو</b>':''}</small><div class="cses">${c.days.slice(w*c.per,(w+1)*c.per).map((x,i)=>ses(x,w*c.per+i+1)).join('')}</div></div>`).join('')}</div>`;
  const pitch=`<div class="card"><p class="csub">${c.sub}</p><p class="cp">${c.about}</p></div>
   ${p?.mod?`<div class="card"><h2>چرا برای تو</h2><p class="cp">از جواب‌هایت: «${p.n}». ${p.say} هفته‌ی ${fa(p.mod)} دوره، «${c.weeks[p.mod-1][0]}»، مستقیم سراغ همین می‌رود.</p></div>`:''}
   <div class="card"><h2>این دوره برای توست اگر</h2>${ul(c.who)}</div><div class="card"><h2>آخر ماه چه در دست داری</h2>${ul(c.get)}</div>`;
  const note=`<div class="card"><h2>پیش از شروع</h2>${ul([...c.before,`<b>برای چه کسی مناسب نیست:</b> ${c.notfor}`])}</div>`,base=accd('روش‌ها از کجا آمده‌اند',`${ul(c.basis.map(([a,b])=>`<b>${a}:</b> ${b}`))}<p class="note">متن و تمرین‌ها نوشته‌ی روزنگارند و از این روش‌ها الهام گرفته‌اند. صاحبان این آثار دوره را تأیید نکرده‌اند.</p>`);
  const notes=wr.length?`<details class="card acc"><summary><div class="st"><b>نوشته‌های من</b><small>${fa(wr.length)} جواب</small></div><span class="chev" aria-hidden="true"></span></summary>${wr.sort((a,b)=>a-b).map(k=>{const[q,i]=k.split('.');return`<div class="rev"><small>جلسه‌ی ${fa(q)}: ${esc(i==='9'?'از قرار قبلی':c.days[q-1]?.w?.[i]||'')}</small><p>${esc(d.w[k])}</p></div>`}).join('')}</details>`:'';
  const price=d?.buy?'':`<div class="card"><span class="price">${priceOf(c)}</span><p class="note">یک بار پرداخت، برای همیشه. ${fa(c.free)} جلسه‌ی اول رایگان است؛ اگر خوشت نیامد، چیزی نمی‌پردازی. این قیمت آزمایشی است.</p></div>`;
  openSheet(`<div class="wrap"><div class="top"><h1 style="margin:0">${c.emoji} ${c.title}</h1><button class="x" data-close aria-label="بستن">×</button></div><p class="note" style="margin:6px 0 14px">${crMeta(c)}</p>
   ${d?way+notes+price+note+base:pitch+way+price+note+base}${d&&!d.stop&&n?`<button class="ghost wide" data-cx="cstop|${id}">توقف دوره</button>`:''}</div><div class="save"><div>${btn}</div></div>`)}
function openPay(id){const c=crs(id),d=crDoc(id);sheet={kind:'cpay',id};const rest=c.weeks.map((w,i)=>[w,i]).filter(([,i])=>(i+1)*c.per>c.free);
  openSheet(`<div class="wrap"><div class="top"><h1 style="margin:0">ادامه‌ی «${c.title}»</h1><button class="x" data-cx="course|${id}" aria-label="برگشت">×</button></div>
   <p class="cp" style="margin:12px 0 14px">${d&&crDone(d)?`${fa(crDone(d))} جلسه را تمام کرده‌ای. `:''}${fa(c.days.length-c.free)} جلسه‌ی دیگر مانده:</p>
   <div class="card">${rest.map(([w,i])=>`<div class="cwk"><b>هفته‌ی ${fa(i+1)}: ${w[0]}</b><small>${c.days.slice(i*c.per,(i+1)*c.per).filter((_,j)=>i*c.per+j>=c.free).map(x=>esc(x.t)).join('، ')}</small></div>`).join('')}</div>
   <div class="card"><h2>آخر ماه چه در دست داری</h2>${ul(c.get)}</div>
   <div class="card"><span class="price">${priceOf(c)}</span><p class="note">یک بار پرداخت، بدون تمدید. نوشته‌ها و پیشرفتت سر جایش می‌ماند.</p></div>
   <p class="note"><b>این نسخه آزمایشی است.</b> با دکمه‌ی پایین پولی پرداخت نمی‌شود و همه‌ی جلسه‌ها باز می‌شوند.</p>
   <button class="ghost wide" data-cx="course|${id}">فعلاً نه</button></div><div class="save"><div><button class="pri" data-cx="cbuy|${id}">باز کردن آزمایشی، بدون پرداخت</button></div></div>`)}

/* ---------- ویدیو و ویس داخل هر کار ---------- */
const msT=x=>fa(Math.floor(x/60))+':'+faT(String(Math.floor(x%60)).padStart(2,'0'));
const waveH=q=>`<div class="wave">${Array.from({length:28},(_,i)=>`<i class="${i/28<q?'on':''}" style="height:${Math.round(8+24*Math.abs(Math.sin(i*1.7)*Math.cos(i*.6+1)))}px"></i>`).join('')}</div>`;
const PL='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg>',PA='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3.6v14H7zM13.4 5H17v14h-3.6z" fill="currentColor"/></svg>';
/* کار: [زمان، عنوان، v یا a، ثانیه، دستور، طرح نمونه، فایل] */
const mediaBox=(x,i)=>x[6]?(x[2]==='v'?`<video class="vfile" controls playsinline preload="metadata" src="${esc(x[6])}"></video>`:`<audio class="afile" controls preload="metadata" src="${esc(x[6])}"></audio>`)
 :x[2]==='v'?`<div class="vid" data-v="${i}"><div class="va">${artOf(x[5],.8)}</div><span class="vl">ویدیوی نمونه</span><button class="vp" data-cx="play|${i}" aria-label="پخش ${x[1]}">${PL}</button><span class="vb"><i></i></span><span class="vt">${msT(x[3])}</span></div>`
 :`<div class="aud" data-v="${i}"><button class="vp" data-cx="play|${i}" aria-label="پخش ${x[1]}">${PL}</button><div class="va">${waveH(0)}</div><span class="vt">${msT(x[3])}</span></div>`;
let vid=null;
function stopVid(){if(!vid)return;cancelAnimationFrame(vid.f);const b=vid.el.querySelector('.vp');if(b){b.innerHTML=PL;b.classList.remove('go')}vid=null}
function playVid(i){const was=vid?.i===i&&vid.el.isConnected;stopVid();if(was||sheet?.kind!=='cday')return;const el=$('sheet').querySelector(`[data-v="${i}"]`),x=crs(sheet.id).days[sheet.n-1].tasks[i],t0=performance.now(),b=el.querySelector('.vp'),bar=el.querySelector('.vb i');b.innerHTML=PA;b.classList.add('go');
  const me=vid={i,el,f:0},go=()=>{if(vid!==me)return;if(!el.isConnected){vid=null;return}const t=(performance.now()-t0)/1000;if(t>=x[3])return stopVid();el.querySelector('.va').innerHTML=x[2]==='v'?artOf(x[5],t):waveH(t/x[3]);el.querySelector('.vt').textContent=msT(x[3]-t);if(bar)bar.style.width=t/x[3]*100+'%';me.f=requestAnimationFrame(go)};go()}

/* ---------- تمرین روز ---------- */
const dayParts=(c,n,d)=>{const x=c.days[n-1];return x.tasks?x.tasks.map((t,i)=>['t'+i,t[1],t[0],mediaBox(t,i)+`<p class="cp" style="margin-top:10px">${t[4]}</p>`])
 :[['l','درس',c.price?'۲ دقیقه':'صبح',`<p class="cp">${x.l}</p>`],['p',`تمرین، ${fa(x.m)} دقیقه`,c.price?'با حوصله':'هر وقت آرامی',`<ol class="cl">${x.p.map(q=>`<li>${q}</li>`).join('')}</ol>`],['w','بنویس',c.price?'چند خط':'قبل از خواب',x.w.map((q,i)=>`<label class="lab" for="cw${i}">${q}</label><textarea class="field" id="cw${i}" data-cw="${n}.${i}" maxlength="3000">${esc(d.w[n+'.'+i]||'')}</textarea>`).join('')],['d',c.price?'قرار تا جلسه‌ی بعد':'کار کوچک امروز',c.price?'قبول می‌کنم':'در طول روز',`<p class="cp">${x.d}</p>`]]};
function openDay(id,n,short){const c=crs(id),d=crDoc(id);n=+n;if(!c||!d||!crOpen(c,d,n))return;stopVid();const x=c.days[n-1],f=d.fin[n],fresh=!f||f.ty==='x';sheet={kind:'cday',id,n,short:x.s&&fresh?(short??settings().min===5):false};
  const P=dayParts(c,n,d),tk=d.st[n]||{},left=P.filter(p=>!tk[p[0]]).length,one=settings().sty==='lost'&&fresh&&!x.tasks,cur1=P.find(p=>!tk[p[0]])?.[0];
  const part=([k,h,w,b])=>{const on=!!tk[k],ck=fresh?`<button class="ck ${on?'on':''}" data-cx="cstep|${k}" aria-pressed="${on}" aria-label="${h} انجام شد">✓</button>`:'';return one&&k!==cur1?`<div class="card cpart shut"><div class="chd"><h2>${h}</h2><span class="tagx">${w}</span>${ck}</div></div>`:`<div class="card cpart"><div class="chd"><h2>${h}</h2><span class="tagx">${w}</span>${ck}</div>${b}</div>`};
  openSheet(`<div class="wrap"><div class="top"><h1 style="margin:0">${esc(x.t)}</h1><button class="x" data-close aria-label="بستن">×</button></div><p class="note" style="margin:4px 0 14px">${c.title}، ${unit(c)} ${fa(n)} از ${fa(c.days.length)}${f&&!fresh?` · انجام شده در ${fmt(f.k,{day:'numeric',month:'long'})}`:''}</p>
   ${c.price&&n>1&&d.fin[n-1]?`<div class="card"><h2>از جلسه‌ی قبل</h2><p class="cp">${c.days[n-2].d}</p><label class="lab" for="cwb">چطور پیش رفت؟ نشد هم جواب است.</label><textarea class="field" id="cwb" data-cw="${n}.9" maxlength="1000">${esc(d.w[n+'.9']||'')}</textarea></div>`:''}
   ${sheet.short?`<div class="card"><h2>نسخه‌ی ۲ دقیقه‌ای</h2><p class="cp">${x.s}</p></div><button class="btn full" data-cx="cshort|0">دیدن تمرین کامل</button>`
   :P.map(part).join('')+(x.h?`<details class="card acc"><summary><div class="st"><b>اگر سخت بود</b></div><span class="chev" aria-hidden="true"></span></summary><p class="cp">${x.h}</p></details>`:'')+(x.s&&fresh?'<button class="btn full" data-cx="cshort|1">امروز فقط ۲ دقیقه وقت دارم</button>':'')}
   ${fresh&&!c.demo&&!f?`<button class="ghost wide" data-cx="cskip">رد کردن این ${unit(c)}</button>`:''}
   ${c.demo?`<div class="row2" style="margin-top:10px">${n>1?`<button class="btn" data-cx="cday|${id}|${n-1}">روز قبل</button>`:''}${n<c.days.length?`<button class="btn" data-cx="cday|${id}|${n+1}">روز بعد</button>`:''}</div>`:''}</div>
   ${fresh?`<div class="save"><div><button class="pri" id="cDone" data-cx="cdone" ${sheet.short||!left?'':'disabled'}>${sheet.short?'انجام شد':doneTxt(left)}</button></div></div>`:''}`)}
const doneTxt=l=>l?`${fa(l)} بخش مانده`:'تمرین امروز تمام شد';
/* بعد از هر روز: گیاه همان هدف، بزرگ‌تر از قبل */
function openGrow(id,n){const c=crs(id),d=crDoc(id),g=d.g,nd=goalDays(g),nx=crNext(c,d);if(!nx&&!c.demo)return openFin(id);sheet={kind:'grow'};
  openSheet(`<div class="wrap grow">${SPC[g]?plantSvg(g,nd,'up',1):`<div class="bigE">${c.emoji}</div>`}<h1>${unit(c)==='روز'?'روز':'جلسه‌ی'} ${fa(n)} تمام شد</h1>${SPC[g]?`<p>${SPC[g][0]} تو: ${LV[lv(nd)][1]}<br><small>${toNext(nd)}</small></p>`:''}${c.price?`<p class="note">قرار تا جلسه‌ی بعد: ${esc(c.days[n-1].d)}</p>`:''}${nx&&!c.demo?`<p class="note">${c.price?'جلسه‌ی بعد':'فردا'}: ${esc(c.days[nx-1].t)}</p>`:''}<button class="pri wide" data-close>باشه</button>${nx&&crLock(c,d,nx)?`<button class="btn full" data-cx="cpay|${id}">دیدن ادامه‌ی دوره</button>`:''}${SPC[g]?'<button class="btn full" data-cx="tab|garden">دیدن باغ</button>':''}</div>`)}
function openFin(id){const c=crs(id),d=crDoc(id),K=Object.values(d.fin).filter(x=>x.ty!=='x').map(x=>x.k).sort(),dm=dayMood(),av=L=>{const v=L.map(k=>dm.get(k)).filter(Boolean);return v.length?v.reduce((a,b)=>a+b,0)/v.length:0},a=av(K.slice(0,7)),b=av(K.slice(-7)),words=Object.values(d.w).join(' ').split(/\s+/).filter(Boolean).length;sheet={kind:'cfin',id};
  openSheet(`<div class="wrap grow"><div class="top"><span></span><button class="x" data-close aria-label="بستن">×</button></div>${SPC[d.g]?plantSvg(d.g,Math.max(21,goalDays(d.g)),'up'):`<div class="bigE">${c.emoji}</div>`}<h1>تمامش کردی!</h1><p>${c.title}<br>${fa(crDone(d))} ${unit(c)} از ${fa(c.days.length)} ${unit(c)}${words?`، ${fa(words)} کلمه نوشته`:''}</p>
   ${a&&b&&K.length>7?`<div class="card"><h2>حالت در این دوره</h2><div class="fmood"><div>${face(Math.round(a),48)}<small>هفته‌ی اول</small></div><div>${face(Math.round(b),48)}<small>هفته‌ی آخر</small></div></div></div>`:''}
   <div class="card" style="text-align:start"><h2>کدام تمرین را نگه می‌داری؟</h2><input class="field" id="cKeep" maxlength="60" value="${esc(d.keep||'')}" placeholder="مثلاً ده نفس آرام قبل از خواب"><button class="btn full" data-cx="ckeep" style="margin-top:10px">اضافه به عادت‌هایم</button></div><button class="btn full" data-cx="tab|garden">دیدن یادگاری در باغ</button></div>`)}

/* ---------- برنامه‌ی کلاس خودم: اسم، زمان و لینک؛ خود فایل همان‌جا که بوده می‌ماند ---------- */
const clsItems=()=>docs.get('cls')?.items||[];
const CW={am:['صبح','08:00'],day:['در طول روز','14:00'],pm:['قبل از خواب','22:30'],wk:['هفته‌ای یک بار','18:00']},CWO=['am','day','pm','wk'];
const clsRow=(x,tail)=>`<div class="mrow"><span class="be">🎧</span><div class="bt"><b>${esc(x.l)}</b><small>${x.w==='wk'?WD[x.d]+'‌ها':CW[x.w][0]}${x.url?` · <a href="${esc(x.url)}" target="_blank" rel="noopener">باز کردن لینک</a>`:''}</small></div>${tail}</div>`;
function clsCard(k,d){const L=clsItems().filter(x=>x.w!=='wk'||x.d===wdOf(k)).sort((a,b)=>CWO.indexOf(a.w)-CWO.indexOf(b.w));return L.length?`<div class="card sec-cls"><h2>🎧 کلاس من <button class="btn sm end" data-cx="cls">ویرایش</button></h2>${L.map(x=>clsRow(x,`<button class="ck ${d.done['k-'+x.id]?'on':''}" data-cx="clsck|${x.id}" aria-pressed="${!!d.done['k-'+x.id]}" aria-label="${esc(x.l)} انجام شد">✓</button>`)).join('')}</div>`:''}
function openCls(){const old=sheet?.kind==='cls'?sheet:null,f=old?.f||{l:'',url:'',w:'pm',d:5,rem:true};sheet={kind:'cls',f};const L=clsItems();
  openSheet(`<div class="wrap"><div class="top"><h1 style="margin:0">🎧 برنامه‌ی کلاس خودم</h1><button class="x" data-close aria-label="بستن">×</button></div><p class="note" style="margin:10px 0 14px">کلاسی در تلگرام یا جای دیگر داری؟ بنویس کدام ویس یا تمرین، کی. فقط اسم، زمان و لینک اینجا می‌ماند.</p>
   ${L.length?`<div class="card mlist">${L.map(x=>clsRow(x,`<button class="btn sm" data-cx="clsdel|${x.id}" aria-label="حذف ${esc(x.l)}">حذف</button>`)).join('')}</div>`:''}
   <div class="card"><h2>اضافه کردن</h2><label class="lab" for="kL">اسم</label><input class="field" id="kL" maxlength="80" value="${esc(f.l)}" placeholder="مثلاً ویس مدیتیشن"><label class="lab" for="kU">لینک پیام (اختیاری)</label><input class="field" id="kU" dir="ltr" inputmode="url" value="${esc(f.url)}" placeholder="https://t.me/…">
   <div class="lab">کی؟</div><div class="quick">${CWO.map(w=>`<button data-cx="clsw|${w}" class="${f.w===w?'on':''}" aria-pressed="${f.w===w}">${CW[w][0]}</button>`).join('')}</div>${f.w==='wk'?`<div class="quick" style="margin-top:8px">${ALLD.map(w=>`<button data-cx="clsd|${w}" class="${f.d===w?'on':''}" aria-pressed="${f.d===w}">${WD[w]}</button>`).join('')}</div>`:''}
   ${NATIVE?`<label class="sw2" style="margin-top:10px"><span>یادآوری کن، ساعت ${faT(CW[f.w][1])}</span><input type="checkbox" id="kR" ${f.rem?'checked':''}></label>`:''}<button class="pri wide" data-cx="clsadd">اضافه به برنامه</button></div></div>`)}
const clsKeep=()=>{const f=sheet.f;f.l=$('kL').value;f.url=$('kU').value;if($('kR'))f.rem=$('kR').checked};
const keepY=fn=>{const y=$('sheet').scrollTop;fn();$('sheet').scrollTop=y};

Object.assign(CX,{
 tab:v=>{if(sheet)closeSheet();show(v)},
 course:openCourse,
 cstart:id=>{const was=crDoc(id);startCourse(id);refresh();if(was)return openCourse(id);const c=crs(id);openDay(id,crNext(c,crDoc(id)))},
 cstop:(id,b)=>{if(!b.dataset.arm){b.dataset.arm=1;b.textContent='مطمئنم؛ متوقفش کن (پیشرفتت می‌ماند)';return}const d=crDoc(id);d.stop=1;dropRem(d.rid);delete d.rid;put('c-'+id,d);refresh();openCourse(id)},
 cpay:openPay,cbuy:id=>{if(!crDoc(id))startCourse(id);const d=crDoc(id);d.buy=1;put('c-'+id,d);refresh();toast('همه‌ی جلسه‌ها باز شد.');openCourse(id)},
 csess:(id,n)=>{const c=crs(id),d=crDoc(id);n=+n;if(crOpen(c,d,n))return openDay(id,n);if(crLock(c,d,n))return openPay(id);toast(d?crNext(c,d)===n?'این جلسه فردا باز می‌شود.':'جلسه‌ها به ترتیب باز می‌شوند.':'اول دوره را شروع کن.')},
 cday:(id,n)=>openDay(id,n),cshort:v=>openDay(sheet.id,sheet.n,v==='1'),cfin:openFin,play:i=>playVid(+i),
 cstep:(k,b)=>{const s=sheet,d=crDoc(s.id),t=d.st[s.n]=d.st[s.n]||{};if(t[k])delete t[k];else t[k]=1;put('c-'+s.id,d);if(settings().sty==='lost'&&!crs(s.id).demo)return keepY(()=>openDay(s.id,s.n));
  b.classList.toggle('on',!!t[k]);b.setAttribute('aria-pressed',!!t[k]);const l=dayParts(crs(s.id),s.n,d).filter(p=>!t[p[0]]).length;$('cDone').disabled=!!l;$('cDone').textContent=doneTxt(l)},
 cdone:()=>{const{id,n,short}=sheet;stopVid();closeDay(id,n,short?'s':'f');refresh();openGrow(id,n)},
 cskip:()=>{const{id,n}=sheet;closeDay(id,n,'x');refresh();const c=crs(id);toast(`این ${unit(c)} رد شد. هر وقت خواستی بازش کن.`);const d=crDoc(id),q=crNext(c,d);q?crOpen(c,d,q)?openDay(id,q):openCourse(id):openFin(id)},
 ckeep:()=>{const v=$('cKeep').value.trim();if(!v)return toast('اول بنویس کدام تمرین.');const d=crDoc(sheet.id);if(d.keep===v)return toast('قبلاً اضافه شده.');d.keep=v;put('c-'+sheet.id,d);addLib({h:'k'+Date.now().toString(36),e:crs(sheet.id).emoji,l:v,c:'care',b:40});refresh();toast('به عادت‌هایت اضافه شد.')},
 cls:openCls,clsw:w=>{clsKeep();sheet.f.w=w;keepY(openCls)},clsd:w=>{clsKeep();sheet.f.d=+w;keepY(openCls)},
 clsadd:()=>{clsKeep();const f=sheet.f,l=f.l.trim(),u=f.url.trim();if(!l)return toast('اسم ویس یا تمرین را بنویس.');if(u&&!/^https?:\/\/\S+$/.test(u))return toast('لینک باید با https شروع شود.');const x={id:uidNew('k'),l,url:u,w:f.w,d:f.d,rid:0};
  if(NATIVE&&f.rem){const L=rems(),ids=new Set(L.map(r=>r.id));let n=30;while(ids.has(n))n++;if(n<=60){x.rid=n;saveRem(L.concat([{id:n,t:CW[f.w][1],e:'🎧',l,body:'از برنامه‌ی کلاس خودت',days:f.w==='wk'?[f.d]:ALLD,on:true}]));if(!NATIVE.notifAllowed())NATIVE.askNotif()}}
  put('cls',{items:clsItems().concat([x])});sheet.f={...f,l:'',url:''};openCls();refresh();toast('به «امروز» اضافه شد.')},
 clsdel:(id,b)=>{if(!b.dataset.arm){b.dataset.arm=1;b.textContent='مطمئنی؟';return}const x=clsItems().find(i=>i.id===id);dropRem(x?.rid);clsKeep();put('cls',{items:clsItems().filter(i=>i.id!==id)});keepY(openCls);refresh()},
 clsck:id=>{const d=dayDoc(cur);d.done['k-'+id]=!d.done['k-'+id];saveDay(cur,d);rerender()}});
$('sheet').addEventListener('input',ev=>{const k=ev.target.dataset?.cw;if(!k||sheet?.kind!=='cday')return;const d=crDoc(sheet.id);d.w[k]=ev.target.value;if(!d.w[k])delete d.w[k];putLater('c-'+sheet.id,d)});
