/* ---------- پیگیری عادت‌ها ---------- */
let hMode='',monOff=0,keepSL=null;try{hMode=localStorage.getItem('rz-hmode')||''}catch(e){}
const WC=['#16a34a','#0ea5e9','#9333ea','#f59e0b','#ec4899','#4f46e5'];
const ORD=['اول','دوم','سوم','چهارم','پنجم','ششم'];
const modeSeg=()=>`<div class="seg2"><button data-hm="month" aria-pressed="${hMode==='month'}">📊 داشبورد ماه</button><button data-hm="week" aria-pressed="${hMode==='week'}">🗓️ هفته</button></div>`;
function monthOf(off){const now=new Date(),tp=pparts(now);let y=tp.year,m=tp.month-off;while(m<1){m+=12;y--}
  const d=new Date(now);d.setDate(d.getDate()-off*31-tp.day-3);for(let g=0;g<80;g++){const p=pparts(d);if(p.year===y&&p.month===m&&p.day===1)break;d.setDate(d.getDate()+1)}
  const first=new Date(d),days=[];while(pparts(d).month===m){days.push(keyOf(d));d.setDate(d.getDate()+1)}return{first,days}}
const donut=(p,col,lab,sub)=>`<div><div class="donut"><svg viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="15.9" fill="none" stroke="var(--chip)" stroke-width="3.6"/><circle cx="18" cy="18" r="15.9" fill="none" stroke="${col}" stroke-width="3.6" stroke-linecap="${p>0?'round':'butt'}" pathLength="100" stroke-dasharray="${p} 100"/></svg><b>${fa(p)}٪</b></div><small><b style="color:var(--ink)">${lab}</b><br>${sub}</small></div>`;
/* بالای «مسیر»: هر هدف با کارهای امروزش، دوره‌ها و باغ */
function pathHead(){const t=today(),d=dayDoc(t),acts=actsOn(t),isOn=x=>x.h?(!!d.habits[x.h]||acts.has(x.h)):!!d.done[x.id],plan=planFor(t);
  return`<div class="top"><h1>🧭 مسیر</h1></div>${goalCards(t,plan,isOn)}${courseCard()}${gardenRow()}`}
function monthView(){
  const t=today(),{first,days}=monthOf(monOff),N=days.length,w0=wdOf(days[0]),wkI=i=>Math.floor((w0+i)/7),nW=wkI(N-1)+1;
  const sets0=days.map(k=>k<=t?actsOn(k):null),logged=days.map((k,i)=>!!sets0[i]&&(sets0[i].size>0||hasPage(dayDoc(k))||entriesOf(k).length>0)),sets=sets0.map((x,i)=>logged[i]?x:null),unl=days.filter((k,i)=>k<=t&&!logged[i]).length;
  const cats=routines(),daily=cats.flatMap(([c,,items])=>items.map(([h,e,l,tg])=>({h,e,l,c,tg}))),D=daily.length||1;
  const dayDone=sets.map(s=>s?daily.filter(x=>s.has(x.h)).length:null),dayPct=dayDone.map(v=>v==null?null:Math.round(v/D*100));
  const pctOf=idx=>{const l=idx.filter(i=>sets[i]);return l.length?Math.round(l.reduce((a,i)=>a+dayDone[i],0)/(l.length*D)*100):0};
  const ix=days.map((_,i)=>i),monthPct=pctOf(ix);
  /* real Sat–Fri week: this week, or the last week of a past month */
  const ref=monOff===0?t:days[N-1],ws=weekStartOf(ref),wk=[0,1,2,3,4,5,6].map(i=>shift(ws,i)).filter(k=>k<=t),wsets=wk.map(actsOn).filter(x=>x.size>0);
  const weekPct=wsets.length?Math.round(wsets.reduce((a,s)=>a+daily.filter(x=>s.has(x.h)).length,0)/(wsets.length*D)*100):0;
  let need=0,got=0;WEEKLY.forEach(([h,,,tg])=>{need+=tg;got+=Math.min(tg,wsets.filter(s=>s.has(h)).length)});const wgPct=need?Math.round(got/need*100):0;
  const cnt=h=>sets.filter(s=>s&&s.has(h)).length,mt=x=>Math.min(N,Math.round(targetOf(x.h)*N/7));
  const all=daily.map(x=>({...x,n:cnt(x.h),tg:mt(x)})).concat(WEEKLY.map(([h,e,l,tg,c])=>({h,e,l,c,n:cnt(h),tg:Math.max(1,Math.round(tg*N/7))})));
  const top=all.filter(x=>x.n>0).sort((a,b)=>b.n/b.tg-a.n/a.tg||b.n-a.n).slice(0,8);
  const weak=all.filter(x=>!HARD.has(x.h)&&logged.some(Boolean)).sort((a,b)=>a.n/a.tg-b.n/b.tg).slice(0,3);
  const best=dayPct.reduce((m,v,i)=>v!=null&&v>(m[0]??-1)?[v,i]:m,[null,-1]);
  /* wave: right = first day (RTL) */
  const W=300,H=100,X=i=>W-(N>1?i/(N-1):0)*W,Y=p=>H-4-p/100*(H-10),pts=ix.filter(i=>dayPct[i]!=null).map(i=>[X(i),Y(dayPct[i])]);
  let wave='';if(pts.length){const ln=pts.map((p,j)=>(j?'L':'M')+p[0].toFixed(1)+','+p[1].toFixed(1)).join('');
    wave=`<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="wg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8b5cf6" stop-opacity=".45"/><stop offset="1" stop-color="#8b5cf6" stop-opacity=".05"/></linearGradient></defs>${[25,50,75].map(v=>`<line x1="0" x2="${W}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)" vector-effect="non-scaling-stroke"/>`).join('')}<path d="${ln}L${pts[pts.length-1][0].toFixed(1)},${H}L${pts[0][0].toFixed(1)},${H}Z" fill="url(#wg)"/><path d="${ln}" fill="none" stroke="#7c3aed" stroke-width="2.5" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg>`}
  /* grid */
  const span=n=>`<span style="grid-column:span ${n}"></span>`;
  const cells=(h,auto,l)=>days.map((k,i)=>{const on=sets[i]&&sets[i].has(h);return`<button class="mc ${on?'on':''} ${auto?'auto':''} ${k<=t&&!logged[i]?'unl':''}" style="--c:${WC[wkI(i)%WC.length]}" data-hk="${k}" data-hh="${h}" ${k>t||HARD.has(h)?'disabled':''} aria-label="${esc(l)}، ${fa(i+1)}${on?'، انجام شد':''}" aria-pressed="${!!on}">${on?'✓':dayDoc(k).skip[h]?'–':''}</button>`}).join('');
  const hrow=x=>`<button class="nm" data-hinfo="${x.h}">${x.e} ${esc(x.l)}</button>${cells(x.h,!!AUTO[x.h],x.l)}<span class="cnt ${x.n>=x.tg?'ok':''}">${fa(x.n)}/${fa(x.tg)}</span>`;
  let wh='',i0=0;for(let w=0;w<nW;w++){const len=ix.filter(i=>wkI(i)===w).length;wh+=`<span class="mh wk" style="grid-column:span ${len};background:${WC[w%WC.length]}">${len>2?'هفته‌ی '+ORD[w]:ORD[w]}</span>`;i0+=len}
  const grid=`<div class="mgrid" style="grid-template-columns:9.4em repeat(${N},36px) 3.6em">
   <span class="nm"></span>${wh}<span></span>
   <span class="nm s">عادت</span>${days.map((k,i)=>`<span class="mh ${k===t?'t':''}">${WD[wdOf(k)].slice(0,1)}<br>${fa(i+1)}</span>`).join('')}<span class="mh">ماه</span>
   ${cats.map(([c,e,items])=>`<span class="nm g" style="color:${CAT[c][1]}">${e} ${CAT[c][0]}</span>${span(N+1)}${items.map(([h,em,l])=>hrow(all.find(x=>x.h===h)||{h,e:em,l,n:0,tg:N})).join('')}`).join('')}
   ${WEEKLY.length?`<span class="nm g" style="color:${CAT.fun[1]}">🗓️ هفتگی</span>${span(N+1)}${all.slice(daily.length).map(hrow).join('')}`:''}
   <span class="nm g">📌 جمع روز</span>${span(N+1)}
   <span class="nm s">انجام شده</span>${dayDone.map(v=>`<span class="mn">${v==null?'':fa(v)}</span>`).join('')}<span></span>
   <span class="nm s">انجام نشده</span>${dayDone.map(v=>`<span class="mn">${v==null?'':fa(D-v)}</span>`).join('')}<span></span>
   <span class="nm s">درصد</span>${dayPct.map(v=>`<span class="mn" style="${v!=null&&v>=80?'color:var(--m5);font-weight:800':''}">${v==null?'':fa(v)}</span>`).join('')}<span></span>
   <span class="nm s">پیشرفت روزانه</span>${dayPct.map((v,i)=>`<div class="mbar"><span style="height:${v||0}%;background:${WC[wkI(i)%WC.length]}"></span></div>`).join('')}<span></span></div>`;
  const bar=(lab,p,col,r)=>`<div class="hrow"><span>${lab}</span><div class="hbar"><span style="width:${Math.min(p,100)}%;background:${col}"></span></div><b>${r}</b></div>`;
  $('v-habits').innerHTML=`${pathHead()}<div class="top"><h2 style="margin:6px 0 0">✅ عادت‌ها</h2><div style="display:flex;gap:6px"><button class="btn sm" data-lib="h">💡 پیشنهادها</button><button class="btn sm" id="hAdd">➕ تازه</button></div></div>${modeSeg()}
  <div class="daynav"><button class="rnd" id="mNext" aria-label="ماه بعد" ${monOff===0?'disabled':''}>›</button><div class="c"><b>${first.toLocaleDateString('fa-IR-u-ca-persian',{month:'long',year:'numeric'})}</b><small>${monOff===0?'ماه جاری':fa(monOff)+' ماه پیش'} · ${fa(D)} عادت روزانه</small></div><button class="rnd" id="mPrev" aria-label="ماه قبل">‹</button></div>
  <div class="donuts">${donut(monthPct,'#7c3aed','پیشرفت ماه','عادت‌های روزانه')}${donut(weekPct,'#0ea5e9',monOff===0?'این هفته':'هفته‌ی آخر','عادت‌های روزانه')}${WEEKLY.length?donut(wgPct,'#f97316','هدف‌های هفتگی',fa(got)+' از '+fa(need)):donut(Math.round(daily.filter(x=>actsOn(t).has(x.h)).length/D*100),'#f97316','امروز','تا این ساعت')}</div>
  <div class="card"><h2>📈 روند پیشرفت روزانه ${best[0]!=null?`<small>بهترین روز: ${fa(best[1]+1)}ام با ${fa(best[0])}٪</small>`:''}</h2>${pts.length?`<div class="wave">${wave}</div><div class="wlab"><span>۱</span><span>${fa(Math.ceil(N/2))}</span><span>${fa(N)}</span></div>`:'<div class="empty">هنوز روزی از این ماه ثبت نشده.</div>'}</div>
  <div class="card"><h2>🗓️ جدول ماه <small>خانه = تیک · اسم عادت = جزئیات</small></h2>${unl?`<p class="note" style="margin:-8px 0 10px">${fa(unl)} روز بدون ثبت (خط‌دار) در درصدها حساب نشده.</p>`:''}<div class="mscroll">${grid}</div></div>
  <div class="card"><h2>📅 پیشرفت هفته‌ها</h2>${Array.from({length:nW},(_,w)=>{const id=ix.filter(i=>wkI(i)===w),has=id.some(i=>sets[i]),p=pctOf(id);return bar('هفته‌ی '+ORD[w],has?p:0,WC[w%WC.length],has?fa(p)+'٪':'—')}).join('')}</div>
  <div class="card"><h2>🏆 عادت‌های برتر <small>نسبت به هدف ماه</small></h2>${top.length?top.map(x=>bar(x.e+' '+esc(x.l),x.n/x.tg*100,(CAT[x.c]||CAT.rest)[1],fa(Math.round(x.n/x.tg*100))+'٪')).join(''):'<div class="empty">هنوز ثبتی برای این بخش نداری.</div>'}</div>
  ${weak.length&&N>5?`<div class="card"><h2>🌱 این‌ها جای رشد دارند</h2>${weak.map(x=>bar(x.e+' '+esc(x.l),x.n/x.tg*100,'var(--m3)',fa(x.n)+'/'+fa(x.tg))).join('')}</div>`:''}
  <p class="note" style="text-align:center">هدف ماه از روی هدف هفتگی حساب می‌شود.</p>`;
  const s=$('v-habits').querySelector('.mscroll');if(s){if(keepSL!=null){s.scrollLeft=keepSL;keepSL=null}else{const h=s.querySelector('.mh.t');if(h){const r=h.getBoundingClientRect(),sr=s.getBoundingClientRect();s.scrollLeft+=(r.left+r.width/2)-(sr.left+sr.width/2)}}}
}
function habitsView(){hMode=hMode||(PK.kind==='personal'?'month':'week');if(hMode==='month')return monthView();
  const ws=shift(weekStartOf(today()),-7*wkOff),wk=[0,1,2,3,4,5,6].map(i=>shift(ws,i)),t=today(),sets=wk.map(k=>k<=t?actsOn(k):new Set());
  let total=0,hit=0;
  const row=(h,e,l,target,col)=>{const c=sets.filter(s=>s.has(h)).length;total++;if(c>=target)hit++;
    return`<span class="n"><button class="hname" data-hinfo="${h}">${e} ${esc(l)} <i class="go2">‹</i></button>${AUTO[h]?' <small style="color:var(--soft)">· خودکار</small>':''}</span>${wk.map((k,i)=>`<button class="cell ${sets[i].has(h)?'on':''}" style="--c:${col}" data-hk="${k}" data-hh="${h}" ${k>t||HARD.has(h)?'disabled':''} aria-label="${esc(l)} ${WD[i]}" aria-pressed="${sets[i].has(h)}">${sets[i].has(h)?'✓':dayDoc(k).skip[h]?'–':''}</button>`).join('')}<span class="cnt ${c>=target?'ok':''}">${fa(c)}/${fa(target)}</span>`};
  const body=routines().map(([c,e,items])=>`<div class="g" style="--c:${CAT[c][1]}">${e} ${CAT[c][0]}</div>${items.map(([h,em,l])=>row(h,em,l,targetOf(h),CAT[c][1])).join('')}`).join('')
   +(!WEEKLY.length?'':`<div class="g" style="--c:${CAT.fun[1]}">🗓️ برنامه‌ی هفتگی</div>${WEEKLY.map(([h,e,l,tg,c])=>row(h,e,l,tg,CAT[c][1])).join('')}`);
  let st=0,k=t;const any=s=>s.size>0;if(!any(actsOn(k)))k=shift(k,-1);while(any(actsOn(k))&&st<400){st++;k=shift(k,-1)}
  $('v-habits').innerHTML=`${pathHead()}<div class="top"><h2 style="margin:6px 0 0">✅ عادت‌ها</h2><div style="display:flex;gap:6px"><button class="btn sm" data-lib="h">💡 پیشنهادها</button><button class="btn sm" id="hAdd">➕ تازه</button></div></div>${modeSeg()}
  <div class="daynav"><button class="rnd" id="wNext" aria-label="هفته‌ی بعد" ${wkOff===0?'disabled':''}>›</button><div class="c"><b>${wkOff===0?'این هفته':wkOff===1?'هفته‌ی قبل':fa(wkOff)+' هفته پیش'}</b><small>${fmt(wk[0],{day:'numeric',month:'long'})} تا ${fmt(wk[6],{day:'numeric',month:'long'})}</small></div><button class="rnd" id="wPrev" aria-label="هفته‌ی قبل">‹</button></div>
  <div class="big"><div><b>${fa(hit)} از ${fa(total)}</b><small>به هدف هفته رسیده</small></div><div><b>🔥 ${fa(st)}</b><small>روز پشت سر هم</small></div><div><b>${fa(total?Math.round(hit/total*100):0)}٪</b><small>موفقیت این هفته</small></div></div>
  <div class="card"><div class="grid">${wk.map((k,i)=>`<span class="h ${k===t?'t':''}">${WD[i].slice(0,1)}<br>${fa(pparts(dateOf(k)).day)}</span>`).join('')}<span class="h">هدف</span>${body}</div></div>
  <p class="note" style="text-align:center">برای جزئیات، روی اسم عادت بزن.</p>`;
}
$('v-habits').addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;
  if(b.id==='hAdd')return openHabit(null);if(b.dataset.hinfo)return openHabitInfo(b.dataset.hinfo);
  if(b.dataset.hm){hMode=b.dataset.hm;try{localStorage.setItem('rz-hmode',hMode)}catch(e){}return habitsView()}
  if(b.id==='mPrev'){monOff++;return habitsView()}if(b.id==='mNext'&&monOff>0){monOff--;return habitsView()}
  if(b.id==='wPrev'){wkOff++;return habitsView()}if(b.id==='wNext'&&wkOff>0){wkOff--;return habitsView()}
  if(b.dataset.hk){const sc=$('v-habits').querySelector('.mscroll');keepSL=sc?sc.scrollLeft:null;const k=b.dataset.hk,h=b.dataset.hh,d=dayDoc(k),inEntry=entriesOf(k).some(e=>(e.acts||[]).includes(h));
    if(!d.habits[h]&&autoOn(d,h,k)){autoMsg(h);return}
    if(inEntry&&!d.habits[h]){toast('این تیک از ثبت حال آمده؛ از «دفتر» ویرایشش کن');return}
    d.habits[h]=!d.habits[h];saveDay(k,d);rerender()}});

/* عادت تازه: در «عادت‌ها» می‌نشیند و اگر ساعت داشته باشد، از امروز به بعد در برنامه هم می‌آید */
function findHabit(h){let r=null;routines().forEach(([c,,items],ci)=>items.forEach((it,ii)=>{if(it[0]===h)r={c,ci,ii,it}}));return r}
function openHabit(h){if(LEGACY)return legacyMsg();const f=h&&findHabit(h),it=f?f.it:[null,'⭐','',7],T=tpl(),inPlan=h?ALLD.filter(w=>(T.days[w]||[]).some(x=>x.h===h)):[],pt=h&&ALLD.map(w=>(T.days[w]||[]).find(x=>x.h===h)).find(Boolean);
  sheet={kind:'habit',h,e:it[1],c:f?f.c:'morning',days:new Set(h?inPlan:ALLD)};
  openSheet(`<div class="wrap"><div class="top"><h1 style="margin:0">${h?'ویرایش عادت':'عادت تازه'}</h1><button class="x" data-close aria-label="بستن">×</button></div>
  <div class="lab">اسم عادت</div><input class="field" id="hL" value="${esc(it[2])}" placeholder="مثلاً ۱۰ دقیقه کتاب">
  <div class="lab">ایموجی: <b id="hEv" style="font-size:22px">${it[1]}</b></div><div class="emo">${EMOJIS.map(e=>`<button data-emo="${e}">${e}</button>`).join('')}</div>
  <div class="lab">دسته</div><div class="colors">${routines().map(([c])=>c).concat(Object.keys(CAT)).filter((c,i,a)=>CAT[c]&&a.indexOf(c)===i).map(c=>`<button data-cat="${c}" class="${sheet.c===c?'on':''}" style="background:${CAT[c][1]}">${CAT[c][0]}</button>`).join('')}</div>
  <div class="lab">هدف هفتگی</div><select class="field" id="hTg">${[1,2,3,4,5,6,7].map(n=>`<option value="${n}" ${(h?targetOf(h):7)===n?'selected':''}>${fa(n)} روز در هفته</option>`).join('')}</select>
  <div class="lab">ساعت در برنامه</div><input class="field" type="time" id="hT" value="${pt?pt.t:''}">
  <div class="lab">روزها</div><div class="quick" id="hDays">${ALLD.map(w=>`<button data-hd="${w}" class="${sheet.days.has(w)?'on':''}">${WD[w]}</button>`).join('')}</div>
  </div><div class="save"><div>${h?'<button class="delb" id="hDel">🗑️ حذف</button>':''}<button class="pri" id="hSave">ذخیره</button></div></div>`)}
function habitClick(b){const s=sheet;
  if(b.dataset.emo){s.e=b.dataset.emo;$('hEv').textContent=s.e;return}
  if(b.dataset.cat){s.c=b.dataset.cat;$('sheet').querySelectorAll('[data-cat]').forEach(z=>z.classList.toggle('on',z===b));return}
  if(b.dataset.hd){const w=+b.dataset.hd;s.days.has(w)?s.days.delete(w):s.days.add(w);b.classList.toggle('on');return}
  if(b.id!=='hSave'&&b.id!=='hDel')return;
  const del=b.id==='hDel',l=$('hL').value.trim(),tg=+$('hTg').value,tm=$('hT').value;
  if(!del&&!l){toast('نام عادت را وارد کن.');return}
  const key=s.h||uidNew('r'),cats=JSON.parse(JSON.stringify(routines()));
  if(del){const oc=routines().find(c=>c[2].some(x=>x[0]===key));if(oc){const it=oc[2].find(x=>x[0]===key);toTrash('habit','عادت: '+it[1]+' '+it[2],{c:oc[0],e:oc[1],item:it})}}
  cats.forEach(c=>c[2]=c[2].filter(x=>x[0]!==key));
  if(!del){let c=cats.find(z=>z[0]===s.c);if(!c){c=[s.c,CATE[s.c],[]];cats.push(c)}c[2].push([key,s.e,l,tg])}
  putRout(cats.filter(c=>c[2].length));
  /* برنامه: از امروز به بعد */
  editTpl(ALLD,(list,w)=>{const old=list.find(x=>x.h===key);list=list.filter(x=>x.h!==key);
    if(!del&&tm&&s.days.has(w))list.push({...(old||{n:''}),id:old?old.id:'h'+key,t:tm,e:s.e,l,c:s.c,h:key});return list});
  closeSheet();toast(del?'عادت حذف شد':'عادت ذخیره شد ✓');refresh()}
