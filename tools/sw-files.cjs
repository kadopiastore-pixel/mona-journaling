// فهرست فایل‌های آفلاین sw.js را از روی کد می‌سازد. اجرا: node tools/sw-files.cjs  (با --check فقط بررسی می‌کند)
const fs=require('fs'),path=require('path'),crypto=require('crypto');process.chdir(path.join(__dirname,'..'));
const src=['copy.fa.js','index.html',...fs.readdirSync('js').sort().map(f=>'js/'+f)];
const core=['index.html','copy.fa.js','css/app.css','manifest.webmanifest',...src.filter(f=>f.startsWith('js/')),...fs.readdirSync('fonts').filter(f=>f.endsWith('.woff2')).map(f=>'fonts/'+f),'icons/icon.svg','icons/icon-192.png','icons/icon-512.png','icons/maskable-512.png'];
const have=new Set(fs.readdirSync('icons/e')),emo=new Set(),seg=new Intl.Segmenter('fa',{granularity:'grapheme'});
const hex=e=>[...e].map(c=>c.codePointAt(0).toString(16).padStart(4,'0')).filter(h=>h!=='fe0f').join('-');
for(const f of src){const t=fs.readFileSync(f,'utf8');for(const{segment:s}of seg.segment(t)){if(!/\p{Extended_Pictographic}|⃣/u.test(s))continue;let h=hex(s);if(!have.has(h+'.svg'))h=h.replace(/-200d-264[02]$/,'');if(have.has(h+'.svg'))emo.add(h)}}
const E=[...emo].sort();
const hash=crypto.createHash('sha1');for(const f of core)if(f!=='js/version.js')hash.update(fs.readFileSync(f).toString('latin1').replace(/\r\n/g,'\n'),'latin1');
for(const h of E)hash.update(fs.readFileSync('icons/e/'+h+'.svg','utf8').replace(/\r\n/g,'\n'));
const id=hash.digest('hex').slice(0,8),ver=`/* ساخته‌ی tools/sw-files.cjs */\nconst APPV='${id.slice(0,4)}';\n`;
const old=fs.readFileSync('sw.js','utf8');
const neu=old.replace(/const CACHE=.*;/,()=>`const CACHE='ruznegar-${id}';`).replace(/const FILES=.*;/,()=>`const FILES=${JSON.stringify(['./',...core])};`).replace(/const EMOJI=.*;/,()=>`const EMOJI=${JSON.stringify(E.join(' '))}.split(' ');`);
if(process.argv.includes('--check')){if(neu.replace(/\r\n/g,'\n')!==old.replace(/\r\n/g,'\n')||fs.readFileSync('js/version.js','utf8').replace(/\r\n/g,'\n')!==ver){console.error('sw.js قدیمی است: node tools/sw-files.cjs را اجرا کن');process.exit(1)}}
else{fs.writeFileSync('sw.js',neu);fs.writeFileSync('js/version.js',ver)}
console.log(core.length+' files, '+E.length+' emoji, '+Math.round(E.reduce((a,h)=>a+fs.statSync('icons/e/'+h+'.svg').size,0)/1024)+' KB');
