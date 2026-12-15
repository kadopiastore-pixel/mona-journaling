// استیکرهای خود روزنگار: خورشید (حال)، ماه (خواب)، قلب (بین ما). اجرا: node tools/stickers.cjs
const fs=require('fs'),path=require('path');process.chdir(path.join(__dirname,'..'));fs.mkdirSync('icons/st',{recursive:true});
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
const face=(x,y,e,m,blush='#ff8f7a')=>`<g opacity=".55" fill="${blush}"><ellipse cx="${x-17}" cy="${y+7}" rx="4.6" ry="3"/><ellipse cx="${x+17}" cy="${y+7}" rx="4.6" ry="3"/></g>${eye[e](x-10,y,-1)}${eye[e](x+10,y,1)}${mouth[m](x,y+8)}`;
/* لبه‌ی سفید دور همه‌ی شکل‌ها، مثل برچسب واقعی */
const save=(n,shape,top='')=>fs.writeFileSync(`icons/st/${n}.svg`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><style>.l{fill:none;stroke:${INK};stroke-width:3;stroke-linecap:round;stroke-linejoin:round}</style><g fill="#fff" stroke="#fff" stroke-width="7" stroke-linejoin="round" stroke-linecap="round">${shape.replace(/ (fill|stroke|stroke-width|opacity)="[^"]*"/g,'')}</g>${shape}${top}</svg>\n`);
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
console.log(fs.readdirSync('icons/st').length+' stickers');
