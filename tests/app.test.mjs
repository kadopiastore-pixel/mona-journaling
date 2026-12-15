// اجرا: node --test tests/
import test from 'node:test';import assert from 'node:assert/strict';import {load,KEY} from './load.mjs';
const onboard=(a,goals=['calm'])=>{a.run(`ob={step:3,name:'تست',goals:new Set(${JSON.stringify(goals)}),wake:'07:00',bed:'23:00',pick:null,rem:true};ob.pick=new Set(obItems().map(x=>x.h));obFinish()`);return a};
const pack=(extra={})=>({app:'ruznegar',kind:'pack',v:3,docs:[['pack',{kind:'personal',name:'الف',tag:'own',modules:['love'],routines:[['morning','🌅',[['wake','⏰','بیداری'],['own1','🎨','عادت شخصی']]]],weekly:[['gym','🏋️‍♀️','ورزش',3,'sport']],tpl:{0:[{id:'a1',t:'08:00',e:'🎨',l:'کار شخصی',c:'morning',h:'own1'}],1:[],2:[],3:[],4:[],5:[],6:[]},seed:{s1:{bucket:[['💌','ایده‌ی شخصی','fun','']]}},...extra}]]});
const imp=(a,j)=>{a.ctx.__j=JSON.stringify(j);return a.run('importFile({text:async()=>__j})')};

test('کاربر تازه: بدون بسته، بعد از شروع برنامه و عادت دارد',()=>{const a=load();assert.equal(a.run('LEGACY'),false);assert.equal(a.run("docs.has('pack')"),false);onboard(a);
  assert.ok(a.run('planFor(today()).length')>=5);assert.equal(a.run('myName()'),'تست');assert.ok(a.run("settings().offSec.includes('love')"));
  const b=load({[KEY]:a.st[KEY]});assert.equal(b.run('LEGACY'),false);assert.deepEqual(b.json('planFor(today()).map(x=>x.l)'),a.json('planFor(today()).map(x=>x.l)'))});

test('اضافه کردن فعالیت بقیه‌ی تنظیمات را پاک نمی‌کند',()=>{const a=onboard(load());a.run("setSettings({m369:'جمله'});setSettings({custom:[{k:'c1',l:'نقاشی'}]})");
  assert.equal(a.run('settings().m369'),'جمله');assert.equal(a.run('settings().name'),'تست');assert.equal(a.run('settings().custom.length'),1)});

test('ویرایش برنامه بعد از باز کردن دوباره می‌ماند و روزهای گذشته عوض نمی‌شوند',()=>{const a=onboard(load());a.run("var y=shift(today(),-7);var before=JSON.stringify(planFor(y));editTpl(ALLD,L=>L.map(x=>x.h==='bed'?{...x,t:'09:17'}:x))");
  const b=load({[KEY]:a.st[KEY]});assert.equal(b.run("planFor(today()).find(x=>x.h==='bed').t"),'09:17');assert.equal(b.run("JSON.stringify(planFor(shift(today(),-7)))"),a.run('before'))});

test('کاری که فقط برای یک روز بوده، با «همه‌ی روزها» همیشگی می‌شود',()=>{const a=onboard(load());
  a.run("var d=dayDoc(today());d.plan=planFor(today()).concat([{id:'u1',t:'12:00',e:'⭐',l:'کار روز',c:'rest',h:'',n:''}]);saveDay(today(),d);cur=today();sheet={kind:'item',id:'u1',x:planFor(cur).find(i=>i.id==='u1'),o:{...planFor(cur).find(i=>i.id==='u1')}}");
  Object.assign(a.run("$('iT')"),{value:'12:30'});a.run("$('iL').value='کار روز';$('iH').value='';document.querySelector=()=>({checked:true,value:'all'});applyItem(false)");
  for(const i of [0,1,2,3,6])assert.equal(a.run(`planFor(shift(today(),${i})).find(x=>x.id==='u1')?.t`),'12:30');assert.equal(a.run("planFor(today()).filter(x=>x.id==='u1').length"),1)});

test('وقتی حافظه پر است، ذخیره ناموفق گزارش می‌شود',()=>{const a=onboard(load());a.st.quota=10;assert.equal(a.run("put('bucket',{items:[]})"),false);assert.equal(a.run('editTpl(ALLD,L=>L.slice(1))'),false)});

test('یک سال داده: ویرایش برنامه حجم را چند برابر نمی‌کند',()=>{const a=onboard(load());a.run("for(let i=1;i<=365;i++)docs.set('d-'+shift(today(),-i),{habits:{bed:true},note:'یادداشت'});saveLocal()");const n=a.st[KEY].length;
  for(let i=0;i<20;i++)a.run(`editTpl(ALLD,L=>L.map(x=>x.h==='bed'?{...x,t:'09:${10+i}'}:x))`);assert.ok(a.st[KEY].length<n*1.6,`${n} → ${a.st[KEY].length}`)});

test('فایل خراب یا مخرب: موارد ناسالم کنار می‌روند و کد اجرا نمی‌شود',async()=>{const a=onboard(load());
  const m=await imp(a,{docs:[['en-x',{ts:1,mood:9}],['en-y',{ts:Date.now(),mood:4,note:'<img src=x onerror=1>',acts:['"><b>']}],['d-2026-01-01',{plan:'x',sleep:{q:99,bed:'<i>'},grat:7}],null,5,['media',{items:[null,{id:'"><img>',t:{a:1},ty:'book'}]}],['bucket',{items:'no'}]]});
  assert.match(m,/برگشت/);assert.equal(a.run("docs.has('en-x')"),false);assert.ok(!a.run("JSON.stringify(docs.get('en-y').acts)").includes('<'));
  a.run("feedView();bucketView();statsView();habitsView();monthView();cur='2026-01-01';todayView()");assert.ok(!a.els['v-feed'].innerHTML.includes('<img src=x'));
  await assert.rejects(()=>imp(a,{hello:1}))});

test('پشتیبان کامل برمی‌گردد و رمز در آن نیست',async()=>{const a=onboard(load());a.run("setSettings({lock:{s:'s',h:'h'}});put('jr-1',{ts:Date.now(),k:today(),kind:'free',a:['متن']});put('en-1',{ts:Date.now(),mood:5,acts:[],note:'خوب',emo:['شاد'],grat:[]});var d=dayDoc(today());d.tr.energy=4;d.skip.bed=1;saveDay(today(),d)");
  const s=await a.run('backupData()');assert.ok(!s.includes('"lock"'));const b=load();await imp(b,JSON.parse(s));assert.equal(b.run("docs.get('jr-1').a[0]"),'متن');assert.equal(b.run("docs.get('en-1').emo[0]"),'شاد');assert.equal(b.run('dayDoc(today()).tr.energy'),4);assert.equal(b.run('PK.tag'),a.run('PK.tag'));assert.equal(b.run('settings().name'),'تست')});

test('کاربر نسخه‌ی قبلی: ویرایش‌های خودش بعد از وارد کردن برنامه می‌مانند',async()=>{const days={};for(let w=0;w<7;w++)days[w]=[{id:'z',t:'10:10',e:'👭',l:'برنامه‌ی خودم',c:'fun',h:''}];
  const old=[['settings',{custom:[{k:'c1',l:'سفال'}],tplVer:12,s1:1}],['tpl',{days}],['routines',{cats:[['morning','🌅',[['wake','⏰','بیداری'],['r9','🎸','عادت خودم']]]]}],['d-2026-12-01',{habits:{r9:true},note:'یادداشت قدیمی'}],['bucket',{items:[{id:'q',e:'🎨',t:'ایده‌ی قدیمی',c:'fun'}]}]];
  const a=load({[KEY]:JSON.stringify(old)});assert.equal(a.run('LEGACY'),true);assert.equal(a.run('docs.size'),5);await imp(a,pack());
  const b=load({[KEY]:a.st[KEY]});assert.equal(b.run('LEGACY'),false);assert.equal(b.run('planFor(today())[0].l'),'برنامه‌ی خودم');assert.ok(b.run('!!habitMeta().r9'));assert.equal(b.run("dayDoc('2026-12-01').note"),'یادداشت قدیمی');
  assert.equal(b.run('bucket().length'),1);assert.equal(b.run('settings().custom[0].l'),'سفال');assert.equal(b.run('loveOn()'),true)});

test('نسخه‌ی قبلی بدون ویرایش: برنامه از فایل می‌آید',async()=>{const a=load({[KEY]:JSON.stringify([['settings',{custom:[],tplVer:12}],['d-2026-12-01',{note:'x'}]])});await imp(a,pack());const sat="shift(weekStartOf(today()),7)";assert.equal(a.run(`planFor(${sat})[0].l`),'کار شخصی');assert.equal(a.run('bucket()[0].t'),'ایده‌ی شخصی')});

test('وارد کردن برنامه روی برنامه‌ی عمومی: قبلی به سطل بازیافت می‌رود و برمی‌گردد',async()=>{const a=onboard(load());a.run("editTpl(ALLD,L=>L.slice(0,2))");await imp(a,pack());const sat="shift(weekStartOf(today()),7)";assert.equal(a.run(`planFor(${sat})[0].l`),'کار شخصی');assert.equal(a.run("docs.get('trash').items[0].kind"),'plan')});

test('شروع تازه از نسخه‌ی قبلی: نوشته‌ها می‌مانند',()=>{const a=load({[KEY]:JSON.stringify([['settings',{custom:[],tplVer:3}],['tpl',{days:{0:[{id:'z',t:'10:00',l:'قدیمی',e:'⭐',c:'fun'}]}}],['d-2026-12-01',{note:'متن'}]])});
  a.run("ob={step:3,name:'',goals:new Set(),wake:'07:00',bed:'23:00',pick:new Set(['wake','bed']),rem:false,legacy:true};obFinish()");assert.equal(a.run('LEGACY'),false);assert.equal(a.run("dayDoc('2026-12-01').note"),'متن');assert.equal(a.run("planFor(today()).some(x=>x.l==='قدیمی')"),false);assert.equal(a.run("planFor('2026-11-28').some(x=>x.l==='قدیمی')"),true)});

test('تیک خودکار بیداری و خواب با ساعت همان روز سنجیده می‌شود',()=>{const a=onboard(load());a.run("var k=today();var d=dayDoc(k);d.sleep={bed:'23:20',wake:'07:20',q:0,f:[]};saveDay(k,d)");assert.equal(a.run("autoOn(dayDoc(k),'wake',k)"),true);assert.equal(a.run("autoOn(dayDoc(shift(k,-1)),'sleep23',shift(k,-1))"),true);
  a.run("d.sleep.wake='09:00';d.sleep.bed='01:30';saveDay(k,d)");assert.equal(a.run("autoOn(dayDoc(k),'wake',k)"),false);assert.equal(a.run("autoOn(dayDoc(shift(k,-1)),'sleep23',shift(k,-1))"),false)});

test('زنجیره: روز استراحت زنجیره را نمی‌شکند، روز جا مانده می‌شکند',()=>{const a=load(),c=(L,tg=7)=>a.json(`calcHabit(${JSON.stringify(L)},${tg},'2026-12-10')`);
  const D=(...v)=>v.map((x,i)=>[`2026-12-${String(11-v.length+i).padStart(2,'0')}`,x===1,x===2]);
  assert.equal(c(D(1,1,2,1)).streak,3);assert.equal(c(D(1,1,0,1)).streak,1);assert.equal(c(D(1,1,0,1)).best,2);assert.equal(c(D(1,1,1,0)).streak,3);assert.ok(c(D(...Array(9).fill(1))).score>c(D(1,0,0,1,0,0,1,0,0)).score)});

test('خروجی CSV فرمول اجرا نمی‌کند',()=>{const a=onboard(load());a.run("put('en-1',{ts:Date.now(),mood:3,acts:[],note:'=1+1',grat:[]})");assert.ok(a.run('csvText()').includes("'=1+1"))});

test('همه‌ی تب‌ها برای کاربر تازه و کاربر قدیمی باز می‌شوند',()=>{for(const a of [onboard(load()),load({[KEY]:JSON.stringify([['settings',{custom:[],tplVer:3}],['d-2026-12-01',{note:'متن'}]])})])a.run('todayView();feedView();bucketView();habitsView();monthView();statsView();fMode="cal";feedView()')});
