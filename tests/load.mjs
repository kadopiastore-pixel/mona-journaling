// بارگذاری منطق اپ بیرون از مرورگر برای تست (با DOM ساختگی)
import fs from 'fs';import vm from 'vm';import path from 'path';import {fileURLToPath} from 'url';
const root=path.join(path.dirname(fileURLToPath(import.meta.url)),'..');
function fakeEl(){const o={hidden:true,innerHTML:'',textContent:'',value:'',dataset:{},style:{},classList:{add(){},remove(){},toggle(){}},scrollTop:0,
  addEventListener(){},querySelector:()=>null,querySelectorAll:()=>[],focus(){},setAttribute(){}};return o}
export const FILES=['copy.fa.js','js/packs.js','js/version.js','js/stickers.js','js/core.js','js/garden.js','js/pools.js','js/routines.js','js/assess.js','js/body-28.js','js/catalog.js','js/catalog-2.js','js/catalog-3.js','js/courses.js','js/goals.js','js/today.js','js/journal.js','js/bucket.js','js/habits.js','js/stats.js','js/extras.js','js/insights.js','js/sky-text.js','js/sky.js','js/focus.js','js/onboard.js'];
export function load(store={},files=FILES){
  const els={},get=id=>els[id]||(els[id]=fakeEl()),st={writes:0,...store};
  const ctx={console,window:{},navigator:{},matchMedia:()=>({matches:false}),location:{hash:'',pathname:'/',search:''},history:{back(){},replaceState(){}},scrollY:0,scrollTo(){},innerHeight:800,innerWidth:375,
    document:{getElementById:get,addEventListener(){},querySelector:()=>fakeEl(),querySelectorAll:()=>[],body:fakeEl(),documentElement:fakeEl()},
    addEventListener(){},setTimeout:()=>0,clearTimeout(){},setInterval:()=>0,clearInterval(){},Intl,URLSearchParams,ResizeObserver:class{observe(){}disconnect(){}},TextEncoder,crypto:globalThis.crypto,
    localStorage:{getItem:k=>st[k]??null,setItem:(k,v)=>{st.writes++;if(st.quota&&v.length>st.quota)throw new Error('quota');st[k]=v}}};
  vm.createContext(ctx);
  for(const f of files)vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx,{filename:f});
  const run=c=>vm.runInContext(c,ctx);run('loadDocs();loadPack();var refresh=()=>{},show=()=>{};');
  return{run,st,els,ctx,json:c=>JSON.parse(run(`JSON.stringify(${c})`))}}
export const KEY='daylio-mona';
