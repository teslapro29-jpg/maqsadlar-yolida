/* Oflayn jismoniy rivojlanish moduli */
(function(){
'use strict';
const STORE='maqsadlar-yolida-fitness-v1';
const plans=[
{name:'Yuqori tana kuchi',focus:'Qo‘l, yelka, ko‘krak va gavda barqarorligi',minutes:25,items:[
['push','Qo‘llarga tayanib bukilib-yozilish','2 × 6–10 marta','Qo‘l, ko‘krak, yelka','Kaftlarni yelka kengligida qo‘y. Gavdani tekis tutib, qulay chuqurlikkacha tush va qayt. Zarur bo‘lsa devorga yoki balandroq tayanchga suyan.','Belni osiltirma, nafasni ushlab qolma.'],
['bird','Qarama-qarshi qo‘l va oyoqni uzatish','2 × 8 har tomonga','Bel atrofidagi mushaklar, muvozanat','To‘rt oyoqlab tur. Qarama-qarshi qo‘l va oyoqni sekin uzat, qisqa tutib, qaytar.','Belni burama; shoshilma.'],
['super','Qorin bilan yotib qo‘l-oyoqlarni yengil ko‘tarish','2 × 8 marta','Orqa va gavda mushaklari','Qorin bilan yot. Qo‘l va oyoqlarni ozgina ko‘tar, 1–2 soniya tutib, tushir.','Belda noqulaylik bo‘lsa, qo‘l yoki oyoqni navbat bilan ko‘tar.'],
['plank','Tirsakda gavdani tik ushlash','2 × 15–25 soniya','Qorin, yelka va gavda barqarorligi','Tirsak va oyoq uchiga tayan. Boshdan tovongacha gavdani tekis tut.','Nafas olaver; belni bukma.']
]},
{name:'Oyoq kuchi va muvozanat',focus:'Oyoqlar, son va muvozanat',minutes:25,items:[
['squat','O‘tirib-turish','2 × 10–12 marta','Son, dumba va oyoqlar','Oyoqlarni yelka kengligida qo‘y. Sonni orqaga yuborib, qulay chuqurlikkacha o‘tir va oyoqlar bilan tur.','Tizzalar oyoq panjasi yo‘nalishida; tovoning yerdan uzilmasin.'],
['bridge','Chalqancha yotib tosni ko‘tarish','2 × 12 marta','Dumba va son orqa qismi','Chalqancha yot, tizzalarni buk. Tosni ko‘tarib, sekin tushir.','Belni ortiqcha qayirma.'],
['calf','Oyoq uchiga ko‘tarilish','2 × 12 marta','Boldir va muvozanat','Tik turib, kerak bo‘lsa devorga yengil tayan. Tovonlarni ko‘tar, sekin tushir.','Harakatni nazorat bilan bajar.'],
['balance','Bir oyoqda muvozanat saqlash','2 × 15 soniya har oyoqqa','Muvozanat va oyoq barqarorligi','Devorga yaqin tur. Bir oyoqni yerdan biroz ko‘tarib, muvozanatni saqla.','Yiqilish xavfi bo‘lmasin; tayanchdan foydalan.']
]},
{name:'Chidamlilik va chaqqonlik',focus:'Yurak-nafas chidamliligi va harakat muvofiqligi',minutes:25,items:[
['march','Joyida yurish','3 × 1 daqiqa','Umumiy chidamlilik','Joyingda yengil yur. Qo‘llarni tabiiy harakatlantir.','Gapira oladigan qulay tezlikni tanla.'],
['side','Yon tomonga qadam tashlash','3 × 30 soniya','Chaqqonlik va oyoq muvofiqligi','O‘ngga va chapga nazoratli qadam tashla. Gavdani tik tut.','Sirpanmaydigan tekis joyda bajar.'],
['step','Oldinga-orqaga qadam mashqi','3 × 30 soniya','Oyoq harakati va muvofiqlik','Kichik qadam bilan oldinga, boshlang‘ich joyga qayt. Keyin orqaga kichik qadam qil.','Tezlikdan oldin muvozanat.'],
['jack','Sakramasdan qo‘l-oyoqni ochib-yopish','2 × 40 soniya','Yengil chidamlilik va koordinatsiya','Bir oyoqni yon tomonga qo‘yib, qo‘llarni ko‘tar; markazga qaytib, ikkinchi tomonda takrorla.','Sakrash shart emas; qulay variantni tanla.']
]},
{name:'Tiklanish va harakatchanlik',focus:'Yengil harakat va bo‘g‘imlar harakatchanligi',minutes:20,items:[
['walk','Yengil sayr yoki joyida yurish','8 daqiqa','Umumiy faollik va tiklanish','Qulay tezlikda yurgin, nafasni bir maromda tut.','O‘zingni charchatib yuborma.'],
['cat','Mushuk-sigir harakati','2 × 8 marta','Umurtqa harakatchanligi','To‘rt oyoqlab tur. Orqani sekin yumaloq qil, keyin qulay holatga qaytar.','Harakat kichik va og‘riqsiz bo‘lsin.'],
['shoulder','Yelkalarni aylantirish','2 × 10 marta','Yelka harakatchanligi','Yelkalarni sekin oldinga, keyin orqaga aylantir.','Keskin tortma.'],
['ankle','To‘piqni aylantirish','2 × 10 har oyoqqa','To‘piq harakatchanligi','O‘tirib, oyoq panjasini sekin aylantir.','Og‘riqsiz chegarada bajar.']
]},
{name:'Butun tana kuchi',focus:'Umumiy kuch va gavda nazorati',minutes:25,items:[
['squat','O‘tirib-turish','2 × 10 marta','Son, dumba va oyoqlar','Oyoqlar yelka kengligida. Sonni orqaga yuborib, qulay chuqurlikkacha o‘tir va tur.','Tizzalar oyoq panjasi yo‘nalishida.'],
['push','Qo‘llarga tayanib bukilib-yozilish','2 × 6–10 marta','Qo‘l, ko‘krak va yelka','Devor yoki balandroq tayanchdan boshlash mumkin. Gavdani tekis tutib bukil va yozil.','Texnika buzilsa, yengilroq variantga o‘t.'],
['bridge','Chalqancha yotib tosni ko‘tarish','2 × 12 marta','Dumba va son orqa qismi','Tizzalarni bukib yot. Tosni ko‘tar, qisqa tutib, sekin tushir.','Belni zo‘riqtirma.'],
['deadbug','Chalqancha yotib qo‘l-oyoqni navbat bilan uzatish','2 × 8 har tomonga','Qorin va gavda barqarorligi','Chalqancha yotib, qo‘l va tizzalarni ko‘tar. Qarama-qarshi qo‘l-oyoqni sekin uzatib qaytar.','Belda og‘riq bo‘lsa to‘xta.']
]},
{name:'Yengil chidamlilik va cho‘zilish',focus:'Faollik va harakatchanlik',minutes:20,items:[
['walk','Sayr','12 daqiqa','Umumiy chidamlilik','Ochiq havoda yoki uyda qulay tezlikda yur.','Suv ichishni unutma.'],
['cat','Mushuk-sigir harakati','2 × 8 marta','Bel va orqa harakatchanligi','To‘rt oyoqlab turib, orqani sekin yumaloq qil va qaytar.','Og‘riqsiz amplituda.'],
['shoulder','Yelkalarni aylantirish','2 × 10 marta','Yelka harakatchanligi','Yelkalarni oldinga va orqaga sekin aylantir.','Shoshilma.'],
['ankle','To‘piqni aylantirish','2 × 10 har oyoqqa','To‘piq harakatchanligi','Oyoq panjasini ikki tomonga sekin aylantir.','Og‘riqsiz bajar.']
]},
{name:'Dam olish va haftalik tahlil',focus:'Tiklanish — mashg‘ulotning bir qismi',minutes:15,items:[
['walk','Yengil sayr','10 daqiqa','Faol tiklanish','Qulay sur’atda sayr qil.','Charchoq bo‘lsa dam ol.'],
['breath','Tinch va tabiiy nafas olish','2 daqiqa','Tinchlanish va tiklanish','Qulay o‘tir. Nafasni majburlamasdan tabiiy ritmda ol.','Nafasni ushlab turish shart emas.']
]}
];
const days=['1-kun','2-kun','3-kun','4-kun','5-kun','6-kun','7-kun'];
const martialArts=[
{name:'Boks',tag:'Koordinatsiya va chidamlilik',desc:'Boks sportiga tayyorgarlik: yengil kardio, oyoq muvofiqligi, reaksiya va gavda barqarorligi. Zarbani odamga yoki buyumga urish, kuch bilan sinash va sparring bu uy dasturiga kiritilmaydi.',focus:'Joyida yengil yurish, yonlama qadamlar, muvozanat va yelka harakatchanligi.',safe:'Masofani saqlashni va xavfli vaziyatdan chekinishni o‘rgan. Zarba texnikasi faqat malakali murabbiy nazoratidagi sport mashg‘ulotida.'},
{name:'Taekvondo',tag:'Muvozanat va harakatchanlik',desc:'Oyoq-qo‘l muvofiqligi, muvozanat va bo‘g‘imlar harakatchanligini rivojlantirish.',focus:'Bir oyoqda tayanch, to‘piq harakatchanligi va yengil koordinatsiya mashqlari.',safe:'Baland tepish, keskin cho‘zilish va nishonga kuch bilan tepish yo‘q. Harakatlar og‘riqsiz va nazoratli bo‘lsin.'},
{name:'Dzyudo',tag:'Gavda barqarorligi',desc:'Dzyudo uchun umumiy jismoniy tayyorgarlik: oyoq kuchi, gavda nazorati va muvozanat.',focus:'O‘tirib-turish, gavda barqarorligi va muvozanat mashqlari.',safe:'Uloqtirish, sherik bilan olishish va yiqilish mashqlari uyda bajarilmaydi; yiqilishni faqat murabbiy mos gilamda o‘rgatadi.'},
{name:'Jiu-jitsu',tag:'Tana nazorati va moslashuvchanlik',desc:'Gavda mushaklari, harakatchanlik va tana holatini nazorat qilishga tayyorgarlik.',focus:'Yengil core mashqlari, ko‘prikning oddiy fitnes varianti va bo‘g‘imlar harakatchanligi.',safe:'Sherik bilan kurash, bo‘g‘ish, bo‘g‘im qayirish va ushlab turish usullari uy mashg‘ulotiga kiritilmaydi.'},
{name:'Umumiy tayyorgarlik',tag:'Reaksiya va xavfsiz harakat',desc:'Turli sport yo‘nalishlari uchun umumiy poydevor: chidamlilik, koordinatsiya, muvozanat va o‘zini boshqarish.',focus:'Yengil kardio, oldinga-orqaga va yonlama qadamlar, muvozanat va tiklanish.',safe:'Maqsad mushtlashish emas: xavfni erta payqash, masofani saqlash, chekinish va yordam chaqirish.'}
];
let activeArt=0;
let data=read();
function dateKey(d=new Date()){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function read(){try{return JSON.parse(localStorage.getItem(STORE))||{start:dateKey(),done:{},reminder:'20:30'}}catch(e){return{start:dateKey(),done:{},reminder:'20:30'}}}
function save(){localStorage.setItem(STORE,JSON.stringify(data))}
function index(){const a=new Date((data.start||dateKey())+'T12:00:00'),b=new Date(dateKey()+'T12:00:00');return Math.floor((b-a)/86400000)%7}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function art(t){const p={
push:'<circle cx="25" cy="18" r="7"/><path d="M32 27 L53 37 L76 37 M53 37 L42 57 M53 37 L68 57 M25 25 L17 42 L7 42 M17 42 L23 58"/>',
squat:'<circle cx="48" cy="12" r="7"/><path d="M48 20 L48 39 L31 48 L26 64 M48 39 L64 48 L70 64 M48 25 L33 34 M48 25 L63 34"/>',
bridge:'<circle cx="17" cy="47" r="6"/><path d="M24 47 L48 34 L69 47 L80 47 M48 34 L48 58 M69 47 L74 61"/>',
plank:'<circle cx="18" cy="30" r="6"/><path d="M24 34 L55 42 L79 48 M40 39 L35 58 M72 46 L77 59"/>',
bird:'<circle cx="37" cy="15" r="6"/><path d="M37 22 L37 43 L18 43 M37 31 L56 18 M37 43 L22 60 M37 43 L61 58"/>',
super:'<circle cx="45" cy="29" r="6"/><path d="M39 34 L27 42 L12 31 M51 34 L63 42 L78 31 M27 42 L21 58 M63 42 L69 58"/>',
march:'<circle cx="46" cy="13" r="7"/><path d="M46 21 L46 42 L29 56 L18 56 M46 42 L63 55 L76 55 M46 27 L29 36 M46 27 L62 35"/>',
side:'<circle cx="46" cy="13" r="7"/><path d="M46 21 L46 43 L27 58 M46 43 L65 58 M46 27 L25 35 M46 27 L67 35"/>',
step:'<circle cx="46" cy="13" r="7"/><path d="M46 21 L46 42 L31 57 M46 42 L65 51 L78 51 M46 27 L28 36 M46 27 L64 34"/>',
jack:'<circle cx="46" cy="13" r="7"/><path d="M46 21 L46 47 M46 28 L18 12 M46 28 L74 12 M46 47 L20 65 M46 47 L72 65"/>',
cat:'<circle cx="22" cy="39" r="5"/><path d="M27 42 Q48 15 68 42 M30 44 L28 60 M65 44 L68 60"/>',
shoulder:'<circle cx="46" cy="13" r="7"/><path d="M46 21 L46 57 M46 30 L20 30 M46 30 L72 30"/>',
ankle:'<path d="M35 15 L35 45 L54 45 L66 58 M35 45 L25 60"/>',
balance:'<circle cx="46" cy="13" r="7"/><path d="M46 21 L46 43 L29 58 M46 43 L63 33 M46 27 L27 36 M46 27 L64 19"/>',
deadbug:'<circle cx="18" cy="42" r="6"/><path d="M24 42 L49 42 L68 23 M49 42 L66 59 M35 42 L27 20 M49 42 L58 19"/>',
calf:'<circle cx="46" cy="13" r="7"/><path d="M46 21 L46 43 L36 61 M46 43 L57 61 M46 27 L28 37 M46 27 L64 37"/>',
walk:'<circle cx="46" cy="13" r="7"/><path d="M46 21 L46 42 L29 59 M46 42 L63 57 M46 28 L28 36 M46 28 L64 35"/>',
breath:'<circle cx="46" cy="19" r="8"/><path d="M46 28 L46 59 M46 36 L27 47 M46 36 L65 47"/>'
};return '<svg viewBox="0 0 92 76" role="img" aria-label="Mashq tasviri"><g fill="none" stroke="#d7e5fa" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">'+(p[t]||p.walk)+'</g><path d="M6 68 H86" stroke="#52d6a0" stroke-width="2"/></svg>'}
function setup(){
 if(!document.getElementById('fitStyle')){const s=document.createElement('style');s.id='fitStyle';s.textContent='#fitnessView.active{display:block}.fit-hero,.fit-card{background:var(--panel);border:1px solid var(--line);border-radius:16px;padding:14px;margin:10px 0}.fit-hero{background:linear-gradient(135deg,#193b38,#111a2b);border-color:#28664f}.fit-ex{display:grid;grid-template-columns:78px 1fr;gap:11px;align-items:center}.fit-art{background:#1a2941;border:1px solid #30415d;border-radius:12px;display:grid;place-items:center;min-height:74px}.fit-art svg{width:74px;height:65px}.fit-ex h3{font-size:14px;margin:0 0 4px}.fit-meta,.fit-small{font-size:11px;color:var(--muted);line-height:1.5}.fit-detail{font-size:13px;color:#d8e1ef;margin:9px 0}.fit-detail b{color:var(--green)}.fit-check{display:flex;align-items:center;gap:9px;margin-top:9px;padding-top:9px;border-top:1px solid var(--line);font-size:13px}.fit-check input{width:20px;height:20px;accent-color:#52d6a0}.fit-day{display:flex;gap:5px;overflow:auto;padding:4px 0 8px}.fit-day button,.fit-btn{border:1px solid var(--line);background:#1a2941;color:var(--text);border-radius:10px;padding:9px 11px;font-size:12px}.fit-day button{flex:1;min-width:40px}.fit-day button.sel{background:#244538;color:#c6f4df;border-color:#3b8b68}.fit-row{display:flex;justify-content:space-between;gap:8px;align-items:center}.fit-progress{height:8px;background:#29364a;border-radius:20px;overflow:hidden;margin:9px 0}.fit-progress i{display:block;height:100%;background:var(--green)}.fit-tag{font-size:10px;color:#b8efd7;background:#173b30;padding:4px 8px;border-radius:20px}.fit-artnav{display:flex;gap:7px;flex-wrap:wrap;margin:10px 0}.fit-artnav .fit-btn.sel{background:#244538;border-color:#3b8b68;color:#c6f4df}.fit-martial h3{font-size:16px;margin:12px 0 5px}.fit-note{background:#172238;border-left:3px solid var(--gold);padding:11px;border-radius:0 10px 10px 0;font-size:12px;color:#dbe4f2;line-height:1.55}';document.head.appendChild(s)}
 const nav=document.querySelector('.tabs');if(nav&&!document.querySelector('[data-view="fitnessView"]')){const b=document.createElement('button');b.dataset.view='fitnessView';b.innerHTML='<span class="ico">💪</span>Jismoniy';b.onclick=()=>window.showFitness();nav.appendChild(b)}
 if(!document.getElementById('fitnessView')){const v=document.createElement('section');v.id='fitnessView';v.className='view';v.innerHTML='<div class="section"><h2>Jismoniy rivojlanish</h2><span>20:30 · mashg‘ulot</span></div><div id="fitContent"></div>';document.querySelector('main.wrap').appendChild(v)}
 render();
}
function render(){const root=document.getElementById('fitContent');if(!root)return;const i=index(),p=plans[i],done=data.done[dateKey()]||{},n=p.items.filter((x,j)=>done[j]).length,pc=Math.round(n/p.items.length*100);
 const ma=martialArts[activeArt];
 const martialHtml='<div class="fit-card fit-martial"><div class="fit-row"><b>Jang san’atlari tayyorgarligi</b><span class="fit-tag">Xavfsiz sport</span></div><p class="fit-small">Yo‘nalishni tanla. Bu bo‘lim jang qilish yoki odamga zarba berishni emas, sportga kerakli jismoniy poydevor va xavfsizlikni o‘rgatadi.</p><div class="fit-artnav">'+martialArts.map((a,j)=>'<button class="fit-btn '+(j===activeArt?'sel':'')+'" onclick="window.fitSelectArt('+j+')">'+a.name+'</button>').join('')+'</div><h3>'+ma.name+' — '+ma.tag+'</h3><p class="fit-small">'+ma.desc+'</p><div class="fit-detail"><b>Rivojlantirish:</b> '+ma.focus+'</div><div class="fit-note"><b>Xavfsizlik:</b> '+ma.safe+'</div><p class="fit-small">Zarbaning kuchi yoki odam tanasidagi nishonlarni tanlash bo‘yicha ko‘rsatmalar berilmaydi. Sport texnikasini faqat malakali murabbiy bilan, mos jihoz va nazorat ostida o‘rgan.</p></div>';

 root.innerHTML=martialHtml+'<div class="fit-hero"><div class="fit-row"><span class="fit-tag">'+days[i]+'</span><span class="fit-small">7 kunlik aylanuvchi reja</span></div><h2 style="margin:9px 0 4px">'+p.name+'</h2><div class="fit-meta">'+p.focus+'</div><div style="font-size:24px;font-weight:800;color:var(--green);margin-top:8px">20:30</div><div class="fit-meta">Taxminan '+p.minutes+' daqiqa · '+n+'/'+p.items.length+' mashq bajarildi</div><div class="fit-progress"><i style="width:'+pc+'%"></i></div><div class="fit-meta">'+pc+'% bajarildi</div></div>'+
 '<div class="fit-day">'+days.map((d,j)=>'<button class="'+(j===i?'sel':'')+'" onclick="window.fitShowDay('+j+')">'+String(j+1)+'</button>').join('')+'</div>'+
 '<div class="fit-card"><b>Mashg‘ulotdan oldin</b><p class="fit-small">4–5 daqiqa yengil qizish qil. Mashqlar orasida 45–90 soniya dam ol. Harakatni to‘g‘ri bajarish takrorlar sonidan muhim.</p></div>'+
 p.items.map((x,j)=>'<article class="fit-card"><div class="fit-ex"><div class="fit-art">'+art(x[0])+'</div><div><h3>'+esc(x[1])+'</h3><div class="fit-meta">'+esc(x[2])+'</div><div class="fit-meta">Rivojlantiradi: '+esc(x[3])+'</div></div></div><div class="fit-detail"><b>Qanday bajariladi:</b> '+esc(x[4])+'</div><div class="fit-detail"><b>Eslatma:</b> '+esc(x[5])+'</div><label class="fit-check"><input type="checkbox" '+(done[j]?'checked':'')+' onchange="window.fitToggle('+j+',this.checked)"><span>'+(done[j]?'Bajarildi':'Mashq bajarildi')+'</span></label></article>').join('')+
 '<div class="fit-card"><b>20:30 eslatmasi</b><p class="fit-small">Tanlangan vaqt: '+esc(data.reminder||'20:30')+'</p><div class="fit-row"><input id="fitTime" type="time" class="field" style="margin:0;max-width:145px" value="'+esc(data.reminder||'20:30')+'"><button class="fit-btn" onclick="window.fitReminder()">Eslatmani yoqish</button></div><p id="fitStatus" class="fit-small">Bildirishnoma ilova ochiq turganida tekshiriladi. Ilova yopiq bo‘lsa, aniq vaqtga kafolat yo‘q.</p></div>'+
 '<div class="fit-card"><b>60 daqiqalik uy mashg‘uloti</b><p class="fit-small">5 daqiqa yengil qizish · 20 daqiqa bugungi reja · 10 daqiqa past ta’sirli koordinatsiya va muvozanat · 10 daqiqa yengil harakatchanlik · 10 daqiqa dam va texnika nazariyasini o‘rganish · 5 daqiqa tinchlanish. Bugungi reja tugasa, qolgan vaqtni zo‘riqib mashq qilish bilan to‘ldirma.</p></div>'+
 '<div class="fit-card"><b>4 haftalik xavfsiz rivojlanish</b><p class="fit-small"><b>1-hafta:</b> harakatlarni yengil sur’atda o‘rgan, kerak bo‘lsa takrorlar sonining quyi chegarasidan boshla.</p><p class="fit-small"><b>2-hafta:</b> texnika buzilmasa, ayrim mashqlarga 1–2 takror qo‘shish mumkin. Hammasiga birdan qo‘shma.</p><p class="fit-small"><b>3-hafta:</b> sonni oshirishga shoshilmay, harakatni nazorat bilan va bir maromda bajar.</p><p class="fit-small"><b>4-hafta:</b> mashqlar hajmini taxminan uchdan birga kamaytirib, tiklanishga vaqt ber. Keyin holatingni baholab, keyingi siklni boshlash mumkin.</p><p class="fit-small">Har hafta bir xil natija bo‘lishi shart emas. Uyqu, ovqatlanish, maktab va umumiy holatingni hisobga ol. Og‘riq bo‘lsa, davom ettirma.</p></div>' +
 
 '<div class="fit-card"><b>Xavfli vaziyatda asosiy reja</b><p class="fit-small">Bir nechta odam tahdid qilsa, ularga qarshi olishishga urinma. Imkon bo‘lsa darhol uzoqlash, odamlar bor xavfsiz joyga kir, eshik yoki boshqa to‘siq ortiga o‘t, baland ovozda yordam so‘ra va ishonchli kattaga xabar ber. Bevosita xavf bo‘lsa O‘zbekistonda 102 yoki 112 ga qo‘ng‘iroq qil. Oldindan ota-ona yoki ishonchli kattalar bilan xavfsiz yo‘l va uchrashuv joyini kelishib ol.</p></div>'+
 '<div class="fit-card"><b>Xavfsizlik</b><div class="fit-note">O‘smirlar mashqlarni malakali murabbiy yoki mas’ul kattalar nazoratida bajarsin. Og‘riq, bosh aylanishi yoki noodatiy holsizlik bo‘lsa, mashqni to‘xtat. Dam olish ham rejaning bir qismi.</div></div>';
}
window.fitSelectArt=function(i){if(i<0||i>=martialArts.length)return;activeArt=i;render()};
window.showFitness=function(){document.querySelectorAll('.view').forEach(x=>x.classList.remove('active'));document.getElementById('fitnessView').classList.add('active');document.querySelectorAll('.tabs button').forEach(b=>b.classList.toggle('active',b.dataset.view==='fitnessView'));window.scrollTo(0,0);render()};
window.fitShowDay=function(i){const p=plans[i],root=document.getElementById('fitContent');root.innerHTML='<div class="fit-hero"><span class="fit-tag">'+days[i]+'</span><h2>'+p.name+'</h2><div class="fit-meta">'+p.focus+'</div><p class="fit-small">'+p.minutes+' daqiqa. Bu kunning mashqlarini ko‘rib chiq.</p></div>'+p.items.map(x=>'<article class="fit-card"><div class="fit-ex"><div class="fit-art">'+art(x[0])+'</div><div><h3>'+esc(x[1])+'</h3><div class="fit-meta">'+esc(x[2])+'</div><div class="fit-meta">Rivojlantiradi: '+esc(x[3])+'</div></div></div><div class="fit-detail"><b>Qanday bajariladi:</b> '+esc(x[4])+'</div><div class="fit-detail"><b>Eslatma:</b> '+esc(x[5])+'</div></article>').join('')+'<button class="fit-btn" onclick="window.showFitness()">Bugungi rejaga qaytish</button>'};
window.fitToggle=function(i,v){const k=dateKey();data.done[k]=data.done[k]||{};data.done[k][i]=v;save();const plan=plans[index()],all=plan.items.every((x,j)=>!!data.done[k][j]);try{const main=JSON.parse(localStorage.getItem('maqsadlar-yolida-v1')||'null');if(main&&main.days){main.days[k]=main.days[k]||{};main.days[k].health=all;localStorage.setItem('maqsadlar-yolida-v1',JSON.stringify(main));if(typeof window.render==='function')window.render();}}catch(e){}render()};
window.fitReminder=function(){const t=document.getElementById('fitTime').value||'20:30';data.reminder=t;save();const status=document.getElementById('fitStatus');if(!('Notification'in window)){status.textContent='Brauzer bildirishnomani qo‘llamaydi. Telefon Soat ilovasida ham 20:30 eslatma qo‘y.';return}Notification.requestPermission().then(p=>{status.textContent=p==='granted'?'Ruxsat berildi. Ilova ochiq turganida '+t+' da eslatadi. Ilova yopiq bo‘lsa kafolatlanmaydi.':'Ruxsat berilmadi. Telefon Soat ilovasida ham eslatma qo‘y.'})};
function checkReminder(){if(!('Notification'in window)||Notification.permission!=='granted')return;const n=new Date(),t=(data.reminder||'20:30').split(':'),k='fitness-notified-'+dateKey();if(n.getHours()===+t[0]&&n.getMinutes()===+t[1]&&!sessionStorage.getItem(k)){new Notification('Jismoniy rivojlanish',{body:'20:30 — bugungi mashg‘ulot vaqti. Rejangni ochib, xavfsiz mashq qil.'});sessionStorage.setItem(k,'1')}}
document.addEventListener('DOMContentLoaded',setup);if(document.readyState!=='loading')setup();setInterval(checkReminder,30000);
})();