/* هدف‌ها و روحیه‌ی کاربر */
const STYLES=[['forget','⏰','یادم می‌رود'],['bored','🥱','زود خسته می‌شوم'],['busy','⏳','وقت کم می‌آورم'],['lost','🧭','نمی‌دانم از کجا شروع کنم']];
/* صفحه‌های داخلی که از «امروز» باز می‌شوند */
const SUB={courses:1,garden:1};
const meRow=(e,t,s,cx)=>`<button class="card crow" data-cx="${cx}"><span class="cic">${e}</span><div class="bt"><b>${t}</b>${s?`<small>${s}</small>`:''}</div></button>`;
/* ردیف هدف‌ها: زدن هر هدف گیاه و روتینش را باز می‌کند */
const goalChips=()=>{const gs=myGoals();return`<div class="quick goalrow" role="group" aria-label="هدف‌های من">${gs.map(g=>`<button data-cx="goal|${g}">${goalOf(g).e} ${goalOf(g).l}</button>`).join('')}<button class="gadd" data-cx="goals">${gs.length<3?'➕ هدف تازه':'✏️ تغییر هدف‌ها'}</button></div>`};
function openGoals(){const s=sheet?.kind==='goals'?sheet:{kind:'goals',sel:myGoals(),sty:settings().sty||''};sheet=s;
  openSheet(`<div class="wrap"><div class="top"><h1 style="margin:0">هدف‌های من</h1><button class="x" data-close aria-label="بستن">×</button></div><p class="note" style="margin:10px 0 14px">تا سه هدف. گیاه هدف‌های قبلی در باغ می‌ماند.</p>
   <div class="obg">${GOALS.map(g=>`<button data-cx="gsel|${g.k}" class="${s.sel.includes(g.k)?'on':''}" aria-pressed="${s.sel.includes(g.k)}"><span>${g.e}</span>${g.l}</button>`).join('')}</div>
   <div class="sec">وقتی کار تازه‌ای را شروع می‌کنی، معمولاً چه می‌شود؟</div>${STYLES.map(([k,e,l])=>`<button class="opt ${s.sty===k?'on':''}" data-cx="gsty|${k}" aria-pressed="${s.sty===k}"><span>${e}</span>${l}</button>`).join('')}</div>
   <div class="save"><div><button class="pri" data-cx="gsave" ${s.sel.length?'':'disabled'}>ذخیره</button></div></div>`)}
function openGoal(g){const x=goalOf(g),d=goalDays(g),r=rtDoc().g[g],cs=COURSES.filter(z=>!z.demo&&z.goals.includes(g)).sort((a,b)=>!!b.price-!!a.price),pr=myProf(g);if(!x)return;sheet={kind:'goal',g};
  openSheet(`<div class="wrap grow"><div class="top"><h1 style="margin:0">${x.e} ${x.l}</h1><button class="x" data-close aria-label="بستن">×</button></div>${plantSvg(g,d,'',1)}<p>${SPC[g][0]}، ${LV[lv(d)][1]}${d?`، ${fa(d)} روز`:''}<br><small>${toNext(d)}</small></p>
   <div class="stg">${LV.map(([n,l],i)=>`<div class="${i<=lv(d)?'on':''}">${plantSvg(g,n)}<small>${l}</small></div>`).join('')}</div>
   ${ROUT[g]?meRow(x.e,ROUT[g].l,r?'تغییر جواب‌ها و ساعت‌ها':'با چند سؤال ساخته می‌شود','rout|'+g):''}${pr?`<div class="card" style="text-align:start"><h2>الگوی تو: ${pr.n}</h2><p class="cp">${pr.str}</p></div>`:''}${cs.map(c=>meRow(c.emoji,c.title,crMeta(c),'course|'+c.id)).join('')}</div>`)}
Object.assign(CX,{
 goals:openGoals,goal:openGoal,lock:()=>openLock(),
 gsel:g=>{const a=sheet.sel;sheet.sel=a.includes(g)?a.filter(x=>x!==g):a.concat(g).slice(-3);keepY(openGoals)},
 gsty:k=>{sheet.sty=k;keepY(openGoals)},
 gsave:()=>{const s=sheet,fresh=s.sel.filter(g=>!rtDoc().g[g]);setSettings({goals:s.sel,sty:s.sty});syncGoals();if(fresh.length&&!LEGACY)return openRout(fresh[0],fresh.slice(1));closeSheet();refresh();toast('ذخیره شد.')},
 back:()=>show('habits')});
