/* ---------- آسمان امروز: جای ماه، قمر در عقرب و چارت تولد ----------
   همه‌چیز روی همین دستگاه حساب می‌شود. زاویه‌ها درجه‌اند و زمان‌ها میلی‌ثانیه‌ی UTC. */
const RAD=Math.PI/180,n360=x=>((x%360)+360)%360,n180=x=>n360(x+180)-180,sn=x=>Math.sin(x*RAD),cs=x=>Math.cos(x*RAD),at2=(y,x)=>n360(Math.atan2(y,x)/RAD);
const cent=ms=>(ms/864e5+2440587.5+70/86400-2451545)/36525;
/* ماه: جمله‌های اصلی Meeus فصل ۴۷ (D, M, M', F, ضریب) */
const MOONT=[[0,0,1,0,6288774],[2,0,-1,0,1274027],[2,0,0,0,658314],[0,0,2,0,213618],[0,1,0,0,-185116],[0,0,0,2,-114332],[2,0,-2,0,58793],[2,-1,-1,0,57066],[2,0,1,0,53322],[2,-1,0,0,45758],[0,1,-1,0,-40923],[1,0,0,0,-34720],[0,1,1,0,-30383],[2,0,0,-2,15327],[0,0,1,2,-12528],[0,0,1,-2,10980],[4,0,-1,0,10675],[0,0,3,0,10034],[4,0,-2,0,8548],[2,1,-1,0,-7888],[2,1,0,0,-6766],[1,0,-1,0,-5163],[1,1,0,0,4987],[2,-1,1,0,4036],[2,0,2,0,3994],[4,0,0,0,3861],[2,0,-3,0,3665],[0,1,-2,0,-2689],[2,0,-1,2,-2602],[2,-1,-2,0,2390],[1,0,1,0,-2348],[2,-2,0,0,2236],[0,1,2,0,-2120],[0,2,0,0,-2069],[2,-2,-1,0,2048],[2,0,1,-2,-1773],[2,0,0,2,-1595],[4,-1,-1,0,1215],[0,0,2,2,-1110]];
const nut=T=>-.00478*sn(125.04-1934.136*T);
function moonLon(ms){const T=cent(ms),L=218.3164477+481267.88123421*T-.0015786*T*T,D=297.8501921+445267.1114034*T-.0018819*T*T,M=357.5291092+35999.0502909*T,P=134.9633964+477198.8675055*T+.0087414*T*T,F=93.272095+483202.0175233*T-.0036539*T*T,E=1-.002516*T;
  let s=3958*sn(119.75+131.849*T)+1962*sn(L-F)+318*sn(53.09+479264.29*T);for(const[d,m,p,f,c]of MOONT)s+=c*sn(d*D+m*M+p*P+f*F)*(m?Math.pow(E,Math.abs(m)):1);return n360(L+s/1e6+nut(T))}
function sunLon(ms){const T=cent(ms),M=357.52911+35999.05029*T-.0001537*T*T;return n360(280.46646+36000.76983*T+.0003032*T*T+(1.914602-.004817*T)*sn(M)+(.019993-.000101*T)*sn(2*M)+.000289*sn(3*M)-.00569+nut(T))}
/* سیاره‌ها: مدارهای تقریبی JPL برای ۱۸۰۰ تا ۲۰۵۰ (a, e, I, L, ϖ, Ω و تغییر هر قرن) */
const ORB={earth:[1.00000261,.01671123,-.00001531,100.46457166,102.93768193,0,.00000562,-.00004392,-.01294668,35999.37244981,.32327364,0],
 mercury:[.38709927,.20563593,7.00497902,252.2503235,77.45779628,48.33076593,.00000037,.00001906,-.00594749,149472.67411175,.16047689,-.12534081],
 venus:[.72333566,.00677672,3.39467605,181.9790995,131.60246718,76.67984255,.0000039,-.00004107,-.0007889,58517.81538729,.00268329,-.27769418],
 mars:[1.52371034,.0933941,1.84969142,-4.55343205,-23.94362959,49.55953891,.00001847,.00007882,-.00813131,19140.30268499,.44441088,-.29257343],
 jupiter:[5.202887,.04838624,1.30439695,34.39644051,14.72847983,100.47390909,-.00011607,-.00013253,-.00183714,3034.74612775,.21252668,.20469106],
 saturn:[9.53667594,.05386179,2.48599187,49.95424423,92.59887831,113.66242448,-.0012506,-.00050991,.00193609,1222.49362201,-.41897216,-.28867794]};
function helio(p,T){const o=ORB[p],v=i=>o[i]+o[i+6]*T,a=v(0),e=v(1),I=v(2),w=v(4),N=v(5),M=n180(v(3)-w);let E=M*RAD+e*Math.sin(M*RAD);for(let i=0;i<8;i++)E-=(E-e*Math.sin(E)-M*RAD)/(1-e*Math.cos(E));
  const x=a*(Math.cos(E)-e),y=a*Math.sqrt(1-e*e)*Math.sin(E),u=w-N,X=x*cs(u)-y*sn(u),Y=x*sn(u)+y*cs(u);return[X*cs(N)-Y*cs(I)*sn(N),X*sn(N)+Y*cs(I)*cs(N),Y*sn(I)]}
function planetLon(p,ms){if(p==='sun')return sunLon(ms);if(p==='moon')return moonLon(ms);const T=cent(ms),E=helio('earth',T);let P=helio(p,T);
  const lt=Math.hypot(P[0]-E[0],P[1]-E[1],P[2]-E[2])*.0057755/36525;P=helio(p,T-lt);const E2=helio('earth',T-lt);
  return n360(at2(P[1]-E2[1],P[0]-E2[0])+1.396971*T+nut(T))}
/* طالع: درجه‌ای از دایرةالبروج که در افق شرقی بالا می‌آید */
function ascLon(ms,lat,lon){const T=cent(ms),d=ms/864e5+2440587.5-2451545,r=280.46061837+360.98564736629*d+lon,e=23.4392911-.0130042*T;return at2(cs(r),-(sn(r)*cs(e)+Math.tan(lat*RAD)*sn(e)))}
/* نزدیک‌ترین لحظه به near که ماه به این درجه می‌رسد */
function moonAt(target,near){let t=near;for(let i=0;i<8;i++)t-=n180(moonLon(t)-target)/13.176*864e5;return t}

const SIGNS=[['♈','حمل'],['♉','ثور'],['♊','جوزا'],['♋','سرطان'],['♌','اسد'],['♍','سنبله'],['♎','میزان'],['♏','عقرب'],['♐','قوس'],['♑','جدی'],['♒','دلو'],['♓','حوت']];
const signOf=l=>Math.floor(n360(l)/30),sgn=l=>{const s=SIGNS[signOf(l)];return s[0]+' '+s[1]};
const dayStart=k=>dateOf(k).setHours(0,0,0,0),dayEnd=k=>dayStart(shift(k,1));
/* اگر ماه در بخشی از این روز در برج عقرب باشد، لحظه‌ی ورود و خروجش را می‌دهد */
const scCache=new Map();
function scorpio(k){if(scCache.has(k))return scCache.get(k);const a=dayStart(k),b=dayEnd(k)-1,inA=signOf(moonLon(a))===7,inB=signOf(moonLon(b))===7;let r=null;
  if(inA||inB){const mid=inA?a:b,from=moonAt(210,mid),to=moonAt(240,mid);r={from,to,full:inA&&inB}}scCache.set(k,r);return r}
function nextScorpio(n){const L=[];let t=moonAt(210,Date.now());if(moonAt(240,t+2e8)<Date.now())t=moonAt(210,t+27.3*864e5);for(let i=0;i<n;i++){L.push({from:t,to:moonAt(240,t+2e8)});t=moonAt(210,t+27.3*864e5)}return L}
const skyTime=ms=>{const d=new Date(ms);return faT(String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0'))};
const skyWhen=(ms,ref)=>{const k=keyOf(new Date(ms));return(k===ref?'':fmt(k,{weekday:'long',day:'numeric',month:'long'})+' ')+'ساعت '+skyTime(ms)};
const PHASES=[['🌑','ماه نو'],['🌒','هلال'],['🌓','نیمه‌ی اول'],['🌔','رو به کامل'],['🌕','ماه کامل'],['🌖','رو به کم شدن'],['🌗','نیمه‌ی دوم'],['🌘','هلال آخر']];
const phaseOf=ms=>PHASES[Math.floor(n360(moonLon(ms)-sunLon(ms)+22.5)/45)%8];

/* ---------- چارت تولد ---------- */
const CITIES=[['تهران',35.69,51.39],['کرج',35.83,50.99],['مشهد',36.3,59.61],['اصفهان',32.65,51.67],['شیراز',29.59,52.58],['تبریز',38.08,46.29],['قم',34.64,50.88],['اهواز',31.32,48.68],['کرمانشاه',34.31,47.07],['ارومیه',37.55,45.07],['رشت',37.28,49.58],['زاهدان',29.5,60.86],['همدان',34.8,48.52],['کرمان',30.28,57.08],['یزد',31.9,54.36],['اردبیل',38.25,48.29],['بندرعباس',27.18,56.27],['اراک',34.09,49.69],['قزوین',36.27,50],['زنجان',36.68,48.49],['سنندج',35.31,47],['گرگان',36.84,54.44],['ساری',36.57,53.06],['خرم‌آباد',33.49,48.36],['بوشهر',28.97,50.84],['بیرجند',32.87,59.22],['بجنورد',37.47,57.33],['ایلام',33.64,46.42],['شهرکرد',32.33,50.86],['یاسوج',30.67,51.59],['سمنان',35.57,53.39],['کیش',26.54,53.98],
 ['کابل',34.53,69.17,'Asia/Kabul'],['هرات',34.35,62.2,'Asia/Kabul'],['دوشنبه',38.56,68.79,'Asia/Dushanbe'],['دبی',25.2,55.27,'Asia/Dubai'],['استانبول',41.01,28.98,'Europe/Istanbul'],['آنکارا',39.93,32.86,'Europe/Istanbul'],['لندن',51.51,-.13,'Europe/London'],['پاریس',48.86,2.35,'Europe/Paris'],['برلین',52.52,13.4,'Europe/Berlin'],['استکهلم',59.33,18.07,'Europe/Stockholm'],['تورنتو',43.65,-79.38,'America/Toronto'],['ونکوور',49.28,-123.12,'America/Vancouver'],['نیویورک',40.71,-74.01,'America/New_York'],['لس‌آنجلس',34.05,-118.24,'America/Los_Angeles'],['سیدنی',-33.87,151.21,'Australia/Sydney']];
/* ساعت محلی شهر ← UTC؛ ساعت تابستانی سال‌های قدیم ایران هم در نظر گرفته می‌شود */
function toUTC(k,t,tz){const[y,m,d]=k.split('-').map(Number),[h,mi]=t.split(':').map(Number),want=Date.UTC(y,m-1,d,h,mi),f=new Intl.DateTimeFormat('en-US-u-ca-gregory-nu-latn',{timeZone:tz,hourCycle:'h23',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric',second:'numeric'});
  const loc=ms=>{const o={};f.formatToParts(ms).forEach(p=>o[p.type]=+p.value);return Date.UTC(o.year,o.month-1,o.day,o.hour,o.minute,o.second)};let u=want;for(let i=0;i<3;i++)u+=want-loc(u);return u}
const BODY={sun:['☀️','خورشید','انرژی و اعتمادبه‌نفس'],moon:['🌙','ماه','احساسات و نیاز به آرامش'],mercury:['💬','عطارد','فکر و گفت‌وگو'],venus:['💗','زهره','محبت و لذت'],mars:['🔥','مریخ','انگیزه و خشم'],jupiter:['🍀','مشتری','امید و رشد'],saturn:['🪨','زحل','مسئولیت و مرزها'],asc:['🌅','طالع','برخوردت با آدم‌ها']};
let chartC=null;
function natal(){const b=settings().birth;if(!b)return null;const key=JSON.stringify(b);if(chartC?.key===key)return chartC;const c=CITIES.find(x=>x[0]===b.c)||CITIES[0],ms=toUTC(b.k,b.t||'12:00',c[3]||'Asia/Tehran'),p={};
  ['sun','moon','mercury','venus','mars','jupiter','saturn'].forEach(q=>p[q]=planetLon(q,ms));if(b.t)p.asc=ascLon(ms,c[1],c[2]);
  /* بدون ساعت تولد، ماه ممکن است در یکی از دو برج بوده باشد */
  const ma=signOf(moonLon(ms-432e5)),mb=signOf(moonLon(ms+432e5));return chartC={key,p,b,base:signOf(b.t?p.asc:p.sun),moon2:!b.t&&ma!==mb?[ma,mb]:null}}
const HOUSE=[['خودت و بدنت','به خواسته‌ی خودت گوش بده.'],['پول و امنیت','خرج و داشته‌هایت را مرور کن.'],['گفت‌وگو و یادگیری','پیام عقب‌افتاده‌ای را جواب بده.'],['خانه و خانواده','کمی در خانه بمان و استراحت کن.'],['شادی و خلاقیت','برای یک تفریح کوچک جا باز کن.'],['کار روزانه و سلامت','یک عادت ساده را انجام بده.'],['رابطه‌ی دونفره','حرف طرف مقابل را کامل بشنو.'],['احساسات عمیق و رها کردن','چیزی را که سنگینی می‌کند بنویس.'],['سفر و باورها','چیز تازه‌ای بخوان یا ببین.'],['کار و هدف‌ها','یک قدم برای هدفت بردار.'],['دوستان و جمع','به یک دوست خبر بده.'],['تنهایی و استراحت','کمی با خودت خلوت کن.']];
const ASP=[[0,'c','کنار'],[60,'g','همراه با'],[120,'g','همراه با'],[90,'h','در تنش با'],[180,'h','روبه‌روی']];
function skyDay(k){const N=natal();if(!N)return null;const a=dayStart(k),b=dayEnd(k),noon=a+432e5,la=moonLon(a),span=n360(moonLon(b)-la),L=[];
  const weight=(tr,pt,kind)=>kind==='g'?1:kind==='h'?-1:['venus','jupiter','sun'].includes(pt)&&tr!=='saturn'&&tr!=='mars'?1:['mars','saturn'].includes(pt)||['mars','saturn'].includes(tr)?-1:0;
  const pts=Object.keys(N.p).filter(p=>N.b.t||p!=='moon');
  for(const p of pts)for(const[ang,kind,w]of ASP)for(const s of ang%180?[1,-1]:[1]){const d=n360(N.p[p]+s*ang-la);if(d<span)L.push({tr:'moon',p,kind,w,at:moonAt(N.p[p]+s*ang,a+d/span*864e5),v:weight('moon',p,kind)})}
  for(const tr of['sun','mercury','venus','mars','jupiter','saturn']){const l=planetLon(tr,noon);for(const p of pts)for(const[ang,kind,w]of ASP)if(Math.abs(Math.abs(n180(l-N.p[p]))-ang)<1)L.push({tr,p,kind,w,v:weight(tr,p,kind)*1.5})}
  const score=L.reduce((x,y)=>x+y.v,0),tone=score>=1.5?['🌤️','روان','روز خوبی برای کارهای مهم و دیدارهاست.']:score<=-1.5?['🌧️','حساس','امروز به خودت سخت نگیر.']:['⛅','متعادل','ترکیبی از هر دو؛ با سرعت خودت پیش برو.'];
  const h=n360((signOf(moonLon(noon))-N.base)*30)/30;L.sort((x,y)=>Math.abs(y.v)-Math.abs(x.v)||(x.at||0)-(y.at||0));return{L,tone,h:HOUSE[Math.round(h)],hn:Math.round(h)+1,N}}
/* مقایسه با حال‌های ثبت‌شده‌ی خود کاربر */
function scorpioMood(){const a=[],b=[];dayMood().forEach((m,k)=>(scorpio(k)?.full?a:scorpio(k)?null:b)?.push(m));const av=x=>x.reduce((p,q)=>p+q,0)/x.length;return{n:a.length,a:a.length?av(a):0,b:b.length?av(b):0,ok:a.length>=6&&b.length>=20}}

/* ---------- فال روز: از روی چارت و جای ماه، به زبان ساده. برای یک روز همیشه همان متن می‌آید ---------- */
const FAL_OPEN={'روان':['امروز باد موافق می‌وزد.','روز سبک و خوش‌رکابی داری.','امروز کارها راحت‌تر راه می‌افتند.','درها امروز آسان‌تر باز می‌شوند.'],
 'متعادل':['امروز نه خیلی تند است، نه خیلی کند.','روز آرام و میانه‌ای داری.','امروز با سرعت خودت پیش برو.','یک روز معمولی با چند لحظه‌ی خوب.'],
 'حساس':['امروز کمی نازک‌دل‌تری؛ هوای خودت را داشته باش.','امروز آرام‌تر برو، عجله‌ای نیست.','روز پرحسی است؛ به خودت سخت نگیر.','امروز بیشتر از همیشه به استراحت نیاز داری.']};
const FAL_ASP={sun:{c:'امروز بیشتر از همیشه دیده می‌شوی.',g:'اعتمادبه‌نفست بالاست؛ حرفت را بزن.',h:'شاید حس کنی تلاشت دیده نمی‌شود؛ ارزشت به تأیید کسی نیست.'},
 moon:{c:'احساساتت پررنگ‌اند؛ به دلت گوش بده.',g:'دلت آرام‌تر است و راحت با بقیه کنار می‌آیی.',h:'ممکن است زود دلخور شوی؛ قبل از جواب دادن کمی صبر کن.'},
 mercury:{c:'ذهنت پر از فکر است؛ بنویسشان.',g:'حرفت راحت به دل می‌نشیند؛ گفت‌وگوی مهمت را امروز بگذار.',h:'سوءتفاهم راحت پیش می‌آید؛ واضح حرف بزن.'},
 venus:{c:'دلت محبت و چیزهای قشنگ می‌خواهد.',g:'مهربانی راحت بین تو و بقیه رد و بدل می‌شود.',h:'شاید از کسی محبت بیشتری بخواهی؛ آرام بهش بگو.'},
 mars:{c:'پرانرژی و کم‌حوصله‌ای؛ انرژی‌ات را خرج کار یا ورزش کن.',g:'انگیزه‌ات بالاست؛ کار عقب‌افتاده را شروع کن.',h:'ممکن است زود جوش بیاوری؛ وارد بحث بی‌فایده نشو.'},
 jupiter:{c:'دلت گرم است و امیدت بیشتر.',g:'اگر کمکی می‌خواهی، امروز درخواستش را مطرح کن.',h:'ممکن است زیادی قول بدهی؛ اندازه نگه دار.'},
 saturn:{c:'مسئولیت‌ها سنگین‌ترند؛ یک کار را تمام کن، نه ده تا.',g:'صبر و نظمت امروز جواب می‌دهد.',h:'کارها کندتر پیش می‌روند؛ ایراد از تو نیست.'},
 asc:{c:'حضورت امروز به چشم می‌آید.',g:'دیدار و آشنایی راحت پیش می‌رود.',h:'شاید برخورد کسی به دلت ننشیند؛ به خودت نگیر.'}};
/* سه ردیف: [ایموجی، اسم، سیاره‌های مربوط، خوب، معمولی، حساس] */
const FAL_ROWS=[['💗','دل و رابطه',['venus','moon'],['یک حرف محبت‌آمیز خوب جواب می‌دهد.','وقت خوبی برای با هم بودن است.'],['آرام است؛ خودت قدم اول را بردار.','خبر خاصی نیست، ولی گرم بمان.'],['حرف دلت را نگه ندار، فقط آرام بگو.','امروز قضاوت نکن، بیشتر گوش بده.']],
 ['💼','کار و پول',['mercury','saturn','jupiter'],['برای شروع یا پیگیری، روز خوبی است.','کارت امروز جلو می‌رود.'],['کارهای معمول را جلو ببر.','یک کار را تمام کن، بعد برو سراغ بعدی.'],['قبل از جواب یا خرید، یک بار دیگر فکر کن.','تصمیم بزرگ را اگر شد بگذار برای فردا.']],
 ['⚡','انرژی و حال',['sun','mars','asc'],['پرانرژی هستی؛ ازش استفاده کن.','حالش را داری، تکانی به بدنت بده.'],['انرژی‌ات متوسط است؛ بین کارها نفس بگیر.','با ریتم خودت برو.'],['زود خسته می‌شوی؛ شب زودتر بخواب.','امروز کمتر به خودت فشار بیاور.']]];
/* کسی که چارت ندارد: حال‌وهوای عمومی از روی برج ماه */
const FAL_MOON=['روز شروع است؛ کاری را که عقب انداخته‌ای راه بینداز.','روز آرامش و لذت‌های کوچک است؛ عجله نکن.','روز حرف زدن و خبر گرفتن است؛ به کسی پیام بده.','روز خانه و دل است؛ به خودت و عزیزانت برس.','روز دیده شدن و شادی است؛ کاری کن که دوست داری.','روز مرتب کردن است؛ یک گوشه را سر و سامان بده.','روز صلح و همراهی است؛ حرف دیگری را هم بشنو.','روز پرحسی است؛ آرام‌تر برو و زود تصمیم نگیر.','روز کشف است؛ چیز تازه‌ای بخوان یا جای تازه‌ای برو.','روز جدیت و هدف است؛ یک قدم واقعی بردار.','روز دوستان و فکرهای نو است؛ ایده‌ات را با کسی در میان بگذار.','روز خیال و استراحت است؛ کمی با خودت خلوت کن.'];
const falPick=(L,k,s)=>L[(Math.round(dayStart(k)/864e5)+s)%L.length];
/* خلاصه‌ی فال: جمله‌ی اول، دو جمله‌ی مهم روز، سه ردیف و یک پیشنهاد */
function fal(k){const f=falOf(k);return k===today()?f:{...f,first:f.first.replace(/امروز/g,'آن روز'),more:f.more.map(x=>x.replace(/امروز/g,'آن روز')),rows:f.rows.map(([e,l,t])=>[e,l,t.replace(/امروز/g,'آن روز')])}}
function falOf(k){const S=skyDay(k);if(!S)return{first:FAL_MOON[signOf(moonLon(dayStart(k)+432e5))],more:[],rows:[],tip:''};
  const seen=new Set(),more=S.L.filter(x=>FAL_ASP[x.p]&&!seen.has(x.p)&&seen.add(x.p)).slice(0,2).map(x=>FAL_ASP[x.p][x.kind]);
  const rows=FAL_ROWS.map(([e,l,ps,g,m,h],i)=>{const v=S.L.filter(x=>ps.includes(x.p)).reduce((a,x)=>a+x.v,0);return[e,l,falPick(v>.4?g:v<-.4?h:m,k,i)]});
  return{first:falPick(FAL_OPEN[S.tone[1]],k,0),more,rows,tip:S.h[1],S}}
const falHtml=(k,F=fal(k))=>`<div class="fal"><p class="fal1">${F.first} ${F.more.join(' ')}</p>
  ${F.rows.map(([e,l,t])=>`<div class="dr"><span class="di">${e}</span><div><small>${l}</small><p>${t}</p></div></div>`).join('')}
  ${F.tip?`<div class="dr"><span class="di">🎯</span><div><small>پیشنهاد ${k===today()?'امروز':'این روز'}</small><p>${F.tip}</p></div></div>`:''}
  ${F.S?`<details class="sf"><summary>چرا این‌ها را می‌گوید؟</summary><ul class="why"><li>ماه در بخش «${F.S.h[0]}» چارت توست.</li>${F.S.L.slice(0,3).map(x=>`<li>${BODY[x.tr][1]} ${x.w} ${BODY[x.p][1]} تولدت است${x.at?'، حدود '+skyTime(x.at):''}. ${BODY[x.p][1]} یعنی ${BODY[x.p][2]}.</li>`).join('')}</ul></details>`:''}</div>`;
/* ---------- نمایش ---------- */
function skyCard(k){const noon=dayStart(k)+432e5,sc=scorpio(k),S=skyDay(k),ph=phaseOf(noon),mine=k===today()?'امروز':'این روز';
  const F=fal(k),sub=(sc?'🦂 قمر در عقرب · ':'')+F.first;
  return acc('sky','sec-sky',sc?'#b91c1c':'#4f46e5',`${ph[0]} حال‌وهوای ${mine} از نگاه ستاره‌ها`,sub,`<div>
   ${sc?`<div class="skyb"><b>🦂 قمر در عقرب</b><p>از ${skyWhen(sc.from,k)}<br>تا ${skyWhen(sc.to,k)}</p></div>`:''}
   ${falHtml(k,F)}
   ${S?'':`<p class="note" style="margin:0 0 10px">با تاریخ تولدت، فال مخصوص خودت را می‌گیری.</p>`}
   <button class="btn sm" data-act="sky">${S?'🪐 چارت من و فال روزهای بعد':'🪐 ساختن چارت تولد'}</button>
   <p class="note" style="margin:10px 0 0">بر پایه‌ی باور است، نه علم.</p></div>`,false)}
function openSky(edit){const b=settings().birth,N=natal(),form=edit||!N,M=scorpioMood();sheet={kind:'sky'};
  openSheet(`<div class="wrap"><div class="top"><h1 style="margin:0">🪐 آسمان و چارت من</h1><button class="x" data-close aria-label="بستن">×</button></div>
  ${form?`<div class="card" style="margin-top:16px"><div class="lab" style="margin-top:0">تاریخ تولد</div>${jdate('skD',b?.k||sameDay(1375,1,1),100,0)}
    <div class="lab">ساعت تولد</div><input class="field" type="time" id="skT" value="${b?.t||''}" aria-label="ساعت تولد"><p class="note" style="margin:6px 0 0">نمی‌دانی؟ خالی بگذار.</p>
    <div class="lab">شهر تولد</div><select class="field" id="skC" aria-label="شهر تولد">${CITIES.map(c=>`<option ${c[0]===(b?.c||'تهران')?'selected':''}>${c[0]}</option>`).join('')}</select><p class="note" style="margin:6px 0 0">شهرت نیست؟ نزدیک‌ترین شهر را انتخاب کن.</p>
    <button class="pri" id="skSave" style="width:100%;margin-top:14px">ذخیره</button><p class="note" style="margin:10px 0 0">🔒 فقط روی گوشی خودت می‌ماند.</p></div>`
  :`<div class="sky3">${[['sun','خورشید'],['moon','ماه'],...(N.p.asc!=null?[['asc','طالع']]:[])].map(([p,l])=>`<div><span>${SIGNS[signOf(N.p[p])][0]}</span><b>${p==='moon'&&N.moon2?N.moon2.map(i=>SIGNS[i][1]).join(' یا '):SIGNS[signOf(N.p[p])][1]}</b><small>${l}</small></div>`).join('')}</div>
   <div class="sec">فال امروز</div><div class="card">${falHtml(today())}</div>
   <div class="sec">تو از نگاه ستاره‌ها</div><div class="card">${['sun','moon','asc','mercury','venus','mars','jupiter','saturn'].filter(p=>N.p[p]!=null).map(p=>{const L=p==='moon'&&N.moon2?N.moon2:[signOf(N.p[p])];return`<div class="dr"><span class="di">${BODY[p][0]}</span><div><small>${NATAL_TOPIC[p]} · ${BODY[p][1]} در ${L.map(x=>SIGNS[x][1]).join(' یا ')}</small>${L.map(x=>`<p>${L.length>1?`<b>${SIGNS[x][1]}:</b> `:''}${NATAL[p][x]}</p>`).join('')}</div></div>`}).join('')}
    <p class="note" style="margin:12px 0 0">بر اساس تولد: ${fmt(b.k,{day:'numeric',month:'long',year:'numeric'})}، ${b.t?'ساعت '+faT(b.t):'بدون ساعت'}، ${esc(b.c||'تهران')}</p>
    <div class="row2" style="margin-top:12px"><button class="btn sm" id="skEdit">✏️ ویرایش</button><button class="btn sm" id="skDel">🗑️ پاک کردن</button></div></div>
   <div class="sec">هفت روز آینده</div><div class="card">${[0,1,2,3,4,5,6].map(i=>{const k=shift(today(),i),S=skyDay(k);return`<div class="tr"><div><b>${i?fmt(k,{weekday:'long'}):'امروز'} ${scorpio(k)?'🦂':''}</b><small>${S.h[1]}</small></div><span style="white-space:nowrap">${S.tone[0]} ${S.tone[1]}</span></div>`}).join('')}</div>`}
  <div class="sec">🦂 قمر در عقرب‌های بعدی</div><div class="card">${nextScorpio(4).map(x=>`<div class="tr"><div><b>${fmt(keyOf(new Date(x.from)),{day:'numeric',month:'long'})} تا ${fmt(keyOf(new Date(x.to)),{day:'numeric',month:'long'})}</b><small>${skyWhen(x.from)}<br>تا ${skyWhen(x.to)}</small></div></div>`).join('')}<p class="note" style="margin:10px 0 0">بر اساس برج عقرب. ساعت بعضی تقویم‌ها فرق دارد.</p></div>
  <div class="card"><b>📊 حال خودت در این روزها</b><p class="note" style="margin:6px 0 0">${M.ok?`حالت در ${fa(M.n)} روز قمر در عقرب: ${fa(M.a.toFixed(1))} از ۵. بقیه‌ی روزها: ${fa(M.b.toFixed(1))}.${Math.abs(M.a-M.b)<.3?' فرق چندانی ندارد.':' این فقط هم‌زمانی است، نه علت.'}`:`بعد از چند ماه می‌بینی این روزها برایت فرق دارند یا نه.`}</p></div></div>`)}
ACT.sky=()=>openSky();
$('sheet').addEventListener('click',ev=>{if(sheet?.kind!=='sky')return;const b=ev.target.closest('button');if(!b)return;
  if(b.id==='skSave'){const k=$('skD').value;if(!k||k>today())return toast('تاریخ تولد درست نیست.');setSettings({birth:{k,t:$('skT').value.slice(0,5),c:$('skC').value}});openSky();refresh();toast('✓ چارتت ساخته شد.')}
  if(b.id==='skEdit')openSky(true);
  if(b.id==='skDel'){if(!delOk())return;setSettings({birth:null});openSky();refresh()}});
