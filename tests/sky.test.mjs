import test from 'node:test';import assert from 'node:assert/strict';import {load} from './load.mjs';
const a=load(),num=c=>a.run(c),near=(x,y,d,m)=>assert.ok(Math.abs(((x-y+540)%360)-180)<d,`${m}: ${x} ≠ ${y}`),U=(...x)=>Date.UTC(...x);
test('جای ماه، خورشید و سیاره‌ها با نمونه‌های مرجع می‌خواند',()=>{
  near(num(`moonLon(${U(1992,3,12)-70000})`),133.1673,.02,'ماه، Meeus 47.a');
  near(num(`sunLon(${U(1992,9,13)-70000})`),199.9061,.02,'خورشید، Meeus 25.a');
  near(num(`planetLon('venus',${U(1992,11,20)-70000})`),313.081,.06,'زهره، Meeus 33.a');
  near(num(`planetLon('mercury',${U(2019,10,11,15,20)})`),num(`sunLon(${U(2019,10,11,15,20)})`),.06,'گذر عطارد از جلوی خورشید ۲۰۱۹');
  near(num(`planetLon('jupiter',${U(2020,11,21,18,20)})`),num(`planetLon('saturn',${U(2020,11,21,18,20)})`),.2,'هم‌نشینی مشتری و زحل ۲۰۲۰');
  near(num(`planetLon('jupiter',${U(2020,11,21,18,20)})`),300.49,.2,'جای مشتری ۲۰۲۰');
  near(num(`planetLon('mars',${U(2003,7,28,18)})`),num(`sunLon(${U(2003,7,28,18)})`)+180,.15,'مقابله‌ی مریخ ۲۰۰۳')});
test('طالع: لحظه‌ی طلوع، طالع همان جای خورشید است',()=>{/* تهران، اعتدال ۱۴۰۵: طلوع هندسی نزدیک ۶ صبح خورشیدی */
  const t=num(`(()=>{let lo=${U(2026,2,21,1)},hi=${U(2026,2,21,4)};for(let i=0;i<40;i++){const m=(lo+hi)/2;n180(ascLon(m,35.69,51.39)-sunLon(m))<0?lo=m:hi=m}return lo})()`);
  const noon=U(2026,2,21,8,41.7);assert.ok(Math.abs((noon-t)/36e5-6)<.05,new Date(t).toISOString())});
test('قمر در عقرب آبان ۱۴۰۵ با تقویم منتشرشده می‌خواند',()=>{const x=a.json(`(t=>({f:moonAt(210,t),t:moonAt(240,t)}))(${U(2026,10,9)})`);
  console.log(new Date(x.f+126e5).toISOString(),new Date(x.t+126e5).toISOString());
  assert.ok(Math.abs(x.f-U(2026,10,7,22,39))<10*6e4);assert.ok(Math.abs(x.t-U(2026,10,10,8,35))<10*6e4)});
test('ساعت تابستانی قدیم ایران در زمان تولد حساب می‌شود',()=>{assert.equal(num(`toUTC('1996-07-01','12:00','Asia/Tehran')`),U(1996,6,1,7,30));assert.equal(num(`toUTC('1996-01-01','12:00','Asia/Tehran')`),U(1996,0,1,8,30))});
test('چارت: ذخیره، کارت روز و ورودی خراب',()=>{a.run("setSettings({birth:{k:'1996-07-01',t:'08:30',c:'شیراز'}})");for(let i=-20;i<60;i++){const s=a.run(`skyCard(shift(today(),${i}))`);assert.ok(!/undefined|NaN/.test(s),s)}
  assert.equal(a.run("SIGNS[signOf(natal().p.sun)][1]"),'سرطان');a.run("setSettings({birth:{k:'1996-07-01',t:'',c:'تهران'}});openSky()");assert.ok(!/undefined|NaN/.test(a.run("$('sheet').innerHTML")));
  assert.equal(a.run("cleanDoc('settings',{birth:{k:'<x>'}}).birth"),undefined)});
test('هر ماه یک دوره‌ی حدود دو روز و نیم و بدون جا افتادن',()=>{const L=a.json('nextScorpio(14)');L.forEach((x,i)=>{const d=(x.to-x.from)/864e5;assert.ok(d>1.9&&d<2.8,String(d));if(i)assert.ok(Math.abs((x.from-L[i-1].from)/864e5-27.3)<1)});
  for(const x of L)assert.ok(a.run(`!!scorpio(keyOf(new Date(${x.from+864e5})))`))});
test('حال‌وهوای روزها یک‌طرفه نیست',()=>{a.run("setSettings({birth:{k:'1996-07-01',t:'08:30',c:'تهران'}})");const c={};for(let i=0;i<365;i++){const t=a.run(`skyDay(shift(today(),${i})).tone[1]`);c[t]=(c[t]||0)+1}console.log(c);for(const v of Object.values(c))assert.ok(v>40)});
test('فال روز: برای هر روز متن کامل، ثابت و بدون جای خالی؛ بدون چارت هم کار می‌کند',()=>{a.run("setSettings({birth:{k:'1996-07-01',t:'08:30',c:'تهران'}})");const firsts=new Set();
  for(let i=0;i<120;i++){const f=a.json(`fal(shift(today(),${i}))`),h=a.run(`falHtml(shift(today(),${i}))`);assert.equal(f.rows.length,3);assert.ok(f.first&&f.tip&&f.rows.every(r=>r[2]));assert.ok(!/undefined|NaN|null/.test(h));firsts.add(f.first+f.more.join());assert.equal(a.run(`falHtml(shift(today(),${i}))`),h)}
  assert.ok(firsts.size>60,'تنوع '+firsts.size);a.run('setSettings({birth:null})');assert.ok(a.run('fal(today()).first').length>10);assert.ok(!/undefined/.test(a.run('skyCard(today())')))});
test('تفسیر چارت: هر سیاره در هر ۱۲ برج متن خودش را دارد',()=>{const N=a.json('NATAL'),T=a.json('NATAL_TOPIC'),all=[];for(const p of['sun','moon','asc','mercury','venus','mars','jupiter','saturn']){assert.ok(T[p]);assert.equal(N[p].length,12,p);all.push(...N[p])}assert.equal(new Set(all).size,96);
  for(const t of['08:30','']){a.run(`setSettings({birth:{k:'1996-07-01',t:'${t}',c:'تهران'}});openSky()`);const h=a.run("$('sheet').innerHTML");assert.ok(!/undefined|NaN|°/.test(h));assert.ok(h.includes('عطارد در'))}});
