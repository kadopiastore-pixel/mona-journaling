// لبه‌ی سفید استیکری دور همه‌ی آیکون‌های icons/e تا با icons/st یک خانواده باشند. دوباره اجرا کردنش بی‌خطر است.
const fs=require('fs'),path=require('path');process.chdir(path.join(__dirname,'..','icons','e'));let n=0;
const F='<filter id="stk" x="-2" y="-2" width="37" height="37" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation=".62"/><feComponentTransfer><feFuncR type="linear" slope="0" intercept="1"/><feFuncG type="linear" slope="0" intercept="1"/><feFuncB type="linear" slope="0" intercept="1"/><feFuncA type="linear" slope="14" intercept="-.5"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>';
for(const f of fs.readdirSync('.')){const t=fs.readFileSync(f,'utf8');if(t.includes('id="stk"'))continue;
  const m=/^(<svg[^>]*?)viewBox="0 0 (\d+) (\d+)"([^>]*>)([\s\S]*)<\/svg>\s*$/.exec(t);if(!m){console.log('skip',f);continue}
  fs.writeFileSync(f,`${m[1]}viewBox="-1 -1 ${+m[2]+2} ${+m[3]+2}"${m[4]}${F}<g filter="url(#stk)">${m[5]}</g></svg>`);n++}
console.log(n+' outlined');
