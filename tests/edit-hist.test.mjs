import test from 'node:test';import assert from 'node:assert/strict';import {load} from './load.mjs';
test('ویرایش‌های تصادفی: گذشته همیشه همان می‌ماند',()=>{const a=load();a.run("ob={step:3,name:'',goals:new Set(['body','care']),wake:'07:00',bed:'23:00',pick:new Set(),rem:true};ob.pick=new Set(obItems().map(x=>x.h));obFinish()");
  a.run("{const D=Date;globalThis.__off=0;globalThis.Date=class extends D{constructor(...x){x.length?super(...x):super(D.now()+__off*864e5)}static now(){return D.now()+__off*864e5}}}");
  a.run("var T0=today(),snap=k=>JSON.stringify(planFor(k).map(x=>[x.id,x.t,x.l]).sort())");
  const g=new Map();let s=5;const R=n=>(s=(s*16807)%2147483647)%n;
  for(let d=0;d<40;d++){a.run(`__off=${d}`);for(let e=0;e<R(4);e++){const w=JSON.stringify(R(2)?[0,1,2,3,4,5,6]:[R(7)]),k=R(3);
    a.run(`editTpl(${w},L=>${k===0?`L.slice(1)`:k===1?`L.concat([{id:'n${d}_${e}',t:'11:${10+R(40)}',e:'⭐',l:'تازه',c:'fun',h:''}])`:`L.map((x,i)=>i===${R(5)}?{...x,t:'1${R(9)}:15'}:x)`})`)}
    g.set(d,a.run(`snap(shift(T0,${d}))`));for(const[q,v]of g)if(q<d)assert.equal(a.run(`snap(shift(T0,${q}))`),v,`روز ${q} بعد از ویرایش روز ${d}`)}});
