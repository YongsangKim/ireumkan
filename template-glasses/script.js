{
const S=window.SHOP,$=i=>document.getElementById(i),won=n=>n.toLocaleString('ko-KR')+'원';
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');

const frameById=id=>S.frames.find(x=>x.id===id)||S.frames[0];
const colorById=id=>S.frameColors.find(x=>x.id===id)||S.frameColors[0];
const lensById=id=>S.lenses.find(x=>x.id===id)||S.lenses[0];
const faceById=id=>S.faces.find(x=>x.id===id)||S.faces[0];

const glassesCore=(fid,col,len,tag)=>{
let lPath,rPath,sw=9,brow='';
if(fid==='round'){
lPath='M98 140 A64 64 0 1 0 226 140 A64 64 0 1 0 98 140 Z';
rPath='M294 140 A64 64 0 1 0 422 140 A64 64 0 1 0 294 140 Z';
sw=6.5;
}else if(fid==='square'){
lPath='M88 86 H222 Q232 86 232 96 V182 Q232 194 220 194 H100 Q88 194 88 182 V96 Q88 86 88 86 Z';
rPath='M288 86 H422 Q432 86 432 96 V182 Q432 194 420 194 H300 Q288 194 288 182 V96 Q288 86 288 86 Z';
sw=11;
}else if(fid==='browline'){
lPath='M92 94 Q160 80 228 96 C232 148 222 192 160 192 C100 192 88 148 92 94 Z';
rPath='M292 96 Q360 80 428 94 C432 148 420 192 360 192 C298 192 288 148 292 96 Z';
sw=3.6;
brow=`<path d="M84 114 C86 84 116 74 162 76 C204 78 232 86 234 106 L224 110 C216 96 196 90 162 90 C122 90 100 98 94 116 Z" fill="${col.hex}"/><path d="M436 114 C434 84 404 74 358 76 C316 78 288 86 286 106 L296 110 C304 96 324 90 358 90 C398 90 420 98 426 116 Z" fill="${col.hex}"/>`;
}else{
lPath='M92 98 C94 82 126 78 162 78 C202 78 228 84 230 104 C232 152 214 196 160 196 C106 196 88 152 92 98 Z';
rPath='M290 104 C292 84 318 78 358 78 C394 78 426 82 428 98 C432 152 414 196 360 196 C306 196 288 152 290 104 Z';
sw=9.5;
}
const rimCol=fid==='browline'?col.metal:col.hex;
const gloss=`<g opacity=".45"><path d="M116 70 L146 70 L108 210 L86 210 Z" fill="#FFFFFF"/><path d="M158 70 L170 70 L132 210 L122 210 Z" fill="#FFFFFF"/></g>`;
const glossR=`<g opacity=".45"><path d="M316 70 L346 70 L308 210 L286 210 Z" fill="#FFFFFF"/><path d="M358 70 L370 70 L332 210 L322 210 Z" fill="#FFFFFF"/></g>`;
const pads=`<path d="M230 130 Q242 138 240 154" fill="none" stroke="${col.metal}" stroke-width="2.4"/><ellipse cx="239" cy="158" rx="6" ry="11" transform="rotate(14 239 158)" fill="#F7F1E5" stroke="${col.metal}" stroke-width="1.3"/><path d="M290 130 Q278 138 280 154" fill="none" stroke="${col.metal}" stroke-width="2.4"/><ellipse cx="281" cy="158" rx="6" ry="11" transform="rotate(-14 281 158)" fill="#F7F1E5" stroke="${col.metal}" stroke-width="1.3"/>`;
const bridge=fid==='round'||fid==='browline'
?`<path d="M226 122 Q260 102 294 122" fill="none" stroke="${col.metal}" stroke-width="5.5" stroke-linecap="round"/>`
:`<path d="M226 112 Q260 98 294 112 L292 126 Q260 112 228 126 Z" fill="${col.hex}"/>`;
const hinges=`<rect x="74" y="106" width="18" height="10" rx="2" fill="${col.hex}"/><circle cx="81" cy="111" r="2.2" fill="${col.metal}"/><circle cx="87" cy="111" r="2.2" fill="${col.metal}"/><rect x="428" y="106" width="18" height="10" rx="2" fill="${col.hex}"/><circle cx="433" cy="111" r="2.2" fill="${col.metal}"/><circle cx="439" cy="111" r="2.2" fill="${col.metal}"/>`;
return `<defs><clipPath id="cl-${tag}"><path d="${lPath}"/></clipPath><clipPath id="cr-${tag}"><path d="${rPath}"/></clipPath></defs>
<g clip-path="url(#cl-${tag})"><rect x="70" y="66" width="180" height="150" fill="${len.fill}"/>${gloss}</g>
<g clip-path="url(#cr-${tag})"><rect x="270" y="66" width="180" height="150" fill="${len.fill}"/>${glossR}</g>
${pads}
<path d="${lPath}" fill="none" stroke="${rimCol}" stroke-width="${sw}" stroke-linejoin="round"/>
<path d="${rPath}" fill="none" stroke="${rimCol}" stroke-width="${sw}" stroke-linejoin="round"/>
${brow}${bridge}${hinges}`;
};

const glassesStandaloneSvg=(fid,col,len,tag)=>`<svg viewBox="24 44 472 204" aria-hidden="true">
<ellipse cx="260" cy="144" rx="224" ry="86" style="fill:var(--halo)" opacity=".55"/>
<ellipse cx="260" cy="226" rx="184" ry="12" fill="#000" opacity=".1"/>
<path d="M78 110 L42 126 L46 138 L82 118 Z M442 110 L478 126 L474 138 L438 118 Z" fill="${col.rim2}"/>
${glassesCore(fid,col,len,tag)}
</svg>`;

const faceTryonSvg=(faceId,fid,col,len)=>{
let jaw;
if(faceId==='round')jaw='M128 184 C124 238 154 288 210 290 C266 288 296 238 292 184 C290 122 258 96 210 96 C162 96 130 122 128 184 Z';
else if(faceId==='square')jaw='M138 174 L140 246 L154 276 Q178 294 210 294 Q242 294 266 276 L280 246 L282 174 C282 120 256 96 210 96 C164 96 138 120 138 174 Z';
else jaw='M136 176 C136 226 158 268 184 290 Q210 306 236 290 C262 268 284 226 284 176 C284 120 256 96 210 96 C164 96 136 120 136 176 Z';
return `<svg viewBox="62 42 296 346" aria-hidden="true">
<circle cx="210" cy="206" r="142" style="fill:var(--halo)" opacity=".72"/>
<path d="M98 394 C104 334 138 308 176 306 H244 C282 308 316 334 322 394 Z" style="fill:var(--shirt)"/>
<path d="M180 306 L210 344 L240 306 Z" style="fill:var(--surface)"/>
<rect x="184" y="274" width="52" height="44" rx="14" style="fill:var(--skin-sh)"/>
<ellipse cx="132" cy="198" rx="13" ry="23" style="fill:var(--skin-sh)"/><path d="M128 190 Q134 198 130 208" fill="none" style="stroke:var(--skin)" stroke-width="2" stroke-linecap="round"/>
<ellipse cx="288" cy="198" rx="13" ry="23" style="fill:var(--skin-sh)"/><path d="M292 190 Q286 198 290 208" fill="none" style="stroke:var(--skin)" stroke-width="2" stroke-linecap="round"/>
<path d="M120 168 C118 96 156 58 210 58 C264 58 302 96 300 168 C298 196 290 216 284 222 H136 C130 216 122 196 120 168 Z" style="fill:var(--hair)"/>
<path d="${jaw}" style="fill:var(--skin)"/>
<path d="M132 146 C136 96 168 74 218 76 C262 78 286 106 286 148 C268 116 238 104 196 112 C164 118 144 128 132 146 Z" style="fill:var(--hair)"/>
<path d="M164 84 Q204 72 246 88 M182 96 Q216 86 254 102" fill="none" stroke="#FFFFFF" stroke-width="2" opacity=".16" stroke-linecap="round"/>
<ellipse cx="160" cy="224" rx="16" ry="9" fill="#E39686" opacity=".24"/><ellipse cx="260" cy="224" rx="16" ry="9" fill="#E39686" opacity=".24"/>
<path d="M152 165 Q172 157 192 165 M228 165 Q248 157 268 165" fill="none" style="stroke:var(--hair)" stroke-width="3.2" stroke-linecap="round"/>
<g>
<ellipse cx="170" cy="191" rx="13" ry="7.5" fill="#FFFFFF"/>
<circle cx="170" cy="191" r="6" fill="#3B2B24"/><circle cx="170" cy="191" r="2.8" fill="#171210"/><circle cx="167.8" cy="188.8" r="1.8" fill="#FFFFFF"/>
<path d="M155 190 Q170 180 185 190" fill="none" style="stroke:var(--hair)" stroke-width="2.4" stroke-linecap="round"/>
<path d="M159 182 Q170 176 181 182" fill="none" style="stroke:var(--skin-sh)" stroke-width="1.2" stroke-linecap="round"/>
<ellipse cx="250" cy="191" rx="13" ry="7.5" fill="#FFFFFF"/>
<circle cx="250" cy="191" r="6" fill="#3B2B24"/><circle cx="250" cy="191" r="2.8" fill="#171210"/><circle cx="247.8" cy="188.8" r="1.8" fill="#FFFFFF"/>
<path d="M235 190 Q250 180 265 190" fill="none" style="stroke:var(--hair)" stroke-width="2.4" stroke-linecap="round"/>
<path d="M239 182 Q250 176 261 182" fill="none" style="stroke:var(--skin-sh)" stroke-width="1.2" stroke-linecap="round"/>
</g>
<path d="M210 184 L206 224 Q210 230 216 226" fill="none" style="stroke:var(--skin-sh)" stroke-width="2.4" stroke-linecap="round"/>
<path d="M192 254 Q210 263 228 254" fill="none" stroke="#B66B5E" stroke-width="2.6" stroke-linecap="round"/>
<path d="M132 184 L148 182 M272 182 L288 184" stroke="${col.hex}" stroke-width="4" stroke-linecap="round"/>
<g transform="translate(106 135) scale(0.4)">${glassesCore(fid,col,len,'face')}</g>
</svg>`;
};

const opticianSvg=()=>`<svg viewBox="0 0 250 310" role="img" aria-label="안경을 쓴 안경사 일러스트"><rect width="250" height="310" style="fill:var(--panel)"/><path d="M44 310 C48 228 78 194 125 194 C172 194 202 228 206 310 Z" style="fill:var(--shirt)"/><path d="M104 194 L125 234 L146 194 Z" style="fill:var(--surface)"/><rect x="108" y="166" width="34" height="34" style="fill:var(--skin-sh)"/><ellipse cx="125" cy="116" rx="40" ry="48" style="fill:var(--skin)"/><path d="M85 108 C88 64 114 54 136 58 C158 62 166 84 165 110 C152 86 132 78 104 86 Z" style="fill:var(--hair)"/><g transform="translate(65 88) scale(0.23)">${glassesCore('boston',S.frameColors[0],S.lenses[0],'opt')}</g></svg>`;

const frontSvg=()=>`<svg viewBox="0 0 620 440" role="img" aria-label="안경 진열대가 보이는 안경점 앞모습"><rect x="30" y="36" width="560" height="390" style="fill:var(--surface);stroke:var(--line)" stroke-width="2.5"/><rect x="20" y="24" width="580" height="20" style="fill:var(--accent)"/><text x="310" y="96" text-anchor="middle" font-size="36" style="fill:var(--ink);font-family:'Gugi','Malgun Gothic',sans-serif">${esc(S.name)}</text><rect x="66" y="136" width="322" height="218" style="fill:var(--panel);stroke:var(--line)" stroke-width="2"/><line x1="86" y1="212" x2="368" y2="212" style="stroke:var(--line)" stroke-width="2"/><line x1="86" y1="292" x2="368" y2="292" style="stroke:var(--line)" stroke-width="2"/><g transform="translate(94 162) scale(0.18)">${glassesCore('round',S.frameColors[0],S.lenses[0],'f1')}</g><g transform="translate(232 162) scale(0.18)">${glassesCore('boston',S.frameColors[1],S.lenses[1],'f2')}</g><g transform="translate(94 242) scale(0.18)">${glassesCore('square',S.frameColors[2],S.lenses[2],'f3')}</g><g transform="translate(232 242) scale(0.18)">${glassesCore('browline',S.frameColors[3],S.lenses[0],'f4')}</g><rect x="420" y="136" width="136" height="290" style="fill:var(--panel);stroke:var(--line)" stroke-width="2"/><rect x="438" y="156" width="100" height="142" style="fill:var(--surface);stroke:var(--line)" stroke-width="1.5"/><circle cx="442" cy="336" r="5" style="fill:var(--accent)"/><line x1="0" y1="426" x2="620" y2="426" style="stroke:var(--line)" stroke-width="3"/></svg>`;

document.title=S.name;
document.querySelectorAll('[data-shop]').forEach(e=>e.textContent=S[e.dataset.shop]);
$('tel').textContent=S.phone;$('tel').href='tel:'+S.phone.replace(/[^\d+]/g,'');

const KEY_G='glasses-plan';
let themeId=S.themes.some(t=>t.id===S.start)?S.start:S.themes[0].id;
let frameId=S.frames.some(x=>x.id===S.initialFrame)?S.initialFrame:S.frames[0].id;
let colorId=S.frameColors.some(x=>x.id===S.initialColor)?S.initialColor:S.frameColors[0].id;
let lensId=S.lenses.some(x=>x.id===S.initialLens)?S.initialLens:S.lenses[0].id;
let faceId=S.faces.some(x=>x.id===S.initialFace)?S.initialFace:S.faces[0].id;
let viewMode='glasses';
let touched=false;

$('themes').innerHTML=S.themes.map(t=>`<button type="button" data-theme="${t.id}" aria-pressed="${t.id===themeId}">${esc(t.name)}</button>`).join('');
$('faceTabs').innerHTML=S.faces.map(fc=>`<button type="button" data-face="${fc.id}" aria-pressed="${fc.id===faceId}">${esc(fc.name)}</button>`).join('');
$('frameBtns').innerHTML=S.frames.map(fr=>`<button type="button" data-frame="${fr.id}" aria-pressed="${fr.id===frameId}">${esc(fr.name)}</button>`).join('');
$('colorBtns').innerHTML=S.frameColors.map(c=>`<button type="button" data-color="${c.id}" aria-pressed="${c.id===colorId}"><span class="c-dot" style="background:${c.hex}"></span><span>${esc(c.name)}</span></button>`).join('');
$('lensBtns').innerHTML=S.lenses.map(l=>`<button type="button" data-lens="${l.id}" aria-pressed="${l.id===lensId}">${esc(l.name)}</button>`).join('');

$('frameList').innerHTML=S.frames.map((fr,i)=>`<article class="frame-card"><div class="frame-pic${fr.image?' photo':''}">${fr.image?`<img src="${esc(fr.image)}" alt="${esc(fr.name)}" data-frame-img="${i}">`:glassesStandaloneSvg(fr.id,S.frameColors[i%S.frameColors.length],S.lenses[0],'cat-'+fr.id)}</div><div class="frame-meta"><div class="frame-top"><strong>${esc(fr.name)}</strong><span>${won(fr.price)}</span></div><p>${esc(fr.note)}</p></div></article>`).join('');
$('frameList').querySelectorAll('[data-frame-img]').forEach(img=>img.addEventListener('error',()=>{const i=Number(img.dataset.frameImg),fr=S.frames[i],pic=img.parentElement;if(!pic||!fr)return;pic.classList.remove('photo');pic.innerHTML=glassesStandaloneSvg(fr.id,S.frameColors[i%S.frameColors.length],S.lenses[0],'cat-'+fr.id)},{once:true}));
$('lensList').innerHTML=S.lenses.map(l=>`<li><span class="l-name">${esc(l.name)}</span><span class="l-val">+${won(l.price)}</span><span class="l-sub">${esc(l.note)} · ${esc(l.days)}</span></li>`).join('');
$('serviceList').innerHTML=S.services.map(sv=>`<li><span class="l-name">${esc(sv.name)}</span><span class="l-val">${sv.price?won(sv.price):'무료'}</span><span class="l-sub">${esc(sv.note)}</span></li>`).join('');

$('optArt').innerHTML=S.optician.image?`<img src="${esc(S.optician.image)}" alt="${esc(S.optician.name)}">`:opticianSvg();
$('optBio').innerHTML=`<p class="role">${esc(S.optician.role)}</p><h2>${esc(S.optician.name)}</h2><p>${esc(S.optician.bio)}</p>`;
$('front').innerHTML=frontSvg();

const form=$('form'),KEY='glasses-ask',kinds=['안경 맞춤 예약','렌즈 교체','피팅·수리','그 밖의 문의'],result=$('result');
$('kinds').innerHTML=kinds.map((k,i)=>`<label class="chip"><input type="radio" id="k-${i}" name="종류" value="${k}"${i?'':' checked'}>${k}</label>`).join('');
const read=()=>Object.fromEntries(new FormData(form));
const setKind=v=>form.querySelectorAll('[type=radio]').forEach(r=>r.checked=r.value===v);
const save=()=>{try{sessionStorage.setItem(KEY,JSON.stringify(read()))}catch{}};

const orderSummary=()=>{
const fr=frameById(frameId),col=colorById(colorId),len=lensById(lensId);
const total=fr.price+len.price;
return `[안경 예약] ${fr.name} (${col.name}) + ${len.name} / 합계 ${won(total)} / ${len.days}`;
};

const syncText=()=>{
const ta=$('f-text');
const stripped=ta.value.replace(/^\[안경 예약\][^\n]*\n*/gm,'').replace(/^\n+/,'');
const line=orderSummary();
ta.value=stripped?`${line}\n\n${stripped}`:line;
save();
};

const savePlan=()=>{if(!touched)return;try{sessionStorage.setItem(KEY_G,JSON.stringify({frameId,colorId,lensId,faceId,viewMode,themeId,touched:true}))}catch{}};

const brokenPhoto=new Set();
const photoOf=fr=>viewMode!=='face'&&lensId!=='sunglass'&&fr.image&&!brokenPhoto.has(fr.image)&&colorId===fr.photoColor?fr.image:null;
const showLens=(fr,col,len,fc)=>{
const img=photoOf(fr),stage=$('lensStage');
stage.classList.toggle('photo',!!img);
stage.innerHTML=img?`<img src="${esc(img)}" alt="${esc(col.name+' '+fr.name)} 사진">${S.photoNote?`<small>${esc(S.photoNote)}</small>`:''}`:(viewMode==='face'?faceTryonSvg(faceId,frameId,col,len):glassesStandaloneSvg(frameId,col,len,'hero'));
stage.setAttribute('aria-label',viewMode==='face'?`${fc.name} 얼굴에 ${col.name} ${fr.name}와 ${len.name}를 쓴 모습`:`${col.name} ${fr.name}와 ${len.name} ${img?'안경 사진':'안경 그림'}`);
if(img)stage.firstChild.addEventListener('error',e=>{brokenPhoto.add(img);if(e.target.isConnected)showLens(fr,col,len,fc)},{once:true});
};

const updateUI=sync=>{
const fr=frameById(frameId),col=colorById(colorId),len=lensById(lensId),fc=faceById(faceId);
const total=fr.price+len.price;
$('faceTabs').hidden=viewMode!=='face';
showLens(fr,col,len,fc);
$('frameDesc').textContent=`${fr.note} (${len.note})`;
$('totalPrice').textContent=won(total);
$('leadDays').textContent=len.days;
$('f-frame').value=`${fr.name} (${col.name})`;$('f-lens').value=len.name;$('f-won').value=won(total);$('f-days').value=len.days;

document.querySelectorAll('#modeTabs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===viewMode?'true':'false'));
document.querySelectorAll('#faceTabs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.face===faceId?'true':'false'));
document.querySelectorAll('#frameBtns button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.frame===frameId?'true':'false'));
document.querySelectorAll('#colorBtns button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.color===colorId?'true':'false'));
document.querySelectorAll('#lensBtns button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lens===lensId?'true':'false'));
document.querySelectorAll('#themes button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.theme===themeId?'true':'false'));

$('slip').innerHTML=`<div class="slip-head"><strong>${esc(fr.name)} · ${esc(col.name)}</strong><span class="slip-total">${won(total)}</span></div><p class="slip-body">렌즈: ${esc(len.name)} (${esc(len.days)})<br>테 ${won(fr.price)} + 렌즈 ${won(len.price)}</p>`;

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
$('modeTabs').addEventListener('click',e=>{const b=e.target.closest('[data-mode]');if(b){viewMode=b.dataset.mode;updateUI(false)}});
$('faceTabs').addEventListener('click',e=>{const b=e.target.closest('[data-face]');if(b){faceId=b.dataset.face;updateUI(false)}});
$('frameBtns').addEventListener('click',e=>{const b=e.target.closest('[data-frame]');if(b){frameId=b.dataset.frame;const f=frameById(frameId);if(f.image&&!brokenPhoto.has(f.image)&&S.frameColors.some(c=>c.id===f.photoColor))colorId=f.photoColor;touched=true;updateUI(true)}});
$('colorBtns').addEventListener('click',e=>{const b=e.target.closest('[data-color]');if(b){colorId=b.dataset.color;touched=true;updateUI(true)}});
$('lensBtns').addEventListener('click',e=>{const b=e.target.closest('[data-lens]');if(b){lensId=b.dataset.lens;touched=true;updateUI(true)}});

try{
const oldForm=JSON.parse(sessionStorage.getItem(KEY)||'null');
if(oldForm)for(const [k,v] of Object.entries(oldForm))k==='종류'?setKind(v):form.elements[k]&&(form.elements[k].value=v);
}catch{}

try{
const oldG=JSON.parse(sessionStorage.getItem(KEY_G)||'null');
if(oldG&&oldG.touched){
touched=true;
if(oldG.themeId&&S.themes.some(t=>t.id===oldG.themeId))themeId=oldG.themeId;
if(oldG.frameId&&S.frames.some(x=>x.id===oldG.frameId))frameId=oldG.frameId;
if(oldG.colorId&&S.frameColors.some(x=>x.id===oldG.colorId))colorId=oldG.colorId;
if(oldG.lensId&&S.lenses.some(x=>x.id===oldG.lensId))lensId=oldG.lensId;
if(oldG.faceId&&S.faces.some(x=>x.id===oldG.faceId))faceId=oldG.faceId;
if(oldG.viewMode==='glasses'||oldG.viewMode==='face')viewMode=oldG.viewMode;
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
