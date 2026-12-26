{
const S=window.SHOP,$=i=>document.getElementById(i),won=n=>n.toLocaleString('ko-KR')+'원';
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');

const cakeSvg=(sizeId,sheetId,creamId,decos,letter)=>{
const sz=S.sizes.find(x=>x.id===sizeId)||S.sizes[1];
const sh=S.sheets.find(x=>x.id===sheetId)||S.sheets[0];
const cr=S.creams.find(x=>x.id===creamId)||S.creams[0];
const cx=190,cy=152,r=sz.r,ry=Math.round(r*0.76),sideH=Math.round(r*0.42);
const baseY=cy+sideH;
const pipeCount=14;
const pipes=[...Array(pipeCount)].map((_,i)=>{
const a=(i/pipeCount)*Math.PI*2;
const px=cx+Math.cos(a)*(r-10);
const py=cy+Math.sin(a)*(ry-8);
return `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${(r*0.095).toFixed(1)}" fill="${cr.pipe}" stroke="${cr.stroke}" stroke-width="1.4"/>`;
}).join('');
const berryPts=[[ -0.58,-0.46 ],[ 0.58,-0.44 ],[ -0.62,0.34 ],[ 0.60,0.36 ],[ 0,-0.62 ],[ 0,0.58 ]];
const dStraw=decos.has('strawberry')?berryPts.map(([ox,oy])=>{
const x=cx+ox*(r-14),y=cy+oy*(ry-10),sr=r*0.125;
return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><path d="M0 ${(-sr).toFixed(1)} C${(sr*1.05).toFixed(1)} ${(-sr*0.8).toFixed(1)} ${(sr*0.9).toFixed(1)} ${(sr*0.8).toFixed(1)} 0 ${(sr*1.1).toFixed(1)} C${(-sr*0.9).toFixed(1)} ${(sr*0.8).toFixed(1)} ${(-sr*1.05).toFixed(1)} ${(-sr*0.8).toFixed(1)} 0 ${(-sr).toFixed(1)}Z" fill="#D93240" stroke="#8C1A24" stroke-width="1.5"/><path d="M${(-sr*0.55).toFixed(1)} ${(-sr*0.75).toFixed(1)} Q0 ${(-sr*0.3).toFixed(1)} ${(sr*0.55).toFixed(1)} ${(-sr*0.75).toFixed(1)} L0 ${(-sr*1.15).toFixed(1)}Z" fill="#3D8A44"/><circle cx="${(-sr*0.25).toFixed(1)}" cy="0" r="1.3" fill="#FFD9A0"/><circle cx="${(sr*0.25).toFixed(1)}" cy="${(sr*0.25).toFixed(1)}" r="1.3" fill="#FFD9A0"/></g>`;
}).join(''):'';
const bluePts=[[ -0.34,-0.56 ],[ 0.34,-0.56 ],[ -0.72,-0.06 ],[ 0.72,-0.04 ],[ -0.34,0.52 ],[ 0.34,0.52 ]];
const dBlue=decos.has('blueberry')?bluePts.map(([ox,oy])=>{
const x=cx+ox*(r-12),y=cy+oy*(ry-8),br=r*0.072;
return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><circle r="${br.toFixed(1)}" fill="#324678" stroke="#1E2B4D" stroke-width="1.3"/><circle cx="${(-br*0.3).toFixed(1)}" cy="${(-br*0.3).toFixed(1)}" r="${(br*0.3).toFixed(1)}" fill="#9BB3E8" opacity=".8"/></g>`;
}).join(''):'';
const dRibbon=decos.has('ribbon')?`<g transform="translate(${cx} ${(baseY-sideH*0.22).toFixed(1)})"><path d="M${-r} 0 Q0 ${(ry*0.36).toFixed(1)} ${r} 0" fill="none" stroke="#C8385C" stroke-width="7"/><path d="M0 4 C-26 -14 -34 12 -6 10 M0 4 C26 -14 34 12 6 10" fill="#D9486C" stroke="#8A1E3B" stroke-width="1.6"/><path d="M-4 8 L-14 30 M4 8 L14 30" stroke="#C8385C" stroke-width="5" stroke-linecap="round"/><circle cy="6" r="5" fill="#A6264C"/></g>`:'';
const dCandle=decos.has('candle')?[-0.24,0,0.24].map((ox,i)=>{
const x=cx+ox*r,y=cy-ry*0.84-(i===1?8:0);
const cols=['#F28FA8','#7EC2A8','#F4C762'];
return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><rect x="-4" y="-30" width="8" height="32" rx="2" fill="${cols[i]}" stroke="#5A4638" stroke-width="1.2"/><line x1="0" y1="-30" x2="0" y2="-36" stroke="#3B2B22" stroke-width="1.6"/><path d="M0 -50 Q6 -41 0 -35 Q-6 -41 0 -50Z" fill="#F5A623"/><path d="M0 -46 Q3 -41 0 -37 Q-3 -41 0 -46Z" fill="#FFF4B8"/></g>`;
}).join(''):'';
const clean=letter.trim().slice(0,12);
let textEl='';
if(clean){
const maxW=r*1.12;
if(clean.length<=6){
const fs=Math.min(Math.round(r*0.24),Math.round(maxW/(clean.length*0.95)));
textEl=`<text x="${cx}" y="${cy+fs*0.35}" text-anchor="middle" font-size="${fs}" style="fill:${cr.ink};font-family:'Jua','Malgun Gothic',sans-serif">${esc(clean)}</text>`;
}else{
const mid=Math.ceil(clean.length/2);
const l1=clean.slice(0,mid),l2=clean.slice(mid);
const fs=Math.min(Math.round(r*0.20),Math.round(maxW/(mid*0.95)));
textEl=`<text x="${cx}" y="${cy-fs*0.18}" text-anchor="middle" font-size="${fs}" style="fill:${cr.ink};font-family:'Jua','Malgun Gothic',sans-serif">${esc(l1)}</text><text x="${cx}" y="${cy+fs*0.98}" text-anchor="middle" font-size="${fs}" style="fill:${cr.ink};font-family:'Jua','Malgun Gothic',sans-serif">${esc(l2)}</text>`;
}
}
const label=`${sz.name} ${sh.name} 시트 ${cr.name} 케이크${decos.size?', 장식 '+S.decos.filter(d=>decos.has(d.id)).map(d=>d.name).join(', '):''}${clean?', 문구 '+clean:''}`;
return `<svg viewBox="0 0 380 340" role="img" aria-label="${esc(label)}">
<ellipse cx="${cx}" cy="${baseY+22}" rx="${r+32}" ry="${Math.round((ry+24)*0.86)}" fill="#000" opacity=".13"/>
<ellipse cx="${cx}" cy="${baseY+14}" rx="${r+28}" ry="${Math.round((ry+20)*0.84)}" style="fill:var(--plate);stroke:var(--doily)" stroke-width="5" stroke-dasharray="10 6"/>
<ellipse cx="${cx}" cy="${baseY+8}" rx="${r+16}" ry="${Math.round((ry+12)*0.82)}" style="fill:var(--plate);stroke:var(--line)" stroke-width="1.5"/>
<path d="M${cx-r} ${cy} V${baseY} A${r} ${ry} 0 0 0 ${cx+r} ${baseY} V${cy} Z" fill="${cr.side}" stroke="${cr.stroke}" stroke-width="2"/>
<path d="M${cx-r} ${baseY-10} A${r} ${ry} 0 0 0 ${cx+r} ${baseY-10} V${baseY} A${r} ${ry} 0 0 1 ${cx-r} ${baseY} Z" fill="${sh.color}" stroke="${sh.edge}" stroke-width="1.4"/>
<ellipse cx="${cx}" cy="${cy}" rx="${r}" ry="${ry}" fill="${cr.top}" stroke="${cr.stroke}" stroke-width="2"/>
${pipes}${dBlue}${dStraw}${textEl}${dRibbon}${dCandle}
</svg>`;
};

const craftSvg=id=>{
if(id==='whip')return `<svg viewBox="0 0 360 270" role="img" aria-label="생크림 거품기 그림"><rect width="360" height="270" style="fill:var(--panel)"/><path d="M74 134 H286 C282 214 236 232 180 232 C124 232 78 214 74 134 Z" style="fill:var(--surface);stroke:var(--line)" stroke-width="3"/><path d="M104 134 Q142 96 180 124 Q218 96 256 134 Z" fill="#FFFDF8" stroke="#C7BBA8" stroke-width="2.5"/><path d="M180 34 V126 M166 78 C154 112 206 112 194 78" fill="none" style="stroke:var(--accent)" stroke-width="5" stroke-linecap="round"/></svg>`;
if(id==='letter')return `<svg viewBox="0 0 360 270" role="img" aria-label="짤주머니로 문구를 적는 그림"><rect width="360" height="270" style="fill:var(--panel)"/><ellipse cx="180" cy="170" rx="110" ry="62" fill="#FFFDF8" stroke="#C7BBA8" stroke-width="3"/><path d="M126 174 Q152 152 180 174 T234 170" fill="none" style="stroke:var(--accent)" stroke-width="6" stroke-linecap="round"/><path d="M236 168 L286 58 L322 86 Z" style="fill:var(--surface);stroke:var(--line)" stroke-width="3"/></svg>`;
return `<svg viewBox="0 0 360 270" role="img" aria-label="리본을 묶은 케이크 상자 그림"><rect width="360" height="270" style="fill:var(--panel)"/><rect x="84" y="96" width="192" height="128" rx="4" style="fill:var(--surface);stroke:var(--line)" stroke-width="3"/><rect x="76" y="80" width="208" height="24" rx="3" style="fill:var(--surface);stroke:var(--line)" stroke-width="3"/><rect x="168" y="80" width="24" height="144" style="fill:var(--accent)"/><path d="M180 80 C142 46 132 82 168 82 M180 80 C218 46 228 82 192 82" style="fill:var(--accent)"/></svg>`;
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

let sizeId=S.startSize,sheetId=S.startSheet,creamId=S.startCream,letter=S.startLetter,lastAuto='';
const decos=new Set(S.startDecos);
const CAKE_KEY='shop-cake-state';
const form=$('form'),KEY='shop-ask',kinds=['홀케이크 주문','기념일 맞춤','단체 디저트','그 밖의 문의'],result=$('result');
$('kinds').innerHTML=kinds.map((k,i)=>`<label class="chip"><input type="radio" id="k-${i}" name="종류" value="${k}"${i?'':' checked'}>${k}</label>`).join('');
const read=()=>Object.fromEntries(new FormData(form));
const setKind=v=>form.querySelectorAll('[type=radio]').forEach(r=>r.checked=r.value===v);
const save=()=>{try{sessionStorage.setItem(KEY,JSON.stringify(read()))}catch{}};
const saveCake=()=>{try{sessionStorage.setItem(CAKE_KEY,JSON.stringify({sizeId,sheetId,creamId,decos:[...decos],letter,lastAuto}))}catch{}};
try{const old=JSON.parse(sessionStorage.getItem(KEY)||'null');if(old)for(const [k,v] of Object.entries(old))k==='종류'?setKind(v):form.elements[k]&&(form.elements[k].value=v)}catch{}
let hadSaved=false;
try{const saved=JSON.parse(sessionStorage.getItem(CAKE_KEY)||'null');if(saved){if(S.sizes.some(x=>x.id===saved.sizeId))sizeId=saved.sizeId;if(S.sheets.some(x=>x.id===saved.sheetId))sheetId=saved.sheetId;if(S.creams.some(x=>x.id===saved.creamId))creamId=saved.creamId;if(Array.isArray(saved.decos)){decos.clear();saved.decos.forEach(id=>{if(S.decos.some(d=>d.id===id))decos.add(id)})}if(typeof saved.letter==='string')letter=saved.letter.slice(0,12);if(typeof saved.lastAuto==='string')lastAuto=saved.lastAuto;hadSaved=true}}catch{}

const calcCake=()=>{
const sz=S.sizes.find(x=>x.id===sizeId)||S.sizes[1];
const sh=S.sheets.find(x=>x.id===sheetId)||S.sheets[0];
const cr=S.creams.find(x=>x.id===creamId)||S.creams[0];
const pickedDecos=S.decos.filter(d=>decos.has(d.id));
const total=sz.price+sh.price+cr.price+pickedDecos.reduce((s,d)=>s+d.price,0);
const decoText=pickedDecos.length?pickedDecos.map(d=>d.name).join(', '):'장식 없음';
const clean=letter.trim().slice(0,12);
const msgText=clean?`문구 "${clean}"`:'문구 없음';
const line=`${sz.name} 케이크 (${sh.name} 시트 · ${cr.name} · ${decoText} · ${msgText}), 합계 ${won(total)} (${sz.days}일 전 주문)`;
return {sz,sh,cr,total,line,clean};
};

const syncTextArea=()=>{
const ta=$('f-text');
const {line}=calcCake();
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
saveCake();
};

$('sizeBtns').innerHTML=S.sizes.map(sz=>`<button type="button" data-size="${esc(sz.id)}" aria-pressed="false">${esc(sz.name)}</button>`).join('');
$('sheetBtns').innerHTML=S.sheets.map(sh=>`<button type="button" data-sheet="${esc(sh.id)}" aria-pressed="false">${esc(sh.name)}</button>`).join('');
$('creamBtns').innerHTML=S.creams.map(cr=>`<button type="button" data-cream="${esc(cr.id)}" aria-pressed="false">${esc(cr.name)}</button>`).join('');
$('decoBtns').innerHTML=S.decos.map(d=>`<button type="button" data-deco="${esc(d.id)}" aria-pressed="false">${esc(d.name)}</button>`).join('');
$('letterInput').value=letter;

const brokenPhoto=new Set();
const photoOf=()=>letter.trim()?null:(S.works||[]).find(w=>w.image&&!brokenPhoto.has(w.image)&&w.size===sizeId&&w.sheet===sheetId&&w.cream===creamId&&w.decos.length===decos.size&&w.decos.every(d=>decos.has(d)));
const showCake=()=>{const w=photoOf(),box=$('cakeSvg');box.classList.toggle('photo',!!w);
box.innerHTML=w?`<img src="${esc(w.image)}" alt="${esc(w.name)} 케이크 사진">${S.photoNote?`<small>${esc(S.photoNote)}</small>`:''}`:cakeSvg(sizeId,sheetId,creamId,decos,letter);
if(w)box.firstChild.addEventListener('error',()=>{brokenPhoto.add(w.image);showCake()},{once:true})};

const renderCake=(sync)=>{
const {sz,cr,total,line}=calcCake();
$('cakeHeading').textContent=`${sz.name} ${cr.name} 케이크`;
$('leadTime').textContent=`${sz.days}일 전 주문`;
showCake();
$('letterCount').textContent=`${letter.length} / 12`;
$('totalPrice').textContent=won(total);
{const {sh,clean}=calcCake(),list=S.decos.filter(d=>decos.has(d.id)).map(d=>d.name);$('f-cake').value=`${sz.name} · ${sh.name} 시트 · ${cr.name} · ${list.length?list.join(', '):'장식 없음'}`;$('f-letter').value=clean||'문구 없음';$('f-won').value=won(total);$('f-days').value=`${sz.days}일 전`}
$('totalMeta').textContent=`${sz.cm} · ${sz.days}일 전까지 주문`;
$('cardNote').innerHTML=`<h3>주문 구성 미리보기</h3><p>${esc(line)}</p>`;
$('sizeBtns').querySelectorAll('[data-size]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.size===sizeId)));
$('sheetBtns').querySelectorAll('[data-sheet]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.sheet===sheetId)));
$('creamBtns').querySelectorAll('[data-cream]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.cream===creamId)));
$('decoBtns').querySelectorAll('[data-deco]').forEach(b=>b.setAttribute('aria-pressed',String(decos.has(b.dataset.deco))));
if(sync)syncTextArea();
};

$('sizeBtns').addEventListener('click',e=>{const b=e.target.closest('[data-size]');if(b){sizeId=b.dataset.size;renderCake(true)}});
$('sheetBtns').addEventListener('click',e=>{const b=e.target.closest('[data-sheet]');if(b){sheetId=b.dataset.sheet;renderCake(true)}});
$('creamBtns').addEventListener('click',e=>{const b=e.target.closest('[data-cream]');if(b){creamId=b.dataset.cream;renderCake(true)}});
$('decoBtns').addEventListener('click',e=>{const b=e.target.closest('[data-deco]');if(!b)return;const id=b.dataset.deco;if(decos.has(id))decos.delete(id);else decos.add(id);renderCake(true)});
$('letterInput').addEventListener('input',e=>{letter=e.target.value.slice(0,12);if(e.target.value!==letter)e.target.value=letter;renderCake(true)});

$('priceTable').innerHTML=`<div class="p-col"><h3>크기별 기본가</h3><ul>${S.sizes.map(sz=>`<li><span>${esc(sz.name)} (${esc(sz.cm)}, ${sz.days}일 전 주문)</span><span>${won(sz.price)}</span></li>`).join('')}</ul></div>
<div class="p-col"><h3>맛 · 크림 · 장식 추가</h3><ul>${S.sheets.filter(x=>x.price).map(x=>`<li><span>${esc(x.name)} 시트</span><span>+${won(x.price)}</span></li>`).join('')}${S.creams.filter(x=>x.price).map(x=>`<li><span>${esc(x.name)} 크림</span><span>+${won(x.price)}</span></li>`).join('')}${S.decos.map(x=>`<li><span>${esc(x.name)} 장식</span><span>+${won(x.price)}</span></li>`).join('')}</ul></div>`;

const works=S.works||[];
const workArt=w=>cakeSvg(w.size,w.sheet,w.cream,new Set(w.decos),'');
$('workGrid').innerHTML=works.map((w,i)=>{
const pick=(list,id)=>list.find(x=>x.id===id)||list[0],sz=pick(S.sizes,w.size),sh=pick(S.sheets,w.sheet),cr=pick(S.creams,w.cream),ds=S.decos.filter(d=>w.decos.includes(d.id));
return `<article class="w-item"><div class="w-art">${w.image?`<img src="${esc(w.image)}" alt="${esc(w.name)} 케이크 사진" data-work-img="${i}">`:workArt(w)}</div><h3>${esc(w.name)}</h3><p>${esc([sz.name,sh.name+' 시트',cr.name,...ds.map(d=>d.name)].join(' · '))}</p><p><b>${won(sz.price+sh.price+cr.price+ds.reduce((a,d)=>a+d.price,0))}</b></p><a class="go" href="#top" data-work="${i}" aria-label="${esc(w.name)} 케이크 구성으로 맞추기">이 구성으로 맞추기</a></article>`;
}).join('');
$('works').hidden=!works.length;document.querySelector('nav a[href="#works"]').hidden=!works.length;
$('workGrid').querySelectorAll('[data-work-img]').forEach(img=>img.addEventListener('error',()=>{img.parentElement.innerHTML=workArt(works[img.dataset.workImg])},{once:true}));
$('workGrid').onclick=e=>{const b=e.target.closest('[data-work]');if(!b)return;const w=works[b.dataset.work];sizeId=w.size;sheetId=w.sheet;creamId=w.cream;decos.clear();w.decos.forEach(d=>decos.add(d));renderCake(true)};
if(S.photoNote&&works.some(w=>w.image)){$('photoNote').textContent=S.photoNote;$('photoNote').hidden=false}

$('craftGrid').innerHTML=S.gallery.map(g=>{
const art=g.image?`<img src="${esc(g.image)}" alt="${esc(g.title)}">`:craftSvg(g.id);
return `<article class="c-item"><div class="c-art">${art}</div><h3>${esc(g.title)}</h3><p>${esc(g.text)}</p></article>`;
}).join('');
$('guideList').innerHTML=S.guide.map(([k,v])=>`<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('');

$('front').innerHTML=`<svg viewBox="0 0 600 400" role="img" aria-label="케이크 쇼케이스가 보이는 가게 앞모습"><rect x="36" y="42" width="528" height="350" style="fill:var(--panel);stroke:var(--line)" stroke-width="3"/><rect x="24" y="24" width="552" height="70" style="fill:var(--ink)"/><text x="300" y="72" text-anchor="middle" font-size="36" style="fill:var(--bg);font-family:'Jua','Malgun Gothic',sans-serif">${esc(S.name)}</text><rect x="68" y="130" width="310" height="196" style="fill:var(--surface);stroke:var(--line)" stroke-width="3"/><line x1="68" y1="226" x2="378" y2="226" style="stroke:var(--line)" stroke-width="3"/><rect x="106" y="182" width="66" height="40" rx="6" fill="#FFFDF8" stroke="#C7BBA8" stroke-width="2"/><circle cx="139" cy="180" r="6" fill="#D93240"/><rect x="200" y="176" width="74" height="46" rx="6" fill="#F9D6DF" stroke="#B87687" stroke-width="2"/><rect x="114" y="274" width="76" height="44" rx="6" fill="#6E4535" stroke="#361E15" stroke-width="2"/><rect x="218" y="280" width="66" height="38" rx="6" fill="#F8E7B8" stroke="#B59B5C" stroke-width="2"/><rect x="408" y="130" width="124" height="262" style="fill:var(--ink)"/><rect x="424" y="148" width="92" height="136" style="fill:var(--surface)"/><circle cx="436" cy="306" r="6" style="fill:var(--accent)"/><line x1="0" y1="392" x2="600" y2="392" style="stroke:var(--line)" stroke-width="5"/></svg>`;

renderCake(hadSaved);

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
