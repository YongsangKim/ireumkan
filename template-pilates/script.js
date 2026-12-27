{
const S=window.SHOP,$=i=>document.getElementById(i),won=n=>n.toLocaleString('ko-KR')+'원';
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');

const studioBg=`<rect x="0" y="0" width="560" height="400" style="fill:var(--bg)"/><path d="M108 326 V108 A116 116 0 0 1 340 108 V326 Z" style="fill:var(--wall)"/><path d="M132 326 V114 A92 92 0 0 1 316 114 V326 Z" style="fill:var(--sun)" opacity=".45"/><line x1="224" y1="22" x2="224" y2="326" style="stroke:var(--bg)" stroke-width="5"/><line x1="130" y1="184" x2="318" y2="184" style="stroke:var(--bg)" stroke-width="5"/><rect x="0" y="326" width="560" height="74" style="fill:var(--panel)" opacity=".65"/><line x1="0" y1="326" x2="560" y2="326" style="stroke:var(--soft-line)" stroke-width="2"/><g transform="translate(466 196)"><rect x="14" y="88" width="38" height="42" rx="4" style="fill:var(--wood-d)"/><path d="M33 88 V32 M33 74 Q14 62 12 46 Q24 54 33 66 M33 60 Q52 46 56 32 Q44 40 33 52 M33 44 Q18 28 20 14 Q30 24 33 38" fill="none" stroke="#537A64" stroke-width="4" stroke-linecap="round"/><ellipse cx="14" cy="48" rx="9" ry="5" transform="rotate(-24 14 48)" fill="#628C74"/><ellipse cx="52" cy="34" rx="10" ry="5.5" transform="rotate(26 52 34)" fill="#537A64"/><ellipse cx="22" cy="18" rx="8" ry="4.5" transform="rotate(-30 22 18)" fill="#6E9980"/></g>`;

const poseSvg=id=>{
if(id==='reformer')return `<svg viewBox="0 0 560 400" aria-hidden="true">${studioBg}
<rect x="64" y="276" width="390" height="22" rx="4" style="fill:var(--wood)"/><rect x="64" y="294" width="390" height="6" style="fill:var(--wood-d)"/>
<rect x="82" y="298" width="14" height="44" rx="2" style="fill:var(--wood-d)"/><rect x="424" y="298" width="14" height="44" rx="2" style="fill:var(--wood-d)"/>
<line x1="78" y1="274" x2="438" y2="274" style="stroke:var(--pad)" stroke-width="3"/>
<path d="M96 276 Q104 268 112 276 T128 276 T144 276" fill="none" stroke="#C44D4D" stroke-width="3"/><path d="M96 284 Q104 276 112 284 T128 284 T144 284" fill="none" stroke="#3D78A8" stroke-width="3"/>
<rect x="148" y="256" width="186" height="18" rx="4" style="fill:var(--pad)"/><rect x="182" y="232" width="16" height="24" rx="4" style="fill:var(--pad)"/>
<path d="M412 276 L438 206 L446 210 L424 276 Z" style="fill:var(--pad)"/><circle cx="440" cy="208" r="7" style="fill:var(--wood-d)"/>
<path d="M84 246 L154 252" fill="none" style="stroke:var(--line)" stroke-width="2" stroke-dasharray="4 3"/>
<circle cx="144" cy="238" r="10" style="fill:var(--hair)"/><circle cx="164" cy="236" r="16" style="fill:var(--skin)"/><path d="M150 228 C154 218 172 218 178 228 C170 224 158 224 150 228 Z" style="fill:var(--hair)"/>
<rect x="176" y="232" width="14" height="12" rx="4" style="fill:var(--skin)"/>
<path d="M186 226 C214 224 246 232 278 232 L280 256 H186 Z" style="fill:var(--top-wear)"/>
<path d="M196 244 L256 248 L292 246" fill="none" style="stroke:var(--skin)" stroke-width="11" stroke-linecap="round"/><ellipse cx="296" cy="246" rx="8" ry="4.5" style="fill:var(--skin)"/>
<path d="M276 234 L350 182 C356 178 364 180 370 184 L434 202 L428 214 L360 198 L282 256 Z" style="fill:var(--leg-wear)"/>
<path d="M280 238 L344 196 L426 208 L422 218 L348 210 L284 256 Z" style="fill:var(--pad)" opacity=".65"/>
<ellipse cx="436" cy="206" rx="11" ry="6" transform="rotate(-14 436 206)" style="fill:var(--skin)"/>
</svg>`;

if(id==='mat')return `<svg viewBox="0 0 560 400" aria-hidden="true">${studioBg}
<rect x="68" y="316" width="386" height="16" rx="8" style="fill:var(--accent)" opacity=".32"/>
<circle cx="436" cy="306" r="22" fill="none" style="stroke:var(--accent)" stroke-width="5"/><circle cx="96" cy="304" r="15" style="fill:var(--wood)" opacity=".85"/>
<circle cx="152" cy="144" r="10" style="fill:var(--hair)"/><circle cx="170" cy="154" r="17" style="fill:var(--skin)"/><path d="M156 142 C164 134 182 138 186 150 C176 144 166 144 156 142 Z" style="fill:var(--hair)"/>
<path d="M178 168 L188 182 L174 188 L166 174 Z" style="fill:var(--skin)"/>
<path d="M172 182 C192 212 208 248 232 284 L256 276 C238 242 222 206 200 176 Z" style="fill:var(--top-wear)"/>
<path d="M232 284 C244 298 258 302 272 294 L378 184 L366 172 L256 274 Z" style="fill:var(--leg-wear)"/>
<path d="M242 296 L390 198 L382 188 L266 286 Z" style="fill:var(--pad)" opacity=".7"/>
<ellipse cx="378" cy="174" rx="11" ry="5.5" transform="rotate(-42 378 174)" style="fill:var(--skin)"/>
<path d="M196 196 L262 202 L316 198" fill="none" style="stroke:var(--skin)" stroke-width="11" stroke-linecap="round"/><ellipse cx="322" cy="198" rx="9" ry="5" style="fill:var(--skin)"/>
</svg>`;

if(id==='align')return `<svg viewBox="0 0 560 400" aria-hidden="true">${studioBg}
<rect x="80" y="316" width="360" height="16" rx="8" style="fill:var(--wood)" opacity=".45"/>
<rect x="92" y="294" width="46" height="22" rx="4" style="fill:var(--wood-d)" opacity=".75"/>
<circle cx="322" cy="134" r="10" style="fill:var(--hair)"/><circle cx="304" cy="142" r="17" style="fill:var(--skin)"/><path d="M292 130 C302 122 318 126 320 140 C310 134 300 132 292 130 Z" style="fill:var(--hair)"/>
<path d="M294 156 L282 172 L296 180 L306 164 Z" style="fill:var(--skin)"/>
<path d="M282 168 C252 198 242 238 246 282 L278 282 C276 244 286 210 308 184 Z" style="fill:var(--top-wear)"/>
<path d="M276 176 C252 118 286 84 344 108" fill="none" style="stroke:var(--skin)" stroke-width="11" stroke-linecap="round"/><ellipse cx="348" cy="110" rx="8" ry="5" transform="rotate(22 348 110)" style="fill:var(--skin)"/>
<path d="M298 190 L334 252 L356 314" fill="none" style="stroke:var(--skin)" stroke-width="11" stroke-linecap="round"/><ellipse cx="358" cy="316" rx="10" ry="5" style="fill:var(--skin)"/>
<path d="M246 282 L176 306 C168 310 172 320 184 320 H298 C306 320 308 308 296 302 L278 282 Z" style="fill:var(--leg-wear)"/>
<ellipse cx="174" cy="314" rx="10" ry="6" style="fill:var(--skin)"/>
</svg>`;

if(id==='cadillac')return `<svg viewBox="0 0 560 400" aria-hidden="true">${studioBg}
<path d="M74 342 V72 H436 V342" fill="none" style="stroke:var(--pad)" stroke-width="6"/><line x1="74" y1="72" x2="436" y2="72" style="stroke:var(--pad)" stroke-width="5"/>
<rect x="74" y="264" width="362" height="22" rx="3" style="fill:var(--wood)"/><rect x="74" y="250" width="362" height="14" rx="3" style="fill:var(--pad)"/>
<line x1="364" y1="72" x2="334" y2="188" style="stroke:var(--accent)" stroke-width="4"/><circle cx="334" cy="188" r="6" style="fill:var(--accent)"/>
<line x1="210" y1="72" x2="210" y2="112" style="stroke:var(--wood-d)" stroke-width="2.5"/><ellipse cx="210" cy="118" rx="14" ry="6" fill="none" style="stroke:var(--wood-d)" stroke-width="3"/>
<circle cx="164" cy="142" r="10" style="fill:var(--hair)"/><circle cx="184" cy="146" r="17" style="fill:var(--skin)"/><path d="M170 134 C178 126 196 130 200 144 C190 138 178 136 170 134 Z" style="fill:var(--hair)"/>
<rect x="180" y="160" width="14" height="14" rx="4" style="fill:var(--skin)"/>
<path d="M174 174 C176 208 182 232 204 252 H234 C222 228 214 202 206 172 Z" style="fill:var(--top-wear)"/>
<path d="M202 186 L272 192 L332 188" fill="none" style="stroke:var(--skin)" stroke-width="11" stroke-linecap="round"/><ellipse cx="334" cy="188" rx="8" ry="5" style="fill:var(--skin)"/>
<path d="M204 252 H388 L384 238 H234 Z" style="fill:var(--leg-wear)"/><ellipse cx="394" cy="242" rx="10" ry="6" transform="rotate(-12 394 242)" style="fill:var(--skin)"/>
</svg>`;

return `<svg viewBox="0 0 560 400" aria-hidden="true">${studioBg}
<rect x="86" y="276" width="346" height="22" rx="4" style="fill:var(--wood)"/><rect x="104" y="298" width="14" height="44" rx="2" style="fill:var(--wood-d)"/><rect x="400" y="298" width="14" height="44" rx="2" style="fill:var(--wood-d)"/><rect x="148" y="256" width="166" height="18" rx="4" style="fill:var(--pad)"/><rect x="176" y="234" width="14" height="22" rx="4" style="fill:var(--pad)"/><path d="M396 276 L418 214" style="stroke:var(--pad)" stroke-width="6" stroke-linecap="round"/><ellipse cx="144" cy="332" rx="26" ry="12" style="fill:var(--accent)" opacity=".45"/>
</svg>`;
};

const teacherSvg=()=>`<svg viewBox="0 0 250 250" role="img" aria-label="강사 일러스트"><rect width="250" height="250" style="fill:var(--panel)"/><circle cx="125" cy="84" r="32" style="fill:var(--skin)"/><circle cx="125" cy="48" r="14" style="fill:var(--hair)"/><path d="M93 78 C96 50 116 44 134 46 C150 48 158 64 156 80 C144 64 128 60 106 66 Z" style="fill:var(--hair)"/><rect x="114" y="112" width="22" height="24" style="fill:var(--skin)"/><path d="M62 250 C66 172 90 136 125 136 C160 136 184 172 188 250 Z" style="fill:var(--top-wear)"/><path d="M104 138 Q125 156 146 138" fill="none" style="stroke:var(--skin)" stroke-width="5"/></svg>`;

const frontSvg=()=>`<svg viewBox="0 0 620 440" role="img" aria-label="큰 창문과 리포머가 보이는 필라테스 스튜디오"><rect x="30" y="36" width="560" height="390" style="fill:var(--surface);stroke:var(--line)" stroke-width="2"/><rect x="20" y="24" width="580" height="18" style="fill:var(--accent)"/><text x="310" y="94" text-anchor="middle" font-size="34" style="fill:var(--ink);font-family:'Sunflower','Malgun Gothic',sans-serif;font-weight:700">${esc(S.name)}</text><rect x="66" y="132" width="330" height="224" rx="8" style="fill:var(--panel);stroke:var(--line)" stroke-width="2"/><path d="M110 356 L194 132 H234 L150 356 Z" fill="#fff" opacity=".25"/><rect x="104" y="294" width="124" height="14" rx="3" style="fill:var(--wood)"/><rect x="248" y="294" width="124" height="14" rx="3" style="fill:var(--wood)"/><rect x="424" y="132" width="132" height="294" rx="4" style="fill:var(--panel);stroke:var(--line)" stroke-width="2"/><circle cx="444" cy="306" r="5" style="fill:var(--accent)"/><line x1="0" y1="426" x2="620" y2="426" style="stroke:var(--line)" stroke-width="3"/></svg>`;

document.title=S.name;
document.querySelectorAll('[data-shop]').forEach(e=>e.textContent=S[e.dataset.shop]);
$('tel').textContent=S.phone;$('tel').href='tel:'+S.phone.replace(/[^\d+]/g,'');

const KEY_PL='pilates-plan';
let themeId=S.themes.some(t=>t.id===S.start)?S.start:S.themes[0].id;
let day=S.days.includes(S.initialDay)?S.initialDay:S.days[1];
let slot=S.slots.includes(S.initialSlot)?S.initialSlot:S.slots[0];
let passCount=S.passes.some(p=>p.count===S.initialPass)?S.initialPass:S.passes[0].count;
let touched=false;

$('themes').innerHTML=S.themes.map(t=>`<button type="button" data-theme="${t.id}" aria-pressed="${t.id===themeId}">${esc(t.name)}</button>`).join('');
$('days').innerHTML=S.days.map(d=>`<button type="button" data-day="${d}" class="${S.hours[d]?'':'off-day'}" aria-pressed="${d===day}">${d}</button>`).join('');
$('slots').innerHTML=S.slots.map(sl=>`<button type="button" data-slot="${sl}" aria-pressed="${sl===slot}">${sl}</button>`).join('');
$('passes').innerHTML=S.passes.map(p=>`<button type="button" data-pass="${p.count}" aria-pressed="${p.count===passCount}"><span>${esc(p.label)}</span><span class="pass-sub">${Math.round(p.total/p.count).toLocaleString('ko-KR')}원/회</span></button>`).join('');

$('classList').innerHTML=Object.values(S.classes).map(c=>`<li><span class="pr-name">${esc(c.name)}</span><span class="pr-val">${c.min}분</span><span class="pr-sub">${esc(c.note)}</span></li>`).join('');
$('passList').innerHTML=S.passes.map(p=>`<li><span class="pr-name">${esc(p.label)} (${esc(p.valid)})</span><span class="pr-val">${won(p.total)}</span><span class="pr-sub">1회당 ${won(Math.round(p.total/p.count))}</span></li>`).join('');
$('spaceGrid').innerHTML=S.spaces.map((sp,i)=>`<article class="space-card"><div class="space-art${sp.image?' photo':''}">${sp.image?`<img src="${esc(sp.image)}" alt="${esc(sp.title)}" data-space-img="${i}">`:poseSvg(sp.id)}</div><div class="space-body"><h3>${esc(sp.title)}</h3><p>${esc(sp.caption)}</p></div></article>`).join('');
if(S.photoNote&&S.spaces.some(sp=>sp.image)){$('photoNote').textContent=S.photoNote;$('photoNote').hidden=false}
$('spaceGrid').querySelectorAll('[data-space-img]').forEach(img=>img.addEventListener('error',e=>{const i=Number(img.dataset.spaceImg),sp=S.spaces[i],box=img.parentElement;if(!e.target.isConnected||!box||!sp)return;box.classList.remove('photo');box.innerHTML=poseSvg(sp.id);if(!$('spaceGrid').querySelector('.space-art.photo'))$('photoNote').hidden=true},{once:true}));
$('teacherArt').innerHTML=S.instructor.image?`<img src="${esc(S.instructor.image)}" alt="${esc(S.instructor.name)}">`:teacherSvg();
$('teacherBio').innerHTML=`<p class="role">${esc(S.instructor.role)}</p><h2>${esc(S.instructor.name)}</h2><p>${esc(S.instructor.bio)}</p>`;
$('front').innerHTML=frontSvg();

const form=$('form'),KEY='pilates-ask',kinds=['체험 수업','정규 수강권','1:1 개인 레슨','그 밖의 문의'],result=$('result');
$('kinds').innerHTML=kinds.map((k,i)=>`<label class="chip"><input type="radio" id="k-${i}" name="종류" value="${k}"${i?'':' checked'}>${k}</label>`).join('');
const read=()=>Object.fromEntries(new FormData(form));
const setKind=v=>form.querySelectorAll('[type=radio]').forEach(r=>r.checked=r.value===v);
const save=()=>{try{sessionStorage.setItem(KEY,JSON.stringify(read()))}catch{}};

const curPass=()=>S.passes.find(p=>p.count===passCount)||S.passes[0];
const curClassId=()=>(S.timetable[day]&&S.timetable[day][slot])||null;
const emptyReason=(d,sl)=>{
if(!S.hours[d])return S.emptyReasons.closedDay;
if(sl==='13:00')return S.emptyReasons.breakSlot;
if(d==='일'&&sl==='09:00')return S.emptyReasons.sundayMorning;
return (d==='토'||d==='일')&&sl==='19:00'?S.emptyReasons.weekendEvening:'이 시간에는 수업이 없습니다.';
};

const nearestOpen=(d,sl)=>{
const curIdx=S.slots.indexOf(sl);
const sameDay=S.slots.map((s,i)=>({d,s,cid:S.timetable[d]&&S.timetable[d][s],dist:Math.abs(i-curIdx)})).filter(x=>x.cid).sort((a,b)=>a.dist-b.dist);
if(sameDay.length)return sameDay[0];
const dIdx=S.days.indexOf(d);
for(let step=1;step<S.days.length;step++){
const nd=S.days[(dIdx+step)%S.days.length];
const found=S.slots.find(s=>S.timetable[nd]&&S.timetable[nd][s]);
if(found)return {d:nd,s:found,cid:S.timetable[nd][found]};
}
return null;
};

const orderSummary=()=>{
const p=curPass(),unit=Math.round(p.total/p.count),cid=curClassId();
const cls=cid?S.classes[cid].name:'수업 없음(다른 시간 조율 희망)';
return `[체험 문의] ${day}요일 ${slot} ${cls} / ${p.label} ${won(p.total)} (1회당 ${won(unit)})`;
};

const syncText=()=>{
const ta=$('f-text');
const stripped=ta.value.replace(/^\[체험 문의\][^\n]*\n*/gm,'').replace(/^\n+/,'');
const line=orderSummary();
ta.value=stripped?`${line}\n\n${stripped}`:line;
save();
};

const savePlan=()=>{if(!touched)return;try{sessionStorage.setItem(KEY_PL,JSON.stringify({day,slot,passCount,themeId,touched:true}))}catch{}};

let jumpTarget=null;

const brokenPhoto=new Set();
const photoOf=cls=>cls&&cls.image&&!brokenPhoto.has(cls.image)?cls.image:null;
const showPose=(cid,cls)=>{
const img=photoOf(cls),box=$('poseArt');
box.classList.toggle('photo',!!img);
box.innerHTML=img?`<img src="${esc(img)}" alt="${esc(cls.name)} 사진">${S.photoNote?`<small>${esc(S.photoNote)}</small>`:''}`:poseSvg(cid||'rest');
box.setAttribute('aria-label',cls?`${cls.name} 필라테스 동작 ${img?'사진':'그림'}`:'수업이 없는 정비 시간 스튜디오 그림');
if(img)box.firstChild.addEventListener('error',e=>{brokenPhoto.add(img);if(e.target.isConnected)showPose(cid,cls)},{once:true});
};

const updateUI=sync=>{
const p=curPass(),unit=Math.round(p.total/p.count),cid=curClassId();
const cls=cid?S.classes[cid]:null;
showPose(cid,cls);
$('className').textContent=cls?`${day}요일 ${slot} · ${cls.name}`:`${day}요일 ${slot} · 수업 없음`;
$('classDesc').textContent=cls?cls.note:emptyReason(day,slot);
$('passTotal').textContent=won(p.total);
$('passUnit').textContent=`${p.label} · 1회당 ${won(unit)}`;
$('heroCta').textContent=cls?'이 시간으로 체험 문의':'다른 시간 문의하기';
$('f-class').value=`${day}요일 ${slot} · ${cls?cls.name:'다른 시간 조율'}`;$('f-pass').value=p.label;$('f-won').value=won(p.total);

const jb=$('jumpBtn');
if(!cls){
jumpTarget=nearestOpen(day,slot);
if(jumpTarget){
jb.hidden=false;
jb.textContent=jumpTarget.d===day?`가장 가까운 ${jumpTarget.s} (${S.classes[jumpTarget.cid].name})로 옮기기`:`가장 가까운 ${jumpTarget.d}요일 ${jumpTarget.s} (${S.classes[jumpTarget.cid].name})로 옮기기`;
}else{jb.hidden=true}
}else{
jumpTarget=null;
jb.hidden=true;
}

document.querySelectorAll('#days button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.day===day?'true':'false'));
document.querySelectorAll('#slots button').forEach(b=>{
const sl=b.dataset.slot,has=Boolean(S.timetable[day]&&S.timetable[day][sl]);
b.setAttribute('aria-pressed',sl===slot?'true':'false');
b.classList.toggle('empty-slot',!has);
});
document.querySelectorAll('#passes button').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.pass)===passCount?'true':'false'));
document.querySelectorAll('#themes button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.theme===themeId?'true':'false'));

$('slip').innerHTML=`<div class="slip-head"><strong>${day}요일 ${slot} · ${esc(cls?cls.name:'다른 시간 조율')}</strong><span class="slip-total">${won(p.total)}</span></div><p class="slip-body">${esc(p.label)} (1회당 ${won(unit)}, ${esc(p.valid)})<br>${esc(cls?cls.note:emptyReason(day,slot))}</p>`;

if(sync)syncText();
savePlan();
};

const paint=id=>{
const t=S.themes.find(x=>x.id===id)||S.themes[0];
themeId=t.id;
document.body.dataset.d=t.id;
updateUI(false);
};
window.paintShop=paint;

$('themes').addEventListener('click',e=>{const b=e.target.closest('[data-theme]');if(b)paint(b.dataset.theme)});
$('days').addEventListener('click',e=>{const b=e.target.closest('[data-day]');if(b){day=b.dataset.day;touched=true;updateUI(true)}});
$('slots').addEventListener('click',e=>{const b=e.target.closest('[data-slot]');if(b){slot=b.dataset.slot;touched=true;updateUI(true)}});
$('passes').addEventListener('click',e=>{const b=e.target.closest('[data-pass]');if(b){passCount=Number(b.dataset.pass);touched=true;updateUI(true)}});
$('jumpBtn').addEventListener('click',()=>{
if(!jumpTarget)return;
day=jumpTarget.d;slot=jumpTarget.s;touched=true;updateUI(true);
const btn=document.querySelector(`#slots [data-slot="${slot}"]`);
if(btn)btn.focus();
});

try{
const oldForm=JSON.parse(sessionStorage.getItem(KEY)||'null');
if(oldForm)for(const [k,v] of Object.entries(oldForm))k==='종류'?setKind(v):form.elements[k]&&(form.elements[k].value=v);
}catch{}

try{
const oldP=JSON.parse(sessionStorage.getItem(KEY_PL)||'null');
if(oldP&&oldP.touched){
touched=true;
if(oldP.themeId&&S.themes.some(t=>t.id===oldP.themeId))themeId=oldP.themeId;
if(oldP.day&&S.days.includes(oldP.day))day=oldP.day;
if(oldP.slot&&S.slots.includes(oldP.slot))slot=oldP.slot;
if(oldP.passCount&&S.passes.some(p=>p.count===oldP.passCount))passCount=oldP.passCount;
}
}catch{}

document.body.dataset.d=themeId;
updateUI(touched);

const nav=$('nav'),more=$('more'),menu=on=>{nav.classList.toggle('on',on);more.setAttribute('aria-expanded',on);more.textContent=on?'닫기':'메뉴'};
more.onclick=()=>menu(!nav.classList.contains('on'));nav.onclick=()=>menu(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('on')){menu(false);more.focus()}});

const status=(day,time)=>{const h=S.hours[day];if(!h)return '오늘은 쉽니다';if(time<h[0])return `오늘 ${h[0]}에 엽니다`;return time<h[1]?`지금 영업 중, ${h[1]}까지`:'오늘 영업을 마쳤습니다'};
const clock=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat('ko-KR',{timeZone:'Asia/Seoul',weekday:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).map(x=>[x.type,x.value]));
$('open').textContent=status(p.weekday,p.hour+':'+p.minute);
$('hours').innerHTML=Object.entries(S.hours).map(([d,h])=>`<tr${d===p.weekday?' class="today"':''}><th scope="row">${d}요일${d===p.weekday?' (오늘)':''}</th><td>${h?h.join(' – '):'휴무'}</td></tr>`).join('')};
clock();setInterval(clock,60000);

form.addEventListener('input',()=>{result.textContent='';save()});
document.querySelectorAll('[data-kind]').forEach(a=>a.addEventListener('click',()=>{setKind(a.dataset.kind);save()}));
form.addEventListener('submit',async e=>{e.preventDefault();const v=read(),send=$('send');
if(!S.formUrl){result.textContent='견본 화면이라 문의를 실제로 보내지 않았습니다.';return}
send.disabled=true;result.textContent='보내는 중입니다.';
try{const r=await fetch(S.formUrl,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(v)}),j=await r.json().catch(()=>({}));
if(!r.ok||String(j.success)==='false')throw 0;form.reset();try{sessionStorage.removeItem(KEY)}catch{}result.textContent='문의를 보냈습니다. 확인하고 연락드리겠습니다.'}
catch{result.textContent=`문의를 보내지 못했습니다. ${S.phone}로 전화해 주세요.`}
send.disabled=false});
}
