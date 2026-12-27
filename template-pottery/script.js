{
const S=window.SHOP,$=i=>document.getElementById(i),won=n=>n.toLocaleString('ko-KR')+'원';
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));

const classify=(h,w)=>{
if(h<=8&&w>=15)return S.classes.find(c=>c.id==='plate')||S.classes[0];
if(h<=11&&w>=13)return S.classes.find(c=>c.id==='bowl')||S.classes[1];
if(h>=17&&w>=15)return S.classes.find(c=>c.id==='jar')||S.classes[4];
if(h>=17)return S.classes.find(c=>c.id==='vase')||S.classes[3];
return S.classes.find(c=>c.id==='mug')||S.classes[2];
};

const vesselSvg=(h,w)=>{
const cx=180,baseY=228;
const pxH=h<=12?58+((h-5)/7)*102:160+((h-12)/12)*46;
const topY=baseY-pxH;
const halfW=30+((w-7)/15)*96;
const footW=clamp(halfW*0.54,24,72);
const isJar=h>=17&&w>=15;
const isTall=h>=17&&w<15;
const isFlat=h<=8&&w>=15;
const rimW=isTall?clamp(halfW*0.52,20,54):isJar?clamp(halfW*0.58,42,76):isFlat?halfW*1.04:halfW*0.92;
const bellyW=isJar?halfW*1.08:isTall?halfW*1.05:isFlat?halfW*0.96:halfW;
const bellyY=isJar?baseY-pxH*0.52:isTall?baseY-pxH*0.42:baseY-pxH*0.52;
const neckY=topY+pxH*0.22;
const rimRy=clamp(rimW*0.16,6,15);
const footBandY=baseY-clamp(pxH*0.13,8,18);
const bodyPath=isJar
?`M${cx-footW} ${baseY} C${cx-bellyW*1.12} ${bellyY+34} ${cx-bellyW*1.12} ${bellyY-32} ${cx-rimW*0.96} ${topY+10} L${cx-rimW} ${topY} L${cx+rimW} ${topY} L${cx+rimW*0.96} ${topY+10} C${cx+bellyW*1.12} ${bellyY-32} ${cx+bellyW*1.12} ${bellyY+34} ${cx+footW} ${baseY} Z`
:isTall
?`M${cx-footW} ${baseY} C${cx-bellyW*1.08} ${bellyY+24} ${cx-bellyW*1.04} ${bellyY-18} ${cx-rimW*0.9} ${neckY} Q${cx-rimW*0.86} ${topY+8} ${cx-rimW} ${topY} L${cx+rimW} ${topY} Q${cx+rimW*0.86} ${topY+8} ${cx+rimW*0.9} ${neckY} C${cx+bellyW*1.04} ${bellyY-18} ${cx+bellyW*1.08} ${bellyY+24} ${cx+footW} ${baseY} Z`
:`M${cx-footW} ${baseY} C${cx-bellyW*1.04} ${baseY-pxH*0.16} ${cx-bellyW} ${topY+pxH*0.25} ${cx-rimW} ${topY} L${cx+rimW} ${topY} C${cx+bellyW} ${topY+pxH*0.25} ${cx+bellyW*1.04} ${baseY-pxH*0.16} ${cx+footW} ${baseY} Z`;
const ribs=[0.28,0.5,0.72].map(t=>{
const y=topY+pxH*t;
const span=(isTall||isJar)?(t<0.35?rimW*0.92:bellyW*0.86):(footW+(rimW-footW)*(1-t))*0.86;
return `<path d="M${cx-span} ${y} Q${cx} ${y+6} ${cx+span} ${y}" fill="none" style="stroke:var(--glaze-hi)" stroke-width="1.4" opacity=".28"/>`;
}).join('');
const hiX=cx-bellyW*0.58;
const handle=(!isTall&&!isJar&&!isFlat&&w<=12&&h>=9&&h<=16)
?`<path d="M${cx+rimW*0.94} ${topY+pxH*0.18} C${cx+rimW+34} ${topY+pxH*0.18} ${cx+rimW+32} ${baseY-pxH*0.24} ${cx+bellyW*0.88} ${baseY-pxH*0.24}" fill="none" style="stroke:var(--glaze-stroke)" stroke-width="11" stroke-linecap="round"/><path d="M${cx+rimW*0.94} ${topY+pxH*0.18} C${cx+rimW+32} ${topY+pxH*0.18} ${cx+rimW+30} ${baseY-pxH*0.24} ${cx+bellyW*0.88} ${baseY-pxH*0.24}" fill="none" style="stroke:var(--glaze1)" stroke-width="6.5" stroke-linecap="round"/>`
:'';
const c=classify(h,w);
return `<svg viewBox="0 0 360 260" role="img" aria-label="높이 ${h}cm, 너비 ${w}cm ${esc(c.vessel)} 모양">
<defs>
<linearGradient id="glz" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" style="stop-color:var(--glaze1)"/><stop offset="62%" style="stop-color:var(--glaze1)"/><stop offset="100%" style="stop-color:var(--glaze2)"/></linearGradient>
<clipPath id="vclip"><path d="${bodyPath}"/></clipPath>
</defs>
<ellipse cx="${cx}" cy="240" rx="146" ry="16" style="fill:var(--wheel)" opacity=".32"/>
<ellipse cx="${cx}" cy="235" rx="138" ry="15" style="fill:var(--wheel)"/>
<ellipse cx="${cx}" cy="231" rx="128" ry="12" style="fill:var(--panel)" opacity=".45"/>
<line x1="24" y1="${topY}" x2="24" y2="${baseY}" style="stroke:var(--muted)" stroke-width="1.5" stroke-dasharray="4 4"/>
<line x1="18" y1="${topY}" x2="30" y2="${topY}" style="stroke:var(--muted)" stroke-width="1.5"/>
<line x1="18" y1="${baseY}" x2="30" y2="${baseY}" style="stroke:var(--muted)" stroke-width="1.5"/>
<text x="14" y="${(topY+baseY)/2+4}" font-size="12" text-anchor="middle" style="fill:var(--muted)">${h}</text>
${handle}
<path d="${bodyPath}" fill="url(#glz)"/>
<g clip-path="url(#vclip)">
<path d="M0 ${footBandY} Q${cx-40} ${footBandY+5} ${cx} ${footBandY-2} T360 ${footBandY+2} V260 H0 Z" style="fill:var(--clay-foot)"/>
<path d="M${hiX} ${topY+pxH*0.14} Q${hiX-8} ${(topY+baseY)/2} ${hiX+4} ${footBandY-10}" fill="none" style="stroke:var(--glaze-hi)" stroke-width="7" stroke-linecap="round" opacity=".52"/>
${ribs}
</g>
<path d="${bodyPath}" fill="none" style="stroke:var(--glaze-stroke)" stroke-width="2.5"/>
<ellipse cx="${cx}" cy="${topY}" rx="${rimW}" ry="${rimRy}" style="fill:var(--glaze-in);stroke:var(--glaze-stroke)" stroke-width="2.5"/>
<ellipse cx="${cx}" cy="${baseY}" rx="${footW}" ry="5.5" style="fill:var(--clay-foot);stroke:var(--glaze-stroke)" stroke-width="1.8"/>
</svg>`;
};

const workSvg=id=>{
if(id==='trim')return `<svg viewBox="0 0 360 270" role="img" aria-label="거꾸로 올려 굽을 깎는 그릇 그림"><rect width="360" height="270" style="fill:var(--surface)"/><ellipse cx="180" cy="212" rx="116" ry="16" style="fill:var(--wheel)"/><path d="M110 208 C114 128 134 102 154 96 H206 C226 102 246 128 250 208 Z" style="fill:var(--clay-foot);stroke:var(--glaze-stroke)" stroke-width="3"/><rect x="148" y="84" width="64" height="14" rx="3" style="fill:var(--glaze-stroke)"/><path d="M214 90 L292 66" style="stroke:var(--ink)" stroke-width="6" stroke-linecap="round"/></svg>`;
if(id==='glaze')return `<svg viewBox="0 0 360 270" role="img" aria-label="유약을 입히는 그릇 그림"><rect width="360" height="270" style="fill:var(--surface)"/><rect x="74" y="138" width="212" height="92" rx="6" style="fill:var(--panel);stroke:var(--line)" stroke-width="2.5"/><path d="M132 72 H228 L216 178 H144 Z" style="fill:var(--clay-foot);stroke:var(--glaze-stroke)" stroke-width="3"/><path d="M136 126 Q180 144 224 126 L216 178 H144 Z" style="fill:var(--glaze1)"/></svg>`;
return `<svg viewBox="0 0 360 270" role="img" aria-label="가마 안에서 구워지는 도자기 그림"><rect width="360" height="270" style="fill:var(--wheel)"/><rect x="52" y="34" width="256" height="202" rx="6" style="fill:var(--surface)"/><rect x="70" y="52" width="220" height="74" style="fill:var(--accent)" opacity=".82"/><rect x="70" y="142" width="220" height="76" style="fill:var(--clay-foot)" opacity=".88"/><path d="M104 126 L112 76 H144 L152 126 Z M184 126 L192 84 H238 L246 126 Z" style="fill:var(--surface)"/><ellipse cx="144" cy="206" rx="46" ry="12" style="fill:var(--surface)"/><path d="M212 218 L220 156 H252 L260 218 Z" style="fill:var(--surface)"/></svg>`;
};

const makerSvg=`<svg viewBox="0 0 360 400" role="img" aria-label="앞치마를 입고 그릇을 든 도예가 그림"><rect width="360" height="400" style="fill:var(--surface)"/><rect y="302" width="360" height="98" style="fill:var(--wheel)"/><circle cx="180" cy="126" r="48" style="fill:var(--clay-foot)"/><path d="M114 302 Q122 198 180 198 Q238 198 246 302 Z" style="fill:var(--ink)"/><rect x="144" y="212" width="72" height="90" style="fill:var(--accent)" opacity=".85"/><path d="M148 298 L156 244 H204 L212 298 Z" style="fill:var(--glaze1);stroke:var(--glaze-stroke)" stroke-width="3"/></svg>`;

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

let h=S.startH,w=S.startW,lastAuto='';
const POT_KEY='shop-pottery-state';
const form=$('form'),KEY='pottery-ask',kinds=['물레 원데이','정규반','단체 체험','그 밖의 문의'],result=$('result');
$('kinds').innerHTML=kinds.map((k,i)=>`<label class="chip"><input type="radio" id="k-${i}" name="종류" value="${k}"${i?'':' checked'}>${k}</label>`).join('');
const read=()=>Object.fromEntries(new FormData(form));
const setKind=v=>form.querySelectorAll('[type=radio]').forEach(r=>r.checked=r.value===v);
const save=()=>{try{sessionStorage.setItem(KEY,JSON.stringify(read()))}catch{}};
const savePot=()=>{try{sessionStorage.setItem(POT_KEY,JSON.stringify({h,w,lastAuto}))}catch{}};
try{const old=JSON.parse(sessionStorage.getItem(KEY)||'null');if(old)for(const [k,v] of Object.entries(old))k==='종류'?setKind(v):form.elements[k]&&(form.elements[k].value=v)}catch{}
let hadSaved=false;
try{const saved=JSON.parse(sessionStorage.getItem(POT_KEY)||'null');if(saved){if(Number.isFinite(saved.h))h=clamp(Math.round(saved.h),5,24);if(Number.isFinite(saved.w))w=clamp(Math.round(saved.w),7,22);if(typeof saved.lastAuto==='string')lastAuto=saved.lastAuto;hadSaved=true}}catch{}

const summaryLine=()=>{
const c=classify(h,w);
return `${c.vessel} (높이 ${h}cm · 너비 ${w}cm) — ${c.title}, ${won(c.price)} (${c.minutes}분)`;
};

const syncTextArea=()=>{
const ta=$('f-text');
const line=summaryLine();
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
savePot();
};

$('presets').innerHTML=S.presets.map(p=>`<button type="button" data-preset="${esc(p.id)}" aria-pressed="false">${esc(p.label)}</button>`).join('');

const renderWheel=(sync)=>{
const c=classify(h,w);
$('vesselName').textContent=c.vessel;
$('vesselDim').textContent=`높이 ${h}cm · 너비 ${w}cm`;
$('hRange').value=String(h);
$('wRange').value=String(w);
$('hVal').textContent=h+'cm';
$('wVal').textContent=w+'cm';
$('wheelSvg').innerHTML=vesselSvg(h,w);
$('matchTitle').textContent=c.title;
$('matchMeta').textContent=`${won(c.price)} · ${c.minutes}분`;
$('matchDesc').textContent=c.text;
const line=summaryLine();
$('slip').innerHTML=`<h3>수업 선택 미리보기</h3><p>${esc(line)}</p>`;
$('f-pick').value=`${c.vessel} (높이 ${h}cm · 너비 ${w}cm)`;$('f-cls').value=c.title;$('f-won').value=won(c.price);
$('presets').querySelectorAll('[data-preset]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.preset===c.id)));
document.querySelectorAll('[data-step="h"][data-dir="-1"]').forEach(b=>b.setAttribute('aria-disabled',String(h<=5)));
document.querySelectorAll('[data-step="h"][data-dir="1"]').forEach(b=>b.setAttribute('aria-disabled',String(h>=24)));
document.querySelectorAll('[data-step="w"][data-dir="-1"]').forEach(b=>b.setAttribute('aria-disabled',String(w<=7)));
document.querySelectorAll('[data-step="w"][data-dir="1"]').forEach(b=>b.setAttribute('aria-disabled',String(w>=22)));
if(sync)syncTextArea();
};

const setShape=(nh,nw)=>{
h=clamp(nh,5,24);
w=clamp(nw,7,22);
renderWheel(true);
};

$('presets').addEventListener('click',e=>{
const b=e.target.closest('[data-preset]');
if(!b)return;
const p=S.presets.find(x=>x.id===b.dataset.preset);
if(p)setShape(p.h,p.w);
});
$('hRange').addEventListener('input',e=>setShape(Number(e.target.value),w));
$('wRange').addEventListener('input',e=>setShape(h,Number(e.target.value)));
document.querySelectorAll('[data-step]').forEach(b=>b.addEventListener('click',()=>{
if(b.getAttribute('aria-disabled')==='true')return;
const d=Number(b.dataset.dir);
if(b.dataset.step==='h')setShape(h+d,w);
else setShape(h,w+d);
}));

let drag=null;
const box=$('wheelBox');
box.addEventListener('pointerdown',e=>{
if(e.button&&e.button!==0)return;
drag={x:e.clientX,y:e.clientY,w,h,locked:null};
});
window.addEventListener('pointermove',e=>{
if(!drag)return;
const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
if(!drag.locked){
if(Math.abs(dx)<6&&Math.abs(dy)<6)return;
if(e.pointerType==='touch'&&Math.abs(dy)>Math.abs(dx)){drag=null;return}
drag.locked=e.pointerType==='touch'?'x':'xy';
}
const nw=clamp(Math.round(drag.w+dx/12),7,22);
const nh=drag.locked==='xy'?clamp(Math.round(drag.h-dy/12),5,24):h;
if(nw!==w||nh!==h)setShape(nh,nw);
});
window.addEventListener('pointerup',()=>{drag=null});
window.addEventListener('pointercancel',()=>{drag=null});

$('classList').innerHTML=S.classes.map(c=>`<div class="cls-row"><div class="cls-vessel">${esc(c.vessel)}</div><div class="cls-info"><h3>${esc(c.title)}</h3><p>${esc(c.text)}</p></div><div class="cls-price"><strong>${won(c.price)}</strong><span>${c.minutes}분</span></div><button type="button" class="cls-pick" data-cls="${esc(c.id)}">이 모양으로 맞추기</button></div>`).join('');
$('classList').addEventListener('click',e=>{
const b=e.target.closest('[data-cls]');
if(!b)return;
const c=S.classes.find(x=>x.id===b.dataset.cls);
if(c){setShape(c.h,c.w)}
});

$('workList').innerHTML=S.works.map((wk,i)=>{
const art=wk.image?`<img src="${esc(wk.image)}" alt="${esc(wk.title)}" data-pic="${i}">`:workSvg(wk.id);
return `<article class="work-item"><div class="work-art${wk.image?' photo':''}">${art}</div><h3>${esc(wk.title)}</h3><p>${esc(wk.text)}</p></article>`;
}).join('');

if(S.photoNote&&S.works.some(x=>x.image)){$('photoNote').textContent=S.photoNote;$('photoNote').hidden=false}
$('workList').querySelectorAll('[data-pic]').forEach(img=>img.addEventListener('error',()=>{const i=+img.dataset.pic,x=S.works[i],box=img.parentElement;if(!box||!x)return;box.classList.remove('photo');box.innerHTML=workSvg(x.id);if(!$('workList').querySelector('.work-art.photo'))$('photoNote').hidden=true},{once:true}));
$('makerArt').innerHTML=S.maker.image?`<img src="${esc(S.maker.image)}" alt="${esc(S.maker.name)}">`:makerSvg;
$('makerInfo').innerHTML=`<h2>${esc(S.maker.name)}</h2><p class="maker-role">${esc(S.maker.role)}</p><p>${esc(S.maker.text)}</p><dl class="facts">${S.maker.facts.map(([k,v])=>`<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`;

$('front').innerHTML=`<svg viewBox="0 0 600 400" role="img" aria-label="도자기 선반이 보이는 공방 앞모습"><rect x="36" y="42" width="528" height="350" style="fill:var(--panel);stroke:var(--line)" stroke-width="3"/><rect x="24" y="24" width="552" height="68" style="fill:var(--ink)"/><text x="300" y="70" text-anchor="middle" font-size="34" style="fill:var(--bg);font-family:'Song Myung','Malgun Gothic',serif">${esc(S.name)}</text><rect x="68" y="128" width="310" height="196" style="fill:var(--surface);stroke:var(--line)" stroke-width="3"/><line x1="68" y1="224" x2="378" y2="224" style="stroke:var(--line)" stroke-width="3"/><path d="M116 220 L124 166 H156 L164 220 Z" style="fill:var(--glaze1);stroke:var(--glaze-stroke)" stroke-width="2"/><ellipse cx="226" cy="212" rx="34" ry="10" style="fill:var(--glaze2)"/><path d="M294 220 L300 148 H326 L332 220 Z" style="fill:var(--accent)"/><path d="M112 316 C118 278 158 278 164 316 Z" style="fill:var(--glaze2)"/><path d="M204 316 L212 268 H248 L256 316 Z" style="fill:var(--glaze1);stroke:var(--glaze-stroke)" stroke-width="2"/><rect x="408" y="128" width="124" height="264" style="fill:var(--wheel)"/><rect x="424" y="146" width="92" height="136" style="fill:var(--surface)"/><circle cx="436" cy="306" r="6" style="fill:var(--accent)"/><line x1="0" y1="392" x2="600" y2="392" style="stroke:var(--line)" stroke-width="5"/></svg>`;

renderWheel(hadSaved);

const nav=$('nav'),more=$('more'),menu=on=>{nav.classList.toggle('on',on);more.setAttribute('aria-expanded',on);more.textContent=on?'닫기':'메뉴'};
more.onclick=()=>menu(!nav.classList.contains('on'));nav.onclick=()=>menu(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('on')){menu(false);more.focus()}});

const status=(day,time)=>{const h=S.hours[day];if(!h)return '오늘은 쉽니다';if(time<h[0])return `오늘 ${h[0]}에 엽니다`;return time<h[1]?`지금 영업 중, ${h[1]}까지`:'오늘 영업을 마쳤습니다'};
const clock=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat('ko-KR',{timeZone:'Asia/Seoul',weekday:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).map(x=>[x.type,x.value]));
$('open').textContent=status(p.weekday,p.hour+':'+p.minute);
$('hours').innerHTML=Object.entries(S.hours).map(([d,h])=>`<tr${d===p.weekday?' class="today"':''}><th scope="row">${d}요일${d===p.weekday?' (오늘)':''}</th><td>${h?h.join(' – '):'휴무'}</td></tr>`).join('')};
clock();setInterval(clock,60000);

form.addEventListener('input',()=>{result.textContent='';save()});
document.querySelectorAll('[data-kind]').forEach(a=>a.addEventListener('click',()=>{setKind(a.dataset.kind);syncTextArea();save()}));
form.addEventListener('submit',async e=>{e.preventDefault();const v=read(),send=$('send');
if(!S.formUrl){result.textContent='견본 화면이라 문의를 실제로 보내지 않았습니다.';return}
send.disabled=true;result.textContent='보내는 중입니다.';
try{const r=await fetch(S.formUrl,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(v)}),j=await r.json().catch(()=>({}));
if(!r.ok||String(j.success)==='false')throw 0;form.reset();try{sessionStorage.removeItem(KEY)}catch{}result.textContent='문의를 보냈습니다. 확인하고 연락드리겠습니다.'}
catch{result.textContent=`문의를 보내지 못했습니다. ${S.phone}로 전화해 주세요.`}
send.disabled=false});
}
