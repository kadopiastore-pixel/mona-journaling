/* هسته: ثابت‌ها، تاریخ، ذخیره‌سازی. محتوای برنامه‌ی هر کاربر (عادت‌ها، برنامه‌ی هفته، یادآورها) در سند «pack» است، نه در کد. */
const CAT={morning:["صبح","#f59e0b"],supp:["مکمل‌ها","#06b6d4"],food:["تغذیه","#65a30d"],care:["مراقبت از خود","#ec4899"],work:["کار","#6366f1"],home:["خانه","#14b8a6"],chakra:["چاکرا","#a855f7"],sport:["ورزش","#ef4444"],fun:["تفریح","#f97316"],rest:["استراحت","#a8a29e"],night:["شب","#64748b"],love:["لاوتایم","#e11d48"]};
const MEALPRE={b:'🍳 صبحانه‌ی اول',o:'🥣 صبحانه‌ی دوم',s:'🥕 میان‌وعده',ck:'🍲 آشپزی ناهار',l:'🥗 خوردن ناهار',a:'🍌 عصرانه',p:'🥤 بعد از ورزش',d:'🍽️ شام',cd:'👩‍🍳 آشپزی شام',th:'🧊'};
const weekAB=k=>((Math.floor((dateOf(k)-WEEK0)/6048e5)%2)+2)%2;
function mealItem(x,k){const m=MW&&MW[weekAB(k)]?.[wdOf(k)]?.[x.mk];/* روز ذخیره‌شده بدون فایل برنامه هم غذایش را نشان می‌دهد */if(!m)return x.l?x:null;
  return{...x,l:(x.mk==='th'?m[0]:x.lbase+': '+m[0]),n:(m[1]||'')+(x.tail?'\n'+x.tail:'')}}
const CHAKRA=[ /* شنبه … جمعه */
 {e:'🧡',n:'خاجی',el:'آب · چشایی · انگشت حلقه',sc:'صندل، یاسمن، رازیانه',st:'اوپال آتشین، توپاز، کهربا',cn:'نارنجی',col:'#f97316',m:'VAM (وَم)',sl:'من احساس می‌کنم',a:'کبری، گربه، سگ، کشش پشت نشسته، پروانه‌ی خوابیده، قورباغه',d:'میوه و سبزی نارنجی · حمام گرم · موسیقی شاد و رقص · یوگای ملایم',f:'پرتقال، هویج، کدو حلوایی',h:'تمام آرزوها و هدف‌های خود را به سمت نور می‌سپارم. هر ترس و فکر منفی را که مانع آرامش و تعادل من شده رها می‌کنم.',s:'من شاد و سرزنده هستم. · من سرشار از خلاقیت هستم. · همیشه راهکارهای خلاقانه به ذهنم می‌رسد.'},
 {e:'💜',n:'تاج',el:'هستی محض',sc:'لوتوس، مر، جوز هندی',st:'کوارتز، آمتیست',cn:'بنفش',col:'#9333ea',m:'AUNG (آنگ)',sl:'من می‌فهمم',a:'حالت‌های معکوس یوگا + مدیتیشن سکوت + تنفس آگاهانه',d:'مدیتیشن سکوت · تنفس آگاهانه · مطالعه · دیدن زیبایی در همه‌چیز',f:'انگور سیاه، بادمجان، کلم قرمز',h:'به نور اجازه می‌دهم هر مانعی را که مرا از حکمت و راهنمایی دور کرده پاک کند. از ترس گوش دادن به نفس برتر خود رها می‌شوم.',s:'همه چیز خوب است. · احساس می‌کنم به کیهان متصل هستم. · از راهنمایی‌های کائنات سپاسگزارم.'},
 {e:'💚',n:'قلب',el:'هوا · انگشت اشاره',sc:'یاس، سنبل، رز',st:'کوارتز صورتی، عقیق سبز، زمرد',cn:'سبز',col:'#16a34a',m:'YAM (یَم)',sl:'من عاشق هستم',a:'مدیتیشن: یک دست روی سینه، یک دست روی پای چپ + تکرار مانترا در ذهن',d:'پیاده‌روی در فضای سبز · چای سبز · سبزی برگ‌دار · یک کار خیر کوچک',f:'اسفناج، کاهو، کیوی، چای سبز',h:'تمام ترس‌ها و نگرانی‌ها درباره‌ی دادن و دریافت عشق را رها می‌کنم (دست راست روی قلب). قلبی پر از عشق دارم.',s:'انرژی چاکرای قلبم هر لحظه در من جاری است. · همدلی و مهربانی را دوست دارم. · نور سبز عشق همه‌ی قلبم را در بر می‌گیرد.'},
 {e:'💙',n:'گلو',el:'صدا · شنوایی · انگشت وسط',sc:'کندر، بابونه، میخک',st:'یاقوت آبی، عقیق آبی، فیروزه',cn:'آبی',col:'#2563eb',m:'HAM (هَم)',sl:'من صحبت می‌کنم',a:'سگ رو به بالا، ماهی، درخت، شمع، پل، کودک، گاوآهن',d:'نگاه به آسمان آبی · آواز خواندن · نوشتن حرف‌های ناگفته · شفاف و با اعتمادبه‌نفس حرف زدن',f:'بلوبری، آب و دمنوش بابونه',h:'ترس‌هایی را که مانع بیان حقیقتم می‌شوند رها می‌کنم و اجازه می‌دهم حقیقتِ همراه با محبت از طریق من سخن بگوید.',s:'من صادق هستم. · من واقعیت را می‌گویم. · با صداقت صحبت می‌کنم و صادقانه زندگی می‌کنم.'},
 {e:'🔮',n:'چشم سوم',el:'روشن‌بینی و درک',sc:'صندل، بادیان رومی، رزماری',st:'آمتیست، لاجورد، چشم ببر',cn:'نیلی',col:'#4f46e5',m:'SHAUM (شام)',sl:'من می‌بینم',a:'تفکر و مدیتیشن',d:'نوشتن رویاها و اهداف · تماشای آسمان پرستاره · موسیقی سمفونی (باخ) · آینده‌نگری',f:'بلوبری، آلو سیاه، انگور',h:'ترس‌هایم از دیدن گذشته، حال و آینده را رها می‌کنم. چشم من با عشق روشن می‌شود.',s:'با دیدن رنگ نیلی سرشار از انرژی می‌شوم. · هر روز قدرتمندتر در مسیر کمال قدم برمی‌دارم. · همه‌ی مطالب را به‌آسانی حفظ می‌کنم.'},
 {e:'💛',n:'خورشیدی',el:'آتش · بینایی · انگشت شست',sc:'میخک، صندل، زعفران، رزماری',st:'یاقوت زرد، عقیق زرد، سیترین',cn:'زرد',col:'#eab308',m:'RAM (رَم)',sl:'من انجام می‌دهم',a:'کمان، کشش پشت نشسته، قایق، قهرمان ۱ و ۲، نیم‌چرخ',d:'میوه و سبزی زرد · کم‌خوری و قناعت · پیاده‌روی سریع · لباس زرد',f:'فلفل زرد، لپه، زردآلو، موز',h:'ترس‌ها و موقعیت‌هایی را که با قدرت مرا کنترل می‌کنند رها می‌کنم. قدرت خود را در دست دارم و در خدمت نور و عشق به کار می‌برم.',s:'من قوی و مطمئن هستم. · قدرت درونم را می‌شناسم. · بدون زحمت به اهدافم می‌رسم.'},
 {e:'❤️',n:'ریشه',el:'زمین · بویایی · انگشت کوچک',sc:'سدر، میخک، مریم گلی',st:'یاقوت سرخ، جاسپر قرمز',cn:'قرمز',col:'#dc2626',m:'LAM (لَم)',sl:'من هستم',a:'مالاسانا (چمباتمه)، زانو به سینه، سر تا زانو، لوتوس، قایق، شاوآسانا',d:'پابرهنه روی چمن یا خاک · میوه‌ی قرمز · تماشای طلوع یا غروب · زنجبیل در دمنوش',f:'سیب سرخ، انار، توت‌فرنگی، فلفل قرمز',h:'ترس‌ها و دغدغه‌های پول، شغل و امنیت را رها می‌کنم. از همه‌ی نیازها محافظت می‌شوم و پر از فراوانی‌ام.',s:'من در خاک ریشه دارم. · پاهایم محکم و استوارند. · در تصمیم‌گیری فوق‌العاده قدرتمندم.'}];
/* موارد خودکار: توضیح اینکه از کجا تیک می‌خورند */
const AUTO={yar:"وقتی یکی از برنامه‌های دونفره انجام‌شده علامت بخورد",water8:"وقتی ۸ لیوان آب ثبت شود",tasks3:"وقتی هر سه کار مهم روز انجام شوند",wake:"بر اساس ساعت بیداری که در بخش خواب ثبت می‌کنی",sleep23:"بر اساس ساعت خوابی که صبح روز بعد ثبت می‌کنی"};
const HARD=new Set(["water8","tasks3"]); /* فقط خودکار؛ دستی تیک نمی‌خورند */
const WD=["شنبه","یکشنبه","دوشنبه","سه‌شنبه","چهارشنبه","پنج‌شنبه","جمعه"];
const EMOJIS=["☀️","🛏️","🧊","🍯","🪥","💊","🧘‍♀️","✨","🧴","🚶‍♀️","🚿","🍳","🧹","💻","🍲","🥗","😌","🎁","🍎","🏋️‍♀️","🎉","🛍️","🍽️","🎬","🎞️","📺","📖","📝","🌙","🤍","📵","🛌","😴","☕","📞","👭","🎨","🧠","⚡","🐟","🩸","🛒","🧾","💅","💞","🎭","🍷","🌕","💌","🍿","🥡","🎒"];

/* ---------- حال (مثل Daylio) ---------- */
const LM=['💔','😕','😐','🙂','🥰'];
const MOODS=[null,["خیلی بد","--m1","😣"],["بد","--m2","🙁"],["معمولی","--m3","😐"],["خوب","--m4","😊"],["عالی","--m5","😁"]];
/* ---------- کیفیت خواب ---------- */
const SLEEPQ=[null,["خیلی بد","😫"],["بد","🥱"],["معمولی","😪"],["خوب","😌"],["عالی","😴"]];
const SFACT=[["deep","😌 عمیق و بی‌وقفه"],["dream","🌈 خواب خوب دیدم"],["wakeup","🌙 چند بار بیدار شدم"],["latesleep","⏰ دیر خوابم برد"],["phone","📱 گوشی قبل از خواب"],["caffeine","☕ چای یا قهوه‌ی دیروقت"],["latefood","🍽️ شام دیروقت"],["worry","😟 فکر و نگرانی"],["nightmare","💭 خواب آشفته"],["noise","🔊 سروصدا یا نور"],["pain","🤒 درد یا ناخوشی"]];
const SFACT_POS=new Set(["deep","dream"]);
let NEG=[["procrast","😶‍🌫️ اهمال‌کاری"],["insta","📱 اینستاگرام زیاد"],["game","🎮 بازی زیاد"],["junk","🍟 فست‌فود یا شیرینی زیاد"]];
let OTHER=[["friends","👭 دوستان"],["family","👨‍👩‍👧 خانواده"],["book","📖 کتاب"],["shopping","🛍️ خرید"],["nature","🌳 طبیعت"]];
const DERIVED={sleepgood:"😴 خواب خوب",sleepbad:"🥱 خواب بد",badsleep:"🥱 خواب بد"};
const NEGSET=new Set(["procrast","insta","game","junk","sleepbad","badsleep"]);

/* ---------- بسته‌ی برنامه (pack): همه‌ی محتوای مخصوص هر کاربر ---------- */
let PK={},AM=AM0,PM=PM0,DEF_ROUT=[],WEEKLY=[],TARGET={},DOCS=[],CHORE=[],MONTHLY=[],MW=null,PLATE='',SPECIAL={},M369=null,SUPP_ALT=null,REMIND=[],WEEK0=new Date(2026,10,21),LEGACY=false;
function loadPack(){const p=docs.get('pack')||{};PK=p;const arr=(x,d)=>Array.isArray(x)&&x.length?x:d;
  AM=arr(p.AM,AM0);PM=arr(p.PM,PM0);DEF_ROUT=arr(p.routines,BASIC_ROUT);WEEKLY=arr(p.weekly,[]);TARGET=p.target||{};DOCS=arr(p.docs,[]);CHORE=arr(p.chore,[]);MONTHLY=arr(p.monthly,[]);
  MW=p.meals||null;PLATE=p.plate||'';SPECIAL=p.special||{};M369=p.m369||null;SUPP_ALT=p.suppAlt||null;REMIND=arr(p.remind,BASIC_REMIND);WEEK0=p.week0?dateOf(p.week0):new Date(2026,10,21);
  packCourses();NEG=arr(p.neg,NEG);OTHER=arr(p.other,OTHER);
  /* داده‌ی نسخه‌های قبلی (پیش از ۱.۱) که هنوز فایل برنامه‌اش وارد نشده */
  LEGACY=!docs.has('pack')&&!!((docs.get('settings')||{}).tplVer||(docs.get('settings')||{}).monaSeed||[...docs.keys()].some(k=>/^(d-|en-)/.test(k)))}

/* دکمه‌های صفحه‌های تازه: data-cx="کار|ورودی" */
const CX={};
const START=new Date(2026,10,20);
const $=id=>document.getElementById(id);
const NATIVE=window.Android||null; /* داخل اپ اندروید (APK) */
const fa=n=>Number(n).toLocaleString('fa-IR');
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const keyOf=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const dateOf=k=>{const[a,b,c]=k.split('-').map(Number);return new Date(a,b-1,c)};
const today=()=>keyOf(new Date());
const shift=(k,n)=>{const d=dateOf(k);d.setDate(d.getDate()+n);return keyOf(d)};
const fmt=(k,o)=>{try{return dateOf(k).toLocaleDateString('fa-IR-u-ca-persian',o)}catch(e){return k}};
const PF=new Intl.DateTimeFormat('fa-IR-u-ca-persian-nu-latn',{year:'numeric',month:'numeric',day:'numeric'});
const pparts=d=>{const o={};PF.formatToParts(d).forEach(p=>{if(p.type!=='literal')o[p.type]=+p.value});return o};
const timeOf=ts=>new Date(ts).toLocaleTimeString('fa-IR',{hour:'2-digit',minute:'2-digit'});
const faT=t=>t.replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d]);
const wdOf=k=>(dateOf(k).getDay()+1)%7;
const weekStartOf=k=>shift(k,-wdOf(k));
const dayIdx=k=>{const n=Math.round((dateOf(k)-START)/864e5);return((n%30)+30)%30};
/* آیکون‌های رنگی Fluent Emoji (Microsoft، مجوز MIT) به‌جای ایموجی‌های گوشی */
const EJ=["1f46d","1f468-200d-1f469-200d-1f467","1f5e3","1f3c3","1f938","270d","0030-20e3","0031-20e3","0032-20e3","0033-20e3","0034-20e3","0035-20e3","0036-20e3","0037-20e3","0038-20e3","0039-20e3","00a9","00ae","1f004","1f0cf","1f170","1f171","1f17e","1f17f","1f18e","1f191","1f192","1f193","1f194","1f195","1f196","1f197","1f198","1f199","1f19a","1f201","1f202","1f21a","1f22f","1f232","1f233","1f234","1f235","1f236","1f237","1f238","1f239","1f23a","1f250","1f251","1f300","1f301","1f302","1f303","1f304","1f305","1f306","1f307","1f308","1f309","1f30a","1f30b","1f30c","1f30d","1f30e","1f30f","1f310","1f311","1f312","1f313","1f314","1f315","1f316","1f317","1f318","1f319","1f31a","1f31b","1f31c","1f31d","1f31e","1f31f","1f320","1f321","1f324","1f325","1f326","1f327","1f328","1f329","1f32a","1f32b","1f32c","1f32d","1f32e","1f32f","1f330","1f331","1f332","1f333","1f334","1f335","1f336","1f337","1f338","1f339","1f33a","1f33b","1f33c","1f33d","1f33e","1f33f","1f340","1f341","1f342","1f343","1f344","1f344-200d-1f7eb","1f345","1f346","1f347","1f348","1f349","1f34a","1f34b","1f34b-200d-1f7e9","1f34c","1f34d","1f34e","1f34f","1f350","1f351","1f352","1f353","1f354","1f355","1f356","1f357","1f358","1f359","1f35a","1f35b","1f35c","1f35d","1f35e","1f35f","1f360","1f361","1f362","1f363","1f364","1f365","1f366","1f367","1f368","1f369","1f36a","1f36b","1f36c","1f36d","1f36e","1f36f","1f370","1f371","1f372","1f373","1f374","1f375","1f376","1f377","1f378","1f379","1f37a","1f37b","1f37c","1f37d","1f37e","1f37f","1f380","1f381","1f382","1f383","1f384","1f386","1f387","1f388","1f389","1f38a","1f38b","1f38d","1f38e","1f38f","1f390","1f391","1f392","1f393","1f396","1f397","1f399","1f39a","1f39b","1f39e","1f39f","1f3a0","1f3a1","1f3a2","1f3a3","1f3a4","1f3a5","1f3a6","1f3a7","1f3a8","1f3a9","1f3aa","1f3ab","1f3ac","1f3ad","1f3ae","1f3af","1f3b0","1f3b1","1f3b2","1f3b3","1f3b4","1f3b5","1f3b6","1f3b7","1f3b8","1f3b9","1f3ba","1f3bb","1f3bc","1f3bd","1f3be","1f3bf","1f3c0","1f3c5","1f3c6","1f3c8","1f3c9","1f3cb","1f3cd","1f3ce","1f3cf","1f3d0","1f3d1","1f3d2","1f3d3","1f3d4","1f3d5","1f3d6","1f3d7","1f3d8","1f3d9","1f3da","1f3db","1f3dc","1f3dd","1f3de","1f3df","1f3e0","1f3e1","1f3e2","1f3e3","1f3e4","1f3e5","1f3e6","1f3e7","1f3e8","1f3e9","1f3ea","1f3eb","1f3ec","1f3ed","1f3ee","1f3ef","1f3f0","1f3f5","1f3f7","1f3f8","1f3f9","1f3fa","1f400","1f401","1f402","1f403","1f404","1f405","1f406","1f407","1f408","1f408-200d-2b1b","1f409","1f40a","1f40b","1f40c","1f40d","1f40e","1f40f","1f410","1f411","1f412","1f413","1f414","1f415","1f415-200d-1f9ba","1f416","1f417","1f418","1f419","1f41a","1f41b","1f41c","1f41d","1f41e","1f41f","1f420","1f421","1f422","1f423","1f424","1f425","1f426","1f427","1f428","1f429","1f42a","1f42b","1f42c","1f42d","1f42e","1f42f","1f430","1f431","1f432","1f433","1f434","1f435","1f436","1f437","1f438","1f439","1f43a","1f43b","1f43b-200d-2744","1f43c","1f43d","1f43e","1f43f","1f441-200d-1f5e8","1f44c","1f451","1f452","1f453","1f454","1f455","1f456","1f457","1f458","1f459","1f45a","1f45b","1f45c","1f45d","1f45e","1f45f","1f460","1f461","1f462","1f467","1f468","1f469","1f469-200d-1f373","1f475","1f479","1f47a","1f47b","1f47d","1f47e","1f47f","1f480","1f484","1f485","1f488","1f489","1f48a","1f48b","1f48c","1f48d","1f48e","1f490","1f492","1f493","1f494","1f495","1f496","1f497","1f498","1f499","1f49a","1f49b","1f49c","1f49d","1f49e","1f49f","1f4a0","1f4a1","1f4a2","1f4a3","1f4a4","1f4a5","1f4a6","1f4a7","1f4a8","1f4a9","1f4ab","1f4ac","1f4ad","1f4ae","1f4af","1f4b0","1f4b1","1f4b2","1f4b3","1f4b4","1f4b5","1f4b6","1f4b7","1f4b8","1f4b9","1f4ba","1f4bb","1f4bc","1f4bd","1f4be","1f4bf","1f4c0","1f4c1","1f4c2","1f4c3","1f4c4","1f4c5","1f4c6","1f4c7","1f4c8","1f4c9","1f4ca","1f4cb","1f4cc","1f4cd","1f4ce","1f4cf","1f4d0","1f4d1","1f4d2","1f4d3","1f4d4","1f4d5","1f4d6","1f4d7","1f4d8","1f4d9","1f4da","1f4db","1f4dc","1f4dd","1f4de","1f4df","1f4e0","1f4e1","1f4e2","1f4e3","1f4e4","1f4e5","1f4e6","1f4e7","1f4e8","1f4e9","1f4ea","1f4eb","1f4ec","1f4ed","1f4ee","1f4ef","1f4f0","1f4f1","1f4f2","1f4f3","1f4f4","1f4f5","1f4f6","1f4f7","1f4f8","1f4f9","1f4fa","1f4fb","1f4fc","1f4fd","1f4ff","1f500","1f501","1f502","1f503","1f504","1f505","1f506","1f507","1f508","1f509","1f50a","1f50b","1f50c","1f50d","1f50e","1f50f","1f510","1f511","1f512","1f513","1f514","1f515","1f516","1f517","1f518","1f519","1f51a","1f51b","1f51c","1f51d","1f51e","1f51f","1f520","1f521","1f522","1f523","1f524","1f525","1f526","1f527","1f528","1f529","1f52a","1f52b","1f52c","1f52d","1f52e","1f52f","1f530","1f531","1f532","1f533","1f534","1f535","1f536","1f537","1f538","1f539","1f53b","1f53c","1f53d","1f549","1f54a","1f54b","1f54c","1f54d","1f54e","1f550","1f551","1f552","1f553","1f554","1f555","1f556","1f557","1f558","1f559","1f55a","1f55b","1f55c","1f55d","1f55e","1f55f","1f560","1f561","1f562","1f563","1f564","1f565","1f566","1f567","1f56f","1f570","1f573","1f576","1f577","1f578","1f579","1f587","1f58a","1f58b","1f58c","1f58d","1f5a4","1f5a5","1f5a8","1f5b1","1f5b2","1f5bc","1f5c2","1f5c3","1f5c4","1f5d1","1f5d2","1f5d3","1f5dc","1f5dd","1f5de","1f5e1","1f5e8","1f5ef","1f5f3","1f5fa","1f5fb","1f5fc","1f5fd","1f5fe","1f5ff","1f600","1f601","1f602","1f603","1f604","1f605","1f606","1f607","1f608","1f609","1f60a","1f60b","1f60c","1f60d","1f60e","1f60f","1f610","1f611","1f612","1f613","1f614","1f615","1f616","1f617","1f618","1f619","1f61a","1f61b","1f61c","1f61d","1f61e","1f61f","1f620","1f622","1f623","1f624","1f625","1f626","1f627","1f628","1f629","1f62a","1f62b","1f62c","1f62d","1f62e","1f62e-200d-1f4a8","1f62f","1f630","1f631","1f632","1f633","1f634","1f635-200d-1f4ab","1f636","1f636-200d-1f32b","1f637","1f638","1f639","1f63a","1f63b","1f63c","1f63d","1f63e","1f63f","1f640","1f641","1f642","1f642-200d-2194","1f642-200d-2195","1f643","1f644","1f648","1f649","1f64a","1f64f","1f680","1f681","1f682","1f683","1f684","1f685","1f686","1f687","1f688","1f689","1f68a","1f68b","1f68c","1f68d","1f68e","1f68f","1f690","1f691","1f692","1f693","1f694","1f695","1f696","1f697","1f698","1f699","1f69a","1f69b","1f69c","1f69d","1f69e","1f69f","1f6a0","1f6a1","1f6a2","1f6a4","1f6a5","1f6a6","1f6a7","1f6a8","1f6aa","1f6ab","1f6ac","1f6ad","1f6ae","1f6af","1f6b0","1f6b1","1f6b2","1f6b3","1f6b6","1f6b6-200d-2640","1f6b7","1f6b8","1f6b9","1f6ba","1f6bb","1f6bc","1f6bd","1f6be","1f6bf","1f6c1","1f6c2","1f6c3","1f6c4","1f6c5","1f6cb","1f6cc","1f6cd","1f6ce","1f6cf","1f6d0","1f6d1","1f6d2","1f6d5","1f6d6","1f6d7","1f6dc","1f6dd","1f6de","1f6df","1f6e0","1f6e1","1f6e2","1f6e3","1f6e4","1f6e5","1f6e9","1f6eb","1f6ec","1f6f0","1f6f3","1f6f4","1f6f5","1f6f6","1f6f7","1f6f8","1f6f9","1f6fa","1f6fb","1f6fc","1f7e0","1f7e1","1f7e2","1f7e3","1f7e4","1f7e5","1f7e6","1f7e7","1f7e8","1f7e9","1f7ea","1f7eb","1f7f0","1f90d","1f90e","1f910","1f911","1f912","1f913","1f914","1f915","1f916","1f920","1f921","1f922","1f923","1f924","1f925","1f927","1f928","1f929","1f92a","1f92b","1f92c","1f92d","1f92e","1f92f","1f93f","1f940","1f941","1f942","1f943","1f944","1f945","1f947","1f948","1f949","1f94a","1f94b","1f94c","1f94d","1f94e","1f94f","1f950","1f951","1f952","1f953","1f954","1f955","1f956","1f957","1f958","1f959","1f95a","1f95b","1f95c","1f95d","1f95e","1f95f","1f960","1f961","1f962","1f963","1f964","1f965","1f966","1f967","1f968","1f969","1f96a","1f96b","1f96c","1f96d","1f96e","1f96f","1f970","1f971","1f972","1f973","1f974","1f975","1f976","1f978","1f979","1f97a","1f97b","1f97c","1f97d","1f97e","1f97f","1f980","1f981","1f982","1f983","1f984","1f985","1f986","1f987","1f988","1f989","1f98a","1f98b","1f98c","1f98d","1f98e","1f98f","1f990","1f991","1f992","1f993","1f994","1f995","1f996","1f997","1f998","1f999","1f99a","1f99b","1f99c","1f99d","1f99e","1f99f","1f9a0","1f9a1","1f9a2","1f9a3","1f9a4","1f9a5","1f9a6","1f9a7","1f9a8","1f9a9","1f9aa","1f9ab","1f9ac","1f9ad","1f9ae","1f9af","1f9b7","1f9ba","1f9bc","1f9bd","1f9c0","1f9c1","1f9c2","1f9c3","1f9c4","1f9c5","1f9c6","1f9c7","1f9c8","1f9c9","1f9ca","1f9cb","1f9d0","1f9d8","1f9d8-200d-2640","1f9e0","1f9e1","1f9e2","1f9e3","1f9e4","1f9e5","1f9e6","1f9e7","1f9e8","1f9e9","1f9ea","1f9eb","1f9ec","1f9ed","1f9ee","1f9ef","1f9f0","1f9f1","1f9f2","1f9f3","1f9f4","1f9f5","1f9f6","1f9f7","1f9f8","1f9f9","1f9fa","1f9fb","1f9fc","1f9fd","1f9fe","1f9ff","1fa70","1fa71","1fa72","1fa73","1fa74","1fa75","1fa76","1fa77","1fa78","1fa79","1fa7a","1fa7b","1fa7c","1fa80","1fa81","1fa82","1fa83","1fa84","1fa86","1fa87","1fa88","1fa90","1fa91","1fa92","1fa93","1fa94","1fa95","1fa96","1fa97","1fa98","1fa99","1fa9a","1fa9b","1fa9c","1fa9d","1fa9e","1fa9f","1faa0","1faa1","1faa2","1faa3","1faa4","1faa5","1faa6","1faa7","1faa8","1faa9","1faaa","1faab","1faac","1faad","1faae","1faaf","1fab0","1fab1","1fab2","1fab3","1fab4","1fab5","1fab6","1fab7","1fab8","1fab9","1faba","1fabb","1fabc","1fabd","1fabf","1face","1facf","1fad0","1fad1","1fad2","1fad3","1fad4","1fad5","1fad6","1fad7","1fad8","1fad9","1fada","1fadb","1fae0","1fae1","1fae2","1fae3","1fae4","1fae5","1fae7","1fae8","203c","2049","2122","2139","2194","2195","2196","2197","2198","2199","21a9","21aa","231a","231b","2328","23cf","23e9","23ea","23eb","23ec","23ed","23ee","23ef","23f0","23f1","23f2","23f3","23f8","23f9","23fa","24c2","25aa","25ab","25b6","25c0","25fb","25fc","25fd","25fe","2600","2601","2602","2603","2604","260e","2611","2614","2615","2618","2620","2622","2623","2626","262a","262e","262f","2638","2639","263a","2640","2642","2648","2649","264a","264b","264c","264d","264e","264f","2650","2651","2652","2653","265f","2660","2663","2665","2666","2668","267b","267e","267f","2692","2693","2694","2695","2696","2697","2699","269b","269c","26a0","26a1","26a7","26aa","26ab","26b0","26b1","26bd","26be","26c4","26c5","26c8","26ce","26cf","26d1","26d3","26d3-200d-1f4a5","26d4","26e9","26ea","26f0","26f1","26f2","26f3","26f4","26f5","26f8","26fa","26fd","2702","2705","2708","2709","270f","2712","2714","2716","271d","2721","2728","2733","2734","2744","2747","274c","274e","2753","2754","2755","2757","2763","2764","2764-200d-1f525","2764-200d-1fa79","2795","2796","2797","27a1","27b0","27bf","2934","2935","2b05","2b06","2b07","2b1b","2b1c","2b50","2b55","3030","303d","3297","3299"];
const ejHex=e=>[...e].filter(c=>c!=='\uFE0F').map(c=>c.codePointAt(0).toString(16)).join('-');
const EJS=new Set(EJ);/* هر حال و هر تب همه‌جا یک استیکر دارد: ایموجی‌های هم‌معنی به استیکر خود اپ می‌روند */
const OWN={'👭':'t-friends','👨‍👩‍👧':'t-friends','🗣':'1f4ac','🏃':'1f45f','🤸':'1f45f','✍':'t-write','☀':'t-today','📖':'t-feed','🪣':'t-bucket','✅':'t-habits','📊':'t-stats','😁':'s5','😊':'s4','🙂':'s4','😐':'s3','🙁':'s2','😕':'s2','😟':'s2','😞':'s2','😣':'s1','😴':'m5','😌':'m4','😪':'m3','🥱':'m2','😫':'m1','🥰':'h5','💔':'h1'};
const ejSrc=e=>{const o=OWN[e.replace(/\uFE0F/g,'')];if(o)return ST[o]||'icons/e/'+o+'.svg';let h=ejHex(e);if(!EJS.has(h))h=h.replace(/-200d-264[02]$/,'');return'icons/e/'+h+'.svg'};
const EJRE=new RegExp(EJ.slice().sort((a,b)=>b.length-a.length).map(k=>k.split('-').map(h=>'\\u{'+h+'}\\uFE0F?').join('')).map(x=>x+'(?:\\u{200D}[\\u{2640}\\u{2642}]\\uFE0F?)?').join('|'),'gu');
const EJSKIP=/^(SCRIPT|STYLE|TEXTAREA|OPTION|SELECT|TITLE|INPUT|text|tspan)$/;
function emojify(root){if(!root||root.nodeType!==1)return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{const p=n.parentElement;if(!p||EJSKIP.test(p.tagName)||p.closest('svg,select,.ejx'))return 2;EJRE.lastIndex=0;return EJRE.test(n.data)?1:2}});const ns=[];while(w.nextNode())ns.push(w.currentNode);
  ns.forEach(n=>{const f=document.createDocumentFragment(),t=n.data;let i=0;t.replace(EJRE,(m,o)=>{if(o>i)f.append(t.slice(i,o));const im=document.createElement('img');im.className='ej';im.src=ejSrc(m);im.alt=m;im.draggable=false;f.append(im);i=o+m.length;return m});if(i<t.length)f.append(t.slice(i));n.replaceWith(f)})}
/* اگر آیکونی باز نشد (اینترنت ضعیف یا مرورگر قدیمی)، ایموجی خود گوشی جایش می‌آید */
addEventListener('error',ev=>{const i=ev.target;if(!i||i.tagName!=='IMG'||!i.matches('.ej,.fi'))return;const t=i.alt||i.dataset.e;if(!t)return;const s=document.createElement('span');s.className='ejx';s.textContent=t;i.replaceWith(s)},true);
const svgFace=(m,closed)=>`<img class="fi" src="${ST[(closed?'m':'s')+m]}" alt="" data-e="${closed?SLEEPQ[m][1]:MOODS[m][2]}" draggable="false">`;
const lmFace=n=>`<img class="fi" src="${ST['h'+n]}" alt="" data-e="${LM[n-1]}" draggable="false">`;
const face=(m,s)=>`<span class="fe" style="--fc:var(${MOODS[m][1]});width:${s}px;height:${s}px">${svgFace(m)}</span>`;
const face_emoji=(m,s)=>`<span class="fe" style="--fc:var(${MOODS[m][1]});width:${s}px;height:${s}px;font-size:${Math.round(s*.6)}px" aria-hidden="true">${MOODS[m][2]}</span>`;
const toMin=t=>{const[a,b]=String(t).split(':').map(Number);return a*60+b};
const sleepDur=s=>{if(!s||!s.bed||!s.wake)return 0;let d=toMin(s.wake)-toMin(s.bed);if(d<=0)d+=1440;return d};
const durTxt=m=>{if(!m)return'—';const h=Math.floor(m/60),mm=m%60;return[h?fa(h)+' ساعت':'',mm?fa(mm)+' دقیقه':''].filter(Boolean).join(' و ')};
const durShort=m=>m?fa((m/60).toFixed(1))+' ساعت':'—';
const amId=k=>'en-am-'+k;

const pDay=k=>+new Intl.DateTimeFormat('en-u-ca-persian',{day:'numeric'}).format(dateOf(k));
function applySpecial(k,list){const mr=PK.monthlyRule;if(mr&&wdOf(k)===mr.wd&&pDay(k)<=mr.maxDay)list=list.filter(x=>!mr.rm.includes(x.h)).concat([{...mr.add}]);
  const s=SPECIAL[k];if(!s)return list;let L=list.map(x=>({...x}));
  if(s.rm)L=L.filter(x=>!s.rm.some(r=>x.h===r||x.id===r));
  if(s.love){let f=false;L=L.map(x=>{if(x.c!=='love'||f)return x;f=true;return{...x,e:s.love[0],l:s.love[1],n:s.love[2]}})}
  (s.add||[]).forEach(([t,e,l,c,n],i)=>L.push({id:'s'+t.replace(':','')+i,t,e,l,c,h:'',n:n||''}));return L}
const altOn=k=>(Math.round(dateOf(k)/864e5)&1)===0;


/* هر تغییری در داده، حافظه‌ی موقت entries() را باطل می‌کند */
class DocMap extends Map{set(k,v){DocMap.ver++;return super.set(k,v)}delete(k){DocMap.ver++;return super.delete(k)}}DocMap.ver=0;
let docs=new DocMap(),view='today',cur=today(),wkOff=0,calOff=0,sheet=null,timers={},installEvt=null;
/* برچسب بسته‌ای که برنامه از روی آن ساخته شده؛ هنگام عوض شدن بسته لازم است */
const pkTag=()=>PK.tag||'';
const tpl=()=>docs.get('tpl')||PK.tpl&&{days:PK.tpl}||{days:{}};
const routines=()=>(docs.get('routines')?.cats)||DEF_ROUT;
const settings=()=>docs.get('settings')||{custom:[]};
const dayDoc=k=>{const d=docs.get('d-'+k)||{},s=d.sleep||{};return{intent:d.intent||'',tasks:[0,1,2].map(i=>({t:d.tasks?.[i]?.t||'',d:!!d.tasks?.[i]?.d})),water:d.water||0,grat:[0,1,2].map(i=>d.grat?.[i]||''),good:d.good||'',learn:d.learn||'',tomorrow:d.tomorrow||'',note:d.note||'',mind:d.mind||'',lmood:d.lmood||0,lgood:d.lgood||'',lbad:d.lbad||'',habits:{...(d.habits||{})},skip:{...(d.skip||{})},tr:{...(d.tr||{})},done:{...(d.done||{})},plan:d.plan?JSON.parse(JSON.stringify(d.plan)):null,sleep:{bed:s.bed||'',wake:s.wake||'',q:s.q||0,f:[...(s.f||[])]}}};
const hasSleep=s=>!!(s.q||s.bed||s.wake||s.f.length);
const SAT_THU=[0,1,2,3,4,5],ALLD=[0,1,2,3,4,5,6];
const altSupp=(x,k)=>SUPP_ALT&&(x.h==='bvit'||x.h==='zinc')?{...x,...SUPP_ALT[Math.round(dateOf(k)/864e5)&1]}:x;
const in369=k=>!!M369&&k>=M369.from&&k<=M369.to,day369=k=>Math.round((dateOf(k)-dateOf(M369.from))/864e5)+1;
const sen369=()=>settings().m369||'';
function items369(k,base){if(!in369(k)||base.some(x=>x.id&&x.id.startsWith('m369')))return[];const n=fa(day369(k)),q=sen369(),qs=q?`«${q}»`:'جمله‌ات';
  const nt=({3:'22:58',4:'22:22',5:'23:20'})[wdOf(k)]||'22:12';
  return[{id:'m369a',t:'06:56',e:'✨',l:`۳-۶-۹: ${qs} ۳ بار بنویس`,c:'chakra',h:'',n:`روز ${n} از ۲۱ · صبح، ۳ بار با دست روی کاغذ بنویس و حسش کن.\nجمله را در کارت «۳-۶-۹» بالای صفحه‌ی امروز می‌نویسی و عوض می‌کنی.`},
   {id:'m369b',t:'14:25',e:'✨',l:`۳-۶-۹: ${qs} ۶ بار بنویس`,c:'chakra',h:'',n:`روز ${n} از ۲۱ · عصر، ۶ بار بنویس.`},
   {id:'m369c',t:nt,e:'✨',l:`۳-۶-۹: ${qs} ۹ بار بنویس`,c:'chakra',h:'',n:`روز ${n} از ۲۱ · شب، قبل از خواب ۹ بار بنویس و با همان حس بخواب.`}]}
const planBase=k=>{const b=(dayDoc(k).plan||applySpecial(k,tplDay(k)));return b.concat(items369(k,b))}
/* عنوان مدیتیشن صبح: مانترا از عنوان به توضیح می‌رود و اسم رنگ نوشته نمی‌شود */
const chakT=x=>{const m=x.h==='mantra'&&/^مدیتیشن \+ مانترای (.+?): (.+)$/.exec(x.l);return m?{...x,l:`مدیتیشن: تعادل در چاکرای ${m[1]}`,n:'مانترا: '+m[2]+'\n'+x.n.replace(/^.*چاکرای .* · رنگ .*\n/,'')}:x};
const planFor=k=>planBase(k).filter(x=>!x.alt||altOn(k)).map(x=>x.mk?mealItem(x,k):x).filter(Boolean).map(x=>x.pl?poolItem(x,k):x).map(x=>chakT(altSupp(x,k))).sort((a,b)=>a.t<b.t?-1:1);
/* تاریخچه‌ی کم‌حجم برنامه‌ی هفتگی: به‌جای کپی کل برنامه در هر روز گذشته، فقط تفاوت هر ویرایش نگه داشته می‌شود.
   هر وصله: {until: روز ویرایش, w: {روز هفته: {add:[شناسه‌های تازه], old:[نسخه‌ی قبلی موارد عوض‌شده یا حذف‌شده]}}} */
const hist=()=>docs.get('tplHist')?.p||[];
function undo(L,c){if(!c)return L;const gone=new Set(c.add.concat(c.old.map(x=>x.id)));return L.filter(x=>!gone.has(x.id)).concat(c.old)}
function tplDay(k){const w=wdOf(k);let L=tpl().days[w]||[];const H=hist();
  for(let i=H.length-1;i>=0;i--){if(H[i].until<=k)continue;L=undo(L,H[i].w[w])}
  return L}
function diffDay(a,b){const A=new Map(a.map(x=>[x.id,JSON.stringify(x)])),B=new Map(b.map(x=>[x.id,JSON.stringify(x)]));
  const add=b.filter(x=>!A.has(x.id)).map(x=>x.id),old=a.filter(x=>B.get(x.id)!==A.get(x.id));return add.length||old.length?{add,old}:null}
/* تغییر برنامه‌ی همیشگیِ روزهای هفته‌ی wds، از امروز به بعد */
function editTpl(wds,fn){const t=today(),cur0=tpl(),T={days:{...cur0.days},pk:cur0.pk??pkTag()},w={};
  /* چند ویرایش در یک روز، یک وصله می‌شوند */
  const H=hist().slice(),last=H.length&&H[H.length-1].until===t?H.pop():null;if(last)Object.assign(w,last.w);
  wds.forEach(d=>{const a=cur0.days[d]||[],b=fn(a.map(x=>({...x})),d),c=diffDay(undo(a,last?.w[d]),b);T.days[d]=b;if(c)w[d]=c;else delete w[d]});
  const set=[['tpl',T]];if(last||Object.keys(w).length)set.push(['tplHist',{p:Object.keys(w).length?H.concat([{until:t,w}]):H}]);
  [...docs.keys()].filter(id=>/^d-\d/.test(id)&&id.slice(2)>=t&&wds.includes(wdOf(id.slice(2)))).forEach(id=>{const d=docs.get(id);if(d.plan)set.push([id,{...d,plan:fn(d.plan.map(x=>({...x})),wdOf(id.slice(2)))}])});
  return putMany(set)}

const biasOf=k=>BIAS[((Math.round((dateOf(k)-START)/864e5))%BIAS.length+BIAS.length)%BIAS.length];
const mediaDoc=()=>({items:((docs.get('media')||{}).items||[]).map(x=>({...x}))});
const curBook=()=>{const b=mediaDoc().items.find(x=>x.ty==='book'&&x.st==='doing');return b?b.t:''};
const fill=(l,k)=>l.replace('{bias}',()=>biasOf(k)[0]).replace('{biasN}',()=>{const b=biasOf(k);return b[1]+'\n\nتمرین امروز: '+b[2]+'\n\nاز کتاب «تفکر، سریع و کند» (دنیل کانمن)'}).replace('{book}',()=>curBook()?'«'+curBook()+'»':'کتاب').replace('{doc}',()=>{const w=Math.floor((dateOf(k)-WEEK0)/6048e5);return DOCS[w]||'یک مستند به انتخاب خودت'}).replace('{chore}',()=>CHORE[wdOf(k)]||'کار خانه‌ی امروز').replace('{monthly}',()=>MONTHLY[Math.min(3,Math.floor((pparts(dateOf(k)).day-1)/7))]||'یک کار عقب‌افتاده‌ی خانه');
let entC=null,entV=-1;const entries=()=>{if(entV!==DocMap.ver){entC=[...docs].filter(([id])=>id.startsWith('en-')).map(([id,v])=>({id,...v})).sort((a,b)=>b.ts-a.ts);entV=DocMap.ver}return entC.slice()};
let byC=null,byV=-1;const entriesOf=k=>{if(byV!==DocMap.ver){byC=new Map();entries().forEach(e=>{const q=kOf(e.ts);byC.has(q)?byC.get(q).push(e):byC.set(q,[e])});byV=DocMap.ver}return byC.get(k)||[]};
const kOf=ts=>keyOf(new Date(ts));
const planTime=(k,h,def)=>(planBase(k).find(x=>x.h===h)||{}).t||def;
const nearPlan=(t,p)=>{const x=((toMin(t)-toMin(p)+2160)%1440)-720;return x>=-210&&x<=30};
function autoOn(d,h,k){
  if(h==='water8')return d.water>=8;
  if(h==='yar'&&k)return planFor(k).some(x=>x.c==='love'&&(x.h?!!d.habits[x.h]:!!d.done[x.id]));
  if(h==='tasks3')return d.tasks.every(t=>t.t&&t.d);
  /* بیداری و خواب با ساعتِ برنامه‌ی همان روز سنجیده می‌شوند (تا ۳۰ دقیقه دیرتر) */
  if(h==='wake'){if(!d.sleep.wake||!k)return false;return nearPlan(d.sleep.wake,planTime(k,'wake','06:30'))}
  if(h==='sleep23'&&k){const n=dayDoc(shift(k,1)).sleep;return!!n.bed&&nearPlan(n.bed,planTime(k,'sleep23','23:00'))}
  return false}
function habitMeta(){const m={};routines().forEach(([c,,items])=>items.forEach(([k,e,l])=>m[k]={e,l,c}));WEEKLY.forEach(([k,e,l,,c])=>m[k]={e,l,c});return m}
function actsOn(k){const s=new Set(),d=dayDoc(k);Object.keys(d.habits).forEach(h=>d.habits[h]&&s.add(h));Object.keys(AUTO).forEach(h=>autoOn(d,h,k)&&s.add(h));
  if(d.sleep.q>=4)s.add('sleepgood');else if(d.sleep.q&&d.sleep.q<=2)s.add('sleepbad');
  entriesOf(k).forEach(e=>(e.acts||[]).forEach(a=>s.add(a)));return s}
function dayMood(){const s=new Map();for(const e of entries()){const k=kOf(e.ts);const a=s.get(k)||[0,0];a[0]+=e.mood;a[1]++;s.set(k,a)}const r=new Map();s.forEach((a,k)=>r.set(k,a[0]/a[1]));return r}
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-cx]');if(!b||b.disabled)return;const[a,...r]=b.dataset.cx.split('|');CX[a]&&CX[a](...r,b)});
const toast=t=>{const el=$('toast');el.textContent=t;el.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove('on'),2200)};
const LSKEY='daylio-mona';
let saveT=0,dirty=false;
function saveLocal(){clearTimeout(saveT);dirty=false;try{localStorage.setItem(LSKEY,JSON.stringify([...docs]));return true}catch(e){dirty=true;toast('حافظه پر است و ذخیره نشد. از «آمار» پشتیبان بگیر.');return false}}
const saveSoon=()=>{dirty=true;clearTimeout(saveT);saveT=setTimeout(saveLocal,400)};
const flush=()=>{if(dirty)saveLocal()};
addEventListener('pagehide',flush);document.addEventListener('visibilitychange',()=>{if(document.hidden)flush()});
/* اگر اپ در پنجره‌ی دیگری هم باز باشد، تغییر آن‌جا اینجا هم می‌آید تا چیزی رونویسی نشود */
addEventListener('storage',e=>{if(e.key!==LSKEY||!e.newValue)return;try{const L=JSON.parse(e.newValue);docs=new DocMap(L.filter(([id,v])=>cleanDoc(id,v)));DocMap.ver++;loadPack();if(!sheet)refresh()}catch(_){}});

/* ---------- بررسی سلامت داده ---------- */
const RAWKEYS=new Set(['id','e','c','h','k','mk','col','b','wk','ty','st','day','at','photo','pl','act']);
const strip=s=>s.replace(/[<>"'&`]/g,'');
function scrub(o,key,depth=0){if(depth>12)return null;if(typeof o==='string')return RAWKEYS.has(key)?strip(o):o;if(Array.isArray(o))return o.map(x=>scrub(x,'',depth+1));
  if(o&&typeof o==='object'){const r={};for(const[a,b]of Object.entries(o)){if(a==='__proto__')continue;r[strip(a)]=scrub(b,a,depth+1)}return r}return o}
const isT=t=>typeof t==='string'&&/^\d\d:\d\d$/.test(t),S=x=>typeof x==='string'?x:x==null?'':String(x);
const okItem=x=>x&&typeof x==='object'&&isT(x.t);
const fixItem=({pl,act,...x})=>({...x,...(PLRE.test(pl)?{pl}:{}),...(GO[act]?{act}:{}),id:strip(S(x.id))||'u'+Math.random().toString(36).slice(2),e:strip(S(x.e)),l:S(x.l),n:S(x.n),h:strip(S(x.h)),c:CAT[x.c]?x.c:'rest'});
const fixPlan=L=>L.filter(okItem).map(fixItem);
const fixRout=C=>C.filter(c=>Array.isArray(c)&&CAT[c[0]]&&Array.isArray(c[2])).map(c=>[c[0],strip(S(c[1])),c[2].filter(x=>Array.isArray(x)&&x[0]).map(x=>[strip(S(x[0])),strip(S(x[1])),S(x[2]),...(x.length>3?[+x[3]||7]:[])])]);
/* سند را سالم و بی‌خطر برمی‌گرداند؛ اگر قابل استفاده نباشد null */
function cleanDoc(id,v){if(typeof id!=='string'||!/^[\w-]{1,80}$/.test(id)||!v||typeof v!=='object'||Array.isArray(v))return null;
  let d=scrub(v,'');
  if(id.startsWith('en-')){d.ts=+d.ts;d.mood=Math.round(+d.mood);if(!isFinite(d.ts)||!(d.mood>=1&&d.mood<=5))return null;d.acts=(Array.isArray(d.acts)?d.acts:[]).map(a=>strip(S(a)));d.note=S(d.note);d.grat=(Array.isArray(d.grat)?d.grat:[]).map(S);if(d.emo)d.emo=(Array.isArray(d.emo)?d.emo:[]).map(S);return d}
  if(id.startsWith('d-')){if(!/^d-\d{4}-\d\d-\d\d$/.test(id))return null;if(d.plan)d.plan=Array.isArray(d.plan)?fixPlan(d.plan):null;if(!d.plan)delete d.plan;
    ['good','learn','tomorrow','note','mind','lgood','lbad','intent'].forEach(f=>{if(f in d)d[f]=S(d[f])});if(d.grat&&!Array.isArray(d.grat))delete d.grat;if(d.sleep){const s=d.sleep;s.q=s.q>=1&&s.q<=5?Math.round(s.q):0;s.bed=isT(s.bed)?s.bed:'';s.wake=isT(s.wake)?s.wake:'';s.f=Array.isArray(s.f)?s.f.map(x=>strip(S(x))):[]}
    if(d.lmood&&!(d.lmood>=1&&d.lmood<=5))delete d.lmood;return d}
  const days=x=>{const r={};ALLD.forEach(w=>r[w]=Array.isArray(x?.[w])?fixPlan(x[w]):[]);return r};
  if(id==='tpl'){if(!d.days||typeof d.days!=='object')return null;d.days=days(d.days);return d}
  if(id==='routines'){if(!Array.isArray(d.cats))return null;d.cats=fixRout(d.cats);return d}
  if(id==='pack'){d.tpl=days(d.tpl);d.routines=fixRout(Array.isArray(d.routines)?d.routines:[]);d.weekly=(Array.isArray(d.weekly)?d.weekly:[]).filter(x=>Array.isArray(x)&&CAT[x[4]]).map(x=>[strip(S(x[0])),strip(S(x[1])),S(x[2]),+x[3]||1,x[4]]);Object.values(d.special||{}).forEach(x=>{if(x.love)x.love[0]=strip(S(x.love[0]));x.add=(Array.isArray(x.add)?x.add:[]).filter(a=>Array.isArray(a)&&isT(a[0])&&CAT[a[3]]);x.add.forEach(a=>a[1]=strip(S(a[1])))});['neg','other'].forEach(f=>{if(d[f])d[f]=(Array.isArray(d[f])?d[f]:[]).filter(Array.isArray).map(x=>[strip(S(x[0])),S(x[1])])});d.remind=(Array.isArray(d.remind)?d.remind:[]).filter(okItem);if(d.courses)d.courses=(Array.isArray(d.courses)?d.courses:[]).map(cleanCourse).filter(Boolean);return d}
  if(id==='tplHist'){d.p=(Array.isArray(d.p)?d.p:[]).filter(x=>x&&x.until&&x.w);d.p.forEach(x=>Object.values(x.w).forEach(c=>{c.add=(c.add||[]).map(a=>strip(S(a)));c.old=fixPlan(c.old||[])}));return d}
  if(['bucket','media','shop','trash'].includes(id)){d.items=(Array.isArray(d.items)?d.items:[]).filter(x=>x&&typeof x==='object');d.items.forEach(x=>{if(id!=='trash'){x.t=S(x.t);if(x.note)x.note=S(x.note)}});return d}
  if(id.startsWith('jr-')){d.ts=+d.ts;if(!isFinite(d.ts)||!/^\d{4}-\d\d-\d\d$/.test(d.k))return null;d.kind=strip(S(d.kind));d.a=(Array.isArray(d.a)?d.a:[]).map(S);if(d.q)d.q=S(d.q);return d}
  if(id==='dates'){d.items=(Array.isArray(d.items)?d.items:[]).filter(x=>x&&x.id&&/^\d{4}-\d\d-\d\d$/.test(x.k)).map(x=>({...x,t:S(x.t),e:strip(S(x.e))}));return d}
  if(id.startsWith('c-')){const f={};Object.entries(d.fin||{}).forEach(([n,x])=>{if(+n>0&&+n<400&&/^\d{4}-\d\d-\d\d$/.test(x?.k))f[+n]={k:x.k,ty:['f','s','x'].includes(x.ty)?x.ty:'f'}});d.fin=f;d.g=strip(S(d.g));const o=x=>x&&typeof x==='object'&&!Array.isArray(x)?x:{};d.st=o(d.st);const w={};Object.entries(o(d.w)).forEach(([k,v])=>w[k]=S(v));d.w=w;return d}
  if(id==='rt'){const g={};Object.entries(d.g||{}).forEach(([k,r])=>{const A=x=>(Array.isArray(x)?x:[]).map(y=>strip(S(y)));if(r&&typeof r==='object')g[k]={ids:A(r.ids),all:A(r.all),ans:(Array.isArray(r.ans)?r.ans:[]).map(x=>(Array.isArray(x)?x:[]).map(S)),at:strip(S(r.at)),from:/^\d{4}-\d\d-\d\d$/.test(r.from)?r.from:today(),...(r.v>1?{v:2}:{}),...(Array.isArray(r.no)?{no:A(r.no)}:{}),...(r.ed&&typeof r.ed==='object'?{ed:Object.fromEntries(Object.entries(r.ed).map(([h,e])=>[strip(h),{...(isT(e?.t)?{t:e.t}:{}),...(Array.isArray(e?.days)&&e.days.some(w=>ALLD.includes(w))?{days:ALLD.filter(w=>e.days.includes(w))}:{})}]))}:{})}});d.g=g;return d}
  if(id==='cls'){d.items=(Array.isArray(d.items)?d.items:[]).filter(x=>x&&x.id&&x.l).map(x=>({id:strip(S(x.id)),l:S(x.l),url:/^https?:\/\//.test(x.url)?S(x.url):'',w:['am','day','pm','wk'].includes(x.w)?x.w:'pm',d:+x.d||0,rid:+x.rid||0}));return d}
  if(id==='focus')return cleanFocus(d);
  if(id==='love'){['mem','conf'].forEach(f=>d[f]=(Array.isArray(d[f])?d[f]:[]).filter(x=>x&&x.id&&/^\d{4}-\d\d-\d\d$/.test(x.k)));return d}
  if(id==='settings'){d.custom=(Array.isArray(d.custom)?d.custom:[]).filter(x=>x&&x.k).map(x=>({k:strip(S(x.k)),l:S(x.l)}));
    const trk=L=>(Array.isArray(L)?L:[]).filter(x=>x&&x.k).map(x=>({k:strip(S(x.k)),e:strip(S(x.e)),l:S(x.l),ty:x.ty==='scale'?'scale':'num',u:S(x.u)}));['track','ownTrack'].forEach(f=>{if(d[f])d[f]=trk(d[f])});
    if(d.remind)d.remind=(Array.isArray(d.remind)?d.remind:[]).filter(okItem).map(r=>({...r,id:+r.id||0,e:strip(S(r.e)),l:S(r.l)}));if(d.name!=null)d.name=S(d.name).slice(0,30);if(d.gon)d.gon=(Array.isArray(d.gon)?d.gon:[]).map(x=>strip(S(x)));if(d.goals)d.goals=(Array.isArray(d.goals)?d.goals:[]).map(x=>strip(S(x)));if(d.birth){const b=d.birth;if(/^\d{4}-\d\d-\d\d$/.test(b.k)&&!isNaN(dateOf(b.k)))d.birth={k:b.k,t:/^([01]\d|2[0-3]):[0-5]\d$/.test(b.t)?b.t:'',c:strip(S(b.c))};else delete d.birth}return d}
  return d}
function loadDocs(){const raw=localStorage.getItem(LSKEY);if(!raw)return;try{const s=JSON.parse(raw);if(!Array.isArray(s))throw 0;let bad=0;docs=new DocMap();s.forEach(([id,v])=>{const c=cleanDoc(id,v);c?docs.set(id,c):bad++});if(bad)localStorage.setItem(LSKEY+'-old',raw)}
  catch(e){try{localStorage.setItem(LSKEY+'-old',raw)}catch(_){}setTimeout(()=>toast('بخشی از داده‌ها خوانده نشد. فایل پشتیبانت را وارد کن.'),800)}}
const TRASH_DAYS=30;
function toTrash(kind,label,data){const T=(docs.get('trash')||{items:[]}).items.slice();T.unshift({id:Date.now().toString(36)+Math.random().toString(36).slice(2,5),at:Date.now(),kind,label,data});put('trash',{items:T.slice(0,200)})}
function restoreTrash(id){const T=(docs.get('trash')||{items:[]}).items.slice(),i=T.findIndex(x=>x.id===id);if(i<0)return;const x=T[i],d=x.data;
  if(x.kind==='entry')put(d.id,d.v);
  else if(x.kind==='mem'||x.kind==='conf'){const l=docs.get('love')||{};const L={...l,mem:(l.mem||[]).slice(),conf:(l.conf||[]).slice()};L[x.kind].push(d);put('love',L)}
  else if(x.kind==='bucket'){const b=docs.get('bucket')||{items:[]};put('bucket',{...b,items:[{...d,at:null},...(b.items||[])]})}
  else if(x.kind==='media'||x.kind==='shop'){const m=docs.get(x.kind)||{items:[]};put(x.kind,{...m,items:[...(m.items||[]),d]})}
  else if(x.kind==='jr')put(d.id,d.v);
  else if(x.kind==='plan'){if(PK.kind!=='public')return toast('برنامه‌ی فعلی نگه داشته شد؛ برنامه‌ی قبلی عمومی بود.');putMany([['pack',d.pack],['tpl',d.tpl],['routines',d.routines]])}
  else if(x.kind==='dates')put('dates',{items:importants().concat([d])});
  else if(x.kind==='habit'){const r={cats:JSON.parse(JSON.stringify(routines()))};let c=r.cats.find(z=>z[0]===d.c);if(!c){c=[d.c,d.e,[]];r.cats.push(c)}c[2].push(d.item);putRout(r.cats)}
  T.splice(i,1);put('trash',{items:T});toast('↩️ برگشت داده شد.')}
function put(id,data){if(data){data.updated=Date.now();docs.set(id,data)}else docs.delete(id);return saveLocal()}
const putMany=L=>{const u=Date.now();L.forEach(([id,d])=>{if(d){d.updated=u;docs.set(id,d)}else docs.delete(id)});return saveLocal()};
const putLater=(id,data)=>{data.updated=Date.now();docs.set(id,data);saveSoon()};
/* همیشه فقط همان فیلدها را عوض می‌کند؛ بقیه‌ی تنظیمات دست نمی‌خورند */
const putRout=cats=>put('routines',{cats,pk:docs.get('routines')?.pk??pkTag()});
const setSettings=o=>put('settings',{...settings(),...o});
const uidNew=p=>(p||'')+Date.now().toString(36)+Math.random().toString(36).slice(2,5);
const tidyDay=o=>['skip','tr'].forEach(f=>{if(!Object.keys(o[f]||{}).length)delete o[f]});
const saveDay=(k,d)=>{const o={...d};if(!o.plan)delete o.plan;if(!hasSleep(o.sleep))delete o.sleep;tidyDay(o);return put('d-'+k,o)};
const saveDayLater=(k,d)=>{const o={...d};if(!o.plan)delete o.plan;if(!hasSleep(o.sleep))delete o.sleep;tidyDay(o);putLater('d-'+k,o)};
const autoMsg=h=>toast('این مورد خودکار ثبت شده؛ '+AUTO[h]);
