/* روتین هر هدف: چند سؤال، و برنامه‌ای که از جواب‌ها ساخته می‌شود.
   q: [سؤال، گزینه‌ها، چندانتخابی؟، {t:[[کلید، برچسب، ساعت پیش‌فرض]]، if:a=>فقط وقتی لازم است}]
   make(a): a(i,'گزینه') انتخاب شده یا نه؛ a.days(i,پیش‌فرض) روزها؛ a.t(کلید,جابه‌جایی) ساعتی که خود کاربر گفته.
   بدون جواب هم باید برنامه‌ی معمولی بدهد.
   مورد: h عادت یا id (بدون عادت)، w/b/t زمان، days روزها، pl استخر متن‌ها (pools.js)، act دکمه‌ی داخل کار، x:1 اضافه (برای وقت کم خاموش پیشنهاد می‌شود)
   سؤال‌هایی که در ord نیامده‌اند پرسیده نمی‌شوند؛ فقط ساعت پیش‌فرض را نگه می‌دارند. b150 یعنی ۱۵۰ دقیقه قبل از خواب و w150 بعد از بیداری.
   tl: بخش‌های اپ که به این هدف ربط دارند؛ on(a): چیزهایی که همراه روتین روشن می‌شوند */
const WEEKD=[0,1,2,3,4];
const DAYQ=WD.slice();

/* بخش‌های مرتبط: [آیکون، اسم، باز کردن] */
const goView=v=>{if(sheet)closeSheet();show(v)};
const goTab=t=>{bTab=t;try{localStorage.setItem('rz-btab',t)}catch(e){}goView('bucket')};
const GO={
 love:['💞','ایده‌های دونفره',()=>goTab('love')],conf:['🫧','دفتر دلخوری',()=>openLove('conf')],mem:['📦','خاطره‌ها',()=>openLove('mem')],dates:['📌','روزهای مهم',()=>openDates()],
 breath:['🌬️','تمرین تنفس',()=>openBreath(0)],breath3:['🌬️','نفس قبل از خواب',()=>openBreath(2)],ground:['⚓','لنگر حواس',()=>openGround(0)],write:['✍️','نوشتن',()=>openWrite()],free:['✍️','خالی کردن ذهن',()=>openJr('free')],track:['📏','ردیاب‌ها',()=>openTrack()],
 focus:['⏳','باغ تمرکز',()=>ACT.focus()],media:['📚','کتاب و دوره',()=>goTab('media')],shop:['🛒','لیست خرید',()=>goTab('shop')],fill:['📝','پر کردن لیست خرید',()=>fillShop()],stats:['📊','آمار خواب و حال',()=>goView('stats')],habits:['✅','پیشرفت عادت‌ها',()=>goView('habits')],ideas:['💭','ایده‌های من',()=>goTab('me')]};

const ROUT={
love:{l:'روتین رابطه',d:'حرف هر شب، قرار هفته، دلخوری و خاطره',
 q:[['کدام رابطه را می‌خواهی بهتر کنی؟',['همسر یا شریک زندگی','خانواده','دوستان','آشنا شدن با آدم‌های تازه'],1],
  ['بهتر شدن کدام بیشترین فرق را در رابطه‌تان می‌گذارد؟',['وقت با هم','حرف زدن','دلخوری و بحث','محبت و صمیمیت','پول و کارهای خانه'],1,{if:a=>a.two}],
  ['شرایط شما کدام است؟',['با هم زندگی می‌کنیم','دور از هم زندگی می‌کنیم','بچه‌ی کوچک داریم','فعلاً فقط من پای کارم'],1,{if:a=>a.two}],
  ['او هم در این کار با توست؟',['هر دو می‌خواهیم','فعلاً فقط من'],0,{if:a=>a.two}],
  ['در یک شب معمولی، کی هر دو واقعاً حضور دارید و چقدر جا برای حرف هست؟',['۱۰ دقیقه','۲۰ دقیقه','نیم ساعت'],0,{if:a=>a.two,t:[['talk','ساعت حرف زدن','b150']]}],
  ['کدام روز هفته را می‌شود برای دو نفرتان نگه داشت؟',DAYQ,1,{if:a=>a.two,t:[['date','ساعت قرار','18:00']]}],
  ['کنار هم در چه جور وقتی بیشتر خودتان هستید؟',['خانه','بیرون و کم‌خرج','کار تازه'],1,{if:a=>a.two&&!a(2,'دور از هم زندگی می‌کنیم')}],
  ['کدام روزها واقعاً برای آدم‌ها جا داری؟',DAYQ,1,{if:a=>a.ppl,t:[['ppl','ساعت','18:30']]}]],
 note:'این‌ها تمرین رابطه‌ی معمولی‌اند. اگر در رابطه‌ات می‌ترسی، تحقیر می‌شوی یا آسیب می‌بینی، اول امنیت خودت: اورژانس اجتماعی ۱۲۳، مشاوره ۱۴۸۰.',
 tl:a=>a.two?['love','conf','mem','dates']:['mem','conf','dates'],
 on:a=>a.two?{sec:['love'],say:['«بین ما» در مرور شب','تب «دونفره» در باکت‌لیست، با چند ایده‌ی آماده','دفتر دلخوری و خاطره‌ها'],ideas:a.kinds}:{hide:['love'],say:['خاطره‌ها','روزهای مهم، برای تولدها']},
 make:a=>{const L=[],far=a(2,'دور از هم زندگی می‌کنیم'),kid=a(2,'بچه‌ی کوچک داریم'),fight=a(1,'دلخوری و بحث')||['chase','hide','burn'].includes(a.p),solo=a(2,'فعلاً فقط من پای کارم');
  if(a.two){const min=a.full?30:a.lite?10:20,D=a.days(5,[5]),free=L=>L.find(d=>!D.includes(d))??L[0],meet=free([6,0,4]),cf=free([2,1,3]);
   L.push({h:'kindlove',e:'💌',l:'یک کار کوچک برای او',c:'love',w:45,pl:far?'kindfar':'kind'});
   L.push({h:'ask',e:'💬',l:'حرف امشب',c:'love',...a.t('talk'),days:solo?ALLD:ALLD.filter(d=>d!==meet),pl:'talk',n:`${fa(min)} دقیقه${far?'، با تماس':'، گوشی‌ها کنار'}. ${min>10?'نصف وقت او حرف بزند و تو گوش کن، بعد جا عوض کنید.':'یکی حرف بزند و دیگری گوش کند.'}${solo?' لازم نیست اسمش را تمرین بگذاری؛ فقط بپرس.':''}`});
   if((a(1,'محبت و صمیمیت')||a.p==='cold')&&!far)L.push({h:'hug',e:'🥰',l:'نزدیک هم',c:'love',...a.t('talk',-60),tg:4,days:[0,2,4,6],pl:'hug'});
   if(a(1,'وقت با هم')&&!far)L.push({h:'nophone2',e:'🍽️',l:'شام بدون گوشی',c:'love',...a.t('talk',-45),tg:3,days:[1,3,6],n:'گوشی هر دو در یک جای دور از میز. بیست دقیقه کافی است.',x:1});
   L.push({h:'date',e:'💞',l:'قرار هفته',c:'love',...a.t('date'),tg:D.length,days:D,pl:'date:'+a.kinds.join(','),act:'love',n:(kid?'اگر کسی نیست پیش بچه بماند، همین قرار را بعد از خوابش در خانه بگیرید.\n':'')+'اگر ایده‌ی خودتان را دارید، از «ایده‌های دونفره» بردار.'});
   L.push({h:'memsave',e:'📦',l:'خاطره‌ی هفته',c:'love',b:55,tg:1,days:[D[0]],pl:'mem',act:'mem'});
   L.push(solo?{h:'meet2',e:'🗣️',l:'قدم این هفته‌ی من',c:'love',...a.t('talk',-30),tg:1,days:[meet],pl:'ask1'}:{h:'meet2',e:'🗣️',l:'جلسه‌ی ما',c:'love',...a.t('talk'),tg:1,days:[meet],pl:'meet',n:'بیست دقیقه. اگر بحث بالا گرفت، نگهش دارید برای بعد.'});
   if(fight)L.push({h:'confl',e:'🫧',l:'رسیدگی به دلخوری',c:'love',...a.t('talk',-40),tg:1,days:[cf],pl:'conf',act:'conf'});
   if(a(1,'پول و کارهای خانه'))L.push({h:'money2',e:'🧾',l:'پول و کارهای خانه',c:'love',...a.t('talk',-30),tg:1,days:[free([3,4,1])],pl:'money'});
   L.push({h:'goodlove',e:'🌟',l:'یک چیز خوب بین ما',c:'love',b:40,pl:'good',x:1})}
  const P=a.days(7,[1,4]);if(a(0,'خانواده'))L.push({h:'fam',e:'📞',l:'وقت خانواده',c:'fun',...a.t('ppl'),tg:P.length,days:P,pl:'fam'});
  if(a(0,'دوستان'))L.push({h:'friend',e:'☕',l:'وقت دوستان',c:'fun',...a.t('ppl',a(0,'خانواده')?30:0),tg:P.length,days:P,pl:'friend'});
  if(a(0,'آشنا شدن با آدم‌های تازه'))L.push({h:'newp',e:'🌱',l:'یک قدم به سمت آدم‌های تازه',c:'fun',...a.t('ppl',45),tg:1,days:[P[0]],pl:'newp'});
  return L}},

calm:{l:'روتین آرامش',d:'تمرین تازه‌ی هر روز، وقت نگرانی و استراحت هفته',
 q:[['این هفته چه چیزی بیشتر آرامشت را گرفت؟',['فکر و نگرانی','عصبانیت','خستگی و شلوغی','دلتنگی و بی‌حوصلگی'],1],
  ['کدام یک قبلاً به آرام شدنت کمک کرده؟',['نفس','نوشتن','حرکت آرام','سکوت'],1],
  ['کدام وقت روز را می‌توانی برای خودت نگه داری، حتی در روز شلوغ؟',['۵ دقیقه','۱۰ دقیقه','۲۰ دقیقه'],0,{t:[['calm','ساعت تمرین','17:00']]}],
  ['کدام روز می‌توانی بدون عذاب وجدان استراحت کنی؟',DAYQ,1,{t:[['rest','ساعت استراحت','17:00']]}]],
 note:'اگر چند هفته است بیشتر روزها حالت بد است، خواب یا غذایت به هم خورده یا به آسیب زدن به خودت فکر می‌کنی، تنها نمان: مشاوره ۱۴۸۰، اورژانس ۱۱۵، یا یک روان‌شناس.',
 tl:()=>['breath','ground','write','track'],on:()=>({sec:['grat'],track:['stress'],say:['کارت شکرگزاری روز','ردیاب استرس در «امروز»']}),
 make:a=>{const M=[['نفس','cbreath'],['نوشتن','cwrite'],['حرکت آرام','cmove'],['سکوت','cquiet']].filter(x=>a(1,x[0])).map(x=>x[1]),K=M.length?M:['cbreath','cwrite','cquiet'],R=a.days(3,[6]),m=a.full?20:a.lite?5:10;
  const L=[{h:'calm1',e:'🧘‍♀️',l:'تمرین آرامش',c:'care',...a.t('calm'),pl:'calm:'+K.join(','),act:K.includes('cbreath')?'breath':'write',n:m>5?`${fa(m)} دقیقه وقت داری؛ اگر زود تمام شد، همان را آرام‌تر تکرار کن.`:''}];
  if(a(0,'فکر و نگرانی'))L.push({h:'worry',e:'📝',l:'وقت نگرانی',c:'care',...a.t('calm',30),tg:5,days:WEEKD,n:'ده دقیقه همه‌ی نگرانی‌ها را بنویس. کنار هر کدام: «کاری از دستم برمی‌آید؟» اگر بله، قدم بعدی را بنویس.\nبیرون از این وقت به خودت بگو: «نوبتش فرداست.»',act:'free'});
  if(a(0,'عصبانیت'))L.push({h:'angr',e:'🌋',l:'مرور عصبانیت',c:'care',...a.t('calm',20),tg:2,days:[1,4],pl:'angr',act:'free'});
  if(a(0,'دلتنگی و بی‌حوصلگی'))L.push({h:'reach',e:'📞',l:'حرف زدن با یک آدم امن',c:'fun',...a.t('calm',40),tg:2,days:[0,3],pl:'friend'});
  if(a(0,'خستگی و شلوغی'))L.push({h:'pause2',e:'☕',l:'مکث وسط روز',c:'care',t:'12:30',tg:5,days:WEEKD,pl:'cquiet'});
  L.push({h:'mind',e:'🙏',l:'شکرگزاری',c:'night',b:50,pl:'grat3',n:'در کارت «شکرگزاری روز» بنویس.',x:1},{h:'rest1',e:'🌿',l:'استراحت واقعی',c:'rest',...a.t('rest'),tg:R.length,days:R,pl:'rest'});return L}},

sleep:{l:'روتین خواب',d:'آرام شدن قبل از خواب و مرور هفتگی',
 q:[['شب‌هایت را چطور توصیف می‌کنی؟',['دیر خوابم می‌برد','فکرم خاموش نمی‌شود','وسط شب بیدار می‌شوم','ساعت خوابم نامنظم است','صبح خسته‌ام'],1],
  ['قبل از خواب، گوشی در تخت همراهت است؟',['همیشه','گاهی','نه']],
  ['قهوه یا چای پررنگ می‌خوری؟',['عصر و شب هم','فقط صبح','نه']],
  ['شب از چه ساعتی می‌توانی دست از کارها بکشی؟',['۱۵ دقیقه وقت دارم','نیم ساعت','یک ساعت'],0,{t:[['wind','ساعت شروع','b60']]}]],
 note:'اگر ماه‌هاست خوب نمی‌خوابی، در خواب نفست قطع می‌شود یا با خواب کافی هم خسته‌ای، با پزشک حرف بزن.',
 tl:()=>['breath3','free','stats','media'],on:()=>({sec:['checkin'],track:['energy'],say:['ثبت خواب در «امروز»','ردیاب انرژی']}),
 make:a=>{const L=[{h:'dim',e:'💡',l:'کم کردن نور خانه',c:'night',...a.t('wind'),n:'فقط چراغ‌های لازم روشن بماند.'}];
  if(!a(1,'نه'))L.push({h:'screenoff',e:'📴',l:'گوشی دور از تخت',c:'night',...a.t('wind',a(1,'همیشه')?30:10),n:a(1,'همیشه')?'هفته‌ی اول همین ساعت. بعد هر هفته ۱۰ دقیقه زودتر.':'برای زنگ صبح، ساعت معمولی هم کافی است.'});
  if(a.p==='race'||a.p==='late'||!a.p)L.push({h:'brain',e:'📝',l:'خالی کردن ذهن',c:'night',...a.t('wind',5),pl:'brain',act:'free'});
  L.push({h:'wind',e:'🌙',l:'آرام شدن',c:'night',...a.t('wind',15),pl:'wind',act:'breath3'});
  if(a.p==='wake')L.push({h:'lesswater',e:'🥛',l:'نوشیدنی کمتر، نزدیک خواب',c:'night',...a.t('wind',-60),n:'اگر بیدار شدی و خوابت نبرد، از تخت بیرون بیا، در نور کم یک کار آرام بکن و وقتی خوابت گرفت برگرد.'});
  if(a(2,'عصر و شب هم'))L.push({h:'nocaf',e:'☕',l:'آخرین قهوه یا چای پررنگ',c:'food',t:'14:00',n:'بعد از این ساعت دمنوش یا آب.'});
  L.push({h:'sun',e:'☀️',l:'نور روز، بعد از بیداری',c:'morning',w:20,n:'ده دقیقه کنار پنجره یا بیرون. روز تعطیل هم نزدیک همان ساعت بیدار شو.'});
  L.push({h:'sweek',e:'📊',l:'مرور خواب هفته',c:'night',t:'11:00',tg:1,days:[6],pl:'sweek',act:'stats',x:1});return L}},

body:{l:'روتین تحرک',d:'پیاده‌روی که کم‌کم بیشتر می‌شود و دو جور تمرین',
 q:[['الان در هفته چقدر ورزش یا پیاده‌روی داری؟',['تقریباً هیچ','گاهی','منظم']],['کجا تمرین کردن برایت شدنی‌تر است؟',['خانه','بیرون','باشگاه']],['کدام درباره‌ی بدنت درست است؟',['زانو','کمر','بارداری','بیماری قلبی یا فشار خون','نه'],1],
  ['کدام روزها پیاده‌روی واقعاً شدنی است؟',DAYQ,1,{t:[['walk','ساعت پیاده‌روی','18:00']]}],['برای تمرین قدرتی، کدام روزها انرژی بیشتری داری؟',DAYQ,1,{if:a=>!a(2,'بارداری')&&!a(2,'بیماری قلبی یا فشار خون'),t:[['gym','ساعت تمرین','18:45']]}]],
 note:'اگر بیماری قلبی، بارداری یا درد ماندگار داری، قبل از شروع با پزشک حرف بزن. درد قفسه‌ی سینه، تنگی نفس شدید یا سرگیجه یعنی همان‌جا بس کن.',
 tl:()=>['track','habits','stats'],on:()=>({track:['steps','energy'],sec:['water'],say:['ردیاب قدم و انرژی','کارت نوشیدن آب']}),
 make:a=>{const m=a(0,'تقریباً هیچ')?10:a(0,'منظم')?30:15,doc=a(2,'بارداری')||a(2,'بیماری قلبی یا فشار خون'),kn=a(2,'زانو'),bk=a(2,'کمر'),W=a.days(3,WEEKD),G=a.days(4,a.lite||a(0,'تقریباً هیچ')?[0,3]:[0,2,4]);
  const L=[{h:'walk',e:'🚶‍♀️',l:'پیاده‌روی',c:'sport',...a.t('walk'),tg:W.length,days:W,...(doc?{n:'آرام و کوتاه. مقدارش را اول با پزشک یا ماما هماهنگ کن.'}:{pl:`walk:${m}:${W.length}`,n:kn?'مسیر صاف و کفش راحت. اگر زانو درد گرفت، کمترش کن.':''})}];
  const care=kn||bk?'اگر درد گرفت، همان‌جا بس کن. درد ماندگار را به پزشک نشان بده.':'';
  if(!doc)L.push({h:'gym',e:'🏋️‍♀️',c:'sport',...a.t('gym'),tg:G.length,days:G,...(a(1,'باشگاه')?{l:'تمرین باشگاه',n:kn||bk?'محدودیتت را اول به مربی بگو.':'گرم کردن، تمرین اصلی، سرد کردن. وزنه‌ها را یادداشت کن.'}:{l:'تمرین قدرتی',pl:`gym:${(kn?'k':'')+(bk?'b':'')||'x'}:${a(0,'منظم')?1:0}`,n:care})});
  if(!doc)L.push({h:'stretch',e:'🤸',l:'کشش کوتاه',c:'sport',w:20,tg:5,pl:'cmove',n:care,x:1});return L}},

focus:{l:'روتین تمرکز',d:'کار مهم روز، بلوک بدون گوشی و مرور هفته',
 q:[['موقع کار کدام‌ها حواست را می‌برد؟',['گوشی','پیام و آدم‌ها','سروصدا','وسط کار خسته می‌شوم'],1],['چند دقیقه می‌توانی بدون فرار پای یک کار بمانی و بهترین ساعتت کی است؟',['۱۵','۲۵','۵۰'],0,{t:[['focus','شروع بلوک','w150'],['end','پایان کار روزانه','17:30']]}],['کدام روزها روز کاری توست؟',DAYQ,1]],
 tl:()=>['focus','write','ideas','habits'],on:()=>({sec:['tasks'],say:['کارت سه کار مهم','باغ تمرکز با زمان دلخواهت']}),
 make:a=>{const m=a.lite?15:a.full?50:25,D=a.days(2,WEEKD),tg=D.length,T=[a(0,'گوشی')&&'گوشی را در اتاق دیگر بگذار.',a.p==='fog'&&'پنج دقیقه‌ی اول فقط ساده‌ترین تکه را انجام بده.',a(0,'وسط کار خسته می‌شوم')&&'بعدش بلند شو، آب بخور و پنج دقیقه راه برو.',a(0,'پیام و آدم‌ها')&&'قبلش به بقیه بگو تا چه ساعتی جواب نمی‌دهی.',a(0,'سروصدا')&&'هدفون یا یک آهنگ بی‌کلام، هر بار همان.'].filter(Boolean).join('\n');return[
  {h:'plan3',e:'📝',l:'کار مهم امروز',c:'work',...a.t('focus',-15),tg,days:D,pl:'fplan',n:'در کارت «سه کار مهم» بنویس.'},
  {h:'focus',e:'🧠',l:fa(m)+' دقیقه تمرکز، بدون گوشی',c:'work',...a.t('focus'),tg,days:D,act:'focus',n:T||'فقط روی همان یک کار.',min:m},
  {h:'focus2',e:'⏳',l:'بلوک دوم، '+fa(m)+' دقیقه',c:'work',...a.t('focus',m+15),tg,days:D,act:'focus',n:'اگر اولی خوب بود. اگر نه، امروز همان یکی کافی است.',x:1},
  {h:'inbox',e:'📥',l:'بستن روز کاری',c:'work',...a.t('end'),tg,days:D,n:'۵ دقیقه: چه ماند و برای کی؟ بعد کار را ببند.'},
  {h:'fweek',e:'🗓️',l:'مرور هفته‌ی کاری',c:'work',...a.t('end',-30),tg:1,days:[D[D.length-1]],pl:'fweek'}]}},

study:{l:'روتین مطالعه',d:'روش تازه‌ی هر روز، مرور فاصله‌دار و آزمون هفته',
 q:[['چه چیزی می‌خوانی؟',['امتحان','زبان','مهارت']],['کدام بخش خواندن بیشتر انرژی‌ات را می‌گیرد؟',['زود یادم می‌رود','شروع نمی‌کنم','حواسم پرت می‌شود','نمی‌دانم چه بخوانم'],1],['هر نوبت چقدر وقت واقعی داری و از کی؟',['نیم ساعت','یک ساعت','دو ساعت'],0,{t:[['study','شروع مطالعه','16:00']]}],['کدام روزها واقعاً می‌توانی بخوانی؟',DAYQ,1]],
 tl:a=>a(0,'امتحان')?['focus','dates','media','habits']:['focus','media','habits'],on:a=>({sec:['tasks'],say:['باغ تمرکز برای زمان مطالعه',a(0,'امتحان')?'«روزهای مهم»، برای تاریخ امتحان':'کتاب و دوره در باکت‌لیست']}),
 make:a=>{const D=a.days(3,WEEKD),tg=D.length,m=a.full?90:a.lite?30:60,T=[`${fa(m)} دقیقه`+(m>30?'، با ده دقیقه استراحت وسطش.':'.'),a.p==='delay'&&'قرارت با خودت فقط پنج دقیقه‌ی اول است.','گوشی در اتاق دیگر.'].filter(Boolean).join('\n');
  const L=[{h:'review',e:'🔁',l:'مرور از حفظ',c:'work',...a.t('study',-12),tg,days:D,pl:'srev'},
  {h:'study',e:'📚',l:a(0,'زبان')?'تمرین زبان':a(0,'مهارت')?'تمرین مهارت':'مطالعه‌ی درس',c:'work',...a.t('study'),tg,days:D,pl:a(0,'زبان')?'slang':a(0,'مهارت')?'sskill':'sexam',act:'focus',n:T,min:Math.min(m,50)},
  {h:'sweekr',e:'🎯',l:'آزمون و برنامه‌ی هفته',c:'work',...a.t('study',D.length>6?m+10:0),tg:1,days:[[6,5,4,3,2,1,0].find(d=>!D.includes(d))??6],pl:'sweekr'}];
  if(a.p==='fade')L.push({h:'review2',e:'🧠',l:'پنج دقیقه مرور قبل از خواب',c:'work',b:60,tg,days:D,n:'سه نکته‌ی امروز را از حفظ بگو.'});
  if(a.p==='big'||a.p==='delay')L.push({h:'splan',e:'📝',l:'انتخاب بخش بعدی',c:'work',b:70,tg,days:D,n:'فقط بنویس: کدام صفحه‌ها یا کدام تمرین.'});return L}},

care:{l:'روتین مراقبت',d:'پوست صبح و شب، کارهای هفته و وقت خودت',
 q:[['پوستت بیشتر به کدام نزدیک است؟',['خشک','چرب','مختلط','حساس','نمی‌دانم']],['کدام محصول را الان داری؟',['شوینده','مرطوب‌کننده','ضدآفتاب','سرم','هیچ‌کدام'],1],['کدام درباره‌ی تو درست است؟',['باردار یا شیرده','داروی پوستی مصرف می‌کنم','زود حساسیت می‌دهم','هیچ‌کدام'],1],['کدام کار کوچک اگر مرتب انجام شود، حس بهتری به تو می‌دهد؟',['نخ دندان','مراقبت مو','حمام','ناخن'],1],
  ['کدام روز هفته را می‌توانی فقط برای خودت نگه داری؟',DAYQ,1,{t:[['me','ساعت','17:30']]}]],
 note:'این راهنمای عمومی است. اگر پوستت ملتهب شد یا مشکل پوستی داری، از پزشک بپرس.',
 tl:()=>['shop','ideas','habits'],on:()=>({sec:['water'],say:['کارت نوشیدن آب']}),
 make:a=>{const any=['شوینده','مرطوب‌کننده','ضدآفتاب','سرم'].some(x=>a(1,x))||a(1,'هیچ‌کدام'),has=x=>!any||a(1,x),ser=a(1,'سرم'),ask=a(2,'باردار یا شیرده')||a(2,'داروی پوستی مصرف می‌کنم'),sen=a(0,'حساس')||a(2,'زود حساسیت می‌دهم'),M=a.days(4,[5]);
  const wash=has('شوینده')?'شوینده‌ی ملایم'+(a(0,'چرب')?' ژلی':a(0,'خشک')?' کرمی':'')+(sen?'، بدون عطر':''):'آب ولرم، بدون مالیدن محکم',moist=a(0,'چرب')||a(0,'مختلط')?'مرطوب‌کننده‌ی سبک':'مرطوب‌کننده',num=L=>L.filter(Boolean).map((x,i)=>fa(i+1)+'. '+x).join('\n');
  const tips=[ser&&ask&&'سرم را تا وقتی از پزشک نپرسیده‌ای کنار بگذار.',sen&&'محصول تازه را یکی‌یکی و اول روی قسمت کوچکی از پوست امتحان کن.',!has('ضدآفتاب')&&'اگر خواستی فقط یک چیز بخری، ضدآفتاب با SPF ۳۰ یا بیشتر.'].filter(Boolean).join('\n');
  const L=[{h:'skinAM',e:'🧴',l:'روتین پوست صبح',c:'care',w:25,n:num([wash,ser&&!ask&&'سرم، طبق برچسب خودش',has('مرطوب‌کننده')&&moist,has('ضدآفتاب')&&'ضدآفتاب'])+(tips?'\n\n'+tips:'')},{h:'skinPM',e:'✨',l:'روتین پوست شب',c:'care',b:40,n:num(['پاک کردن آرایش و ضدآفتاب',wash,has('مرطوب‌کننده')&&moist])}];
  L.push({h:'floss',e:'🦷',l:'مسواک و نخ دندان',c:'care',b:35,n:''});
  L.push({x:1,h:'hair',e:'🫧',l:'مراقبت مو',c:'care',...a.t('me',-30),tg:1,days:[M[0]],n:'ماسک یا نرم‌کننده‌ای که داری، چند دقیقه روی ساقه‌ی مو.'});
  L.push({x:1,h:'bath',e:'🚿',l:'حمام',c:'care',b:150,tg:3,days:[1,3,5],n:''});
  L.push({x:1,h:'nails',e:'💅',l:'رسیدگی به ناخن‌ها',c:'care',...a.t('me',-15),tg:1,days:[M[M.length-1]],n:''});
  L.push({h:'metime',e:'🌸',l:'وقت خودم',c:'fun',...a.t('me'),tg:M.length,days:M,pl:'metime'});return L}},

food:{l:'برنامه‌ی غذای هفته',d:'وعده‌ها، لیست خرید و آشپزی',
 q:[['از برنامه‌ی غذا بیشتر چه می‌خواهی؟',['منظم غذا خوردن','ایده برای آشپزی','سبزی و میوه‌ی بیشتر','خرج کمتر']],['یک روز معمولی، چند وعده و چه ساعتی به تو می‌خورد؟',['۲','۳','۳ و میان‌وعده'],0,{t:[['lunch','ناهار','13:00'],['dinner','شام','20:00']]}],['چه چیزی نمی‌خوری یا نباید بخوری؟',['گوشت','لبنیات','گلوتن','مغزها','محدودیتی ندارم'],1],['بیشتر وقت‌ها چطور آشپزی می‌کنی؟',['کمتر از ۲۰ دقیقه','حدود ۴۰ دقیقه','آخر هفته می‌پزم']],['خرید خانه معمولاً چه روزی راحت‌تر است؟',DAYQ,1,{t:[['shop','ساعت خرید','17:00']]}]],
 note:'این برنامه‌ی عمومی است. اگر بیماری، بارداری یا حساسیت غذایی داری، از پزشک یا متخصص تغذیه بپرس و برچسب مواد غذایی را بخوان.',
 tl:()=>['fill','shop','ideas'],on:()=>({sec:['meal','water'],say:['کارت «غذای امروز»','لیست خرید از روی غذای همان هفته','کارت نوشیدن آب']}),
 make:a=>{const no=(a(2,'گوشت')?'g':'')+(a(2,'لبنیات')?'l':'')+(a(2,'گلوتن')?'t':'')+(a(2,'مغزها')?'n':''),wk=a(3,'آخر هفته می‌پزم'),max=a(3,'کمتر از ۲۰ دقیقه')?1:wk?3:2,veg=a(0,'سبزی و میوه‌ی بیشتر')||a(0,'خرج کمتر'),S=a.days(4,[5]);
  const M=(k,id,e,T,mx)=>({id,e,c:'food',l:FOODL[k],mk:'g'+k,pl:`food:${k}:${no||'x'}:${mx}:${veg?1:0}`,n:wk&&k==='l'?'پخته‌ی آخر هفته را گرم کن.':'',...T});
  const L=[];if(!a(1,'۲'))L.push(M('b','mealB','🍳',{w:60},max));L.push(M('l','mealL','🥗',a.t('lunch'),max),M('d','mealD','🍽️',a.t('dinner'),Math.min(max,2)));
  L.push({...M('s','mealS','🍎',{t:'16:30'},1),...(a(0,'سبزی و میوه‌ی بیشتر')||a.p==='skip'?{}:{x:1})});
  L.push({h:'shop',e:'🛒',l:'خرید هفته',c:'food',...a.t('shop'),tg:S.length,days:S,act:'fill',n:'دکمه‌ی «پر کردن لیست خرید» مواد هفت روز بعد را در لیست می‌گذارد. چیزهایی را که در خانه داری خط بزن.'});
  if(wk)L.push({h:'prep',e:'🍲',l:'آشپزی هفته',c:'food',t:'11:00',tg:1,days:[6],n:'سهم سه روز اول را در یخچال و بقیه را در فریزر بگذار.'});return L}},

voice:{l:'روتین اعتمادبه‌نفس',d:'یک قدم شجاعانه‌ی کوچک، تمرین صدا و نه گفتن',
 q:[['کجا بیشتر خودت را عقب می‌کشی؟',['جمع و مهمانی','سر کار یا کلاس','با خانواده و نزدیکان','با آدم‌های تازه'],1],
  ['این ماه کدام را می‌خواهی راحت‌تر انجام بدهی؟',['نه گفتن','گفتن خواسته‌ام','حرف زدن در جمع','باز کردن سر حرف','قبول کردن تعریف'],1],
  ['قدم روز را چه وقتی برمی‌داری؟',[],0,{t:[['say','قدم روز','w270']]}],['کدام روزها؟',DAYQ,1]],
 note:'اگر ترس از جمع نمی‌گذارد سر کار، کلاس یا دیدار بروی، روان‌شناس کمک می‌کند و درمانش شناخته‌شده است. اگر کسی با حرف زدنت تهدیدت می‌کند، اول امنیت: اورژانس اجتماعی ۱۲۳، مشاوره ۱۴۸۰.',
 tl:()=>['breath','write','habits'],on:()=>({}),
 make:a=>{const D=a.days(3,a.lite?[0,2,4]:WEEKD),new_=a(0,'با آدم‌های تازه')||a(1,'باز کردن سر حرف'),talk=a(1,'حرف زدن در جمع')||a(0,'جمع و مهمانی')||a(0,'سر کار یا کلاس'),say=a(1,'گفتن خواسته‌ام')||a(1,'نه گفتن')||a(0,'با خانواده و نزدیکان');
  let P=[say&&'bsay',talk&&'btalk',new_&&'bopen'].filter(Boolean);if(!P.length)P=['bsay','btalk','bopen'];
  return[{h:'brave',e:'⭐',l:'قدم شجاعانه‌ی امروز',c:'care',...a.t('say'),tg:D.length,days:D,pl:'brave:'+P.join(',')},
   {h:'voicep',e:'🔊',l:'پنج دقیقه تمرین صدا',c:'care',...a.t('say',-30),tg:2,days:[1,3],pl:'voicep',...(talk||a.p==='blank'?{}:{x:1})},
   {h:'nosay',e:'💬',l:'تمرین نه گفتن',c:'care',...a.t('say',-20),tg:2,days:[0,3],pl:'nosay',...(a(1,'نه گفتن')||a.p==='yes'?{}:{x:1})},
   {h:'selfk',e:'🤍',l:'حرف مهربان با خودم',c:'care',b:60,tg:3,days:[0,2,4],pl:'selfk',...(a(1,'قبول کردن تعریف')||a.p==='harsh'?{}:{x:1})},
   {h:'proud',e:'🏆',l:'امروز از پس چه برآمدم؟',c:'night',b:40,pl:'proud'},
   {h:'cweek',e:'📝',l:'مرور شجاعت هفته',c:'night',b:75,tg:1,days:[6],pl:'cweek'}]}},

home:{l:'روتین خانه',d:'یک تکه‌ی کوچک هر روز، یک کار بزرگ هر هفته',
 q:[['کدام بخش خانه بیشتر به هم می‌ریزد؟',['آشپزخانه','لباس‌ها','خرده‌ریزها','حمام و سرویس'],1],['با چه کسی زندگی می‌کنی؟',['تنها','با همسر','با خانواده','با هم‌خانه']],['روزی چند دقیقه می‌توانی بگذاری که آخر شب خسته‌ترت نکند؟',['۱۰','۲۰','۳۰'],0,{t:[['tidy','ساعت مرتب کردن','b210']]}],['برای یک کار بزرگ‌تر، کدام روز هفته جا داری؟',DAYQ,1,{t:[['deep','ساعت کار بزرگ','11:00']]}]],
 tl:()=>['shop','focus','habits'],on:()=>({say:['لیست خرید','تایمر باغ تمرکز']}),
 make:a=>{const Z=[['آشپزخانه','hk'],['لباس‌ها','hl'],['خرده‌ریزها','hs'],['حمام و سرویس','hb']],P=Z.filter(x=>a(0,x[0])),K=(P.length?P:Z).map(x=>x[1]),m=a.full?30:a.lite?10:15,D=a.days(3,[6]),w=a(1,'با همسر')?'یک روز تو، یک روز همسرت.':a(1,'با خانواده')?'هر نفر یک بخش کوچک بردارد.':a(1,'با هم‌خانه')?'بخش‌های مشترک را نوبتی کنید.':'';
  return[{h:'tidy',e:'🧹',l:'مرتب کردن روزانه',c:'home',...a.t('tidy'),tg:6,pl:`tidy:${K.join(',')}:${m}`,n:'تایمر بگذار و وقتی تمام شد، رها کن.'+(w?'\n'+w:'')},{h:'chore',e:'🧽',l:'کار بزرگ هفته',c:'home',...a.t('deep'),tg:D.length,days:D,pl:'hdeep',n:w},{h:'outbag',e:'🎁',l:'یک کیسه برای بخشیدن یا دور ریختن',c:'home',...a.t('deep',60),tg:1,days:[D[0]],n:'پنج چیز که یک سال است استفاده نکرده‌ای.',x:1}]}}};

/* جواب‌ها: آرایه‌ای از متن گزینه‌ها برای هر سؤال؛ ساعت‌ها به شکل «@کلید=21:00» در همان آرایه‌اند */
function rAns(g,ans=[]){const a=(i,o)=>(ans[i]||[]).includes(o),Q=ROUT[g].q;
  a.any=i=>(ans[i]||[]).some(x=>x[0]!=='@');a.days=(i,d)=>{const r=DAYQ.map((x,w)=>a(i,x)?w:-1).filter(w=>w>=0);return r.length?r:d};
  a.t=(k,m=0)=>{for(const x of ans.flat())if(x.startsWith('@'+k+'=')&&isT(x.slice(k.length+2)))return{t:mm2t(toMin(x.slice(k.length+2))+m)};const f=Q.flatMap(q=>q[3]?.t||[]).find(x=>x[0]===k)[2];return f[0]==='b'?{b:+f.slice(1)-m}:f[0]==='w'?{w:+f.slice(1)+m}:{t:mm2t(toMin(f)+m)}};
  const A=ASK[g],z=A.ix.Z,none=!PACE.some(x=>a(z,x));a.p=Object.keys(A.P[1]).find(k=>a(A.ix.P,A.P[1][k]))||'';a.lite=a(z,PACE[0])||(none&&lessTime());a.full=a(z,PACE[2]);
  if(g==='love'){a.two=!a.any(0)||a(0,'همسر یا شریک زندگی');a.ppl=['خانواده','دوستان','آشنا شدن با آدم‌های تازه'].some(x=>a(0,x));
    const K=['خانه','بیرون و کم‌خرج','کار تازه'].filter(x=>a(6,x));a.kinds=a(2,'دور از هم زندگی می‌کنیم')?['دور']:K.length?K:['خانه','بیرون و کم‌خرج']}
  return a}

const rtDoc=()=>docs.get('rt')||{g:{}};
const rKey=x=>x.h||x.id;
const makeRout=(g,ans=[])=>ROUT[g].make(rAns(g,ans)).concat(coreItem(g,ans)).map(x=>({...x,g}));
/* با وقت کم، کارهای اضافه خاموش پیشنهاد می‌شوند */
const lessTime=()=>(ob?.min||settings().min||15)<=5;
const myWake=()=>PK.wake||planTime(today(),'wake','07:30'),myBed=()=>PK.bed||planTime(today(),'sleep23','23:30');
/* pl در برنامه: «کلید|شروع|چند بار در هفته|جای این روز»؛ نوبت اول از متن اول شروع می‌شود */
const plOf=(x,w,from)=>{const D=x.days||ALLD,w0=wdOf(from);return`${x.pl}|${from}|${D.length}|${D.indexOf(w)-D.filter(d=>d<w0).length}`};
const planRow=(x,w,t,from)=>({id:'g-'+rKey(x),t,e:x.e,l:x.l,c:x.c,h:x.h||'',n:x.n||'',...(x.mk?{mk:x.mk}:{}),...(x.pl?{pl:plOf(x,w,from||today())}:{}),...(x.act?{act:x.act}:{})});
const rtEntry=(g,L,ans)=>{const ids=L.map(rKey),o=rtDoc().g[g];return{ids,all:[...new Set((o?.all||[]).concat(ids))],ans:ans||[],at:today(),from:rtFrom(g),v:2}};
const rtFrom=g=>{const o=rtDoc().g[g];return o?.v>1&&o.from||today()};

/* ---------- روشن شدن بخش‌های هر هدف ---------- */
const IDEA_E={'خانه':'🏠','بیرون و کم‌خرج':'🧺','کار تازه':'🎨','دور':'📱'};
/* ans نباشد، یعنی هدف انتخاب شده ولی هنوز به سؤال‌ها جواب نداده */
function goalOn(g,ans){if(!ROUT[g])return;const o=ROUT[g].on(rAns(g,ans||[])),st=settings(),T=trackers(),add=(o.track||[]).map(k=>TRACKERS.find(x=>x.k===k)).filter(x=>x&&!T.some(y=>y.k===x.k));
  /* رابطه‌ی خانواده و دوستان بخش دونفره لازم ندارد، مگر کاربر از قبل از آن استفاده کرده باشد */const hide=ans&&!bucket().some(x=>x.c==='love')&&o.hide||[];
  setSettings({offSec:[...new Set((st.offSec||[]).filter(k=>!(o.sec||[]).includes(k)).concat(hide))],gon:[...new Set((st.gon||[]).concat(g))],...(add.length?{track:T.concat(add)}:{})});
  if(o.ideas&&ans){const B=bucket();if(!B.some(x=>x.c==='love'))saveBucket(DATES.filter(x=>o.ideas.includes(x[0])).slice(0,5).map((x,i)=>({id:uidNew()+i,e:IDEA_E[x[0]],t:x[1],note:x[2],created:Date.now(),done:false,at:null,wk:null,c:'love'})).concat(B))}}
/* هدف‌هایی که بخش‌هایشان هنوز روشن نشده؛ فقط یک بار، تا خاموش کردن دستی کاربر بماند */
const syncGoals=()=>myGoals().filter(g=>!(settings().gon||[]).includes(g)).forEach(g=>goalOn(g));
/* مواد غذای هفت روز بعد را به لیست خرید اضافه می‌کند */
function fillShop(){const S=shopDoc(),have=new Set(S.items.filter(x=>!x.done).map(x=>norm(x.t))),add=[];
  for(let i=0;i<7;i++)planFor(shift(today(),i)).forEach(x=>{if(x.mk?.[0]!=='g')return;const m=/^مواد: (.+)$/m.exec(x.n||'');if(m)m[1].split('، ').forEach(t=>{if(!have.has(norm(t))){have.add(norm(t));add.push(t)}})});
  if(add.length){S.items=add.map((t,i)=>({id:uidNew()+i,t,done:false})).concat(S.items);put('shop',S)}goTab('shop');toast(add.length?`${fa(add.length)} قلم به لیست خرید اضافه شد.`:'همه‌ی مواد این هفته در لیست هست.')}

/* روتین قبلی همان هدف را با روتین تازه عوض می‌کند؛ بقیه‌ی برنامه و عادت‌ها دست نمی‌خورند */
function applyRout(g,L,ans){const from=rtFrom(g),was=new Set(rtDoc().g[g]?.ids||[]),now=new Set(L.map(rKey)),wake=myWake(),bed=myBed(),gone=h=>was.has(h)||now.has(h);
  const ok=editTpl(ALLD,(P,w)=>P.filter(x=>!(x.id.startsWith('g-')&&gone(x.id.slice(2)))).concat(L.filter(x=>!x.days||x.days.includes(w)).map(x=>planRow(x,w,libTime(x,wake,bed),from))));
  const cats=JSON.parse(JSON.stringify(routines())).map(c=>[c[0],c[1],c[2].filter(i=>!gone(i[0]))]);
  L.filter(x=>x.h).forEach(x=>{let c=cats.find(z=>z[0]===x.c);if(!c)cats.push(c=[x.c,CATE[x.c],[]]);c[2].push([x.h,x.e,x.l,x.tg||7])});
  const ord=Object.keys(CATE);cats.sort((a,b)=>ord.indexOf(a[0])-ord.indexOf(b[0]));
  putRout(cats.filter(c=>c[2].length));put('rt',{g:{...rtDoc().g,[g]:rtEntry(g,L,ans)}});
  const m=L.find(x=>x.min);if(m)setSettings({focusMin:m.min});goalOn(g,ans||[]);
  return ok}

/* ---------- صفحه‌ی ساخت روتین ---------- */
const qOn=(s,i)=>{const f=ROUT[s.g].q[i][3]?.if;return!f||!!f(rAns(s.g,s.ans))};
const qMove=(s,d)=>{const O=ROUT[s.g].ord;let p=O.indexOf(s.qi)+d;while(O[p]!==undefined&&!qOn(s,O[p]))p+=d;return O[p]??-1};
/* جواب قبلی فقط وقتی می‌ماند که هنوز جزو گزینه‌ها باشد */
function openRout(g,queue=[]){if(LEGACY)return legacyMsg();const old=rtDoc().g[g]?.ans||[];
  sheet={kind:'rout',g,qi:ROUT[g].ord[0],cr:'',open:-1,more:-1,ans:ROUT[g].q.map(([,o],i)=>(old[i]||[]).filter(v=>o.includes(v)||v[0]==='@')),L:null,off:new Set(),queue};routStep()}
function routStep(){const s=sheet,R=ROUT[s.g],top=t=>`<div class="top"><h1 style="margin:0">${goalOf(s.g).e} ${t}</h1><button class="x" data-cx="rclose" aria-label="بستن">×</button></div>`;
  if(s.L)return openSheet(propPage(s,top));
  const[q,opts,multi,X]=R.q[s.qi],a=s.ans[s.qi],vis=R.ord.filter(i=>qOn(s,i)),at=vis.indexOf(s.qi);
  openSheet(`<div class="wrap">${top(R.l)}<div class="obd" style="margin:16px 0 18px">${vis.map(i=>`<i class="${vis.indexOf(i)<=at?'on':''}"></i>`).join('')}</div><h2 class="rq">${q}</h2><p class="note" style="margin:0 0 12px">${X?.why||''}${multi?' می‌توانی چند مورد را انتخاب کنی.':''}</p>
   <div>${opts.map((o,i)=>`<button class="opt ${a.includes(o)?'on':''}" data-cx="ropt|${i}" aria-pressed="${a.includes(o)}">${o}</button>`).join('')}</div></div>
   <div class="save"><div>${at?'<button class="btn" data-cx="rprev">قبلی</button>':''}<button class="pri" data-cx="rnext">${R.q[qMove(s,1)]?'بعدی':'دیدن پیشنهاد'}</button></div></div>`)}
const NONE=new Set(['هیچ‌کدام','محدودیتی ندارم','نه']);
const routEnd=()=>{const q=sheet.queue;if(q.length)return openRout(q[0],q.slice(1));closeSheet();if(tourDue){tourDue=false;show('today');setTimeout(tour,350)}else refresh()};
Object.assign(CX,{
 rout:g=>openRout(g),rclose:()=>routEnd(),go:k=>{if(GO[k])GO[k][2]()},
 /* تک‌انتخابی با یک لمس جلو می‌رود */
 ropt:i=>{const s=sheet,qi=s.qi,[,opts,multi]=ROUT[s.g].q[qi],o=opts[+i],T=s.ans[qi].filter(x=>x[0]==='@'),a=s.ans[qi].filter(x=>x[0]!=='@');s.ans[qi]=(!multi?[o]:a.includes(o)?a.filter(x=>x!==o):NONE.has(o)?[o]:a.filter(x=>!NONE.has(x)).concat(o)).concat(T);
  $('sheet').querySelectorAll('.opt').forEach((b,j)=>{const on=s.ans[qi].includes(opts[j]);b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});
  if(!multi){clearTimeout(s.tm);s.tm=setTimeout(()=>{if(sheet===s&&s.qi===qi&&!s.L)CX.rnext()},260)}},
 rprev:()=>{clearTimeout(sheet.tm);sheet.qi=qMove(sheet,-1);routStep()},
 rnext:()=>{const s=sheet,n=qMove(s,1);clearTimeout(s.tm);if(ROUT[s.g].q[n])s.qi=n;else Object.assign(s,propose(s.g,s.ans),{open:-1});routStep()},
 rback:()=>{sheet.L=null;sheet.qi=ROUT[sheet.g].ord[0];routStep()},
 roff:i=>{const s=sheet;i=+i;s.off.has(i)?s.off.delete(i):s.off.add(i);keepY(routStep)},
 rday:i=>{sheet.open=sheet.open===+i?-1:+i;keepY(routStep)},
 rdw:(i,w)=>{const x=sheet.L[+i],D=x.days||ALLD,n=ALLD.filter(d=>D.includes(d)!==(d===+w));if(!n.length)return toast('دست‌کم یک روز بماند. اگر نمی‌خواهی‌اش، تیکش را بردار.');x.days=n;x.tg=n.length;x.ed=1;keepY(routStep)},
 rsave:()=>{const s=sheet,on=s.L.filter((_,i)=>!s.off.has(i));if(!on.length)return;const was=rtDoc().g[s.g]?.ed||{},ed={...was},no=s.L.filter((_,i)=>s.off.has(i)).map(rKey);s.L.forEach(x=>{const k=rKey(x);if(x.et||x.ed)ed[k]={...was[k],...(x.et?{t:x.t}:{}),...(x.ed?{days:x.days}:{})}});
  const L=on.map(({fix,et,ed,...x})=>({...x,...(x.days?.length===7?{days:undefined,tg:7}:{})}));if(applyRout(s.g,L,s.ans)){const r=rtDoc();put('rt',{g:{...r.g,[s.g]:{...r.g[s.g],ed,no}}});if(!tourDue)toast(`«${ROUT[s.g].l}» به برنامه‌ات اضافه شد.`)}if(s.cr&&!crDoc(s.cr))startCourse(s.cr,s.g);routEnd()}});
let tourDue=false;
$('sheet').addEventListener('change',ev=>{const i=ev.target.dataset?.rt;if(sheet?.kind==='rout'&&i!==undefined&&ev.target.value){const x=sheet.L[+i];x.t=ev.target.value;x.et=1}});

/* ---------- کارت هر هدف در «امروز» ---------- */
const goalTools=g=>ROUT[g].tl(rAns(g,rtDoc().g[g]?.ans||[])).map(k=>`<button data-cx="go|${k}">${GO[k][0]} ${GO[k][1]}</button>`).join('');
function goalCard(g,k,plan,isOn,op){const x=goalOf(g),r=rtDoc().g[g];if(!x||!ROUT[g])return'';const ids=new Set((r?.ids||[]).map(i=>'g-'+i)),L=plan.filter(i=>ids.has(i.id)),hm=new Date().toTimeString().slice(0,5),next=k===today()&&L.find(i=>!isOn(i)&&i.t>=hm)||L.find(i=>!isOn(i));
  const pr=r&&myProf(g),pc=paidFor(g,pr),own=pc&&crDoc(pc.id);
  const sub=!r?'روتینش را هنوز نساخته‌ای':!L.length?'امروز کاری ندارد':next?`${faT(next.t)} · ${esc(fill(next.l,k))}`:'کارهای امروز تمام شد';
  return acc('goal-'+g,'sec-goal','#7c3aed',`${x.e} ${x.l}`,sub,`<div>${L.length?`<ul class="tl gtl">${L.map(i=>{const on=isOn(i);return`<li class="it ${on?'done':''}" style="--c:${(CAT[i.c]||CAT.rest)[1]}"><span class="tm">${faT(i.t)}</span><span class="em">${i.e}</span><button class="lb" data-edit="${i.id}">${esc(fill(i.l,k))}${i.n?' <i class="inf">ⓘ</i>':''}</button><button class="ck ${on?'on':''}" data-ck="${i.id}" aria-label="${esc(fill(i.l,k))} انجام شد" aria-pressed="${on}">${on?'✓':''}</button></li>`}).join('')}</ul>`:''}
   ${g==='love'&&loveOn()?loveLine():''}<div class="quick gtools">${goalTools(g)}</div>${pr?`<p class="note" style="margin:12px 0 0">الگوی تو: ${pr.n}</p>`:''}${pc&&!own?`<button class="btn full" style="margin-top:12px" data-cx="course|${pc.id}">🎓 دوره‌ی پیشنهادی: ${pc.title}</button>`:''}${!pr?`<button class="pri" style="width:100%;margin-top:12px" data-cx="rout|${g}">${r?'چند سؤال تازه، برنامه‌ی دقیق‌تر':'شروع با چند سؤال'}</button>`:`<button class="btn full" data-cx="goal|${g}" style="margin-top:12px">گیاه و تنظیم روتین</button>`}</div>`,op)}
/* رابطه در یک خط: مرحله، خاطره‌ها و ایده‌ها */
const loveLine=()=>{const s=loveStage();return`<p class="note">${s.e} مرحله‌ی رابطه: ${s.n} · ${fa(loveDoc().mem.length)} خاطره · ${fa(bucket().filter(x=>x.c==='love'&&!bDone(x)).length)} ایده‌ی دونفره</p>`};
/* بالای «امروز»: یک کارت برای هر هدف و دکمه‌ی هدف تازه */
const goalCards=(k,plan,isOn)=>{const hm=new Date().toTimeString().slice(0,5),busy=g=>{const ids=new Set((rtDoc().g[g]?.ids||[]).map(i=>'g-'+i));return plan.some(i=>ids.has(i.id)&&!isOn(i))},f=myGoals().find(busy);return myGoals().map(g=>goalCard(g,k,plan,isOn,g===f)).join('')+`<button class="btn full gadd" data-cx="goals">${myGoals().length<3?'➕ هدف تازه':'✏️ تغییر هدف‌ها'}</button>`};
