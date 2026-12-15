/* ---------- باکت‌لیست ---------- */
let showDone=false,bLove=false;
const bucket=()=>(docs.get('bucket')?.items||[]).map(x=>({...x}));
const saveBucket=items=>put('bucket',{items});
const bPid=it=>'b'+it.id;
const placed=it=>!!(it.at&&it.at.k&&planFor(it.at.k).some(x=>x.id===bPid(it)));
const bDone=it=>!!(it.done||(placed(it)&&dayDoc(it.at.k).done[bPid(it)]));
const splitEmoji=v=>{const m=v.match(/^(\p{Extended_Pictographic}[\u{FE0F}\u{200D}\p{Extended_Pictographic}]*)\s*(.*)$/u);return m?[m[1],m[2]||v]:['⭐',v]};
function unplace(it){if(it.at&&it.at.k){const d=dayDoc(it.at.k);if(d.plan){d.plan=d.plan.filter(x=>x.id!==bPid(it));saveDay(it.at.k,d)}}it.at=null}
function placeOn(it,k,t,c){unplace(it);const d=dayDoc(k);d.plan=(d.plan||planFor(k)).filter(x=>x.id!==bPid(it));d.plan.push({id:bPid(it),t,e:it.e,l:it.t,c:c||it.c||'fun',h:'',b:it.id});saveDay(k,d);it.at={k,t};it.wk=null}
const wkLabel=w=>{const t=weekStartOf(today());return w===t?'این هفته':w===shift(t,7)?'هفته‌ی بعد':'هفته‌ی '+fmt(w,{day:'numeric',month:'long'})};
function bucketRow(it){const done=bDone(it),pl=placed(it);
  const meta=pl?`📅 ${it.at.k===today()?'امروز':it.at.k===shift(today(),1)?'فردا':fmt(it.at.k,{weekday:'long',day:'numeric',month:'long'})} · ${faT(it.at.t)}`:it.wk?'📌 '+wkLabel(it.wk):'';
  return`<div class="bk ${done?'done':''}"><input type="checkbox" data-bdone="${it.id}" ${done?'checked':''} aria-label="انجام شد"><button class="t" data-bopen="${it.id}"><span class="be">${it.e}</span><span class="bt">${esc(it.t)}${meta?`<small>${meta}</small>`:''}${it.note?`<small>${esc(it.note)}</small>`:''}</span></button>${!done&&!pl?`<button class="go" data-bopen="${it.id}">📅 بچین</button>`:''}</div>`}
let bTab=(()=>{try{return localStorage.getItem('rz-btab')||'me'}catch(e){return 'me'}})();
const shopDoc=()=>({items:((docs.get('shop')||{}).items||[]).map(x=>({...x}))});
/* پیشنهادهایی که هنوز در فهرست نیستند؛ یک لمس = اضافه */
const sugg=(L,have)=>{const h=new Set(have.map(x=>norm(x))),r=L.filter(x=>!h.has(norm(splitEmoji(x)[1]))).slice(0,6);return r.length?`<div class="sec">💡 پیشنهاد</div><div class="sug">${r.map(x=>`<button data-sug="${esc(x)}">➕ ${esc(x)}</button>`).join('')}</div>`:''};
function bucketView(){if(bTab==='love'&&!loveOn())bTab='me';
  const tabs=[['me','💭 ایده‌ها'],...(loveOn()?[['love','💞 دونفره']]:[]),['media','📚 خواندنی'],['shop','🛒 خرید']];
  const head=`<h1>🪣 باکت‌لیست</h1><div class="btabs" role="tablist" style="grid-template-columns:repeat(${tabs.length},1fr)">${tabs.map(([k,l])=>`<button role="tab" aria-selected="${bTab===k}" class="${bTab===k?'on':''}" data-bt="${k}">${l}</button>`).join('')}</div>`;
  if(bTab==='media'){const M=mediaDoc().items,TY=MTY,row=x=>{const ty=TY[x.ty]||TY.book;return`<div class="mrow ${x.st}"><span class="be">${ty[0]}</span><div class="bt"><b>${esc(x.t)}</b>${x.by?`<small>${esc(x.by)}</small>`:''}${x.note?`<small>${esc(x.note)}</small>`:''}${x.total?`<div class="mprog"><span style="width:${Math.round((x.prog||0)/x.total*100)}%"></span></div><small>${fa(x.prog||0)} از ${fa(x.total)} ${ty[2]}</small>`:''}</div>
      <div class="mact">${x.st==='todo'?`<button class="btn sm" data-mst="${x.id}" data-to="doing">شروع</button>`:x.st==='doing'?`${x.total?`<button class="btn sm" data-mp="${x.id}">+۱</button>`:''}<button class="btn sm" data-mst="${x.id}" data-to="done">تمام شد</button>`:`<button class="btn sm" data-mst="${x.id}" data-to="todo">↩️</button>`}<button class="mx" data-mdel2="${x.id}" aria-label="حذف">×</button></div></div>`};
    const doing=M.filter(x=>x.st==='doing'),todo=M.filter(x=>x.st==='todo'),done=M.filter(x=>x.st==='done');
    $('v-bucket').innerHTML=head+`<div class="card"><div class="inline" style="margin:0"><input class="field" id="mNew" aria-label="عنوان تازه" placeholder="اسم کتاب، فیلم، دوره…" enterkeyhint="done"><button class="btn" id="mAdd">افزودن</button></div>
      <div class="seg2b">${Object.entries(TY).map(([k,v])=>`<button class="${mTy===k?'on':''}" data-mty="${k}">${v[0]} ${v[1]}</button>`).join('')}</div></div>
     ${doing.length?`<div class="sec">▶️ در حال انجام</div><div class="card mlist">${doing.map(row).join('')}</div>`:''}
     <div class="sec">📌 صف <small style="font-weight:500">${fa(todo.length)}</small></div>${todo.length?`<div class="card mlist">${todo.map(row).join('')}</div>`:'<div class="empty" style="padding:12px">چیزی در صف نیست. یکی از پیشنهادها را بردار یا اسمش را بالا بنویس.</div>'}
     ${sugg(SUGGEST.media[mTy],M.map(x=>x.t))}
     ${done.length?`<details class="sub"><summary>✅ تمام‌شده (${fa(done.length)})</summary><div class="card mlist">${done.map(row).join('')}</div></details>`:''}
     ${PK.kind==='personal'?'<p class="note">کتابی که «در حال خواندن» است، اسمش در آیتم «کتاب خواندن» شب‌ها می‌آید.</p>':''}`;return}
  if(bTab==='shop'){const S=shopDoc().items,open=S.filter(x=>!x.done),got=S.filter(x=>x.done);
    $('v-bucket').innerHTML=head+`<div class="card"><div class="inline" style="margin:0"><input class="field" id="sNew" placeholder="مثلاً شیر، ۲ کیلو سیب" enterkeyhint="done"><button class="btn" id="sAdd">افزودن</button></div></div>
     ${open.length?`<div class="card shop">${open.map(x=>`<label class="si"><input type="checkbox" data-sdone="${x.id}"><span>${esc(x.t)}</span><button class="mx" data-sdel="${x.id}" aria-label="حذف">×</button></label>`).join('')}</div>`:'<div class="empty" style="padding:12px">لیست خرید خالی است.</div>'}
     ${sugg(SUGGEST.shop,S.map(x=>x.t))}
     ${got.length?`<div class="sec">✅ خریده‌شده <button class="btn sm" id="sClear">پاک کردن (${fa(got.length)})</button></div><div class="card shop">${got.map(x=>`<label class="si dn"><input type="checkbox" checked data-sdone="${x.id}"><span>${esc(x.t)}</span></label>`).join('')}</div>`:''}`;return}
  const love=bTab==='love',mine=x=>love?x.c==='love':x.c!=='love';
  const items=bucket().filter(mine),open=items.filter(x=>!bDone(x)),done=items.filter(bDone);
  const ideas=open.filter(x=>!placed(x)&&!x.wk),weeks=open.filter(x=>!placed(x)&&x.wk).sort((a,b)=>a.wk<b.wk?-1:1),days=open.filter(placed).sort((a,b)=>(a.at.k+a.at.t)<(b.at.k+b.at.t)?-1:1);
  $('v-bucket').innerHTML=head+`<div class="card"><div class="inline" style="margin:0"><input class="field" id="bNew" placeholder="${love?'یک ایده‌ی دونفره…':'یک ایده یا تجربه…'}" enterkeyhint="done"><button class="btn" id="bAdd">افزودن</button></div></div>
  ${days.length?`<div class="sec">📅 در برنامه</div>${days.map(bucketRow).join('')}`:''}
  ${weeks.length?`<div class="sec">📌 برای هفته‌ها</div>${weeks.map(bucketRow).join('')}`:''}
  <div class="sec">${love?'💞 ایده‌های دونفره':'💭 ایده‌ها'} <small style="font-weight:500">${fa(ideas.length)}</small></div>${ideas.length?ideas.map(bucketRow).join(''):'<div class="empty" style="padding:12px">هر ایده‌ای داری، در کادر بالا بنویس؛ بعد روز و ساعتش را بچین.</div>'}
  ${sugg(love?SUGGEST.love:SUGGEST.me,items.map(x=>x.t))}
  ${done.length?`<div class="sec">✅ انجام‌شده <button class="btn sm" id="bShowDone">${showDone?'پنهان کن':'نشان بده ('+fa(done.length)+')'}</button></div>${showDone?done.map(bucketRow).join(''):''}`:''}`;
}
const MTY={book:['📖','کتاب','فصل'],movie:['🎬','فیلم','قسمت'],theater:['🎭','تئاتر',''],course:['🎓','دوره','جلسه']};let mTy='book';
function addMedia(){const v=$('mNew').value.trim();if(!v)return;const M=mediaDoc();M.items.push({id:Date.now().toString(36),ty:mTy,t:v,by:'',note:'',st:'todo'});put('media',M);bucketView();$('mNew').focus()}
function addShop(){const v=$('sNew').value.trim();if(!v)return;const S=shopDoc();v.split(/[،,\n]+/).map(x=>x.trim()).filter(Boolean).forEach((t,i)=>S.items.unshift({id:(Date.now()+i).toString(36),t,done:false}));put('shop',S);bucketView();$('sNew').focus()}
function addIdea(v){const[e,t]=splitEmoji(v),items=bucket();items.unshift({id:uidNew(),e,t,note:'',created:Date.now(),done:false,at:null,wk:null,c:bTab==='love'?'love':'fun'});saveBucket(items)}
function addBucket(){const v=$('bNew').value.trim();if(!v)return;addIdea(v);toast('ایده به فهرست اضافه شد.');bucketView();$('bNew').focus()}
$('v-bucket').addEventListener('keydown',ev=>{if(ev.target.id==='mNew'&&ev.key==='Enter')addMedia();if(ev.target.id==='bNew'&&ev.key==='Enter')addBucket();if(ev.target.id==='sNew'&&ev.key==='Enter')addShop()});
$('v-bucket').addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;
  if(b.dataset.bt){bTab=b.dataset.bt;try{localStorage.setItem('rz-btab',bTab)}catch(e){}return bucketView()}
  if(b.dataset.sug){const v=b.dataset.sug;if(bTab==='media'){const M=mediaDoc();M.items.push({id:uidNew(),ty:mTy,t:v,by:'',note:'',st:'todo'});put('media',M)}else if(bTab==='shop'){const S=shopDoc();S.items.unshift({id:uidNew(),t:v,done:false});put('shop',S)}else addIdea(v);return rerender()}
  if(b.id==='sAdd')return addShop();
  if(b.id==='mAdd')return addMedia();
  if(b.dataset.mty){mTy=b.dataset.mty;return bucketView()}
  if(b.dataset.mst||b.dataset.mp||b.dataset.mdel2){const M=mediaDoc(),x=M.items.find(i=>i.id===(b.dataset.mst||b.dataset.mp||b.dataset.mdel2));if(!x)return;
    if(b.dataset.mdel2){if(!delOk())return;toTrash('media','📚 '+x.t,{...x});M.items=M.items.filter(i=>i!==x)}
    else if(b.dataset.mp){x.prog=Math.min(x.total,(x.prog||0)+1);if(x.prog===x.total){x.st='done';toast('🎉 تمام شد!')}}
    else{x.st=b.dataset.to;if(x.st==='doing'&&x.ty==='book')M.items.forEach(i=>{if(i!==x&&i.ty==='book'&&i.st==='doing')i.st='todo'})}
    put('media',M);return bucketView()}
  if(b.id==='sClear'){const S=shopDoc();S.items=S.items.filter(x=>!x.done);put('shop',S);return bucketView()}
  if(b.dataset.sdel){ev.preventDefault();const S=shopDoc();{const x=S.items.find(x=>x.id===b.dataset.sdel);if(x)toTrash('shop','🛒 '+x.t,x)}S.items=S.items.filter(x=>x.id!==b.dataset.sdel);put('shop',S);return bucketView()}
  if(b.id==='bAdd')return addBucket();if(b.id==='bShowDone'){showDone=!showDone;return bucketView()}
  if(b.dataset.bopen)return openBucket(b.dataset.bopen)});
$('v-bucket').addEventListener('change',ev=>{const sid=ev.target.dataset.sdone;if(sid){const S=shopDoc(),x=S.items.find(i=>i.id===sid);if(x){x.done=ev.target.checked;put('shop',S)}return bucketView()}
  const id=ev.target.dataset.bdone;if(!id)return;toggleBucketDone(id,ev.target.checked);rerender()});
function toggleBucketDone(id,on){const items=bucket(),it=items.find(x=>x.id===id);if(!it)return;
  if(placed(it)){const d=dayDoc(it.at.k);d.done[bPid(it)]=on;saveDay(it.at.k,d)}it.done=on;saveBucket(items);if(on)toast('🎉 انجام شد و به «انجام‌شده‌ها» رفت.')}
function openBucket(id){const it=bucket().find(x=>x.id===id);if(!it)return;const t=today(),ws=weekStartOf(t);
  sheet={kind:'bucket',id,mode:it.wk&&!placed(it)?'week':'day',k:placed(it)?it.at.k:t,tm:placed(it)?it.at.t:'18:00',wk:it.wk||ws,c:it.c||'fun'};
  openSheet(`<div class="wrap"><div class="top"><h1 style="margin:0">${it.e} ${esc(it.t)}</h1><button class="x" data-close aria-label="بستن">×</button></div>
  <div class="lab">عنوان</div><input class="field" id="bT" value="${esc(it.e+' '+it.t)}">
  <div class="lab">یادداشت</div><textarea class="field" id="bN" placeholder="جزئیات، لینک، هزینه…">${esc(it.note||'')}</textarea>
  <div class="q" style="margin-top:18px">📅 چه زمانی می‌خواهی انجامش بدهی؟</div>
  <div class="seg"><label><input type="radio" name="bm" value="day" ${sheet.mode==='day'?'checked':''}> انتخاب روز و ساعت</label><label><input type="radio" name="bm" value="week" ${sheet.mode==='week'?'checked':''}> یک هفته؛ روزش را بعداً انتخاب می‌کنی</label></div>
  <div id="bDay" ${sheet.mode==='day'?'':'hidden'}><div class="quick">${[[t,'امروز'],[shift(t,1),'فردا'],[shift(ws,6),'جمعه'],[shift(ws,7),'شنبه‌ی بعد']].map(([k,l])=>`<button data-bk="${k}" class="${sheet.k===k?'on':''}">${l}</button>`).join('')}</div>
   <div class="times"><div><small>روز</small>${jdate('bD',sheet.k,0,3)}</div><label>ساعت<input class="field" type="time" id="bTm" value="${sheet.tm}"></label></div>
   <div class="lab">دسته و رنگ در پلنر</div><div class="colors">${Object.entries(CAT).map(([c,[n,col]])=>`<button data-bc="${c}" class="${sheet.c===c?'on':''}" style="background:${col}">${n}</button>`).join('')}</div></div>
  <div id="bWeek" ${sheet.mode==='week'?'':'hidden'}><div class="quick">${[[ws,'این هفته'],[shift(ws,7),'هفته‌ی بعد'],[shift(ws,14),'دو هفته‌ی بعد']].map(([w,l])=>`<button data-bw="${w}" class="${sheet.wk===w?'on':''}">${l}</button>`).join('')}</div>
   <p class="note">در صفحه‌ی «امروز» همان هفته نشانش می‌دهم تا روزش را انتخاب کنی.</p></div>
  ${placed(it)||it.wk?'<p style="margin:14px 0 0"><button class="btn sm" id="bBack">↩️ برگرداندن به فهرست ایده‌ها</button></p>':''}
  </div><div class="save"><div><button class="delb" id="bDel">🗑️ حذف</button><button class="pri" id="bSave">ذخیره</button></div></div>`)}
function bucketClick(b){const s=sheet;
  if(b.dataset.bk){s.k=b.dataset.bk;jdSet('bD',s.k);$('sheet').querySelectorAll('[data-bk]').forEach(x=>x.classList.toggle('on',x===b));return}
  if(b.dataset.bw){s.wk=b.dataset.bw;$('sheet').querySelectorAll('[data-bw]').forEach(x=>x.classList.toggle('on',x===b));return}
  if(b.dataset.bc){s.c=b.dataset.bc;$('sheet').querySelectorAll('[data-bc]').forEach(x=>x.classList.toggle('on',x===b));return}
  const items=bucket(),it=items.find(x=>x.id===s.id);if(!it)return closeSheet();
  if(b.id==='bDel'){toTrash('bucket',(it.e||'')+' '+it.t,{...it});unplace(it);saveBucket(items.filter(x=>x.id!==it.id));closeSheet();refresh();toast('حذف شد');return}
  if(b.id==='bBack'){unplace(it);it.wk=null;saveBucket(items);closeSheet();refresh();toast('به فهرست ایده‌ها برگشت.');return}
  if(b.id==='bSave'){const v=$('bT').value.trim();if(v){const[e,t]=splitEmoji(v);it.e=e;it.t=t}it.note=$('bN').value.trim();it.c=s.c;
    const mode=document.querySelector('[name=bm]:checked').value;
    if(mode==='day'){const k=$('bD').value||s.k,tm=$('bTm').value||'18:00';placeOn(it,k,tm,s.c);toast(`📅 در برنامه‌ی ${k===today()?'امروز':fmt(k,{weekday:'long',day:'numeric',month:'long'})} ساعت ${faT(tm)} چیده شد`)}
    else{unplace(it);it.wk=s.wk;toast('📌 برای '+wkLabel(s.wk)+' گذاشته شد')}
    saveBucket(items);closeSheet();refresh()}}
$('sheet').addEventListener('change',ev=>{if(sheet?.kind!=='bucket')return;if(ev.target.name==='bm'){sheet.mode=ev.target.value;$('bDay').hidden=sheet.mode!=='day';$('bWeek').hidden=sheet.mode!=='week'}if(ev.target.id==='bD'){sheet.k=ev.target.value;$('sheet').querySelectorAll('[data-bk]').forEach(x=>x.classList.toggle('on',x.dataset.bk===sheet.k))}});
