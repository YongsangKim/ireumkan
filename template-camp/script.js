{
const S=window.SHOP,$=i=>document.getElementById(i),won=n=>n.toLocaleString('ko-KR')+'원';
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');

const treeSvg=(x,y,sc,night)=>{
const c1=night?'#132920':'#285936',c2=night?'#1E3D30':'#3B784A',tr=night?'#291E16':'#5C3F28';
return `<g transform="translate(${x} ${y}) scale(${sc})"><rect x="-3" y="8" width="6" height="14" fill="${tr}"/><polygon points="0,-24 -16,0 16,0" fill="${c2}"/><polygon points="0,-12 -20,12 20,12" fill="${c1}"/></g>`;
};

const tentSvg=(x,y,night)=>{
const glow=night?`<ellipse cx="0" cy="4" rx="54" ry="30" fill="url(#lanternGlow)"/>`:'';
const body1=night?'#E3B76B':'#F2E5C9';
const body2=night?'#B8843E':'#D6C29B';
const door=night?'#FFE294':'#4A392C';
return `<g transform="translate(${x} ${y})">
${glow}
<ellipse cx="2" cy="14" rx="34" ry="11" fill="#000" opacity=".28"/>
<line x1="-34" y1="12" x2="-22" y2="-10" stroke="${night?'#D9C59E':'#6B5A48'}" stroke-width="1.2" opacity=".7"/>
<line x1="34" y1="12" x2="22" y2="-10" stroke="${night?'#D9C59E':'#6B5A48'}" stroke-width="1.2" opacity=".7"/>
<path d="M-28 12 L-8 -22 L18 -18 L28 12 Z" fill="${body2}" stroke="#3D2C1E" stroke-width="1.5"/>
<path d="M-28 12 L-8 -22 L4 14 Z" fill="${body1}" stroke="#3D2C1E" stroke-width="1.5"/>
<path d="M-19 12 L-8 -16 M-11 12 L-5 -16 M8 -18 L18 11" stroke="#8C6E48" stroke-width="1.1" opacity=".55"/>
<path d="M-14 13 L-8 -6 L-2 13 Z" fill="${door}"/>
<circle cx="18" cy="4" r="4" fill="${night?'#FFE382':'#D97828'}" stroke="#3D2C1E" stroke-width="1.2"/>
${night?'<circle cx="18" cy="4" r="10" fill="#FFE382" opacity=".4"/>':''}
</g>`;
};

const campMapSvg=(siteId,mode)=>{
const night=mode==='night';
const skyTop=night?'#0C1324':'#7DB8D9';
const skyBot=night?'#1A2945':'#C9E4F0';
const hill1=night?'#182C26':'#5E9462';
const hill2=night?'#1F382F':'#7BB076';
const ground=night?'#1D332B':'#82B378';
const stream1=night?'#1C3B57':'#4A9BC9';
const stream2=night?'#2E5980':'#8AD0F0';
const stars=night?[[62,28,1.8],[128,44,1.3],[196,22,2],[264,38,1.4],[340,26,1.8],[416,42,1.5],[488,24,2],[562,36,1.6],[596,62,1.3],[88,66,1.2]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#FFF7D6" opacity=".88"/>`).join('')+`<path d="M518 32 A16 16 0 1 0 536 52 A12 12 0 1 1 518 32 Z" fill="#FFF2B8"/>`:`<circle cx="520" cy="48" r="22" fill="#FFE68A" opacity=".9"/>`;
const trees=[[56,136,1.1],[88,118,0.9],[170,116,1.0],[272,126,1.15],[312,158,0.9],[68,214,1.05],[254,224,0.85],[368,142,0.95],[586,154,0.9]].map(([x,y,s])=>treeSvg(x,y,s,night)).join('');
const spots=S.sites.map(st=>{
const on=st.id===siteId;
const padFill=st.zone==='숲'?(night?'#3A3228':'#C4A67C'):st.zone==='물가'?(night?'#333E47':'#C9C2B4'):(night?'#29473A':'#A2C98A');
const marker=on?tentSvg(st.x,st.y-4,night):`<ellipse cx="${st.x}" cy="${st.y}" rx="28" ry="14" fill="${padFill}" stroke="${night?'#9AB0A6':'#3D5943'}" stroke-width="1.8" stroke-dasharray="4 3"/>`;
const badgeY=st.y+26,wide=[...st.name].reduce((n,x)=>n+(x.charCodeAt(0)>255?11:6),12);
return `<g class="map-spot" data-map-site="${esc(st.id)}">
${marker}
<g class="spot-label" style="transform-origin:${st.x}px ${badgeY-12}px"><rect x="${st.x-wide/2}" y="${badgeY-12}" width="${wide}" height="19" rx="4" fill="${on?(night?'#F29F4B':'#A83814'):(night?'#111926':'#FFFFFF')}" opacity=".94"/>
<text x="${st.x}" y="${badgeY+1}" text-anchor="middle" font-size="11" font-weight="700" fill="${on?(night?'#141B29':'#FFF8F2'):(night?'#EFF2F7':'#132624')}">${esc(st.name)}</text></g>
</g>`;
}).join('');
const sel=S.sites.find(x=>x.id===siteId)||S.sites[0];
const bank=night?'#3A403E':'#CFC5B0';
const pebbles=[[88,286,5],[112,306,4],[176,304,5],[224,296,4],[252,316,5],[334,312,4],[364,294,5],[412,308,4],[478,296,5],[516,288,4],[546,302,5]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${(r*0.55).toFixed(1)}" fill="${night?'#57605C':'#A89D86'}" opacity=".65"/>`).join('');
return `<svg viewBox="0 0 640 440" role="img" aria-label="${night?'밤':'낮'} 캠핑장 지도, ${esc(sel.name)} 자리에 텐트가 펴져 있음">
<defs>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${skyTop}"/><stop offset="100%" stop-color="${skyBot}"/></linearGradient>
<radialGradient id="lanternGlow" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#FFE082" stop-opacity=".75"/><stop offset="60%" stop-color="#F29F4B" stop-opacity=".28"/><stop offset="100%" stop-color="#F29F4B" stop-opacity="0"/></radialGradient>
</defs>
<rect width="640" height="140" fill="url(#sky)"/>
${stars}
<path d="M0 118 Q160 72 340 108 T640 96 V440 H0 Z" fill="${hill1}"/>
<path d="M320 116 Q480 86 640 132 V290 H320 Z" fill="${hill2}"/>
<path d="M0 156 Q240 124 440 176 T640 240 V440 H0 Z" fill="${ground}"/>
<path d="M0 264 Q190 250 370 268 T640 254 V372 H0 Z" fill="${bank}"/>
${pebbles}
<path d="M0 362 Q180 340 350 364 T640 344 V440 H0 Z" fill="${stream1}"/>
<path d="M36 392 Q130 376 220 396 M280 408 Q370 390 460 404 M490 382 Q560 370 616 386" fill="none" stroke="${stream2}" stroke-width="4" stroke-linecap="round" opacity=".65"/>
<g fill="${night?'#4E5D66':'#D6CFC0'}"><ellipse cx="378" cy="382" rx="14" ry="7"/><ellipse cx="394" cy="400" rx="12" ry="6"/><ellipse cx="408" cy="418" rx="13" ry="6"/></g>
${trees}
${spots}
</svg>`;
};

const infoSvg=id=>{
if(id==='shower')return `<svg viewBox="0 0 360 270" role="img" aria-label="온수 샤워실 그림"><rect width="360" height="270" style="fill:var(--panel)"/><rect x="86" y="76" width="188" height="144" rx="6" style="fill:var(--surface);stroke:var(--line)" stroke-width="3"/><path d="M72 86 L180 34 L288 86 Z" style="fill:var(--ink)"/><path d="M150 132 Q180 108 210 132 M162 154 L156 184 M180 154 L180 188 M198 154 L204 184" fill="none" style="stroke:var(--accent)" stroke-width="5" stroke-linecap="round"/></svg>`;
if(id==='fire')return `<svg viewBox="0 0 360 270" role="img" aria-label="화로와 모닥불 그림"><rect width="360" height="270" style="fill:var(--panel)"/><path d="M110 184 H250 L228 222 H132 Z" style="fill:var(--ink)"/><path d="M180 74 Q224 128 206 180 H154 Q136 128 180 74 Z" fill="#E86228"/><path d="M180 112 Q204 146 194 180 H166 Q156 146 180 112 Z" fill="#F7C948"/></svg>`;
return `<svg viewBox="0 0 360 270" role="img" aria-label="입실과 퇴실 시계 그림"><rect width="360" height="270" style="fill:var(--panel)"/><circle cx="180" cy="135" r="76" style="fill:var(--surface);stroke:var(--line)" stroke-width="4"/><line x1="180" y1="135" x2="180" y2="82" style="stroke:var(--ink)" stroke-width="5" stroke-linecap="round"/><line x1="180" y1="135" x2="220" y2="152" style="stroke:var(--accent)" stroke-width="5" stroke-linecap="round"/></svg>`;
};

document.title=S.name;
document.querySelectorAll('[data-shop]').forEach(e=>e.textContent=S[e.dataset.shop]);
$('tel').textContent=S.phone;$('tel').href='tel:'+S.phone.replace(/[^\d+]/g,'');

const paint=id=>{
const t=S.themes.find(x=>x.id===id)||S.themes[0];
document.body.dataset.d=t.id;
document.querySelectorAll('[data-theme]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.theme===t.id)));
};
$('themes').innerHTML=S.themes.map(t=>`<button type="button" data-theme="${esc(t.id)}" aria-pressed="${t.id===S.start}">${esc(t.name)}</button>`).join('');
$('themes').addEventListener('click',e=>{const b=e.target.closest('[data-theme]');if(b)paint(b.dataset.theme)});
paint(S.start);
window.paintShop=paint;

let siteId=S.startSite,mode=S.startMode,people=S.startPeople,nights=S.startNights,lastAuto='';
const rentals=new Set(S.startRentals);
const CAMP_KEY='shop-camp-state';
const form=$('form'),KEY='camp-ask',kinds=['자리 예약 문의','단체 이용','장비 대여','그 밖의 문의'],result=$('result');
$('kinds').innerHTML=kinds.map((k,i)=>`<label class="chip"><input type="radio" id="k-${i}" name="종류" value="${k}"${i?'':' checked'}>${k}</label>`).join('');
const read=()=>Object.fromEntries(new FormData(form));
const setKind=v=>form.querySelectorAll('[type=radio]').forEach(r=>r.checked=r.value===v);
const save=()=>{try{sessionStorage.setItem(KEY,JSON.stringify(read()))}catch{}};
const saveState=()=>{try{sessionStorage.setItem(CAMP_KEY,JSON.stringify({siteId,mode,people,nights,rentals:[...rentals],lastAuto}))}catch{}};
try{const old=JSON.parse(sessionStorage.getItem(KEY)||'null');if(old)for(const [k,v] of Object.entries(old))k==='종류'?setKind(v):form.elements[k]&&(form.elements[k].value=v)}catch{}
let hadSaved=false;
try{const saved=JSON.parse(sessionStorage.getItem(CAMP_KEY)||'null');if(saved){if(S.sites.some(x=>x.id===saved.siteId))siteId=saved.siteId;if(saved.mode==='day'||saved.mode==='night')mode=saved.mode;if(Number.isInteger(saved.people)&&saved.people>=1&&saved.people<=6)people=saved.people;if(Number.isInteger(saved.nights)&&saved.nights>=1&&saved.nights<=3)nights=saved.nights;if(Array.isArray(saved.rentals)){rentals.clear();saved.rentals.forEach(id=>{if(S.rentals.some(r=>r.id===id))rentals.add(id)})}if(typeof saved.lastAuto==='string')lastAuto=saved.lastAuto;hadSaved=true}}catch{}

const calcCamp=()=>{
const st=S.sites.find(x=>x.id===siteId)||S.sites[0];
const pickedRent=S.rentals.filter(r=>rentals.has(r.id));
const total=st.price*nights+pickedRent.reduce((s,r)=>s+r.price,0);
const rentText=pickedRent.length?pickedRent.map(r=>r.name).join(', '):'대여 없음';
const over=people>st.max;
const alt=S.sites.filter(x=>x.max>=people).map(x=>x.name).slice(0,2).join(', ');
const warn=over?`${st.name} 자리는 최대 ${st.max}명까지 묵을 수 있어 ${people}명은 이용이 어렵습니다.${alt?` ${alt} 자리를 골라 보세요.`:''}`:'';
const line=`${st.name} (${st.zone} · ${people}명 · ${nights}박 · ${rentText}${over?' · 인원 초과, 자리 상담 필요':''}), 예상 합계 ${won(total)}`;
return {st,total,rentText,over,warn,line};
};

const syncTextArea=()=>{
const ta=$('f-text');
const {line}=calcCamp();
const cur=ta.value;
let next=cur;
if(lastAuto&&cur.includes(lastAuto)){
next=cur.replace(lastAuto,line);
}else if(!cur.includes(line)){
next=cur?`${line}\n${cur}`:line;
}
ta.value=next;
lastAuto=line;
save();
saveState();
};

$('siteBtns').innerHTML=S.sites.map(st=>`<button type="button" data-site="${esc(st.id)}" aria-pressed="false">${esc(st.name)}</button>`).join('');
$('nightBtns').innerHTML=[1,2,3].map(n=>`<button type="button" data-night="${n}" aria-pressed="false">${n}박</button>`).join('');
$('rentBtns').innerHTML=S.rentals.map(r=>`<button type="button" data-rent="${esc(r.id)}" aria-pressed="false"><span>${esc(r.name)}</span><small>+${won(r.price)}</small></button>`).join('');

const renderCamp=(sync)=>{
const {st,total,rentText,over,warn,line}=calcCamp();
$('siteTitle').textContent=st.name;
$('f-site').value=`${st.name} (${st.zone})${over?' · 인원 초과, 자리 상담 필요':''}`;$('f-stay').value=`${people}명 · ${nights}박`;$('f-rent').value=rentText;$('f-won').value=won(total);
$('siteSub').textContent=`${st.text} (최대 ${st.max}명 · 1박 ${won(st.price)})`;
$('campMap').innerHTML=campMapSvg(siteId,mode);
$('siteWarn').textContent=warn;
$('pVal').textContent=people+'명';
$('pDec').setAttribute('aria-disabled',String(people<=1));
$('pInc').setAttribute('aria-disabled',String(people>=6));
$('sumPrice').textContent=won(total);
$('campCta').textContent=over?'맞는 자리 고르기':'예약 문의하기';
$('campSlip').innerHTML=`<h3>예약 문의 미리보기</h3><p>${esc(line)}</p>`;
$('modeBtns').querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===mode)));
$('siteBtns').querySelectorAll('[data-site]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.site===siteId)));
$('nightBtns').querySelectorAll('[data-night]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.night)===nights)));
$('rentBtns').querySelectorAll('[data-rent]').forEach(b=>b.setAttribute('aria-pressed',String(rentals.has(b.dataset.rent))));
if(sync)syncTextArea();
};

$('modeBtns').addEventListener('click',e=>{const b=e.target.closest('[data-mode]');if(b){mode=b.dataset.mode;renderCamp(false);saveState()}});
$('siteBtns').addEventListener('click',e=>{const b=e.target.closest('[data-site]');if(b){siteId=b.dataset.site;renderCamp(true)}});
$('campMap').addEventListener('click',e=>{const g=e.target.closest('[data-map-site]');if(g){siteId=g.dataset.mapSite;renderCamp(true)}});
$('pDec').addEventListener('click',()=>{if(people>1){people--;renderCamp(true)}});
$('pInc').addEventListener('click',()=>{if(people<6){people++;renderCamp(true)}});
$('nightBtns').addEventListener('click',e=>{const b=e.target.closest('[data-night]');if(b){nights=Number(b.dataset.night);renderCamp(true)}});
$('rentBtns').addEventListener('click',e=>{const b=e.target.closest('[data-rent]');if(!b)return;const id=b.dataset.rent;if(rentals.has(id))rentals.delete(id);else rentals.add(id);renderCamp(true)});

$('siteTable').innerHTML=S.sites.map(st=>`<div class="s-item"><div><strong>${esc(st.name)} (${esc(st.zone)})</strong><p>${esc(st.text)}</p></div><div class="s-price"><strong>${won(st.price)}</strong><span>최대 ${st.max}명</span></div></div>`).join('');
$('infoGrid').innerHTML=S.facilities.map((f,i)=>{
const art=f.image?`<img src="${esc(f.image)}" alt="${esc(f.title)}" data-info-img="${i}">`:infoSvg(f.id);
return `<article class="i-item"><div class="i-art${f.image?' photo':''}">${art}</div><h3>${esc(f.title)}</h3><p>${esc(f.text)}</p></article>`;
}).join('');
if(S.photoNote&&S.facilities.some(f=>f.image)){$('photoNote').textContent=S.photoNote;$('photoNote').hidden=false}
$('infoGrid').querySelectorAll('[data-info-img]').forEach(img=>img.addEventListener('error',e=>{const i=Number(img.dataset.infoImg),f=S.facilities[i],box=img.parentElement;if(!e.target.isConnected||!box||!f)return;box.classList.remove('photo');box.innerHTML=infoSvg(f.id);if(!$('infoGrid').querySelector('.i-art.photo'))$('photoNote').hidden=true},{once:true}));

$('front').innerHTML=`<svg viewBox="0 0 600 380" role="img" aria-label="캠핑장 입구 나무 간판 그림"><rect width="600" height="380" style="fill:var(--panel)"/><path d="M0 240 Q180 180 360 226 T600 208 V380 H0 Z" style="fill:var(--surface)"/><rect x="132" y="138" width="16" height="190" fill="#5C3F28"/><rect x="452" y="138" width="16" height="190" fill="#5C3F28"/><rect x="108" y="106" width="384" height="78" rx="6" style="fill:var(--ink)"/><text x="300" y="156" text-anchor="middle" font-size="36" style="fill:var(--bg);font-family:'Grandiflora One','Malgun Gothic',serif;font-weight:700">${esc(S.name)}</text><line x1="0" y1="328" x2="600" y2="328" style="stroke:var(--line)" stroke-width="4"/></svg>`;

renderCamp(hadSaved);

const nav=$('nav'),more=$('more'),menu=on=>{nav.classList.toggle('on',on);more.setAttribute('aria-expanded',on);more.textContent=on?'닫기':'메뉴'};
more.onclick=()=>menu(!nav.classList.contains('on'));nav.onclick=()=>menu(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('on')){menu(false);more.focus()}});

const status=(day,time)=>{const h=S.hours[day];if(!h)return '오늘은 쉽니다';if(time<h[0])return `오늘 ${h[0]}에 엽니다`;return time<h[1]?`지금 영업 중, ${h[1]}까지`:'오늘 영업을 마쳤습니다'};
const clock=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat('ko-KR',{timeZone:'Asia/Seoul',weekday:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).map(x=>[x.type,x.value]));
$('open').textContent=status(p.weekday,p.hour+':'+p.minute);
$('hours').innerHTML=Object.entries(S.hours).map(([d,h])=>`<tr${d===p.weekday?' class="today"':''}><th scope="row">${d}요일${d===p.weekday?' (오늘)':''}</th><td>${h?h.join(' – '):'휴무'}</td></tr>`).join('')};
clock();setInterval(clock,60000);

form.addEventListener('input',()=>{result.textContent='';save()});
document.querySelectorAll('[data-kind]').forEach(a=>a.addEventListener('click',e=>{
if(a.id==='campCta'&&calcCamp().over){
e.preventDefault();
const fit=S.sites.find(x=>x.max>=people);
if(fit){siteId=fit.id;renderCamp(true)}
return;
}
setKind(a.dataset.kind);syncTextArea();save();
}));
form.addEventListener('submit',async e=>{e.preventDefault();const v=read(),send=$('send');
if(!S.formUrl){result.textContent='견본 화면이라 문의를 실제로 보내지 않았습니다.';return}
send.disabled=true;result.textContent='보내는 중입니다.';
try{const r=await fetch(S.formUrl,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(v)}),j=await r.json().catch(()=>({}));
if(!r.ok||String(j.success)==='false')throw 0;form.reset();try{sessionStorage.removeItem(KEY)}catch{}result.textContent='문의를 보냈습니다. 확인하고 연락드리겠습니다.'}
catch{result.textContent=`문의를 보내지 못했습니다. ${S.phone}로 전화해 주세요.`}
send.disabled=false});
}
