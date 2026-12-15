// استیکرهای خود روزنگار: خورشید (حال)، ماه (خواب)، قلب (بین ما). اجرا: node tools/stickers.cjs
const fs=require('fs'),path=require('path');process.chdir(path.join(__dirname,'..'));const ST={};
const INK='#3a2a4d';
/* چهره: eyes و mouth بر اساس حال ۱ تا ۵؛ cx,cy مرکز صورت */
const eye={open:(x,y)=>`<ellipse cx="${x}" cy="${y}" rx="3.6" ry="4.6" fill="${INK}"/><circle cx="${x+1.3}" cy="${y-1.7}" r="1.4" fill="#fff"/>`,
 joy:(x,y)=>`<path d="M${x-5} ${y+2}q5-8 10 0" class="l"/>`,shut:(x,y)=>`<path d="M${x-5} ${y-1}q5 6 10 0" class="l"/>`,
 half:(x,y)=>`<path d="M${x-5} ${y}h10" class="l"/><path d="M${x-3} ${y}a3 3.6 0 0 0 6 0z" fill="${INK}"/>`,
 sad:(x,y,s)=>`<ellipse cx="${x}" cy="${y+1}" rx="3.3" ry="4" fill="${INK}"/><circle cx="${x+1}" cy="${y-.6}" r="1.2" fill="#fff"/><path d="M${x-5*s} ${y-9}l${9*s} 3" class="l" stroke-width="2.4"/>`,
 tight:(x,y,s)=>`<path d="M${x-4*s} ${y-4}l${8*s} 4l${-8*s} 4" class="l"/>`,
 heart:(x,y)=>`<path transform="translate(${x} ${y+1}) scale(.5)" d="M0 10C-14 0-9-11 0-4 9-11 14 0 0 10z" fill="#d6204e"/>`};
const mouth={grin:(x,y)=>`<path d="M${x-9} ${y}h18a9 9.5 0 0 1-18 0z" fill="${INK}"/><path d="M${x-5} ${y+7}a6 4 0 0 1 10 0 9 9 0 0 1-10 0z" fill="#ff7d8e"/>`,
 smile:(x,y)=>`<path d="M${x-7} ${y+1}q7 8 14 0" class="l"/>`,flat:(x,y)=>`<path d="M${x-6} ${y+4}h12" class="l"/>`,frown:(x,y)=>`<path d="M${x-6} ${y+7}q6-7 12 0" class="l"/>`,
 wobble:(x,y)=>`<path d="M${x-8} ${y+6}q4-6 8-1t8-1" class="l"/>`,yawn:(x,y)=>`<ellipse cx="${x}" cy="${y+5}" rx="5" ry="6.5" fill="${INK}"/><ellipse cx="${x}" cy="${y+8.5}" rx="3" ry="2.4" fill="#ff7d8e"/>`};
const face=(x,y,e,m,blush='#ff8f7a')=>`<g opacity=".38" fill="${blush}"><ellipse cx="${x-17}" cy="${y+7}" rx="4.6" ry="3"/><ellipse cx="${x+17}" cy="${y+7}" rx="4.6" ry="3"/></g>${eye[e](x-10,y,-1)}${eye[e](x+10,y,1)}${mouth[m](x,y+8)}`;
/* لبه‌ی سفید دور همه‌ی شکل‌ها، مثل برچسب واقعی */
const mix=(h,w,k)=>'#'+[1,3,5].map(i=>Math.round(parseInt(h.slice(i,i+2),16)*(1-k)+w*k).toString(16).padStart(2,'0')).join('');
const shade=t=>{const c=[];const out=t.replace(/fill="(#[0-9a-f]{6})"/g,(_,h)=>{if(h===INK||h==='#ffffff')return _;let i=c.indexOf(h);if(i<0)i=c.push(h)-1;return`fill="url(#g${i})"`});
  return[`<defs>${c.map((h,i)=>`<linearGradient id="g${i}" x1=".25" y1="0" x2=".7" y2="1"><stop stop-color="${mix(h,255,.34)}"/><stop offset=".5" stop-color="${h}"/><stop offset="1" stop-color="${mix(h,60,.2)}"/></linearGradient>`).join('')}</defs>`,out]};
const save=(n,flat,top='')=>{const[defs,shape]=shade(flat);ST[n]='data:image/svg+xml,'+(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><style>.l{fill:none;stroke:${INK};stroke-width:3;stroke-linecap:round;stroke-linejoin:round}</style>${defs}<g fill="#fff" stroke="#fff" stroke-width="7" stroke-linejoin="round" stroke-linecap="round">${shape.replace(/ (fill|stroke|stroke-width|opacity)="[^"]*"/g,'')}</g>${shape}${top}</svg>`).replace(/"/g,"'").replace(/[#%<>]/g,encodeURIComponent)};
const rays=(n,r1,r2,c,w=6)=>Array.from({length:n},(_,i)=>{const a=i*2*Math.PI/n-Math.PI/2,f=v=>v.toFixed(1);return`<path d="M${f(48+r1*Math.cos(a))} ${f(48+r1*Math.sin(a))}L${f(48+r2*Math.cos(a))} ${f(48+r2*Math.sin(a))}" stroke="${c}" stroke-width="${w}"/>`}).join('').replace(/\/>/g,' stroke-linecap="round"/>');
const sun=(r,c)=>`<circle cx="48" cy="48" r="${r}" fill="${c}"/>`,shine=(x,y,c='#fff',o=.45)=>`<ellipse cx="${x}" cy="${y}" rx="8" ry="4.5" transform="rotate(-32 ${x} ${y})" fill="${c}" opacity="${o}"/>`;
const cloud=(x,y,s,c)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M-26 12a13 13 0 0 1 2-26 18 18 0 0 1 33-5 15 15 0 0 1 17 31z" fill="${c}"/>`;
save('s5',rays(12,35,42,'#ff9d2e')+sun(29,'#ffc240'),shine(34,32)+face(48,46,'joy','grin'));
save('s4',rays(8,35,41,'#ffac3d')+sun(29,'#ffcb57'),shine(34,32)+face(48,46,'open','smile'));
save('s3',sun(31,'#ffd98a')+cloud(66,74,.62,'#dfe6f5'),shine(33,31)+face(46,44,'open','flat','#f5a98a'));
save('s2',`<circle cx="66" cy="30" r="18" fill="#ffd27a"/>`+cloud(50,54,1.12,'#b9c8e6'),shine(33,40,'#fff',.4)+face(47,50,'sad','frown','#8fa3d1'));
save('s1',cloud(50,42,1.12,'#8f9cc4')+[[28,78],[48,83],[68,78]].map(([x,y])=>`<path d="M${x} ${y-9}q7 9 0 13q-7-4 0-13z" fill="#5aa9f0"/>`).join(''),shine(33,28,'#fff',.3)+face(47,38,'tight','wobble','#6f7db0'));
/* ماه */
const moon=c=>`<circle cx="48" cy="52" r="31" fill="${c}"/>`,cr=`<g fill="#000" opacity=".07"><circle cx="29" cy="66" r="5"/><circle cx="66" cy="70" r="4"/><circle cx="70" cy="38" r="3.5"/></g>`;
const cap=`<path d="M22 36Q30 8 60 12q18 3 24 20-12-8-20-4l4 8Q44 24 22 36z" fill="#6d5bd0"/><path d="M20 38Q44 22 70 36" stroke="#e9e4ff" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="84" cy="34" r="6" fill="#e9e4ff"/>`;
const z=(x,y,s)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0 0h9l-9 11h9" fill="none" stroke="#6d5bd0" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;
save('m5',moon('#f7e7a6')+cap,cr+face(48,55,'shut','smile')+z(78,50,1)+z(85,66,.7));
save('m4',moon('#f5e6b0'),cr+shine(33,34)+face(48,50,'shut','smile'));
save('m3',moon('#e6dfc4'),cr+shine(33,34)+face(48,50,'half','flat','#e0a890'));
save('m2',moon('#cfd0e6'),cr+shine(33,34)+`<g fill="#9a94c2" opacity=".55"><ellipse cx="38" cy="57" rx="6" ry="2.4"/><ellipse cx="58" cy="57" rx="6" ry="2.4"/></g>`+face(48,50,'half','yawn','#a9a3d0'));
save('m1',moon('#b3b6d6'),cr+shine(33,34,'#fff',.3)+`<g fill="#7f79ad" opacity=".6"><ellipse cx="38" cy="58" rx="6.5" ry="3"/><ellipse cx="58" cy="58" rx="6.5" ry="3"/></g>`+face(48,50,'sad','wobble','#8f89bb'));
/* قلب */
const heart=c=>`<path d="M48 86C10 60 8 40 13 29 20 13 40 13 48 28 56 13 76 13 83 29 88 40 86 60 48 86z" fill="${c}"/>`,mini=(x,y,s)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0 10C-14 0-9-11 0-4 9-11 14 0 0 10z" fill="#ff5c86"/>`;
save('h5',heart('#ff7a9c')+mini(84,14,.8)+mini(12,14,.6),shine(27,30)+face(48,44,'heart','grin','#ffd0dc'));
save('h4',heart('#ff8fab'),shine(27,30)+face(48,44,'joy','smile','#ffd0dc'));
save('h3',heart('#f5adbd'),shine(27,30)+face(48,44,'open','flat','#ffdbe3'));
save('h2',heart('#d3a5bf'),shine(27,30,'#fff',.35)+face(48,44,'sad','frown','#e6c6d8'));
save('h1',heart('#ab93b4'),`<path d="M48 28l-5 7 8 5-5 6" class="l" stroke-width="2.4" style="stroke:#6d5a7c"/>`+face(48,50,'tight','wobble','#c3adcb'));
/* تب‌ها و عنوان بخش‌ها: همان سبک، بدون چهره */
save('t-today',rays(8,35,42,'#ffa033',7)+sun(27,'#ffc240'),shine(36,35));
save('t-feed',`<path d="M48 26C38 18 24 16 10 18v54c14-2 28 0 38 8 10-8 24-10 38-8V18c-14-2-28 0-38 8z" fill="#7c6cf0"/><path d="M48 28C39 22 28 20 16 21v46c12-1 23 1 32 7z" fill="#fff3d6"/><path d="M48 28c9-6 20-8 32-7v46c-12-1-23 1-32 7z" fill="#ffe9bd"/>`,`<path d="M24 34c6 0 11 1 16 3M24 45c6 0 11 1 16 3" stroke="#c9b48f" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M63 20v24l6-5 6 5V20z" fill="#ff5c86"/>`);
save('t-bucket',`<path d="M48 5l6.200 12.600 13.900 2-10 9.800 2.300 13.800L48 36.700l-12.400 6.500 2.300-13.800-10-9.800 13.900-2z" fill="#ffc240"/><path d="M15 42h66l-7 42a8 8 0 0 1-8 7H30a8 8 0 0 1-8-7z" fill="#3fa9e0"/><path d="M12 37h72a4 4 0 0 1 4 4v4a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4v-4a4 4 0 0 1 4-4z" fill="#7fd0f5"/>`,`<path d="M27 58l3 22" stroke="#fff" stroke-width="5" opacity=".4" stroke-linecap="round"/>`);
save('t-habits',`<rect x="11" y="11" width="74" height="74" rx="22" fill="#35b97a"/>`,`<path d="M30 49l13 13 24-27" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`);
save('t-stats',`<rect x="9" y="50" width="22" height="36" rx="7" fill="#ffb42e"/><rect x="37" y="30" width="22" height="56" rx="7" fill="#ff6f96"/><rect x="65" y="10" width="22" height="76" rx="7" fill="#7c6cf0"/>`,`<g stroke="#fff" stroke-width="4.500" stroke-linecap="round" opacity=".45"><path d="M16 58v8M44 38v12M72 18v16"/></g>`);
save('t-write',`<path d="M12 78c10-9 16-9 23-2s15 5 26-5" fill="none" stroke="#b7a9f7" stroke-width="7"/><path d="M64 12a10 10 0 0 1 14 0l6 6a10 10 0 0 1 0 14L46 70 26 50z" fill="#7c6cf0"/><path d="M26 50l20 20-25 7a3 3 0 0 1-3-3z" fill="#ffd79a"/><path d="M55 21l20 20-7 7-20-20z" fill="#ffc240"/>`,`<path d="M19.500 68l8.500 8.500-7 1.500a3 3 0 0 1-3-3z" fill="${INK}"/>`);
save('t-friends',`<path d="M8 82c0-20 9-30 24-30s24 10 24 30a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4z" fill="#ff6f96"/><circle cx="32" cy="32" r="16" fill="#ffd79a"/><path d="M40 82c0-20 9-30 24-30s24 10 24 30a4 4 0 0 1-4 4H44a4 4 0 0 1-4-4z" fill="#7c6cf0"/><circle cx="64" cy="32" r="16" fill="#f2b57d"/>`,`<path d="M16 30c0-12 8-18 16-18s16 6 16 18c-8 0-14-3-18-9-3 5-8 8-14 9z" fill="#6b3f2e"/><path d="M48 30c0-12 8-18 16-18s16 6 16 18c-6-1-11-4-14-9-4 6-10 9-18 9z" fill="#3a2a4d"/>`);
fs.writeFileSync('js/stickers.js','/* ساخته‌ی tools/stickers.cjs؛ دستی عوض نکن. داخل کد است تا هیچ‌وقت جا نماند. */\nconst ST='+JSON.stringify(ST,null,1)+';\n');
console.log(Object.keys(ST).length+' stickers, '+Math.round(fs.statSync('js/stickers.js').size/1024)+' KB');
