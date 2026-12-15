/* ---------- آمار ---------- */
/* یادآورها: در اندروید روی خود گوشی زمان‌بندی می‌شوند؛ در نسخه‌ی وب به تقویم اضافه می‌شوند.
   شناسه‌ی ۱ در اندروید آلارم زنگ‌دار بیداری است؛ یادآورهای تازه از ۳۰ به بعد شماره می‌گیرند. */
const REM_VER=4;
const daysTxt=d=>!d||d.length===7?'هر روز':d.join()===SAT_THU.join()?'شنبه تا پنج‌شنبه':d.map(i=>WD[i]).join('، ');
function remindUrl(r){const n=new Date(),[h,m]=r.t.split(':').map(Number),s=new Date(n.getFullYear(),n.getMonth(),n.getDate(),h,m);if(s<n)s.setDate(s.getDate()+1);
  while(r.days&&!r.days.includes((s.getDay()+1)%7))s.setDate(s.getDate()+1);
  const f=d=>d.getFullYear()+String(d.getMonth()+1).padStart(2,'0')+String(d.getDate()).padStart(2,'0')+'T'+String(d.getHours()).padStart(2,'0')+String(d.getMinutes()).padStart(2,'0')+'00';
  const en=new Date(s.getTime()+10*6e4),tz=Intl.DateTimeFormat().resolvedOptions().timeZone||'Asia/Tehran',BY=['SA','SU','MO','TU','WE','TH','FR'];
  return'https://calendar.google.com/calendar/render?'+new URLSearchParams({action:'TEMPLATE',text:r.e+' '+r.l,details:(r.body||'')+'\n\nاز روزنگار',dates:f(s)+'/'+f(en),ctz:tz,recur:'RRULE:FREQ=WEEKLY;BYDAY='+(r.days||ALLD).map(i=>BY[i]).join(',')})}
const natRem=()=>{try{const l=JSON.parse(NATIVE.getReminders()||'null');return Array.isArray(l)&&l.length?l:null}catch(e){return null}};
/* فهرست یادآورها هرگز با آپدیت عوض نمی‌شود؛ فقط کاربر عوضش می‌کند */
const rems=()=>(NATIVE?natRem():settings().remind)||REMIND.map(r=>({...r,on:!NATIVE||PK.kind==='personal'}));
function saveRem(l){if(!NATIVE)return setSettings({remind:l});NATIVE.setReminders(JSON.stringify(l.map(r=>({...r,v:REM_VER,title:r.e+' '+r.l,quotes:r.q==='am'?AM:r.q==='pm'?PM:undefined,qstart:'2026-11-20'}))))}
function remCard(){const l=rems().slice().sort((a,b)=>a.t<b.t?-1:1),ok=!NATIVE||NATIVE.notifAllowed(),bat=!NATIVE||!NATIVE.batteryOk||NATIVE.batteryOk();
  return`<div class="card" id="remCard"><h2>⏰ یادآورها <button class="btn sm end" id="remAdd">➕ تازه</button></h2>
   ${NATIVE?'':'<p class="note" style="margin:0 0 10px">در نسخه‌ی وب، «تقویم» یادآور را در همان روزها و ساعت به تقویم گوگل گوشی‌ات اضافه می‌کند.</p>'}
   ${ok?'':'<p class="insight" style="margin:0 0 8px">🔕 اعلان‌های اپ خاموش‌اند؛ تا روشنشان نکنی، هیچ یادآوری نمی‌آید. <button class="btn sm" id="remNotif">روشن کردن</button></p>'}
   ${bat?'':'<p class="insight" style="margin:0 0 8px">🔋 محدودیت باتری گوشی ممکن است جلوی یادآورهای به‌موقع را بگیرد. <button class="btn sm" id="remBat">بررسی تنظیمات باتری</button></p>'}
   ${l.length?l.map(r=>`<div class="tr">${NATIVE?`<input type="checkbox" class="cbx" data-ron="${r.id}" ${r.on?'checked':''} aria-label="روشن یا خاموش کردن ${esc(r.l)}">`:''}<button class="rl" data-redit="${r.id}"><b>${r.e} ${esc(r.l)}</b><small>${faT(r.t)} · ${daysTxt(r.days)}</small></button>${NATIVE?'':`<button class="btn sm" data-rem="${r.id}">📅 تقویم</button>`}</div>`).join(''):'<p class="note" style="margin:0">یادآوری نداری.</p>'}
   ${NATIVE?'<p style="margin:10px 0 0"><button class="btn sm" id="remTest">🔔 ارسال یک اعلان آزمایشی</button></p>':''}</div>`}
function openRem(id){const r=id?rems().find(x=>x.id===id):{t:'20:00',e:'🔔',l:'',body:'',days:ALLD};if(!r)return;sheet={kind:'rem',id,r,days:new Set(r.days&&r.days.length?r.days:ALLD)};
  openSheet(`<div class="wrap"><div class="top"><h1 style="margin:0">${id?'ویرایش یادآور':'یادآور تازه'}</h1><button class="x" data-close aria-label="بستن">×</button></div>
  <div class="lab">عنوان</div><input class="field" id="rL" value="${esc((id?r.e+' ':'')+r.l)}" placeholder="مثلاً 💊 ویتامین"><div class="lab">متن اعلان</div><input class="field" id="rB" value="${esc(r.body||'')}" placeholder="اختیاری" ${r.q?'disabled':''}>
  ${r.q?'<p class="note">متن این یادآور هر روز با جمله‌ی همان روز عوض می‌شود.</p>':''}
  <div class="lab">ساعت</div><input class="field" type="time" id="rT" value="${r.t}"><div class="lab">روزها</div><div class="quick">${ALLD.map(w=>`<button data-rd="${w}" class="${sheet.days.has(w)?'on':''}">${WD[w]}</button>`).join('')}</div>
  </div><div class="save"><div>${id?'<button class="delb" id="rDel">🗑️ حذف</button>':''}<button class="pri" id="rSave">ذخیره</button></div></div>`)}
$('sheet').addEventListener('click',ev=>{if(sheet?.kind!=='rem')return;const b=ev.target.closest('button');if(!b)return;const s=sheet;
  if(b.dataset.rd){const w=+b.dataset.rd;s.days.has(w)?s.days.delete(w):s.days.add(w);b.classList.toggle('on');return}
  if(b.id==='rDel'){saveRem(rems().filter(x=>x.id!==s.id));closeSheet();refresh();return toast('یادآور حذف شد.')}
  if(b.id==='rSave'){const v=$('rL').value.trim(),t=$('rT').value;if(!v||!t)return toast('عنوان و ساعت را وارد کن.');if(!s.days.size)return toast('دست‌کم یک روز را انتخاب کن.');
    let[e,l]=splitEmoji(v);if(e==='⭐')e=s.id?s.r.e:'🔔';const L=rems(),ids=new Set(L.map(x=>x.id));let nid=s.id;if(!nid){nid=30;while(ids.has(nid))nid++;if(nid>60)return toast('فهرست یادآورها پر است. اول یکی را حذف کن.')}
    const r={...s.r,id:nid,e:strip(e),l,t,body:$('rB').value.trim(),days:[...s.days].sort(),on:true};saveRem(s.id?L.map(x=>x.id===nid?{...r,on:x.on}:x):L.concat([r]));if(NATIVE&&!NATIVE.notifAllowed())NATIVE.askNotif();closeSheet();refresh();toast('⏰ یادآور ذخیره شد.')}});
let chartRO=null;
function sleepCard(ks,dm){
  const t=today(),rows=ks.map(k=>[k,dayDoc(k).sleep]),withD=rows.filter(([,s])=>sleepDur(s)),withQ=rows.filter(([,s])=>s.q);
  if(!withD.length&&!withQ.length)return`<div class="card"><h2>😴 خواب</h2><div class="empty">هنوز خوابی ثبت نشده. هر صبح در صفحه‌ی «امروز» ثبت کن که دیشب چطور خوابیدی تا نمودار خوابت اینجا نمایش داده شود.</div></div>`;
  const avgD=withD.length?Math.round(withD.reduce((a,[,s])=>a+sleepDur(s),0)/withD.length):0;
  const avgQ=withQ.length?withQ.reduce((a,[,s])=>a+s.q,0)/withQ.length:0;
  const last=[];for(let i=13;i>=0;i--)last.push(shift(t,-i));
  const H=600; /* ۱۰ ساعت = ارتفاع کامل */
  const bars=last.map(k=>{const s=dayDoc(k).sleep,m=sleepDur(s),q=s.q;const h=m?Math.max(6,Math.min(m,H)/H*100):(q?6:0);
    return`<div class="col" title="${fmt(k,{day:'numeric',month:'long'})}: ${durTxt(m)}${q?' · '+SLEEPQ[q][0]:''}"><span class="b" style="height:${h}%;background:${q?`var(${MOODS[q][1]})`:'var(--soft)'};opacity:${m||q?1:.25}"></span><small>${fa(pparts(dateOf(k)).day)}</small></div>`}).join('');
  /* خواب و حال */
  const good=[],bad=[];ks.forEach(k=>{const q=dayDoc(k).sleep.q;if(!q||!dm.has(k))return;if(q>=4)good.push(dm.get(k));else if(q<=2)bad.push(dm.get(k))});
  const av=a=>a.reduce((x,y)=>x+y,0)/a.length;
  let ins='';if(good.length&&bad.length){const g=av(good),b=av(bad);ins=`<div class="insight">💡 در ${fa(good.length)} روزی که خوابت خوب یا عالی بود، میانگین حالت <b>${fa(g.toFixed(1))}</b> از ۵ بود؛ در ${fa(bad.length)} روزی که خوابت بد بود، <b>${fa(b.toFixed(1))}</b>.${good.length+bad.length<10?' تعداد روزها هنوز کم است؛ با احتیاط بخوان.':''} این فقط هم‌زمانی را نشان می‌دهد، نه علت را.</div>`}
  else if(withQ.length>=3)ins=`<div class="insight">💡 چند روز دیگر خواب و حال را چند روز ثبت کن تا ارتباط کیفیت خواب و حال روزانه را ببینی.</div>`;
  const fc={};rows.forEach(([,s])=>s.f.forEach(f=>fc[f]=(fc[f]||0)+1));const topF=Object.entries(fc).sort((a,b)=>b[1]-a[1]).slice(0,5);
  const fl=topF.length?`<div class="lab" style="margin-top:14px">بیشترین اثر روی خوابت (۳۰ روز)</div>${topF.map(([f,c])=>`<div class="hrow"><span>${esc((SFACT.find(x=>x[0]===f)||[,f])[1])}</span><div class="hbar"><span style="width:${c/Math.max(withQ.length,withD.length,1)*100}%;background:var(${SFACT_POS.has(f)?'--m5':'--m2'})"></span></div><b>${fa(c)}</b></div>`).join('')}`:'';
  return`<div class="card"><h2>😴 خواب <small>۳۰ روز اخیر</small></h2>
   <div class="big"><div><b>${durShort(avgD)}</b><small>میانگین مدت</small></div><div><b>${avgQ?SLEEPQ[Math.round(avgQ)][1]+' '+fa(avgQ.toFixed(1)):'—'}</b><small>میانگین کیفیت از ۵</small></div><div><b>${fa(new Set([...withD,...withQ].map(([k])=>k)).size)}</b><small>شب ثبت‌شده</small></div></div>
   <div class="lab">۱۴ شب اخیر · ارتفاع = مدت خواب، رنگ = کیفیت</div>
   <div class="sbars"><div class="goal" style="bottom:${18+Math.round(480/H*120)}px"><span>۸ ساعت</span></div>${bars}</div>
   ${ins}${fl}</div>`}
function loveStats(ks){const t=today(),last=ks.slice(-14),rows=ks.slice().reverse().map(k=>[k,dayDoc(k)]).filter(([,d])=>d.lmood||d.lgood||d.lbad);
  const ms=ks.map(k=>dayDoc(k).lmood).filter(Boolean),yar=ks.filter(k=>autoOn(dayDoc(k),'yar',k)||dayDoc(k).habits.yar).length;
  if(!rows.length&&!yar)return`<div class="card"><h2>💞 مرور رابطه</h2><div class="empty">هنوز مروری ثبت نشده. هر شب بخش «💞 امشب بین ما» در کارت «مرور شب» را پر کن تا اینجا جمع شود.</div></div>`;
  return`<div class="card"><h2>💞 مرور رابطه <small>۳۰ روز اخیر</small></h2>
   <div class="big" style="margin:0 0 12px"><div><b>${ms.length?LM[Math.round(ms.reduce((a,b)=>a+b,0)/ms.length)-1]:'—'}</b><small>میانگین حال رابطه</small></div><div><b>${fa(yar)}</b><small>دیدار یار</small></div><div><b>${fa(rows.length)}</b><small>شب با مرور</small></div></div>
   <div class="lab" style="margin-top:0">۱۴ روز اخیر</div><div class="strip">${last.map(k=>{const m=dayDoc(k).lmood;return`<span title="${fmt(k,{day:'numeric',month:'long'})}">${m?LM[m-1]:'·'}</span>`}).join('')}</div>
   ${rows.slice(0,5).map(revRow).join('')}
   ${rows.length>5?`<details class="sub"><summary>شب‌های قبل‌تر (${fa(rows.length-5)})</summary>${rows.slice(5).map(revRow).join('')}</details>`:''}</div>`}
const revRow=([k,d])=>`<div class="rev"><small>${fmt(k,{weekday:'long',day:'numeric',month:'long'})} ${d.lmood?LM[d.lmood-1]:''}</small>${d.lgood?`<p>🌟 ${esc(d.lgood)}</p>`:''}${d.lbad?`<p>🌧️ ${esc(d.lbad)}</p>`:''}</div>`;
function settingsCard(){const st=settings(),off=st.offSec||[],offQ=st.offQ||[],T=(docs.get('trash')||{items:[]}).items;
  return`<details class="card acc" id="setCard" data-acc="set" ${accState.set?'open':''}><summary><span class="sw" style="--c:#64748b" aria-hidden="true"></span><div class="st"><b>⚙️ تنظیمات</b><small>اسم، ظاهر، قفل، بخش‌های صفحه‌ی امروز، سطل بازیافت</small></div><span class="chev" aria-hidden="true"></span></summary>
   <div class="lab" style="margin-top:4px">اسم من</div><input class="field" id="stName" maxlength="30" value="${esc(myName())}" placeholder="با چه اسمی صدایت کنیم؟">
   <div class="lab">ظاهر</div><div class="quick">${[['','مثل گوشی'],['light','روشن'],['dark','تیره']].map(([k,l])=>`<button data-th="${k}" class="${(st.theme||'')===k?'on':''}">${l}</button>`).join('')}</div>
   <div class="row2" style="margin-top:16px"><button class="btn sm" id="lockSet">🔒 ${st.lock?'قفل روشن است':'گذاشتن رمز'}</button><button class="btn sm" id="tourGo">🎓 آموزش اپ</button></div>
   <div class="lab">بخش‌هایی که در صفحه‌ی «امروز» نمایش داده شوند</div>
   ${SECS.filter(([k])=>secOk(k)).map(([k,l])=>`<label class="sw2"><span>${l}</span><input type="checkbox" data-sec="${k}" ${off.includes(k)?'':'checked'}></label>`).join('')}
   <div class="lab">سؤال‌های مرور شب</div>
   ${NIGHT_Q.map(([k,l])=>`<label class="sw2"><span>${l}</span><input type="checkbox" data-q="${k}" ${offQ.includes(k)?'':'checked'}></label>`).join('')}
   <div class="lab">🗑️ سطل بازیافت <small style="font-weight:500">موارد حذف‌شده تا ${fa(TRASH_DAYS)} روز اینجا می‌مانند</small></div>
   ${T.length?T.map(x=>`<div class="tr"><div><b>${esc(x.label)}</b><small>${fmt(kOf(x.at),{day:'numeric',month:'long'})} · ${fa(Math.max(0,TRASH_DAYS-Math.floor((Date.now()-x.at)/864e5)))} روز تا حذف کامل</small></div><button class="btn sm" data-rest="${x.id}">↩️ برگرداندن</button></div>`).join(''):'<p class="note" style="margin:0">سطل بازیافت خالی است.</p>'}
   <p class="note">همه‌چیز فقط روی همین گوشی می‌ماند و رمزنگاری نشده است. نسخه‌ی اندروید و نسخه‌ی وب داده‌های جدا دارند. با حذف برنامه، داده‌ها هم پاک می‌شوند؛ پس پشتیبان بگیر.</p></details>`}
function statsView(){
  const t=today(),from=shift(t,-29),dm=dayMood();const ks=[];for(let k=from;k<=t;k=shift(k,1))ks.push(k);
  const sets=new Map(ks.map(k=>[k,actsOn(k)]));
  const es=entries().filter(e=>kOf(e.ts)>=from),cnt=[0,0,0,0,0,0];es.forEach(e=>cnt[e.mood]++);
  const freq={};sets.forEach(s=>s.forEach(a=>freq[a]=(freq[a]||0)+1));
  const top=Object.entries(freq).sort((a,b)=>b[1]-a[1]).slice(0,10);
  const md=ks.filter(k=>dm.has(k)),eff=[];
  Object.keys(freq).forEach(a=>{const w=md.filter(k=>sets.get(k).has(a)),wo=md.filter(k=>!sets.get(k).has(a));if(w.length<3||wo.length<3)return;const av=l=>l.reduce((s,k)=>s+dm.get(k),0)/l.length;eff.push([a,av(w)-av(wo),w.length,av(w),wo.length,av(wo)])});
  eff.sort((a,b)=>b[1]-a[1]);const effL=eff.slice(0,5).concat(eff.length>5?eff.slice(-3).filter(x=>x[1]<0):[]);
  /* تقویم شمسی */
  const now=new Date(),tp=pparts(now);let y=tp.year,m=tp.month-calOff;while(m<1){m+=12;y--}
  let d=new Date(now);d.setDate(d.getDate()-calOff*31-tp.day-3);for(let g=0;g<80;g++){const p=pparts(d);if(p.year===y&&p.month===m&&p.day===1)break;d.setDate(d.getDate()+1)}
  const first=new Date(d),days=[];while(pparts(d).month===m){days.push(keyOf(d));d.setDate(d.getDate()+1)}
  const avg=days.map(k=>dm.get(k)).filter(Boolean);
  $('v-stats').innerHTML=`<div class="top"><h1>📊 آمار</h1><button class="btn sm" id="goSet">⚙️ تنظیمات</button></div>
  ${weekReport(dm)}
  <div class="card"><div class="mhead"><button class="rnd" id="cNext" aria-label="ماه بعد" ${calOff===0?'disabled':''}>›</button><b>${first.toLocaleDateString('fa-IR-u-ca-persian',{month:'long',year:'numeric'})}</b><button class="rnd" id="cPrev" aria-label="ماه قبل">‹</button></div>
  <div class="cal">${['ش','ی','د','س','چ','پ','ج'].map(w=>`<span class="wd">${w}</span>`).join('')}${'<span></span>'.repeat((first.getDay()+1)%7)}${days.map(k=>{const v=dm.get(k);return`<button data-k="${k}" class="${k===t?'t':''}" ${k>t?'disabled':''} style="${v?`background:var(${MOODS[Math.round(v)][1]});color:#fff;font-weight:800`:''}" aria-label="${fmt(k,{day:'numeric',month:'long'})}${v?' · '+MOODS[Math.round(v)][0]:''}">${fa(pparts(dateOf(k)).day)}</button>`}).join('')}</div>
  <div class="legend">${[5,4,3,2,1].map(n=>`<span><i style="background:var(${MOODS[n][1]})"></i>${MOODS[n][0]}</span>`).join('')}</div>
  <p class="note">برای دیدن حال‌های یک روز، آن روز را انتخاب کن.</p>
  <div id="cDay"></div></div>
  <div class="big"><div><b>${fa(avg.length)}</b><small>روز با ثبت حال (این ماه)</small></div><div><b>${avg.length?fa((avg.reduce((a,b)=>a+b,0)/avg.length).toFixed(1)):'—'}</b><small>میانگین حال از ۵</small></div><div><b>${fa(es.length)}</b><small>ثبت در ۳۰ روز</small></div></div>
  <div class="card"><h2>📈 نمودار حال <small>۳۰ روز اخیر</small></h2>${md.length?'<div class="fig" id="chart"><svg></svg></div>':'<div class="empty">بعد از چند بار ثبت حال، نمودار اینجا نشان داده می‌شود.</div>'}</div>
  ${focusCard()}
  ${pixels(dm)}
  ${sleepCard(ks,dm)}
  ${trackStats(ks,dm)}
  ${loveOn()?loveStats(ks):''}
  <div class="card"><h2>😊 حال‌ها چند بار؟</h2>${[5,4,3,2,1].map(n=>`<div class="hrow"><span style="display:flex;align-items:center;gap:6px">${face(n,20)}${MOODS[n][0]}</span><div class="hbar"><span style="width:${es.length?cnt[n]/es.length*100:0}%;background:var(${MOODS[n][1]})"></span></div><b>${fa(cnt[n])}</b></div>`).join('')}</div>
  <div class="card"><h2>🏆 پرتکرارترین‌ها <small>چند روز از ۳۰ روز</small></h2>${top.length?top.map(([a,c])=>`<div class="hrow"><span>${esc(actLabel(a))}</span><div class="hbar"><span style="width:${c/30*100}%;background:${NEGSET.has(a)?'var(--m1)':'var(--m5)'}"></span></div><b>${fa(c)}</b></div>`).join(''):'<div class="empty">هنوز ثبتی برای این بخش نداری.</div>'}</div>
  <div class="card"><h2>💡 چه فعالیت‌هایی با حال بهتر همراه بوده‌اند؟</h2>${effL.length?'<p class="note" style="margin:0 0 8px">میانگین حال در روزهایی که این فعالیت را انجام دادی، در مقایسه با روزهایی که انجام ندادی. این مقایسه لزوماً رابطه‌ی علت و معلولی را نشان نمی‌دهد.</p>'+effL.map(([a,v,nw,aw,nwo,awo])=>`<div class="hrow"><span>${esc(actLabel(a))}</span><div class="hbar"><span style="width:${Math.min(Math.abs(v)/2*100,100)}%;background:var(${v>=0?'--m5':'--m1'})"></span></div><b>${v>=0?'+':'−'}${fa(Math.abs(v).toFixed(1))}</b></div><p class="nsub">در ${fa(nw)} روز با این فعالیت: میانگین ${fa(aw.toFixed(1))} از ۵ · در ${fa(nwo)} روز بدون آن: ${fa(awo.toFixed(1))}</p>`).join('')+`<p class="note">بر اساس ${fa(md.length)} روزِ دارای ثبت حال در ۳۰ روز اخیر. فعالیت‌هایی که کمتر از ۳ روز داده دارند نمایش داده نمی‌شوند.${md.length<14?' تعداد روزها هنوز کم است؛ نتیجه را با احتیاط بخوان.':''}</p>`:`<div class="empty">برای این مقایسه، دست‌کم چند روز با و چند روز بدون هر فعالیت لازم است (الان ${fa(md.length)} روز ثبت حال داری).</div>`}</div>
  ${badgeCard()}
  ${remCard()}
  <div class="card" id="bkCard"><h2>💾 پشتیبان‌گیری <small>آخرین: ${(()=>{const b=settings().lastBackup;return b?new Date(b).toLocaleDateString('fa-IR-u-ca-persian',{day:'numeric',month:'long'}):'هنوز نگرفته‌ای'})()}</small></h2>
   <p class="note" style="margin:0 0 10px">نوشته‌ها و عکس‌هایت فقط روی همین گوشی‌اند. هر هفته یک فایل پشتیبان بگیر و جایی بیرون از گوشی نگهش دار.</p>
   <div class="row2"><button class="btn" id="backup">⬇️ گرفتن پشتیبان</button><button class="btn" id="restore">⬆️ وارد کردن فایل</button></div>
   ${NATIVE?`<label class="sw2" style="margin-top:8px"><span>پشتیبان خودکار هفتگی در Download/Ruznegar</span><input type="checkbox" id="autoBk" ${settings().autoBackup?'checked':''}></label>`:''}
   <div class="row2" style="margin-top:8px"><button class="btn sm" id="expTxt">📄 خروجی متن</button><button class="btn sm" id="expCsv">📊 خروجی جدول (CSV)</button></div></div>
  ${settingsCard()}`;
  if(chartRO)chartRO.disconnect();const box=$('chart');if(!box)return;const svg=box.querySelector('svg');
  const draw=()=>{const W=box.clientWidth,H=box.clientHeight,pl=8,pr=34,pt=10,pb=24,x=i=>W-pr-(i/(ks.length-1))*(W-pl-pr),yy=v=>pt+(5-v)/4*(H-pt-pb);
    let g='';for(let v=1;v<=5;v++)g+=`<line x1="${pl}" x2="${W-pr}" y1="${yy(v)}" y2="${yy(v)}" stroke="var(--line)"/><image href="${ejSrc(MOODS[v][2])}" x="${W-pr+7}" y="${yy(v)-9}" width="18" height="18"/>`;
    const pts=ks.map((k,i)=>dm.has(k)?[x(i),yy(dm.get(k)),dm.get(k)]:null).filter(Boolean);
    g+=`<polyline points="${pts.map(p=>p[0]+','+p[1]).join(' ')}" fill="none" stroke="var(--ink)" stroke-width="2" stroke-linejoin="round"/>`+pts.map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="4.5" fill="var(${MOODS[Math.round(p[2])][1]})" stroke="var(--card)" stroke-width="2"/>`).join('');
    [[0,-22],[14,0],[29,24]].forEach(([i,dx])=>g+=`<text x="${x(i)+dx}" y="${H-6}" font-size="12" fill="var(--soft)" text-anchor="middle">${fmt(ks[i],{day:'numeric',month:'short'})}</text>`);svg.innerHTML=g};
  chartRO=new ResizeObserver(draw);chartRO.observe(box);
}
/* ---------- پشتیبان‌گیری و وارد کردن فایل ---------- */
async function backupData(){const photos={};try{for(const id of await phKeys()){const u=await phGet(id);if(okPhoto(u))photos[id]=u}}catch(e){}
  /* رمز قفل داخل فایل نمی‌رود تا اگر فراموش شد، بشود داده‌ها را برگرداند */
  const L=[...docs].map(([id,v])=>{if(id!=='settings'||!v.lock)return[id,v];const s={...v};delete s.lock;return[id,s]});
  return JSON.stringify({app:'ruznegar',v:3,at:Date.now(),docs:L,photos})}
async function saveOut(name,data,type){const file=new File([data],name,{type});
  if(NATIVE)return NATIVE.saveFile(name,data)?'در پوشه‌ی Download/Ruznegar ذخیره شد':'';
  try{if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title:name});return'فایل آماده شد'}}catch(e){if(e&&e.name==='AbortError')return null}
  try{const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},2000);return'در پوشه‌ی Downloads ذخیره شد'}catch(e){return''}}
async function doOut(name,data,type){const r=await saveOut(name,data,type);if(r===null)return false;toast(r?'✓ '+r:'ذخیره‌ی فایل انجام نشد. فضای گوشی را بررسی کن و دوباره امتحان کن.');return!!r}
async function doBackup(){if(await doOut('ruznegar-backup-'+today()+'.json',await backupData(),'application/json')){setSettings({lastBackup:Date.now(),nudgeAt:0});refresh()}}
async function autoBackup(){if(!NATIVE||!settings().autoBackup||Date.now()-(settings().lastBackup||0)<7*864e5)return;if(NATIVE.saveFile('ruznegar-backup-'+today()+'.json',await backupData()))setSettings({lastBackup:Date.now()})}
/* بعد از ده روز استفاده، اگر دو هفته پشتیبان نگرفته باشد، یادآوری آرام */
function backupNudge(){const s=settings(),now=Date.now();if(s.autoBackup||now-(s.lastBackup||0)<14*864e5||now<(s.nudgeAt||0)||feedDays().length<10)return'';
  return`<div class="card install"><span style="font-size:24px">💾</span><p><b>وقت یک نسخه‌ی پشتیبان است</b><small>نوشته‌هایت فقط روی این گوشی‌اند.</small></p><button class="btn sm" id="nudgeGo">گرفتن</button><button class="btn sm" id="nudgeNo">بعداً</button></div>`}
$('v-today').addEventListener('click',ev=>{if(ev.target.closest('#nudgeGo'))doBackup();if(ev.target.closest('#nudgeNo')){setSettings({nudgeAt:Date.now()+7*864e5});rerender()}});
const csvQ=v=>{v=String(v??'');if(/^[=+\-@\t]/.test(v))v="'"+v;return/[",\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v};
function csvText(){const hm=habitMeta(),hs=Object.keys(hm),T=TRACKERS.concat(settings().ownTrack||[]),ts=T.filter(x=>[...docs].some(([id,v])=>/^d-\d/.test(id)&&v.tr&&x.k in v.tr)),dm=dayMood();
  const days=[...new Set(feedDays().map(x=>x[0]).concat([...docs.keys()].filter(i=>/^d-\d/.test(i)).map(i=>i.slice(2))))].sort().filter(k=>k<=today());
  return'\ufeff'+[['تاریخ','تاریخ شمسی','میانگین حال','ساعت خواب','ساعت بیداری','کیفیت خواب','لیوان آب',...ts.map(x=>x.l),...hs.map(h=>hm[h].l),'یادداشت'],...days.map(k=>{const d=dayDoc(k),a=actsOn(k);return[k,faDigits(fmt(k,{year:'numeric',month:'2-digit',day:'2-digit'})),dm.has(k)?dm.get(k).toFixed(2):'',d.sleep.bed,d.sleep.wake,d.sleep.q||'',d.water||'',...ts.map(x=>d.tr[x.k]??''),...hs.map(h=>a.has(h)?1:0),[d.good,d.note,...entriesOf(k).map(e=>e.note),...jrOf(k).map(jrText)].filter(Boolean).join(' | ')]})].map(r=>r.map(csvQ).join(',')).join('\r\n')}

/* پیشنهادهای همراه بسته فقط یک بار اضافه می‌شوند و مورد هم‌اسم را تکرار نمی‌کنند */
function applySeed(p){const st={...settings()},set=[];let B=bucket(),M=mediaDoc(),b=false,m=false;
  Object.entries(p.seed||{}).forEach(([flag,x])=>{if(st[flag])return;st[flag]=1;
    (Array.isArray(x.bucket)?x.bucket:[]).forEach(([e,t,c,note])=>{if(!t||B.some(y=>y.t===t))return;b=true;B.push({id:uidNew(),e:strip(S(e)),t:S(t),note:S(note),created:Date.now(),done:false,at:null,wk:null,c:CAT[c]?c:'fun'})});
    (Array.isArray(x.media)?x.media:[]).forEach(([ty,t,by,note,total,s])=>{if(!t||M.items.some(y=>y.t===t))return;m=true;M.items.push({id:uidNew(),ty:MTY[ty]?ty:'book',t:S(t),by:S(by),note:S(note),st:['todo','doing','done'].includes(s)?s:'todo',...(+total?{total:+total,prog:0}:{})})})});
  if(b)set.push(['bucket',{items:B}]);if(m)set.push(['media',M]);set.push(['settings',st]);return set}
/* وارد کردن فایل برنامه. برنامه‌ای که کاربر خودش ویرایش کرده همیشه نگه داشته می‌شود */
function importPack(raw){const p=cleanDoc('pack',raw);if(!p||!p.routines.length)throw 0;p.tag=strip(S(p.tag))||'p'+Date.now().toString(36);
  const had=docs.get('pack'),oldT=had?tpl().days:null,myT=docs.get('tpl'),myR=docs.get('routines'),set=[['pack',p]];
  /* فقط نسخه‌ای کنار می‌رود که از روی بسته‌ی عمومی قبلی ساخته شده؛ آن هم به سطل بازیافت */
  const stale=x=>had&&had.kind==='public'&&x&&x.pk&&x.pk===had.tag,dropT=stale(myT),dropR=stale(myR);
  if(had&&(dropT||dropR))toTrash('plan','🗓️ برنامه‌ی قبلی',{pack:had,tpl:myT||null,routines:myR||null});
  if(dropT)set.push(['tpl',null]);if(dropR)set.push(['routines',null]);
  if(oldT){const nw=myT&&!dropT?myT.days:p.tpl,w={};ALLD.forEach(d=>{const c=diffDay(oldT[d]||[],nw[d]||[]);if(c)w[d]=c});if(Object.keys(w).length)set.push(['tplHist',{p:hist().concat([{until:today(),w}])}])}
  const ok=putMany(set);loadPack();putMany(applySeed(p));if(Array.isArray(p.focus))addFocusTags(p.focus);
  const off=(settings().offSec||[]).filter(k=>!(Array.isArray(p.modules)?p.modules:[]).includes(k));if(p.modules&&had)setSettings({offSec:off});
  if(NATIVE&&!natRem())saveRem(REMIND.map(r=>({...r,on:true})));return ok}
async function importFile(f){let j;try{j=JSON.parse(await f.text())}catch(e){throw 0}
  const list=Array.isArray(j)?j:j&&j.docs;if(!Array.isArray(list))throw 0;
  if(j.kind==='pack'){const p=list.find(x=>Array.isArray(x)&&x[0]==='pack');if(!p)throw 0;importPack(p[1]);return'✓ برنامه‌ات وارد شد. نوشته‌ها و تغییرهای خودت سر جایشان هستند.'}
  let n=0,bad=0;const set=[];
  for(const row of list){if(!Array.isArray(row)){bad++;continue}const v=cleanDoc(row[0],row[1]);if(!v){bad++;continue}const l=docs.get(row[0]);if(l&&(v.updated||0)<(l.updated||0))continue;
    if(row[0]==='settings'){delete v.lock;if(l&&l.lock)v.lock=l.lock}set.push([row[0],v]);n++}
  if(!n&&bad)throw 0;
  const keep=new Map(docs);set.forEach(([id,v])=>docs.set(id,v));if(!saveLocal()){docs=new DocMap(keep);DocMap.ver++;saveLocal();return'جای ذخیره‌سازی کافی نیست؛ چیزی وارد نشد.'}
  let ph=0;for(const[id,u]of Object.entries(j.photos||{}))if(/^ph\w{4,40}$/.test(id)&&okPhoto(u))try{await phPut(id,u);ph++}catch(e){break}
  loadPack();return`✓ ${fa(n)} مورد${ph?' و '+fa(ph)+' عکس':''} از فایل پشتیبان برگشت.${bad?' '+fa(bad)+' مورد خراب کنار گذاشته شد.':''}`}
$('restoreFile').addEventListener('change',async ev=>{const f=ev.target.files[0];ev.target.value='';if(!f)return;
  try{const m=await importFile(f);applyTheme();gate();show(view);toast(m)}catch(e){toast('این فایل باز نشد. فایل ‎.json‎ پشتیبان یا برنامه را انتخاب کن.')}});
$('v-stats').addEventListener('click',ev=>{const b=ev.target.closest('[data-rest]');if(b){restoreTrash(b.dataset.rest);loadPack();accState.set=true;rerender()}});
$('v-stats').addEventListener('change',ev=>{const sk=ev.target.dataset.sec,qk=ev.target.dataset.q;
  if(sk||qk){const st=settings(),f=sk?'offSec':'offQ',k=sk||qk,l=new Set(st[f]||[]);ev.target.checked?l.delete(k):l.add(k);setSettings({[f]:[...l]});toast('ذخیره شد.');return}
  if(ev.target.id==='stName'){setSettings({name:ev.target.value.trim()});return toast('ذخیره شد.')}
  if(ev.target.id==='autoBk'){setSettings({autoBackup:ev.target.checked});if(ev.target.checked)autoBackup();return toast(ev.target.checked?'💾 هر هفته یک نسخه ذخیره می‌شود.':'پشتیبان خودکار خاموش شد.')}
  if(!NATIVE)return;const on=ev.target.dataset.ron;if(!on)return;const l=rems(),r=l.find(x=>x.id==on);if(!r)return;
  r.on=ev.target.checked;if(r.on&&!NATIVE.notifAllowed())NATIVE.askNotif();
  saveRem(l);toast(r.on?`⏰ یادآور ساعت ${faT(r.t)} روشن شد.`:'یادآور خاموش شد.')});
$('v-stats').addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;
  if(b.id==='remNotif'&&NATIVE){NATIVE.askNotif();if(NATIVE.openNotifSettings)setTimeout(()=>!NATIVE.notifAllowed()&&NATIVE.openNotifSettings(),600);return}
  if(b.id==='remBat'&&NATIVE){NATIVE.askBattery();return}
  if(b.id==='remTest'&&NATIVE){if(!NATIVE.notifAllowed()){NATIVE.askNotif();return}NATIVE.testNotif();return}
  if(b.dataset.rem){const r=rems().find(x=>x.id==b.dataset.rem);if(r)open(remindUrl(r),'_blank','noopener');return}
  if(b.id==='goSet'){accState.set=true;const c=$('setCard');c.open=true;return c.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}
  if(b.id==='remAdd')return openRem(0);if(b.dataset.redit)return openRem(+b.dataset.redit);
  if('th'in b.dataset){setSettings({theme:b.dataset.th});applyTheme();return rerender()}if(b.id==='lockSet')return openLockSet();if(b.id==='tourGo')return tour();
  if(b.id==='expTxt')return doOut('ruznegar-'+today()+'.txt',allText(),'text/plain');if(b.id==='expCsv')return doOut('ruznegar-'+today()+'.csv',csvText(),'text/csv');
  if(b.id==='backup')return doBackup();if(b.id==='restore')return $('restoreFile').click();
  if(b.id==='cPrev'){calOff++;return statsView()}if(b.id==='cNext'&&calOff>0){calOff--;return statsView()}
  if(b.dataset.k){const k=b.dataset.k,l=entriesOf(k),s=dayDoc(k).sleep;$('cDay').innerHTML=`<div class="day">${fmt(k,{weekday:'long',day:'numeric',month:'long'})}</div>`+(hasSleep(s)?`<p class="note" style="color:var(--ink)">😴 ${esc(sleepLine(s))}</p>`:'')+(l.length?l.map(entryCard).join(''):'<div class="empty">برای این روز حالی ثبت نشده.</div>')}});
