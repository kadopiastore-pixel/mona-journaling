/* ساخت همه‌ی آیکون‌ها از یک طرح. اجرا: node tools/icons.cjs  (به بسته‌ی sharp نیاز دارد) */
const fs=require('fs'),path=require('path');
let sharp;try{sharp=require('sharp')}catch(e){sharp=require(process.env.SHARP_PATH)}
const root=path.join(__dirname,'..'),out=p=>path.join(root,p);
/* خورشیدی که از میان صفحه‌های باز یک دفتر بالا می‌آید */
const art=`
 <g fill="#ffb938"><path d="M166 268a90 90 0 0 1 180 0v14l-90 24-90-24z"/>
  <g stroke="#ffb938" stroke-width="20" stroke-linecap="round"><path d="M256 146v-34M342 182l22-24M170 182l-22-24"/></g></g>
 <path fill="#fff7e8" d="M256 300c-34-26-82-36-132-34-9 0-16 7-16 16v92c0 9 7 16 16 16 50-2 98 6 132 30z"/>
 <path fill="#f3e3c6" d="M256 300c34-26 82-36 132-34 9 0 16 7 16 16v92c0 9-7 16-16 16-50-2-98 6-132 30z"/>
 <g stroke="#c9b48f" stroke-width="9" stroke-linecap="round" fill="none"><path d="M292 330c22-10 48-15 74-16M292 364c22-10 48-15 74-16"/></g>`;
const BG='#24306b';
const svg=(bg,k=1)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">${bg}<g transform="translate(256 256) scale(${k}) translate(-256 -264)">${art}</g></svg>`;
const round=svg(`<rect width="512" height="512" rx="116" fill="${BG}"/>`,1.08),full=svg(`<rect width="512" height="512" fill="${BG}"/>`,.86),fg=svg('',.72);
(async()=>{fs.writeFileSync(out('icons/icon.svg'),round);const png=(s,n,p)=>sharp(Buffer.from(s),{density:300}).resize(n,n).png({compressionLevel:9}).toFile(out(p));
 await png(round,192,'icons/icon-192.png');await png(round,512,'icons/icon-512.png');await png(full,512,'icons/maskable-512.png');
 await png(fg,432,'android/app/src/main/res/drawable-nodpi/ic_fg.png');await png(round,192,'android/app/src/main/res/mipmap-xxxhdpi/ic_launcher.png');console.log('icons ok')})();
